// Named drafts (branches) of the live graph. Edits land in a copy-on-write change set.
// Live rows stay untouched until an approver applies the set. Overlay reads are live plus
// those ops. Conflicts are per object and property. Markings hide what the viewer cannot see.
// DRAFT_MERGE_IMPL=wrong writes draft edits straight to live and skips conflict checks.
// test/wrong-drafts.test.js requires the drafts suite to fail in that mode.
import { createHash, randomUUID } from 'node:crypto';
import { edgeId, nodeId, parsePattern } from './graph.js';
import { REDACTED, openRecord, policyFor } from './markings.js';
import { oidcEnabled } from './auth/oidc.js';

export const DRAFT_MERGE_WRONG = () => process.env.DRAFT_MERGE_IMPL === 'wrong';

const NAME = /^[\w .:@+-]{1,80}$/;
const ACTOR = /^[\w.@+-]{1,80}$/;
const EDITOR_ROLES = new Set(['admin', 'editor', 'analyst', 'approver']);
const APPROVER_ROLES = new Set(['admin', 'approver']);
const OPEN_STATUSES = new Set(['open', 'submitted', 'sent_back']);

function fail(message, status = 400) {
  return Object.assign(new Error(message), { status, friendly: true });
}

function now() { return new Date().toISOString(); }

function stable(value) {
  if (value === undefined) return 'null';
  if (value === null || typeof value !== 'object') return JSON.stringify(value) ?? 'null';
  if (Array.isArray(value)) return `[${value.map(stable).join(',')}]`;
  return `{${Object.keys(value).sort().map(k => `${JSON.stringify(k)}:${stable(value[k])}`).join(',')}}`;
}

function same(a, b) { return stable(a) === stable(b); }

function clone(value) { return value == null ? value : JSON.parse(JSON.stringify(value)); }

function conflictId(draftId, entityId, property) {
  return createHash('sha256').update(`${draftId}\n${entityId}\n${property || ''}`).digest('hex').slice(0, 24);
}

export function allowSelfApprove(env = process.env) {
  const flag = String(env.STREAMGRAPH_DRAFT_SELF_APPROVE || '').trim().toLowerCase();
  if (flag === '1' || flag === 'true' || flag === 'yes') return true;
  if (flag === '0' || flag === 'false' || flag === 'no') return false;
  return !oidcEnabled(env);
}

function rolesOf(subject) {
  const roles = new Set();
  if (subject?.role) roles.add(String(subject.role));
  for (const role of subject?.roles || []) roles.add(String(role));
  return roles;
}

function datasetRoleOf(subject, dataset, datasetRoles) {
  if (!datasetRoles?.roleOn) return null;
  const onDataset = datasetRoles.roleOn(subject, dataset, subject?.datasetRoles);
  const onStar = datasetRoles.roleOn(subject, '*', subject?.datasetRoles);
  const onWorkspace = datasetRoles.roleOn(subject, 'workspace', subject?.datasetRoles);
  const rank = { viewer: 1, editor: 2, admin: 3, owner: 4, approver: 3 };
  return [onDataset, onStar, onWorkspace].filter(Boolean).sort((a, b) => (rank[b] || 0) - (rank[a] || 0))[0] || '';
}

export async function draftAccess(subject, dataset, { engine, datasetRoles } = {}) {
  const mapped = datasetRoleOf(subject, dataset || 'default', datasetRoles);
  if (datasetRoles?.roleOn) {
    const role = mapped || '';
    return {
      role: role || null,
      canDraft: ['editor', 'admin', 'owner', 'approver'].includes(role),
      canApprove: ['admin', 'owner', 'approver'].includes(role),
      source: 'dataset-roles',
    };
  }
  const roles = rolesOf(subject);
  if (engine && subject?.id) {
    const admin = await engine.decide({ subject, action: 'admin', entity: 'Project', env: { via: 'draft' } });
    if (admin.allow) roles.add('admin');
  }
  const canDraft = [...roles].some(role => EDITOR_ROLES.has(role));
  const canApprove = [...roles].some(role => APPROVER_ROLES.has(role));
  return { role: [...roles][0] || null, canDraft, canApprove, source: 'auth' };
}

function requireActor(actor) {
  if (!ACTOR.test(actor || '')) throw fail('actor is required');
  return actor;
}

function requireDraft(graph, id) {
  const draft = graph.getDraft(id);
  if (!draft) throw fail('draft not found', 404);
  return draft;
}

function liveNode(graph, id) { return graph.getNode(id); }
function liveEdge(graph, id) { return graph.getEdge(id); }

function snapshotEntity(graph, kind, id) {
  if (kind === 'edge') {
    const edge = liveEdge(graph, id);
    return edge ? { kind: 'edge', id: edge.id, type: edge.type, from: edge.from, to: edge.to, props: clone(edge.props) } : null;
  }
  const node = liveNode(graph, id);
  return node ? { kind: 'node', id: node.id, label: node.label, key: node.key, props: clone(node.props) } : null;
}

function firstBase(graph, draftId, entityId, kind) {
  const prior = graph.listDraftOps(draftId).find(op => op.entityId === entityId && op.base);
  if (prior) return prior.base;
  return snapshotEntity(graph, kind, entityId);
}

