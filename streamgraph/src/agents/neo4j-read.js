// Read-only Neo4j seed search and neighbourhood for graph retrieval.
// Neo4j Community is not bundled, vendored or started. The client is neo4j-driver (Apache-2.0), already a dependency.
// This module never writes. Sessions use READ access mode and executeRead. The password comes from the environment only
// and is never put in a query, a log line or an error message.
import neo4j from 'neo4j-driver';
import { brokenRetrieve } from './retrieve-query.js';

export const DEFAULT_URI = 'bolt://127.0.0.1:7687';
export const DEFAULT_DATABASE = 'neo4j';
export const DEFAULT_USER = 'neo4j';
export const DEFAULT_PASSWORD_ENV = 'NEO4J_PASSWORD';

const WRITE = /\b(CREATE|MERGE|DELETE|DETACH|SET|REMOVE|DROP|LOAD\s+CSV|FOREACH)\b/i;
/** Generic labels lose to a domain label. StreamGraph is the sync-out system label and is treated the same way. */
export const GENERIC_LABELS = new Set(['Concept', 'Entity', 'Resource', 'Node', 'StreamGraph']);

const HIGH_CYPHER = `MATCH (n)
WHERE any(term IN $terms WHERE
  any(lab IN labels(n) WHERE toLower(lab) = term OR toLower(lab) = term + 's' OR toLower(lab) = term + 'es') OR
  toLower(toString(coalesce(n._key, ''))) CONTAINS term OR
  toLower(toString(coalesce(n.name, ''))) CONTAINS term OR
  toLower(toString(coalesce(n.title, ''))) CONTAINS term OR
  toLower(toString(coalesce(n.text, ''))) CONTAINS term OR
  toLower(toString(coalesce(n.label, ''))) CONTAINS term OR
  toLower(toString(coalesce(n.key, ''))) CONTAINS term OR
  toLower(toString(coalesce(n.body, ''))) CONTAINS term OR
  toLower(toString(coalesce(n.summary, ''))) CONTAINS term OR
  toLower(toString(coalesce(n.description, ''))) CONTAINS term)
RETURN elementId(n) AS id, labels(n) AS labels, properties(n) AS props
LIMIT $limit`;

const OTHER_CYPHER = `MATCH (n)
UNWIND keys(n) AS k
WITH n, k, n[k] AS v
WHERE NOT k STARTS WITH '_' AND NOT toLower(k) IN $meta
  AND (v IS :: STRING OR v IS :: INTEGER OR v IS :: FLOAT OR v IS :: BOOLEAN)
WITH n, toLower(toString(v)) AS s
WHERE any(term IN $terms WHERE s CONTAINS term)
RETURN DISTINCT elementId(n) AS id, labels(n) AS labels, properties(n) AS props
LIMIT $limit`;

const SUBSTRING_CYPHER = `MATCH (n)
UNWIND keys(n) AS k
WITH n, k, n[k] AS v
WHERE NOT k STARTS WITH '_'
  AND (v IS :: STRING OR v IS :: INTEGER OR v IS :: FLOAT OR v IS :: BOOLEAN)
WITH n, toLower(toString(v)) AS s, toLower(toString(coalesce(n._key, ''))) AS key
WHERE s CONTAINS $q OR key CONTAINS $q
RETURN DISTINCT elementId(n) AS id, labels(n) AS labels, properties(n) AS props
LIMIT $limit`;

const EDGE_CYPHER = `MATCH (a)-[e]->(b)
WHERE elementId(a) IN $ids OR elementId(b) IN $ids
RETURN elementId(e) AS id, type(e) AS type,
  elementId(a) AS from, labels(a) AS fromLabels, properties(a) AS fromProps,
  elementId(b) AS to, labels(b) AS toLabels, properties(b) AS toProps,
  properties(e) AS props
LIMIT $limit`;

const DEGREE_CYPHER = `UNWIND $ids AS id
OPTIONAL MATCH (n)-[e]-() WHERE elementId(n) = id
RETURN id AS id, count(e) AS degree`;

