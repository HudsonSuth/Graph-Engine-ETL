// Vector stores for agent retrieval (plan §10, phase L4). Both are LangChain VectorStores, so a LangChain retriever
// (`store.asRetriever()`) works on them, and both apply the same two access layers as text search: a label filter
// in the query (only types the caller may read) and a per-hit `read` re-check by the caller (src/agents/rag.js).
//
// - SgLocalVectorStore: no server. node:sqlite (built into Node, the same engine as src/graph.js; no native addon,
//   no new package), brute-force cosine, plus minisearch (already a dependency) for the text half of hybrid search.
// - SgOpenSearchVectorStore: the k-NN index the OpenSearch sync-out sink writes (`<index>-knn`, src/search/knn.js).
//
// Each store records which embedding model wrote it ({ embedModel, dims }). Adding vectors from another model is
// refused (EmbedModelMismatch) instead of mixing two vector spaces, and a query embedded by another model is refused
// too. `reindex()` re-embeds every stored text with the new model; the sink drops and rebuilds its k-NN index.
import { DatabaseSync } from 'node:sqlite';
import { VectorStore } from '@langchain/core/vectorstores';
import { Document } from '@langchain/core/documents';
import MiniSearch from 'minisearch';
import { cosine, isVector, vectorOf } from './knn.js';
import { brokenL4 } from '../agents/l4-wrong.js';

export { EmbedMismatchError } from './knn.js';
export class EmbedModelMismatch extends Error {
  constructor(have, want, what = 'vectors') {
    super(`${what} come from embedding model ${want.embedModel || '?'} (${want.dims ?? '?'} dims), but this index holds ${have.embedModel || '?'} (${have.dims ?? '?'} dims); re-index before mixing them`);
    this.code = 'embed_model_mismatch'; this.have = have; this.want = want; this.needsReindex = true;
  }
}

const same = (a, b) => (!a.embedModel || !b.embedModel || a.embedModel === b.embedModel) && (a.dims == null || b.dims == null || a.dims === b.dims);
const labelsOf = filter => (filter?.labels ? [...filter.labels] : null);

/** Reciprocal-rank fusion of two ranked lists of { id, ... } (hybrid: BM25 + vector). */
export function fuse(a, b, k = 8, c = 60) {
  const score = new Map(), keep = new Map();
  for (const list of [a, b]) list.forEach((h, i) => { score.set(h.id, (score.get(h.id) || 0) + 1 / (c + i + 1)); if (!keep.has(h.id)) keep.set(h.id, h); });
  return [...score.entries()].sort((x, y) => y[1] - x[1]).slice(0, k).map(([id, s]) => ({ ...keep.get(id), score: s }));
}

