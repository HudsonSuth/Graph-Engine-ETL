// Studio explorer, map, and Q&A read typed objects. Markings are applied here, on the server.
// STREAMGRAPH_APPS=wrong reads the raw graph: a marked property is returned, and the map
// ignores as-of time. test/wrong-apps.test.js requires the apps suite to fail in that mode.
import { actionCatalog, applyAction, listAudit } from './actions.js';
import { lineageOfNode } from './lineage.js';
import { REDACTED, openRecord, policyFor } from './markings.js';
import { linkSpec, listObjects, objectModel, objectRef, provenanceOf, readObject, typeSpec, typedValues } from './objects.js';
import { decide, listQueue } from './review.js';
import { asOf, normalizeDateTime } from './temporal.js';
import { listVersions } from './versions.js';

export const APPS_WRONG = () => process.env.STREAMGRAPH_APPS === 'wrong';

const GEO_PAIRS = [['lat', 'lon'], ['latitude', 'longitude']];

function modelOf(graph, tboxId) {
  const id = tboxId || graph.validation?.tbox || null;
  if (!id) return { error: 'no TBox' };
  try {
    return { id, model: objectModel(id) };
  } catch (e) {
    return { error: e.message };
  }
}

/** Date, datetime-local, or an ISO instant. Empty stays empty. Anything else is rejected by the caller. */
export function asInstant(value) {
  if (value == null || value === '') return null;
  const s = String(value).trim();
  const padded = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s) ? `${s}:00.000Z`
    : /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(s) ? `${s}.000Z`
      : s;
  return normalizeDateTime(padded);
}

export function sessionView(graph) {
  const policy = policyFor(graph);
  const loaded = modelOf(graph);
  return {
    clearance: policy.clearance || 'PUBLIC',
    tbox: loaded.id || null,
    tboxVersion: loaded.model?.version || null,
  };
}

function num(value) {
  if (value === REDACTED) return null;
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() && Number.isFinite(Number(value))) return Number(value);
  return null;
}

function geoOf(properties) {
  for (const [latName, lonName] of GEO_PAIRS) {
    const lat = num(properties?.[latName]);
    const lon = num(properties?.[lonName]);
    if (lat == null || lon == null) continue;
    if (Math.abs(lat) > 90 || Math.abs(lon) > 180) continue;
    return { lat, lon };
  }
  return null;
}

function matchesQuery(key, properties, needle) {
  if (!needle) return true;
  const parts = [key];
  for (const value of Object.values(properties || {})) {
    if (value == null || value === REDACTED) continue;
    parts.push(typeof value === 'object' ? JSON.stringify(value) : String(value));
  }
  return parts.join(' ').toLowerCase().includes(needle);
}

function rawProperties(node) {
  return { ...(node?.props || {}) };
}

export function listTypes(graph, { tboxId } = {}) {
  const loaded = modelOf(graph, tboxId);
  const session = sessionView(graph);
  if (loaded.error) return { ...session, types: [], error: loaded.error };
  const types = loaded.model.types.map(spec => {
    const listed = listObjects(graph, loaded.model, spec.name);
    const names = new Set(spec.properties.map(p => p.name));
    return {
      name: spec.name,
      count: listed.objects?.length || 0,
      geo: GEO_PAIRS.some(([lat, lon]) => names.has(lat) && names.has(lon)),
      properties: spec.properties.map(p => ({ name: p.name, type: p.type, required: p.required })),
    };
  });
  return { ...session, types };
}

export function searchObjects(graph, { type, q, property, value, tboxId } = {}) {
  const loaded = modelOf(graph, tboxId);
  if (loaded.error) return { ...sessionView(graph), objects: [], error: loaded.error };
  const policy = policyFor(graph);
  const needle = String(q || '').trim().toLowerCase();
  const names = type ? [type] : loaded.model.types.map(spec => spec.name);
  const objects = [];
  for (const name of names) {
    if (APPS_WRONG()) {
      for (const node of graph.nodes(name)) {
        const properties = rawProperties(node);
        if (property && String(properties[property]) !== String(value)) continue;
        if (!matchesQuery(node.key, properties, needle)) continue;
        objects.push({ type: name, id: node.id, key: node.key, label: properties.name || node.key, properties, provenance: provenanceOf(properties) });
      }
      continue;
    }
    const listed = listObjects(graph, loaded.model, name, { policy });
    if (listed.error) continue;
    for (const row of listed.objects) {
      const found = readObject(graph, loaded.model, name, row.id, { policy });
      if (!found.object) continue;
      const properties = found.object.properties;
      if (property && String(properties[property] ?? '') !== String(value)) continue;
      if (!matchesQuery(row.key, properties, needle)) continue;
      objects.push({
        type: name, id: row.id, key: row.key, label: properties.name && properties.name !== REDACTED ? properties.name : row.key,
        properties, provenance: found.object.provenance, redacted: found.object.redacted || [],
      });
    }
  }
  return { clearance: policy.clearance, tbox: loaded.id, objects };
}

