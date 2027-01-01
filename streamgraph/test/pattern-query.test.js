// Built-in Cypher subset: parser, executor, access, limits, and Kùzu agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine, MASK } from '../src/abac/engine.js';
import { compilePolicy, REDACTED } from '../src/markings.js';
import { parseQuery, runPatternQuery, buildAccess } from '../src/pattern-query/index.js';
import { startServer } from '../src/app.js';
import { createDatasetRoles } from '../src/auth/dataset-roles.js';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';


function shop() {
  const g = new GraphStore();
  g.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ada', tier: 'gold', age: 30, city: 'Austin', email: 'ada@x.io', joined: '2024-01-15' });
  g.upsertNode('Customer:c2', 'Customer', 'c2', { name: 'Ben', tier: 'silver', age: 20, city: 'Boston', email: 'ben@y.io', joined: '2025-06-01' });
  g.upsertNode('Customer:c3', 'Customer', 'c3', { name: 'Cy', tier: 'gold', age: 41, city: 'Austin', email: 'cy@z.io', joined: '2023-11-20' });
  g.upsertNode('Order:o1', 'Order', 'o1', { total: 42, at: '2026-01-02' });
  g.upsertNode('Order:o2', 'Order', 'o2', { total: 9, at: '2025-12-01' });
  g.upsertNode('Product:p1', 'Product', 'p1', { name: 'Mug', price: 12 });
  g.upsertNode('Product:p2', 'Product', 'p2', { name: 'Tea', price: 4 });
  g.upsertNode('Staff:s1', 'Staff', 's1', { name: 'Mo' });
  g.upsertEdge('PLACED', 'Customer:c1', 'Order:o1', { at: '2026-01-02' });
  g.upsertEdge('PLACED', 'Customer:c2', 'Order:o2', { at: '2025-12-01' });
  g.upsertEdge('CONTAINS', 'Order:o1', 'Product:p1', {});
  g.upsertEdge('CONTAINS', 'Order:o2', 'Product:p2', {});
  g.upsertEdge('KNOWS', 'Customer:c1', 'Customer:c2', {});
  g.upsertEdge('KNOWS', 'Customer:c2', 'Customer:c3', {});
  g.upsertEdge('KNOWS', 'Customer:c3', 'Customer:c1', {});
  g.upsertEdge('WORKS_WITH', 'Staff:s1', 'Customer:c1', {});
  return g;
}

