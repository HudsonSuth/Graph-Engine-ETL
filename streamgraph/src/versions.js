// Dataset versions on the pipeline run log.
// A version id is the SHA-256 of the flow hash, the input fingerprints, the source cursors, and the TBox
// id and version. A successful run that was not blocked mints it. The same id is reused: the new run is
// appended, and the member list is left as the first run wrote it. Members point at temporal_current
// (while that fact is still current) or temporal_versions (after a later write archives it). Props stay
// in those rows.
//
// STREAMGRAPH_VERSIONS=wrong: DELIBERATELY WRONG (the version id ignores input fingerprints, and restore
// deletes temporal_versions). test/wrong-versions.test.js requires the versions suite to fail.
import { createHash, randomUUID } from 'node:crypto';
import { loadTboxSchema, tboxVersion } from './shacl/tbox.js';
import { TX_NOISE, contentKey } from './temporal.js';

export const VERSIONS_WRONG = () => process.env.STREAMGRAPH_VERSIONS === 'wrong';

const TAG = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;

function runIdsOf(props) {
  const listed = Array.isArray(props?.source_runs) ? props.source_runs.filter(x => typeof x === 'string') : [];
  if (listed.length) return listed;
  return typeof props?.source_run === 'string' ? [props.source_run] : [];
}

function stableJson(v) {
  if (v === undefined) return 'null';
  if (v === null || typeof v !== 'object') return JSON.stringify(v) ?? 'null';
  if (Array.isArray(v)) return `[${v.map(stableJson).join(',')}]`;
  const keys = Object.keys(v).sort();
  return `{${keys.map(k => `${JSON.stringify(k)}:${stableJson(v[k])}`).join(',')}}`;
}

export function canonicalInputs(inputs) {
  return (inputs || []).map(i => ({
    step: i.step,
    type: i.type,
    ref: i.ref ?? null,
    vintage: i.vintage ?? null,
    fingerprint: VERSIONS_WRONG() ? null : (i.fingerprint ?? null),
    fingerprintKind: i.fingerprintKind ?? null,
  })).sort((a, b) => String(a.step).localeCompare(String(b.step)));
}

export function canonicalCursors(cursors) {
  if (!cursors || typeof cursors !== 'object' || Array.isArray(cursors)) return {};
  const out = {};
  for (const key of Object.keys(cursors).sort()) {
    const c = cursors[key];
    if (!c || typeof c !== 'object' || Array.isArray(c)) continue;
    out[key] = {
      kind: c.kind ?? null,
      value: c.value ?? null,
      field: c.field ?? null,
      etag: c.etag ?? null,
      lastModified: c.lastModified ?? null,
    };
  }
  return out;
}

function tboxMaterial(graph) {
  const id = graph?.validation?.tbox || null;
  if (!id) return { id: null, version: null };
  return { id, version: tboxVersion(loadTboxSchema(id)) };
}

/** Content-addressed id. Fingerprints, cursors, the flow hash, and the TBox all move it. */
export function datasetVersionId({ flowHash, inputs, cursors, tbox }) {
  const body = {
    flowHash: flowHash || null,
    inputs: canonicalInputs(inputs),
    cursors: canonicalCursors(cursors),
    tbox: { id: tbox?.id ?? null, version: tbox?.version ?? null },
  };
  return createHash('sha256').update(JSON.stringify(body)).digest('hex');
}

export function datasetRetention(flow) {
  const r = flow?.retention?.datasetVersions;
  if (!r || typeof r !== 'object' || Array.isArray(r) || r.enabled !== true) return { enabled: false, keep: null, maxAgeDays: null };
  const keep = Number.isInteger(r.keep) && r.keep >= 0 ? r.keep : null;
  const maxAgeDays = typeof r.maxAgeDays === 'number' && Number.isFinite(r.maxAgeDays) && r.maxAgeDays >= 0 ? r.maxAgeDays : null;
  return { enabled: true, keep, maxAgeDays };
}

function datasetOf(flow, flowId) {
  return typeof flow?.dataset === 'string' && flow.dataset ? flow.dataset : (flowId || null);
}

function chainRunIds(graph, run) {
  const origin = run.resumedFrom || run.runId;
  const ids = [];
  for (const row of graph.listRuns({ flowId: run.flowId })) {
    if (row.runId === origin || row.resumedFrom === origin || row.runId === run.runId) ids.push(row.runId);
  }
  if (run.runId && !ids.includes(run.runId)) ids.push(run.runId);
  return ids;
}

function txOf(graph, id, props) {
  return graph.currentClock(id)?.tx_from || props?.ingested_at || props?.last_ingested_at || '1970-01-01T00:00:00.000Z';
}