export function materialize(graph, draftId) {
  const nodes = new Map(graph.nodes().map(n => [n.id, { ...n, props: { ...n.props }, draft: null }]));
  const edges = new Map(graph.edges().map(e => [e.id, { ...e, props: { ...e.props }, draft: null }]));
  if (!draftId) return { nodes, edges };
  for (const op of graph.listDraftOps(draftId)) applyOpToMaps(nodes, edges, op);
  return { nodes, edges };
}

function applyOpToMaps(nodes, edges, op) {
  const payload = op.payload || {};
  switch (op.kind) {
    case 'node': {
      if (op.op === 'delete') {
        nodes.delete(op.entityId);
        for (const [id, edge] of [...edges]) if (edge.from === op.entityId || edge.to === op.entityId) edges.delete(id);
        return;
      }
      const prev = nodes.get(op.entityId);
      const props = op.op === 'set' ? { ...(prev?.props || {}), ...(payload.props || payload.properties || {}) }
        : { ...(payload.replace ? {} : (prev?.props || {})), ...(payload.props || payload.properties || {}) };
      nodes.set(op.entityId, {
        id: op.entityId,
        label: payload.label || prev?.label,
        key: payload.key || prev?.key,
        props,
        draft: prev ? (prev.draft || 'changed') : 'added',
      });
      return;
    }
    case 'edge': {
      if (op.op === 'delete') { edges.delete(op.entityId); return; }
      const prev = edges.get(op.entityId);
      const props = { ...(prev?.props || {}), ...(payload.props || payload.properties || {}) };
      edges.set(op.entityId, {
        id: op.entityId,
        type: payload.type || prev?.type,
        from: payload.from || prev?.from,
        to: payload.to || prev?.to,
        props,
        draft: prev ? (prev.draft || 'changed') : 'added',
      });
      return;
    }
    case 'merge': {
      const type = payload.linkType || 'SAME_AS';
      const from = payload.survivorId;
      const to = payload.absorbedId;
      const id = edgeId(type, from, to);
      edges.set(id, { id, type, from, to, props: { ...(payload.props || {}), merged: true }, draft: 'added' });
      if (payload.survivorProps && nodes.has(from)) {
        const node = nodes.get(from);
        nodes.set(from, { ...node, props: { ...node.props, ...payload.survivorProps }, draft: node.draft || 'changed' });
      }
      return;
    }
    case 'split': {
      const type = payload.linkType || 'SAME_AS';
      const id = payload.edgeId || edgeId(type, payload.survivorId, payload.absorbedId);
      edges.delete(id);
      if (payload.absorbedProps && payload.absorbedId) {
        const prev = nodes.get(payload.absorbedId);
        if (prev) nodes.set(payload.absorbedId, { ...prev, props: { ...prev.props, ...payload.absorbedProps }, draft: prev.draft || 'changed' });
      }
      return;
    }
    default: {
      const unexpected = op.kind;
      throw fail(`Unknown draft op ${unexpected}`);
    }
  }
}

export function overlayStore(graph, draftId, { view = 'draft' } = {}) {
  if (!draftId || view === 'live') return graph;
  const { nodes, edges } = materialize(graph, draftId);
  const over = {
    getNode(id) { const n = nodes.get(id); return n ? { id: n.id, label: n.label, key: n.key, props: n.props } : undefined; },
    getEdge(id) { const e = edges.get(id); return e ? { id: e.id, type: e.type, from: e.from, to: e.to, props: e.props } : undefined; },
    hasNode(id) { return nodes.has(id); },
    nodes(label) { return [...nodes.values()].filter(n => !label || n.label === label).map(n => ({ id: n.id, label: n.label, key: n.key, props: n.props })); },
    edges() { return [...edges.values()].map(e => ({ id: e.id, type: e.type, from: e.from, to: e.to, props: e.props })); },
    edgesTouching(id) { return [...edges.values()].filter(e => e.from === id || e.to === id).map(e => ({ id: e.id, type: e.type, from: e.from, to: e.to, props: e.props })); },
    query(pattern, limit = 100, where = []) {
      const get = (n, f) => f === 'key' ? n.key : n.props[f];
      const test = (row) => where.every(w => {
        const n = row[w.alias];
        if (!n) return false;
        const v = get(n, w.field);
        switch (w.op) {
          case '=': return v == w.value;
          case '!=': return v != w.value;
          case '>': return Number(v) > Number(w.value);
          case '<': return Number(v) < Number(w.value);
          case 'contains': return String(v ?? '').toLowerCase().includes(String(w.value).toLowerCase());
          case 'exists': return v != null && v !== '';
          default: throw new Error(`Unknown op ${w.op}`);
        }
      });
      const parts = parsePattern(pattern);
      const nodeOk = (n, p) => (!p.label || n.label === p.label) && Object.entries(p.props).every(([k, v]) => (k === 'key' ? n.key : n.props[k]) == v);
      const plain = (n) => n && { id: n.id, label: n.label, key: n.key, props: n.props };
      const plainEdge = (e) => e && { id: e.id, type: e.type, from: e.from, to: e.to, props: e.props };
      let rows = [...nodes.values()].filter(n => (!parts[0].label || n.label === parts[0].label) && nodeOk(n, parts[0])).map(n => ({ [parts[0].alias || '_0']: plain(n), __last: n }));
      for (let i = 1; i < parts.length; i += 2) {
        const rel = parts[i], np = parts[i + 1], next = [];
        for (const row of rows) {
          const touching = [...edges.values()].filter(e => (rel.dir === 'out' ? e.from : e.to) === row.__last.id && (!rel.type || e.type === rel.type));
          for (const e of touching) {
            const n = nodes.get(rel.dir === 'out' ? e.to : e.from);
            if (n && nodeOk(n, np)) next.push({ ...row, ...(rel.alias ? { [rel.alias]: plainEdge(e) } : {}), [np.alias || '_' + (i + 1)]: plain(n), __last: n });
          }
        }
        rows = next;
      }
      return rows.map(({ __last, ...r }) => r).filter(test).slice(0, limit);
    },
  };
  return new Proxy(graph, {
    get(target, prop, receiver) {
      if (Object.prototype.hasOwnProperty.call(over, prop)) return over[prop];
      const value = Reflect.get(target, prop, receiver);
      return typeof value === 'function' ? value.bind(target) : value;
    },
  });
}

