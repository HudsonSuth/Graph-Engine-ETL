// Phase L4 (plan §10, §16 A4.1-A4.4): vector stores and graph-RAG. Offline: in-memory OpenSearch mock, node:sqlite
// local store, deterministic fake models; a fetch spy fails the file if anything leaves loopback.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Document } from '@langchain/core/documents';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { OpenSearchClient } from '../src/search/opensearch.js';
import { VectorIndex, EmbedMismatchError } from '../src/search/knn.js';
import { SgLocalVectorStore, SgOpenSearchVectorStore, knnPluginAvailable } from '../src/search/vector-store.js';
import { makeAgentRetrieve, makeStoreRetrieve, graphNeighbourhood, readableLabels } from '../src/agents/rag.js';
import { validateFlow } from '../src/flow.js';
import { loadFolder } from '../src/agents/loaders.js';
import { startServer } from '../src/app.js';
import { runQa } from '../demo/qa/run.mjs';
import { GOOD_KEY, FakeEmbeddings } from './fixtures/fake-chat-model.js';
import { knnMock } from './fixtures/opensearch-knn-mock.js';

const realFetch = globalThis.fetch;
const fetched = [];
globalThis.fetch = (input, init) => { fetched.push(String(input?.url || input)); return realFetch(input, init); };
const isLoop = u => /^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:|\/)/.test(u);
const closers = [];
after(async () => {
  globalThis.fetch = realFetch;
  for (const c of closers.splice(0)) await c();
  const outside = fetched.filter(u => !isLoop(u));
  assert.deepEqual(outside, [], `L4 tests called the network: ${outside.join(', ')}`);
});

const A = [1, 0, 0, 0, 0, 0, 0, 0], B = [0, 1, 0, 0, 0, 0, 0, 0], C = [0.9, 0.1, 0, 0, 0, 0, 0, 0];
/** Note is readable by the analyst; Secret is PII with classification 2 (analyst clearance 1: denied). */
function world() {
  const graph = new GraphStore(), policy = new PolicyStore(), engine = new AbacEngine(policy);
  const emb = (v, model = 'emb-a', at = '2026-01-01T00:00:00Z') => ({ embedding: v, llm_fields: 'embedding', llm_model: model, generated_at: at, trust_tier: 'unverified' });
  graph.upsertNode('Note:a', 'Note', 'a', { text: 'alpha harbour', ...emb(A) });
  graph.upsertNode('Note:b', 'Note', 'b', { text: 'beta channel', ...emb(B) });
  graph.upsertNode('Secret:s', 'Secret', 's', { text: 'vector-only-secret-91', ...emb(C) });
  policy.register(graph.schema());
  for (const l of ['Note', 'Secret']) for (const f of ['text', 'embedding']) policy.setField(l, f, 'low');
  policy.setEntity('Secret', { tags: ['pii'], classification: 2 });
  return { graph, policy, engine, emb, analyst: engine.subject('analyst'), owner: engine.subject('owner') };
}
const texts = hits => hits.map(h => (typeof h === 'string' ? h : h.text)).join('\n');
const client = mock => new OpenSearchClient({ url: 'http://127.0.0.1:9200' }, { fetchImpl: mock.fetchImpl });
async function sinkIndex(w, { plugin = true, nodes } = {}) {
  const mock = knnMock({ plugin });
  const vi = new VectorIndex(client(mock), 'sg-knn');
  await vi.apply({ nodes: nodes || w.graph.nodes() }, { engine: w.engine, sinkUser: 'owner' });
  return { mock, vi };
}

// ---------- A4.1 ----------
test('A4.1 the k-NN plugin is detected from _cat/plugins', async () => {
  assert.equal(await knnPluginAvailable(client(knnMock({ plugin: true }))), true);
  assert.equal(await knnPluginAvailable(client(knnMock({ plugin: false }))), false);
});

test('A4.1 without OpenSearch the local store answers vector queries', async () => {
  const w = world();
  const store = new SgLocalVectorStore(null);
  const r = await store.syncFromGraph(w.graph, { engine: w.engine, viewAs: w.owner });
  assert.equal(r.added, 3);
  const retrieve = makeAgentRetrieve({ graph: w.graph, engine: w.engine, subject: w.owner, embed: async () => C, local: store, embedModel: 'emb-a' });
  const hits = await retrieve('nothing-in-the-text', { mode: 'vector' });
  assert.match(texts(hits), /vector-only-secret-91/, 'the owner gets the vector-only hit from the local store');
  store.close();
});

