// Which external graph answers a retrieve step: Neo4j (the default), AllegroGraph, or both.
// `source: "graph"` never comes here, so an unset AllegroGraph leaves the in-process graph alone.
// `source: "neo4j"` stays on Neo4j until readBackend or STREAMGRAPH_READ_BACKEND says otherwise.
import { policyFor, wrapMarkedRead } from '../markings.js';
import { openNeo4jAdapter } from './neo4j-read.js';
import { openSparqlAdapter } from './sparql-read.js';

const BACKENDS = ['neo4j', 'allegrograph', 'both'];

export function resolveReadBackend(config = {}, env = process.env) {
  if (config.readBackend != null && config.readBackend !== '') return check(config.readBackend);
  if (config.source === 'allegrograph' || config.source === 'both') return config.source;
  if (env.STREAMGRAPH_READ_BACKEND != null && env.STREAMGRAPH_READ_BACKEND !== '') return check(env.STREAMGRAPH_READ_BACKEND);
  return 'neo4j';
}

function check(value) {
  if (!BACKENDS.includes(value)) {
    throw Object.assign(new Error(`Unknown read backend "${value}"`), { code: 'bad_backend' });
  }
  return value;
}

const stableId = node => `${node.label}:${node.key}`;

class MergedReadAdapter {
  constructor(neo, allegro) {
    this.neo = neo;
    this.allegro = allegro;
    this.nodes = new Map();
    this.native = new Map();
  }
  take(node, backend) {
    if (!node) return null;
    const id = stableId(node);
    const prev = this.nodes.get(id);
    const props = prev ? { ...node.props, ...prev.props } : { ...node.props };
    if (backend === 'neo4j' && prev) Object.assign(props, node.props);
    const merged = { id, label: node.label, key: node.key, props };
    this.nodes.set(id, merged);
    const natives = this.native.get(id) || {};
    natives[backend] = node.id;
    this.native.set(id, natives);
    return merged;
  }
  nativesFor(ids, backend) {
    const out = [];
    for (const id of ids) {
      const native = this.native.get(id)?.[backend];
      if (native) out.push(native);
    }
    return out;
  }
  async counts() {
    const [a, b] = await Promise.all([this.neo.counts(), this.allegro.counts()]);
    return { nodes: a.nodes + b.nodes, edges: a.edges + b.edges };
  }
  async degrees(ids) {
    const [a, b] = await Promise.all([
      this.neo.degrees(this.nativesFor(ids, 'neo4j')),
      this.allegro.degrees(this.nativesFor(ids, 'allegrograph')),
    ]);
    const neoIds = this.nativesFor(ids, 'neo4j');
    const agIds = this.nativesFor(ids, 'allegrograph');
    const neoMap = new Map(neoIds.map((id, i) => [id, a[i] || 0]));
    const agMap = new Map(agIds.map((id, i) => [id, b[i] || 0]));
    return ids.map(id => Math.max(neoMap.get(this.native.get(id)?.neo4j) || 0, agMap.get(this.native.get(id)?.allegrograph) || 0));
  }
  async substringSearch(q, limit) {
    const [a, b] = await Promise.all([
      this.neo.substringSearch(q, limit),
      this.allegro.substringSearch(q, limit),
    ]);
    return this.mergeNodes(a, b);
  }
  async keywordCandidates(terms, opts) {
    const [a, b] = await Promise.all([
      this.neo.keywordCandidates(terms, opts),
      this.allegro.keywordCandidates(terms, opts),
    ]);
    return this.mergeNodes(a, b);
  }
  mergeNodes(neoNodes, agNodes) {
    const seen = new Set();
    const out = [];
    for (const node of agNodes || []) {
      const merged = this.take(node, 'allegrograph');
      if (merged && !seen.has(merged.id)) { seen.add(merged.id); out.push(merged); }
    }
    for (const node of neoNodes || []) {
      const merged = this.take(node, 'neo4j');
      if (merged && !seen.has(merged.id)) { seen.add(merged.id); out.push(this.nodes.get(merged.id)); }
      else if (merged) {
        const i = out.findIndex(n => n.id === merged.id);
        if (i >= 0) out[i] = this.nodes.get(merged.id);
      }
    }
    return out;
  }
  async edges(ids, limit) {
    const [a, b] = await Promise.all([
      this.neo.edges(this.nativesFor(ids, 'neo4j'), limit),
      this.allegro.edges(this.nativesFor(ids, 'allegrograph'), limit),
    ]);
    const map = new Map();
    const add = (edge, backend) => {
      const from = this.synthetic(edge.from, backend);
      const to = this.synthetic(edge.to, backend);
      if (!from || !to) return;
      const id = `${edge.type}|${from}|${to}`;
      const prev = map.get(id);
      map.set(id, { id, type: edge.type, from, to, props: prev ? { ...edge.props, ...prev.props } : { ...edge.props } });
    };
    for (const edge of b || []) add(edge, 'allegrograph');
    for (const edge of a || []) add(edge, 'neo4j');
    return [...map.values()];
  }
  synthetic(nativeId, backend) {
    for (const [id, natives] of this.native) if (natives[backend] === nativeId) return id;
    return null;
  }
  async getNode(id) {
    if (this.nodes.has(id)) return this.nodes.get(id);
    const natives = this.native.get(id);
    if (!natives) return null;
    if (natives.neo4j) return this.take(await this.neo.getNode(natives.neo4j), 'neo4j');
    if (natives.allegrograph) return this.take(await this.allegro.getNode(natives.allegrograph), 'allegrograph');
    return null;
  }
  async close() {
    await this.neo.close();
    await this.allegro.close();
  }
}

/** Opens the external read adapter. Default is Neo4j, and that path does not contact AllegroGraph.
 *  Markings are applied after the backend returns, so neo4j, allegrograph, and both redact the same way. */
export async function openGraphReadAdapter({ config = {}, env = process.env, neo4jDriver = null, fetchImpl = null, policy = null } = {}) {
  const backend = resolveReadBackend(config, env);
  const mark = adapter => wrapMarkedRead(adapter, policyFor(null, policy || (config.markings ? { flow: { markings: config.markings }, clearance: config.clearance } : { clearance: env.STREAMGRAPH_CLEARANCE || 'PUBLIC' })));
  switch (backend) {
    case 'neo4j':
      return mark(await openNeo4jAdapter({ config, env, driver: neo4jDriver }));
    case 'allegrograph':
      return mark(await openSparqlAdapter({ config, env, fetchImpl }));
    case 'both':
      return mark(new MergedReadAdapter(
        await openNeo4jAdapter({ config, env, driver: neo4jDriver }),
        await openSparqlAdapter({ config, env, fetchImpl }),
      ));
    default: {
      const unexpected = backend;
      throw new Error(`Unknown read backend "${unexpected}"`);
    }
  }
}