function maskValue(label, property, value, props, policy) {
  const opened = openRecord({ label, props: { ...props, [property]: value } }, policy);
  if (!opened) return undefined;
  return opened.props[property];
}

function visibleEntity(graph, kind, entity, policy) {
  if (!entity) return null;
  const label = kind === 'edge' ? entity.type : entity.label;
  const opened = openRecord({ label, props: entity.props || {} }, policy);
  if (!opened) return null;
  return { ...entity, props: opened.props, redacted: opened.redacted || [] };
}

function propertyDiff(before, after) {
  const keys = new Set([...Object.keys(before || {}), ...Object.keys(after || {})]);
  const changed = [];
  for (const property of [...keys].sort()) {
    if (property.startsWith('_')) continue;
    const from = before?.[property] ?? null;
    const to = after?.[property] ?? null;
    if (!same(from, to)) changed.push({ property, from, to });
  }
  return changed;
}

export function draftDiff(graph, draftId, { policy } = {}) {
  const draft = requireDraft(graph, draftId);
  const p = policyFor(graph, policy);
  const liveNodes = new Map(graph.nodes().map(n => [n.id, n]));
  const liveEdges = new Map(graph.edges().map(e => [e.id, e]));
  const { nodes, edges } = materialize(graph, draftId);
  const added = [], removed = [], changed = [];

  const consider = (kind, id, live, next) => {
    const label = kind === 'edge' ? (next?.type || live?.type) : (next?.label || live?.label);
    const liveVis = visibleEntity(graph, kind, live, p);
    const nextVis = visibleEntity(graph, kind, next, p);
    if (live && !liveVis && next && !nextVis) return;
    if (!live && next) {
      if (!nextVis) return;
      added.push({ kind, id, label, key: next.key || null, from: next.from || null, to: next.to || null, properties: nextVis.props });
      return;
    }
    if (live && !next) {
      if (!liveVis) return;
      removed.push({ kind, id, label, key: live.key || null, from: live.from || null, to: live.to || null, properties: liveVis.props });
      return;
    }
    if (!liveVis && !nextVis) return;
    const before = live?.props || {};
    const after = next?.props || {};
    const props = propertyDiff(before, after).map(row => {
      const liveOpened = live ? openRecord({ label, props: live.props }, p) : null;
      const nextOpened = next ? openRecord({ label, props: next.props }, p) : null;
      if (live && !liveOpened) return null;
      if (next && !nextOpened) return null;
      if (liveOpened?.redacted?.includes(row.property) || nextOpened?.redacted?.includes(row.property)) {
        row.from = live ? REDACTED : null;
        row.to = next ? REDACTED : null;
      }
      return row;
    }).filter(Boolean);
    if (props.length) changed.push({ kind, id, label, key: next?.key || live?.key || null, properties: props });
  };

  for (const id of new Set([...liveNodes.keys(), ...nodes.keys()])) consider('node', id, liveNodes.get(id), nodes.get(id) && { ...nodes.get(id) });
  for (const id of new Set([...liveEdges.keys(), ...edges.keys()])) consider('edge', id, liveEdges.get(id), edges.get(id) && { ...edges.get(id) });
  return { draft, added, removed, changed, counts: { added: added.length, removed: removed.length, changed: changed.length } };
}

function liveFingerprint(graph, kind, id, property) {
  const entity = kind === 'edge' ? liveEdge(graph, id) : liveNode(graph, id);
  if (!entity) return null;
  if (!property) return kind === 'edge' ? { type: entity.type, from: entity.from, to: entity.to, props: entity.props } : { label: entity.label, key: entity.key, props: entity.props };
  return entity.props?.[property] ?? null;
}

function baseFingerprint(base, property) {
  if (!base) return null;
  if (!property) return base.props ? { label: base.label, key: base.key, type: base.type, from: base.from, to: base.to, props: base.props } : base;
  return base.props?.[property] ?? null;
}

