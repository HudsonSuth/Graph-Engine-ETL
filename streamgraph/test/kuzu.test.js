// Kùzu mirror: change-log replay into Cypher-queryable tables, read-only guard, sink, /api/cypher + /api/ask.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { GraphStore } from '../src/graph.js';
import { KuzuGraph, assertReadOnly, extractCypher } from '../src/kuzu.js';
import { SyncOut } from '../src/syncout/index.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { startServer } from '../src/app.js';

let dir;
before(() => { dir = mkdtempSync(join(tmpdir(), 'sg-kuzu-')); });
after(() => { // kuzu may still hold the dir for a moment after close; retry instead of failing the suite
  for (let i = 0; i < 10; i++) { try { rmSync(dir, { recursive: true, force: true }); return; } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100 * (i + 1)); } }
});

function graph() {
  const g = new GraphStore();
  g.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ana', age: 30, vip: true });
  g.upsertNode('Customer:c2', 'Customer', 'c2', { name: 'Bo' });
  g.upsertNode('Order:o1', 'Order', 'o1', { total: 42.5 });
  g.upsertEdge('PLACED', 'Customer:c1', 'Order:o1', { at: '2026-01-01' });
  return g;
}

test('kuzu mirror: snapshot, cypher join, incremental change, new prop, wipe', async () => {
  const g = graph(), k = await new KuzuGraph({ file: ':memory:' }).open();
  try {
    await k.syncFrom(g);
    assert.equal(k.lastError, null);
    const rows = await k.query('MATCH (c:Customer)-[e:PLACED]->(o:`Order`) RETURN c.key AS customer, c.name AS name, o.total AS total, e.at AS at');
    assert.deepEqual(rows, [{ customer: 'c1', name: 'Ana', total: 42.5, at: '2026-01-01' }]);

    // incremental: prop update + new prop + edge delete, replayed from the change log
    g.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ana', age: 31, vip: true, city: 'Lisbon' });
    g.deleteEdge('Customer:c1-[PLACED]->Order:o1');
    await k.syncFrom(g);
    assert.equal(k.lastError, null);
    assert.deepEqual(await k.query('MATCH (c:Customer) RETURN c.key AS k, c.age AS age ORDER BY k'),
      [{ k: 'c1', age: 31 }, { k: 'c2', age: null }]);
    assert.deepEqual(await k.query('MATCH ()-[e:PLACED]->() RETURN count(*) AS c'), [{ c: 0 }]);

    // wipe: new epoch forces a full snapshot; the mirror ends up empty too
    g.clear();
    await k.syncFrom(g);
    assert.deepEqual(await k.query('MATCH (c:Customer) RETURN count(*) AS c'), [{ c: 0 }]);
    const si = k.schemaInfo();
    assert.deepEqual(si.nodeTables.find(t => t.label === 'Customer').props.sort(), ['age', 'city', 'key', 'name', 'vip']);
    assert.deepEqual(si.relTables, [{ name: 'PLACED', type: 'PLACED', from: 'Customer', to: 'Order' }]);
  } finally { await k.close(); }
});

test('kuzu read-only guard and cypher extraction', async () => {
  assert.equal(extractCypher('```cypher\nMATCH (n) RETURN n\n```'), 'MATCH (n) RETURN n');
  assert.equal(extractCypher('  MATCH (n) RETURN n; '), 'MATCH (n) RETURN n');
  assert.equal(assertReadOnly("MATCH (p:Port {name: 'CREATE'}) RETURN p"), "MATCH (p:Port {name: 'CREATE'}) RETURN p"); // forbidden word inside a string is fine
  for (const bad of ['CREATE (n:Hack)', 'MATCH (n) DETACH DELETE n', 'MATCH (n) SET n.x=1', 'CALL show_tables() RETURN *', 'MATCH (n) RETURN n; DROP TABLE x'])
    assert.throws(() => assertReadOnly(bad), /read-only/i);
});

