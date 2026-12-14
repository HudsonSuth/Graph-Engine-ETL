// Dataset versions: a content-addressed id on a successful run, plus diff, pin, restore, and retention.
// STREAMGRAPH_VERSIONS=wrong ignores input fingerprints and deletes temporal history on restore.
// test/wrong-versions.test.js requires this file to fail in that mode.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Pipeline } from '../src/flow.js';
import { GraphStore } from '../src/graph.js';
import { RunInterrupted } from '../src/incremental.js';
import { QualityBlocked } from '../src/quality.js';
import { attachShacl } from '../src/shacl/gate.js';
import { contentKey } from '../src/temporal.js';
import { datasetVersionId, diffVersions, listVersions, pruneDatasetVersions, resolveVersion, restoreVersion } from '../src/versions.js';
import { startServer } from '../src/app.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { SyncOut } from '../src/syncout/index.js';
import { fieldIri, nodeIri } from '../src/rdf/terms.js';
import { startSparqlMock } from './sparql-mock.js';
import { sink } from './helpers.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-versions-'));
const csv = (name, body) => { writeFileSync(join(dir, name), body); return name; };

function cityFlow(file, { id = 'cities', vintage, provenance, expectations, dataset } = {}) {
  const flow = {
    id, name: id, baseDir: dir,
    steps: [
      { id: 'src', type: 'file', config: { path: file, topic: 'raw', ...(vintage ? { vintage } : {}) } },
      sink({ raw: { nodes: [
        { label: 'City', key: 'name', props: { pop: 'pop' } },
        { label: 'Region', key: 'region', props: { label: 'region' } },
      ], edges: [{ type: 'IN', from: { label: 'City', key: 'name' }, to: { label: 'Region', key: 'region' } }] } }),
    ],
    links: [{ from: 'src', to: 'sink' }],
  };
  if (provenance !== undefined) flow.provenance = provenance;
  if (expectations) flow.expectations = expectations;
  if (dataset) flow.dataset = dataset;
  return flow;
}

function facts(graph) {
  return {
    nodes: graph.nodes().map(n => ({ id: n.id, fact: contentKey(n.props) })).sort((a, b) => a.id.localeCompare(b.id)),
    edges: graph.edges().map(e => ({ id: e.id, from: e.from, to: e.to, fact: contentKey(e.props) })).sort((a, b) => a.id.localeCompare(b.id)),
  };
}

const material = (over = {}) => ({
  flowHash: 'abc',
  inputs: [{ step: 'src', type: 'file', ref: 'a.csv', vintage: null, fingerprint: 'aaa', fingerprintKind: 'content' }],
  cursors: {},
  tbox: { id: null, version: null },
  ...over,
});

test('version id is stable across an identical re-run', async () => {
  csv('same.csv', 'name,pop,region\nA,1,East\n');
  const flow = cityFlow('same.csv', { id: 'same', dataset: 'cities-demo' });
  const g = new GraphStore();
  const p1 = new Pipeline(flow, { graph: g });
  await p1.runOnce();
  const p2 = new Pipeline(flow, { graph: g });
  await p2.runOnce();
  const versions = listVersions(g, { flowId: 'same' });
  assert.equal(versions.length, 1);
  assert.deepEqual(versions[0].runIds, [p1.runId, p2.runId]);
  assert.equal(versions[0].dataset, 'cities-demo');
  assert.equal(versions[0].parentId, null);
  assert.equal(listVersions(g, { dataset: 'cities-demo' }).length, 1);
  const run = g.getRun(p1.runId);
  assert.equal(versions[0].versionId, datasetVersionId({ flowHash: run.flowHash, inputs: run.inputs, cursors: run.watermarks, tbox: { id: null, version: null } }));
  assert.equal(versions[0].counts.versionNodes, 2);
  assert.equal(versions[0].counts.versionEdges, 1);
});

test('version id changes when the flow definition changes', async () => {
  csv('flow.csv', 'name,pop,region\nA,1,East\n');
  const g = new GraphStore();
  await new Pipeline(cityFlow('flow.csv', { id: 'flow', vintage: '2026-01' }), { graph: g }).runOnce();
  const first = g.latestDatasetVersion('flow');
  await new Pipeline(cityFlow('flow.csv', { id: 'flow', vintage: '2026-02' }), { graph: g }).runOnce();
  const second = g.latestDatasetVersion('flow');
  assert.notEqual(second.versionId, first.versionId);
  assert.equal(second.parentId, first.versionId);
  assert.equal(listVersions(g, { flowId: 'flow' }).length, 2);
});

