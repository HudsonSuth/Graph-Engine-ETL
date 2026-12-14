// Object and property markings. A local clearance string decides what a read may return.
// There is no login and no OAuth. Unknown markings are hidden. DEMO_ONLY is left out of
// non-demo exports. STREAMGRAPH_MARKINGS=wrong leaks a marked property on the object read
// and lets DEMO_ONLY into a non-demo export. test/wrong-markings.test.js requires that to fail.
import { loadTboxSchema } from './shacl/tbox.js';

export const REDACTED = '[redacted]';
export const MARKING_PROP = 'marking';
export const PROPERTY_MARKINGS_PROP = 'property_markings';

export const MARKINGS_WRONG = () => process.env.STREAMGRAPH_MARKINGS === 'wrong';

const BUILTINS = [
  { id: 'PUBLIC', rank: 0, compartment: false },
  { id: 'INTERNAL', rank: 1, compartment: false },
  { id: 'PII', rank: 2, compartment: false },
  { id: 'DEMO_ONLY', compartment: true, export: 'demo' },
];

function plain(value) {
  return value != null && typeof value === 'object' && !Array.isArray(value) ? value : null;
}

function blockOf(source) {
  if (!source) return {};
  if (plain(source.markings)) return source.markings;
  if (plain(source['x-markings'])) return source['x-markings'];
  return source;
}

function nestProperties(value) {
  const out = {};
  const body = plain(value);
  if (!body) return out;
  for (const [key, item] of Object.entries(body)) {
    if (typeof item === 'string' && key.includes('.')) {
      const dot = key.indexOf('.');
      const type = key.slice(0, dot);
      const name = key.slice(dot + 1);
      out[type] = { ...(out[type] || {}), [name]: item };
    } else if (plain(item)) {
      const fields = {};
      for (const [name, mark] of Object.entries(item)) if (typeof mark === 'string') fields[name] = mark;
      out[key] = { ...(out[key] || {}), ...fields };
    }
  }
  return out;
}

function typeMap(value) {
  const out = {};
  const body = plain(value);
  if (!body) return out;
  for (const [key, mark] of Object.entries(body)) if (typeof mark === 'string' && mark) out[key] = mark;
  return out;
}

function catalogEntry(raw) {
  if (!raw || typeof raw.id !== 'string' || !raw.id) return null;
  if (raw.id === 'DEMO_ONLY' || raw.export === 'demo' || raw.compartment === true && raw.rank == null) {
    return { id: raw.id, compartment: true, export: raw.export === 'demo' || raw.id === 'DEMO_ONLY' ? 'demo' : null, rank: null };
  }
  if (Number.isInteger(raw.rank)) return { id: raw.id, compartment: false, export: null, rank: raw.rank };
  return { id: raw.id, compartment: true, export: raw.export === 'demo' ? 'demo' : null, rank: null };
}

/** A compiled policy. Builtins always exist. User-defined ids are added from the flow or the TBox. */
export function compilePolicy(input = {}) {
  if (input?.compiled) return input;
  const fromSchema = blockOf(input.schema);
  const fromFlow = blockOf(input.flow);
  const direct = blockOf(input);
  const catalog = {};
  for (const row of BUILTINS) catalog[row.id] = { ...row };
  for (const row of [...(fromSchema.catalog || []), ...(fromFlow.catalog || []), ...(direct.catalog || [])]) {
    const entry = catalogEntry(row);
    if (!entry || BUILTINS.some(b => b.id === entry.id)) continue;
    catalog[entry.id] = entry;
  }
  const types = { ...typeMap(fromSchema.types), ...typeMap(fromFlow.types), ...typeMap(direct.types) };
  const properties = nestProperties(fromSchema.properties);
  for (const [type, fields] of Object.entries(nestProperties(fromFlow.properties))) properties[type] = { ...(properties[type] || {}), ...fields };
  for (const [type, fields] of Object.entries(nestProperties(direct.properties))) properties[type] = { ...(properties[type] || {}), ...fields };
  const clearance = input.clearance ?? fromFlow.clearance ?? fromSchema.clearance ?? direct.clearance ?? 'PUBLIC';
  const tokens = clearance == null || clearance === ''
    ? []
    : String(clearance).split(',').map(s => s.trim()).filter(Boolean);
  let hierarchyRank = -1;
  for (const token of tokens) {
    const spec = catalog[token];
    if (spec && !spec.compartment && spec.rank > hierarchyRank) hierarchyRank = spec.rank;
  }
  return {
    compiled: true,
    clearance: clearance == null ? 'PUBLIC' : String(clearance),
    tokens,
    hierarchyRank,
    catalog,
    catalogList: Object.values(catalog).filter(entry => !BUILTINS.some(builtin => builtin.id === entry.id)),
    types,
    properties,
  };
}

