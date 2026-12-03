// Shop and sanctions TBoxes, plus strict rejection for every seeded demo.
// A loaded demo must have zero violations. A bad record must not be written.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { GraphStore, edgeId } from '../src/graph.js';
import { attachShacl, ShaclRejection } from '../src/shacl/gate.js';
import { auditGraph } from '../src/shacl/validate.js';
import { loadSeededDemo } from '../src/shacl/demos.js';
import { latestBatchReport, clearBatchReport } from '../src/shacl/batch.js';
import { CypherSink } from '../src/syncout/sinks.js';
import { startServer } from '../src/app.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

function assertRejected(fn, { id, shape }) {
  assert.throws(fn, err => {
    assert.ok(err instanceof ShaclRejection, err && err.message);
    assert.equal(err.code, 'shacl');
    assert.ok(err.violations.some(v => v.id === id && v.shape === shape && typeof v.message === 'string' && v.message.length > 0));
    return true;
  });
}

async function strictCount(name) {
  const { graph, tbox, include } = await loadSeededDemo(name);
  const violations = await auditGraph(graph, tbox, { include });
  const dest = new GraphStore(':memory:');
  await attachShacl(dest, { tbox, mode: 'strict', log: () => {} });
  const keep = new Set(graph.nodes().filter(include).map(n => n.id));
  for (const node of graph.nodes()) if (keep.has(node.id)) dest.upsertNode(node.id, node.label, node.key, node.props);
  for (const edge of graph.edges()) if (keep.has(edge.from) && keep.has(edge.to)) dest.upsertEdge(edge.type, edge.from, edge.to, edge.props);
  assert.equal(dest.validation.violations.length, 0, `${name} strict replay recorded a violation`);
  return violations.length;
}

test('seeded demos load with zero SHACL violations in strict mode', { timeout: 180000 }, async () => {
  const counts = {
    maritime: await strictCount('maritime'),
    shop: await strictCount('shop'),
    sanctions: await strictCount('sanctions'),
  };
  console.log(`P1 strict violations maritime=${counts.maritime} shop=${counts.shop} sanctions=${counts.sanctions}`);
  assert.deepEqual(counts, { maritime: 0, shop: 0, sanctions: 0 });
});

test('a graph with no TBox mapped keeps writing unknown labels', async () => {
  const graph = new GraphStore();
  await attachShacl(graph, { tbox: null, mode: 'strict', log: () => {} });
  graph.upsertNode('Coupon:1', 'Coupon', '1', {});
  graph.upsertEdge('PLACED', 'Coupon:1', 'Coupon:1', {});
  assert.equal(graph.hasNode('Coupon:1'), true);
  assert.equal(graph.validation.violations.length, 0);
});

test('maritime strict mode rejects a bad record and writes nothing', async () => {
  const graph = new GraphStore();
  await attachShacl(graph, { tbox: 'maritime', mode: 'strict', log: () => {} });
  const before = () => graph.counts();
  let counts = before();
  assertRejected(() => graph.upsertNode('Vessel:1', 'Vessel', '1', { mmsi: '1' }), { id: 'Vessel:1', shape: 'Vessel' });
  assert.deepEqual(before(), counts);
  counts = before();
  assertRejected(() => graph.upsertNode('Position:p', 'Position', 'p', { lat: 'north', lon: 1, ts: '2018-01-01T00:00:04Z' }), { id: 'Position:p', shape: 'Position' });
  assert.equal(graph.hasNode('Position:p'), false);
  assert.deepEqual(before(), counts);
  counts = before();
  assertRejected(() => graph.upsertNode('Buoy:1', 'Buoy', '1', { name: 'Mark' }), { id: 'Buoy:1', shape: 'Buoy' });
  assert.equal(graph.hasNode('Buoy:1'), false);
  graph.upsertNode('Vessel:a', 'Vessel', 'a', { name: 'A' });
  graph.upsertNode('Vessel:b', 'Vessel', 'b', { name: 'B' });
  counts = before();
  const edge = edgeId('NEAR_PORT', 'Vessel:a', 'Vessel:b');
  assertRejected(() => graph.upsertEdge('NEAR_PORT', 'Vessel:a', 'Vessel:b', {}), { id: edge, shape: 'NEAR_PORT' });
  assert.equal(graph.getEdge(edge), undefined);
  assert.deepEqual(before(), counts);
});

