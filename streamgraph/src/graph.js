// Embedded property graph on SQLite (node:sqlite, built into Node 22+).
import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import { stampMarkings } from './markings.js';
import { TEMPORAL_WRONG, contentKey } from './temporal.js';

export const nodeId = (label, key) => `${label}:${key}`;
export const edgeId = (type, from, to) => `${from}-[${type}]->${to}`;

/** File-backed stores use WAL so a burst of writes is not one fsync per commit. Memory databases stay in memory. */
export function tuneSqlite(db, file) {
  if (!file || file === ':memory:') return;
  db.exec('PRAGMA journal_mode=WAL');
  db.exec('PRAGMA synchronous=NORMAL');
}

export function closeSqlite(db, file) {
  if (!db) return;
  try {
    if (file && file !== ':memory:') db.exec('PRAGMA wal_checkpoint(TRUNCATE)');
  } catch { /* the handle is closing either way */ }
  try { db.close(); } catch { /* already closed */ }
}

export class GraphStore {
  constructor(file = ':memory:') {
    this.file = file;
    this.db = new DatabaseSync(file);
    tuneSqlite(this.db, file);
    this.db.exec(`CREATE TABLE IF NOT EXISTS nodes(id TEXT PRIMARY KEY, label TEXT, key TEXT, props TEXT);
      CREATE TABLE IF NOT EXISTS edges(id TEXT PRIMARY KEY, type TEXT, src TEXT, dst TEXT, props TEXT);
      CREATE INDEX IF NOT EXISTS e_src ON edges(src); CREATE INDEX IF NOT EXISTS e_dst ON edges(dst);
      CREATE INDEX IF NOT EXISTS n_label ON nodes(label);
      CREATE TABLE IF NOT EXISTS changes(seq INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT, op TEXT, id TEXT, data TEXT);
      CREATE TABLE IF NOT EXISTS meta(k TEXT PRIMARY KEY, v TEXT);
      CREATE TABLE IF NOT EXISTS pipeline_runs(
        run_id TEXT PRIMARY KEY, flow_id TEXT, flow_hash TEXT, started_at TEXT, ended_at TEXT, status TEXT,
        inputs TEXT, outputs TEXT, counts TEXT, shacl_mode TEXT, shacl_violations INTEGER, shacl_rejected INTEGER, error TEXT,
        quality TEXT, watermarks TEXT, resumed_from TEXT, restore_of TEXT);
      CREATE INDEX IF NOT EXISTS pipeline_runs_flow ON pipeline_runs(flow_id, flow_hash);
      CREATE TABLE IF NOT EXISTS run_checkpoints(
        flow_id TEXT PRIMARY KEY, run_id TEXT NOT NULL, origin_run_id TEXT NOT NULL, flow_hash TEXT NOT NULL,
        batches INTEGER NOT NULL, cursors TEXT NOT NULL, rollup TEXT NOT NULL, updated_at TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS source_watermarks(
        flow_id TEXT NOT NULL, step_id TEXT NOT NULL, cursor TEXT NOT NULL, run_id TEXT, updated_at TEXT,
        PRIMARY KEY (flow_id, step_id));
      CREATE TABLE IF NOT EXISTS temporal_current(id TEXT PRIMARY KEY, kind TEXT NOT NULL, tx_from TEXT NOT NULL, run_id TEXT);
      CREATE TABLE IF NOT EXISTS temporal_versions(
        seq INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, id TEXT NOT NULL, label TEXT, key TEXT,
        type TEXT, src TEXT, dst TEXT, props TEXT NOT NULL, valid_from TEXT, valid_to TEXT,
        tx_from TEXT NOT NULL, tx_to TEXT NOT NULL, run_id TEXT);
      CREATE INDEX IF NOT EXISTS temporal_versions_id ON temporal_versions(id, tx_from);
      CREATE INDEX IF NOT EXISTS temporal_versions_src ON temporal_versions(src);
      CREATE INDEX IF NOT EXISTS temporal_versions_dst ON temporal_versions(dst);
      CREATE TABLE IF NOT EXISTS dataset_versions(
        seq INTEGER PRIMARY KEY AUTOINCREMENT, version_id TEXT NOT NULL UNIQUE, flow_id TEXT, dataset TEXT,
        flow_hash TEXT NOT NULL, tbox_id TEXT, tbox_version TEXT, inputs TEXT NOT NULL, cursors TEXT NOT NULL,
        parent_id TEXT, run_ids TEXT NOT NULL, counts TEXT NOT NULL, quality TEXT, shacl_mode TEXT,
        shacl_violations INTEGER, shacl_rejected INTEGER, outputs TEXT, scope TEXT NOT NULL DEFAULT 'flow',
        created_at TEXT NOT NULL, pinned INTEGER NOT NULL DEFAULT 0);
      CREATE INDEX IF NOT EXISTS dataset_versions_flow ON dataset_versions(flow_id, dataset);
      CREATE TABLE IF NOT EXISTS dataset_version_members(
        version_id TEXT NOT NULL, kind TEXT NOT NULL, entity_id TEXT NOT NULL, tx_from TEXT NOT NULL,
        PRIMARY KEY (version_id, entity_id));
      CREATE INDEX IF NOT EXISTS dataset_version_members_ref ON dataset_version_members(entity_id, tx_from);
      CREATE TABLE IF NOT EXISTS dataset_version_tags(
        flow_id TEXT NOT NULL, tag TEXT NOT NULL, version_id TEXT NOT NULL, created_at TEXT NOT NULL,
        PRIMARY KEY (flow_id, tag));
      CREATE INDEX IF NOT EXISTS dataset_version_tags_version ON dataset_version_tags(version_id);
      CREATE TABLE IF NOT EXISTS action_audit(
        seq INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT NOT NULL, action TEXT NOT NULL, actor TEXT NOT NULL,
        parameters TEXT NOT NULL, before TEXT, after TEXT, run_id TEXT, result TEXT NOT NULL,
        allow INTEGER NOT NULL, detail TEXT);
      CREATE INDEX IF NOT EXISTS action_audit_actor ON action_audit(actor, action);
      CREATE TABLE IF NOT EXISTS link_proposals(
        id TEXT PRIMARY KEY, status TEXT NOT NULL, link_type TEXT NOT NULL,
        left_id TEXT NOT NULL, right_id TEXT NOT NULL, left_type TEXT, right_type TEXT,
        probability REAL, compared TEXT NOT NULL, sources TEXT NOT NULL, run_id TEXT,
        input_hash TEXT NOT NULL, rejected_hashes TEXT NOT NULL, reviewer TEXT, reviewed_at TEXT,
        edge_id TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL);
      CREATE INDEX IF NOT EXISTS link_proposals_status ON link_proposals(status);
      CREATE TABLE IF NOT EXISTS drafts(
        id TEXT PRIMARY KEY, name TEXT NOT NULL, dataset TEXT NOT NULL, status TEXT NOT NULL,
        created_by TEXT NOT NULL, created_at TEXT NOT NULL, base_seq INTEGER NOT NULL, base_epoch TEXT NOT NULL,
        submitted_at TEXT, submitted_by TEXT, reviewed_by TEXT, reviewed_at TEXT, comment TEXT, updated_at TEXT NOT NULL);
      CREATE INDEX IF NOT EXISTS drafts_status ON drafts(status, dataset);
      CREATE TABLE IF NOT EXISTS draft_ops(
        seq INTEGER PRIMARY KEY AUTOINCREMENT, draft_id TEXT NOT NULL, kind TEXT NOT NULL, op TEXT NOT NULL,
        entity_id TEXT NOT NULL, property TEXT, payload TEXT NOT NULL, base TEXT, created_at TEXT NOT NULL, created_by TEXT NOT NULL);
      CREATE INDEX IF NOT EXISTS draft_ops_draft ON draft_ops(draft_id, seq);
      CREATE TABLE IF NOT EXISTS draft_events(
        seq INTEGER PRIMARY KEY AUTOINCREMENT, draft_id TEXT NOT NULL, at TEXT NOT NULL, actor TEXT NOT NULL,
        action TEXT NOT NULL, detail TEXT);
      CREATE INDEX IF NOT EXISTS draft_events_draft ON draft_events(draft_id, seq);
      CREATE TABLE IF NOT EXISTS draft_conflicts(
        id TEXT PRIMARY KEY, draft_id TEXT NOT NULL, entity_id TEXT NOT NULL, property TEXT,
        kind TEXT NOT NULL, live TEXT, draft TEXT, base TEXT, detected_at TEXT NOT NULL, resolved INTEGER NOT NULL DEFAULT 0,
        resolution TEXT);
      CREATE INDEX IF NOT EXISTS draft_conflicts_draft ON draft_conflicts(draft_id);`);
    this.#ensureRunColumns();
    this.version = 0;
    // Change log for sync-out. The epoch changes whenever the graph is wiped, so sinks know to resync.
    this.epoch = this.db.prepare("SELECT v FROM meta WHERE k='epoch'").get()?.v || this.#newEpoch();
  }
  #newEpoch() { const e = randomUUID(); this.db.prepare("INSERT INTO meta(k,v) VALUES('epoch',?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").run(e); return e; }
  // Databases created before quality gates and cursors are missing the extra run columns. New files get them from CREATE TABLE.
  #ensureRunColumns() {
    const cols = new Set(this.db.prepare('PRAGMA table_info(pipeline_runs)').all().map(c => c.name));
    if (!cols.has('quality')) this.db.exec('ALTER TABLE pipeline_runs ADD COLUMN quality TEXT');
    if (!cols.has('watermarks')) this.db.exec('ALTER TABLE pipeline_runs ADD COLUMN watermarks TEXT');
    if (!cols.has('resumed_from')) this.db.exec('ALTER TABLE pipeline_runs ADD COLUMN resumed_from TEXT');
    if (!cols.has('restore_of')) this.db.exec('ALTER TABLE pipeline_runs ADD COLUMN restore_of TEXT');
  }
  #log(kind, op, id, data, extra) { this.db.prepare('INSERT INTO changes(kind,op,id,data) VALUES(?,?,?,?)').run(kind, op, id, JSON.stringify(extra ? { ...data, ...extra } : data)); }
  transact(fn) { return this.transaction(fn); }
  #ends(src, dst) { const a = this.db.prepare('SELECT label,key FROM nodes WHERE id=?'); const f = a.get(src), t = a.get(dst); return { from: f && { label: f.label, key: f.key }, to: t && { label: t.label, key: t.key } }; }
  maxSeq() { return Math.max(this.db.prepare('SELECT coalesce(max(seq),0) m FROM changes').get().m, this.db.prepare("SELECT seq FROM sqlite_sequence WHERE name='changes'").get()?.seq || 0); }
  minSeq() { return this.db.prepare('SELECT min(seq) m FROM changes').get().m; } // null when the log is empty
  changesAfter(seq, limit = 500) { return this.db.prepare('SELECT * FROM changes WHERE seq > ? ORDER BY seq LIMIT ?').all(seq, limit).map(r => ({ ...r, data: JSON.parse(r.data) })); }
  pruneChanges(upTo) { this.db.prepare('DELETE FROM changes WHERE seq <= ?').run(upTo); }
  // Optional write-time check (src/shacl/gate.js). Throw to reject the write; return to allow it.
  validator = null;
  #check(id, label, key, props) {
    if (typeof this.validator !== 'function') return;
    this.validator({ id, label, key: String(key), props });
  }
  #checkEdge(id, type, src, dst, props) {
    if (typeof this.validator !== 'function') return;
    const labelOf = nid => this.db.prepare('SELECT label FROM nodes WHERE id=?').get(nid)?.label;
    this.validator({ kind: 'edge', id, type, from: src, to: dst, fromLabel: labelOf(src), toLabel: labelOf(dst), props });
  }
  // `onCreate` is this store's create-only path. Props are one JSON blob, so there is no SQL `ON CREATE SET`
  // column: keys in `onCreate` are copied in only when the row is inserted. An existing row keeps them unless `props`
  // sets the same key (an explicit value wins on create and on update).
  // A re-load that only moves transaction stamps (ingested_at, last_ingested_at, source_run, source_runs) updates the
  // row and does not append history or a change-log row. A change to any other property, including valid time, keeps
  // the previous version in temporal_versions before the row is overwritten.
  upsertNode(id, label, key, props = {}, opts = {}) {
    return this.#commitNode(id, label, key, props, opts);
  }
  upsertEdge(type, src, dst, props = {}, opts = {}) {
    return this.#commitEdge(type, src, dst, props, opts);
  }
  /** Wiki import (src/wiki/sync.js): like upsertNode/upsertEdge but REPLACES props instead of merging, so a field removed
   *  from a Markdown note disappears from the graph on re-import. A real change is still kept in temporal_versions. */
  replaceNode(id, label, key, props = {}, opts = {}) {
    return this.#commitNode(id, label, key, props, { ...opts, replace: true });
  }
  replaceEdge(type, src, dst, props = {}, opts = {}) {
    return this.#commitEdge(type, src, dst, props, { ...opts, replace: true });
  }
  #txAt(opts) { return opts.txAt || new Date().toISOString(); }
  #runOf(opts, props) {
    if (opts.runId != null) return opts.runId;
    return typeof props?.source_run === 'string' ? props.source_run : null;
  }
  #clock(id) {
    const r = this.db.prepare('SELECT id, kind, tx_from, run_id FROM temporal_current WHERE id=?').get(id);
    return r && { id: r.id, kind: r.kind, tx_from: r.tx_from, run_id: r.run_id };
  }
  #setClock(id, kind, tx, runId) {
    this.db.prepare('INSERT INTO temporal_current(id,kind,tx_from,run_id) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET kind=excluded.kind, tx_from=excluded.tx_from, run_id=excluded.run_id')
      .run(id, kind, tx, runId);
  }
  #dropClock(id) { this.db.prepare('DELETE FROM temporal_current WHERE id=?').run(id); }
  #archive(kind, row, txTo) {
    if (TEMPORAL_WRONG()) return;
    const clock = this.#clock(row.id);
    const txFrom = clock?.tx_from || row.props?.ingested_at || row.props?.last_ingested_at || '1970-01-01T00:00:00.000Z';
    const runId = clock?.run_id ?? (typeof row.props?.source_run === 'string' ? row.props.source_run : null);
    this.db.prepare(`INSERT INTO temporal_versions(kind,id,label,key,type,src,dst,props,valid_from,valid_to,tx_from,tx_to,run_id)
      VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(
      kind, row.id, row.label ?? null, row.key ?? null, row.type ?? null, row.from ?? null, row.to ?? null,
      JSON.stringify(row.props || {}), row.props?.valid_from ?? null, row.props?.valid_to ?? null, txFrom, txTo, runId,
    );
  }
  #commitNode(id, label, key, props, opts = {}) {
    const row = this.db.prepare('SELECT props FROM nodes WHERE id=?').get(id);
    const prev = row ? JSON.parse(row.props) : null;
    const merged = opts.replace ? { ...props } : { ...(prev ? {} : (opts.onCreate || {})), ...(prev || {}), ...props };
    const stamped = this.markings ? stampMarkings(label, merged, this.markings) : merged;
    this.#check(id, label, key, stamped);
    const tx = this.#txAt(opts);
    if (prev && JSON.stringify(prev) === JSON.stringify(stamped)) return id;
    const contentChanged = !prev || contentKey(prev) !== contentKey(stamped);
    if (contentChanged && prev) this.#archive('node', { id, label, key, props: prev }, tx);
    this.db.prepare('INSERT INTO nodes(id,label,key,props) VALUES(?,?,?,?) ON CONFLICT(id) DO UPDATE SET label=excluded.label, key=excluded.key, props=excluded.props')
      .run(id, label, String(key), JSON.stringify(stamped));
    if (contentChanged) {
      this.#setClock(id, 'node', tx, this.#runOf(opts, stamped));
      this.#log('node', 'upsert', id, { label, key: String(key), props: stamped }, opts.changeMeta);
    }
    this.version++;
    return id;
  }
  #commitEdge(type, src, dst, props, opts = {}) {
    const id = edgeId(type, src, dst);
    const row = this.db.prepare('SELECT props FROM edges WHERE id=?').get(id);
    const prev = row ? JSON.parse(row.props) : null;
    const merged = opts.replace ? { ...props } : { ...(prev ? {} : (opts.onCreate || {})), ...(prev || {}), ...props };
    this.#checkEdge(id, type, src, dst, merged);
    const tx = this.#txAt(opts);
    if (prev && JSON.stringify(prev) === JSON.stringify(merged)) return id;
    const contentChanged = !prev || contentKey(prev) !== contentKey(merged);
    if (contentChanged && prev) this.#archive('edge', { id, type, from: src, to: dst, props: prev }, tx);
    this.db.prepare('INSERT INTO edges(id,type,src,dst,props) VALUES(?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET props=excluded.props')
      .run(id, type, src, dst, JSON.stringify(merged));
    if (contentChanged) {
      this.#setClock(id, 'edge', tx, this.#runOf(opts, merged));
      this.#log('edge', 'upsert', id, { type, ...this.#ends(src, dst), props: merged }, opts.changeMeta);
    }
    this.version++;
    return id;
  }
  deleteNode(id, opts = {}) {
    const tx = new Date().toISOString();
    for (const e of this.db.prepare('SELECT * FROM edges WHERE src=? OR dst=?').all(id, id).map(r => this.#e(r))) {
      this.#archive('edge', e, tx);
      this.#dropClock(e.id);
      this.#log('edge', 'delete', e.id, { type: e.type, ...this.#ends(e.from, e.to) }, opts.changeMeta);
    }
    const n = this.getNode(id);
    if (n) {
      this.#archive('node', n, tx);
      this.#dropClock(n.id);
      this.#log('node', 'delete', id, { label: n.label, key: n.key }, opts.changeMeta);
    }
    this.db.prepare('DELETE FROM edges WHERE src=? OR dst=?').run(id, id);
    const r = this.db.prepare('DELETE FROM nodes WHERE id=?').run(id);
    this.version++; return r.changes > 0;
  }
  deleteEdge(id, opts = {}) {
    const e = this.getEdge(id);
    if (e) {
      this.#archive('edge', e, new Date().toISOString());
      this.#dropClock(id);
      this.#log('edge', 'delete', id, { type: e.type, ...this.#ends(e.from, e.to) }, opts.changeMeta);
    }
    const r = this.db.prepare('DELETE FROM edges WHERE id=?').run(id); this.version++; return r.changes > 0;
  }
  hasNode(id) { return !!this.db.prepare('SELECT 1 FROM nodes WHERE id=?').get(id); }
  getNode(id) { const r = this.db.prepare('SELECT * FROM nodes WHERE id=?').get(id); return r && this.#n(r); }
  #n(r) { return { id: r.id, label: r.label, key: r.key, props: JSON.parse(r.props) }; }
  #e(r) { return { id: r.id, type: r.type, from: r.src, to: r.dst, props: JSON.parse(r.props) }; }
  nodes(label) { return (label ? this.db.prepare('SELECT * FROM nodes WHERE label=?').all(label) : this.db.prepare('SELECT * FROM nodes').all()).map(r => this.#n(r)); }
  edges() { return this.db.prepare('SELECT * FROM edges').all().map(r => this.#e(r)); }
  counts() { return { nodes: this.db.prepare('SELECT count(*) c FROM nodes').get().c, edges: this.db.prepare('SELECT count(*) c FROM edges').get().c }; }
  // Wipes the working graph, its change log, its bitemporal versions, the dataset-version index (those rows
  // point at temporal clocks this wipe removes), and the incremental checkpoint and watermarks. Pipeline run
  // records and the action audit stay: a new run must not erase the history of the runs or the attempts.
  clear() {
    this.db.exec(`DELETE FROM nodes; DELETE FROM edges; DELETE FROM changes; DELETE FROM temporal_versions; DELETE FROM temporal_current;
      DELETE FROM run_checkpoints; DELETE FROM source_watermarks; DELETE FROM dataset_version_members; DELETE FROM dataset_version_tags; DELETE FROM dataset_versions;
      DELETE FROM link_proposals;
      DELETE FROM draft_conflicts; DELETE FROM draft_events; DELETE FROM draft_ops; DELETE FROM drafts;`);
    this.epoch = this.#newEpoch(); this.validation?.reset?.(); this.version++;
  }
  currentClock(id) { return this.#clock(id); }
  versions(id) {
    return this.db.prepare('SELECT * FROM temporal_versions WHERE id=? ORDER BY tx_from, seq').all(id).map(r => this.#version(r));
  }
  versionByTx(id, txFrom) {
    const r = this.db.prepare('SELECT * FROM temporal_versions WHERE id=? AND tx_from=? ORDER BY seq LIMIT 1').get(id, txFrom);
    return r && { ...this.#version(r), seq: r.seq };
  }
  temporalSeqs() {
    return this.db.prepare('SELECT seq FROM temporal_versions ORDER BY seq').all().map(r => r.seq);
  }
  edgesTouching(id) {
    return this.db.prepare('SELECT * FROM edges WHERE src=? OR dst=?').all(id, id).map(r => this.#e(r));
  }
  edgeIdsTouching(nodeId) {
    const cur = this.db.prepare('SELECT id FROM edges WHERE src=? OR dst=?').all(nodeId, nodeId).map(r => r.id);
    const old = this.db.prepare("SELECT DISTINCT id FROM temporal_versions WHERE kind='edge' AND (src=? OR dst=?)").all(nodeId, nodeId).map(r => r.id);
    return [...new Set([...cur, ...old])];
  }
  #version(r) {
    return {
      kind: r.kind, id: r.id, label: r.label, key: r.key, type: r.type, from: r.src, to: r.dst,
      props: JSON.parse(r.props), valid_from: r.valid_from, valid_to: r.valid_to,
      tx_from: r.tx_from, tx_to: r.tx_to, run_id: r.run_id, current: false,
    };
  }
  close() { closeSqlite(this.db, this.file); }
  /** Run fn inside one SQLite transaction. Nested callers must not begin a second transaction. */
  transaction(fn) { return this.#tx(fn); }

  saveRun(run) {
    const shacl = run.shacl || {};
    this.db.prepare(`INSERT INTO pipeline_runs(run_id,flow_id,flow_hash,started_at,ended_at,status,inputs,outputs,counts,shacl_mode,shacl_violations,shacl_rejected,error,quality,watermarks,resumed_from,restore_of)
      VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(run_id) DO UPDATE SET flow_id=excluded.flow_id, flow_hash=excluded.flow_hash, started_at=excluded.started_at,
        ended_at=excluded.ended_at, status=excluded.status, inputs=excluded.inputs, outputs=excluded.outputs, counts=excluded.counts,
        shacl_mode=excluded.shacl_mode, shacl_violations=excluded.shacl_violations, shacl_rejected=excluded.shacl_rejected, error=excluded.error,
        quality=excluded.quality, watermarks=excluded.watermarks, resumed_from=excluded.resumed_from, restore_of=excluded.restore_of`)
      .run(run.runId, run.flowId ?? null, run.flowHash, run.startedAt, run.endedAt ?? null, run.status,
        JSON.stringify(run.inputs || []), JSON.stringify(run.outputs || []), JSON.stringify(run.counts || {}),
        shacl.mode || 'off', shacl.violations || 0, shacl.rejected || 0, run.error ?? null,
        run.quality ? JSON.stringify(run.quality) : null,
        run.watermarks ? JSON.stringify(run.watermarks) : null,
        run.resumedFrom ?? null, run.restoreOf ?? null);
  }
  deleteRun(runId) { this.db.prepare('DELETE FROM pipeline_runs WHERE run_id=?').run(runId); }
  getRun(runId) { const r = this.db.prepare('SELECT * FROM pipeline_runs WHERE run_id=?').get(runId); return r && this.#run(r); }
  listRuns({ flowId = null, flowHash = null, status = null } = {}) {
    const where = [], args = [];
    if (flowId) { where.push('flow_id=?'); args.push(flowId); }
    if (flowHash) { where.push('flow_hash=?'); args.push(flowHash); }
    if (status) { where.push('status=?'); args.push(status); }
    const sql = `SELECT * FROM pipeline_runs ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY started_at, run_id`;
    return this.db.prepare(sql).all(...args).map(r => this.#run(r));
  }
  #run(r) {
    return {
      runId: r.run_id, flowId: r.flow_id, flowHash: r.flow_hash, startedAt: r.started_at, endedAt: r.ended_at, status: r.status,
      inputs: JSON.parse(r.inputs || '[]'), outputs: JSON.parse(r.outputs || '[]'), counts: JSON.parse(r.counts || '{}'),
      shacl: { mode: r.shacl_mode || 'off', violations: r.shacl_violations || 0, rejected: r.shacl_rejected || 0 },
      error: r.error,
      quality: r.quality ? JSON.parse(r.quality) : null,
      watermarks: r.watermarks ? JSON.parse(r.watermarks) : null,
      resumedFrom: r.resumed_from || null,
      restoreOf: r.restore_of || null,
    };
  }

  saveCheckpoint(cp) {
    this.db.prepare(`INSERT INTO run_checkpoints(flow_id, run_id, origin_run_id, flow_hash, batches, cursors, rollup, updated_at)
      VALUES(?,?,?,?,?,?,?,?)
      ON CONFLICT(flow_id) DO UPDATE SET run_id=excluded.run_id, origin_run_id=excluded.origin_run_id, flow_hash=excluded.flow_hash,
        batches=excluded.batches, cursors=excluded.cursors, rollup=excluded.rollup, updated_at=excluded.updated_at`)
      .run(cp.flowId, cp.runId, cp.originRunId, cp.flowHash, cp.batches, JSON.stringify(cp.cursors || {}), JSON.stringify(cp.rollup || {}), cp.updatedAt);
  }
  getCheckpoint(flowId) {
    const r = this.db.prepare('SELECT * FROM run_checkpoints WHERE flow_id=?').get(flowId);
    if (!r) return null;
    return {
      flowId: r.flow_id, runId: r.run_id, originRunId: r.origin_run_id, flowHash: r.flow_hash, batches: r.batches,
      cursors: JSON.parse(r.cursors || '{}'), rollup: JSON.parse(r.rollup || '{}'), updatedAt: r.updated_at,
    };
  }
  deleteCheckpoint(flowId) { this.db.prepare('DELETE FROM run_checkpoints WHERE flow_id=?').run(flowId); }
  saveWatermarks(flowId, marks, runId) {
    const stmt = this.db.prepare(`INSERT INTO source_watermarks(flow_id, step_id, cursor, run_id, updated_at)
      VALUES(?,?,?,?,?) ON CONFLICT(flow_id, step_id) DO UPDATE SET cursor=excluded.cursor, run_id=excluded.run_id, updated_at=excluded.updated_at`);
    const at = new Date().toISOString();
    for (const [stepId, cursor] of Object.entries(marks || {})) {
      if (!cursor || cursor.value == null) continue;
      stmt.run(flowId, stepId, JSON.stringify(cursor), runId ?? null, at);
    }
  }
  watermarks(flowId) {
    const rows = this.db.prepare('SELECT step_id, cursor FROM source_watermarks WHERE flow_id=?').all(flowId);
    return Object.fromEntries(rows.map(r => [r.step_id, JSON.parse(r.cursor)]));
  }
  deleteWatermarks(flowId) { this.db.prepare('DELETE FROM source_watermarks WHERE flow_id=?').run(flowId); }

  #tx(fn) {
    this.db.exec('BEGIN');
    try {
      const out = fn();
      this.db.exec('COMMIT');
      return out;
    } catch (e) {
      this.db.exec('ROLLBACK');
      throw e;
    }
  }
  insertDatasetVersion(version, members) {
    this.#tx(() => {
      this.db.prepare(`INSERT INTO dataset_versions(version_id,flow_id,dataset,flow_hash,tbox_id,tbox_version,inputs,cursors,parent_id,run_ids,counts,quality,shacl_mode,shacl_violations,shacl_rejected,outputs,scope,created_at,pinned)
        VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).run(
        version.versionId, version.flowId ?? null, version.dataset ?? null, version.flowHash,
        version.tbox?.id ?? null, version.tbox?.version ?? null,
        JSON.stringify(version.inputs || []), JSON.stringify(version.cursors || {}),
        version.parentId ?? null, JSON.stringify(version.runIds || []), JSON.stringify(version.counts || {}),
        version.quality ? JSON.stringify(version.quality) : null,
        version.shacl?.mode || 'off', version.shacl?.violations || 0, version.shacl?.rejected || 0,
        JSON.stringify(version.outputs || []), version.scope === 'graph' ? 'graph' : 'flow', version.createdAt, version.pinned ? 1 : 0,
      );
      const stmt = this.db.prepare('INSERT INTO dataset_version_members(version_id,kind,entity_id,tx_from) VALUES(?,?,?,?)');
      for (const m of members) stmt.run(version.versionId, m.kind, m.entityId, m.txFrom);
    });
  }
  appendVersionRuns(versionId, runIds) {
    const row = this.getDatasetVersion(versionId);
    if (!row) return null;
    const ids = [...row.runIds];
    for (const id of runIds || []) if (id && !ids.includes(id)) ids.push(id);
    this.db.prepare('UPDATE dataset_versions SET run_ids=? WHERE version_id=?').run(JSON.stringify(ids), versionId);
    return ids;
  }
  setDatasetVersionPinned(versionId, pinned) {
    return this.db.prepare('UPDATE dataset_versions SET pinned=? WHERE version_id=?').run(pinned ? 1 : 0, versionId).changes > 0;
  }
  saveDatasetVersionTag({ flowId, tag, versionId }) {
    this.db.prepare(`INSERT INTO dataset_version_tags(flow_id,tag,version_id,created_at) VALUES(?,?,?,?)
      ON CONFLICT(flow_id, tag) DO UPDATE SET version_id=excluded.version_id, created_at=excluded.created_at`)
      .run(flowId, tag, versionId, new Date().toISOString());
  }
  getDatasetVersion(versionId) {
    const r = this.db.prepare('SELECT * FROM dataset_versions WHERE version_id=?').get(versionId);
    return r ? this.#datasetVersion(r) : null;
  }
  latestDatasetVersion(flowId) {
    if (!flowId) return null;
    const r = this.db.prepare('SELECT * FROM dataset_versions WHERE flow_id=? ORDER BY seq DESC LIMIT 1').get(flowId);
    return r ? this.#datasetVersion(r) : null;
  }
  listDatasetVersions({ flowId = null, dataset = null } = {}) {
    const where = [], args = [];
    if (flowId) { where.push('flow_id=?'); args.push(flowId); }
    if (dataset) { where.push('dataset=?'); args.push(dataset); }
    const sql = `SELECT * FROM dataset_versions ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY seq, version_id`;
    return this.db.prepare(sql).all(...args).map(r => this.#datasetVersion(r));
  }
  datasetMembers(versionId) {
    return this.db.prepare('SELECT kind, entity_id, tx_from FROM dataset_version_members WHERE version_id=? ORDER BY kind, entity_id').all(versionId)
      .map(r => ({ kind: r.kind, entityId: r.entity_id, txFrom: r.tx_from }));
  }
  datasetTagsFor(versionId) {
    return this.db.prepare('SELECT tag FROM dataset_version_tags WHERE version_id=? ORDER BY tag').all(versionId).map(r => r.tag);
  }
  findDatasetVersionTags(tag, flowId = null) {
    const rows = flowId
      ? this.db.prepare('SELECT flow_id, tag, version_id FROM dataset_version_tags WHERE tag=? AND flow_id=?').all(tag, flowId)
      : this.db.prepare('SELECT flow_id, tag, version_id FROM dataset_version_tags WHERE tag=?').all(tag);
    return rows.map(r => ({ flowId: r.flow_id, tag: r.tag, versionId: r.version_id }));
  }
  deleteDatasetVersions(ids) {
    if (!ids?.length) return;
    const members = this.db.prepare('DELETE FROM dataset_version_members WHERE version_id=?');
    const tags = this.db.prepare('DELETE FROM dataset_version_tags WHERE version_id=?');
    const versions = this.db.prepare('DELETE FROM dataset_versions WHERE version_id=?');
    this.#tx(() => { for (const id of ids) { members.run(id); tags.run(id); versions.run(id); } });
  }
  #datasetVersion(r) {
    return {
      versionId: r.version_id, seq: r.seq, flowId: r.flow_id, dataset: r.dataset, flowHash: r.flow_hash,
      tbox: { id: r.tbox_id || null, version: r.tbox_version || null },
      inputs: JSON.parse(r.inputs || '[]'), cursors: JSON.parse(r.cursors || '{}'),
      parentId: r.parent_id || null, runIds: JSON.parse(r.run_ids || '[]'), counts: JSON.parse(r.counts || '{}'),
      quality: r.quality ? JSON.parse(r.quality) : null,
      shacl: { mode: r.shacl_mode || 'off', violations: r.shacl_violations || 0, rejected: r.shacl_rejected || 0 },
      outputs: JSON.parse(r.outputs || '[]'), scope: r.scope === 'graph' ? 'graph' : 'flow',
      createdAt: r.created_at, pinned: !!r.pinned,
      tags: this.datasetTagsFor(r.version_id),
    };
  }

  // Append-only. There is no update and no delete: a later attempt is a new row.
  appendActionAudit(row) {
    const info = this.db.prepare(`INSERT INTO action_audit(at,action,actor,parameters,before,after,run_id,result,allow,detail)
      VALUES(?,?,?,?,?,?,?,?,?,?)`).run(
      row.at, row.action, row.actor, JSON.stringify(row.parameters ?? {}),
      row.before == null ? null : JSON.stringify(row.before),
      row.after == null ? null : JSON.stringify(row.after),
      row.runId ?? null, row.result, row.allow ? 1 : 0,
      row.detail == null ? null : JSON.stringify(row.detail),
    );
    return this.getActionAudit(Number(info.lastInsertRowid));
  }
  getActionAudit(seq) {
    const r = this.db.prepare('SELECT * FROM action_audit WHERE seq=?').get(seq);
    return r && this.#audit(r);
  }
  listActionAudit({ actor = null, action = null, result = null, limit = 200 } = {}) {
    const where = [], args = [];
    if (actor) { where.push('actor=?'); args.push(actor); }
    if (action) { where.push('action=?'); args.push(action); }
    if (result) { where.push('result=?'); args.push(result); }
    const sql = `SELECT * FROM action_audit ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY seq LIMIT ?`;
    args.push(limit);
    return this.db.prepare(sql).all(...args).map(r => this.#audit(r));
  }
  #audit(r) {
    return {
      seq: r.seq, at: r.at, action: r.action, actor: r.actor,
      parameters: JSON.parse(r.parameters || '{}'),
      before: r.before ? JSON.parse(r.before) : null,
      after: r.after ? JSON.parse(r.after) : null,
      runId: r.run_id || null, result: r.result, allow: r.allow === 1,
      detail: r.detail ? JSON.parse(r.detail) : null,
    };
  }

  // Pending Splink links. They are not edges. clear() drops them with the graph; the audit does not.
  saveProposal(row) {
    const now = new Date().toISOString();
    this.db.prepare(`INSERT INTO link_proposals(
        id, status, link_type, left_id, right_id, left_type, right_type, probability, compared, sources,
        run_id, input_hash, rejected_hashes, reviewer, reviewed_at, edge_id, created_at, updated_at)
      VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET
        status=excluded.status, link_type=excluded.link_type, left_id=excluded.left_id, right_id=excluded.right_id,
        left_type=excluded.left_type, right_type=excluded.right_type, probability=excluded.probability,
        compared=excluded.compared, sources=excluded.sources, run_id=excluded.run_id, input_hash=excluded.input_hash,
        rejected_hashes=excluded.rejected_hashes, reviewer=excluded.reviewer, reviewed_at=excluded.reviewed_at,
        edge_id=excluded.edge_id, updated_at=excluded.updated_at`).run(
      row.id, row.status, row.linkType, row.leftId, row.rightId, row.leftType ?? null, row.rightType ?? null,
      row.probability ?? null, JSON.stringify(row.compared ?? []), JSON.stringify(row.sources ?? []),
      row.runId ?? null, row.inputHash, JSON.stringify(row.rejectedHashes ?? []),
      row.reviewer ?? null, row.reviewedAt ?? null, row.edgeId ?? null, row.createdAt || now, now,
    );
    return this.getProposal(row.id);
  }
  getProposal(id) {
    const r = this.db.prepare('SELECT * FROM link_proposals WHERE id=?').get(id);
    return r && this.#proposal(r);
  }
  listProposals({ status = null } = {}) {
    const rows = status
      ? this.db.prepare('SELECT * FROM link_proposals WHERE status=? ORDER BY created_at, id').all(status)
      : this.db.prepare("SELECT * FROM link_proposals WHERE status IN ('pending','deferred') ORDER BY created_at, id").all();
    return rows.map(r => this.#proposal(r));
  }
  #proposal(r) {
    return {
      id: r.id, status: r.status, linkType: r.link_type, leftId: r.left_id, rightId: r.right_id,
      leftType: r.left_type || null, rightType: r.right_type || null,
      probability: r.probability == null ? null : Number(r.probability),
      compared: JSON.parse(r.compared || '[]'), sources: JSON.parse(r.sources || '[]'),
      runId: r.run_id || null, inputHash: r.input_hash, rejectedHashes: JSON.parse(r.rejected_hashes || '[]'),
      reviewer: r.reviewer || null, reviewedAt: r.reviewed_at || null, edgeId: r.edge_id || null,
      createdAt: r.created_at, updatedAt: r.updated_at,
    };
  }

  saveDraft(row) {
    const now = new Date().toISOString();
    this.db.prepare(`INSERT INTO drafts(id,name,dataset,status,created_by,created_at,base_seq,base_epoch,submitted_at,submitted_by,reviewed_by,reviewed_at,comment,updated_at)
      VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET name=excluded.name, dataset=excluded.dataset, status=excluded.status,
        submitted_at=excluded.submitted_at, submitted_by=excluded.submitted_by, reviewed_by=excluded.reviewed_by,
        reviewed_at=excluded.reviewed_at, comment=excluded.comment, updated_at=excluded.updated_at, base_seq=excluded.base_seq, base_epoch=excluded.base_epoch`).run(
      row.id, row.name, row.dataset, row.status, row.createdBy, row.createdAt || now, row.baseSeq ?? 0, row.baseEpoch || this.epoch,
      row.submittedAt ?? null, row.submittedBy ?? null, row.reviewedBy ?? null, row.reviewedAt ?? null, row.comment ?? null, now,
    );
    return this.getDraft(row.id);
  }
  getDraft(id) {
    const r = this.db.prepare('SELECT * FROM drafts WHERE id=?').get(id);
    return r && this.#draft(r);
  }
  listDrafts({ dataset = null, status = null } = {}) {
    const where = [], args = [];
    if (dataset) { where.push('dataset=?'); args.push(dataset); }
    if (status) { where.push('status=?'); args.push(status); }
    const sql = `SELECT * FROM drafts ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY created_at, id`;
    return this.db.prepare(sql).all(...args).map(r => this.#draft(r));
  }
  #draft(r) {
    return {
      id: r.id, name: r.name, dataset: r.dataset, status: r.status, createdBy: r.created_by, createdAt: r.created_at,
      baseSeq: r.base_seq, baseEpoch: r.base_epoch, submittedAt: r.submitted_at || null, submittedBy: r.submitted_by || null,
      reviewedBy: r.reviewed_by || null, reviewedAt: r.reviewed_at || null, comment: r.comment || null, updatedAt: r.updated_at,
    };
  }
  appendDraftOp(row) {
    const info = this.db.prepare(`INSERT INTO draft_ops(draft_id,kind,op,entity_id,property,payload,base,created_at,created_by)
      VALUES(?,?,?,?,?,?,?,?,?)`).run(
      row.draftId, row.kind, row.op, row.entityId, row.property ?? null, JSON.stringify(row.payload ?? {}),
      row.base == null ? null : JSON.stringify(row.base), row.createdAt || new Date().toISOString(), row.createdBy,
    );
    return this.getDraftOp(Number(info.lastInsertRowid));
  }
  getDraftOp(seq) {
    const r = this.db.prepare('SELECT * FROM draft_ops WHERE seq=?').get(seq);
    return r && this.#draftOp(r);
  }
  listDraftOps(draftId) {
    return this.db.prepare('SELECT * FROM draft_ops WHERE draft_id=? ORDER BY seq').all(draftId).map(r => this.#draftOp(r));
  }
  deleteDraftOps(draftId, seqs) {
    if (!seqs?.length) return;
    const stmt = this.db.prepare('DELETE FROM draft_ops WHERE draft_id=? AND seq=?');
    for (const seq of seqs) stmt.run(draftId, seq);
  }
  #draftOp(r) {
    return {
      seq: r.seq, draftId: r.draft_id, kind: r.kind, op: r.op, entityId: r.entity_id, property: r.property || null,
      payload: JSON.parse(r.payload || '{}'), base: r.base ? JSON.parse(r.base) : null,
      createdAt: r.created_at, createdBy: r.created_by,
    };
  }
  appendDraftEvent(row) {
    const info = this.db.prepare('INSERT INTO draft_events(draft_id,at,actor,action,detail) VALUES(?,?,?,?,?)')
      .run(row.draftId, row.at || new Date().toISOString(), row.actor, row.action, row.detail == null ? null : JSON.stringify(row.detail));
    return this.getDraftEvent(Number(info.lastInsertRowid));
  }
  getDraftEvent(seq) {
    const r = this.db.prepare('SELECT * FROM draft_events WHERE seq=?').get(seq);
    return r && { seq: r.seq, draftId: r.draft_id, at: r.at, actor: r.actor, action: r.action, detail: r.detail ? JSON.parse(r.detail) : null };
  }
  listDraftEvents({ draftId = null, limit = 400 } = {}) {
    const rows = draftId
      ? this.db.prepare('SELECT * FROM draft_events WHERE draft_id=? ORDER BY seq LIMIT ?').all(draftId, limit)
      : this.db.prepare('SELECT * FROM draft_events ORDER BY seq LIMIT ?').all(limit);
    return rows.map(r => ({ seq: r.seq, draftId: r.draft_id, at: r.at, actor: r.actor, action: r.action, detail: r.detail ? JSON.parse(r.detail) : null }));
  }
  replaceDraftConflicts(draftId, rows) {
    this.db.prepare('DELETE FROM draft_conflicts WHERE draft_id=? AND resolved=0').run(draftId);
    const stmt = this.db.prepare(`INSERT INTO draft_conflicts(id,draft_id,entity_id,property,kind,live,draft,base,detected_at,resolved,resolution)
      VALUES(?,?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(id) DO UPDATE SET live=excluded.live, draft=excluded.draft, base=excluded.base, detected_at=excluded.detected_at,
        resolved=excluded.resolved, resolution=excluded.resolution`);
    for (const row of rows || []) {
      stmt.run(row.id, draftId, row.entityId, row.property ?? null, row.kind, JSON.stringify(row.live ?? null), JSON.stringify(row.draft ?? null),
        JSON.stringify(row.base ?? null), row.detectedAt || new Date().toISOString(), row.resolved ? 1 : 0, row.resolution ?? null);
    }
    return this.listDraftConflicts(draftId);
  }
  listDraftConflicts(draftId) {
    return this.db.prepare('SELECT * FROM draft_conflicts WHERE draft_id=? ORDER BY detected_at, id').all(draftId).map(r => ({
      id: r.id, draftId: r.draft_id, entityId: r.entity_id, property: r.property || null, kind: r.kind,
      live: JSON.parse(r.live || 'null'), draft: JSON.parse(r.draft || 'null'), base: JSON.parse(r.base || 'null'),
      detectedAt: r.detected_at, resolved: r.resolved === 1, resolution: r.resolution || null,
    }));
  }
  resolveDraftConflict(id, resolution) {
    this.db.prepare('UPDATE draft_conflicts SET resolved=1, resolution=? WHERE id=?').run(resolution, id);
    const r = this.db.prepare('SELECT * FROM draft_conflicts WHERE id=?').get(id);
    return r && this.listDraftConflicts(r.draft_id).find(c => c.id === id);
  }

  schema() {
    const labels = {}, edgeTypes = {};
    for (const n of this.nodes()) {
      const l = labels[n.label] ??= { count: 0, props: new Set() };
      l.count++; Object.keys(n.props).forEach(p => l.props.add(p));
    }
    const lab = new Map(this.db.prepare('SELECT id,label FROM nodes').all().map(r => [r.id, r.label]));
    for (const e of this.edges()) {
      const t = edgeTypes[e.type] ??= { count: 0, from: new Set(), to: new Set(), props: new Set() };
      t.count++; t.from.add(lab.get(e.from)); t.to.add(lab.get(e.to)); Object.keys(e.props).forEach(p => t.props.add(p));
    }
    const arr = s => [...s].sort();
    return {
      nodeTypes: Object.entries(labels).map(([label, v]) => ({ label, count: v.count, props: arr(v.props) })),
      edgeTypes: Object.entries(edgeTypes).map(([type, v]) => ({ type, count: v.count, from: arr(v.from), to: arr(v.to), props: arr(v.props) })),
    };
  }

  // Pattern query: (a:Label {k:"v"})-[:TYPE]->(b:Label)<-[r:TYPE]-(c)
  // where: [{alias, field, op: '='|'!='|'>'|'<'|'contains'|'exists', value}] applied after pattern matching
  query(pattern, limit = 100, where = []) {
    const get = (n, f) => f === 'key' ? n.key : n.props[f];
    const test = (row) => where.every(w => { const n = row[w.alias]; if (!n) return false; const v = get(n, w.field);
      switch (w.op) { case '=': return v == w.value; case '!=': return v != w.value; case '>': return Number(v) > Number(w.value); case '<': return Number(v) < Number(w.value);
        case 'contains': return String(v ?? '').toLowerCase().includes(String(w.value).toLowerCase()); case 'exists': return v != null && v !== ''; default: throw new Error(`Unknown op ${w.op}`); } });
    return this.#query(pattern, Infinity).filter(test).slice(0, limit);
  }
  getEdge(id) { const r = this.db.prepare('SELECT * FROM edges WHERE id=?').get(id); return r && this.#e(r); }
  search(q, limit = 50) {
    const s = String(q).toLowerCase();
    const scalar = v => typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean';
    return this.nodes().filter(n => n.key.toLowerCase().includes(s) || Object.entries(n.props).some(([k, v]) => !k.startsWith('_') && scalar(v) && String(v).toLowerCase().includes(s))).slice(0, limit);
  }
  #query(pattern, limit) {
    const parts = parsePattern(pattern);
    const nodeOk = (n, p) => (!p.label || n.label === p.label) && Object.entries(p.props).every(([k, v]) => (k === 'key' ? n.key : n.props[k]) == v);
    let rows = this.nodes(parts[0].label).filter(n => nodeOk(n, parts[0])).map(n => ({ [parts[0].alias || '_0']: n, __last: n }));
    const outQ = this.db.prepare('SELECT * FROM edges WHERE src=?'), inQ = this.db.prepare('SELECT * FROM edges WHERE dst=?');
    for (let i = 1; i < parts.length; i += 2) {
      const rel = parts[i], np = parts[i + 1], next = [];
      for (const row of rows) {
        const edges = (rel.dir === 'out' ? outQ : inQ).all(row.__last.id).map(r => this.#e(r)).filter(e => !rel.type || e.type === rel.type);
        for (const e of edges) {
          const n = this.getNode(rel.dir === 'out' ? e.to : e.from);
          if (n && nodeOk(n, np)) next.push({ ...row, ...(rel.alias ? { [rel.alias]: e } : {}), [np.alias || '_' + (i + 1)]: n, __last: n });
        }
      }
      rows = next;
    }
    return rows.slice(0, limit).map(({ __last, ...r }) => r);
  }

  exportCypher() { return cypherFor(this.nodes(), this.edges()); }
}