function readRow(graph, kind, id) {
  switch (kind) {
    case 'node': return graph.getNode(id);
    case 'edge': return graph.getEdge(id);
    default: {
      const unexpected = kind;
      throw new Error(`Unknown member kind ${unexpected}`);
    }
  }
}

/** Current nodes and edges this flow's version contains. `graph` scope is the whole store (provenance off). */
export function snapshotMembers(graph, flowId, provenanceOff) {
  const runs = new Set(graph.listRuns({ flowId }).map(r => r.runId));
  const take = props => provenanceOff || runIdsOf(props).some(id => runs.has(id));
  const edges = graph.edges().filter(e => take(e.props));
  const nodeIds = new Set();
  for (const n of graph.nodes()) if (take(n.props)) nodeIds.add(n.id);
  for (const e of edges) { nodeIds.add(e.from); nodeIds.add(e.to); }
  const members = [];
  for (const id of [...nodeIds].sort()) {
    const node = graph.getNode(id);
    if (!node) continue;
    members.push({ kind: 'node', entityId: id, txFrom: txOf(graph, id, node.props) });
  }
  for (const e of edges.sort((a, b) => a.id.localeCompare(b.id))) {
    members.push({ kind: 'edge', entityId: e.id, txFrom: txOf(graph, e.id, e.props) });
  }
  return members;
}

/** The bitemporal row a member names. Current clock wins while tx_from still matches; otherwise the history row. */
export function resolveMember(graph, member) {
  const clock = graph.currentClock(member.entityId);
  if (clock && clock.tx_from === member.txFrom) {
    const row = readRow(graph, member.kind, member.entityId);
    if (row) return { ...row, kind: member.kind, tx_from: clock.tx_from, tx_to: null, seq: null, current: true, run_id: clock.run_id ?? null };
  }
  const past = graph.versionByTx(member.entityId, member.txFrom);
  if (!past || past.kind !== member.kind) return null;
  return past;
}

function toView(kind, row) {
  switch (kind) {
    case 'node': return { kind, id: row.id, label: row.label, key: row.key, props: row.props || {} };
    case 'edge': return { kind, id: row.id, type: row.type, from: row.from, to: row.to, props: row.props || {} };
    default: {
      const unexpected = kind;
      throw new Error(`Unknown member kind ${unexpected}`);
    }
  }
}

function viewsFromMembers(graph, members) {
  const nodes = new Map(), edges = new Map();
  for (const member of members) {
    const row = resolveMember(graph, member);
    if (!row) continue;
    const view = toView(member.kind, row);
    switch (member.kind) {
      case 'node': nodes.set(view.id, view); break;
      case 'edge': edges.set(view.id, view); break;
      default: {
        const unexpected = member.kind;
        throw new Error(`Unknown member kind ${unexpected}`);
      }
    }
  }
  return { nodes, edges };
}

function currentViews(graph, version) {
  return viewsFromMembers(graph, snapshotMembers(graph, version.flowId, version.scope === 'graph'));
}

function versionViews(graph, versionId) {
  return viewsFromMembers(graph, graph.datasetMembers(versionId));
}

function summary(view) {
  switch (view.kind) {
    case 'node': return { id: view.id, label: view.label, key: view.key };
    case 'edge': return { id: view.id, type: view.type, from: view.from, to: view.to };
    default: {
      const unexpected = view.kind;
      throw new Error(`Unknown member kind ${unexpected}`);
    }
  }
}

function propertyChanges(fromProps, toProps) {
  const keys = new Set([...Object.keys(fromProps || {}), ...Object.keys(toProps || {})]);
  const out = [];
  for (const property of [...keys].sort()) {
    if (TX_NOISE.has(property)) continue;
    if (stableJson(fromProps?.[property]) === stableJson(toProps?.[property])) continue;
    out.push({ property, from: fromProps?.[property] ?? null, to: toProps?.[property] ?? null });
  }
  return out;
}

function classify(left, right) {
  const added = [], removed = [], changed = [];
  const ids = new Set([...left.keys(), ...right.keys()]);
  for (const id of [...ids].sort()) {
    const a = left.get(id), b = right.get(id);
    if (a && !b) removed.push(summary(a));
    else if (!a && b) added.push(summary(b));
    else if (contentKey(a.props) !== contentKey(b.props)) changed.push({ ...summary(b), properties: propertyChanges(a.props, b.props) });
  }
  return { added, removed, changed };
}

function diffMaps(left, right) {
  return { nodes: classify(left.nodes, right.nodes), edges: classify(left.edges, right.edges) };
}

