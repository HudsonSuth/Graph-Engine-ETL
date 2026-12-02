// Read-only Neo4j graph retrieval. The fake driver runs offline. A live round trip runs only when
// STREAMGRAPH_NEO4J_LIVE=1 (the Neo4j CI job). The fixture uses its own label and property and is deleted afterwards.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import neo4j from 'neo4j-driver';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { graphNeighbourhood } from '../src/agents/rag.js';
import { assertReadOnlyCypher, readNeo4jRetrieveConfig, scrubPassword } from '../src/agents/neo4j-read.js';

const MARK = 'retrieve-nl';
const textOf = hits => (hits || []).map(h => h.text).join('\n');

function rec(obj) { return { get: k => obj[k] }; }

const component = { id: 'c1', labels: ['Note'], props: { _key: 'component', name: 'StreamGraph', text: 'component notes' } };
const ontology = { id: 'o1', labels: ['Note'], props: { _key: 'bundle', name: 'Bundle', iri: 'http://streamgraph.local/Bundle' } };
const secret = { id: 's1', labels: ['Secret'], props: { _key: 'secret', name: 'Secret', text: 'neo4j-live-secret-phrase' } };
const readme = { id: 'r1', labels: ['Note'], props: { _key: 'readme', name: 'Readme', text: 'cited source' } };
const nodes = [component, ontology, secret, readme];
const edgeRows = [
  { id: 'e1', type: 'DERIVED_FROM', from: 'c1', to: 'r1', props: { source: 'wiki/readme.md' }, fromLabels: component.labels, fromProps: component.props, toLabels: readme.labels, toProps: readme.props },
  { id: 'e2', type: 'HAS', from: 'c1', to: 's1', props: {}, fromLabels: component.labels, fromProps: component.props, toLabels: secret.labels, toProps: secret.props },
];

function scriptedDriver() {
  const calls = [];
  const driver = {
    session(opts) {
      calls.push({ kind: 'session', opts });
      return {
        executeRead: async work => work({
          run: async (cypher, params) => {
            calls.push({ cypher, params, write: false });
            if (/RETURN count\(n\)/.test(cypher)) return { records: [rec({ c: nodes.length })] };
            if (/RETURN count\(e\)/.test(cypher)) return { records: [rec({ c: edgeRows.length })] };
            if (/AS degree/.test(cypher)) return { records: (params.ids || []).map(id => rec({ id, degree: 1 })) };
            if (/type\(e\)/.test(cypher)) return { records: edgeRows.map(rec) };
            return { records: nodes.map(n => rec(n)) };
          },
        }),
        executeWrite: async () => { calls.push({ write: true }); throw new Error('write was called'); },
        close: async () => { calls.push({ kind: 'close' }); },
      };
    },
    close: async () => {},
  };
  return { driver, calls };
}

function engineFor() {
  const policy = new PolicyStore();
  for (const label of ['Note', 'Secret', 'DERIVED_FROM', 'HAS']) {
    policy.setEntity(label, label === 'Secret' ? { tags: ['pii'], classification: 2 } : { tags: [], classification: 0 });
  }
  for (const field of ['name', 'text', 'iri']) policy.setField('Note', field, 'low');
  policy.setField('Secret', 'text', 'low');
  const engine = new AbacEngine(policy);
  return { engine, analyst: engine.subject('analyst'), owner: engine.subject('owner') };
}

test('Neo4j retrieve config refuses a password in config and does not echo it', () => {
  assert.throws(() => readNeo4jRetrieveConfig({ neo4j: { password: 'super-secret-value' } }), e => {
    assert.match(e.message, /not accepted/);
    assert.doesNotMatch(e.message, /super-secret-value/);
    return true;
  });
  const cfg = readNeo4jRetrieveConfig({ source: 'neo4j' }, { NEO4J_PASSWORD: 'from-env' });
  assert.equal(cfg.uri, 'bolt://127.0.0.1:7687');
  assert.equal(cfg.database, 'neo4j');
  assert.equal(cfg.password, 'from-env');
  assert.equal(cfg.writes, false);
  assert.equal(cfg.bundled, false);
  const err = scrubPassword(new Error('auth failed for from-env'), 'from-env');
  assert.doesNotMatch(err.message, /from-env/);
  assert.throws(() => assertReadOnlyCypher('CREATE (n:Note)'), /write/);
  assert.throws(() => assertReadOnlyCypher('MATCH (n) DETACH DELETE n'), /write/);
  assert.doesNotThrow(() => assertReadOnlyCypher('MATCH (n) RETURN count(n) AS c'));
});

