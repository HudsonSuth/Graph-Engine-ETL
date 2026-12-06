// Dataset lineage: one run record per pipeline execution, stamped onto nodes through the provenance props.
// STREAMGRAPH_LINEAGE=wrong stamps a different run id and drops failed runs. test/wrong-lineage.test.js requires this file to fail then.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Pipeline } from '../src/flow.js';
import { GraphStore } from '../src/graph.js';
import { flowHash, lineageOfNode, producedByRun } from '../src/lineage.js';
import { attachShacl } from '../src/shacl/gate.js';
import { startServer } from '../src/app.js';
import { sink } from './helpers.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-lineage-'));
const csv = (name, body) => { writeFileSync(join(dir, name), body); return name; };

function cityFlow(file, { id = 'cities', provenance } = {}) {
  const flow = {
    id, name: id, baseDir: dir,
    steps: [
      { id: 'src', type: 'file', config: { path: file, topic: 'raw', vintage: '2026-05-01' } },
      sink({ raw: { nodes: [
        { label: 'City', key: 'name', props: { pop: 'pop' } },
        { label: 'Region', key: 'region', props: { label: 'region' } },
      ], edges: [{ type: 'IN', from: { label: 'City', key: 'name' }, to: { label: 'Region', key: 'region' } }] } }),
    ],
    links: [{ from: 'src', to: 'sink' }],
  };
  if (provenance !== undefined) flow.provenance = provenance;
  return flow;
}

test('lineage records a successful run and the same flow hash on a rerun', async () => {
  csv('a.csv', 'name,pop,region\nA,3,East\n');
  const flow = cityFlow('a.csv');
  const g = new GraphStore();
  const p1 = new Pipeline(flow, { graph: g });
  await p1.runOnce();
  const first = g.getRun(p1.runId);
  assert.equal(first.status, 'succeeded');
  assert.equal(first.flowId, 'cities');
  assert.equal(first.flowHash, flowHash(flow));
  assert.equal(first.error, null);
  assert.equal(first.shacl.mode, 'off');
  assert.equal(first.shacl.violations, 0);
  assert.equal(first.shacl.rejected, 0);
  assert.equal(first.inputs[0].fingerprintKind, 'content');
  assert.match(first.inputs[0].fingerprint, /^[a-f0-9]{64}$/);
  assert.equal(first.inputs[0].ref, 'a.csv');
  assert.equal(first.inputs[0].vintage, '2026-05-01');
  assert.deepEqual(first.outputs, [{ kind: 'graph', step: 'sink', target: 'embedded' }]);
  assert.ok(first.counts.nodesWritten >= 2);
  assert.ok(first.counts.edgesWritten >= 1);
  assert.equal(first.counts.graphNodes, 2);

  const p2 = new Pipeline(flow, { graph: g });
  await p2.runOnce();
  const second = g.getRun(p2.runId);
  assert.notEqual(p2.runId, p1.runId);
  assert.equal(second.flowHash, first.flowHash, 'an unchanged flow definition hashes the same');
  assert.equal(second.inputs[0].fingerprint, first.inputs[0].fingerprint);

  csv('a.csv', 'name,pop,region\nA,9,East\n');
  const p3 = new Pipeline(flow, { graph: g });
  await p3.runOnce();
  const third = g.getRun(p3.runId);
  assert.equal(third.flowHash, first.flowHash, 'file bytes are not part of the flow hash');
  assert.notEqual(third.inputs[0].fingerprint, first.inputs[0].fingerprint, 'a changed file is a different fingerprint');

  const tweaked = structuredClone(flow);
  tweaked.steps[0].config.vintage = '2026-06-01';
  assert.notEqual(flowHash(tweaked), first.flowHash, 'a changed step is a different flow hash');
  assert.equal(flowHash(flow), flowHash(JSON.parse(JSON.stringify(flow))));

  const kept = first.runId;
  g.clear();
  assert.equal(g.counts().nodes, 0);
  assert.equal(g.getRun(kept).status, 'succeeded', 'clearing the working graph keeps the run record');
});