/** Mint or reuse the version for a succeeded run. Failed, blocked, and interrupted runs return null. */
export function recordDatasetVersion(pipeline, run) {
  if (!run || run.status !== 'succeeded') return null;
  if (run.quality?.blocked || run.quality?.status === 'block') return null;
  const graph = pipeline.graph;
  const tbox = tboxMaterial(graph);
  const versionId = datasetVersionId({ flowHash: run.flowHash, inputs: run.inputs, cursors: run.watermarks, tbox });
  const chain = chainRunIds(graph, run);
  if (graph.getDatasetVersion(versionId)) {
    graph.appendVersionRuns(versionId, chain);
    return graph.getDatasetVersion(versionId);
  }
  const scope = pipeline.flow?.provenance === false ? 'graph' : 'flow';
  const members = snapshotMembers(graph, run.flowId, scope === 'graph');
  const prior = run.flowId ? graph.latestDatasetVersion(run.flowId) : null;
  graph.insertDatasetVersion({
    versionId,
    flowId: run.flowId,
    dataset: datasetOf(pipeline.flow, run.flowId),
    flowHash: run.flowHash,
    tbox,
    inputs: canonicalInputs(run.inputs),
    cursors: canonicalCursors(run.watermarks),
    parentId: prior?.versionId && prior.versionId !== versionId ? prior.versionId : null,
    runIds: chain,
    counts: {
      ...(run.counts || {}),
      versionNodes: members.filter(m => m.kind === 'node').length,
      versionEdges: members.filter(m => m.kind === 'edge').length,
    },
    quality: run.quality || null,
    shacl: run.shacl || { mode: 'off', violations: 0, rejected: 0 },
    outputs: run.outputs || [],
    scope,
    createdAt: new Date().toISOString(),
    pinned: false,
  }, members);
  const policy = datasetRetention(pipeline.flow);
  if (policy.enabled) pruneDatasetVersions(graph, policy);
  return graph.getDatasetVersion(versionId);
}

export function listVersions(graph, filter = {}) {
  return graph.listDatasetVersions({ flowId: filter.flowId || null, dataset: filter.dataset || null });
}

function memberRef(graph, member) {
  const row = resolveMember(graph, member);
  const ref = { kind: member.kind, id: member.entityId, txFrom: member.txFrom, seq: row?.seq ?? null, current: !!row?.current };
  if (!row) return ref;
  switch (member.kind) {
    case 'node': return { ...ref, label: row.label, key: row.key };
    case 'edge': return { ...ref, type: row.type, from: row.from, to: row.to };
    default: {
      const unexpected = member.kind;
      throw new Error(`Unknown member kind ${unexpected}`);
    }
  }
}

export function showVersion(graph, versionId) {
  const version = graph.getDatasetVersion(versionId);
  if (!version) return null;
  const members = graph.datasetMembers(versionId).map(m => memberRef(graph, m));
  return { ...version, members };
}

export function resolveVersion(graph, ref, flowId = null) {
  if (!ref) return null;
  const byId = graph.getDatasetVersion(ref);
  if (byId) return byId;
  const tags = graph.findDatasetVersionTags(ref, flowId);
  if (tags.length > 1) {
    const which = tags.map(t => t.flowId).join(', ');
    throw new Error(`tag ${ref} is on more than one flow (${which}); pass --flow`);
  }
  if (tags.length === 1) return graph.getDatasetVersion(tags[0].versionId);
  return null;
}

export function diffVersions(graph, leftId, rightId) {
  const left = graph.getDatasetVersion(leftId);
  const right = graph.getDatasetVersion(rightId);
  if (!left) throw new Error(`version not found: ${leftId}`);
  if (!right) throw new Error(`version not found: ${rightId}`);
  const body = diffMaps(versionViews(graph, left.versionId), versionViews(graph, right.versionId));
  return { left: left.versionId, right: right.versionId, ...body };
}

export function pinVersion(graph, ref, { tag, flowId } = {}) {
  const version = resolveVersion(graph, ref, flowId);
  if (!version) throw new Error(`version not found: ${ref}`);
  if (tag != null) {
    if (typeof tag !== 'string' || !TAG.test(tag)) throw new Error('tag must be 1-64 letters, numbers, dots, underscores, or dashes');
    graph.saveDatasetVersionTag({ flowId: version.flowId, tag, versionId: version.versionId });
  }
  graph.setDatasetVersionPinned(version.versionId, true);
  return graph.getDatasetVersion(version.versionId);
}