export class SgLocalVectorStore extends VectorStore {
  _vectorstoreType() { return 'streamgraph-local'; }
  /**
   * @param {import('@langchain/core/embeddings').Embeddings|null} embeddings  used by addDocuments / similaritySearch
   * @param {{ file?: string }} o  ':memory:' or a path (data/agent-vectors.db)
   */
  constructor(embeddings, { file = ':memory:' } = {}) {
    super(embeddings, {});
    this.file = file;
    this.db = new DatabaseSync(file);
    this.db.exec(`CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT);
      CREATE TABLE IF NOT EXISTS vectors (id TEXT PRIMARY KEY, label TEXT, key TEXT, text TEXT, source TEXT, embedding TEXT NOT NULL, metadata TEXT, run INTEGER);
      CREATE INDEX IF NOT EXISTS vectors_label ON vectors(label);`);
    this.mini = null;
    this.reindexed = null;
  }
  meta() {
    const get = k => this.db.prepare('SELECT v FROM meta WHERE k=?').get(k)?.v ?? null;
    const dims = get('dims');
    return { embedModel: get('embedModel'), dims: dims == null ? null : Number(dims) };
  }
  #setMeta({ embedModel, dims }) {
    const put = this.db.prepare('INSERT INTO meta (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v=excluded.v');
    put.run('embedModel', embedModel ?? null);
    put.run('dims', dims == null ? null : String(dims));
  }
  /** A free-form note kept with the index (the Q&A demo stores its corpus hash here). */
  note(k, v) {
    if (v === undefined) return this.db.prepare('SELECT v FROM meta WHERE k=?').get(`note:${k}`)?.v ?? null;
    this.db.prepare('INSERT INTO meta (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').run(`note:${k}`, String(v));
    return v;
  }
  /** Remove every vector and forget the model (the next add sets it again). */
  clear() { this.db.exec('DELETE FROM vectors'); this.#setMeta({ embedModel: null, dims: null }); this.mini = null; }
  count() { return this.db.prepare('SELECT count(*) c FROM vectors').get().c; }
  /** Does a vector from `want` fit this index? -> 'empty' | 'ok' | 'mismatch' */
  check(want) {
    if (!this.count()) return 'empty';
    return same(this.meta(), want) ? 'ok' : 'mismatch';
  }
  /**
   * LangChain addVectors. options: { ids, embedModel, run }. Every vector must have the index's dims and model.
   * Documents carry metadata { label, key, source, ... }; label is the entity type used for the ACL filter.
   */
  async addVectors(vectors, documents, options = {}) {
    if (!vectors.length) return [];
    const dims = vectors[0].length;
    if (vectors.some(v => !isVector(v) || v.length !== dims)) throw Object.assign(new Error('these vectors mix dimensions'), { code: 'embed_model_mismatch' });
    const want = { embedModel: options.embedModel ?? this.embeddings?.modelName ?? null, dims };
    const state = this.check(want);
    if (state === 'mismatch' && !brokenL4()) throw new EmbedModelMismatch(this.meta(), want); // never mix two vector spaces
    if (state === 'empty') this.#setMeta(want);
    const ids = options.ids || documents.map((d, i) => d.metadata?.id || `${d.metadata?.label || 'Doc'}:${d.metadata?.key ?? i}`);
    const put = this.db.prepare(`INSERT INTO vectors (id, label, key, text, source, embedding, metadata, run) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET label=excluded.label, key=excluded.key, text=excluded.text, source=excluded.source, embedding=excluded.embedding, metadata=excluded.metadata, run=excluded.run`);
    this.db.exec('BEGIN');
    try {
      vectors.forEach((v, i) => {
        const d = documents[i] || new Document({ pageContent: '' }), m = d.metadata || {};
        put.run(String(ids[i]), m.label || 'Document', m.key == null ? null : String(m.key), String(d.pageContent || ''), m.source || null, JSON.stringify(v), JSON.stringify(m), options.run ?? null);
      });
      this.db.exec('COMMIT');
    } catch (e) { this.db.exec('ROLLBACK'); throw e; }
    this.mini = null;
    return ids;
  }
  async addDocuments(documents, options = {}) {
    if (!this.embeddings) throw new Error('this store has no embeddings model');
    const vectors = await this.embeddings.embedDocuments(documents.map(d => d.pageContent));
    return this.addVectors(vectors, documents, options);
  }
  async delete({ ids } = {}) {
    const del = this.db.prepare('DELETE FROM vectors WHERE id=?');
    for (const id of ids || []) del.run(String(id));
    this.mini = null;
  }
  #rows(labels) {
    if (labels && !labels.length) return [];
    if (!labels || brokenL4()) return this.db.prepare('SELECT * FROM vectors').all(); // DELIBERATELY WRONG when broken: no ACL filter
    return this.db.prepare(`SELECT * FROM vectors WHERE label IN (${labels.map(() => '?').join(',')})`).all(...labels);
  }
  static #doc(r, score) {
    const metadata = { ...JSON.parse(r.metadata || '{}'), id: r.id, label: r.label, key: r.key, source: r.source, score };
    return new Document({ pageContent: r.text, metadata });
  }
  /** LangChain: nearest documents to a vector. filter: { labels: [...], embedModel } — labels the caller may read. */
  async similaritySearchVectorWithScore(query, k = 8, filter = undefined) {
    if (!isVector(query)) return [];
    const want = { embedModel: filter?.embedModel ?? null, dims: query.length };
    if (this.count() && !same(this.meta(), want) && !brokenL4()) throw new EmbedModelMismatch(this.meta(), want, 'the query vector and this index');
    return this.#rows(labelsOf(filter))
      .map(r => [r, cosine(query, JSON.parse(r.embedding))])
      .sort((a, b) => b[1] - a[1]).slice(0, Math.max(1, Math.min(k, 50)))
      .map(([r, s]) => [SgLocalVectorStore.#doc(r, s), s]);
  }
  /** BM25-style text search (minisearch) over the stored texts, with the same label filter. */
  textSearch(q, k = 8, filter = undefined) {
    if (!this.mini) {
      this.mini = new MiniSearch({ fields: ['text', 'key'], storeFields: ['id'], idField: 'id' });
      this.mini.addAll(this.db.prepare('SELECT id, key, text FROM vectors').all().map(r => ({ id: r.id, key: r.key || '', text: r.text || '' })));
    }
    const allow = labelsOf(filter);
    const byId = this.db.prepare('SELECT * FROM vectors WHERE id=?');
    const out = [];
    for (const h of this.mini.search(String(q || ''), { prefix: true, fuzzy: 0.2 })) {
      const r = byId.get(h.id);
      if (!r || (allow && !brokenL4() && !allow.includes(r.label))) continue;
      out.push(SgLocalVectorStore.#doc(r, h.score));
      if (out.length >= k) break;
    }
    return out;
  }
  /** Hybrid: text and vector ranks fused (reciprocal rank). */
  async hybridSearch(q, vector, k = 8, filter = undefined) {
    const vec = (await this.similaritySearchVectorWithScore(vector, k * 2, filter)).map(([d]) => ({ id: d.metadata.id, d }));
    const txt = this.textSearch(q, k * 2, filter).map(d => ({ id: d.metadata.id, d }));
    return fuse(vec, txt, k).map(h => { h.d.metadata.score = h.score; return h.d; });
  }
  /**
   * The re-index job (A4.3): re-embed every stored text with `embeddings` and record the new model. Runs in batches;
   * nothing is mixed, because the table is rewritten only after every new vector is ready.
   */
  async reindex(embeddings, { embedModel = embeddings?.modelName ?? null, batch = 32 } = {}) {
    const rows = this.db.prepare('SELECT * FROM vectors').all();
    const from = this.meta();
    if (brokenL4()) return (this.reindexed = { from, to: from, count: 0, at: new Date().toISOString() }); // DELIBERATELY WRONG: nothing re-embedded
    const vectors = [];
    for (let i = 0; i < rows.length; i += batch) vectors.push(...await embeddings.embedDocuments(rows.slice(i, i + batch).map(r => r.text || '')));
    const dims = vectors[0]?.length ?? from.dims;
    const put = this.db.prepare('UPDATE vectors SET embedding=? WHERE id=?');
    this.db.exec('BEGIN');
    try {
      rows.forEach((r, i) => put.run(JSON.stringify(vectors[i]), r.id));
      this.#setMeta({ embedModel, dims });
      this.db.exec('COMMIT');
    } catch (e) { this.db.exec('ROLLBACK'); throw e; }
    this.embeddings = embeddings;
    this.reindexed = { from, to: { embedModel, dims }, count: rows.length, at: new Date().toISOString() };
    return this.reindexed;
  }
  /**
   * Index the embed-step vectors already on graph nodes (the local fallback when no OpenSearch sink is running).
   * Text is the node as `viewAs` (the sink user) may see it. Nodes from a different embedding model than the index
   * are refused; when every vector in the graph now comes from one new model, the index is rebuilt for it.
   */
  syncFromGraph(graph, { engine, viewAs, run = Date.now() } = {}) {
    const items = [];
    for (const n of graph.nodes()) {
      const v = vectorOf(n.props);
      if (!v) continue;
      const view = engine && viewAs ? engine.viewNode(viewAs, n) : n;
      const text = [n.label, n.key, ...Object.entries(view.props || {}).filter(([k, x]) => !k.startsWith('_') && !Array.isArray(x) && x != null && typeof x !== 'object' && x !== '[hidden]').map(([k, x]) => `${k}: ${x}`)].join(' — ');
      items.push({ id: n.id, v: v.vector, model: n.props.llm_model || null, at: String(n.props.generated_at || ''), doc: new Document({ pageContent: text, metadata: { label: n.label, key: n.key, source: `graph:${n.id}` } }) });
    }
    return this.#syncItems(items, run);
  }
  async #syncItems(items, run) {
    if (!items.length) return { added: 0, refused: 0, rebuilt: false };
    // The index follows the newest embedding model (the vector generated last). When that differs from the index,
    // the index is rebuilt for it; vectors from any other model are refused until the embed step re-runs on them.
    const have = this.meta();
    let rebuilt = false;
    const newest = [...items].sort((a, b) => b.at.localeCompare(a.at))[0];
    const want = { embedModel: newest.model, dims: newest.v.length };
    if (!brokenL4() && this.count() && !same(have, want)) {
      this.db.exec('DELETE FROM vectors'); this.#setMeta({ embedModel: null, dims: null }); rebuilt = true;
      this.reindexed = { from: have, to: want, at: new Date().toISOString() };
    }
    if (!this.count()) items = [newest, ...items.filter(i => i !== newest)]; // the first vector sets the index model
    let added = 0, refused = 0;
    for (const it of items) {
      try { await this.addVectors([it.v], [it.doc], { ids: [it.id], embedModel: it.model, run }); added++; }
      catch (e) { if (e.code === 'embed_model_mismatch') refused++; else throw e; }
    }
    // nodes that left the graph (or lost their vector) leave the index too
    const keep = new Set(items.map(i => String(i.id)));
    const gone = this.db.prepare("SELECT id FROM vectors WHERE source LIKE 'graph:%'").all().filter(r => !keep.has(r.id)).map(r => r.id);
    if (gone.length) await this.delete({ ids: gone });
    return { added, refused, rebuilt, removed: gone.length };
  }
  close() { try { this.db.close(); } catch { /* already closed */ } }
}

/** GET _cat/plugins: is the OpenSearch k-NN plugin installed? (A4.1) -> true | false; throws when the cluster is down. */
export async function knnPluginAvailable(client) {
  const r = await client.req('GET', '/_cat/plugins?format=json');
  return Array.isArray(r) && r.some(p => /opensearch-knn/.test(String(p?.component || '')));
}

/** The sink's k-NN index as a LangChain VectorStore (search only; the sync-out sink writes it). */
export class SgOpenSearchVectorStore extends VectorStore {
  _vectorstoreType() { return 'streamgraph-opensearch'; }
  constructor(embeddings, { index }) { super(embeddings, {}); this.index = index; } // index: a VectorIndex (knn.js)
  async addVectors() { throw new Error('the OpenSearch k-NN index is written by the sync-out sink'); }
  async addDocuments() { throw new Error('the OpenSearch k-NN index is written by the sync-out sink'); }
  async similaritySearchVectorWithScore(query, k = 8, filter = undefined) {
    const hits = await this.index.search(query, k, { labels: labelsOf(filter), embedModel: filter?.embedModel ?? null });
    return hits.map(h => [new Document({ pageContent: h.text, metadata: { id: h.node_id, label: h.label, key: h.key, source: `graph:${h.node_id}`, score: h.score } }), h.score]);
  }
}