test('kuzu sync-out sink: snapshot through SyncOut with masking, then delete', async () => {
  const g = graph(), policy = new PolicyStore();
  g.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ana', email: 'ada@x.io' });
  policy.register(g.schema());
  policy.setField('Customer', 'name', 'low');
  policy.setField('Customer', 'email', 'high');
  const k = await new KuzuGraph({ file: ':memory:' }).open();
  try {
    const so = new SyncOut({ graph: g, engine: new AbacEngine(policy), checkpointFile: join(dir, 'kuzu-cp.json'), factories: { kuzu: { kuzu: k } } });
    await so.load(); await so.configure([{ id: 'kz', name: 'Kuzu', kind: 'kuzu', settings: {}, asUser: 'sync-service' }]);
    await so.cycle();
    assert.equal(so.status()[0].health, 'green');
    const rows = await k.query('MATCH (c:Customer) RETURN c.key AS k, c.name AS name, c.email AS email ORDER BY k');
    assert.deepEqual(rows, [{ k: 'c1', name: 'Ana', email: '[hidden]' }, { k: 'c2', name: 'Bo', email: null }]);
    g.deleteNode('Customer:c2');
    await so.cycle();
    assert.deepEqual(await k.query('MATCH (c:Customer) RETURN c.key AS k'), [{ k: 'c1' }]);
  } finally { await k.close(); }
});

test('kuzu server routes: status, cypher, guard, ask with a fake model, ask without model', async () => {
  const { server, app, close } = await startServer({ port: 0, kuzuFile: ':memory:', dataDir: join(dir, 'data') });
  const url = `http://127.0.0.1:${server.address().port}`;
  app.graph.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ana' });
  app.graph.upsertNode('Order:o1', 'Order', 'o1', { total: 9 });
  app.graph.upsertEdge('PLACED', 'Customer:c1', 'Order:o1', {});
  await app.kuzu.syncFrom(app.graph); // deterministic: sync before reading status
  try {
    const status = await (await fetch(`${url}/api/kuzu`)).json();
    assert.equal(status.enabled, true);
    assert.ok(status.nodeTables.some(t => t.label === 'Customer'));
    const cy = await (await fetch(`${url}/api/cypher`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cypher: 'MATCH (c:Customer) RETURN c.key AS k' }) })).json();
    assert.deepEqual(cy.rows, [{ k: 'c1' }]);
    const bad = await (await fetch(`${url}/api/cypher`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ cypher: 'MATCH (n) DETACH DELETE n' }) })).json();
    assert.match(bad.error, /read-only/i);
    // fresh studio default (local-llama) exists but ollama is not running in tests -> the ask fails with a model error
    const noModelRes = await fetch(`${url}/api/ask`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: 'who placed orders?' }) });
    const noModel = await noModelRes.json();
    assert.ok(noModelRes.status >= 400, `expected an error status, got ${noModelRes.status}`);
    assert.match(String(noModel.error || noModel.cypher || ''), /model|No model/i);
    // fake model -> cypher is extracted and executed
    app.llmContext = () => ({ model: { invoke: async () => ({ content: '```cypher\nMATCH (c:Customer)-[:PLACED]->(o:`Order`) RETURN c.key AS customer, o.total AS total\n```' }) } });
    const ask = await (await fetch(`${url}/api/ask`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: 'who placed orders?' }) })).json();
    assert.equal(ask.cypher.startsWith('MATCH'), true);
    assert.deepEqual(ask.rows, [{ customer: 'c1', total: 9 }]);
    // a model that writes gets rejected by the guard -> 422
    app.llmContext = () => ({ model: { invoke: async () => ({ content: 'CREATE (n:Bad)' }) } });
    const evil = await (await fetch(`${url}/api/ask`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ question: 'x' }) })).json();
    assert.match(evil.error, /Model query failed/);
  } finally { await close(); }
});