const CONFORMANCE = [
  { name: 'label match', q: 'MATCH (c:Customer) RETURN c.key AS k ORDER BY k', keys: r => r.map(x => x.k), expect: ['c1', 'c2', 'c3'] },
  { name: 'equality', q: 'MATCH (c:Customer) WHERE c.tier = "gold" RETURN c.key AS k ORDER BY k', keys: r => r.map(x => x.k), expect: ['c1', 'c3'] },
  { name: 'OR', q: 'MATCH (c:Customer) WHERE c.tier = "silver" OR c.city = "Austin" RETURN c.key AS k ORDER BY k', keys: r => r.map(x => x.k), expect: ['c1', 'c2', 'c3'] },
  { name: 'AND parentheses NOT', q: 'MATCH (c:Customer) WHERE (c.city = "Austin" OR c.city = "Boston") AND NOT c.tier = "silver" RETURN c.key AS k ORDER BY k', keys: r => r.map(x => x.k), expect: ['c1', 'c3'] },
  { name: 'range', q: 'MATCH (c:Customer) WHERE c.age >= 21 AND c.age <= 40 RETURN c.key AS k', keys: r => r.map(x => x.k), expect: ['c1'] },
  { name: 'IN list', q: 'MATCH (c:Customer) WHERE c.tier IN ["silver", "bronze"] RETURN c.key AS k', keys: r => r.map(x => x.k), expect: ['c2'] },
  { name: 'STARTS WITH', q: 'MATCH (c:Customer) WHERE c.name STARTS WITH "A" RETURN c.name AS name', keys: r => r.map(x => x.name), expect: ['Ada'] },
  { name: 'ENDS WITH', q: 'MATCH (c:Customer) WHERE c.email ENDS WITH "y.io" RETURN c.key AS k', keys: r => r.map(x => x.k), expect: ['c2'] },
  { name: 'CONTAINS', q: 'MATCH (p:Product) WHERE p.name CONTAINS "u" RETURN p.key AS k', keys: r => r.map(x => x.k), expect: ['p1'] },
  { name: 'IS NULL', q: 'MATCH (c:Customer) WHERE c.nickname IS NULL RETURN count(*) AS n', keys: r => r.map(x => x.n), expect: [3] },
  { name: 'date compare', q: 'MATCH (c:Customer) WHERE c.joined >= "2025-01-01" RETURN c.key AS k', keys: r => r.map(x => x.k), expect: ['c2'] },
  { name: 'outgoing hop', q: 'MATCH (c:Customer)-[:PLACED]->(o:Order) RETURN c.key AS c, o.key AS o ORDER BY c', keys: r => r.map(x => `${x.c}>${x.o}`), expect: ['c1>o1', 'c2>o2'] },
  { name: 'incoming hop', q: 'MATCH (o:Order)<-[:PLACED]-(c:Customer) WHERE o.key = "o1" RETURN c.key AS k', keys: r => r.map(x => x.k), expect: ['c1'] },
  { name: 'either direction', q: 'MATCH (c:Customer {key:"c1"})-[:KNOWS]-(x:Customer) RETURN x.key AS k ORDER BY k', keys: r => r.map(x => x.k), expect: ['c2', 'c3'] },
  { name: 'type alternation', q: 'MATCH (c:Customer {key:"c1"})-[:PLACED|WORKS_WITH]->(x) RETURN x.key AS k ORDER BY k', keys: r => r.map(x => x.k), expect: ['o1'] },
  { name: 'label alternation', q: 'MATCH (n:Customer|Staff) RETURN n.key AS k ORDER BY k', keys: r => r.map(x => x.k), expect: ['c1', 'c2', 'c3', 's1'] },
  { name: 'comma join', q: 'MATCH (c:Customer {key:"c1"}), (p:Product {key:"p2"}) RETURN c.key AS c, p.key AS p', keys: r => r.map(x => `${x.c},${x.p}`), expect: ['c1,p2'] },
  { name: 'chain', q: 'MATCH (c:Customer)-[:PLACED]->(o:Order)-[:CONTAINS]->(p:Product) RETURN c.key AS c, p.name AS p ORDER BY c', keys: r => r.map(x => `${x.c}:${x.p}`), expect: ['c1:Mug', 'c2:Tea'] },
  { name: 'var-length 1..2', q: 'MATCH (c:Customer {key:"c1"})-[:KNOWS*1..2]->(x:Customer) RETURN DISTINCT x.key AS k ORDER BY k', keys: r => r.map(x => x.k), expect: ['c2', 'c3'] },
  { name: 'var-length upper bound', q: 'MATCH (c:Customer {key:"c1"})-[:KNOWS*1..1]->(x:Customer) RETURN x.key AS k ORDER BY k', keys: r => r.map(x => x.k), expect: ['c2'] },
  { name: 'parameter', q: 'MATCH (c:Customer) WHERE c.city = $city RETURN c.key AS k ORDER BY k', params: { city: 'Austin' }, keys: r => r.map(x => x.k), expect: ['c1', 'c3'] },
  { name: 'aggregate count', q: 'MATCH (c:Customer) RETURN count(*) AS n', keys: r => r.map(x => x.n), expect: [3] },
  { name: 'aggregate avg', q: 'MATCH (o:Order) RETURN avg(o.total) AS a', keys: r => r.map(x => x.a), expect: [25.5] },
  { name: 'DISTINCT skip limit', q: 'MATCH (c:Customer) RETURN DISTINCT c.tier AS tier ORDER BY tier SKIP 1 LIMIT 1', keys: r => r.map(x => x.tier), expect: ['silver'] },
];

test('conformance table: Cypher subset queries return the expected rows', async () => {
  const g = shop();
  for (const row of CONFORMANCE) {
    const ran = await runPatternQuery(g, row.q, { params: row.params || {}, maxRows: 50 });
    assert.deepEqual(row.keys(ran.rows), row.expect, row.name);
  }
});

test('parser reports positions and rejects writes', () => {
  assert.throws(() => parseQuery('MATCH (n:Customer) RETURN'), e => e.line === 1 && e.column > 1 && /Expected/.test(e.message));
  assert.throws(() => parseQuery('MATCH (n) CREATE (m) RETURN n'), e => e.code === 'write' && /CREATE/.test(e.message));
  assert.throws(() => parseQuery('MATCH (n) DELETE n'), e => e.code === 'write');
  assert.throws(() => parseQuery('MATCH (n) SET n.x = 1 RETURN n'), e => e.code === 'write');
  assert.throws(() => parseQuery('CALL db.labels()'), e => e.code === 'write' || /MATCH/.test(e.message));
});

