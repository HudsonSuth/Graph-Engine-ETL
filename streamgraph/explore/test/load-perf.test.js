// Initial-load optimizations: HTTP compression, one-pass snapshots, demo readiness, map-mode layout skip,
// and the geo nearest-place index. Byte and timing budgets are loose on purpose; the bench script prints the tight numbers.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync, brotliDecompressSync, inflateSync } from 'node:zlib';
import { createExplore, loadConfig } from '../server/app.js';
import { startCombined } from '../combined.js';
import { buildGeoGraph, loadGeoFixture } from '../demos/geo/graph.js';
import { haversineM } from '../shared/geo-core.js';
import { initialLayoutPlan } from '../client/load-plan.js';

function handle(ex, path, { method = 'GET', headers = {}, body = null } = {}) {
  return new Promise((resolve, reject) => {
    const res = {
      headersSent: false, code: 0, headers: {},
      writeHead(c, h) { this.code = c; this.headers = h || {}; this.headersSent = true; },
      end(b) { resolve({ status: this.code, headers: this.headers, body: Buffer.isBuffer(b) ? b : Buffer.from(b ?? '') }); },
      write() {},
    };
    const req = { method, headers, on(ev, fn) {
      if (ev === 'data' && body) fn(Buffer.from(body));
      if (ev === 'end') fn();
      if (ev === 'error') { /* unused */ }
      return this;
    } };
    ex.handle(req, res, new URL(path, 'http://127.0.0.1')).catch(reject);
  });
}
const decode = (res) => {
  const enc = res.headers['content-encoding'];
  const buf = enc === 'gzip' ? gunzipSync(res.body) : enc === 'br' ? brotliDecompressSync(res.body) : enc === 'deflate' ? inflateSync(res.body) : res.body;
  return JSON.parse(buf.toString());
};

test('map mode, a saved view, and presenter mode skip the initial force layout', () => {
  assert.deepEqual(initialLayoutPlan('map'), { run: false, reason: 'map' });
  assert.deepEqual(initialLayoutPlan('split'), { run: true, reason: 'split' });
  assert.deepEqual(initialLayoutPlan('graph'), { run: true, reason: 'graph' });
  assert.equal(initialLayoutPlan(undefined).run, true);
  assert.deepEqual(initialLayoutPlan('graph', { view: 'wir-rtx-5060' }), { run: false, reason: 'view' });
  assert.deepEqual(initialLayoutPlan('graph', { present: true }), { run: false, reason: 'present' });
  assert.deepEqual(initialLayoutPlan('split', { view: 'geo-split' }), { run: false, reason: 'view' });
});

