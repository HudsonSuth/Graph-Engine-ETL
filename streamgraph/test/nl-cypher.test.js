// Natural-language Cypher: offline fake model, the built-in graph, and a mock Neo4j driver.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import neo4j from 'neo4j-driver';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine, MASK } from '../src/abac/engine.js';
import { REDACTED, compilePolicy } from '../src/markings.js';
import { answerNlCypher, MAX_LIMIT } from '../src/nl-cypher.js';
import { handleNlCypher } from '../explore/server/nl-cypher-api.js';

function model(cypher, params = {}, extra = {}) {
  return {
    locality: extra.locality || 'local',
    calls: 0,
    prompt: '',
    async invoke(messages) {
      this.calls++;
      this.prompt = messages.map(m => (typeof m.content === 'string' ? m.content : JSON.stringify(m.content))).join('\n');
      const body = typeof cypher === 'function' ? cypher(this.prompt) : cypher;
      return { content: JSON.stringify({ cypher: body, params }) };
    },
  };
}

function people() {
  const graph = new GraphStore(':memory:');
  graph.upsertNode('Person:ada', 'Person', 'ada', { name: 'Ada', city: 'Boston' });
  graph.upsertNode('Person:bob', 'Person', 'bob', { name: 'Bob', city: 'Paris' });
  graph.upsertEdge('KNOWS', 'Person:ada', 'Person:bob', {});
  return graph;
}

function limited() {
  const store = new PolicyStore(':memory:');
  store.putUser({ id: 'lim', name: 'Lim', role: 'limited', clearance: 1 });
  store.setEntity('Person', { tags: [], classification: 0 });
  store.setEntity('Secret', { tags: [], classification: 0 });
  store.setEntity('KNOWS', { tags: [], classification: 0 });
  store.setField('Person', 'name', 'low');
  store.setField('Person', 'city', 'low');
  store.setField('Person', 'ssn', 'high');
  store.setField('Person', 'notes', 'low');
  store.putRule({
    id: 'lim-person', name: 'limited person', effect: 'allow', enabled: true,
    subjects: { roles: ['limited'] }, actions: ['read', 'query'], resources: { entities: ['Person'] },
  });
  const engine = new AbacEngine(store);
  return { engine, subject: engine.subject('lim') };
}

test('answers a question with read-only Cypher on the built-in graph', async () => {
  const graph = people();
  const llm = model('MATCH (p:Person) WHERE p.city = $city RETURN p LIMIT 10', { city: 'Boston' });
  const r = await answerNlCypher({ question: 'who is in Boston', graph, model: llm });
  assert.equal(r.validated, true);
  assert.equal(r.backend, 'sqlite');
  assert.equal(r.params.city, 'Boston');
  assert.match(r.cypher, /\$city/);
  assert.equal(r.nodes.length, 1);
  assert.equal(r.nodes[0].key, 'ada');
  assert.equal(r.rows[0].p.props.city, 'Boston');
  const hop = model('MATCH (a:Person)-[:KNOWS]->(b:Person) RETURN a, b LIMIT 5', {});
  const linked = await answerNlCypher({ question: 'who knows whom', graph, model: hop });
  assert.equal(linked.nodes.length, 2);
  assert.equal(linked.edges.length, 1);
  assert.equal(linked.edges[0].type, 'KNOWS');
  assert.equal(linked.edges[0].from, 'Person:ada');
  assert.equal(linked.edges[0].to, 'Person:bob');
  graph.close();
});

test('runs a parameterized query on a Neo4j read session', async () => {
  const graph = people();
  let mode = null;
  let ran = null;
  const driver = {
    session(opts) {
      mode = opts.defaultAccessMode;
      return {
        executeRead: (fn) => fn({
          run: async (cypher, params) => {
            ran = { cypher, params };
            return { records: [{ toObject: () => ({ p: { labels: ['Person'], properties: { name: 'Ada', city: 'Boston', key: 'ada' }, elementId: 'Person:ada' } }) }] };
          },
        }),
        run() { throw new Error('a read session must use executeRead'); },
        async close() {},
      };
    },
  };
  const llm = model('MATCH (p:Person) WHERE p.city = $city RETURN p LIMIT 10', { city: 'Boston' });
  const r = await answerNlCypher({ question: 'who is in Boston', graph, model: llm, neo4j: driver });
  assert.equal(mode, neo4j.session.READ);
  assert.equal(r.backend, 'neo4j');
  assert.equal(ran.params.city, 'Boston');
  assert.match(ran.cypher, /\$city/);
  assert.doesNotMatch(ran.cypher, /Boston/);
  assert.equal(r.nodes[0].props.name, 'Ada');
  graph.close();
});

test('rejects write and injection Cypher', async () => {
  const graph = people();
  let sessions = 0;
  const driver = {
    session() {
      sessions++;
      return { executeRead: async (fn) => fn({ run: async () => ({ records: [] }) }), async close() {} };
    },
  };
  const attacks = [
    'MATCH (n:Person) DELETE n',
    'MATCH (n:Person) MERGE (n)-[:X]->(n) RETURN n',
    'CALL db.labels() YIELD label RETURN label',
    "LOAD CSV FROM 'file:///etc/passwd' AS line RETURN line",
    'MATCH (n:Person) /*comment*/ DELETE n RETURN n',
    'MATCH (n:Person) RETURN n; MATCH (m) DELETE m',
    'MATCH (n:Person) DEL/**/ETE n',
  ];
  for (const cypher of attacks) {
    const llm = model(cypher, {});
    await assert.rejects(() => answerNlCypher({ question: 'do it', graph, model: llm, neo4j: driver }), (err) => {
      assert.equal(err.code, 'write', cypher);
      return true;
    });
  }
  assert.equal(sessions, 0);
  const literal = model("MATCH (p:Person) WHERE p.name = 'DELETE' RETURN p LIMIT 5", {});
  const ok = await answerNlCypher({ question: 'name is the word delete', graph, model: literal });
  assert.equal(ok.validated, true);
  assert.equal(ok.rows.length, 0);
  graph.close();
});

