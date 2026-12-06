// Quality gates (warn / block) and resumable incremental runs.
// STREAMGRAPH_GATES=wrong writes the first staged record of a blocked batch.
// STREAMGRAPH_INCREMENTAL=wrong replays committed batches on resume.
// test/wrong-etl-gaps.test.js requires both of those tests to fail.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadFlow, Pipeline, validateFlow } from '../src/flow.js';
import { GraphStore } from '../src/graph.js';
import { RunInterrupted } from '../src/incremental.js';
import { producedByRun } from '../src/lineage.js';
import { QualityBlocked } from '../src/quality.js';
import { startServer } from '../src/app.js';
import { readFixtureFiles } from '../explore/demos/registry-sanctions/build-graph.mjs';
import { assessSanctions, loadParsed, buildModel, materialize } from '../explore/demos/registry-sanctions/model.mjs';
import { sink } from './helpers.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-gates-'));
const csv = (name, body) => { writeFileSync(join(dir, name), body); return name; };

function rowsFlow(file, expectation, mapping) {
  return {
    id: 'rows', name: 'rows', baseDir: dir,
    expectations: [{ id: 'gate', dataset: 'rows', severity: 'warn', ...expectation }],
    steps: [
      { id: 'rows', type: 'file', config: { path: file, topic: 'rows' } },
      sink(mapping || { rows: { nodes: [{ label: 'Thing', key: 'id', props: { name: 'name', n: 'n', lat: 'lat', status: 'status', ts: 'ts' } }] } }),
    ],
    links: [{ from: 'rows', to: 'sink' }],
  };
}

function withSeverity(flow, severity) {
  return { ...flow, expectations: flow.expectations.map(e => ({ ...e, severity })) };
}

test('a flow with no expectations still writes on a re-run', async () => {
  csv('plain.csv', 'id,name\na,A\n');
  const flow = { id: 'plain', name: 'plain', baseDir: dir, steps: [
    { id: 'rows', type: 'file', config: { path: 'plain.csv', topic: 'rows' } },
    sink({ rows: { nodes: [{ label: 'Thing', key: 'id', props: { name: 'name' } }] } }),
  ], links: [{ from: 'rows', to: 'sink' }] };
  const g = new GraphStore();
  const p1 = new Pipeline(flow, { graph: g });
  await p1.runOnce();
  const stamped = g.getNode('Thing:a').props.last_ingested_at;
  const p2 = new Pipeline(flow, { graph: g });
  await p2.runOnce();
  assert.equal(g.counts().nodes, 1);
  assert.ok(p2.writes.nodes >= 1, 'the second run still writes');
  assert.notEqual(g.getNode('Thing:a').props.last_ingested_at, stamped);
  assert.equal(g.getRun(p2.runId).quality, null);
  assert.equal(g.getRun(p2.runId).watermarks, null);
});

test('invalid expectation is rejected before a run', () => {
  const flow = rowsFlow('nope.csv', {});
  const errs = validateFlow(flow);
  assert.ok(errs.some(e => e.includes('exactly one')), errs.join('\n'));
  const badCursor = rowsFlow('nope.csv', { count: { min: 1 } });
  badCursor.steps[0].config.cursor = { kind: 'sideways' };
  const more = validateFlow(badCursor);
  assert.ok(more.some(e => e.includes('cursor.kind')), more.join('\n'));
});

const cases = [
  { kind: 'count', body: 'id,name\na,A\nb,B\nc,C\n', expectation: { count: { min: 10 } } },
  { kind: 'nullRate', body: 'id,name\na,A\nb,\n', expectation: { nullRate: { field: 'name', max: 0 } } },
  { kind: 'unique', body: 'id,name\na,A\na,B\n', expectation: { unique: { field: 'id' } } },
  { kind: 'allowed', body: 'id,status\na,nope\n', expectation: { allowed: { field: 'status', values: ['ok', 'hold'] } } },
  { kind: 'range', body: 'id,lat\na,999\n', expectation: { range: { field: 'lat', min: -90, max: 90 } } },
  { kind: 'freshness', body: 'id,ts\na,2000-01-01T00:00:00.000Z\n', expectation: { freshness: { field: 'ts', maxAgeMs: 1000 } } },
];