test('A4.1 when OpenSearch does not answer, the local store is used', async () => {
  const w = world();
  const store = new SgLocalVectorStore(null);
  await store.syncFromGraph(w.graph, { engine: w.engine, viewAs: w.owner });
  const search = async () => { throw Object.assign(new Error('connect ECONNREFUSED 127.0.0.1:9200'), { status: undefined }); };
  const retrieve = makeAgentRetrieve({ graph: w.graph, engine: w.engine, subject: w.owner, search, embed: async () => A, local: store, embedModel: 'emb-a' });
  const hits = await retrieve('zzz', { mode: 'vector' });
  assert.equal(hits[0].source, 'graph:Note:a');
  store.close();
});

async function bootLocal() {
  const dataDir = mkdtempSync(join(tmpdir(), 'sgl4-'));
  const S = await startServer({ port: 0, dataDir, log: () => {}, syncIntervalMs: 100000 });
  closers.push(() => S.close());
  process.env.FAKE_KEY = GOOD_KEY;
  const cfg = S.studio.llm.models();
  cfg.agents = { enabled: true };
  cfg.models.fake = { provider: 'fake', model: 'fake-1', keyRef: 'env:FAKE_KEY', transport: 'direct', locality: 'local' };
  cfg.models['fake-embed'] = { provider: 'fake', kind: 'embed', model: 'fake-embed', dims: 8, keyRef: 'env:FAKE_KEY', transport: 'direct', locality: 'local' };
  cfg.models['fake-embed-16'] = { ...cfg.models['fake-embed'], model: 'fake-embed-16', dims: 16 };
  cfg.defaults.chat = 'fake'; cfg.defaults.embed = 'fake-embed';
  S.studio.llm.saveModels(cfg, { isAdmin: true });
  const q = 'where is the pier';
  const vec = await new FakeEmbeddings({ apiKey: GOOD_KEY }).embedQuery(q);
  S.app.graph.upsertNode('Note:v', 'Note', 'v', { text: 'token-local-vector-55', embedding: vec, llm_fields: 'embedding', llm_model: 'fake-embed', generated_at: '2026-01-01T00:00:00Z' });
  S.studio.policy.register(S.app.graph.schema());
  S.studio.policy.setField('Note', 'text', 'low');
  const run = async (threadId, models) => {
    const flow = { name: 'l4', nodes: [{ id: 'retrieve', type: 'retrieve', config: { mode: 'vector' } }, { id: 'model', type: 'model' }], edges: [{ from: 'retrieve', to: 'model' }], ...(models ? { models } : {}) };
    const res = await realFetch(`http://127.0.0.1:${S.app.port}/api/agents/run`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ flow, input: q, threadId }) });
    const json = await res.json();
    assert.equal(res.status, 200, JSON.stringify(json));
    const status = await (await realFetch(`http://127.0.0.1:${S.app.port}/api/agents/${threadId}`)).json();
    return { json, status };
  };
  return { S, dataDir, run };
}

test('A4.1 the agent route builds data/agent-vectors.db and retrieves from it', async () => {
  const { dataDir, run } = await bootLocal();
  const { json } = await run('l4-local');
  assert.match(JSON.stringify(json.messages), /token-local-vector-55/, 'the vector-only node came back through the local store');
  assert.ok(existsSync(join(dataDir, 'agent-vectors.db')));
});

test('A4.3 the agent route refuses a query embedded by another model and reports it', async () => {
  const { run } = await bootLocal();
  const { json, status } = await run('l4-mismatch', { embed: 'fake-embed-16' });
  assert.doesNotMatch(JSON.stringify(json.messages), /token-local-vector-55/);
  assert.match(status.retrieveWarning || '', /embed|model/i);
});

// ---------- A4.2 ----------
test('A4.2 OpenSearch: the analyst cannot retrieve a type they cannot read (filter in the query)', async () => {
  const w = world();
  const { mock, vi } = await sinkIndex(w);
  const store = new SgOpenSearchVectorStore(null, { index: vi });
  const retrieve = makeAgentRetrieve({ graph: w.graph, engine: w.engine, subject: w.analyst, search: (v, k, o) => vi.search(v, k, o), embed: async () => C, embedModel: 'emb-a' });
  const hits = await retrieve('zzz', { mode: 'vector' });
  assert.ok(hits.length >= 1);
  assert.doesNotMatch(texts(hits), /vector-only-secret-91/);
  const q = mock.calls.filter(c => c.path.endsWith('/_search')).at(-1).payload;
  const allow = q.query.knn.embedding.filter.terms['acl.label'];
  assert.ok(allow.includes('Note') && !allow.includes('Secret'), `layer 1: readable types go into the k-NN query (${allow})`);
  const ownerHits = await store.similaritySearchVectorWithScore(C, 3, { labels: await readableLabels(w.engine, w.owner, w.graph), embedModel: 'emb-a' });
  assert.equal(ownerHits[0][0].metadata.label, 'Secret', 'the owner does get it');
});

