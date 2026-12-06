// Read-only SPARQL 1.1 graph retrieval. AllegroGraph's repository endpoint speaks this protocol;
// any other SPARQL 1.1 endpoint on the same URL shape works too. Nothing is written.
// Search text is placed only as escaped literals inside VALUES. Node ids are checked before they
// are wrapped in <...>. AllegroGraph is not bundled, vendored or started.
import { nodeKey, pickLabel } from './neo4j-read.js';
import { brokenSparql } from './sparql-wrong.js';
import { parseSparqlResults, readSparqlConfig, sparqlPost } from '../rdf/sparql-http.js';
import {
  EDGE_TYPE, FIELD_NS_MARK, FROM, RDF_TYPE, TO, TYPE_NS_MARK,
  assertSafeIri, fieldName, labelsFromTypes, sparqlLiteral,
} from '../rdf/terms.js';

const HIGH_PROPS = ['_key', 'name', 'title', 'text', 'label', 'key', 'body', 'summary', 'description'];

function iri(value) {
  return `<${assertSafeIri(value)}>`;
}

function valuesClause(name, items, kind) {
  const body = items.map(item => (kind === 'iri' ? iri(item) : sparqlLiteral(item))).join(' ');
  return `VALUES ?${name} { ${body} }`;
}

function limitOf(n, fallback) {
  const x = Math.trunc(Number(n));
  const v = Number.isFinite(x) && x >= 1 ? x : fallback;
  return Math.min(v, 20000);
}

const typePattern = (subject = '?id') => `${subject} <${RDF_TYPE}> ?type .
FILTER(STRSTARTS(STR(?type), "${TYPE_NS_MARK}"))`;

function labelBind() {
  return `BIND(LCASE(STRAFTER(STR(?type), "${TYPE_NS_MARK}")) AS ?label)`;
}

function labelFilter() {
  return `FILTER(?label = ?term || ?label = CONCAT(?term, "s") || ?label = CONCAT(?term, "es"))`;
}

function propKeyBind() {
  return `BIND(LCASE(STRAFTER(STR(?pred), "${FIELD_NS_MARK}")) AS ?pkey)`;
}

function inList(items) {
  return items.map(s => sparqlLiteral(s)).join(', ');
}