test('version id changes when the TBox changes', async () => {
  const bare = material();
  assert.notEqual(datasetVersionId(bare), datasetVersionId(material({ tbox: { id: 'shop', version: '1.1.0' } })));
  assert.notEqual(datasetVersionId(material({ tbox: { id: 'shop', version: '1.1.0' } })), datasetVersionId(material({ tbox: { id: 'maritime', version: '1.0.0' } })));
  csv('tbox.csv', 'name,pop,region\nA,1,East\n');
  const flow = cityFlow('tbox.csv', { id: 'tbox' });
  const plain = new GraphStore();
  await new Pipeline(flow, { graph: plain }).runOnce();
  const withShop = new GraphStore();
  await attachShacl(withShop, { tbox: 'shop', mode: 'off', log: () => {} });
  await new Pipeline(flow, { graph: withShop }).runOnce();
  const a = plain.latestDatasetVersion('tbox');
  const b = withShop.latestDatasetVersion('tbox');
  assert.notEqual(a.versionId, b.versionId);
  assert.deepEqual(a.tbox, { id: null, version: null });
  assert.deepEqual(b.tbox, { id: 'shop', version: '1.1.0' });
});

test('version id changes when the input fingerprint changes', async () => {
  const left = material();
  const right = material({ inputs: [{ ...left.inputs[0], fingerprint: 'bbb' }] });
  assert.notEqual(datasetVersionId(left), datasetVersionId(right));
  csv('fp.csv', 'name,pop,region\nA,1,East\n');
  const flow = cityFlow('fp.csv', { id: 'fp' });
  const g = new GraphStore();
  await new Pipeline(flow, { graph: g }).runOnce();
  const first = g.latestDatasetVersion('fp').versionId;
  csv('fp.csv', 'name,pop,region\nA,2,East\n');
  await new Pipeline(flow, { graph: g }).runOnce();
  const versions = listVersions(g, { flowId: 'fp' });
  assert.equal(versions.length, 2);
  assert.notEqual(versions[1].versionId, first);
  assert.equal(versions[1].parentId, first);
});

test('version id changes when a source cursor changes', () => {
  const base = material({ cursors: { src: { kind: 'offset', value: '2' } } });
  const moved = material({ cursors: { src: { kind: 'offset', value: '4' } } });
  assert.notEqual(datasetVersionId(base), datasetVersionId(moved));
  assert.equal(datasetVersionId(base), datasetVersionId(structuredClone(base)));
});

test('failed and blocked runs mint no version', async () => {
  const g = new GraphStore();
  const missing = cityFlow('no-such-versions.csv', { id: 'missing-ver' });
  const blown = new Pipeline(missing, { graph: g });
  await assert.rejects(() => blown.runOnce(), /ENOENT|no such file/i);
  assert.equal(g.getRun(blown.runId).status, 'failed');
  assert.equal(listVersions(g, { flowId: 'missing-ver' }).length, 0);

  csv('block.csv', 'name,pop,region\nA,1,East\n');
  const blocked = cityFlow('block.csv', { id: 'blocked-ver', expectations: [{ id: 'gate', severity: 'block', count: { min: 5 } }] });
  const b = new Pipeline(blocked, { graph: g });
  await assert.rejects(() => b.runOnce(), e => e instanceof QualityBlocked);
  assert.equal(g.getRun(b.runId).status, 'blocked');
  assert.equal(listVersions(g, { flowId: 'blocked-ver' }).length, 0);
  assert.equal(g.hasNode('City:A'), false);

  const warned = cityFlow('block.csv', { id: 'warned-ver', expectations: [{ id: 'gate', severity: 'warn', count: { min: 5 } }] });
  const w = new Pipeline(warned, { graph: g });
  await w.runOnce();
  const version = g.latestDatasetVersion('warned-ver');
  assert.ok(version);
  assert.equal(version.quality.status, 'warn');
  assert.equal(version.shacl.mode, 'off');
  assert.equal(g.getNode('City:A').props.pop, '1');
});

