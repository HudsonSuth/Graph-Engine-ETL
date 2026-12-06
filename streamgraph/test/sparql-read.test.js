// SPARQL read adapter against a local mock endpoint. No AllegroGraph process.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GraphStore } from '../src/graph.js';
import { graphNeighbourhood } from '../src/agents/rag.js';
import { openSparqlAdapter } from '../src/agents/sparql-read.js';
import { openGraphReadAdapter, resolveReadBackend } from '../src/agents/read-backend.js';
import { readSparqlConfig } from '../src/rdf/sparql-http.js';
import { assertReadOnlySparql, edgeQuads, nodeIri, nodeQuads, quadsToNt, stripSparqlLiterals } from '../src/rdf/terms.js';
import { validateFlow } from '../src/flow.js';
import { applyUpdate } from './sparql-engine.js';
import { startSparqlMock } from './sparql-mock.js';

const SECRET = 'ag-test-secret';
const envFor = (extra = {}) => ({ ALLEGROGRAPH_PASSWORD: SECRET, ALLEGROGRAPH_USER: 'admin', ...extra });

async function load(store, nodes, edges = []) {
  const quads = [];
  for (const node of nodes) quads.push(...nodeQuads(node));
  for (const edge of edges) quads.push(...edgeQuads(edge).quads);
  applyUpdate(store, `INSERT DATA {\n${await quadsToNt(quads)}}`);
}

function textOf(hits) { return (hits || []).map(h => h.text).join('\n'); }

const vesselGraph = () => ({
  nodes: [
    { iri: nodeIri('Index', 'vessels'), labels: ['Index'], key: 'vessels', props: { name: 'Vessels' } },
    { iri: nodeIri('Vessel', 'v1'), labels: ['Concept', 'Vessel'], props: { title: 'ABML EVA', mmsi: '229068000' } },
    { iri: nodeIri('Source', 'sv'), labels: ['Source'], props: { resource: 'demo/maritime/vessels.csv' } },
    { iri: nodeIri('Source', 'sp'), labels: ['Source'], props: { title: 'demo/maritime/positions.csv' } },
    { iri: nodeIri('Port', 'p1'), labels: ['Port'], props: { name: 'Norfolk' } },
    { iri: nodeIri('MyVessel', 'long'), labels: ['MyVessel'], props: { name: 'Other' } },
  ],
  edges: [
    { type: 'LINKS_TO', from: { label: 'Index', key: 'vessels' }, to: { label: 'Vessel', key: 'v1' }, props: {} },
    { type: 'DERIVES_FROM', from: { label: 'Vessel', key: 'v1' }, to: { label: 'Source', key: 'sv' }, props: {} },
    { type: 'DERIVED_FROM', from: { label: 'Vessel', key: 'v1' }, to: { label: 'Source', key: 'sp' }, props: {} },
    { type: 'LINKS_TO', from: { label: 'Vessel', key: 'v1' }, to: { label: 'Port', key: 'p1' }, props: {} },
  ],
});

async function withMock(fn) {
  const mock = await startSparqlMock();
  try { return await fn(mock); }
  finally { await mock.close(); }
}

test('SPARQL endpoint defaults to loopback and refuses a remote URL, a URL password, and a config password', () => {
  const cfg = readSparqlConfig({}, envFor());
  assert.equal(cfg.url, 'http://127.0.0.1:10035/repositories/streamgraph');
  assert.equal(cfg.user, 'admin');
  assert.equal(cfg.password, SECRET);
  assert.equal(cfg.writes, false);
  assert.equal(cfg.bundled, false);
  assert.throws(() => readSparqlConfig({ allegrograph: { url: 'http://example.com/repositories/x' } }, envFor()), e => e.code === 'remote_endpoint');
  assert.throws(() => readSparqlConfig({ allegrograph: { url: 'http://user:secret@127.0.0.1:10035/repositories/x' } }, envFor()), e => {
    assert.equal(e.code, 'password_in_url');
    assert.doesNotMatch(e.message, /secret/);
    return true;
  });
  assert.throws(() => readSparqlConfig({ allegrograph: { password: 'super-secret-value' } }, envFor()), e => {
    assert.equal(e.code, 'password_in_config');
    assert.doesNotMatch(e.message, /super-secret-value/);
    return true;
  });
  const remote = readSparqlConfig(
    { allegrograph: { url: 'https://graph.example/repositories/x' } },
    envFor({ ALLEGROGRAPH_ALLOW_REMOTE: '1' }),
  );
  assert.equal(remote.url, 'https://graph.example/repositories/x');
  assert.equal(resolveReadBackend({ source: 'neo4j' }, {}), 'neo4j');
  assert.equal(resolveReadBackend({ source: 'neo4j' }, { STREAMGRAPH_READ_BACKEND: 'allegrograph' }), 'allegrograph');
  assert.equal(resolveReadBackend({ source: 'neo4j', readBackend: 'both' }, { STREAMGRAPH_READ_BACKEND: 'allegrograph' }), 'both');
});