// Cypher MERGE script for a set of nodes and edges (edges reference node ids).
export function cypherFor(nodes, edges) {
  const q = v => JSON.stringify(v), id = s => '`' + String(s).replace(/`/g, '``') + '`';
  const props = p => '{' + Object.entries(p).map(([k, v]) => `${id(k)}: ${q(v)}`).join(', ') + '}';
  const lab = new Map(nodes.map(n => [n.id, n]));
  const out = nodes.map(n => `MERGE (n:${id(n.label)} {_key: ${q(n.key)}}) SET n += ${props(n.props)};`);
  for (const e of edges) {
    const a = lab.get(e.from), b = lab.get(e.to); if (!a || !b) continue;
    out.push(`MATCH (a:${id(a.label)} {_key: ${q(a.key)}}), (b:${id(b.label)} {_key: ${q(b.key)}}) MERGE (a)-[r:${id(e.type)}]->(b) SET r += ${props(e.props)};`);
  }
  return out.join('\n') + '\n';
}

export function parsePattern(src) {
  const re = /\(\s*(\w*)\s*(?::(\w+))?\s*(\{[^}]*\})?\s*\)|(<)?-\[\s*(\w*)\s*(?::(\w+))?\s*\]-(>)?/gy;
  const parts = []; let m; const s = src.trim();
  while (re.lastIndex < s.length) {
    const at = re.lastIndex; m = re.exec(s);
    if (!m) throw new Error(`Bad pattern near: ${s.slice(at)}`);
    if (m[0].startsWith('(')) parts.push({ kind: 'node', alias: m[1], label: m[2], props: m[3] ? parseProps(m[3]) : {} });
    else {
      if (!!m[4] === !!m[7]) throw new Error('Relationship needs one direction: -[]-> or <-[]-');
      parts.push({ kind: 'rel', alias: m[5], type: m[6], dir: m[7] ? 'out' : 'in' });
    }
  }
  if (!parts.length || parts.length % 2 === 0 || parts.some((p, i) => (i % 2 ? 'rel' : 'node') !== p.kind)) throw new Error('Pattern must alternate (node)-[rel]->(node)');
  return parts;
}
function parseProps(s) {
  return JSON.parse(s.replace(/([{,]\s*)(\w+)\s*:/g, '$1"$2":').replace(/'/g, '"'));
}