test('lineage attributes a node to the run that wrote it', async () => {
  csv('left.csv', 'name,pop,region\nA,1,East\n');
  csv('right.csv', 'name,pop,region\nB,2,West\n');
  const g = new GraphStore();
  const left = cityFlow('left.csv', { id: 'left' });
  const right = cityFlow('right.csv', { id: 'right' });
  const pA = new Pipeline(left, { graph: g });
  await pA.runOnce();
  const firstSeen = g.getNode('City:A').props.ingested_at;
  const pB = new Pipeline(right, { graph: g });
  await pB.runOnce();
  const pA2 = new Pipeline(left, { graph: g });
  await pA2.runOnce();

  const cityA = g.getNode('City:A').props;
  const cityB = g.getNode('City:B').props;
  assert.deepEqual(cityA.source_runs, [pA.runId, pA2.runId], 'A records both runs that wrote it, in order');
  assert.equal(cityA.source_run, pA2.runId, 'source_run is the last writer');
  assert.equal(cityA.ingested_at, firstSeen, 'a later run does not move ingested_at');
  assert.deepEqual(cityB.source_runs, [pB.runId]);
  assert.notEqual(cityA.source_run, pB.runId);

  const linA = lineageOfNode(g, 'City:A');
  assert.deepEqual(linA.runs.map(r => r.runId), [pA.runId, pA2.runId]);
  assert.ok(linA.runs.every(r => r.runId !== pB.runId), 'A is not attributed to the run that wrote B');
  assert.equal(linA.stamp.source_ref, 'left.csv');
  assert.equal(linA.runs[0].inputs[0].ref, 'left.csv');
  assert.equal(linA.runs[0].flowHash, flowHash(left));

  const linB = lineageOfNode(g, 'City:B');
  assert.deepEqual(linB.runs.map(r => r.runId), [pB.runId]);
  assert.ok(!linB.runs.some(r => r.runId === pA.runId));

  const prodA = producedByRun(g, pA.runId);
  assert.deepEqual(prodA.nodes.map(n => n.id).sort(), ['City:A', 'Region:East']);
  assert.equal(prodA.edges.length, 1);
  assert.equal(prodA.edges[0].type, 'IN');
  assert.ok(prodA.nodes.every(n => n.id !== 'City:B'));
  const prodB = producedByRun(g, pB.runId);
  assert.deepEqual(prodB.nodes.map(n => n.id).sort(), ['City:B', 'Region:West']);
  assert.ok(prodB.nodes.every(n => n.id !== 'City:A'));
  assert.deepEqual(producedByRun(g, pA2.runId).nodes.map(n => n.id).sort(), ['City:A', 'Region:East']);
});

test('lineage keeps a failed run', async () => {
  const g = new GraphStore();
  const missing = cityFlow('missing.csv', { id: 'missing' });
  const blown = new Pipeline(missing, { graph: g });
  await assert.rejects(() => blown.runOnce(), /ENOENT|no such file/i);
  const failed = g.getRun(blown.runId);
  assert.ok(failed, 'a thrown run is still stored');
  assert.equal(failed.status, 'failed');
  assert.equal(failed.flowHash, flowHash(missing));
  assert.equal(failed.inputs[0].fingerprintKind, 'missing');
  assert.match(failed.error, /ENOENT|no such file/i);
  assert.ok(g.listRuns({ status: 'failed' }).some(r => r.runId === blown.runId));

  csv('bad.csv', 'name,pop\nA,1\n');
  const strictFlow = {
    id: 'bad-type', name: 'bad-type', baseDir: dir,
    steps: [
      { id: 'src', type: 'file', config: { path: 'bad.csv', topic: 'raw' } },
      sink({ raw: { nodes: [{ label: 'Nope', key: 'name', props: { pop: 'pop' } }] } }),
    ],
    links: [{ from: 'src', to: 'sink' }],
  };
  const gs = new GraphStore();
  await attachShacl(gs, { tbox: 'shop', mode: 'strict', log: () => {} });
  const rejected = new Pipeline(strictFlow, { graph: gs });
  await rejected.runOnce();
  const row = gs.getRun(rejected.runId);
  assert.ok(row, 'a SHACL rejection is still stored');
  assert.equal(row.status, 'failed');
  assert.equal(row.shacl.mode, 'strict');
  assert.ok(row.shacl.violations >= 1, 'violation count is on the run');
  assert.ok(row.shacl.rejected >= 1);
  assert.equal(gs.hasNode('Nope:A'), false, 'strict mode did not write the node');
  assert.equal(gs.listRuns().filter(r => r.status === 'failed').length, 1);
});