test('session JSON negotiates gzip, br and deflate without dropping fields', async () => {
  const ex = await createExplore({ log: null });
  await ex.synthetic(1500, 3000, 3);
  const plain = await handle(ex, '/api/explore/session', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
  assert.equal(plain.status, 200);
  assert.equal(plain.headers['content-encoding'], undefined);
  const plainJson = JSON.parse(plain.body.toString());
  assert.equal(plain.headers['content-type'], 'application/json');
  assert.ok(plain.body.length > 200_000, `plain session is ${plain.body.length} bytes`);

  for (const [accept, enc, ratio] of [['gzip', 'gzip', 4], ['br', 'br', 3], ['deflate', 'deflate', 4], ['gzip, deflate, br', 'br', 3]]) {
    const res = await handle(ex, '/api/explore/session', { method: 'POST', headers: { 'content-type': 'application/json', 'accept-encoding': accept }, body: '{}' });
    assert.equal(res.status, 200, accept);
    assert.equal(res.headers['content-encoding'], enc, accept);
    assert.equal(res.headers.vary, 'Accept-Encoding');
    assert.ok(res.body.length * ratio < plain.body.length, `${accept} ${res.body.length} vs plain ${plain.body.length}`);
    const body = decode(res);
    assert.equal(body.snapshot.items.length, plainJson.snapshot.items.length);
    const node = body.snapshot.items.find(i => i.kind === 'node');
    assert.equal(node.kind, 'node');
    assert.equal(typeof node.properties.score, 'number');
    assert.equal(node.sources[0].sourceId, 'synthetic');
    assert.match(node.sources[0].fetchedAt, /Z$/);
    assert.equal(node.sources[0].nativeId, node.id);
    assert.equal(node.version, 1);
    assert.ok(node.updatedAt);
  }

  const identity = await handle(ex, '/api/explore/session', { method: 'POST', headers: { 'accept-encoding': 'identity', 'content-type': 'application/json' }, body: '{}' });
  assert.equal(identity.headers['content-encoding'], undefined);
  const refused = await handle(ex, '/api/explore/session', { method: 'POST', headers: { 'accept-encoding': 'gzip;q=0, identity;q=1', 'content-type': 'application/json' }, body: '{}' });
  assert.equal(refused.headers['content-encoding'], undefined);

  const tiny = await handle(ex, '/api/explore/session', { method: 'POST', headers: { 'accept-encoding': 'gzip', 'content-type': 'application/json' }, body: JSON.stringify({ follow: false }) });
  assert.equal(tiny.headers['content-encoding'], undefined, 'a small snapshot stays uncompressed');
  assert.equal(decode(tiny).snapshot.items.length, 0);

  const t0 = performance.now();
  const timed = await handle(ex, '/api/explore/session', { method: 'POST', headers: { 'accept-encoding': 'br', 'content-type': 'application/json' }, body: '{}' });
  const ms = performance.now() - t0;
  assert.equal(timed.status, 200);
  assert.ok(ms < 2000, `1500-node session took ${ms.toFixed(0)} ms`);
  await ex.close();
});

test('a follow snapshot is one visible working set, including a type filter', async () => {
  const ex = await createExplore({ log: null });
  await ex.synthetic(400, 800, 1);
  const all = ex.service.openSession({ principal: ex.config.principal, follow: true });
  const nodes = all.snapshot.items.filter(i => i.kind === 'node');
  assert.equal(nodes.length, 400);
  const people = ex.service.openSession({ principal: ex.config.principal, follow: true, types: ['Person'] });
  const kept = people.snapshot.items.filter(i => i.kind === 'node');
  assert.ok(kept.length > 0 && kept.length < 400);
  assert.ok(kept.every(n => n.type === 'Person'));
  const empty = ex.service.openSession({ principal: ex.config.principal, follow: false });
  assert.equal(empty.snapshot.items.length, 0);
  await ex.close();
});

test('geo nearest-place index matches a full scan, including date-line quakes', () => {
  const fx = loadGeoFixture();
  const since = Date.parse('2026-10-01');
  const quakes = fx.quakes.filter(q => q[1] >= since);
  const sample = quakes.filter((q, i) => i % 70 === 0 || q[3] > 170 || q[3] < -170);
  const places = fx.places.map(p => ({ id: `ne:place:${p[0]}`, lat: p[2], lon: p[3] }));
  const g = buildGeoGraph({ ...fx, quakes: sample }, { since: null });
  assert.equal(g.nodes.filter(n => n.type === 'Earthquake').length, sample.length);
  for (const q of sample) {
    let best = null, bd = Infinity;
    for (const p of places) { const d = haversineM({ lat: q[2], lon: q[3] }, p); if (d < bd) { bd = d; best = p; } }
    const link = g.links.find(l => l.id === `near:${q[0]}`);
    if (!best || bd > 300000) assert.equal(link, undefined, q[0]);
    else {
      assert.ok(link, q[0]);
      assert.equal(link.toId, best.id, q[0]);
      assert.equal(link.properties.distanceKm, Math.round(bd / 100) / 10, q[0]);
    }
  }
});

test('holdReady does not snapshot a graph that is still loading', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sgx-ready-'));
  const app = await startCombined({ port: 0, dataDir: dir, log: null, config: loadConfig(join(dir, 'none.json')), holdReady: true });
  try {
    assert.equal(app.ready, false);
    let landed = false;
    const pending = fetch(`http://127.0.0.1:${app.port}/api/explore/session`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' }).then(async r => { landed = true; return r.json(); });
    await new Promise(r => setTimeout(r, 80));
    assert.equal(landed, false, 'the session request waits');
    const p = app.ex.producer('synthetic');
    for (let i = 0; i < 25; i++) p.push('node.upsert', { id: `n${i}`, type: 'Person', label: `P${i}`, properties: { n: i } });
    await p.flush();
    assert.equal(landed, false, 'ingest finishing is not enough; the demo has to mark ready');
    app.markReady();
    const body = await pending;
    assert.equal(body.snapshot.items.filter(i => i.kind === 'node').length, 25);
    const again = await (await fetch(`http://127.0.0.1:${app.port}/api/explore/stats`)).json();
    assert.equal(again.counts.nodes, 25);
  } finally {
    await app.close();
    rmSync(dir, { recursive: true, force: true });
  }
});