test('access rules and markings never leak a hidden record or field', async () => {
  const g = shop();
  g.upsertNode('Secret:z1', 'Secret', 'z1', { name: 'Vault', code: 'classified-token' });
  g.markings = compilePolicy({
    clearance: 'PUBLIC',
    types: { Secret: 'PII' },
    properties: { Customer: { email: 'PII' } },
  });
  const store = new PolicyStore(':memory:');
  store.putUser({ id: 'owner', name: 'Owner', role: 'admin', clearance: 3 });
  store.putUser({ id: 'analyst', name: 'Ann', role: 'analyst', clearance: 1 });
  for (const label of ['Customer', 'Order', 'Product', 'Staff', 'Secret', 'PLACED', 'CONTAINS', 'KNOWS', 'WORKS_WITH']) {
    store.setEntity(label, { tags: [], classification: 0 });
  }
  store.setEntity('Secret', { tags: ['pii'], classification: 2 });
  store.setField('Customer', 'name', 'low');
  store.setField('Customer', 'tier', 'low');
  store.setField('Customer', 'age', 'low');
  store.setField('Customer', 'city', 'low');
  store.setField('Customer', 'email', 'high');
  store.setField('Customer', 'joined', 'low');
  store.setField('Order', 'total', 'low');
  store.setField('Order', 'at', 'low');
  store.setField('Product', 'name', 'low');
  store.setField('Product', 'price', 'low');
  store.setField('Staff', 'name', 'low');
  store.putRule({ id: 'read', name: 'read', effect: 'allow', enabled: true, subjects: { roles: ['*'] }, actions: ['read', 'query'], resources: { entities: ['*'] } });
  store.putRule({ id: 'nosecret', name: 'no secret', effect: 'deny', enabled: true, subjects: { roles: ['analyst'] }, actions: ['read', 'query'], resources: { entities: ['Secret'] } });
  const engine = new AbacEngine(store);
  const analyst = engine.subject('analyst');
  const access = await buildAccess({ engine, subject: analyst, graph: g, markings: g.markings, action: 'query' });

  const hiddenType = await runPatternQuery(g, 'MATCH (s:Secret) RETURN s.key AS k, s.code AS code', { access, maxRows: 20 });
  assert.equal(hiddenType.rows.length, 0);
  assert.ok(!JSON.stringify(hiddenType).includes('classified-token'));

  await assert.rejects(
    () => runPatternQuery(g, 'MATCH (c:Customer) WHERE c.email = "ada@x.io" RETURN c.key AS k', { access, maxRows: 20 }),
    e => e.status === 403 && /hidden/.test(e.message),
  );

  const masked = await runPatternQuery(g, 'MATCH (c:Customer {key:"c1"}) RETURN c', { access, maxRows: 20 });
  assert.equal(masked.rows.length, 1);
  const node = masked.rows[0].c;
  assert.equal(node.props.email === MASK || node.props.email === REDACTED, true);
  assert.ok(!JSON.stringify(masked).includes('ada@x.io'));
});

test('row limits, expansion limits and timeouts stop a query', async () => {
  const g = shop();
  const capped = await runPatternQuery(g, 'MATCH (c:Customer) RETURN c.key AS k', { maxRows: 2 });
  assert.equal(capped.rows.length, 2);
  assert.equal(capped.truncated, true);

  await assert.rejects(
    () => runPatternQuery(g, 'MATCH (a:Customer), (b:Customer), (c:Customer) RETURN a.key AS a, b.key AS b, c.key AS c', { maxExpansions: 10, maxRows: 50 }),
    e => e.code === 'limit' && /expansions/.test(e.message),
  );

  let t = 0;
  await assert.rejects(
    () => runPatternQuery(g, 'MATCH (a:Customer), (b:Customer) RETURN a.key AS a', { timeoutMs: 5, now: () => { t += 10; return t; }, maxRows: 50 }),
    e => e.code === 'timeout',
  );

  await assert.rejects(
    () => runPatternQuery(g, 'MATCH (c:Customer)-[:KNOWS*1..20]->(x) RETURN x.key AS k', { maxHops: 8 }),
    e => /capped at 8/.test(e.message),
  );
});

test('dataset roles hide a node from a user with no role on that dataset', async () => {
  const g = shop();
  g.upsertNode('Customer:c9', 'Customer', 'c9', { name: 'Zed', email: 'zed@x.io', _src_shop: 'true' });
  const dir = mkdtempSync(join(tmpdir(), 'sg-pq-roles-'));
  const roles = createDatasetRoles({ dataDir: dir });
  const store = new PolicyStore(':memory:');
  store.putUser({ id: 'lee', name: 'Lee', role: 'analyst', clearance: 3 });
  store.setEntity('Customer', { tags: [], classification: 0 });
  store.setField('Customer', 'name', 'low');
  store.setField('Customer', 'email', 'low');
  store.setField('Customer', 'key', 'low');
  const engine = new AbacEngine(store);
  const lee = engine.subject('lee');
  const denied = await buildAccess({ engine, subject: lee, graph: g, markings: g.markings, datasetRoles: roles });
  const hidden = await runPatternQuery(g, 'MATCH (c:Customer {key:"c9"}) RETURN c.key AS k, c.email AS email', { access: denied, maxRows: 10 });
  assert.equal(hidden.rows.length, 0);
  assert.ok(!JSON.stringify(hidden).includes('zed@x.io'));
  roles.assign({ userId: 'lee', dataset: 'shop', role: 'viewer' });
  const allowed = await buildAccess({ engine, subject: lee, graph: g, markings: g.markings, datasetRoles: roles });
  const shown = await runPatternQuery(g, 'MATCH (c:Customer {key:"c9"}) RETURN c.key AS k', { access: allowed, maxRows: 10 });
  assert.deepEqual(shown.rows, [{ k: 'c9' }]);
});