function touchedKey(op) {
  if (op.kind === 'merge' || op.kind === 'split') {
    return {
      entityId: op.payload?.edgeId || edgeId(op.payload?.linkType || 'SAME_AS', op.payload?.survivorId, op.payload?.absorbedId),
      kind: 'edge',
      property: null,
    };
  }
  return { entityId: op.entityId, kind: op.kind === 'edge' ? 'edge' : 'node', property: op.property || null };
}

export function detectConflicts(graph, draftId) {
  if (DRAFT_MERGE_WRONG()) return [];
  const draft = requireDraft(graph, draftId);
  const previous = new Map(graph.listDraftConflicts(draftId).filter(c => c.resolved).map(c => [c.id, c]));
  const found = [];
  const seen = new Set();
  for (const op of graph.listDraftOps(draftId)) {
    const touch = touchedKey(op);
    const id = conflictId(draft.id, touch.entityId, touch.property);
    if (seen.has(id)) continue;
    seen.add(id);
    const liveNow = liveFingerprint(graph, touch.kind, touch.entityId, touch.property);
    const base = baseFingerprint(op.base, touch.property);
    let drifted = !same(liveNow, base);
    if (drifted && !touch.property && liveNow?.props && op.base?.props) {
      const keys = new Set([...Object.keys(liveNow.props), ...Object.keys(op.base.props)]);
      const touched = new Set(Object.keys(op.payload?.props || op.payload?.properties || {}));
      drifted = [...keys].some(key => touched.has(key) && !same(liveNow.props[key] ?? null, op.base.props[key] ?? null));
      if (!touched.size) drifted = !same(liveNow, base);
    }
    if (!drifted) {
      const kept = previous.get(id);
      if (kept) found.push(kept);
      continue;
    }
    const kept = previous.get(id);
    if (kept && same(kept.live, liveNow)) {
      found.push(kept);
      continue;
    }
    found.push({
      id, draftId: draft.id, entityId: touch.entityId, property: touch.property, kind: op.kind,
      live: liveNow, draft: op.payload, base: op.base, detectedAt: now(), resolved: false, resolution: null,
    });
  }
  graph.replaceDraftConflicts(draftId, found);
  return graph.listDraftConflicts(draftId);
}

function unresolved(graph, draftId) {
  return graph.listDraftConflicts(draftId).filter(c => !c.resolved);
}

function event(graph, draft, actor, action, detail) {
  return graph.appendDraftEvent({ draftId: draft.id, actor, action, detail });
}

function writeLive(graph, op, changeMeta) {
  const payload = op.payload || {};
  switch (op.kind) {
    case 'node':
      if (op.op === 'delete') return graph.deleteNode(op.entityId, { changeMeta });
      if (op.op === 'set') {
        const prev = graph.getNode(op.entityId);
        if (!prev) throw fail(`object not found: ${op.entityId}`);
        return graph.upsertNode(prev.id, prev.label, prev.key, payload.props || payload.properties || {}, { changeMeta });
      }
      return graph.upsertNode(op.entityId, payload.label, payload.key, payload.props || payload.properties || {}, { replace: payload.replace === true, changeMeta });
    case 'edge':
      if (op.op === 'delete') return graph.deleteEdge(op.entityId, { changeMeta });
      return graph.upsertEdge(payload.type, payload.from, payload.to, payload.props || payload.properties || {}, { changeMeta });
    case 'merge': {
      const type = payload.linkType || 'SAME_AS';
      if (payload.survivorProps && graph.getNode(payload.survivorId)) {
        const node = graph.getNode(payload.survivorId);
        graph.upsertNode(node.id, node.label, node.key, payload.survivorProps, { changeMeta });
      }
      return graph.upsertEdge(type, payload.survivorId, payload.absorbedId, { ...(payload.props || {}), merged: true }, { changeMeta });
    }
    case 'split': {
      const type = payload.linkType || 'SAME_AS';
      const id = payload.edgeId || edgeId(type, payload.survivorId, payload.absorbedId);
      if (payload.absorbedProps && graph.getNode(payload.absorbedId)) {
        const node = graph.getNode(payload.absorbedId);
        graph.upsertNode(node.id, node.label, node.key, payload.absorbedProps, { changeMeta });
      }
      return graph.deleteEdge(id, { changeMeta });
    }
    default: {
      const unexpected = op.kind;
      throw fail(`Unknown draft op ${unexpected}`);
    }
  }
}

export async function createDraft(graph, { name, dataset, actor, subject, engine, datasetRoles } = {}) {
  requireActor(actor);
  if (!NAME.test(name || '')) throw fail('Give the draft a short name.');
  const access = await draftAccess(subject || { id: actor, role: actor === 'owner' ? 'admin' : 'analyst' }, dataset || graph.validation?.tbox || 'default', { engine, datasetRoles });
  if (!access.canDraft) throw fail('Only editors can create a draft on this dataset.', 403);
  const row = graph.saveDraft({
    id: randomUUID(),
    name: name.trim(),
    dataset: dataset || graph.validation?.tbox || 'default',
    status: 'open',
    createdBy: actor,
    createdAt: now(),
    baseSeq: graph.maxSeq(),
    baseEpoch: graph.epoch,
  });
  event(graph, row, actor, 'create', { name: row.name, dataset: row.dataset, baseSeq: row.baseSeq });
  return row;
}