test('Neo4j retrieval is parameterized and read-only, and ABAC drops an unreadable neighbour', async () => {
  const { driver, calls } = scriptedDriver();
  const { engine, analyst } = engineFor();
  const logs = [];
  const orig = console.log;
  console.log = (...a) => logs.push(a.map(String).join(' '));
  try {
    const r = await graphNeighbourhood({
      engine, subject: analyst, q: 'Which notes mention StreamGraph?',
      config: { source: 'neo4j', mode: 'graph', hops: 2, neo4j: { database: 'neo4j' } },
      neo4jDriver: driver, env: {},
    });
    const body = textOf(r.hits);
    assert.match(body, /StreamGraph/);
    assert.match(body, /DERIVED_FROM/);
    assert.match(body, /wiki\/readme\.md/);
    assert.doesNotMatch(body, /neo4j-live-secret-phrase/);
    assert.match(body, /key: component/);
  } finally { console.log = orig; }
  assert.ok(calls.some(c => c.kind === 'session' && c.opts.defaultAccessMode === neo4j.session.READ));
  assert.equal(calls.some(c => c.write), false);
  const queries = calls.filter(c => c.cypher);
  assert.ok(queries.length >= 1);
  for (const q of queries) {
    assert.doesNotThrow(() => assertReadOnlyCypher(q.cypher));
    assert.doesNotMatch(q.cypher, /streamgraph/i);
  }
  const seeded = queries.filter(q => Array.isArray(q.params?.terms));
  assert.ok(seeded.length >= 1);
  for (const q of seeded) assert.match(q.cypher, /\$terms/);
  assert.ok(seeded.some(q => q.params.terms.includes('streamgraph')));
  assert.equal(logs.join('\n').includes('from-env'), false);
});

test('Neo4j keyword search matches labels, keeps the domain label, and reaches provenance at hops 1', async () => {
  const index = { id: 'idx', labels: ['Index'], props: { _key: 'vessels', name: 'Vessels' } };
  const vessel = { id: 'v1', labels: ['Concept', 'Vessel'], props: { title: 'ABML EVA', mmsi: '229068000' } };
  const vesselsFile = { id: 'sv', labels: ['Source'], props: { resource: 'demo/maritime/vessels.csv' } };
  const positionsFile = { id: 'sp', labels: ['Source'], props: { title: 'demo/maritime/positions.csv' } };
  const port = { id: 'p1', labels: ['Port'], props: { name: 'Norfolk' } };
  const nodes = [index, vessel, vesselsFile, positionsFile, port];
  const edges = [
    { id: 'e-link', type: 'LINKS_TO', from: 'idx', to: 'v1', props: {}, fromLabels: index.labels, fromProps: index.props, toLabels: vessel.labels, toProps: vessel.props },
    { id: 'e-v', type: 'DERIVES_FROM', from: 'v1', to: 'sv', props: {}, fromLabels: vessel.labels, fromProps: vessel.props, toLabels: vesselsFile.labels, toProps: vesselsFile.props },
    { id: 'e-p', type: 'DERIVED_FROM', from: 'v1', to: 'sp', props: {}, fromLabels: vessel.labels, fromProps: vessel.props, toLabels: positionsFile.labels, toProps: positionsFile.props },
    { id: 'e-port', type: 'LINKS_TO', from: 'v1', to: 'p1', props: {}, fromLabels: vessel.labels, fromProps: vessel.props, toLabels: port.labels, toProps: port.props },
  ];
  const calls = [];
  const driver = {
    session() {
      calls.push({ kind: 'session', mode: neo4j.session.READ });
      return {
        executeRead: async work => work({
          run: async (cypher, params) => {
            calls.push({ cypher, params });
            if (/RETURN count\(n\)/.test(cypher)) return { records: [rec({ c: nodes.length })] };
            if (/RETURN count\(e\)/.test(cypher)) return { records: [rec({ c: edges.length })] };
            if (/AS degree/.test(cypher)) return { records: (params.ids || []).map(id => rec({ id, degree: 1 })) };
            if (/type\(e\)/.test(cypher)) return { records: edges.map(rec) };
            if (/elementId\(n\) = \$id/.test(cypher)) {
              const one = nodes.find(n => n.id === params.id);
              return { records: one ? [rec(one)] : [] };
            }
            return { records: nodes.map(n => rec(n)) };
          },
        }),
        executeWrite: async () => { throw new Error('write was called'); },
        close: async () => {},
      };
    },
    close: async () => {},
  };
  const r = await graphNeighbourhood({
    q: 'vessels',
    config: { source: 'neo4j', hops: 1, seeds: 1 },
    neo4jDriver: driver,
    env: {},
  });
  const body = textOf(r.hits);
  assert.equal(r.hops, 1);
  assert.match(body, /type: Vessel/);
  assert.doesNotMatch(body, /type: Concept/);
  assert.match(body, /ABML EVA/);
  assert.match(body, /demo\/maritime\/vessels\.csv/);
  assert.match(body, /demo\/maritime\/positions\.csv/);
  assert.doesNotMatch(body, /Norfolk/);
  const seeded = calls.filter(c => Array.isArray(c.params?.terms));
  assert.ok(seeded.length >= 1);
  assert.ok(seeded.some(c => /labels\(n\)/.test(c.cypher) && /toLower\(lab\) = term/.test(c.cypher)));
  assert.equal(seeded.some(c => /toLower\(lab\) CONTAINS/.test(c.cypher)), false);
  assert.ok(seeded.some(c => c.params.terms.includes('vessel')));
  assert.equal(calls.some(c => /\b(CREATE|MERGE|DELETE|SET)\b/i.test(c.cypher || '')), false);
});

