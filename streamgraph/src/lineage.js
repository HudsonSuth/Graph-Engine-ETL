// Dataset lineage for one pipeline execution. The run row lives in the embedded graph store (pipeline_runs).
// Which nodes a run wrote is the provenance stamp (source_run / source_runs), not a second link table.
// provenance:false leaves those stamps off, so a node cannot be traced to a run; the run row is still kept.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { LINEAGE_WRONG } from './provenance.js';
import { recordDatasetVersion } from './versions.js';

// Same source types as SOURCES in flow.js. Listed here so this module does not import flow.js (flow.js imports beginRun).
const SOURCE_TYPES = new Set(['file', 'http', 'kafka', 'sql', 'cdc', 'documents']);

const SKIP = new Set(['baseDir', 'instance']);

function stable(v, seen) {
  if (v === null) return null;
  const t = typeof v;
  if (t === 'string' || t === 'boolean') return v;
  if (t === 'number') return Number.isFinite(v) ? v : null;
  if (t !== 'object') return null;
  if (seen.has(v)) return null;
  seen.add(v);
  if (Array.isArray(v)) return v.map(x => stable(x, seen));
  const proto = Object.getPrototypeOf(v);
  if (proto !== Object.prototype && proto !== null) return null;
  const out = {};
  for (const k of Object.keys(v).sort()) {
    if (SKIP.has(k)) continue;
    out[k] = stable(v[k], seen);
  }
  return out;
}

/** The flow definition that a rerun of the same steps hashes to. baseDir and live driver handles are not part of it.
 *  Expectations and incremental settings are part of the definition when a flow declares them.
 *  Leaving them off the object when they are absent keeps the hash of an older flow the same. */
export function canonicalFlow(flow) {
  const out = {
    id: flow?.id ?? null,
    name: flow?.name ?? null,
    kind: flow?.kind ?? null,
    provenance: typeof flow?.provenance === 'boolean' ? flow.provenance : null,
    steps: stable(flow?.steps ?? [], new WeakSet()),
    links: stable(flow?.links ?? [], new WeakSet()),
  };
  if (flow?.expectations != null) out.expectations = stable(flow.expectations, new WeakSet());
  if (flow?.incremental != null) out.incremental = stable(flow.incremental, new WeakSet());
  if (flow?.markings != null) out.markings = stable(flow.markings, new WeakSet());
  return out;
}

export function flowHash(flow) {
  return createHash('sha256').update(JSON.stringify(canonicalFlow(flow))).digest('hex');
}

export function flowIdOf(flow) {
  return flow?.id || flow?.name || null;
}

function locator(step) {
  const cfg = step.config || {};
  const ref = cfg.url ?? cfg.path ?? cfg.table ?? (Array.isArray(cfg.topics) ? cfg.topics.join(',') : null) ?? cfg.folder ?? null;
  return ref == null ? null : String(ref);
}

async function hashFile(path) {
  const buf = await readFile(path);
  return createHash('sha256').update(buf).digest('hex');
}

/** One fingerprint per source step. File sources hash the bytes. Other sources hash the locator, because the payload is not snapshotted. */
export async function fingerprintInputs(flow) {
  const base = flow?.baseDir || '.';
  const sources = (flow?.steps || []).filter(s => SOURCE_TYPES.has(s.type));
  const out = [];
  for (const step of sources) {
    const ref = locator(step);
    const vintage = step.config?.vintage ?? null;
    let fingerprint = null, fingerprintKind = 'locator';
    if (step.type === 'file' && step.config?.path) {
      try {
        fingerprint = await hashFile(resolve(base, step.config.path));
        fingerprintKind = 'content';
      } catch {
        fingerprintKind = 'missing';
      }
    } else {
      fingerprint = createHash('sha256').update(JSON.stringify({ type: step.type, ref, vintage })).digest('hex');
    }
    out.push({ step: step.id, type: step.type, ref, vintage, fingerprint, fingerprintKind });
  }
  return out;
}

export function outputTargets(flow, graph) {
  const file = graph?.file;
  const target = file && file !== ':memory:' ? file : 'embedded';
  return (flow?.steps || []).filter(s => s.type === 'graph').map(s => ({ kind: 'graph', step: s.id, target }));
}

function shaclView(graph) {
  const snap = graph?.validation?.snapshot?.();
  if (!snap) return { mode: 'off', violations: 0, rejected: 0 };
  return {
    mode: snap.mode || 'off',
    violations: Array.isArray(snap.violations) ? snap.violations.length : 0,
    rejected: snap.rejected || 0,
  };
}