test('a resumed run is one version and names every run in the chain', async () => {
  const body = '{"k":"a","n":1}\n{"k":"a","n":2}\n{"k":"b","n":5}\n{"k":"b","n":7}\n';
  csv('cells.ndjson', body);
  const flow = {
    id: 'cells', name: 'cells', baseDir: dir, incremental: { batchSize: 2 },
    steps: [
      { id: 'src', type: 'file', config: { path: 'cells.ndjson', topic: 'pings', cursor: { kind: 'offset' } } },
      { id: 'sum', type: 'rollup', config: { key: 'k', agg: { total: { op: 'sum', of: 'n' } }, topic: 'cells' } },
      sink({ cells: { nodes: [{ label: 'Cell', key: 'k', props: { count: 'count', total: 'total' } }] } }),
    ],
    links: [{ from: 'src', to: 'sum' }, { from: 'sum', to: 'sink' }],
  };
  const clean = new GraphStore();
  await new Pipeline(flow, { graph: clean }).runOnce();
  const g = new GraphStore();
  const killed = new Pipeline(flow, { graph: g });
  await assert.rejects(() => killed.runOnce({ stopAfterBatches: 1 }), e => e instanceof RunInterrupted);
  assert.equal(g.getRun(killed.runId).status, 'interrupted');
  assert.equal(listVersions(g, { flowId: 'cells' }).length, 0);
  const resumed = new Pipeline(flow, { graph: g });
  await resumed.runOnce();
  const versions = listVersions(g, { flowId: 'cells' });
  assert.equal(versions.length, 1);
  assert.deepEqual(versions[0].runIds, [killed.runId, resumed.runId]);
  assert.equal(versions[0].versionId, clean.latestDatasetVersion('cells').versionId);
});

test('diff lists added, removed, and changed properties', async () => {
  csv('diff-a.csv', 'name,pop,region\nA,1,East\n');
  const g = new GraphStore();
  await new Pipeline(cityFlow('diff-a.csv', { id: 'diff', vintage: '2026-01' }), { graph: g }).runOnce();
  const v1 = g.latestDatasetVersion('diff');
  csv('diff-b.csv', 'name,pop,region\nA,9,East\nB,2,West\n');
  await new Pipeline(cityFlow('diff-b.csv', { id: 'diff', vintage: '2026-02' }), { graph: g }).runOnce();
  const v2 = g.latestDatasetVersion('diff');
  const diff = diffVersions(g, v1.versionId, v2.versionId);
  const city = diff.nodes.changed.find(n => n.id === 'City:A');
  const pop = city.properties.find(p => p.property === 'pop');
  assert.equal(pop.from, '1');
  assert.equal(pop.to, '9');
  assert.equal(city.properties.some(p => p.property === 'source_run'), false);
  assert.ok(diff.nodes.added.some(n => n.id === 'City:B'));
  assert.ok(diff.nodes.added.some(n => n.id === 'Region:West'));
  assert.deepEqual(diff.nodes.removed, []);
  assert.ok(diff.edges.added.some(e => e.id === 'City:B-[IN]->Region:West'));
  const back = diffVersions(g, v2.versionId, v1.versionId);
  const backPop = back.nodes.changed.find(n => n.id === 'City:A').properties.find(p => p.property === 'pop');
  assert.equal(backPop.from, '9');
  assert.equal(backPop.to, '1');
  assert.ok(back.nodes.removed.some(n => n.id === 'City:B'));
});

test('restore keeps history and the older version\'s current state', async () => {
  csv('old.csv', 'name,pop,region\nA,1,East\n');
  const g = new GraphStore();
  const first = new Pipeline(cityFlow('old.csv', { id: 'restore', vintage: '2026-01' }), { graph: g });
  await first.runOnce();
  const v1 = g.latestDatasetVersion('restore');
  const v1Facts = facts(g);
  const v1City = g.datasetMembers(v1.versionId).find(m => m.entityId === 'City:A');
  csv('new.csv', 'name,pop,region\nA,9,East\nB,2,West\n');
  const second = new Pipeline(cityFlow('new.csv', { id: 'restore', vintage: '2026-02' }), { graph: g });
  await second.runOnce();
  const v2 = g.latestDatasetVersion('restore');
  assert.notEqual(v2.versionId, v1.versionId);
  assert.equal(g.getNode('City:A').props.pop, '9');
  const before = g.temporalSeqs();
  assert.ok(before.length >= 1, 'the newer write archived the older city');

  const runsBefore = g.listRuns().length;
  const dry = await restoreVersion(g, v1.versionId, { dryRun: true });
  assert.equal(dry.dryRun, true);
  assert.equal(dry.runId, null);
  assert.equal(g.getNode('City:A').props.pop, '9');
  assert.equal(g.hasNode('City:B'), true);
  assert.equal(g.listRuns().length, runsBefore);
  assert.deepEqual(g.temporalSeqs(), before);
  const dryPop = dry.nodes.changed.find(n => n.id === 'City:A').properties.find(p => p.property === 'pop');
  assert.equal(dryPop.from, '9');
  assert.equal(dryPop.to, '1');
  assert.ok(dry.nodes.removed.some(n => n.id === 'City:B'));

  const restored = await restoreVersion(g, v1.versionId);
  assert.equal(restored.dryRun, false);
  assert.deepEqual(facts(g), v1Facts);
  assert.equal(g.getNode('City:A').props.pop, '1');
  assert.equal(g.hasNode('City:B'), false);
  assert.equal(g.hasNode('Region:West'), false);
  const run = g.getRun(restored.runId);
  assert.equal(run.status, 'succeeded');
  assert.equal(run.restoreOf, v1.versionId);
  assert.ok(run.flowId === 'restore');
  const again = g.getDatasetVersion(v1.versionId);
  assert.ok(again.runIds.includes(first.runId));
  assert.ok(again.runIds.includes(restored.runId));
  assert.ok(g.getDatasetVersion(v2.versionId), 'the newer version row stays');
  const after = new Set(g.temporalSeqs());
  for (const seq of before) assert.ok(after.has(seq), `temporal row ${seq} was deleted by restore`);
  const prior = g.versionByTx(v1City.entityId, v1City.txFrom);
  assert.equal(prior.props.pop, '1');
  const still = diffVersions(g, v1.versionId, v2.versionId);
  assert.ok(still.nodes.added.some(n => n.id === 'City:B'), 'the newer version still names City:B after restore');
  assert.equal(g.versions('City:A').some(v => v.props.pop === '9'), true, 'the newer city fact is still in history');
});