export function listDrafts(graph, query = {}) {
  return graph.listDrafts(query);
}

export function getDraft(graph, id) {
  return requireDraft(graph, id);
}

function assertEditable(draft) {
  if (!OPEN_STATUSES.has(draft.status) || draft.status === 'submitted') {
    if (draft.status === 'submitted') throw fail('This draft is waiting for review. Send it back before editing.');
    throw fail(`Draft is ${draft.status} and cannot be edited.`);
  }
}

export async function editDraft(graph, draftId, edit, { actor, subject, engine, datasetRoles } = {}) {
  requireActor(actor);
  const draft = requireDraft(graph, draftId);
  const access = await draftAccess(subject || { id: actor, role: actor === 'owner' ? 'admin' : '' }, draft.dataset, { engine, datasetRoles });
  if (!access.canDraft) throw fail('Only editors can change a draft.', 403);
  const admin = subject?.role === 'admin' || (subject?.roles || []).includes('admin') || access.role === 'admin' || access.role === 'owner';
  if (draft.createdBy !== actor && !admin) throw fail('Only the drafter or an admin can edit this draft.', 403);
  assertEditable(draft);
  const op = normalizeEdit(graph, draft, edit, actor);
  if (DRAFT_MERGE_WRONG()) {
    writeLive(graph, op, { draft: { id: draft.id, draftedBy: actor, wrong: true } });
    event(graph, draft, actor, 'edit-live', { op: op.op, kind: op.kind, entityId: op.entityId });
    return { draft, op, live: true };
  }
  const saved = graph.appendDraftOp(op);
  graph.saveDraft({ ...draft, status: draft.status === 'sent_back' ? 'open' : draft.status });
  event(graph, draft, actor, 'edit', { seq: saved.seq, kind: saved.kind, op: saved.op, entityId: saved.entityId, property: saved.property });
  return { draft: graph.getDraft(draftId), op: saved, live: false };
}

function normalizeEdit(graph, draft, edit, actor) {
  const kind = edit?.kind;
  const op = edit?.op;
  if (!kind || !op) throw fail('kind and op are required');
  let entityId = edit.entityId || edit.id;
  let property = edit.property || null;
  let payload = { ...(edit.payload || {}), ...edit };
  delete payload.kind; delete payload.op; delete payload.payload;
  let baseKind = kind === 'edge' ? 'edge' : 'node';

  switch (kind) {
    case 'node': {
      if (op === 'upsert' || op === 'add') {
        const label = edit.label || edit.type;
        const key = edit.key;
        if (!label || key == null) throw fail('label and key are required to add a node');
        entityId = entityId || nodeId(label, key);
        payload = { label, key: String(key), props: edit.props || edit.properties || {}, replace: edit.replace === true };
      } else if (op === 'set' || op === 'update') {
        if (!entityId) throw fail('id is required');
        const props = edit.props || edit.properties || {};
        if (property) payload = { props: { [property]: props[property] ?? edit.value } };
        else payload = { props };
        if (!property && Object.keys(props).length === 1) property = Object.keys(props)[0];
      } else if (op === 'delete') {
        if (!entityId) throw fail('id is required');
        payload = {};
      } else throw fail(`Unknown node op ${op}`);
      break;
    }
    case 'edge': {
      if (op === 'upsert' || op === 'add' || op === 'update' || op === 'set') {
        const type = edit.type;
        const from = edit.from;
        const to = edit.to;
        if (!type || !from || !to) throw fail('type, from, and to are required for a link');
        entityId = entityId || edgeId(type, from, to);
        payload = { type, from, to, props: edit.props || edit.properties || {} };
        if (op === 'set' || op === 'update') {
          const props = edit.props || edit.properties || {};
          if (!property && Object.keys(props).length === 1) property = Object.keys(props)[0];
        }
      } else if (op === 'delete') {
        if (!entityId && edit.type && edit.from && edit.to) entityId = edgeId(edit.type, edit.from, edit.to);
        if (!entityId) throw fail('id is required');
        payload = { type: edit.type, from: edit.from, to: edit.to };
      } else throw fail(`Unknown edge op ${op}`);
      baseKind = 'edge';
      break;
    }
    case 'merge': {
      const survivorId = edit.survivorId;
      const absorbedId = edit.absorbedId;
      if (!survivorId || !absorbedId) throw fail('survivorId and absorbedId are required');
      entityId = survivorId;
      payload = { survivorId, absorbedId, linkType: edit.linkType || 'SAME_AS', survivorProps: edit.survivorProps || null, props: edit.props || {} };
      baseKind = 'edge';
      break;
    }
    case 'split': {
      const survivorId = edit.survivorId;
      const absorbedId = edit.absorbedId;
      if (!survivorId || !absorbedId) throw fail('survivorId and absorbedId are required');
      entityId = absorbedId;
      payload = { survivorId, absorbedId, linkType: edit.linkType || 'SAME_AS', absorbedProps: edit.absorbedProps || null, edgeId: edit.edgeId || null };
      baseKind = 'edge';
      break;
    }
    default:
      throw fail(`Unknown edit kind ${kind}`);
  }

  const base = firstBase(graph, draft.id, kind === 'merge' || kind === 'split'
    ? (payload.edgeId || edgeId(payload.linkType || 'SAME_AS', payload.survivorId, payload.absorbedId))
    : entityId, baseKind);
  return {
    draftId: draft.id, kind, op: kind === 'node' && (op === 'add' || op === 'upsert') ? 'upsert' : op,
    entityId, property, payload, base, createdBy: actor, createdAt: now(),
  };
}

