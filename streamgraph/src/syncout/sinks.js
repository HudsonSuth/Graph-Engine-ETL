import '../../explore/kafka/kafkajs-fix.js';
import kafkajs from 'kafkajs';
import { guardNeo4jBatch } from '../shacl/batch.js';
import { KafkaKeyIndex } from './kafka-index.js';

const { Kafka, logLevel } = kafkajs;
// Live output connectors. Every sink is idempotent (upserts by id), so re-sending a batch after a crash is safe.
// batch = { run, nodes: [{label,key,props}], edges: [{type,from:{label,key},to:{label,key},props}], delNodes: [{label,key}], delEdges: [...] }
const q = s => '`' + String(s).replace(/`/g, '``') + '`';
const group = (list, f) => { const m = new Map(); for (const x of list) { const k = f(x); (m.get(k) ?? m.set(k, []).get(k)).push(x); } return m; };
const eid = e => `${e.from.label}:${e.from.key}-[${e.type}]->${e.to.label}:${e.to.key}`;

// ---- Neo4j and Memgraph (Bolt, neo4j-driver, Apache-2.0)
export class CypherSink {
  constructor(cfg, { driverFactory } = {}) { this.cfg = cfg; this.driverFactory = driverFactory; }
  async open() {
    if (this.driver) return;
    if (this.driverFactory) { this.driver = await this.driverFactory(this.cfg); return; }
    const neo4j = (await import('neo4j-driver')).default;
    this.driver = neo4j.driver(this.cfg.url, this.cfg.user ? neo4j.auth.basic(this.cfg.user, this.cfg.password || '') : undefined, { connectionTimeout: 5000 });
  }
  async run(statements) {
    const session = this.driver.session(this.cfg.database ? { database: this.cfg.database } : {});
    try { const tx = session.beginTransaction(); try { for (const [c, p] of statements) await tx.run(c, p); await tx.commit(); } catch (e) { await tx.rollback().catch(() => {}); throw e; } }
    finally { await session.close(); }
  }
  async test() { await this.open(); await this.run([['RETURN 1 AS ok', {}]]); }
  async apply(b) {
    await guardNeo4jBatch(b, this.cfg);
    await this.open(); const st = [];
    for (const [k, list] of group(b.delEdges, e => `${e.type}|${e.from.label}|${e.to.label}`)) { const [t, f, to] = k.split('|'); st.push([`UNWIND $rows AS r MATCH (a:${q(f)} {_key: r.from})-[e:${q(t)}]->(b:${q(to)} {_key: r.to}) DELETE e`, { rows: list.map(e => ({ from: e.from.key, to: e.to.key })) }]); }
    for (const [l, list] of group(b.delNodes, n => n.label)) st.push([`UNWIND $keys AS k MATCH (n:${q(l)} {_key: k}) DETACH DELETE n`, { keys: list.map(n => n.key) }]);
    for (const [l, list] of group(b.nodes, n => n.label)) st.push([`UNWIND $rows AS r MERGE (n:${q(l)} {_key: r.key}) SET n = r.props, n._key = r.key, n._sg_run = $run, n:StreamGraph`, { rows: list.map(n => ({ key: n.key, props: n.props })), run: b.run }]);
    for (const [k, list] of group(b.edges, e => `${e.type}|${e.from.label}|${e.to.label}`)) { const [t, f, to] = k.split('|'); st.push([`UNWIND $rows AS r MATCH (a:${q(f)} {_key: r.from}) MATCH (b:${q(to)} {_key: r.to}) MERGE (a)-[e:${q(t)}]->(b) SET e = r.props, e._sg_run = $run`, { rows: list.map(e => ({ from: e.from.key, to: e.to.key, props: e.props })), run: b.run }]); }
    if (st.length) await this.run(st);
  }
  async sweep(run) { await this.open(); await this.run([['MATCH (:StreamGraph)-[e]->(:StreamGraph) WHERE e._sg_run < $run DELETE e', { run }], ['MATCH (n:StreamGraph) WHERE n._sg_run < $run DETACH DELETE n', { run }]]); }
  async close() { await this.driver?.close?.(); this.driver = null; }
}

// ---- PostgreSQL (pg, MIT) or embedded PGlite for tests
export class PostgresSink {
  constructor(cfg, { instance } = {}) { this.cfg = cfg; this.instance = instance; this.t = /^[a-z_][a-z0-9_]{0,40}$/.test(cfg.tablePrefix || 'sg_') ? (cfg.tablePrefix || 'sg_') : 'sg_'; }
  async open() {
    if (this.db) return;
    if (this.instance || this.cfg.driver === 'pglite') { const db = this.instance || new (await import('@electric-sql/pglite')).PGlite(this.cfg.dataDir); this.db = { query: (s, p) => db.query(s, p), exec: s => db.exec(s), end: () => !this.instance && db.close() }; }
    else { const pg = (await import('pg')).default; const cs = this.cfg.connectionString || `postgres://${encodeURIComponent(this.cfg.user || 'postgres')}:${encodeURIComponent(this.cfg.password || '')}@${this.cfg.host || '127.0.0.1'}:${this.cfg.port || 5432}/${this.cfg.database || 'postgres'}`;
      const pool = new pg.Pool({ connectionString: cs, connectionTimeoutMillis: 5000, max: 2 }); this.db = { query: (s, p) => pool.query(s, p), exec: s => pool.query(s), end: () => pool.end() }; }
    await this.db.exec(`CREATE TABLE IF NOT EXISTS ${this.t}nodes(id text PRIMARY KEY, label text NOT NULL, key text NOT NULL, props jsonb NOT NULL, sg_run bigint NOT NULL, updated_at timestamptz DEFAULT now());
      CREATE TABLE IF NOT EXISTS ${this.t}edges(id text PRIMARY KEY, type text NOT NULL, src text NOT NULL, dst text NOT NULL, props jsonb NOT NULL, sg_run bigint NOT NULL, updated_at timestamptz DEFAULT now());`);
  }
  async test() { await this.open(); await this.db.query('SELECT 1'); }
  async apply(b) {
    await this.open(); const t = this.t;
    await this.db.query('BEGIN');
    try {
      for (const e of b.delEdges) await this.db.query(`DELETE FROM ${t}edges WHERE id=$1`, [eid(e)]);
      for (const n of b.delNodes) { const id = `${n.label}:${n.key}`; await this.db.query(`DELETE FROM ${t}edges WHERE src=$1 OR dst=$1`, [id]); await this.db.query(`DELETE FROM ${t}nodes WHERE id=$1`, [id]); }
      for (const n of b.nodes) await this.db.query(`INSERT INTO ${t}nodes(id,label,key,props,sg_run) VALUES($1,$2,$3,$4::jsonb,$5) ON CONFLICT(id) DO UPDATE SET props=EXCLUDED.props, sg_run=EXCLUDED.sg_run, updated_at=now()`, [`${n.label}:${n.key}`, n.label, n.key, JSON.stringify(n.props), b.run]);
      for (const e of b.edges) await this.db.query(`INSERT INTO ${t}edges(id,type,src,dst,props,sg_run) VALUES($1,$2,$3,$4,$5::jsonb,$6) ON CONFLICT(id) DO UPDATE SET props=EXCLUDED.props, sg_run=EXCLUDED.sg_run, updated_at=now()`, [eid(e), e.type, `${e.from.label}:${e.from.key}`, `${e.to.label}:${e.to.key}`, JSON.stringify(e.props), b.run]);
      await this.db.query('COMMIT');
    } catch (e) { await this.db.query('ROLLBACK').catch(() => {}); throw e; }
  }
  async sweep(run) { await this.open(); await this.db.query(`DELETE FROM ${this.t}edges WHERE sg_run < $1`, [run]); await this.db.query(`DELETE FROM ${this.t}nodes WHERE sg_run < $1`, [run]); }
  async close() { await this.db?.end(); this.db = null; }
}

// ---- Kafka / Confluent (kafkajs, MIT). Keyed messages; deletes are tombstones, so a compacted topic holds the current graph.
// The broker cannot list keys, so the sink keeps them in a local index (data/kafka-sink-index.json). sweep(run)
// tombstones indexed keys that this snapshot did not refresh.
const nodeKey = n => `${n.label}:${n.key}`;
const SWEEP_BATCH = 500;
const chunks = (list, n) => { const out = []; for (let i = 0; i < list.length; i += n) out.push(list.slice(i, i + n)); return out; };
export class KafkaSink {
  constructor(cfg, { producerFactory, keyIndex, sinkId } = {}) {
    this.cfg = cfg; this.producerFactory = producerFactory; this.sinkId = sinkId || null;
    this.index = keyIndex || new KafkaKeyIndex(cfg.indexFile || null);
  }
  async open() {
    if (this.p) return;
    if (this.producerFactory) this.p = await this.producerFactory(this.cfg);
    else {
      this.p = new Kafka({ clientId: 'streamgraph-sync-out', brokers: String(this.cfg.brokers || '').split(',').map(s => s.trim()).filter(Boolean), connectionTimeout: 8000, logLevel: logLevel.NOTHING, retry: { retries: 8, initialRetryTime: 200 },
        ...(this.cfg.password ? { ssl: true, sasl: { mechanism: 'plain', username: this.cfg.user, password: this.cfg.password } } : {}) }).producer({ idempotent: true, maxInFlightRequests: 1 });
    }
    await this.p.connect();
  }
  async test() { await this.open(); }
  async apply(b) {
    await this.open();
    const m = [
      ...b.delEdges.map(e => ({ key: eid(e), value: null, headers: { kind: 'edge', op: 'delete', type: e.type } })),
      ...b.delNodes.map(n => ({ key: nodeKey(n), value: null, headers: { kind: 'node', op: 'delete', label: n.label } })),
      ...b.nodes.map(n => ({ key: nodeKey(n), value: JSON.stringify({ kind: 'node', op: 'upsert', label: n.label, key: n.key, props: n.props }), headers: { kind: 'node', op: 'upsert', label: n.label } })),
      ...b.edges.map(e => ({ key: eid(e), value: JSON.stringify({ kind: 'edge', op: 'upsert', type: e.type, from: e.from, to: e.to, props: e.props }), headers: { kind: 'edge', op: 'upsert', type: e.type } })),
    ];
    if (m.length) await this.p.send({ topic: this.cfg.topic, messages: m, acks: -1 });
    await this.index.note(this.cfg.topic, {
      run: b.run,
      sinkId: this.sinkId,
      deletes: [...b.delEdges.map(e => ({ key: eid(e) })), ...b.delNodes.map(n => ({ key: nodeKey(n) }))],
      upserts: [...b.nodes.map(n => ({ key: nodeKey(n), kind: 'node' })), ...b.edges.map(e => ({ key: eid(e), kind: 'edge' }))],
    });
  }
  async sweep(run) {
    // SG_KAFKA_SWEEP_IMPL=wrong: DELIBERATELY WRONG. Vanished keys stay on the topic and in the index.
    // test/wrong-kafka-sweep.test.js must fail when this flag is set.
    if (process.env.SG_KAFKA_SWEEP_IMPL === 'wrong') return;
    const gone = await this.index.vanished(this.cfg.topic, run);
    if (!gone.length) return;
    await this.open();
    for (const part of chunks(gone, SWEEP_BATCH)) {
      await this.p.send({
        topic: this.cfg.topic,
        acks: -1,
        messages: part.map(k => ({ key: k.key, value: null, headers: { kind: k.kind, op: 'delete', sweep: 'vanished' } })),
      });
    }
    await this.index.forget(this.cfg.topic, gone.map(k => k.key));
  }
  async close() { await this.p?.disconnect(); this.p = null; }
}
// ---- Kùzu (MIT, embedded): writes a Cypher-queryable mirror file; see src/kuzu.js
import { KuzuGraph } from '../kuzu.js';
export class KuzuSink {
  constructor(cfg, { kuzu } = {}) { this.cfg = cfg; this.injected = kuzu; }
  async open() { this.kuzu = this.injected || this.kuzu || await new KuzuGraph({ file: this.cfg.file || ':memory:' }).open(); }
  async test() { await this.open(); await this.kuzu.query('RETURN 1 AS ok', 1); }
  async apply(b) {
    await this.open();
    for (const e of b.delEdges) await this.kuzu.deleteEdge(e);
    for (const n of b.delNodes) await this.kuzu.deleteNode(n);
    for (const n of b.nodes) await this.kuzu.upsertNode(n, b.run);
    for (const e of b.edges) await this.kuzu.upsertEdge(e, b.run);
  }
  async sweep(run) { await this.open(); await this.kuzu.sweep(run); }
  async close() { if (!this.injected) await this.kuzu?.close(); this.kuzu = null; }
}

// ---- OpenSearch (Apache-2.0 server, plain fetch to its REST API): search index; see src/search/opensearch.js
import { OpenSearchSink } from '../search/opensearch.js';
import { AllegroGraphSink } from './allegrograph-sink.js';
export const SINKS = { neo4j: CypherSink, memgraph: CypherSink, postgres: PostgresSink, kafka: KafkaSink, opensearch: OpenSearchSink, kuzu: KuzuSink, allegrograph: AllegroGraphSink };
