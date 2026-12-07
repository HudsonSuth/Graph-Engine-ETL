// Schema-driven mapping: change events -> graph upserts/deletes keyed by (label, key).
import { evaluate } from './expr.js';
import { nodeId, edgeId } from './graph.js';
import { provenanceProps } from './llm/etl.js';
import { ingestStamp } from './provenance.js';
import { vectorProps } from './search/knn.js';
import { validTimeProps } from './temporal.js';

async function props(spec, data) {
  if (!spec) return {};
  if (spec === '*') return { ...data };
  const out = {};
  for (const [k, ex] of Object.entries(spec)) { const v = await evaluate(ex, data); if (v !== undefined) out[k] = v; }
  return out;
}
async function key(ex, data) {
  const v = await evaluate(ex, data);
  return v === undefined || v === null || v === '' ? null : String(v);
}
// Stamp first, then the caller's props, so an explicit mapping (or a vector / LLM field) wins. ingested_at stays on
// the create-only path unless one of those props sets it, in which case that value is written on every upsert.
function stamped(ingest, ...parts) {
  const { props: stamp, onCreate } = ingestStamp(ingest);
  const props = Object.assign({}, stamp, ...parts);
  const create = { ...onCreate };
  for (const k of Object.keys(props)) delete create[k];
  // source_runs is the union of pipeline runs. An explicit mapping of source_runs wins and is left as written.
  const explicitRuns = parts.some(p => p && Object.prototype.hasOwnProperty.call(p, 'source_runs'));
  return { props, onCreate: create, lineageRun: explicitRuns ? null : (stamp.source_run || null) };
}
function rememberRun(graph, id, stampedResult) {
  if (!stampedResult.lineageRun) return stampedResult;
  const prev = graph.getNode(id) || graph.getEdge(id);
  const prior = Array.isArray(prev?.props?.source_runs) ? prev.props.source_runs.filter(x => typeof x === 'string') : [];
  const run = stampedResult.lineageRun;
  const source_runs = prior.includes(run) ? prior : [...prior, run];
  return { ...stampedResult, props: { ...stampedResult.props, source_runs } };
}

