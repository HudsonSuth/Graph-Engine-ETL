// Kùzu mirror (MIT, embedded): a Cypher-queryable property-graph mirror of the StreamGraph store.
// The SQLite GraphStore stays the source of truth; this class replays its change log (or a full
// snapshot after a wipe) into a local Kùzu database, so /api/cypher and /api/ask (text2cypher)
// can run real Cypher against the graph. Loaded lazily: the server runs fine without kuzu installed.
// NOTE: every QueryResult is closed after use — un-closed results GC'd after db.close() crash the process.
const q = s => '`' + String(s).replace(/`/g, '``') + '`';
const FORBIDDEN = /\b(CREATE|MERGE|SET|DELETE|DETACH|DROP|ALTER|COPY|EXPORT|IMPORT|LOAD|ATTACH|INSTALL|CALL|TRANSACTION|COMMIT|ROLLBACK)\b/i;

export function extractCypher(text) { // LLM reply -> first fenced cypher block, or the whole trimmed text
  const fence = String(text ?? '').match(/```(?:cypher)?\s*([\s\S]*?)```/i);
  const src = (fence ? fence[1] : String(text ?? '')).trim();
  return src.replace(/^[;\s]+|[;\s]+$/g, '');
}

export function assertReadOnly(cypher) { // quote-aware: strings and comments may hold forbidden words
  let s = String(cypher ?? ''), out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "'" || c === '"') { const e = s.indexOf(c, i + 1); i = e < 0 ? s.length : e; continue; }
    if (c === '/' && s[i + 1] === '*') { const e = s.indexOf('*/', i + 2); i = e < 0 ? s.length : e + 1; continue; }
    if (c === '/' && s[i + 1] === '/') { const e = s.indexOf('\n', i + 2); i = e < 0 ? s.length : e; continue; }
    out += c;
  }
  if (/;/.test(out.trim().replace(/;$/, ''))) throw new Error('Only a single read-only Cypher statement is allowed.');
  const m = out.match(FORBIDDEN);
  if (m) throw new Error(`Only read-only Cypher is allowed (found "${m[1].toUpperCase()}").`);
  return cypher;
}

const typeOf = v => typeof v === 'boolean' ? 'BOOL' : typeof v === 'number' && Number.isFinite(v) ? 'DOUBLE' : 'STRING';
const norm = (v, t) => v == null ? null : t === 'BOOL' ? !!v : t === 'DOUBLE' ? Number(v) || 0 : t === 'STRING' && typeof v === 'object' ? JSON.stringify(v) : String(v);