test('an AllegroGraph password in a flow is rejected and not echoed', () => {
  const errs = validateFlow({ name: 'x', nodes: [{ id: 'r', type: 'retrieve', config: { source: 'allegrograph', allegrograph: { password: 'super-secret-value' } } }, { id: 'model', type: 'model' }], edges: [] });
  assert.ok(errs.some(e => /ALLEGROGRAPH_PASSWORD/.test(e)));
  assert.ok(!errs.some(e => /super-secret-value/.test(e)));
});

test('SPARQL read adapter refuses updates', async () => {
  await withMock(async mock => {
    const adapter = await openSparqlAdapter({ config: { allegrograph: { url: mock.url } }, env: envFor() });
    await assert.rejects(
      () => adapter.query('INSERT DATA { <urn:streamgraph:node:Evil:x> <urn:streamgraph:field:name> "z" }'),
      e => e.code === 'sparql_write',
    );
    await assert.rejects(() => adapter.query('DROP SILENT GRAPH <urn:streamgraph:sink>'), e => e.code === 'sparql_write');
    await assert.rejects(() => adapter.query('CLEAR GRAPH <urn:streamgraph:sink>'), e => e.code === 'sparql_write');
    await assert.rejects(() => adapter.query('DELETE WHERE { ?s ?p ?o }'), e => e.code === 'sparql_write');
    assert.doesNotThrow(() => assertReadOnlySparql('SELECT (COUNT(?s) AS ?c) WHERE { ?s ?p ?o }'));
    assert.equal(mock.requests.length, 0);
    assert.equal(mock.store.size, 0);
  });
});

test('search text cannot break out of a SPARQL literal', async () => {
  await withMock(async mock => {
    const graph = vesselGraph();
    await load(mock.store, graph.nodes, graph.edges);
    const before = mock.store.size;
    const adapter = await openSparqlAdapter({ config: { allegrograph: { url: mock.url } }, env: envFor() });
    const attack = 'vessel" } INSERT DATA { <urn:streamgraph:node:Evil:x> <urn:streamgraph:field:name> "pwned" } ; DELETE WHERE { ?s ?p ?o }';
    const found = await adapter.keywordCandidates([attack]);
    assert.equal(found.length, 0);
    assert.equal(mock.store.size, before);
    assert.ok(mock.requests.length >= 1);
    for (const req of mock.requests) {
      assert.equal(/^\s*SELECT\b/i.test(stripSparqlLiterals(req.query)), true);
      assert.doesNotMatch(stripSparqlLiterals(req.query), /\b(INSERT|DELETE|DROP|CLEAR|LOAD)\b/i);
      assert.doesNotMatch(req.url, new RegExp(SECRET));
      assert.doesNotMatch(req.query, new RegExp(SECRET));
      assert.match(req.authorization, /^Basic /);
    }
    const ok = await adapter.keywordCandidates(['vessel']);
    assert.ok(ok.some(n => n.label === 'Vessel'));
  });
});

test('SPARQL keyword search matches the Neo4j adapter rules and keeps edge direction', async () => {
  await withMock(async mock => {
    const graph = vesselGraph();
    await load(mock.store, graph.nodes, graph.edges);
    const adapter = await openSparqlAdapter({ config: { allegrograph: { url: mock.url } }, env: envFor() });
    const nodes = await adapter.keywordCandidates(['vessel'], { metaProps: ['iri', 'source'], metaWeight: 0 });
    const vessel = nodes.find(n => n.label === 'Vessel');
    assert.ok(vessel, nodes.map(n => n.label).join(','));
    assert.equal(vessel.key, 'ABML EVA');
    assert.equal(vessel.props.title, 'ABML EVA');
    assert.equal(vessel.props.mmsi, '229068000');
    assert.equal(nodes.some(n => n.label === 'Concept'), false);
    assert.equal(nodes.some(n => n.label === 'MyVessel'), false);
    const edges = await adapter.edges([vessel.id]);
    const derived = edges.find(e => e.type === 'DERIVES_FROM');
    const back = edges.find(e => e.type === 'DERIVED_FROM');
    const port = edges.find(e => e.type === 'LINKS_TO' && e.to === nodeIri('Port', 'p1'));
    assert.equal(derived.from, vessel.id);
    assert.equal(derived.to, nodeIri('Source', 'sv'));
    assert.equal(back.from, vessel.id);
    assert.equal(back.to, nodeIri('Source', 'sp'));
    assert.equal(port.from, vessel.id);
    assert.equal(port.to, nodeIri('Port', 'p1'));
    const counts = await adapter.counts();
    assert.equal(counts.nodes, graph.nodes.length);
    assert.equal(counts.edges, graph.edges.length);
    const degrees = await adapter.degrees([vessel.id, nodeIri('Port', 'p1')]);
    assert.equal(degrees[0], 4);
    assert.equal(degrees[1], 1);
  });
});