export async function submitDraft(graph, draftId, { actor, subject, engine, datasetRoles, comment } = {}) {
  requireActor(actor);
  const draft = requireDraft(graph, draftId);
  const access = await draftAccess(subject || { id: actor }, draft.dataset, { engine, datasetRoles });
  if (!access.canDraft) throw fail('Only editors can submit a draft.', 403);
  if (draft.status !== 'open' && draft.status !== 'sent_back') throw fail(`Draft is ${draft.status} and cannot be submitted.`);
  const conflicts = detectConflicts(graph, draftId);
  const saved = graph.saveDraft({ ...draft, status: 'submitted', submittedAt: now(), submittedBy: actor, comment: comment ?? draft.comment });
  event(graph, saved, actor, 'submit', { conflicts: conflicts.filter(c => !c.resolved).length, comment: comment || null });
  return { draft: saved, conflicts, diff: draftDiff(graph, draftId) };
}

export function reviewDraft(graph, draftId, { policy } = {}) {
  const draft = requireDraft(graph, draftId);
  const conflicts = DRAFT_MERGE_WRONG() ? [] : detectConflicts(graph, draftId);
  return {
    draft,
    diff: draftDiff(graph, draftId, { policy }),
    conflicts: maskConflicts(graph, conflicts, policy),
    ops: graph.listDraftOps(draftId),
    audit: graph.listDraftEvents({ draftId }),
  };
}

function maskConflicts(graph, conflicts, policy) {
  const p = policyFor(graph, policy);
  return conflicts.map(conflict => {
    const node = graph.getNode(conflict.entityId);
    const edge = graph.getEdge(conflict.entityId);
    const label = node?.label || edge?.type;
    if (!label) return conflict;
    const liveProps = node?.props || edge?.props || {};
    const opened = openRecord({ label, props: liveProps }, p);
    if (!opened) return { ...conflict, live: null, draft: null, base: null, hidden: true };
    if (conflict.property && opened.redacted?.includes(conflict.property)) {
      return { ...conflict, live: REDACTED, draft: REDACTED, base: REDACTED };
    }
    return conflict;
  });
}

export async function resolveConflict(graph, draftId, { conflictId: id, choice, actor, subject, engine, datasetRoles } = {}) {
  requireActor(actor);
  const draft = requireDraft(graph, draftId);
  const access = await draftAccess(subject || { id: actor }, draft.dataset, { engine, datasetRoles });
  if (!access.canDraft && !access.canApprove) throw fail('Only editors or approvers can resolve a conflict.', 403);
  if (choice !== 'mine' && choice !== 'live') throw fail('choice must be mine or live');
  const conflict = graph.listDraftConflicts(draftId).find(c => c.id === id);
  if (!conflict) throw fail('conflict not found', 404);
  if (choice === 'live') {
    const drop = graph.listDraftOps(draftId).filter(op => op.entityId === conflict.entityId && (!conflict.property || op.property === conflict.property || !op.property));
    graph.deleteDraftOps(draftId, drop.map(op => op.seq));
  } else {
    const current = snapshotEntity(graph, conflict.kind === 'edge' ? 'edge' : 'node', conflict.entityId);
    for (const op of graph.listDraftOps(draftId).filter(row => row.entityId === conflict.entityId)) {
      graph.db.prepare('UPDATE draft_ops SET base=? WHERE seq=?').run(JSON.stringify(current), op.seq);
    }
  }
  graph.resolveDraftConflict(id, choice === 'mine' ? 'keep-mine' : 'keep-live');
  graph.saveDraft({ ...draft, baseSeq: graph.maxSeq(), baseEpoch: graph.epoch });
  event(graph, draft, actor, 'resolve', { conflictId: id, choice });
  return { draft: graph.getDraft(draftId), conflicts: detectConflicts(graph, draftId) };
}