const ONE_CYPHER = `MATCH (n) WHERE elementId(n) = $id
RETURN elementId(n) AS id, labels(n) AS labels, properties(n) AS props`;

export function assertReadOnlyCypher(cypher) {
  const text = String(cypher || '');
  if (WRITE.test(text)) throw Object.assign(new Error('Neo4j graph retrieval refuses a write statement'), { code: 'neo4j_write' });
  return text;
}

export function scrubPassword(err, password) {
  if (!err) return err;
  const secret = password ? String(password) : '';
  if (!secret || !err.message || !String(err.message).includes(secret)) return err;
  err.message = String(err.message).split(secret).join('[redacted]');
  return err;
}

function neo4jBlock(config = {}) {
  const n = config.neo4j;
  if (n && typeof n === 'object') return n;
  return config;
}

/**
 * Connection settings from the retrieve config and the environment.
 * A password in config is refused. NEO4J_PASSWORD is the only place a password is read.
 * URI falls back to NEO4J_URL so the existing live CI job can point at the same server.
 */
export function readNeo4jRetrieveConfig(config = {}, env = process.env, { requirePassword = true } = {}) {
  const c = neo4jBlock(config);
  if (c.password != null && c.password !== '') {
    throw Object.assign(new Error('A Neo4j password in retrieve config is not accepted. Set NEO4J_PASSWORD in the environment.'), { code: 'password_in_config' });
  }
  if (config.password != null && config.password !== '' && config !== c) {
    throw Object.assign(new Error('A Neo4j password in retrieve config is not accepted. Set NEO4J_PASSWORD in the environment.'), { code: 'password_in_config' });
  }
  const passwordEnv = c.passwordEnv || DEFAULT_PASSWORD_ENV;
  if (!/^[A-Za-z_][A-Za-z0-9_]{0,60}$/.test(passwordEnv)) {
    throw Object.assign(new Error('retrieve neo4j passwordEnv is not an environment variable name'), { code: 'bad_password_env' });
  }
  const database = c.database || env.NEO4J_DATABASE || DEFAULT_DATABASE;
  if (!/^[A-Za-z][A-Za-z0-9.-]{0,62}$/.test(database)) {
    throw Object.assign(new Error(`Neo4j database "${database}" is not a database name`), { code: 'bad_database' });
  }
  const password = env[passwordEnv] || '';
  if (requirePassword && !password) {
    throw Object.assign(new Error(`${passwordEnv} is not set; graph retrieval did not query Neo4j`), { code: 'no_password' });
  }
  return {
    uri: c.uri || c.url || env.NEO4J_URI || env.NEO4J_URL || DEFAULT_URI,
    user: c.user || env.NEO4J_USER || DEFAULT_USER,
    password,
    passwordEnv,
    database,
    bundled: false,
    writes: false,
  };
}

function plain(v) {
  if (v == null) return v;
  if (typeof v === 'object' && typeof v.toNumber === 'function') return v.toNumber();
  if (Array.isArray(v)) return v.map(plain);
  if (typeof v === 'object') {
    const out = {};
    for (const [k, x] of Object.entries(v)) out[k] = plain(x);
    return out;
  }
  return v;
}

/** Domain label first. Concept, Entity, Resource, Node and StreamGraph are used only when nothing more specific is present.
 * STREAMGRAPH_RETRIEVE=broken returns the first label, which is how a Concept label used to hide Vessel. */
export function pickLabel(labels) {
  const list = Array.isArray(labels) ? labels.map(String).filter(Boolean) : [];
  if (brokenRetrieve()) return list[0] || 'Node';
  const specific = list.filter(l => !GENERIC_LABELS.has(l));
  return specific[0] || list[0] || 'Node';
}

/** Display key. _key, key and name win; title, resource and heading are the next fallbacks before the element id. */
export function nodeKey(props, id) {
  const p = props || {};
  for (const k of ['_key', 'key', 'name', 'title', 'resource', 'heading']) {
    if (p[k] != null && p[k] !== '') return String(p[k]);
  }
  return String(id);
}