test('pinned versions survive pruning', async () => {
  const g = new GraphStore();
  const ids = [];
  for (const [vintage, file, body] of [['2026-01', 'pin-a.csv', 'A,1,East'], ['2026-02', 'pin-b.csv', 'A,2,East'], ['2026-03', 'pin-c.csv', 'A,3,East']]) {
    csv(file, `name,pop,region\n${body}\n`);
    await new Pipeline(cityFlow(file, { id: 'pin', vintage }), { graph: g }).runOnce();
    ids.push(g.latestDatasetVersion('pin').versionId);
  }
  assert.equal(listVersions(g, { flowId: 'pin' }).length, 3);
  assert.deepEqual(pruneDatasetVersions(g, { enabled: false }).pruned, []);
  assert.equal(listVersions(g, { flowId: 'pin' }).length, 3);
  const pinned = resolveVersion(g, ids[0]);
  g.setDatasetVersionPinned(pinned.versionId, true);
  g.saveDatasetVersionTag({ flowId: 'pin', tag: 'demo-2026-12', versionId: pinned.versionId });
  const seqs = g.temporalSeqs();
  const runs = g.listRuns({ flowId: 'pin' }).map(r => r.runId);
  const result = pruneDatasetVersions(g, { enabled: true, keep: 0, maxAgeDays: null });
  assert.ok(result.pruned.includes(ids[1]));
  assert.equal(result.pruned.includes(ids[0]), false);
  assert.equal(result.pruned.includes(ids[2]), false);
  assert.equal(g.getDatasetVersion(ids[1]), null);
  const kept = g.getDatasetVersion(ids[0]);
  assert.equal(kept.pinned, true);
  assert.deepEqual(kept.tags, ['demo-2026-12']);
  assert.equal(resolveVersion(g, 'demo-2026-12').versionId, ids[0]);
  assert.ok(g.getDatasetVersion(ids[2]));
  assert.deepEqual(g.temporalSeqs(), seqs);
  assert.deepEqual(g.listRuns({ flowId: 'pin' }).map(r => r.runId), runs);
});

test('clear drops version metadata and keeps the run', async () => {
  csv('clear.csv', 'name,pop,region\nA,1,East\n');
  const g = new GraphStore();
  const p = new Pipeline(cityFlow('clear.csv', { id: 'clear-ver' }), { graph: g });
  await p.runOnce();
  assert.equal(listVersions(g, { flowId: 'clear-ver' }).length, 1);
  g.clear();
  assert.equal(listVersions(g, { flowId: 'clear-ver' }).length, 0);
  assert.equal(g.temporalSeqs().length, 0);
  assert.equal(g.getRun(p.runId).status, 'succeeded');
});