test('A4.2 a store that ignores the filter is still caught by the per-hit re-check', async () => {
  const w = world();
  const leaky = async () => [{ node_id: 'Secret:s', label: 'Secret', text: 'vector-only-secret-91' }, { node_id: 'Note:a', label: 'Note', text: 'alpha harbour' }, { text: 'no type at all' }];
  const retrieve = makeAgentRetrieve({ graph: w.graph, engine: w.engine, subject: w.analyst, search: leaky, embed: async () => A });
  const hits = await retrieve('zzz', { mode: 'vector' });
  assert.deepEqual(hits.map(h => h.entity), ['Note']);
});

test('A4.2 local store: the analyst cannot retrieve the type by vector, text or hybrid', async () => {
  const w = world();
  const store = new SgLocalVectorStore(null);
  await store.syncFromGraph(w.graph, { engine: w.engine, viewAs: w.owner });
  const embed = async () => C;
  const asAnalyst = makeStoreRetrieve({ store, embed, engine: w.engine, subject: w.analyst, embedModel: 'emb-a' });
  const asOwner = makeStoreRetrieve({ store, embed, engine: w.engine, subject: w.owner, embedModel: 'emb-a' });
  for (const mode of ['vector', 'text', 'hybrid']) {
    assert.doesNotMatch(texts(await asAnalyst('vector-only-secret-91', { mode })), /vector-only-secret-91/, mode);
    assert.match(texts(await asOwner('vector-only-secret-91', { mode })), /vector-only-secret-91/, mode);
  }
  store.close();
});

// ---------- A4.3 ----------
test('A4.3 local store refuses vectors and queries from another embedding model', async () => {
  const store = new SgLocalVectorStore(null);
  await store.addVectors([A], [new Document({ pageContent: 'a', metadata: { label: 'Note', key: 'a' } })], { embedModel: 'emb-a' });
  await assert.rejects(store.addVectors([B], [new Document({ pageContent: 'b', metadata: { label: 'Note', key: 'b' } })], { embedModel: 'emb-b' }), e => e.code === 'embed_model_mismatch');
  await assert.rejects(store.addVectors([[1, 2, 3]], [new Document({ pageContent: 'c', metadata: { label: 'Note', key: 'c' } })], { embedModel: 'emb-a' }), e => e.code === 'embed_model_mismatch');
  await assert.rejects(store.similaritySearchVectorWithScore(A, 2, { embedModel: 'emb-b' }), e => e.code === 'embed_model_mismatch');
  assert.equal(store.count(), 1);
  store.close();
});

test('A4.3 a query from another model is not mixed in: graph text only, and the mismatch is reported', async () => {
  const w = world();
  const store = new SgLocalVectorStore(null);
  await store.syncFromGraph(w.graph, { engine: w.engine, viewAs: w.owner });
  const seen = [];
  const retrieve = makeAgentRetrieve({ graph: w.graph, engine: w.engine, subject: w.owner, embed: async () => C, local: store, embedModel: 'emb-new', onMismatch: e => seen.push(e.code) });
  const hits = await retrieve('alpha', { mode: 'hybrid' });
  assert.deepEqual(seen, ['embed_model_mismatch']);
  assert.doesNotMatch(texts(hits), /vector-only-secret-91/, 'no vector hit from the old space');
  assert.match(texts(hits), /alpha harbour/, 'graph text still answers');
  store.close();
});

test('A4.3 local store: re-embedding the graph with a new model rebuilds the index; old vectors are refused', async () => {
  const w = world();
  const store = new SgLocalVectorStore(null);
  await store.syncFromGraph(w.graph, { engine: w.engine, viewAs: w.owner });
  w.graph.upsertNode('Note:a', 'Note', 'a', { text: 'alpha harbour', ...w.emb([0, 0, 1, 0], 'emb-b', '2026-02-01T00:00:00Z') });
  const r = await store.syncFromGraph(w.graph, { engine: w.engine, viewAs: w.owner });
  assert.equal(r.rebuilt, true);
  assert.deepEqual(store.meta(), { embedModel: 'emb-b', dims: 4 });
  assert.equal(r.added, 1); assert.equal(r.refused, 2);
  assert.deepEqual(store.reindexed.to, { embedModel: 'emb-b', dims: 4 });
  store.close();
});