export async function approveDraft(graph, draftId, { actor, subject, engine, datasetRoles, comment, changeIds, policy } = {}) {
  requireActor(actor);
  const draft = requireDraft(graph, draftId);
  const access = await draftAccess(subject || { id: actor, role: actor === 'owner' ? 'admin' : '' }, draft.dataset, { engine, datasetRoles });
  if (!access.canApprove) throw fail('Only approvers or admins can approve a draft.', 403);
  if (draft.createdBy === actor && !allowSelfApprove()) throw fail('A drafter cannot approve their own draft.', 403);
  if (draft.status !== 'submitted') throw fail('Submit the draft before approval.');
  const conflicts = detectConflicts(graph, draftId);
  if (!DRAFT_MERGE_WRONG() && unresolved(graph, draftId).length) {
    throw fail('Resolve conflicts before approval.', 409);
  }
  const ops = graph.listDraftOps(draftId);
  const selected = Array.isArray(changeIds) && changeIds.length ? ops.filter(op => changeIds.includes(op.seq)) : ops;
  if (!selected.length) throw fail('No changes to approve.');
  const at = now();
  const changeMeta = { approval: { draftId: draft.id, draftedBy: draft.createdBy, approvedBy: actor, approvedAt: at, comment: comment || null } };
  graph.transact(() => {
    for (const op of selected) writeLive(graph, op, changeMeta);
    graph.deleteDraftOps(draftId, selected.map(op => op.seq));
  });
  const remaining = graph.listDraftOps(draftId);
  const status = remaining.length ? 'open' : 'approved';
  const saved = graph.saveDraft({
    ...draft, status, reviewedBy: actor, reviewedAt: at, comment: comment ?? draft.comment,
    baseSeq: graph.maxSeq(), baseEpoch: graph.epoch,
  });
  event(graph, saved, actor, remaining.length ? 'approve-partial' : 'approve', {
    changeIds: selected.map(op => op.seq), comment: comment || null, remaining: remaining.length, draftedBy: draft.createdBy, approvedAt: at,
  });
  return { draft: saved, applied: selected.length, remaining: remaining.length, conflicts, diff: draftDiff(graph, draftId, { policy }) };
}

export async function rejectDraft(graph, draftId, { actor, subject, engine, datasetRoles, comment } = {}) {
  requireActor(actor);
  const draft = requireDraft(graph, draftId);
  const access = await draftAccess(subject || { id: actor, role: actor === 'owner' ? 'admin' : '' }, draft.dataset, { engine, datasetRoles });
  if (!access.canApprove) throw fail('Only approvers or admins can reject a draft.', 403);
  if (!comment) throw fail('A rejection needs a comment.');
  const saved = graph.saveDraft({ ...draft, status: 'rejected', reviewedBy: actor, reviewedAt: now(), comment });
  event(graph, saved, actor, 'reject', { comment });
  return { draft: saved };
}

export async function sendBackDraft(graph, draftId, { actor, subject, engine, datasetRoles, comment } = {}) {
  requireActor(actor);
  const draft = requireDraft(graph, draftId);
  const access = await draftAccess(subject || { id: actor, role: actor === 'owner' ? 'admin' : '' }, draft.dataset, { engine, datasetRoles });
  if (!access.canApprove) throw fail('Only approvers or admins can send a draft back.', 403);
  if (!comment) throw fail('Sending a draft back needs a comment.');
  const saved = graph.saveDraft({ ...draft, status: 'sent_back', reviewedBy: actor, reviewedAt: now(), comment });
  event(graph, saved, actor, 'send-back', { comment });
  return { draft: saved };
}

export function draftGraphView(graph, draftId, { view = 'draft', policy } = {}) {
  const store = overlayStore(graph, draftId, { view });
  const p = policyFor(graph, policy);
  const marks = draftId && view !== 'live' ? materialize(graph, draftId) : null;
  const nodes = [];
  for (const node of store.nodes()) {
    const opened = openRecord(node, p);
    if (!opened) continue;
    nodes.push({
      ...node,
      props: opened.props,
      draft: marks?.nodes.get(node.id)?.draft || null,
    });
  }
  const ids = new Set(nodes.map(n => n.id));
  const edges = [];
  for (const edge of store.edges()) {
    if (!ids.has(edge.from) || !ids.has(edge.to)) continue;
    const opened = openRecord({ label: edge.type, props: edge.props }, p);
    if (!opened) continue;
    edges.push({ ...edge, props: opened.props, draft: marks?.edges.get(edge.id)?.draft || null });
  }
  return { view: draftId && view !== 'live' ? 'draft' : 'live', draftId: draftId || null, nodes, edges };
}

export function draftAudit(graph, { draftId } = {}) {
  return graph.listDraftEvents({ draftId });
}

export function overlayExploreItems(graph, items, draftId, view = 'draft') {
  if (!draftId || view === 'live') return items;
  const { mapNode, mapEdge } = exploreMaps();
  const overlay = draftGraphView(graph, draftId, { view: 'draft' });
  const byNative = new Map();
  for (const item of items || []) {
    const native = item?.sources?.[0]?.nativeId || String(item?.id || '').replace(/^sg:(node|link):/, '');
    byNative.set(native, item);
  }
  const out = [];
  for (const node of overlay.nodes) {
    const mapped = mapNode(node.id, node.label, node.key, { ...node.props, _draft: node.draft || 'draft' });
    out.push(mapped);
  }
  for (const edge of overlay.edges) {
    const mapped = mapEdge(edge.id, edge.type, { ...edge.props, _draft: edge.draft || 'draft' });
    if (mapped) out.push(mapped);
  }
  return out;
}