test('lineage HTTP and CLI list, diff, pin, and restore on 127.0.0.1', async () => {
  csv('http-v.csv', 'name,pop,region\nA,1,East\n');
  const graphFile = join(dir, 'versions.db');
  const S = await startServer({ port: 0, graphFile, dataDir: join(dir, 'ver-data'), log: () => {}, syncIntervalMs: 100000, tbox: 'none' });
  try {
    const addr = S.server.address();
    assert.equal(addr.address, '127.0.0.1');
    const base = `http://127.0.0.1:${addr.port}`;
    await new Pipeline(cityFlow('http-v.csv', { id: 'http-ver', vintage: '2026-01' }), { graph: S.app.graph }).runOnce();
    csv('http-v.csv', 'name,pop,region\nA,9,East\nB,2,West\n');
    await new Pipeline(cityFlow('http-v.csv', { id: 'http-ver', vintage: '2026-02' }), { graph: S.app.graph }).runOnce();
    const listed = await fetch(`${base}/api/lineage/versions?flowId=http-ver`).then(r => r.json());
    assert.equal(listed.versions.length, 2);
    const [v1, v2] = listed.versions;
    const one = await fetch(`${base}/api/lineage/version?id=${encodeURIComponent(v1.versionId)}`).then(r => r.json());
    assert.ok(one.members.some(m => m.id === 'City:A'));
    const diff = await fetch(`${base}/api/lineage/diff?left=${encodeURIComponent(v1.versionId)}&right=${encodeURIComponent(v2.versionId)}`).then(r => r.json());
    assert.equal(diff.nodes.changed.find(n => n.id === 'City:A').properties.find(p => p.property === 'pop').to, '9');
    const pinned = await fetch(`${base}/api/lineage/pin`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: v1.versionId, tag: 'demo-2026-12' }),
    }).then(r => r.json());
    assert.equal(pinned.pinned, true);
    assert.deepEqual(pinned.tags, ['demo-2026-12']);
    const dry = await fetch(`${base}/api/lineage/restore`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: 'demo-2026-12', dryRun: true }),
    }).then(r => r.json());
    assert.equal(dry.dryRun, true);
    assert.equal(S.app.graph.hasNode('City:B'), true);
    const restored = await fetch(`${base}/api/lineage/restore`, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: 'demo-2026-12' }),
    }).then(r => r.json());
    assert.equal(restored.dryRun, false);
    assert.equal(S.app.graph.hasNode('City:B'), false);
    assert.equal(S.app.graph.getNode('City:A').props.pop, '1');
    assert.equal(S.app.graph.getRun(restored.runId).restoreOf, v1.versionId);
  } finally {
    await S.close();
    S.app.graph.close();
  }
  const root = fileURLToPath(new URL('..', import.meta.url));
  const cli = spawnSync(process.execPath, ['src/lineage-cli.js', '--graph', graphFile, 'version', 'demo-2026-12'], { cwd: root, encoding: 'utf8' });
  assert.equal(cli.status, 0, cli.stderr);
  const shown = JSON.parse(cli.stdout);
  assert.equal(shown.pinned, true);
  assert.ok(shown.tags.includes('demo-2026-12'));
  assert.ok(shown.members.some(m => m.id === 'City:A'));
});

test('restore pushes the change log through sync-out', async () => {
  csv('ag-old.csv', 'name,pop,region\nA,1,East\n');
  const g = new GraphStore();
  await new Pipeline(cityFlow('ag-old.csv', { id: 'ag', vintage: '2026-01' }), { graph: g }).runOnce();
  const v1 = g.latestDatasetVersion('ag');
  csv('ag-new.csv', 'name,pop,region\nA,9,East\nB,2,West\n');
  await new Pipeline(cityFlow('ag-new.csv', { id: 'ag', vintage: '2026-02' }), { graph: g }).runOnce();
  const mock = await startSparqlMock();
  const policy = new PolicyStore();
  policy.register(g.schema());
  policy.setField('City', 'pop', 'low');
  const engine = new AbacEngine(policy);
  const sync = new SyncOut({
    graph: g, engine,
    factories: { allegrograph: { env: { ALLEGROGRAPH_PASSWORD: 'ag-restore-secret', ALLEGROGRAPH_USER: 'admin', ALLEGROGRAPH_URL: mock.url } } },
  });
  try {
    await sync.configure([{ id: 'ag', name: 'AG', kind: 'allegrograph', settings: { url: mock.url }, asUser: 'owner' }]);
    await sync.cycle();
    const cityB = nodeIri('City', 'B');
    assert.ok(mock.store.rows.some(r => r.s === cityB), 'the sink has the newer city before restore');
    await restoreVersion(g, v1.versionId, { sync });
    const pop = mock.store.rows.filter(r => r.s === nodeIri('City', 'A') && r.p === fieldIri('pop')).map(r => r.o);
    assert.deepEqual(pop, ['1']);
    assert.equal(mock.store.rows.some(r => r.s === cityB), false);
    assert.equal(mock.store.rows.some(r => r.s === nodeIri('Region', 'West')), false);
  } finally {
    await sync.stop();
    await mock.close();
  }
});