test('/api/query returns nothing when the caller has no dataset role', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-pq-http-roles-'));
  const started = await startServer({ port: 0, dataDir: dir, log: () => {} });
  try {
    started.app.graph.upsertNode('Customer:c9', 'Customer', 'c9', { name: 'Zed', email: 'zed@x.io', _src_shop: 'true' });
    started.app.onTick();
    started.studio.policy.setEntity('Customer', { tags: [], classification: 0 });
    started.studio.policy.setField('Customer', 'name', 'low');
    started.studio.policy.setField('Customer', 'email', 'low');
    started.studio.policy.putUser({ id: 'lee', name: 'Lee', role: 'analyst', clearance: 3 });
    const port = started.app.port;
    const post = async (headers = {}) => {
      const r = await fetch(`http://127.0.0.1:${port}/api/query`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', ...headers },
        body: JSON.stringify({ cypher: 'MATCH (c:Customer {key:"c9"}) RETURN c.key AS k, c.email AS email LIMIT 5' }),
      });
      return { status: r.status, body: await r.json() };
    };
    const denied = await post({ 'x-sg-as': 'lee' });
    assert.equal(denied.status, 200);
    assert.equal(denied.body.rows.length, 0);
    assert.ok(!JSON.stringify(denied.body).includes('zed@x.io'));
    started.studio.datasetRoles.assign({ userId: 'lee', dataset: 'shop', role: 'viewer' });
    const allowed = await post({ 'x-sg-as': 'lee' });
    assert.equal(allowed.status, 200);
    assert.equal(allowed.body.rows[0].k, 'c9');
  } finally {
    await started.close();
  }
});

test('legacy chain patterns still run on /api/query', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-pq-'));
  const { server, close } = await startServer({ port: 0, dataDir: dir, log: () => {} });
  try {
    const port = server.address().port;
    const post = async (body) => {
      const r = await fetch(`http://127.0.0.1:${port}/api/query`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
      return { status: r.status, body: await r.json() };
    };
    // empty graph: both shapes answer
    const legacy = await post({ pattern: '(c:Customer)' });
    assert.equal(legacy.status, 200);
    assert.ok(Array.isArray(legacy.body.rows));
    const cypher = await post({ cypher: 'MATCH (c:Customer) RETURN c.key AS k LIMIT 5' });
    assert.equal(cypher.status, 200);
    assert.ok(Array.isArray(cypher.body.rows));
    const bad = await post({ cypher: 'MATCH (c:Customer) DELETE c' });
    assert.equal(bad.status, 400);
    assert.match(bad.body.error, /read-only|DELETE/);
  } finally {
    await close();
  }
});

test('Kùzu agrees with the built-in engine on a shared read set', async (t) => {
  let KuzuGraph;
  try { ({ KuzuGraph } = await import('../src/kuzu.js')); }
  catch { t.skip('kuzu is not available'); return; }
  const g = shop();
  let k;
  try { k = await new KuzuGraph({ file: ':memory:' }).open(); }
  catch (e) { t.skip(`kuzu disabled: ${e.message}`); return; }
  try {
    await k.syncFrom(g);
    if (k.lastError) { t.skip(`kuzu sync: ${k.lastError}`); return; }
    const shared = [
      'MATCH (c:Customer) RETURN c.key AS k ORDER BY k',
      'MATCH (c:Customer) WHERE c.tier = "gold" RETURN c.key AS k ORDER BY k',
      'MATCH (c:Customer)-[:PLACED]->(o:`Order`) RETURN c.key AS customer, o.key AS oid ORDER BY customer',
      'MATCH (c:Customer) WHERE c.age >= 21 AND c.age <= 40 RETURN c.key AS k ORDER BY k',
      'MATCH (c:Customer) RETURN count(*) AS n',
    ];
    for (const q of shared) {
      const ours = await runPatternQuery(g, q.replace(/`Order`/g, 'Order'), { maxRows: 50 });
      const theirs = await k.query(q, 50);
      const plain = v => (typeof v === 'bigint' ? Number(v) : v);
      const norm = rows => rows.map(r => JSON.stringify(Object.fromEntries(Object.entries(r).map(([k, v]) => [k, plain(v)])), Object.keys(r).sort()));
      assert.deepEqual(norm(ours.rows), norm(theirs), q);
    }
  } finally {
    await k.close();
  }
});