/** The policy on the graph, an override, or the default PUBLIC clearance. */
export function policyFor(graph, override) {
  if (override?.compiled) return override;
  if (!override && graph?.markings?.compiled) return graph.markings;
  const base = graph?.markings?.compiled ? graph.markings : null;
  return compilePolicy({
    flow: override?.flow,
    schema: override?.schema,
    catalog: override?.catalog || base?.catalogList,
    types: override?.types || base?.types,
    properties: override?.properties || base?.properties,
    clearance: override?.clearance ?? base?.clearance ?? process.env.STREAMGRAPH_CLEARANCE ?? 'PUBLIC',
  });
}

/** Attach flow and TBox markings to the graph. A graph with neither keeps the policy it already has. */
export function bindMarkings(graph, flow, { clearance, schema = null } = {}) {
  if (!graph) return null;
  let tbox = schema;
  if (!tbox && graph.validation?.tbox) {
    try { tbox = loadTboxSchema(graph.validation.tbox); }
    catch { tbox = null; }
  }
  const declared = plain(flow?.markings) || plain(tbox?.['x-markings']);
  if (!declared && clearance == null) return graph.markings || null;
  graph.markings = compilePolicy({
    flow,
    schema: tbox,
    clearance: clearance ?? flow?.markings?.clearance ?? graph.markings?.clearance ?? process.env.STREAMGRAPH_CLEARANCE ?? 'PUBLIC',
  });
  return graph.markings;
}