/**
 * Drop unpinned version metadata. The newest version of a flow stays. Pinned versions stay.
 * Temporal rows and pipeline runs are not deleted. `enabled: false` (the default) deletes nothing.
 */
export function pruneDatasetVersions(graph, policy, now = Date.now()) {
  if (!policy?.enabled) return { enabled: false, pruned: [] };
  const pruned = [];
  const byFlow = new Map();
  for (const version of graph.listDatasetVersions()) {
    const key = version.flowId || '';
    (byFlow.get(key) ?? byFlow.set(key, []).get(key)).push(version);
  }
  const maxAgeMs = policy.maxAgeDays == null ? null : policy.maxAgeDays * 86400000;
  for (const group of byFlow.values()) {
    const newest = group[group.length - 1];
    const historical = group.filter(v => v.versionId !== newest.versionId && !v.pinned);
    const doomed = new Set();
    if (policy.keep != null) {
      const drop = historical.slice(0, Math.max(0, historical.length - policy.keep));
      for (const v of drop) doomed.add(v.versionId);
    }
    if (maxAgeMs != null) {
      for (const v of historical) {
        const created = Date.parse(v.createdAt);
        if (Number.isFinite(created) && now - created > maxAgeMs) doomed.add(v.versionId);
      }
    }
    const ids = [...doomed];
    graph.deleteDatasetVersions(ids);
    pruned.push(...ids);
  }
  return { enabled: true, pruned };
}

function planRestore(graph, version) {
  const target = versionViews(graph, version.versionId);
  const current = currentViews(graph, version);
  return { target, current, ...diffMaps(current, target) };
}

/**
 * Make the current graph match a version. Writes go through replace and delete, so the change log
 * (and any sync-out cycle passed as `sync`) carries them. History rows are kept. A dry run only
 * reports the plan. The restore itself is a pipeline run with `restoreOf` set to this version.
 */
export async function restoreVersion(graph, ref, { dryRun = false, sync = null, flowId = null } = {}) {
  const version = resolveVersion(graph, ref, flowId);
  if (!version) throw new Error(`version not found: ${ref}`);
  const plan = planRestore(graph, version);
  const body = { versionId: version.versionId, dryRun: !!dryRun, nodes: plan.nodes, edges: plan.edges };
  if (dryRun) return { ...body, runId: null };
  const txAt = new Date().toISOString();
  const runId = randomUUID();
  const removedEdges = new Set(plan.edges.removed.map(e => e.id));
  const removedNodes = new Set(plan.nodes.removed.map(n => n.id));
  const writeNodes = new Set([...plan.nodes.added.map(n => n.id), ...plan.nodes.changed.map(n => n.id)]);
  const writeEdges = new Set([...plan.edges.added.map(e => e.id), ...plan.edges.changed.map(e => e.id)]);
  for (const id of removedEdges) graph.deleteEdge(id);
  for (const id of removedNodes) graph.deleteNode(id);
  for (const id of writeNodes) {
    const row = plan.target.nodes.get(id);
    if (row) graph.replaceNode(row.id, row.label, row.key, row.props, { runId, txAt });
  }
  for (const id of writeEdges) {
    const row = plan.target.edges.get(id);
    if (row) graph.replaceEdge(row.type, row.from, row.to, row.props, { runId, txAt });
  }
  const counts = graph.counts();
  graph.saveRun({
    runId,
    flowId: version.flowId,
    flowHash: version.flowHash,
    startedAt: txAt,
    endedAt: txAt,
    status: 'succeeded',
    inputs: [{ step: 'restore', type: 'restore', ref: version.versionId, vintage: null, fingerprint: version.versionId, fingerprintKind: 'version' }],
    outputs: [{ kind: 'graph', step: 'restore', target: graph.file && graph.file !== ':memory:' ? graph.file : 'embedded' }],
    counts: {
      nodesWritten: writeNodes.size,
      edgesWritten: writeEdges.size,
      nodesDeleted: removedNodes.size,
      edgesDeleted: removedEdges.size,
      graphNodes: counts.nodes,
      graphEdges: counts.edges,
    },
    shacl: { mode: graph.validation?.mode || version.shacl?.mode || 'off', violations: 0, rejected: 0 },
    error: null,
    quality: { status: 'pass', blocked: false, results: [], summary: `restore ${version.versionId}` },
    watermarks: null,
    resumedFrom: null,
    restoreOf: version.versionId,
  });
  graph.appendVersionRuns(version.versionId, [runId]);
  if (sync?.cycle) await sync.cycle();
  if (VERSIONS_WRONG()) graph.db.exec('DELETE FROM temporal_versions');
  return { ...body, dryRun: false, runId };
}