function writeCounts(pipeline, graph) {
  const w = pipeline.writes || {};
  const counts = graph?.counts?.() || { nodes: 0, edges: 0 };
  return {
    nodesWritten: w.nodes || 0,
    edgesWritten: w.edges || 0,
    nodesDeleted: w.deletedNodes || 0,
    edgesDeleted: w.deletedEdges || 0,
    graphNodes: counts.nodes,
    graphEdges: counts.edges,
  };
}

/** Insert the run as `running` before any source is polled, so a throw still leaves a row to finish. */
export async function beginRun(pipeline) {
  const graph = pipeline.graph;
  const shacl = shaclView(graph);
  const run = {
    runId: pipeline.runId,
    flowId: flowIdOf(pipeline.flow),
    flowHash: flowHash(pipeline.flow),
    startedAt: new Date().toISOString(),
    endedAt: null,
    status: 'running',
    inputs: await fingerprintInputs(pipeline.flow),
    outputs: outputTargets(pipeline.flow, graph),
    counts: writeCounts(pipeline, graph),
    shacl: { mode: shacl.mode, violations: 0, rejected: 0 },
    error: null,
  };
  graph.saveRun(run);
  return { run, shacl };
}

/** Close the run. STREAMGRAPH_LINEAGE=wrong drops a failed run so the suite can prove that loss is caught. */
export function finishRun(pipeline, handle, status, err) {
  if (!handle) return null;
  if (LINEAGE_WRONG() && status === 'failed') {
    pipeline.graph.deleteRun(handle.run.runId);
    return null;
  }
  const shacl = shaclView(pipeline.graph);
  const run = {
    ...handle.run,
    status,
    endedAt: new Date().toISOString(),
    counts: writeCounts(pipeline, pipeline.graph),
    shacl: {
      mode: shacl.mode,
      violations: Math.max(0, shacl.violations - handle.shacl.violations),
      rejected: Math.max(0, shacl.rejected - handle.shacl.rejected),
    },
    error: err ? String(err.message || err).slice(0, 500) : null,
    quality: pipeline.qualityReport || null,
    watermarks: pipeline.finalWatermarks || null,
    resumedFrom: pipeline.resumedFrom || null,
  };
  pipeline.graph.saveRun(run);
  if (status === 'succeeded') recordDatasetVersion(pipeline, run);
  return run;
}

function runIdsOf(props) {
  const listed = Array.isArray(props?.source_runs) ? props.source_runs.filter(x => typeof x === 'string') : [];
  if (listed.length) return listed;
  return typeof props?.source_run === 'string' ? [props.source_run] : [];
}

function stampOf(props = {}) {
  return {
    source_step: props.source_step ?? null,
    source_type: props.source_type ?? null,
    source_ref: props.source_ref ?? null,
    source_vintage: props.source_vintage ?? null,
    source_run: props.source_run ?? null,
    source_runs: runIdsOf(props),
    ingested_at: props.ingested_at ?? null,
    last_ingested_at: props.last_ingested_at ?? null,
  };
}

/** Runs whose stamps are on this node, plus the last-writer source fields. Null node when the id is absent. */
export function lineageOfNode(graph, nodeId) {
  const node = graph.getNode(nodeId);
  if (!node) return { node: null, stamp: null, runs: [] };
  const ids = runIdsOf(node.props);
  return {
    node: { id: node.id, label: node.label, key: node.key },
    stamp: stampOf(node.props),
    runs: ids.map(id => graph.getRun(id)).filter(Boolean),
  };
}

/** The run row plus the nodes and edges currently stamped with that run. Empty lists when provenance was off. */
export function producedByRun(graph, runId) {
  const run = graph.getRun(runId);
  const nodes = graph.nodes().filter(n => runIdsOf(n.props).includes(runId)).map(n => ({ id: n.id, label: n.label, key: n.key }));
  const edges = graph.edges().filter(e => runIdsOf(e.props).includes(runId)).map(e => ({ id: e.id, type: e.type, from: e.from, to: e.to }));
  return { run: run || null, nodes, edges };
}

export function listRuns(graph, filter = {}) {
  return graph.listRuns({
    flowId: filter.flowId || null,
    flowHash: filter.flowHash || null,
    status: filter.status || null,
  });
}
