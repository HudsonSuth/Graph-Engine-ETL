// AllegroGraph sink: node and edge batches become RDF, then a SPARQL read sees them.
// The endpoint is the local mock. No AllegroGraph process is started.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { SyncOut } from '../src/syncout/index.js';
import { AllegroGraphSink } from '../src/syncout/allegrograph-sink.js';
import { openSparqlAdapter } from '../src/agents/sparql-read.js';
import { PROVENANCE_PROPS, RDF_TYPE, fieldIri, nodeIri, relIri } from '../src/rdf/terms.js';
import { startServer } from '../src/app.js';
import { startSparqlMock } from './sparql-mock.js';

const SECRET = 'ag-sink-secret';
const envFor = (url) => ({ ALLEGROGRAPH_PASSWORD: SECRET, ALLEGROGRAPH_USER: 'admin', ALLEGROGRAPH_URL: url });

function objects(store, subject, predicate) {
  return store.rows.filter(r => r.s === subject && r.p === predicate).map(r => r.o);
}

test('sink maps a batch onto export IRIs, TBox IRIs and provenance, and keeps edge direction', async () => {
  const mock = await startSparqlMock();
  try {
    const sink = new AllegroGraphSink({ url: mock.url }, { env: envFor(mock.url) });
    const customer = nodeIri('Customer', 'c1');
    const order = nodeIri('Order', 'o1');
    const batch = {
      tbox: 'shop',
      run: 3,
      nodes: [
        { label: 'Customer', key: 'c1', props: { name: 'Ada', source_step: 'customers', source_type: 'csv', source_ref: 'demo/customers.csv', source_vintage: '2024', ingested_at: '2024-01-01T00:00:00.000Z', last_ingested_at: '2024-06-01T00:00:00.000Z', source_run: 'run-a', source_runs: ['run-a', 'run-b'] } },
        { label: 'Order', key: 'o1', props: { total: 10, big: false, ingested_at: '2024-01-02T00:00:00.000Z', last_ingested_at: '2024-06-02T00:00:00.000Z' } },
      ],
      edges: [{ type: 'PLACED', from: { label: 'Customer', key: 'c1' }, to: { label: 'Order', key: 'o1' }, props: { source_step: 'orders' } }],
      delNodes: [],
      delEdges: [],
    };
    await sink.apply(batch);
    assert.ok(objects(mock.store, customer, RDF_TYPE).includes('urn:streamgraph:type:Customer'));
    assert.ok(objects(mock.store, customer, RDF_TYPE).includes('https://streamgraph.local/kb/shop#Customer'));
    assert.ok(objects(mock.store, customer, 'https://streamgraph.local/kb/shop#name').includes('Ada'));
    assert.ok(objects(mock.store, customer, fieldIri('name')).includes('Ada'));
    for (const prop of PROVENANCE_PROPS) {
      if (prop === 'source_runs') {
        assert.deepEqual(objects(mock.store, customer, fieldIri(prop)), ['run-a', 'run-b']);
        continue;
      }
      assert.equal(objects(mock.store, customer, fieldIri(prop)).length, 1, prop);
    }
    assert.deepEqual(objects(mock.store, customer, fieldIri('source_run')), ['run-a']);
    assert.deepEqual(objects(mock.store, customer, fieldIri('ingested_at')), ['2024-01-01T00:00:00.000Z']);
    assert.deepEqual(objects(mock.store, customer, fieldIri('last_ingested_at')), ['2024-06-01T00:00:00.000Z']);
    assert.ok(objects(mock.store, customer, relIri('PLACED')).includes(order));
    assert.ok(objects(mock.store, customer, 'https://streamgraph.local/kb/shop#PLACED').includes(order));
    assert.equal(objects(mock.store, order, relIri('PLACED')).includes(customer), false);
    assert.equal(mock.requests.some(r => r.query.includes(SECRET) || r.url.includes(SECRET)), false);
    assert.ok(mock.requests.every(r => r.authorization.startsWith('Basic ')));

    const adapter = await openSparqlAdapter({ config: { allegrograph: { url: mock.url } }, env: envFor(mock.url) });
    const hits = await adapter.keywordCandidates(['ada']);
    assert.equal(hits.length, 1);
    assert.equal(hits[0].label, 'Customer');
    assert.equal(hits[0].key, 'c1');
    assert.equal(hits[0].props.name, 'Ada');
    assert.equal(hits[0].props.ingested_at, '2024-01-01T00:00:00.000Z');
    assert.equal(hits[0].props.source_ref, 'demo/customers.csv');
    assert.equal(hits[0].props.source_run, 'run-a');
    assert.deepEqual(hits[0].props.source_runs, ['run-a', 'run-b']);
    const edges = await adapter.edges([hits[0].id]);
    assert.equal(edges.length, 1);
    assert.equal(edges[0].type, 'PLACED');
    assert.equal(edges[0].from, customer);
    assert.equal(edges[0].to, order);
    assert.equal(edges[0].props.source_step, 'orders');

    await sink.apply({
      tbox: 'shop',
      run: 4,
      nodes: [{ label: 'Customer', key: 'c1', props: { name: 'Ada Lovelace', source_step: 'customers', source_type: 'csv', source_ref: 'demo/customers.csv', source_vintage: '2024', ingested_at: '2024-01-01T00:00:00.000Z', last_ingested_at: '2024-07-01T00:00:00.000Z', source_run: 'run-b', source_runs: ['run-a', 'run-b'] } }],
      edges: [], delNodes: [], delEdges: [],
    });
    assert.deepEqual(objects(mock.store, customer, fieldIri('name')), ['Ada Lovelace']);
    assert.deepEqual(objects(mock.store, customer, fieldIri('ingested_at')), ['2024-01-01T00:00:00.000Z']);
    assert.deepEqual(objects(mock.store, customer, fieldIri('last_ingested_at')), ['2024-07-01T00:00:00.000Z']);
    assert.deepEqual(objects(mock.store, customer, fieldIri('source_run')), ['run-b']);
    assert.deepEqual(objects(mock.store, customer, fieldIri('source_runs')), ['run-a', 'run-b']);

    await sink.apply({ run: 4, nodes: [], edges: [], delNodes: [], delEdges: [{ type: 'PLACED', from: { label: 'Customer', key: 'c1' }, to: { label: 'Order', key: 'o1' } }] });
    assert.equal(objects(mock.store, customer, relIri('PLACED')).length, 0);
    await sink.sweep(4);
    assert.equal(mock.store.rows.some(r => r.s === order), false);
    assert.ok(mock.store.rows.some(r => r.s === customer));
    await sink.close();
  } finally { await mock.close(); }
});