export class Mapper {
  constructor(mapping) { this.mapping = mapping || {}; }
  id(label, k) { return nodeId(label, k); }
  async endpoints(spec, data) {
    const out = [];
    for (const e of spec.edges || []) {
      const a = await key(e.from.key, data), b = await key(e.to.key, data);
      if (a && b) out.push({ e, from: this.id(e.from.label, a), to: this.id(e.to.label, b), fk: a, tk: b });
    }
    return out;
  }
  // Returns a list of graph ops applied, for live deltas.
  async apply(ev, graph) {
    const spec = this.mapping[ev.topic];
    if (!spec) return [];
    const ops = [], data = ev.data || {};
    if (spec.asEdge) {
      const e = spec.asEdge;
      const a = await key(e.from.key, data), b = await key(e.to.key, data);
      if (!a || !b) return ops;
      const from = this.id(e.from.label, a), to = this.id(e.to.label, b);
      if (ev.op === 'd') { graph.deleteEdge(edgeId(e.type, from, to)); return [{ op: 'del-edge' }]; }
      if (!graph.hasNode(from)) graph.upsertNode(from, e.from.label, a);
      if (!graph.hasNode(to)) graph.upsertNode(to, e.to.label, b);
      const edge = rememberRun(graph, edgeId(e.type, from, to), stamped(ev.ingest, await validTimeProps(e, data, ev.ingest), await props(e.props, data), provenanceProps(data._llm)));
      graph.upsertEdge(e.type, from, to, edge.props, { onCreate: edge.onCreate, runId: edge.lineageRun, txAt: ev.ingest?.at });
      return [{ op: 'edge' }];
    }
    if (ev.op === 'd') {
      for (const x of await this.endpoints(spec, data)) { graph.deleteEdge(edgeId(x.e.type, x.from, x.to)); ops.push({ op: 'del-edge' }); }
      for (const n of spec.nodes || []) {
        const k = await key(n.key, data);
        if (k && (n.ownsLifecycle ?? true)) { graph.deleteNode(this.id(n.label, k)); ops.push({ op: 'del-node', label: n.label, key: k }); break; }
      }
      return ops;
    }
    for (const n of spec.nodes || []) {
      const k = await key(n.key, data);
      if (!k) continue;
      const id = this.id(n.label, k), created = !graph.hasNode(id);
      const node = rememberRun(graph, id, stamped(ev.ingest, await validTimeProps(n, data, ev.ingest), await props(n.props, data), vectorProps(data), provenanceProps(data._llm)));
      graph.upsertNode(id, n.label, k, node.props, { onCreate: node.onCreate, runId: node.lineageRun, txAt: ev.ingest?.at }); ops.push({ op: 'node', label: n.label, key: k, created });
    }
    const now = await this.endpoints(spec, data);
    if (ev.op === 'u' && ev.before) { // drop edges whose endpoints moved
      const keep = new Set(now.map(x => edgeId(x.e.type, x.from, x.to)));
      for (const x of await this.endpoints(spec, ev.before)) {
        const id = edgeId(x.e.type, x.from, x.to);
        if (!keep.has(id)) { graph.deleteEdge(id); ops.push({ op: 'del-edge' }); }
      }
    }
    for (const x of now) {
      if (!graph.hasNode(x.from)) graph.upsertNode(x.from, x.e.from.label, x.fk);
      if (!graph.hasNode(x.to)) graph.upsertNode(x.to, x.e.to.label, x.tk);
      const edge = rememberRun(graph, edgeId(x.e.type, x.from, x.to), stamped(ev.ingest, await validTimeProps(x.e, data, ev.ingest), await props(x.e.props, data), provenanceProps(data._llm)));
      graph.upsertEdge(x.e.type, x.from, x.to, edge.props, { onCreate: edge.onCreate, runId: edge.lineageRun, txAt: ev.ingest?.at }); ops.push({ op: 'edge' });
    }
    return ops;
  }
  // What apply would write, without writing. `have` is the set of node ids already in the graph or planned
  // earlier in this batch. An edge whose end is not in that set is implicit: the sink would invent the node.
  async plan(ev, have) {
    const spec = this.mapping[ev.topic];
    const nodes = [], edges = [];
    if (!spec || ev.op === 'd') return { nodes, edges };
    const data = ev.data || {}, topic = ev.topic;
    if (spec.asEdge) {
      const e = spec.asEdge;
      const a = await key(e.from.key, data), b = await key(e.to.key, data);
      if (!a || !b) return { nodes, edges };
      const from = this.id(e.from.label, a), to = this.id(e.to.label, b);
      const implicitFrom = !have.has(from), implicitTo = !have.has(to);
      if (implicitFrom) have.add(from);
      if (implicitTo) have.add(to);
      edges.push({ type: e.type, from, to, topic, implicitFrom, implicitTo });
      return { nodes, edges };
    }
    for (const n of spec.nodes || []) {
      const k = await key(n.key, data);
      if (!k) continue;
      const id = this.id(n.label, k);
      nodes.push({ id, label: n.label, key: k, topic, implicit: false, props: data });
      have.add(id);
    }
    for (const x of await this.endpoints(spec, data)) {
      const implicitFrom = !have.has(x.from);
      const implicitTo = !have.has(x.to);
      if (implicitFrom) have.add(x.from);
      if (implicitTo) have.add(x.to);
      edges.push({ type: x.e.type, from: x.from, to: x.to, topic, implicitFrom, implicitTo });
    }
    return { nodes, edges };
  }
}

// DELIBERATELY WRONG: ignores keys, so every record mints a fresh node. Used only to prove tests catch it.
export class BrokenMapper extends Mapper {
  #n = 0;
  id(label, k) { return nodeId(label, `${k}#${this.#n++}`); }
}

export function makeMapper(mapping) {
  return process.env.STREAMGRAPH_MAPPER === 'broken' ? new BrokenMapper(mapping) : new Mapper(mapping);
}