test('A4.3 local store reindex() re-embeds every stored text with the new model', async () => {
  const store = new SgLocalVectorStore(new FakeEmbeddings({ apiKey: GOOD_KEY, dims: 8 }));
  await store.addDocuments([new Document({ pageContent: 'one', metadata: { label: 'Doc', key: '1' } }), new Document({ pageContent: 'two', metadata: { label: 'Doc', key: '2' } })], { embedModel: 'fe-8' });
  const r = await store.reindex(new FakeEmbeddings({ apiKey: GOOD_KEY, dims: 16 }), { embedModel: 'fe-16' });
  assert.equal(r.count, 2);
  assert.deepEqual(store.meta(), { embedModel: 'fe-16', dims: 16 });
  const v = await new FakeEmbeddings({ apiKey: GOOD_KEY, dims: 16 }).embedQuery('one');
  assert.equal((await store.similaritySearchVectorWithScore(v, 1, { embedModel: 'fe-16' }))[0][0].pageContent, 'one');
  store.close();
});

test('A4.3 OpenSearch: the index records its model; a new model rebuilds it and a query from another model is refused', async () => {
  const w = world();
  const { mock, vi } = await sinkIndex(w);
  assert.deepEqual(mock.indexes.get('sg-knn').mapping.mappings._meta, { embedModel: 'emb-a', dims: 8 });
  await assert.rejects(vi.search(A, 2, { embedModel: 'emb-b' }), e => e instanceof EmbedMismatchError);
  // the embed step re-ran on Note:a with a new model: the index is dropped and rebuilt for it, Note:b (old) is refused
  const newer = { ...w.graph.getNode('Note:a'), props: { ...w.graph.getNode('Note:a').props, ...w.emb([0, 0, 1, 0], 'emb-b', '2026-02-01T00:00:00Z') } };
  await vi.apply({ nodes: [newer, w.graph.getNode('Note:b')] }, { engine: w.engine });
  assert.ok(mock.calls.some(c => c.method === 'DELETE' && c.path === '/sg-knn'), 'the old index was dropped');
  assert.deepEqual(mock.indexes.get('sg-knn').mapping.mappings._meta, { embedModel: 'emb-b', dims: 4 });
  assert.deepEqual([...mock.indexes.get('sg-knn').docs.keys()], ['Note:a']);
  assert.equal(vi.refused, 1);
  assert.equal((await vi.search([0, 0, 1, 0], 2, { embedModel: 'emb-b' }))[0].node_id, 'Note:a');
});

// ---------- A4.4 ----------
function star(n = 60) {
  const w = world();
  w.graph.upsertNode('Hub:h', 'Hub', 'h', { text: 'hubword' });
  for (let i = 0; i < n; i++) { w.graph.upsertNode(`Leaf:${i}`, 'Leaf', String(i), { text: `leaf ${i}` }); w.graph.upsertEdge('HAS', 'Hub:h', `Leaf:${i}`); w.graph.upsertEdge('NEXT', `Leaf:${i}`, `Leaf:${(i + 1) % n}`); }
  w.graph.upsertEdge('HAS', 'Hub:h', 'Secret:s');
  w.graph.upsertNode('Note:z', 'Note', 'z', { text: 'behind the secret' });
  w.graph.upsertEdge('HAS', 'Secret:s', 'Note:z');
  w.policy.register(w.graph.schema());
  for (const l of ['Hub', 'Leaf']) w.policy.setField(l, 'text', 'low');
  return w;
}

test('A4.4 graph mode caps the neighbourhood at maxNodes (hard cap 200) and hops (max 3)', async () => {
  const w = star();
  const r = await graphNeighbourhood({ graph: w.graph, engine: w.engine, subject: w.owner, q: 'hubword', config: { maxNodes: 10, hops: 9 } });
  assert.equal(r.nodes, 10); assert.equal(r.capped, true); assert.equal(r.hops, 3);
  const big = await graphNeighbourhood({ graph: w.graph, engine: w.engine, subject: w.owner, q: 'hubword', config: { maxNodes: 100000, hops: 3 } });
  assert.ok(big.nodes <= 200);
  assert.ok(validateFlow({ name: 'x', nodes: [{ id: 'r', type: 'retrieve', config: { mode: 'graph', maxNodes: 1000 } }, { id: 'model', type: 'model' }], edges: [] }).some(e => /maxNodes/.test(e)));
  assert.ok(validateFlow({ name: 'x', nodes: [{ id: 'r', type: 'retrieve', config: { mode: 'everything' } }, { id: 'model', type: 'model' }], edges: [] }).some(e => /mode/.test(e)));
});