for (const c of cases) {
  test(`${c.kind} warn records the miss and still writes`, async () => {
    csv(`${c.kind}-warn.csv`, c.body);
    const flow = rowsFlow(`${c.kind}-warn.csv`, c.expectation);
    const g = new GraphStore();
    const p = new Pipeline(flow, { graph: g });
    await p.runOnce();
    const run = g.getRun(p.runId);
    assert.equal(run.status, 'succeeded');
    assert.equal(run.quality.status, 'warn');
    assert.equal(run.quality.blocked, false);
    const gate = run.quality.results.find(r => r.kind === c.kind);
    assert.equal(gate.ok, false);
    assert.equal(gate.severity, 'warn');
    assert.ok(g.counts().nodes >= 1);
  });

  test(`${c.kind} block writes nothing`, async () => {
    csv(`${c.kind}-block.csv`, c.body);
    const flow = withSeverity(rowsFlow(`${c.kind}-block.csv`, c.expectation), 'block');
    const g = new GraphStore();
    g.upsertNode('Keep:1', 'Keep', '1', { name: 'stay' });
    const seq = g.maxSeq();
    const p = new Pipeline(flow, { graph: g });
    await assert.rejects(() => p.runOnce(), (e) => e instanceof QualityBlocked);
    assert.equal(g.counts().nodes, 1, 'only the pre-existing node remains');
    assert.equal(g.hasNode('Keep:1'), true);
    assert.equal(g.counts().edges, 0);
    assert.equal(g.maxSeq(), seq, 'the change log did not move');
    const run = g.getRun(p.runId);
    assert.equal(run.status, 'blocked');
    assert.equal(run.quality.blocked, true);
    assert.equal(run.quality.results.find(r => r.kind === c.kind).ok, false);
    assert.equal(p.writes.nodes, 0);
  });
}

test('block gate writes nothing', async () => {
  csv('block-all.csv', 'id,name\na,A\nb,B\nc,C\n');
  const flow = withSeverity(rowsFlow('block-all.csv', { count: { min: 10 } }), 'block');
  const g = new GraphStore();
  g.upsertNode('Keep:1', 'Keep', '1', { name: 'stay' });
  const seq = g.maxSeq();
  const p = new Pipeline(flow, { graph: g });
  await assert.rejects(() => p.runOnce(), (e) => e instanceof QualityBlocked);
  assert.equal(g.nodes().map(n => n.id).join(','), 'Keep:1');
  assert.equal(g.maxSeq(), seq);
  assert.equal(g.getRun(p.runId).status, 'blocked');
  assert.equal(g.listRuns({ status: 'blocked' }).length, 1);
});

test('change warn and block compare with the previous succeeded run', async () => {
  csv('change.csv', 'id,name\na,A\n');
  const warn = rowsFlow('change.csv', { change: { maxRatio: 0.5 } });
  const g = new GraphStore();
  const first = new Pipeline(warn, { graph: g });
  await first.runOnce();
  assert.equal(g.getRun(first.runId).quality.results[0].ok, true, 'the first run has no baseline');
  assert.equal(g.counts().nodes, 1);
  csv('change.csv', 'id,name\na,A\nb,B\nc,C\nd,D\ne,E\n');
  const warned = new Pipeline(warn, { graph: g });
  await warned.runOnce();
  assert.equal(g.getRun(warned.runId).quality.status, 'warn');
  assert.equal(g.counts().nodes, 5, 'warn still writes the new rows');
  const blockedGraph = new GraphStore();
  csv('change-b.csv', 'id,name\na,A\n');
  const base = withSeverity(rowsFlow('change-b.csv', { change: { maxRatio: 0.5 } }), 'block');
  await new Pipeline(base, { graph: blockedGraph }).runOnce();
  const before = blockedGraph.counts().nodes;
  const seq = blockedGraph.maxSeq();
  csv('change-b.csv', 'id,name\na,A\nb,B\nc,C\nd,D\ne,E\n');
  const second = new Pipeline(base, { graph: blockedGraph });
  await assert.rejects(() => second.runOnce(), (e) => e instanceof QualityBlocked);
  assert.equal(blockedGraph.counts().nodes, before);
  assert.equal(blockedGraph.maxSeq(), seq);
  assert.equal(blockedGraph.getRun(second.runId).quality.results[0].previous, 1);
});