class SparqlReadAdapter {
  constructor(cfg, fetchImpl) {
    this.cfg = cfg;
    this.fetchImpl = fetchImpl;
    this.cache = new Map();
  }
  remember(node) {
    if (node?.id) this.cache.set(node.id, node);
    return node;
  }
  async select(query) {
    const payload = await sparqlPost({
      url: this.cfg.url,
      user: this.cfg.user,
      password: this.cfg.password,
      query,
      update: false,
      readOnly: !brokenSparql(),
      fetchImpl: this.fetchImpl,
    });
    return parseSparqlResults(payload);
  }
  /** Used by tests. A read adapter has no reason to send an update; the gate runs before any request. */
  async query(sparql) {
    return this.select(sparql);
  }
  async counts() {
    const nodes = await this.select(`SELECT (COUNT(DISTINCT ?n) AS ?c) WHERE {
      ?n <${RDF_TYPE}> ?t .
      FILTER(STRSTARTS(STR(?t), "${TYPE_NS_MARK}"))
    }`);
    const edges = await this.select(`SELECT (COUNT(DISTINCT ?e) AS ?c) WHERE {
      ?e <${FROM}> ?from .
      ?e <${TO}> ?to .
    }`);
    return { nodes: Number(nodes[0]?.c) || 0, edges: Number(edges[0]?.c) || 0 };
  }
  async degrees(ids) {
    if (!ids.length) return [];
    const rows = await this.select(`SELECT ?id (COUNT(DISTINCT ?eid) AS ?degree) WHERE {
      ${valuesClause('id', ids, 'iri')}
      OPTIONAL {
        ?eid <${FROM}> ?end1 .
        ?eid <${TO}> ?end2 .
        FILTER(?end1 = ?id || ?end2 = ?id)
      }
    } GROUP BY ?id`);
    const map = new Map(rows.map(r => [String(r.id), Number(r.degree) || 0]));
    return ids.map(id => map.get(String(id)) || 0);
  }
  async nodeDetails(ids) {
    if (!ids.length) return [];
    const rows = await this.select(`SELECT ?id ?type ?pred ?val WHERE {
      ${valuesClause('id', ids, 'iri')}
      ${typePattern('?id')}
      OPTIONAL {
        ?id ?pred ?val .
        FILTER(STRSTARTS(STR(?pred), "${FIELD_NS_MARK}"))
      }
    }`);
    return groupNodes(rows).map(node => this.remember(node));
  }
  async idsOf(query) {
    const rows = await this.select(query);
    return [...new Set(rows.map(r => r.id).filter(Boolean).map(String))];
  }
  async substringSearch(q, limit) {
    const needle = String(q || '').toLowerCase();
    if (!needle) return [];
    const lim = limitOf(limit, 50);
    const ids = await this.idsOf(`SELECT DISTINCT ?id WHERE {
      ${valuesClause('q', [needle], 'lit')}
      {
        ?id ?pred ?val .
        FILTER(STRSTARTS(STR(?pred), "${FIELD_NS_MARK}"))
        ${propKeyBind()}
        FILTER(!STRSTARTS(?pkey, "_"))
        FILTER(CONTAINS(LCASE(STR(?val)), ?q))
      } UNION {
        ?id <${FIELD_NS_MARK}_key> ?key .
        FILTER(CONTAINS(LCASE(STR(?key)), ?q))
      }
    } LIMIT ${lim}`);
    return this.nodeDetails(ids);
  }
  async keywordCandidates(terms, { metaProps = [], metaWeight = 0, limit = 500 } = {}) {
    const list = [...new Set((terms || []).map(t => String(t || '').toLowerCase()).filter(Boolean))];
    if (!list.length) return [];
    const lim = limitOf(limit, 500);
    const highIds = await this.idsOf(`SELECT DISTINCT ?id WHERE {
      ${valuesClause('term', list, 'lit')}
      ${typePattern('?id')}
      ${labelBind()}
      {
        ${labelFilter()}
      } UNION {
        ?id ?pred ?val .
        FILTER(STRSTARTS(STR(?pred), "${FIELD_NS_MARK}"))
        ${propKeyBind()}
        FILTER(?pkey IN (${inList(HIGH_PROPS)}))
        FILTER(CONTAINS(LCASE(STR(?val)), ?term))
      }
    } LIMIT ${lim}`);
    const meta = metaWeight > 0 ? [] : metaProps.map(s => String(s).toLowerCase());
    const metaFilter = meta.length ? `FILTER(?pkey NOT IN (${inList(meta)}))` : '';
    const otherIds = await this.idsOf(`SELECT DISTINCT ?id WHERE {
      ${valuesClause('term', list, 'lit')}
      ?id ?pred ?val .
      FILTER(STRSTARTS(STR(?pred), "${FIELD_NS_MARK}"))
      ${propKeyBind()}
      FILTER(!STRSTARTS(?pkey, "_"))
      ${metaFilter}
      FILTER(CONTAINS(LCASE(STR(?val)), ?term))
    } LIMIT ${lim}`);
    const ids = [...new Set([...highIds, ...otherIds])];
    const nodes = await this.nodeDetails(ids);
    const map = new Map(nodes.map(n => [n.id, n]));
    return [...map.values()];
  }
  async edges(ids, limit = 5000) {
    if (!ids.length) return [];
    const lim = limitOf(limit, 5000);
    const heads = await this.select(`SELECT DISTINCT ?eid ?from ?to ?edgeType WHERE {
      ${valuesClause('id', ids, 'iri')}
      ?eid <${FROM}> ?from .
      ?eid <${TO}> ?to .
      ?eid <${EDGE_TYPE}> ?edgeType .
      FILTER(?from = ?id || ?to = ?id)
    } LIMIT ${lim}`);
    const eids = [...new Set(heads.map(r => r.eid).filter(Boolean))];
    const ends = [...new Set(heads.flatMap(r => [r.from, r.to]).filter(id => id && !this.cache.has(id)))];
    if (ends.length) await this.nodeDetails(ends);
    const propsOf = new Map();
    if (eids.length) {
      const rows = await this.select(`SELECT ?eid ?pred ?val WHERE {
        ${valuesClause('eid', eids, 'iri')}
        OPTIONAL {
          ?eid ?pred ?val .
          FILTER(STRSTARTS(STR(?pred), "${FIELD_NS_MARK}"))
        }
      }`);
      for (const row of rows) {
        const props = propsOf.get(row.eid) || {};
        const name = fieldName(row.pred);
        if (name) putProp(props, name, row.val);
        propsOf.set(row.eid, props);
      }
    }
    const out = [];
    for (const row of heads) {
      if (!row.eid || !row.from || !row.to) continue;
      const edge = { id: String(row.eid), type: String(row.edgeType), from: String(row.from), to: String(row.to), props: propsOf.get(row.eid) || {} };
      if (brokenSparql()) { const swap = edge.from; edge.from = edge.to; edge.to = swap; }
      out.push(edge);
    }
    return out;
  }
  async getNode(id) {
    if (this.cache.has(id)) return this.cache.get(id);
    const nodes = await this.nodeDetails([String(id)]);
    return nodes[0] || null;
  }
  async close() {}
}

function putProp(props, name, value) {
  if (value == null || typeof value === 'object') return;
  if (!Object.prototype.hasOwnProperty.call(props, name)) {
    props[name] = name === 'source_runs' ? [value] : value;
    return;
  }
  const cur = props[name];
  const list = Array.isArray(cur) ? cur : [cur];
  if (!list.includes(value)) list.push(value);
  props[name] = list.length === 1 && name !== 'source_runs' ? list[0] : list;
}

function groupNodes(rows) {
  const map = new Map();
  for (const row of rows) {
    if (!row.id) continue;
    const slot = map.get(row.id) || { types: [], props: {} };
    if (row.type) slot.types.push(row.type);
    const name = fieldName(row.pred);
    if (name) putProp(slot.props, name, row.val);
    map.set(row.id, slot);
  }
  return [...map.entries()].map(([id, slot]) => nodeFromParts(id, slot.types, slot.props));
}

function nodeFromParts(id, typeIris, props) {
  const stored = props || {};
  const labels = labelsFromTypes(typeIris);
  return { id: String(id), label: pickLabel(labels), key: nodeKey(stored, id), props: stored };
}

/** `fetchImpl` is set by tests. Otherwise global fetch talks to the endpoint. The password stays in the environment. */
export async function openSparqlAdapter({ config = {}, env = process.env, fetchImpl = null } = {}) {
  const cfg = readSparqlConfig(config, env, { requirePassword: true });
  return new SparqlReadAdapter(cfg, fetchImpl);
}