function versionChoices(graph, objectId) {
  return listVersions(graph).map(version => {
    const member = graph.datasetMembers(version.versionId).find(row => row.kind === 'node' && row.entityId === objectId);
    return {
      versionId: version.versionId,
      createdAt: version.createdAt,
      flowId: version.flowId,
      pinned: !!version.pinned,
      tags: version.tags || [],
      contains: !!member,
      txFrom: member?.txFrom || null,
    };
  });
}

function typedLinks(model, focus, around, policy) {
  const links = [];
  for (const edge of around.edges || []) {
    if (!edge?.type || (edge.from !== focus.id && edge.to !== focus.id)) continue;
    const specLink = linkSpec(model, edge.type);
    if (!specLink) continue;
    const outgoing = edge.from === focus.id;
    const otherId = outgoing ? edge.to : edge.from;
    const other = (around.nodes || []).find(node => node.id === otherId);
    if (!other?.label) continue;
    const otherType = typeSpec(model, other.label);
    if (!otherType) continue;
    const fromLabel = outgoing ? focus.label : other.label;
    const toLabel = outgoing ? other.label : focus.label;
    if (!specLink.from.includes(fromLabel) || !specLink.to.includes(toLabel)) continue;
    const edgeOpened = openRecord({ label: edge.type, props: edge.props || {} }, policy, { path: 'objects' });
    links.push({
      type: edge.type,
      direction: outgoing ? 'out' : 'in',
      id: edge.id,
      properties: typedValues(specLink.properties, edgeOpened ? edgeOpened.props : {}),
      object: {
        type: other.label,
        id: other.id,
        key: other.key,
        properties: typedValues(otherType.properties, other.props || {}),
      },
    });
  }
  return links;
}

function auditFor(graph, objectId) {
  return listAudit(graph, { limit: 500 }).filter(row => JSON.stringify({
    parameters: row.parameters, before: row.before, after: row.after,
  }).includes(objectId));
}

function scrubBag(label, values, policy) {
  if (!values || typeof values !== 'object' || Array.isArray(values)) return values;
  const opened = openRecord({ label, props: values }, policy, { path: 'objects' });
  if (!opened) return null;
  const out = {};
  for (const [key, value] of Object.entries(values)) {
    if (key === 'marking' || key === 'property_markings') continue;
    out[key] = opened.redacted?.includes(key) || opened.props[key] === REDACTED ? REDACTED : value;
  }
  return out;
}

function scrubAudit(rows, type, policy) {
  if (APPS_WRONG()) return rows;
  return rows.map(row => {
    const parameters = row.parameters && typeof row.parameters === 'object' ? { ...row.parameters } : row.parameters;
    if (parameters && parameters.properties) parameters.properties = scrubBag(parameters.type || type, parameters.properties, policy);
    const scrubSide = side => (Array.isArray(side) ? side.map(entry => {
      if (!entry || typeof entry !== 'object') return entry;
      const label = entry.label || parameters?.type || type;
      return { ...entry, values: scrubBag(label, entry.values, policy) };
    }) : side);
    return { ...row, parameters, before: scrubSide(row.before), after: scrubSide(row.after) };
  });
}

function lineageView(graph, id) {
  const found = lineageOfNode(graph, id);
  return {
    href: `/api/lineage/node?id=${encodeURIComponent(id)}`,
    runs: (found.runs || []).map(run => ({ id: run.runId || run.id, status: run.status, startedAt: run.startedAt, endedAt: run.endedAt })),
  };
}

/**
 * One object for the explorer. `valid` and `tx` are as-of instants.
 * `version` selects a dataset version and reads the object at that version's transaction time.
 */