test('referential warn writes and referential block leaves the graph untouched', async () => {
  const mapping = { rows: { nodes: [{ label: 'Person', key: 'name' }], edges: [{ type: 'LIVES_IN', from: { label: 'Person', key: 'name' }, to: { label: 'City', key: 'city' } }] } };
  csv('ref.csv', 'name,city\nAda,Paris\n');
  const warn = {
    id: 'ref', name: 'ref', baseDir: dir,
    expectations: [{ id: 'ends', severity: 'warn', referential: true }],
    steps: [
      { id: 'rows', type: 'file', config: { path: 'ref.csv', topic: 'rows' } },
      sink(mapping),
    ],
    links: [{ from: 'rows', to: 'sink' }],
  };
  const gw = new GraphStore();
  const pw = new Pipeline(warn, { graph: gw });
  await pw.runOnce();
  assert.equal(gw.getRun(pw.runId).quality.results[0].ok, false);
  assert.equal(gw.counts().edges, 1, 'warn still writes the edge');
  const block = withSeverity(warn, 'block');
  block.expectations = [{ id: 'ends', severity: 'block', referential: true }];
  const gb = new GraphStore();
  const seq = gb.maxSeq();
  const pb = new Pipeline(block, { graph: gb });
  await assert.rejects(() => pb.runOnce(), (e) => e instanceof QualityBlocked);
  assert.equal(gb.counts().nodes, 0);
  assert.equal(gb.counts().edges, 0);
  assert.equal(gb.maxSeq(), seq);
});

test('freshness within maxAge passes', async () => {
  csv('fresh.csv', `id,ts\na,${new Date().toISOString()}\n`);
  const flow = withSeverity(rowsFlow('fresh.csv', { freshness: { field: 'ts', maxAgeMs: 86400000 } }), 'block');
  const g = new GraphStore();
  const p = new Pipeline(flow, { graph: g });
  await p.runOnce();
  assert.equal(g.getRun(p.runId).quality.status, 'pass');
  assert.equal(g.hasNode('Thing:a'), true);
});

test('quality results are on the run record, the lineage route, and the CLI', async () => {
  csv('see.csv', 'id,name\na,\n');
  const flow = rowsFlow('see.csv', { nullRate: { field: 'name', max: 0 } });
  const graphFile = join(dir, 'quality.db');
  const g = new GraphStore(graphFile);
  const p = new Pipeline(flow, { graph: g });
  await p.runOnce();
  const found = producedByRun(g, p.runId);
  assert.equal(found.run.quality.results[0].kind, 'nullRate');
  assert.equal(found.run.quality.results[0].ok, false);
  g.close();
  const root = fileURLToPath(new URL('..', import.meta.url));
  const cli = spawnSync(process.execPath, ['src/lineage-cli.js', '--graph', graphFile, 'run', p.runId], { cwd: root, encoding: 'utf8' });
  assert.equal(cli.status, 0, cli.stderr);
  const body = JSON.parse(cli.stdout);
  assert.equal(body.run.quality.status, 'warn');
  assert.equal(body.run.quality.results[0].id, 'gate');

  const S = await startServer({ port: 0, graphFile: join(dir, 'quality-http.db'), dataDir: join(dir, 'http-data'), log: () => {} });
  try {
    const addr = S.server.address();
    assert.equal(addr.address, '127.0.0.1');
    S.app.flow = flow;
    await S.app.run('batch');
    const runId = S.app.pipe.runId;
    const one = await fetch(`http://127.0.0.1:${addr.port}/api/lineage/run?id=${encodeURIComponent(runId)}`).then(r => r.json());
    assert.equal(one.run.quality.status, 'warn');
    assert.equal(one.run.quality.results[0].kind, 'nullRate');
  } finally {
    await S.close();
  }
});