test('lineage provenance:false writes no run stamp', async () => {
  csv('off.csv', 'name,pop,region\nA,4,East\n');
  const flow = cityFlow('off.csv', { id: 'off', provenance: false });
  const g = new GraphStore();
  const p = new Pipeline(flow, { graph: g });
  await p.runOnce();
  const props = g.getNode('City:A').props;
  for (const k of ['source_step', 'source_type', 'source_ref', 'source_vintage', 'source_run', 'source_runs', 'ingested_at', 'last_ingested_at']) {
    assert.equal(props[k], undefined, `${k} stays off when provenance is false`);
  }
  assert.equal(props.pop, '4');
  const run = g.getRun(p.runId);
  assert.equal(run.status, 'succeeded', 'the run record is kept when the stamp is off');
  assert.ok(run.counts.nodesWritten >= 1);
  const produced = producedByRun(g, p.runId);
  assert.deepEqual(produced.nodes, [], 'nodes are not traced to the run when the stamp is off');
  assert.deepEqual(produced.edges, []);
  const lin = lineageOfNode(g, 'City:A');
  assert.deepEqual(lin.runs, []);
  assert.deepEqual(lin.stamp.source_runs, []);
});

test('lineage queries over HTTP stay on 127.0.0.1 and the CLI reads the same store', async () => {
  csv('http.csv', 'name,pop,region\nA,5,East\n');
  const graphFile = join(dir, 'lineage.db');
  const S = await startServer({ port: 0, graphFile, dataDir: join(dir, 'http-data'), log: () => {} });
  try {
    const addr = S.server.address();
    assert.equal(addr.address, '127.0.0.1');
    S.app.flow = cityFlow('http.csv', { id: 'http-flow' });
    await S.app.run('batch');
    const runId = S.app.pipe.runId;
    const base = `http://127.0.0.1:${addr.port}`;
    const runs = await fetch(`${base}/api/lineage/runs?flowId=http-flow`).then(r => r.json());
    assert.ok(runs.runs.some(r => r.runId === runId && r.status === 'succeeded'));
    const one = await fetch(`${base}/api/lineage/run?id=${encodeURIComponent(runId)}`).then(r => r.json());
    assert.equal(one.run.runId, runId);
    assert.ok(one.nodes.some(n => n.id === 'City:A'));
    const node = await fetch(`${base}/api/lineage/node?id=${encodeURIComponent('City:A')}`).then(r => r.json());
    assert.deepEqual(node.runs.map(r => r.runId), [runId]);
    assert.equal(node.stamp.source_ref, 'http.csv');
  } finally {
    await S.close();
  }
  const root = fileURLToPath(new URL('..', import.meta.url));
  const cli = spawnSync(process.execPath, ['src/lineage-cli.js', '--graph', graphFile, 'node', 'City:A'], { cwd: root, encoding: 'utf8' });
  assert.equal(cli.status, 0, cli.stderr);
  const body = JSON.parse(cli.stdout);
  assert.equal(body.node.id, 'City:A');
  assert.equal(body.runs.length, 1);
  assert.equal(body.runs[0].flowId, 'http-flow');
  assert.equal(body.stamp.source_runs[0], body.runs[0].runId);
});