export function objectView(graph, { type, id, valid, tx, version, tboxId } = {}) {
  const loaded = modelOf(graph, tboxId);
  const session = sessionView(graph);
  if (loaded.error) return { ...session, error: loaded.error };
  const policy = policyFor(graph);
  const spec = typeSpec(loaded.model, type);
  if (!spec) return { ...session, code: 'unknown-type', error: `unknown type ${type}` };
  const ref = objectRef(type, id);
  if (!ref) return { ...session, code: 'not-found', error: 'type and id are required' };
  let validAt = null;
  let txAt = null;
  if (valid != null && valid !== '') {
    validAt = asInstant(valid);
    if (!validAt) return { ...session, error: 'valid is not a dateTime' };
  }
  if (tx != null && tx !== '') {
    txAt = asInstant(tx);
    if (!txAt) return { ...session, error: 'tx is not a dateTime' };
  }
  const versions = versionChoices(graph, ref.id);
  let selected = null;
  if (version) {
    selected = versions.find(row => row.versionId === version || row.tags.includes(version)) || null;
    if (!selected) return { ...session, error: 'version not found', versions };
    if (!selected.contains) {
      return { ...session, object: null, code: 'not-in-version', error: 'This object is not in that dataset version.', versions, version: selected };
    }
    if (!txAt && selected.txFrom) txAt = selected.txFrom;
  }
  const actions = actionCatalog(loaded.model).filter(action => !action.object || action.object === type);
  if (APPS_WRONG()) {
    const node = graph.getNode(ref.id);
    if (!node || node.label !== type) return { ...session, code: 'not-found', error: 'object not found', versions };
    return {
      ...session,
      object: {
        type: node.label,
        id: node.id,
        key: node.key,
        properties: rawProperties(node),
        links: [],
        provenance: provenanceOf(node.props),
        history: [],
        marking: node.props?.marking ?? null,
        redacted: [],
      },
      lineage: lineageView(graph, node.id),
      versions,
      version: selected,
      actions,
      audit: auditFor(graph, node.id),
    };
  }
  const timed = !!(validAt || txAt);
  if (!timed) {
    const found = readObject(graph, loaded.model, type, ref.id, { policy });
    if (found.error) return { ...session, ...found, versions, version: selected };
    return {
      ...session,
      object: found.object,
      lineage: lineageView(graph, ref.id),
      versions,
      version: selected,
      actions,
      audit: scrubAudit(auditFor(graph, ref.id), type, policy),
    };
  }
  const at = asOf(graph, { id: ref.id, valid: validAt, tx: txAt, policy });
  if (at.error) return { ...session, error: at.error, versions, version: selected };
  if (!at.focus || at.focus.kind === 'edge') {
    return { ...session, object: null, code: 'not-found', error: 'not found at that time', versions, version: selected };
  }
  const current = readObject(graph, loaded.model, type, ref.id, { policy });
  const properties = typedValues(spec.properties, at.focus.props || {});
  const redacted = Object.entries(properties).filter(([, value]) => value === REDACTED).map(([name]) => name);
  return {
    ...session,
    object: {
      type,
      id: at.focus.id,
      key: at.focus.key,
      properties,
      links: typedLinks(loaded.model, at.focus, at, policy),
      provenance: provenanceOf(at.focus.props || {}),
      history: current.object?.history || [],
      marking: at.focus.props?.marking ?? policy.types?.[type] ?? null,
      redacted,
      asOf: { valid: at.valid, tx: at.tx },
    },
    lineage: lineageView(graph, ref.id),
    versions,
    version: selected,
    actions,
    audit: scrubAudit(auditFor(graph, ref.id), type, policy),
  };
}

function propsAt(graph, model, node, { validAt, txAt, policy }) {
  if (APPS_WRONG()) return rawProperties(node);
  if (!validAt && !txAt) {
    const found = readObject(graph, model, node.label, node.id, { policy });
    return found.object ? found.object.properties : null;
  }
  const at = asOf(graph, { id: node.id, valid: validAt, tx: txAt, policy });
  if (!at.focus || at.focus.kind === 'edge') return null;
  const spec = typeSpec(model, node.label);
  if (!spec) return null;
  return typedValues(spec.properties, at.focus.props || {});
}