test('A4.4 hops are cut back while the cost estimate is over the limit', async () => {
  const w = star();
  const r = await graphNeighbourhood({ graph: w.graph, engine: w.engine, subject: w.owner, q: 'hubword', config: { hops: 3, maxEstMs: 1e-9 } });
  assert.equal(r.hops, 1); assert.equal(r.capped, true);
  assert.ok(r.estimate && typeof r.estimate.estMs === 'number');
});

test('A4.4 graph mode does not return or walk through nodes the caller cannot read', async () => {
  const w = star(5);
  const cfg = { mode: 'graph', hops: 2, maxNodes: 50 };
  const asAnalyst = texts(await makeAgentRetrieve({ graph: w.graph, engine: w.engine, subject: w.analyst })('hubword', cfg));
  assert.doesNotMatch(asAnalyst, /vector-only-secret-91|behind the secret|Secret/);
  assert.match(asAnalyst, /leaf 3/);
  const asOwner = texts(await makeAgentRetrieve({ graph: w.graph, engine: w.engine, subject: w.owner })('hubword', cfg));
  assert.match(asOwner, /behind the secret/);
  assert.match(asOwner, /HAS -> Leaf/);
});

// ---------- loader bridge + Q&A demo ----------
test('loader bridge: files become cited, typed chunks; a file that lies about its type is reported', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sgload-'));
  mkdirSync(join(dir, 'sub'));
  writeFileSync(join(dir, 'sub', 'long.md'), `# Title\n\n${'word '.repeat(600)}`);
  writeFileSync(join(dir, 'fake.pdf'), 'not a pdf');
  const r = await loadFolder(dir, { label: 'Doc', prefix: 'p', chunkSize: 400, chunkOverlap: 40 });
  assert.ok(r.docs.length > 1);
  assert.equal(r.docs[0].metadata.source, 'p/sub/long.md');
  assert.equal(r.docs[0].metadata.label, 'Doc');
  assert.match(r.docs[1].metadata.key, /#2$/);
  assert.deepEqual(r.failed.map(f => f.file), ['fake.pdf']);
});

test('Q&A demo (fake models): answers cite sources; the analyst cannot retrieve the incident report', async () => {
  const data = mkdtempSync(join(tmpdir(), 'sgqa-'));
  const q = 'What happened in the Hampton Roads incident on 1 January 2018?';
  const owner = await runQa({ fake: true, quiet: true, data, questions: ['Which ports are in the maritime demo pack?', q] });
  assert.ok(owner.chunks > 50);
  assert.equal(owner.index.embedModel, 'fake-embed');
  assert.ok(owner.answers[0].cited.length >= 1, 'the answer names its sources');
  assert.ok(owner.answers[1].sources.includes('restricted/incident-2018-01-01.md'));
  const analyst = await runQa({ fake: true, quiet: true, data, as: 'analyst', questions: [q] });
  assert.equal(analyst.index.built, 0, 'the index was reused');
  assert.ok(!analyst.answers[0].sources.some(s => s.startsWith('restricted/')));
  assert.doesNotMatch(analyst.answers[0].answer, /HR-NEARMISS-0101/);
  assert.ok(!analyst.answers[0].types.includes('IncidentReport'));
});

test('Q&A demo re-indexes when the embedding model changes', async () => {
  const data = mkdtempSync(join(tmpdir(), 'sgqa-'));
  await runQa({ fake: true, quiet: true, data, questions: ['ports'] });
  const r = await runQa({ fake: true, quiet: true, data, fakeDims: 16, questions: ['ports'] });
  assert.deepEqual(r.index.reindexed.from, { embedModel: 'fake-embed', dims: 8 });
  assert.deepEqual(r.index.reindexed.to, { embedModel: 'fake-embed-16', dims: 16 });
  assert.equal(r.index.count, r.chunks);
  assert.ok(r.answers[0].sources.length >= 1);
});