export async function handleDraftApi(graph, req, url, posted, who = {}) {
  const actor = who.subject?.id || who.actor?.id || posted?.actor || 'owner';
  const subject = who.subject || who.actor || { id: actor, role: actor === 'owner' ? 'admin' : '' };
  const engine = who.engine || null;
  const datasetRoles = who.datasetRoles || null;
  const policy = policyFor(graph);
  const p = url.pathname;
  const id = url.searchParams.get('id') || posted?.id || posted?.draftId;
  try {
    if ((p === '/api/drafts' || p === '/api/studio/drafts') && req.method === 'GET') {
      return { status: 200, body: { drafts: listDrafts(graph, { dataset: url.searchParams.get('dataset'), status: url.searchParams.get('status') }), access: await draftAccess(subject, url.searchParams.get('dataset') || graph.validation?.tbox || 'default', { engine, datasetRoles }), selfApprove: allowSelfApprove() } };
    }
    if ((p === '/api/drafts' || p === '/api/studio/drafts') && req.method === 'POST') {
      return { status: 200, body: { draft: await createDraft(graph, { name: posted.name, dataset: posted.dataset, actor, subject, engine, datasetRoles }) } };
    }
    if ((p === '/api/drafts/audit' || p === '/api/studio/drafts/audit') && req.method === 'GET') {
      return { status: 200, body: { audit: draftAudit(graph, { draftId: url.searchParams.get('id') }) } };
    }
    if ((p === '/api/drafts/graph' || p === '/api/studio/drafts/graph') && req.method === 'GET') {
      return { status: 200, body: draftGraphView(graph, url.searchParams.get('draft') || url.searchParams.get('id'), { view: url.searchParams.get('view') || 'draft', policy }) };
    }
    if ((p === '/api/drafts/one' || p === '/api/studio/drafts/one') && req.method === 'GET') {
      if (!id) throw fail('id is required');
      return { status: 200, body: { draft: getDraft(graph, id), ops: graph.listDraftOps(id), conflicts: graph.listDraftConflicts(id) } };
    }
    if ((p === '/api/drafts/diff' || p === '/api/studio/drafts/diff' || p === '/api/drafts/review' || p === '/api/studio/drafts/review') && req.method === 'GET') {
      if (!id) throw fail('id is required');
      return { status: 200, body: reviewDraft(graph, id, { policy }) };
    }
    if ((p === '/api/drafts/edit' || p === '/api/studio/drafts/edit') && req.method === 'POST') {
      return { status: 200, body: await editDraft(graph, posted.draftId || posted.id, posted, { actor, subject, engine, datasetRoles }) };
    }
    if ((p === '/api/drafts/submit' || p === '/api/studio/drafts/submit') && req.method === 'POST') {
      return { status: 200, body: await submitDraft(graph, posted.draftId || posted.id, { actor, subject, engine, datasetRoles, comment: posted.comment }) };
    }
    if ((p === '/api/drafts/approve' || p === '/api/studio/drafts/approve') && req.method === 'POST') {
      return { status: 200, body: await approveDraft(graph, posted.draftId || posted.id, { actor, subject, engine, datasetRoles, comment: posted.comment, changeIds: posted.changeIds, policy }) };
    }
    if ((p === '/api/drafts/reject' || p === '/api/studio/drafts/reject') && req.method === 'POST') {
      return { status: 200, body: await rejectDraft(graph, posted.draftId || posted.id, { actor, subject, engine, datasetRoles, comment: posted.comment }) };
    }
    if ((p === '/api/drafts/send-back' || p === '/api/studio/drafts/send-back') && req.method === 'POST') {
      return { status: 200, body: await sendBackDraft(graph, posted.draftId || posted.id, { actor, subject, engine, datasetRoles, comment: posted.comment }) };
    }
    if ((p === '/api/drafts/resolve' || p === '/api/studio/drafts/resolve') && req.method === 'POST') {
      return { status: 200, body: await resolveConflict(graph, posted.draftId || posted.id, { conflictId: posted.conflictId, choice: posted.choice, actor, subject, engine, datasetRoles }) };
    }
    return { status: 404, body: { error: 'not found' } };
  } catch (e) {
    return { status: e.status || 400, body: { error: e.message, conflicts: e.status === 409 ? graph.listDraftConflicts(posted?.draftId || posted?.id || id) : undefined } };
  }
}

function exploreMaps() {
  return {
    mapNode(sgId, label, key, props = {}) {
      const nowIso = new Date().toISOString();
      return {
        id: `sg:node:${sgId}`, kind: 'node', type: label || 'Unknown',
        label: String(props.name ?? props.title ?? key), properties: { ...props, key: String(key) },
        sources: [{ sourceId: 'streamgraph', nativeId: sgId, fetchedAt: nowIso }], eventTime: nowIso,
      };
    },
    mapEdge(sgEdgeId, type, props = {}) {
      const sep = `-[${type}]->`, i = sgEdgeId.indexOf(sep);
      if (i < 0) return null;
      const from = sgEdgeId.slice(0, i), to = sgEdgeId.slice(i + sep.length);
      const nowIso = new Date().toISOString();
      return {
        id: `sg:link:${sgEdgeId}`, kind: 'link', type, fromId: `sg:node:${from}`, toId: `sg:node:${to}`, directed: true,
        properties: { ...props }, sources: [{ sourceId: 'streamgraph', nativeId: sgEdgeId, fetchedAt: nowIso }], eventTime: nowIso,
      };
    },
  };
}