test('SPARQL neighbourhood matches the Neo4j retrieval text for the vessel fixture', async () => {
  await withMock(async mock => {
    const graph = vesselGraph();
    await load(mock.store, graph.nodes, graph.edges);
    const result = await graphNeighbourhood({
      q: 'vessels',
      config: { source: 'allegrograph', hops: 1, seeds: 1, allegrograph: { url: mock.url } },
      env: envFor(),
    });
    const body = textOf(result.hits);
    assert.equal(result.hops, 1);
    assert.match(body, /type: Vessel/);
    assert.doesNotMatch(body, /type: Concept/);
    assert.match(body, /ABML EVA/);
    assert.match(body, /demo\/maritime\/vessels\.csv/);
    assert.match(body, /demo\/maritime\/positions\.csv/);
    assert.doesNotMatch(body, /Norfolk/);
    assert.equal(mock.requests.some(r => /\b(INSERT|DELETE|DROP|CLEAR)\b/i.test(stripSparqlLiterals(r.query))), false);
  });
});

test('the default read backend stays on Neo4j and does not contact AllegroGraph', async () => {
  let fetches = 0;
  const fetchImpl = async () => { fetches += 1; throw new Error('AllegroGraph was contacted'); };
  const driver = scripted({ id: 'n1', labels: ['Note'], props: { name: 'StreamGraph note' } });
  const result = await graphNeighbourhood({
    q: 'streamgraph',
    config: { source: 'neo4j', hops: 1, seeds: 1 },
    neo4jDriver: driver,
    sparqlFetch: fetchImpl,
    env: envFor(),
  });
  assert.equal(fetches, 0);
  assert.match(textOf(result.hits), /StreamGraph/);
  const graph = new GraphStore();
  graph.upsertNode('Note:a', 'Note', 'a', { name: 'Alpha local' });
  const local = await graphNeighbourhood({
    graph,
    q: 'alpha',
    config: { source: 'graph' },
    sparqlFetch: fetchImpl,
    env: envFor({ STREAMGRAPH_READ_BACKEND: 'allegrograph' }),
  });
  assert.equal(fetches, 0);
  assert.match(textOf(local.hits), /Alpha local/);
});

test('STREAMGRAPH_READ_BACKEND=both merges Neo4j and AllegroGraph hits', async () => {
  await withMock(async mock => {
    await load(mock.store, [
      { iri: nodeIri('Note', 'alpha'), labels: ['Note'], props: { name: 'Alpha' } },
      { iri: nodeIri('Port', 'p1'), labels: ['Port'], props: { name: 'Norfolk' } },
    ]);
    const driver = scripted({ id: 'neo-alpha', labels: ['Note'], props: { name: 'Alpha', extra: 'from-neo4j' } });
    const adapter = await openGraphReadAdapter({
      config: { source: 'neo4j', readBackend: 'both', allegrograph: { url: mock.url } },
      env: envFor({ STREAMGRAPH_READ_BACKEND: 'neo4j' }),
      neo4jDriver: driver,
    });
    const nodes = await adapter.keywordCandidates(['alpha', 'norfolk']);
    const labels = nodes.map(n => `${n.label}:${n.key}`).sort();
    assert.deepEqual(labels, ['Note:Alpha', 'Port:Norfolk']);
    const note = nodes.find(n => n.label === 'Note');
    assert.equal(note.props.extra, 'from-neo4j');
    assert.equal(note.props.name, 'Alpha');
    await adapter.close();
  });
});

function scripted(node) {
  const rec = obj => ({ get: key => obj[key] });
  return {
    session() {
      return {
        executeRead: async work => work({
          run: async cypher => {
            if (/RETURN count\(n\)/.test(cypher)) return { records: [rec({ c: 1 })] };
            if (/RETURN count\(e\)/.test(cypher)) return { records: [rec({ c: 0 })] };
            if (/AS degree/.test(cypher)) return { records: [rec({ id: node.id, degree: 0 })] };
            if (/type\(e\)/.test(cypher)) return { records: [] };
            if (/elementId\(n\) = \$id/.test(cypher)) return { records: [rec(node)] };
            return { records: [rec(node)] };
          },
        }),
        close: async () => {},
      };
    },
    close: async () => {},
  };
}