test('shop strict mode rejects a bad record and writes nothing', async () => {
  const graph = new GraphStore();
  await attachShacl(graph, { tbox: 'shop', mode: 'strict', log: () => {} });
  const before = () => graph.counts();
  let counts = before();
  assertRejected(() => graph.upsertNode('Customer:noname', 'Customer', 'noname', { email: 'a@b.c' }), { id: 'Customer:noname', shape: 'Customer' });
  assert.equal(graph.hasNode('Customer:noname'), false);
  assert.deepEqual(before(), counts);
  counts = before();
  assertRejected(() => graph.upsertNode('Customer:bad', 'Customer', 'bad', { name: 'Ada', points: 'lots' }), { id: 'Customer:bad', shape: 'Customer' });
  assert.equal(graph.hasNode('Customer:bad'), false);
  counts = before();
  assertRejected(() => graph.upsertNode('Coupon:1', 'Coupon', '1', { name: 'SAVE' }), { id: 'Coupon:1', shape: 'Coupon' });
  assert.equal(graph.hasNode('Coupon:1'), false);
  graph.upsertNode('Product:p', 'Product', 'p', { name: 'Hat', price: 10 });
  graph.upsertNode('Order:o', 'Order', 'o', { total: 10, big: false, ts: '2026-11-12T09:00:00Z' });
  counts = before();
  const edge = edgeId('PLACED', 'Product:p', 'Order:o');
  assertRejected(() => graph.upsertEdge('PLACED', 'Product:p', 'Order:o', {}), { id: edge, shape: 'PLACED' });
  assert.equal(graph.getEdge(edge), undefined);
  assert.deepEqual(before(), counts);
});

test('sanctions strict mode rejects a bad record and writes nothing', async () => {
  const graph = new GraphStore();
  await attachShacl(graph, { tbox: 'sanctions', mode: 'strict', log: () => {} });
  const before = () => graph.counts();
  let counts = before();
  assertRejected(() => graph.upsertNode('Organization:x', 'Organization', 'x', { source: 'ofac' }), { id: 'Organization:x', shape: 'Organization' });
  assert.equal(graph.hasNode('Organization:x'), false);
  assert.deepEqual(before(), counts);
  counts = before();
  assertRejected(() => graph.upsertNode('Company:x', 'Company', 'x', { name: 'X' }), { id: 'Company:x', shape: 'Company' });
  assert.equal(graph.hasNode('Company:x'), false);
  graph.upsertNode('Organization:a', 'Organization', 'a', { name: 'A' });
  graph.upsertNode('Organization:b', 'Organization', 'b', { name: 'B' });
  graph.upsertNode('Country:US', 'Country', 'US', { name: 'United States', code: 'US' });
  counts = before();
  const range = edgeId('parent_of', 'Organization:a', 'Country:US');
  assertRejected(() => graph.upsertEdge('parent_of', 'Organization:a', 'Country:US', {}), { id: range, shape: 'parent_of' });
  assert.equal(graph.getEdge(range), undefined);
  counts = before();
  const typed = edgeId('same_as', 'Organization:a', 'Organization:b');
  assertRejected(() => graph.upsertEdge('same_as', 'Organization:a', 'Organization:b', { score: 'high' }), { id: typed, shape: 'same_as' });
  assert.equal(graph.getEdge(typed), undefined);
  assert.deepEqual(before(), counts);
});