test('live Neo4j graph retrieval ranks keywords and applies ABAC without writing', { skip: !process.env.STREAMGRAPH_NEO4J_LIVE, timeout: 120000 }, async () => {
  const password = process.env.NEO4J_PASSWORD || '';
  assert.ok(password, 'NEO4J_PASSWORD is required when STREAMGRAPH_NEO4J_LIVE=1');
  const uri = process.env.NEO4J_URI || process.env.NEO4J_URL || 'bolt://127.0.0.1:7687';
  const database = process.env.NEO4J_DATABASE || 'neo4j';
  const user = process.env.NEO4J_USER || 'neo4j';
  const driver = neo4j.driver(uri, neo4j.auth.basic(user, password), { disableLosslessIntegers: true, connectionTimeout: 10000 });
  const write = driver.session({ database, defaultAccessMode: neo4j.session.WRITE });
  const drop = () => write.run('MATCH (n) WHERE n.sg_nl = $mark DETACH DELETE n', { mark: MARK });
  try {
    await drop();
    await write.run(`
      CREATE (c:SgNlNote {sg_nl:$mark, _key:'component', name:'StreamGraph', text:'component notes for retrieval'})
      CREATE (o:SgNlNote {sg_nl:$mark, _key:'bundle', name:'Bundle', iri:'http://streamgraph.local/Bundle'})
      CREATE (r:SgNlNote {sg_nl:$mark, _key:'readme', name:'Readme', text:'the cited source'})
      CREATE (s:SgNlSecret {sg_nl:$mark, _key:'secret', name:'Secret', text:'neo4j-live-secret-phrase'})
      CREATE (b:SgNlNote {sg_nl:$mark, _key:'beyond', name:'Beyond', text:'beyond-the-secret'})
      CREATE (c)-[:DERIVED_FROM {source:'wiki/readme.md'}]->(r)
      CREATE (c)-[:HAS]->(s)
      CREATE (s)-[:HAS]->(b)
    `, { mark: MARK });
    const before = Number((await write.run('MATCH (n) RETURN count(n) AS c')).records[0].get('c'));
    const { engine, analyst, owner } = engineForLive();
    const q = 'Which component notes mention StreamGraph?';
    const cfg = { source: 'neo4j', hops: 2, maxNodes: 25 };
    const asAnalyst = await graphNeighbourhood({ engine, subject: analyst, q, config: cfg });
    const analystText = textOf(asAnalyst.hits);
    assert.match(analystText, /StreamGraph/);
    assert.match(analystText, /DERIVED_FROM/);
    assert.match(analystText, /wiki\/readme\.md/);
    assert.doesNotMatch(analystText, /neo4j-live-secret-phrase/);
    assert.doesNotMatch(analystText, /beyond-the-secret/);
    assert.doesNotMatch(analystText, /streamgraph\.local/);
    const asOwner = textOf((await graphNeighbourhood({ engine, subject: owner, q, config: cfg })).hits);
    assert.match(asOwner, /neo4j-live-secret-phrase/);
    assert.match(asOwner, /beyond-the-secret/);
    assert.doesNotMatch(asOwner, /streamgraph\.local/);
    const after = Number((await write.run('MATCH (n) RETURN count(n) AS c')).records[0].get('c'));
    assert.equal(after, before);
  } finally {
    await drop().catch(() => {});
    await write.close();
    await driver.close();
  }
});

function engineForLive() {
  const policy = new PolicyStore();
  for (const label of ['SgNlNote', 'SgNlSecret', 'DERIVED_FROM', 'HAS']) {
    policy.setEntity(label, label === 'SgNlSecret' ? { tags: ['pii'], classification: 2 } : { tags: [], classification: 0 });
  }
  for (const field of ['name', 'text', 'iri', 'source']) policy.setField('SgNlNote', field, 'low');
  policy.setField('SgNlSecret', 'text', 'low');
  policy.setField('SgNlSecret', 'name', 'low');
  const engine = new AbacEngine(policy);
  return { engine, analyst: engine.subject('analyst'), owner: engine.subject('owner') };
}