export function parsePropertyMarkings(value) {
  if (plain(value)) return { ...value };
  if (typeof value !== 'string' || !value) return {};
  try {
    const parsed = JSON.parse(value);
    return plain(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function propertyMarkingsJson(map) {
  const keys = Object.keys(map || {}).sort();
  if (!keys.length) return null;
  const out = {};
  for (const key of keys) out[key] = map[key];
  return JSON.stringify(out);
}

function marksOf(value) {
  if (value == null || value === '') return [];
  if (Array.isArray(value)) return value.flatMap(marksOf);
  return String(value).split('+').map(s => s.trim()).filter(Boolean);
}

export function canSeeMark(id, policy) {
  const spec = policy?.catalog?.[id];
  if (!spec) return false;
  if (spec.compartment) return policy.tokens.includes(id);
  return spec.rank <= policy.hierarchyRank;
}

export function isExportRestricted(id, policy) {
  if (id === 'DEMO_ONLY') return true;
  return policy?.catalog?.[id]?.export === 'demo';
}

function recordLabel(record) {
  return record?.label || record?.type || null;
}

function recordProps(record) {
  if (plain(record?.props)) return record.props;
  if (plain(record?.properties)) return record.properties;
  return {};
}

function objectMarks(label, props, policy) {
  const instance = marksOf(props?.[MARKING_PROP]);
  if (instance.length) return instance;
  return marksOf(policy?.types?.[label]);
}

function propertyMark(label, name, props, policy) {
  const own = parsePropertyMarkings(props?.[PROPERTY_MARKINGS_PROP]);
  if (typeof own[name] === 'string' && own[name]) return own[name];
  const fromType = policy?.properties?.[label]?.[name];
  return typeof fromType === 'string' && fromType ? fromType : null;
}

function exportStrips(mark, opts, policy) {
  if (opts.path !== 'export' || opts.demo === true) return false;
  if (MARKINGS_WRONG() && opts.path === 'export') return false;
  return marksOf(mark).some(id => isExportRestricted(id, policy));
}

/**
 * Copy type and instance markings onto a node so history, dataset versions, and sinks keep them.
 * Returns the same object when nothing changes.
 */
export function stampMarkings(label, props, policy) {
  if (!policy?.compiled) return props || {};
  const src = props || {};
  const instance = marksOf(src[MARKING_PROP]);
  const typeMark = policy.types?.[label] || null;
  const effective = instance.length ? instance.join('+') : (typeMark || null);
  const own = parsePropertyMarkings(src[PROPERTY_MARKINGS_PROP]);
  const merged = { ...(policy.properties?.[label] || {}), ...own };
  const encoded = propertyMarkingsJson(merged);
  const next = { ...src };
  if (effective) next[MARKING_PROP] = effective;
  if (encoded) next[PROPERTY_MARKINGS_PROP] = encoded;
  if (JSON.stringify(next) === JSON.stringify(src)) return src;
  return next;
}

/** Put marking props back after a mask so a sink still carries them for an external reader. */
export function carryMarkings(masked, raw) {
  if (!raw || (raw[MARKING_PROP] == null && raw[PROPERTY_MARKINGS_PROP] == null)) return masked;
  const out = { ...(masked || {}) };
  if (raw[MARKING_PROP] != null) out[MARKING_PROP] = raw[MARKING_PROP];
  if (raw[PROPERTY_MARKINGS_PROP] != null) {
    out[PROPERTY_MARKINGS_PROP] = typeof raw[PROPERTY_MARKINGS_PROP] === 'string'
      ? raw[PROPERTY_MARKINGS_PROP]
      : propertyMarkingsJson(parsePropertyMarkings(raw[PROPERTY_MARKINGS_PROP]));
  }
  return out;
}

/**
 * One record as this clearance may see it. Null means the whole object is hidden.
 * `props` is the original object when nothing was redacted.
 */
export function openRecord(record, policy, opts = {}) {
  if (!record) return null;
  const p = policy?.compiled ? policy : compilePolicy(policy || {});
  const label = recordLabel(record);
  const props = recordProps(record);
  const marks = objectMarks(label, props, p);
  if (marks.some(id => !canSeeMark(id, p))) return null;
  if (marks.some(id => exportStrips(id, opts, p))) return null;
  if (MARKINGS_WRONG() && opts.path === 'objects') return { props, redacted: [], label };
  const redacted = [];
  let changed = false;
  const out = { ...props };
  for (const name of Object.keys(props)) {
    if (name === MARKING_PROP || name === PROPERTY_MARKINGS_PROP || name.startsWith('_')) continue;
    const mark = propertyMark(label, name, props, p);
    if (!mark) continue;
    const hidden = !canSeeMark(mark, p) || exportStrips(mark, opts, p);
    if (!hidden) continue;
    if (out[name] !== REDACTED) changed = true;
    out[name] = REDACTED;
    redacted.push(name);
  }
  return { props: changed ? out : props, redacted, label };
}

function screenVersion(view, policy) {
  if (!view) return view;
  const opened = openRecord(view, policy, { path: 'asof' });
  if (!opened) return null;
  if (opened.props === view.props) return view;
  return { ...view, props: opened.props };
}

/** As-of payload with hidden objects removed and marked properties redacted. */
export function screenAsOf(result, policy) {
  if (!result || result.error || !result.focus) return result;
  const focus = screenVersion(result.focus, policy);
  if (!focus) return { ...result, focus: null, nodes: [], edges: [] };
  if (result.focus.kind === 'edge') {
    for (const end of [result.focus.from, result.focus.to]) {
      const node = result.nodes.find(n => n.id === end);
      if (node && !screenVersion(node, policy)) return { ...result, focus: null, nodes: [], edges: [] };
    }
  }
  let same = focus === result.focus;
  const nodes = [];
  for (const node of result.nodes) {
    const screened = screenVersion(node, policy);
    if (!screened) { same = false; continue; }
    if (screened !== node) same = false;
    nodes.push(screened.id === focus.id ? focus : screened);
  }
  const ids = new Set(nodes.map(n => n.id));
  const edges = [];
  for (const edge of result.edges) {
    if ((edge.from && !ids.has(edge.from)) || (edge.to && !ids.has(edge.to))) { same = false; continue; }
    const screened = screenVersion(edge, policy);
    if (!screened) { same = false; continue; }
    if (screened !== edge) same = false;
    edges.push(screened);
  }
  if (same && nodes.length === result.nodes.length && edges.length === result.edges.length) return result;
  return { ...result, focus, nodes, edges };
}

function exploreProps(item) {
  if (plain(item?.properties)) return item.properties;
  if (plain(item?.props)) return item.props;
  return {};
}

/** Explore and MCP items. The same array comes back when nothing is marked. */
export function filterExploreItems(items, policy, opts = {}) {
  if (!Array.isArray(items)) return items;
  const p = policy?.compiled ? policy : compilePolicy(policy || { clearance: 'PUBLIC' });
  const path = opts.path || 'explore';
  const hidden = new Set();
  const hiddenItems = new Set();
  const replaced = new Map();
  for (const item of items) {
    if (!item || item.kind === 'link') continue;
    if (item.kind !== 'node' && !item.properties && !item.props) continue;
    const opened = openRecord({ id: item.id, label: item.label || item.type, type: item.type, props: exploreProps(item) }, p, { path });
    if (!opened) { hiddenItems.add(item); if (item.id) hidden.add(item.id); continue; }
    if (opened.props !== exploreProps(item)) replaced.set(item, opened.props);
  }
  if (!hidden.size && !hiddenItems.size && !replaced.size) return items;
  const out = [];
  for (const item of items) {
    if (!item || hiddenItems.has(item)) continue;
    if (item.kind === 'link') {
      if (hidden.has(item.fromId) || hidden.has(item.toId)) continue;
      const opened = openRecord({ label: item.type, props: exploreProps(item) }, p, { path });
      if (!opened) continue;
      if (opened.props === exploreProps(item)) out.push(item);
      else out.push({ ...item, properties: opened.props });
      continue;
    }
    if (item.id && hidden.has(item.id)) continue;
    const next = replaced.get(item);
    if (!next) { out.push(item); continue; }
    if (item.properties) out.push({ ...item, properties: next });
    else out.push({ ...item, props: next });
  }
  return out;
}

function copyNode(node, props) {
  if (props === node.props) return node;
  return { ...node, props };
}

/** Drop DEMO_ONLY data from a non-demo export, and anything this clearance cannot open. */
export function guardExport(nodes, edges, { demo = false, policy } = {}) {
  const p = policy?.compiled ? policy : compilePolicy(policy || { clearance: 'PUBLIC' });
  const opts = { path: 'export', demo: demo === true };
  const hidden = new Set();
  const kept = [];
  let changed = false;
  for (const node of nodes || []) {
    const opened = openRecord(node, p, opts);
    if (!opened) { hidden.add(node.id); changed = true; continue; }
    const copy = copyNode(node, opened.props);
    if (copy !== node) changed = true;
    kept.push(copy);
  }
  const keptEdges = [];
  for (const edge of edges || []) {
    if (hidden.has(edge.from) || hidden.has(edge.to)) { changed = true; continue; }
    const opened = openRecord({ ...edge, label: edge.type }, p, opts);
    if (!opened) { changed = true; continue; }
    if (opened.props !== edge.props) { changed = true; keptEdges.push({ ...edge, props: opened.props }); }
    else keptEdges.push(edge);
  }
  if (!changed) return { nodes: nodes || [], edges: edges || [] };
  return { nodes: kept, edges: keptEdges };
}

/** Query rows whose nodes are `{ label, props }`. A row that loses a node is dropped. */
export function guardExportRows(rows, opts = {}) {
  const out = [];
  for (const row of rows || []) {
    let drop = false;
    const next = {};
    for (const [key, value] of Object.entries(row || {})) {
      if (value?.label && value?.props) {
        const kept = guardExport([value], [], opts).nodes;
        if (!kept.length) { drop = true; break; }
        next[key] = kept[0];
      } else next[key] = value;
    }
    if (!drop) out.push(next);
  }
  return out;
}

/** Read-adapter wrapper. Neo4j, AllegroGraph, and a merged adapter share this filter. */
export function wrapMarkedRead(adapter, policy, path = 'sparql') {
  const p = policy?.compiled ? policy : compilePolicy(policy || { clearance: 'PUBLIC' });
  const keep = node => {
    if (!node) return null;
    const opened = openRecord(node, p, { path });
    if (!opened) return null;
    if (opened.props === node.props) return node;
    return { ...node, props: opened.props };
  };
  return new Proxy(adapter, {
    get(target, prop, recv) {
      if (prop === 'substringSearch' || prop === 'keywordCandidates' || prop === 'nodeDetails') {
        return async (...args) => {
          const list = await target[prop](...args);
          if (!Array.isArray(list)) return list;
          const next = list.map(keep).filter(Boolean);
          if (next.length === list.length && next.every((node, i) => node === list[i])) return list;
          return next;
        };
      }
      if (prop === 'getNode') return async (...args) => keep(await target.getNode(...args));
      if (prop === 'edges') {
        return async (...args) => {
          const list = await target.edges(...args);
          if (!Array.isArray(list)) return list;
          const next = [];
          let same = true;
          for (const edge of list) {
            const from = edge.fromNode ? keep(edge.fromNode) : true;
            const to = edge.toNode ? keep(edge.toNode) : true;
            if (!from || !to) { same = false; continue; }
            const opened = openRecord({ ...edge, label: edge.type }, p, { path });
            if (!opened) { same = false; continue; }
            if (opened.props !== edge.props) { same = false; next.push({ ...edge, props: opened.props }); }
            else next.push(edge);
          }
          if (same && next.length === list.length) return list;
          return next;
        };
      }
      const value = Reflect.get(target, prop, recv);
      return typeof value === 'function' ? value.bind(target) : value;
    },
  });
}
