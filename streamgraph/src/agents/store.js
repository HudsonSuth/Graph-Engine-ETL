// SgStore: LangGraph BaseStore for long-term agent memory (plan §8, L7).
// Namespaces are [subject, flow, "memories"]. The table lives in a node:sqlite file
// (same engine as the graph, no native addon). Memories stay in this store only (D6):
// this module has no wiki or graph import, and memory_write in the compiler must not
// grow one.
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { BaseStore } from '@langchain/langgraph-checkpoint';
import { brokenL7 } from './l7-wrong.js';

const enc = ns => JSON.stringify(Array.isArray(ns) ? ns.map(String) : []);
const dec = s => { try { const v = JSON.parse(s); return Array.isArray(v) ? v.map(String) : []; } catch { return []; } };
const isPrefix = (ns, prefix) => prefix.every((p, i) => ns[i] === p);
const isSuffix = (ns, suffix) => suffix.every((p, i) => ns[ns.length - suffix.length + i] === p);

function asItem(row) {
  if (!row) return null;
  return {
    namespace: dec(row.ns),
    key: row.key,
    value: JSON.parse(row.value),
    createdAt: new Date(row.created_at),
    updatedAt: new Date(row.updated_at),
  };
}

function subjectId(subject) {
  if (!subject) return 'anonymous';
  if (typeof subject === 'string') return subject;
  return subject.id || subject.subjectId || subject.subject?.id || 'anonymous';
}

/** Canonical memory namespace (plan §8). When L7 is broken, every subject shares one namespace. */
export function memoryNamespace(subject, flowName) {
  if (brokenL7()) return ['shared', 'memories']; // DELIBERATELY WRONG: not scoped to the subject
  return [String(subjectId(subject)), String(flowName || 'default'), 'memories'];
}

/**
 * Persistent LangGraph store on node:sqlite.
 * @param {string} [file]
 */
export class SgStore extends BaseStore {
  constructor(file = ':memory:') {
    super();
    this.file = file;
    if (file && file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
    this.db = new DatabaseSync(file);
    this.db.exec(`CREATE TABLE IF NOT EXISTS items (
      ns TEXT NOT NULL,
      key TEXT NOT NULL,
      value TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      PRIMARY KEY (ns, key)
    );`);
    this.#get = this.db.prepare('SELECT ns, key, value, created_at, updated_at FROM items WHERE ns=? AND key=?');
    this.#all = this.db.prepare('SELECT ns, key, value, created_at, updated_at FROM items');
    this.#upsert = this.db.prepare(`INSERT INTO items(ns,key,value,created_at,updated_at) VALUES(?,?,?,?,?)
      ON CONFLICT(ns,key) DO UPDATE SET value=excluded.value, updated_at=excluded.updated_at`);
    this.#delete = this.db.prepare('DELETE FROM items WHERE ns=? AND key=?');
  }
  #get; #all; #upsert; #delete;

  async batch(operations) {
    const out = [];
    for (const op of operations || []) out.push(this.#run(op));
    return out;
  }

  #run(op) {
    if (!op || typeof op !== 'object') return null;
    if ('namespacePrefix' in op) return this.#search(op);
    if ('matchConditions' in op || ('maxDepth' in op && !('key' in op) && !('namespace' in op))) return this.#list(op);
    if (Object.prototype.hasOwnProperty.call(op, 'value')) {
      if (op.value == null) { this.#delete.run(enc(op.namespace), String(op.key)); return undefined; }
      const now = new Date().toISOString();
      const ns = enc(op.namespace), key = String(op.key);
      const prev = this.#get.get(ns, key);
      const created = prev?.created_at || now;
      this.#upsert.run(ns, key, JSON.stringify(op.value && typeof op.value === 'object' ? op.value : { value: op.value }), created, now);
      return undefined;
    }
    return asItem(this.#get.get(enc(op.namespace), String(op.key)));
  }

  #search(op) {
    const prefix = (op.namespacePrefix || []).map(String);
    const filter = op.filter && typeof op.filter === 'object' ? op.filter : null;
    const q = op.query != null ? String(op.query).toLowerCase() : '';
    const limit = Math.max(0, Number(op.limit) || 10);
    const offset = Math.max(0, Number(op.offset) || 0);
    const hits = [];
    for (const row of this.#all.all()) {
      const ns = dec(row.ns);
      if (prefix.length && !isPrefix(ns, prefix)) continue;
      const item = asItem(row);
      if (filter && !Object.entries(filter).every(([k, v]) => item.value?.[k] === v)) continue;
      if (q && !JSON.stringify(item.value).toLowerCase().includes(q) && !item.key.toLowerCase().includes(q)) continue;
      hits.push({ ...item, score: q ? 1 : undefined });
    }
    return hits.slice(offset, offset + limit);
  }

  #list(op) {
    const seen = new Set();
    const out = [];
    const conds = op.matchConditions || [];
    const prefix = conds.find(c => c.matchType === 'prefix')?.path || [];
    const suffix = conds.find(c => c.matchType === 'suffix')?.path || [];
    const maxDepth = op.maxDepth != null ? Number(op.maxDepth) : Infinity;
    const limit = Math.max(0, Number(op.limit) || 100);
    const offset = Math.max(0, Number(op.offset) || 0);
    for (const row of this.#all.all()) {
      let ns = dec(row.ns);
      if (prefix.length && !isPrefix(ns, prefix)) continue;
      if (suffix.length && !isSuffix(ns, suffix)) continue;
      if (Number.isFinite(maxDepth)) ns = ns.slice(0, maxDepth);
      const k = enc(ns);
      if (seen.has(k)) continue;
      seen.add(k); out.push(ns);
    }
    return out.slice(offset, offset + limit);
  }

  /** A subject-scoped facade so callers cannot put into another subject's namespace by accident. */
  scope(subject, flowName) {
    const ns = memoryNamespace(subject, flowName);
    return {
      namespace: ns,
      get: key => this.get(ns, key),
      put: (key, value) => this.put(ns, key, value),
      delete: key => this.delete(ns, key),
      search: (opts = {}) => this.search(ns, opts),
    };
  }

  close() { try { this.db.close(); } catch {} }
}