function nodeFrom(id, labels, props) {
  const p = plain(props) || {};
  return { id: String(id), label: pickLabel(labels), key: nodeKey(p, id), props: p };
}

class Neo4jReadAdapter {
  constructor(driver, cfg, own) {
    this.driver = driver;
    this.cfg = cfg;
    this.own = own;
    this.cache = new Map();
  }
  remember(node) {
    if (node?.id) this.cache.set(node.id, node);
    return node;
  }
  async run(cypher, params) {
    assertReadOnlyCypher(cypher);
    const session = this.driver.session({ database: this.cfg.database, defaultAccessMode: neo4j.session.READ });
    try {
      const res = await session.executeRead(tx => tx.run(cypher, params));
      return res?.records || [];
    } catch (e) {
      throw scrubPassword(e, this.cfg.password);
    } finally {
      await session.close();
    }
  }
  async counts() {
    const n = await this.run('MATCH (n) RETURN count(n) AS c', {});
    const e = await this.run('MATCH ()-[e]->() RETURN count(e) AS c', {});
    return { nodes: Number(n[0]?.get('c')) || 0, edges: Number(e[0]?.get('c')) || 0 };
  }
  async degrees(ids) {
    if (!ids.length) return [];
    const rows = await this.run(DEGREE_CYPHER, { ids: [...ids] });
    const map = new Map(rows.map(r => [String(r.get('id')), Number(r.get('degree')) || 0]));
    return ids.map(id => map.get(String(id)) || 0);
  }
  async substringSearch(q, limit) {
    const rows = await this.run(SUBSTRING_CYPHER, { q: String(q || '').toLowerCase(), limit: neo4j.int(Math.max(1, limit || 50)) });
    return rows.map(r => this.remember(nodeFrom(r.get('id'), r.get('labels'), r.get('props'))));
  }
  async keywordCandidates(terms, { metaProps = [], metaWeight = 0, limit = 500 } = {}) {
    const lim = neo4j.int(Math.max(1, limit));
    const high = await this.run(HIGH_CYPHER, { terms, limit: lim });
    const meta = metaWeight > 0 ? [] : metaProps.map(s => String(s).toLowerCase());
    const other = await this.run(OTHER_CYPHER, { terms, meta, limit: lim });
    const map = new Map();
    for (const r of [...high, ...other]) {
      const node = this.remember(nodeFrom(r.get('id'), r.get('labels'), r.get('props')));
      map.set(node.id, node);
    }
    return [...map.values()];
  }
  async edges(ids, limit = 5000) {
    if (!ids.length) return [];
    const rows = await this.run(EDGE_CYPHER, { ids: [...ids], limit: neo4j.int(Math.max(1, limit)) });
    const out = [];
    for (const r of rows) {
      this.remember(nodeFrom(r.get('from'), r.get('fromLabels'), r.get('fromProps')));
      this.remember(nodeFrom(r.get('to'), r.get('toLabels'), r.get('toProps')));
      out.push({ id: String(r.get('id')), type: String(r.get('type')), from: String(r.get('from')), to: String(r.get('to')), props: plain(r.get('props')) || {} });
    }
    return out;
  }
  async getNode(id) {
    if (this.cache.has(id)) return this.cache.get(id);
    const rows = await this.run(ONE_CYPHER, { id: String(id) });
    if (!rows.length) return null;
    const r = rows[0];
    return this.remember(nodeFrom(r.get('id'), r.get('labels'), r.get('props')));
  }
  async close() {
    if (this.own) await this.driver.close().catch(() => {});
  }
}

/** `driver` is set by tests. Otherwise a driver is opened from config and env and closed with the adapter. */
export async function openNeo4jAdapter({ config = {}, env = process.env, driver = null } = {}) {
  const cfg = readNeo4jRetrieveConfig(config, env, { requirePassword: !driver });
  if (driver) return new Neo4jReadAdapter(driver, cfg, false);
  const opened = neo4j.driver(cfg.uri, neo4j.auth.basic(cfg.user, cfg.password), { connectionTimeout: 5000, disableLosslessIntegers: true });
  return new Neo4jReadAdapter(opened, cfg, true);
}