test('strict mode rejects a Neo4j batch before the driver opens', async () => {
  let opened = false;
  const sink = new CypherSink({ url: 'bolt://127.0.0.1:7687', tbox: 'shop', shacl: 'strict' }, {
    driverFactory: async () => { opened = true; throw new Error('driver opened'); },
  });
  await assert.rejects(() => sink.apply({
    run: 1,
    nodes: [{ label: 'Customer', key: 'x', props: { email: 'a@b.c' } }],
    edges: [{ type: 'PLACED', from: { label: 'Product', key: 'p' }, to: { label: 'Order', key: 'o' }, props: {} }],
    delNodes: [],
    delEdges: [],
  }), err => {
    assert.equal(err.code, 'shacl');
    assert.ok(err.violations.length >= 2);
    for (const v of err.violations) {
      assert.equal(typeof v.id, 'string');
      assert.equal(typeof v.shape, 'string');
      assert.equal(typeof v.message, 'string');
      assert.ok(v.message.length > 0);
    }
    assert.ok(err.violations.some(v => v.id === 'Customer:x' && v.shape === 'Customer'));
    assert.ok(err.violations.some(v => v.shape === 'PLACED'));
    return true;
  });
  assert.equal(opened, false);
  opened = false;
  const fromGraph = new CypherSink({ url: 'bolt://127.0.0.1:7687', shacl: 'strict' }, {
    driverFactory: async () => { opened = true; throw new Error('driver opened'); },
  });
  await assert.rejects(() => fromGraph.apply({
    run: 1, tbox: 'shop',
    nodes: [{ label: 'Coupon', key: '1', props: { name: 'SAVE' } }],
    edges: [], delNodes: [], delEdges: [],
  }), err => err.code === 'shacl' && err.violations.some(v => v.id === 'Coupon:1' && v.shape === 'Coupon' && v.message));
  assert.equal(opened, false);
});

test('warn mode records a sync-out violation and still writes the batch', async () => {
  clearBatchReport();
  const calls = [];
  const sink = new CypherSink({ url: 'bolt://127.0.0.1:7687', tbox: 'shop', shacl: 'warn' }, {
    driverFactory: async () => ({
      session() {
        return {
          beginTransaction() {
            return { run: async (cypher) => { calls.push(cypher); }, commit: async () => {}, rollback: async () => {} };
          },
          close: async () => {},
        };
      },
      close: async () => {},
    }),
  });
  await sink.apply({ run: 1, nodes: [{ label: 'Customer', key: 'x', props: {} }], edges: [], delNodes: [], delEdges: [] });
  assert.ok(calls.length > 0);
  const report = latestBatchReport();
  assert.equal(report.tbox, 'shop');
  assert.equal(report.mode, 'warn');
  assert.ok(report.violations.some(v => v.id === 'Customer:x' && v.shape === 'Customer' && v.message));
});

test('GET /api/shacl on 127.0.0.1 returns the warn report and the write still lands', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-shacl-'));
  const S = await startServer({ port: 0, host: '127.0.0.1', dataDir: dir, log: () => {}, tbox: 'shop', syncIntervalMs: 100000 });
  try {
    S.app.graph.upsertNode('Customer:c', 'Customer', 'c', { email: 'a@b.c' });
    assert.equal(S.app.graph.hasNode('Customer:c'), true);
    const res = await fetch(`http://127.0.0.1:${S.app.port}/api/shacl`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.ok(body.ingest.violations.some(v => v.id === 'Customer:c' && v.shape === 'Customer' && v.message));
    assert.equal(body.ingest.tbox, 'shop');
  } finally {
    await S.close();
    // Windows keeps the temp directory locked for a moment after the server closes.
    for (let i = 0; i < 8; i++) {
      try { rmSync(dir, { recursive: true, force: true }); break; }
      catch (err) {
        if (i === 7) throw err;
        await new Promise(r => setTimeout(r, 250));
      }
    }
  }
});

test('the report CLI prints a strict shop audit and does not listen', () => {
  const r = spawnSync(process.execPath, ['src/shacl/report.js', '--demo', 'shop'], { cwd: ROOT, encoding: 'utf8', timeout: 60000 });
  assert.equal(r.status, 0, r.stderr || r.stdout);
  const report = JSON.parse(r.stdout);
  assert.equal(report.demo, 'shop');
  assert.equal(report.tbox, 'shop');
  assert.equal(report.mode, 'strict');
  assert.equal(report.count, 0);
  assert.ok(report.nodes > 0);
});