/** Objects with lat/lon (or latitude/longitude) typed properties. As-of drops a point that did not exist then. */
export function mapPoints(graph, { type, property, value, asOf: asOfAt, valid, tx, tboxId } = {}) {
  const loaded = modelOf(graph, tboxId);
  const session = sessionView(graph);
  if (loaded.error) return { ...session, points: [], error: loaded.error };
  const policy = policyFor(graph);
  let validAt = null;
  let txAt = null;
  const instant = asOfAt || valid;
  if (instant) {
    validAt = asInstant(instant);
    if (!validAt) return { ...session, error: 'asOf is not a dateTime', points: [] };
    txAt = validAt;
  }
  if (tx) {
    txAt = asInstant(tx);
    if (!txAt) return { ...session, error: 'tx is not a dateTime', points: [] };
  }
  if (APPS_WRONG()) { validAt = null; txAt = null; }
  const names = type ? [type] : loaded.model.types.map(spec => spec.name);
  const points = [];
  for (const name of names) {
    const spec = typeSpec(loaded.model, name);
    if (!spec) continue;
    const fields = new Set(spec.properties.map(prop => prop.name));
    if (!GEO_PAIRS.some(([lat, lon]) => fields.has(lat) && fields.has(lon))) continue;
    const nodes = APPS_WRONG() ? graph.nodes(name) : (listObjects(graph, loaded.model, name, { policy }).objects || []).map(row => graph.getNode(row.id)).filter(Boolean);
    for (const node of nodes) {
      const properties = propsAt(graph, loaded.model, node, { validAt, txAt, policy });
      if (!properties) continue;
      if (property && String(properties[property] ?? '') !== String(value)) continue;
      const geo = geoOf(properties);
      if (!geo) continue;
      const run = APPS_WRONG() ? (node.props?.source_run ?? null) : (provenanceOf(graph.getNode(node.id)?.props || {}).source_run);
      const labelValue = properties.name;
      points.push({
        id: node.id,
        type: name,
        key: node.key,
        label: labelValue && labelValue !== REDACTED ? labelValue : node.key,
        lat: geo.lat,
        lon: geo.lon,
        run: run || null,
      });
      if (points.length >= 2000) return { ...session, points, truncated: true, asOf: APPS_WRONG() ? null : validAt };
    }
  }
  return { ...session, points, truncated: false, asOf: APPS_WRONG() ? null : validAt };
}

/** A short answer over typed objects. Citations are object ids and the run that wrote them. */
export function answerQuestion(graph, { text, type, tboxId } = {}) {
  const found = searchObjects(graph, { q: text, type, tboxId });
  const hits = (found.objects || []).slice(0, 8);
  const citations = hits.map(row => ({ id: row.id, type: row.type, run: row.provenance?.source_run || null }));
  const lines = hits.map(row => {
    const bits = Object.entries(row.properties || {}).filter(([, value]) => value != null).map(([key, value]) => `${key} ${typeof value === 'object' ? JSON.stringify(value) : value}`);
    const run = row.provenance?.source_run;
    return `${row.type} ${row.id}${run ? ` (run ${run})` : ''}: ${bits.join(', ')}`;
  });
  return {
    clearance: found.clearance,
    tbox: found.tbox || null,
    answer: lines.length ? lines.join('\n') : 'No typed objects match.',
    citations,
    count: hits.length,
  };
}

/**
 * The existing studio question builder still compiles a pattern. The cells and the citations
 * come from the typed object read, so a marked property is not copied into the table.
 * With no TBox the rows are unchanged.
 */
export function groundRows(graph, rows) {
  const loaded = modelOf(graph);
  if (loaded.error || !loaded.model) return { rows, citations: [], hidden: 0 };
  const policy = policyFor(graph);
  const citations = [];
  let hidden = 0;
  const next = [];
  for (const row of rows || []) {
    const out = {};
    let keep = false;
    for (const [alias, node] of Object.entries(row || {})) {
      if (!node?.id || !node.label) { out[alias] = node; continue; }
      if (APPS_WRONG()) {
        citations.push({ id: node.id, type: node.label, run: node.props?.source_run || null });
        out[alias] = node;
        keep = true;
        continue;
      }
      const spec = typeSpec(loaded.model, node.label);
      if (!spec) { out[alias] = node; keep = true; continue; }
      const found = readObject(graph, loaded.model, node.label, node.id, { policy });
      if (!found.object) { hidden += 1; continue; }
      const props = { ...(node.props || {}) };
      for (const [key, value] of Object.entries(found.object.properties)) {
        if (value === REDACTED) props[key] = REDACTED;
      }
      citations.push({ id: found.object.id, type: node.label, run: found.object.provenance?.source_run || null });
      out[alias] = { ...node, props };
      keep = true;
    }
    if (keep) next.push(out);
  }
  return { rows: next, citations, hidden };
}

export function reviewQueue(graph) {
  const policy = policyFor(graph);
  return { ...sessionView(graph), proposals: listQueue(graph, { policy, status: 'pending' }) };
}

export async function reviewDecision(graph, { decision, proposalId, actor, engine, sync } = {}) {
  switch (decision) {
    case 'accept':
    case 'reject':
    case 'defer':
      return decide(graph, { decision, proposalId, actor, tboxId: graph.validation?.tbox, engine, sync, policy: policyFor(graph) });
    default: {
      const unexpected = decision;
      throw new Error(`Unknown review decision ${unexpected}`);
    }
  }
}

export async function applyAppAction(graph, request, { engine, sync } = {}) {
  return applyAction(graph, request, { tboxId: request?.tbox || graph.validation?.tbox, engine, sync });
}