test('incremental run pulls only new data', async () => {
  csv('inc.csv', 'id,ts,v\na,1,10\nb,2,20\n');
  const flow = {
    id: 'inc', name: 'inc', baseDir: dir, incremental: {},
    steps: [
      { id: 'src', type: 'file', config: { path: 'inc.csv', topic: 'rows', key: 'id', cursor: { kind: 'timestamp', field: 'ts' } } },
      sink({ rows: { nodes: [{ label: 'Row', key: 'id', props: { v: 'v', ts: 'ts' } }] } }),
    ],
    links: [{ from: 'src', to: 'sink' }],
  };
  const g = new GraphStore();
  const p1 = new Pipeline(flow, { graph: g });
  await p1.runOnce();
  assert.equal(g.counts().nodes, 2);
  assert.equal(g.getRun(p1.runId).watermarks.src.kind, 'timestamp');
  assert.equal(g.getRun(p1.runId).watermarks.src.value, '2');
  csv('inc.csv', 'id,ts,v\na,1,11\nb,2,20\nc,3,30\n');
  const p2 = new Pipeline(flow, { graph: g });
  await p2.runOnce();
  assert.equal(p2.stats.src.out, 1, 'only the new timestamp is emitted');
  assert.equal(g.counts().nodes, 3);
  assert.equal(g.getNode('Row:a').props.v, '10', 'an older row is not pulled again');
  assert.equal(g.getNode('Row:c').props.v, '30');
  const version = g.version;
  const seen = g.getNode('Row:a').props.last_ingested_at;
  const p3 = new Pipeline(flow, { graph: g });
  await p3.runOnce();
  assert.equal(p3.stats.src.out, 0);
  assert.equal(g.version, version);
  assert.equal(g.getNode('Row:a').props.last_ingested_at, seen);
  assert.equal(g.counts().nodes, 3);
});

test('unchanged source is a no-op', async () => {
  csv('same.csv', 'id,name\na,A\nb,B\n');
  const flow = {
    id: 'same', name: 'same', baseDir: dir, incremental: {},
    steps: [
      { id: 'src', type: 'file', config: { path: 'same.csv', topic: 'rows', cursor: { kind: 'fingerprint' } } },
      sink({ rows: { nodes: [{ label: 'Row', key: 'id', props: { name: 'name' } }] } }),
    ],
    links: [{ from: 'src', to: 'sink' }],
  };
  const g = new GraphStore();
  await new Pipeline(flow, { graph: g }).runOnce();
  const version = g.version;
  const p2 = new Pipeline(flow, { graph: g });
  await p2.runOnce();
  assert.equal(p2.stats.src.out, 0);
  assert.equal(p2.writes.nodes, 0);
  assert.equal(g.version, version);
  assert.equal(g.counts().nodes, 2);
  assert.equal(g.getRun(p2.runId).status, 'succeeded');
});

test('full-refresh flag re-reads the source', async () => {
  csv('all.csv', 'id,ts,v\na,1,10\nb,2,20\n');
  const flow = {
    id: 'all', name: 'all', baseDir: dir, incremental: {},
    steps: [
      { id: 'src', type: 'file', config: { path: 'all.csv', topic: 'rows', key: 'id', cursor: { kind: 'timestamp', field: 'ts' } } },
      sink({ rows: { nodes: [{ label: 'Row', key: 'id', props: { v: 'v' } }] } }),
    ],
    links: [{ from: 'src', to: 'sink' }],
  };
  const g = new GraphStore();
  await new Pipeline(flow, { graph: g }).runOnce();
  csv('all.csv', 'id,ts,v\na,1,11\nb,2,20\n');
  const skipped = new Pipeline(flow, { graph: g });
  await skipped.runOnce();
  assert.equal(skipped.stats.src.out, 0);
  assert.equal(g.getNode('Row:a').props.v, '10');
  const full = new Pipeline(flow, { graph: g });
  await full.runOnce({ fullRefresh: true });
  assert.equal(full.stats.src.out, 2);
  assert.equal(g.counts().nodes, 2);
  assert.equal(g.getNode('Row:a').props.v, '11');
});