test('sink refuses a password in settings and a non-loopback URL, and does not echo the secret', async () => {
  const mock = await startSparqlMock();
  try {
    await assert.rejects(() => new AllegroGraphSink({ url: mock.url, password: 'super-secret-value' }, { env: envFor(mock.url) }).open(), e => {
      assert.equal(e.code, 'password_in_config');
      assert.doesNotMatch(e.message, /super-secret-value/);
      return true;
    });
    await assert.rejects(() => new AllegroGraphSink({ url: 'http://example.com/repositories/x' }, { env: envFor('http://example.com/repositories/x') }).test(), e => e.code === 'remote_endpoint');
    await assert.rejects(() => new AllegroGraphSink({ url: mock.url }, { env: { ALLEGROGRAPH_USER: 'admin' } }).test(), e => e.code === 'no_password');
    assert.equal(mock.requests.length, 0);
  } finally { await mock.close(); }
});

test('sync-out can target AllegroGraph, and the studio API does not store its password', async () => {
  const mock = await startSparqlMock();
  const graph = new GraphStore();
  const policy = new PolicyStore();
  graph.upsertNode('Customer:c1', 'Customer', 'c1', { name: 'Ada', ingested_at: '2024-01-01T00:00:00.000Z', last_ingested_at: '2024-06-01T00:00:00.000Z', source_step: 'customers', source_run: 'run-1', source_runs: ['run-1'] });
  policy.register(graph.schema());
  for (const field of ['name', 'ingested_at', 'last_ingested_at', 'source_step', 'source_run', 'source_runs']) policy.setField('Customer', field, 'low');
  const engine = new AbacEngine(policy);
  const sink = new SyncOut({
    graph, engine, factories: { allegrograph: { env: envFor(mock.url) } }, intervalMs: 100000,
  });
  try {
    await sink.configure([{ id: 'ag', name: 'AG', kind: 'allegrograph', settings: { url: mock.url }, asUser: 'sync-service' }]);
    await sink.cycle();
    assert.equal(sink.status()[0].health, 'green');
    assert.ok(objects(mock.store, nodeIri('Customer', 'c1'), fieldIri('name')).includes('Ada'));
    assert.ok(objects(mock.store, nodeIri('Customer', 'c1'), fieldIri('source_step')).includes('customers'));
    assert.deepEqual(objects(mock.store, nodeIri('Customer', 'c1'), fieldIri('source_run')), ['run-1']);
    assert.deepEqual(objects(mock.store, nodeIri('Customer', 'c1'), fieldIri('source_runs')), ['run-1']);
    assert.equal(mock.requests.some(r => r.query.includes(SECRET)), false);
  } finally { await sink.stop(); await mock.close(); }

  const dir = await mkdtemp(join(tmpdir(), 'sg-ag-'));
  const again = await startSparqlMock();
  const { app, close } = await startServer({
    port: 0, dataDir: dir, log: () => {}, syncIntervalMs: 100000,
    sinkFactories: { allegrograph: { env: envFor(again.url) } },
  });
  const api = async (method, path, body) => {
    const res = await fetch(`http://127.0.0.1:${app.port}${path}`, { method, headers: { 'content-type': 'application/json' }, body: body && JSON.stringify(body) });
    return { status: res.status, body: await res.json() };
  };
  try {
    let r = await api('POST', '/api/studio/sinks', { name: 'AG', kind: 'allegrograph', settings: { url: again.url }, secret: 'super-secret-value' });
    assert.equal(r.status, 400);
    assert.doesNotMatch(JSON.stringify(r.body), /super-secret-value/);
    const secretFile = join(dir, 'secrets.json');
    if (existsSync(secretFile)) assert.equal(JSON.parse(await readFile(secretFile, 'utf8')) && JSON.stringify(JSON.parse(await readFile(secretFile, 'utf8'))).includes('super-secret-value'), false);
    r = await api('POST', '/api/studio/sinks', { name: 'AG', kind: 'allegrograph', settings: { url: 'http://example.com/repositories/x' } });
    assert.equal(r.status, 400);
    assert.match(r.body.error, /127\.0\.0\.1 or localhost/);
    r = await api('POST', '/api/studio/sinks/test', { kind: 'allegrograph', settings: { url: again.url } });
    assert.equal(r.body.ok, true, r.body.message);
    r = await api('POST', '/api/studio/sinks', { name: 'AG', kind: 'allegrograph', settings: { url: again.url, user: 'admin' } });
    assert.equal(r.status, 200);
    assert.equal(JSON.stringify(r.body).includes(SECRET), false);
  } finally { await close(); await again.close(); }
});