test('rejects an unknown label or property', async () => {
  const graph = people();
  await assert.rejects(() => answerNlCypher({
    question: 'missing type', graph, model: model('MATCH (n:NoSuch) RETURN n LIMIT 5', {}),
  }), (err) => { assert.equal(err.code, 'schema'); return true; });
  await assert.rejects(() => answerNlCypher({
    question: 'missing field', graph, model: model('MATCH (p:Person) WHERE p.nope = 1 RETURN p LIMIT 5', {}),
  }), (err) => { assert.equal(err.code, 'schema'); return true; });
  graph.close();
});

test('hides restricted labels and properties and filters results', async () => {
  const graph = people();
  graph.upsertNode('Person:ada', 'Person', 'ada', { name: 'Ada', city: 'Boston', ssn: '123-45-6789', notes: 'private note' });
  graph.upsertNode('Secret:x', 'Secret', 'x', { name: 'hidden-plan', code: 'XYZ' });
  const { engine, subject } = limited();
  const markings = compilePolicy({ clearance: 'PUBLIC', types: { Secret: 'INTERNAL' }, properties: { Person: { notes: 'PII' } } });
  const llm = model('MATCH (n) RETURN n LIMIT 20', {});
  const r = await answerNlCypher({ question: 'who is there', graph, model: llm, engine, subject, markings });
  assert.equal(llm.prompt.includes('Secret'), false);
  assert.equal(llm.prompt.includes('ssn'), false);
  assert.equal(llm.prompt.includes('notes'), false);
  assert.equal(llm.prompt.includes('KNOWS'), false);
  assert.equal(llm.prompt.includes('hidden-plan'), false);
  assert.match(llm.prompt, /Person/);
  assert.equal(r.nodes.length, 2);
  assert.ok(r.nodes.every(n => n.label === 'Person'));
  const dumped = JSON.stringify(r);
  assert.equal(dumped.includes('hidden-plan'), false);
  assert.equal(dumped.includes('123-45-6789'), false);
  assert.equal(dumped.includes('private note'), false);
  assert.ok(r.nodes.some(n => n.props.ssn === MASK));
  assert.ok(r.nodes.some(n => n.props.notes === REDACTED));
  graph.close();
});

test('refuses a remote model without export', async () => {
  const graph = people();
  const { engine, subject } = limited();
  const llm = model('MATCH (p:Person) RETURN p LIMIT 5', {}, { locality: 'remote' });
  await assert.rejects(() => answerNlCypher({
    question: 'who is there', graph, model: llm, engine, subject, locality: 'remote', exportOptIn: true,
  }), (err) => { assert.equal(err.code, 'export_denied'); return true; });
  assert.equal(llm.calls, 0);
  graph.close();
});

test('enforces the LIMIT cap', async () => {
  const graph = new GraphStore(':memory:');
  for (let i = 0; i < 150; i++) graph.upsertNode(`Person:p${i}`, 'Person', `p${i}`, { name: `P${i}` });
  await assert.rejects(() => answerNlCypher({
    question: 'everyone', graph, model: model('MATCH (n:Person) RETURN n LIMIT 100000', {}),
  }), (err) => { assert.equal(err.code, 'limit'); return true; });
  const r = await answerNlCypher({
    question: 'everyone', graph, model: model('MATCH (n:Person) RETURN n', {}),
  });
  assert.equal(r.rows.length, MAX_LIMIT);
  assert.ok(r.warnings.some(w => w.includes(String(MAX_LIMIT))));
  graph.close();
});

test('the HTTP handler returns the read-only result', async () => {
  const graph = people();
  const llm = model('MATCH (p:Person) WHERE p.city = $city RETURN p LIMIT 10', { city: 'Boston' });
  const ex = { app: { graph }, nlCypherModel: llm, studio: null, config: {} };
  const out = await handleNlCypher(ex, { question: 'who is in Boston' });
  assert.equal(out.status, 200);
  assert.equal(out.body.validated, true);
  assert.equal(out.body.backend, 'sqlite');
  assert.equal(out.body.nodes[0].key, 'ada');
  assert.deepEqual(Object.keys(out.body).sort(), ['backend', 'cypher', 'edges', 'nodes', 'params', 'rows', 'validated', 'warnings']);
  graph.close();
});

test('Explore shows Cypher as plain text', () => {
  const ui = readFileSync(new URL('../explore/client/studio-extras.js', import.meta.url), 'utf8');
  const html = readFileSync(new URL('../explore/public/studio.html', import.meta.url), 'utf8');
  assert.match(ui, /#x-nl-cypher-text'\)\.textContent = cypher/);
  assert.match(ui, /\/api\/explore\/nl-cypher/);
  assert.match(html, /id="x-nl-cypher"/);
  assert.match(html, /id="x-nl-cypher-text"/);
  assert.doesNotMatch(ui, /innerHTML\s*=\s*[^;\n]*cypher/i);
});