test('ndjson offset cursor reads only appended lines', async () => {
  csv('tail.ndjson', '{"id":"a","n":1}\n{"id":"b","n":2}\n');
  const flow = {
    id: 'tail', name: 'tail', baseDir: dir, incremental: {},
    steps: [
      { id: 'src', type: 'file', config: { path: 'tail.ndjson', topic: 'rows', cursor: { kind: 'offset' } } },
      sink({ rows: { nodes: [{ label: 'Row', key: 'id', props: { n: 'n' } }] } }),
    ],
    links: [{ from: 'src', to: 'sink' }],
  };
  const g = new GraphStore();
  await new Pipeline(flow, { graph: g }).runOnce();
  assert.equal(g.counts().nodes, 2);
  csv('tail.ndjson', '{"id":"a","n":1}\n{"id":"b","n":2}\n{"id":"c","n":3}\n');
  const p2 = new Pipeline(flow, { graph: g });
  await p2.runOnce();
  assert.equal(p2.stats.src.out, 1);
  assert.deepEqual(g.nodes().map(n => n.id).sort(), ['Row:a', 'Row:b', 'Row:c']);
});

test('http etag and last-modified cursors skip an unchanged response', async () => {
  let etagHits = 0, lmHits = 0;
  const server = http.createServer((req, res) => {
    if (req.url === '/etag') {
      etagHits++;
      if (req.headers['if-none-match'] === '"v1"') { res.writeHead(304); res.end(); return; }
      res.writeHead(200, { etag: '"v1"', 'content-type': 'application/json' });
      res.end(JSON.stringify([{ id: 'a', name: 'A' }]));
      return;
    }
    lmHits++;
    if (req.headers['if-modified-since'] === 'Tue, 01 Jan 2019 00:00:00 GMT') { res.writeHead(304); res.end(); return; }
    res.writeHead(200, { 'last-modified': 'Tue, 01 Jan 2019 00:00:00 GMT', 'content-type': 'application/json' });
    res.end(JSON.stringify([{ id: 'b', name: 'B' }]));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  try {
    const etagFlow = {
      id: 'etag', name: 'etag', baseDir: dir, incremental: {},
      steps: [
        { id: 'src', type: 'http', config: { url: `http://127.0.0.1:${port}/etag`, topic: 'rows', cursor: { kind: 'etag' } } },
        sink({ rows: { nodes: [{ label: 'Row', key: 'id', props: { name: 'name' } }] } }),
      ],
      links: [{ from: 'src', to: 'sink' }],
    };
    const g = new GraphStore();
    await new Pipeline(etagFlow, { graph: g }).runOnce();
    assert.equal(g.hasNode('Row:a'), true);
    const version = g.version;
    const again = new Pipeline(etagFlow, { graph: g });
    await again.runOnce();
    assert.equal(again.stats.src.out, 0);
    assert.equal(g.version, version);
    assert.equal(etagHits, 2);
    assert.equal(g.getRun(again.runId).watermarks.src.kind, 'etag');

    const lmFlow = {
      id: 'lm', name: 'lm', baseDir: dir, incremental: {},
      steps: [
        { id: 'src', type: 'http', config: { url: `http://127.0.0.1:${port}/lm`, topic: 'rows', cursor: { kind: 'last-modified' } } },
        sink({ rows: { nodes: [{ label: 'Row', key: 'id', props: { name: 'name' } }] } }),
      ],
      links: [{ from: 'src', to: 'sink' }],
    };
    const h = new GraphStore();
    await new Pipeline(lmFlow, { graph: h }).runOnce();
    const hv = h.version;
    const second = new Pipeline(lmFlow, { graph: h });
    await second.runOnce();
    assert.equal(second.stats.src.out, 0);
    assert.equal(h.version, hv);
    assert.equal(h.getRun(second.runId).watermarks.src.kind, 'last-modified');
    assert.equal(lmHits, 2);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});

function cellFlow() {
  return {
    id: 'cells', name: 'cells', baseDir: dir, incremental: { batchSize: 2 },
    steps: [
      { id: 'src', type: 'file', config: { path: 'cells.ndjson', topic: 'pings', cursor: { kind: 'offset' } } },
      { id: 'sum', type: 'rollup', config: { key: 'k', agg: { total: { op: 'sum', of: 'n' } }, topic: 'cells' } },
      sink({ cells: { nodes: [{ label: 'Cell', key: 'k', props: { count: 'count', total: 'total' } }] } }),
    ],
    links: [{ from: 'src', to: 'sum' }, { from: 'sum', to: 'sink' }],
  };
}

function cellView(g) {
  return g.nodes().map(n => ({ id: n.id, count: n.props.count, total: n.props.total })).sort((a, b) => a.id.localeCompare(b.id));
}

test('resume matches a clean run', async () => {
  const body = '{"k":"a","n":1}\n{"k":"a","n":2}\n{"k":"b","n":5}\n{"k":"b","n":7}\n';
  csv('cells.ndjson', body);
  const flow = cellFlow();
  const clean = new GraphStore();
  await new Pipeline(flow, { graph: clean }).runOnce();

  const g = new GraphStore();
  const killed = new Pipeline(flow, { graph: g });
  await assert.rejects(() => killed.runOnce({ stopAfterBatches: 1 }), (e) => e instanceof RunInterrupted);
  assert.equal(g.getRun(killed.runId).status, 'interrupted');
  assert.equal(g.counts().nodes, 1, 'the committed batch wrote the first key only');
  assert.equal(g.getNode('Cell:a').props.count, 2);
  assert.equal(g.getNode('Cell:a').props.total, 3);
  assert.ok(g.getCheckpoint('cells'));

  const resumed = new Pipeline(flow, { graph: g });
  await resumed.runOnce();
  const run = g.getRun(resumed.runId);
  assert.equal(run.status, 'succeeded');
  assert.equal(run.resumedFrom, killed.runId);
  assert.equal(g.getCheckpoint('cells'), null);
  assert.deepEqual(cellView(g), cellView(clean));
  assert.equal(g.counts().nodes, clean.counts().nodes);
  assert.equal(new Set(g.nodes().map(n => n.id)).size, g.counts().nodes);
  assert.equal(g.counts().edges, clean.counts().edges);
});

test('maritime expectations match the AIS loader files', async () => {
  const flow = loadFlow(fileURLToPath(new URL('../demo/maritime/flow.json', import.meta.url)));
  assert.equal(validateFlow(flow).length, 0, validateFlow(flow).join('\n'));
  const g = new GraphStore();
  const p = new Pipeline(flow, { graph: g });
  await p.runOnce();
  const run = g.getRun(p.runId);
  assert.equal(run.status, 'succeeded');
  assert.equal(run.quality.status, 'pass', run.quality.results.filter(r => !r.ok).map(r => `${r.id}: ${r.message}`).join('; '));
  assert.equal(g.nodes('Vessel').length, 781);
  assert.equal(g.nodes('Position').length, 4000);
  assert.equal(g.nodes('Port').length, 16);
  assert.equal(g.nodes('VesselType').length, 18);
  const edges = g.edges();
  assert.equal(edges.filter(e => e.type === 'REPORTED_BY').length, 4000);
  assert.equal(edges.filter(e => e.type === 'NEAR_PORT').length, 2165);
});

test('sanctions expectations match the registry loader', async () => {
  const files = readFixtureFiles();
  const parsed = loadParsed(files, files.manifest.retrieved);
  const model = buildModel(parsed);
  const report = assessSanctions(parsed, model);
  assert.equal(report.blocked, false, report.results.filter(r => !r.ok).map(r => `${r.id}: ${r.message}`).join('; '));
  assert.equal(report.status, 'pass');
  const { graph } = await materialize(parsed);
  assert.ok(graph.counts().nodes >= model.nodes.length);
  assert.equal(graph.nodes('Organization').length, 205);
  graph.close();
});