export class KuzuGraph {
  #newTable = null; #newRel = null; busy = false; #chain = Promise.resolve();
  constructor({ file = ':memory:', batchSize = 500 } = {}) { Object.assign(this, { file, batchSize, conn: null, tables: new Map(), rels: new Map(), seq: 0, epoch: null, lastError: null, lastSyncAt: null }); }
  // One Connection is shared between the mirror, /api/cypher and the sync-out sink. Every await yields,
  // so an HTTP query can interleave mid-transaction — which corrupts the native connection (silent crash).
  // All connection use therefore goes through this queue; long operations (a full mirror sync) hold it once.
  #lock(fn) { const p = this.#chain.then(fn, fn); this.#chain = p.then(() => { }, () => { }); return p; }
  open() { return this.#lock(() => this.#open()); }
  async #open() {
    if (this.conn) return this;
    const kuzu = (await import('kuzu')).default;
    this.kuzu = kuzu;
    this.db = new kuzu.Database(this.file);
    this.conn = new kuzu.Connection(this.db);
    try { this.conn.setQueryTimeout(30000); } catch { } // one pathological query must not hold the queue forever
    await this.#run(`CREATE NODE TABLE IF NOT EXISTS _sg_meta(name STRING PRIMARY KEY, kind STRING, rtype STRING, from_t STRING, to_t STRING)`).catch(() => {});
    await this.#loadMeta();
    return this;
  }
  close() { return this.#lock(() => this.#close()); }
  async #close() { if (this.conn) { const c = this.conn; this.conn = null; try { await c.close(); } catch { } } const d = this.db; this.db = null; try { await d?.close(); } catch { } }
  static #esc = v => v === null || v === undefined ? 'NULL' : typeof v === 'boolean' ? (v ? 'TRUE' : 'FALSE') : typeof v === 'number' ? (Number.isFinite(v) ? String(v) : 'NULL') : JSON.stringify(String(v)); // Kuzu rejects doubled quotes; JSON-style "..." with backslash escapes parses
  // Parameters are inlined as escaped literals (values only; identifiers are backtick-quoted separately):
  // kuzu-node QueryResults/PreparedStatements must all be explicitly closed or teardown can crash.
  async #exec(cy, params) {
    if (!params) return await this.conn.query(cy);
    return await this.conn.query(cy.replace(/\$(\w+)/g, (m, name) => name in params ? KuzuGraph.#esc(params[name]) : m));
  }
  async #run(cy, params) { const r = await this.#exec(cy, params); try { await r.close(); } catch { } }
  async #all(cy, params) { const r = await this.#exec(cy, params); try { return await r.getAll(); } finally { try { await r.close(); } catch { } } }
  async #loadMeta() {
    this.tables = new Map(); this.rels = new Map();
    let rows = []; try { rows = await this.#all('MATCH (m:_sg_meta) RETURN m'); } catch { return; }
    for (const { m } of rows) {
      if (m.kind === 'rel') this.rels.set(m.name, { type: m.rtype, from: m.from_t, to: m.to_t, cols: new Map([['_sg_run', 'INT64'], ['props', 'STRING']]) });
      else this.tables.set(m.name, new Map([['_sg_id', 'STRING'], ['key', 'STRING'], ['_sg_run', 'INT64']]));
    }
    for (const [name, cols] of this.tables) { // reload actual node columns (types may have been inferred at creation)
      try { for (const c of await this.#all(`CALL table_info('${name}') RETURN name, type`)) if (!cols.has(c.name) && c.name !== '_sg_id') cols.set(c.name, c.type); } catch { }
    }
    for (const [name, r] of this.rels) { // reload actual rel columns
      try { for (const c of await this.#all(`CALL table_info('${name}') RETURN name, type`)) if (!r.cols.has(c.name)) r.cols.set(c.name, c.type); } catch { }
    }
  }
  async #tx(fn) { await this.#run('BEGIN TRANSACTION'); try { const r = await fn(); await this.#run('COMMIT'); return r; } catch (e) { await this.#run('ROLLBACK').catch(() => {}); throw e; } }
  #nodeTable(label) { // queue creation; DDL runs outside the sync transaction via #flushNewTables
    if (!this.tables.has(label)) { this.tables.set(label, new Map([['_sg_id', 'STRING'], ['key', 'STRING'], ['_sg_run', 'INT64']])); this.#newTable = this.#newTable || []; this.#newTable.push(label); }
    return label;
  }
  async #flushNewTables() {
    for (const label of this.#newTable || []) {
      await this.#run(`CREATE NODE TABLE IF NOT EXISTS ${q(label)} (_sg_id STRING PRIMARY KEY, key STRING, _sg_run INT64)`);
      await this.#run(`MERGE (m:_sg_meta {name: $name}) ON MATCH SET m.kind='node' ON CREATE SET m.kind='node'`, { name: label });
    }
    this.#newTable = null;
  }
  async #ensureRel(type, from, to, props = {}) {
    const f = this.#nodeTable(from), t = this.#nodeTable(to);
    let name = null;
    for (const [n, r] of this.rels) if (r.type === type && r.from === f && r.to === t) { name = n; break; }
    if (!name) {
      name = [...this.rels.values()].some(r => r.type === type) ? `${type}__${f}__${t}` : type;
      if ([...this.rels.keys()].includes(name)) name = `${type}__${f}__${t}`;
      const cols = new Map(); // per-prop columns for props seen at creation; later props land in the JSON column
      for (const [p, v] of Object.entries(props)) if (v != null && p !== '_sg_run') cols.set(p, typeOf(v));
      this.#newRel = this.#newRel || []; this.#newRel.push({ name, type, from: f, to: t, cols });
      this.rels.set(name, { type, from: f, to: t, cols: new Map(cols) });
    }
    return name;
  }
  async #flushNewRels() {
    for (const r of this.#newRel || []) {
      const cols = ['_sg_run INT64', 'props STRING', ...[...r.cols].map(([p, t]) => `${q(p)} ${t}`)];
      await this.#run(`CREATE REL TABLE IF NOT EXISTS ${q(r.name)} (FROM ${q(r.from)} TO ${q(r.to)}, ${cols.join(', ')})`);
      await this.#run(`MERGE (m:_sg_meta {name: $name}) ON MATCH SET m.kind='rel', m.rtype=$t, m.from_t=$f, m.to_t=$to ON CREATE SET m.kind='rel', m.rtype=$t, m.from_t=$f, m.to_t=$to`, { name: r.name, t: r.type, f: r.from, to: r.to });
    }
    this.#newRel = null;
  }
  upsertNode(n, run = 1) { return this.#lock(() => this.#upsertNode(n, run)); }
  async #upsertNode(n, run = 1) { // MERGE keeps edges attached to an existing node intact
    this.#nodeTable(n.label); await this.#flushNewTables();
    const cols = this.tables.get(n.label);
    for (const [p, v] of Object.entries(n.props || {})) if (v != null && !cols.has(p)) { const t = typeOf(v); await this.#run(`ALTER TABLE ${q(n.label)} ADD ${q(p)} ${t}`); cols.set(p, t); }
    const sets = ['n.key=$key', 'n._sg_run=$run'];
    const params = { id: `${n.label}:${n.key}`, key: String(n.key), run };
    for (const [p, t] of cols) if (p !== '_sg_id' && p !== 'key' && p !== '_sg_run') { const v = norm(n.props?.[p], t); sets.push(`n.${q(p)}=$p_${p}`); params[`p_${p}`] = v; }
    await this.#run(`MERGE (n:${q(n.label)} {_sg_id: $id}) ON MATCH SET ${sets.join(', ')} ON CREATE SET ${sets.join(', ')}`, params);
  }
  deleteNode(n) { return this.#lock(() => this.#deleteNode(n)); }
  async #deleteNode(n) { await this.#run(`MATCH (n:${q(n.label)} {_sg_id: $id}) DETACH DELETE n`, { id: `${n.label}:${n.key}` }); }
  upsertEdge(e, run = 1) { return this.#lock(() => this.#upsertEdge(e, run)); }
  async #upsertEdge(e, run = 1) { // delete + create: idempotent under at-least-once redelivery
    const name = await this.#ensureRel(e.type, e.from.label, e.to.label, e.props); await this.#flushNewTables(); await this.#flushNewRels();
    await this.#run(`MATCH (a:${q(e.from.label)} {_sg_id: $f})-[r:${q(name)}]->(b:${q(e.to.label)} {_sg_id: $t}) DELETE r`, { f: `${e.from.label}:${e.from.key}`, t: `${e.to.label}:${e.to.key}` });
    const rel = this.rels.get(name), props = e.props || {};
    const sets = ['r.`_sg_run`=$run', 'r.props=$json'], params = { f: `${e.from.label}:${e.from.key}`, t: `${e.to.label}:${e.to.key}`, run, json: JSON.stringify(props) };
    for (const [p, t] of rel.cols) if (props[p] != null) { sets.push(`r.${q(p)}=$e_${p}`); params[`e_${p}`] = norm(props[p], t); }
    await this.#run(`MATCH (a:${q(e.from.label)} {_sg_id: $f}), (b:${q(e.to.label)} {_sg_id: $t}) CREATE (a)-[r:${q(name)}]->(b) SET ${sets.join(', ')}`, params);
  }
  deleteEdge(e) { return this.#lock(() => this.#deleteEdge(e)); }
  async #deleteEdge(e) { const name = await this.#ensureRel(e.type, e.from?.label, e.to?.label); await this.#flushNewTables(); await this.#flushNewRels(); await this.#run(`MATCH (a:${q(e.from.label)} {_sg_id: $f})-[r:${q(name)}]->(b:${q(e.to.label)} {_sg_id: $t}) DELETE r`, { f: `${e.from.label}:${e.from.key}`, t: `${e.to.label}:${e.to.key}` }); }
  clearAll() { return this.#lock(() => this.#clearAll()); }
  async #clearAll() { await this.#flushNewTables(); await this.#flushNewRels(); for (const [n] of this.rels) await this.#run(`MATCH ()-[r:${q(n)}]->() DELETE r`); for (const [l] of this.tables) if (l !== '_sg_meta') await this.#run(`MATCH (n:${q(l)}) DETACH DELETE n`); }
  sweep(run) { return this.#lock(() => this.#sweep(run)); }
  async #sweep(run) { await this.#open(); await this.#flushNewTables(); await this.#flushNewRels(); await this.#tx(async () => { for (const [n] of this.rels) await this.#run(`MATCH ()-[r:${q(n)}]->() WHERE r._sg_run < $run DELETE r`, { run }); for (const [l] of this.tables) if (l !== '_sg_meta') await this.#run(`MATCH (n:${q(l)}) WHERE n._sg_run < $run DETACH DELETE n`, { run }); }); }
  async syncFrom(graph) { // called on a timer; full snapshot after a wipe (epoch change), else replay the change log
    if (this.busy) return { seq: this.seq, epoch: this.epoch, error: this.lastError, busy: true }; // timer ticks can overlap a long snapshot
    this.busy = true;
    try { return await this.#lock(() => this.#syncFrom(graph)); } finally { this.busy = false; }
  }
  async #syncFrom(graph) {
    const max = graph.maxSeq(), min = graph.minSeq();
    // min == null means the change log is empty (sync-out prunes it when no sink consumes it). That is
    // only a gap when our seq is behind the last seq ever issued; `seq > 0` alone would re-snapshot forever.
    const gap = this.epoch !== graph.epoch || (min != null ? this.seq < min - 1 : this.seq < max - 1);
    try {
      await this.#open();
      if (gap) {
        await this.#clearAll();
        const nodes = graph.nodes(), byId = new Map(nodes.map(n => [n.id, n]));
        for (let i = 0; i < nodes.length; i += this.batchSize) await this.#tx(async () => { for (const n of nodes.slice(i, i + this.batchSize)) await this.#upsertNode(n); }); // one commit per batch: ~100x faster than autocommit per row
        const edges = graph.edges();
        for (let i = 0; i < edges.length; i += this.batchSize) await this.#tx(async () => { for (const e of edges.slice(i, i + this.batchSize)) { const a = byId.get(e.from), b = byId.get(e.to); if (a && b) await this.#upsertEdge({ type: e.type, from: { label: a.label, key: a.key }, to: { label: b.label, key: b.key }, props: e.props }); } });
        this.seq = max; this.epoch = graph.epoch;
      } else if (max > this.seq) {
        const changes = graph.changesAfter(this.seq, this.batchSize);
        if (changes.length) await this.#tx(async () => { for (const c of changes) { if (c.kind === 'node') c.op === 'upsert' ? await this.#upsertNode({ label: c.data.label, key: c.data.key, props: c.data.props }) : await this.#deleteNode({ label: c.data.label, key: c.data.key }); else if (c.data.from && c.data.to) c.op === 'upsert' ? await this.#upsertEdge(c.data) : await this.#deleteEdge(c.data); } });
        this.seq = changes.length ? changes.at(-1).seq : max;
      }
      this.lastError = null; this.lastSyncAt = Date.now();
    } catch (e) { this.lastError = e.message; }
    return { seq: this.seq, epoch: this.epoch, error: this.lastError };
  }
  query(cypher, limit = 100) { return this.#lock(() => this.#query(cypher, limit)); }
  async #query(cypher, limit = 100) {
    await this.#open();
    assertReadOnly(cypher);
    let sql = extractCypher(cypher);
    if (!/\bLIMIT\b/i.test(sql.replace(/'[^']*'/g, ''))) sql += ` LIMIT ${Number(limit) || 100}`;
    const rows = await this.#all(sql);
    return rows.slice(0, Number(limit) || 100);
  }
  schemaInfo() {
    return {
      nodeTables: [...this.tables.keys()].filter(t => t !== '_sg_meta').map(t => ({ label: t, props: [...this.tables.get(t).keys()].filter(p => !p.startsWith('_sg')) })),
      relTables: [...this.rels.entries()].map(([name, r]) => ({ name, type: r.type, from: r.from, to: r.to })),
    };
  }
}
