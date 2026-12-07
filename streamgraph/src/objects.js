// Typed objects are a view of the SQLite working graph. The types come from the TBox
// the ingest check already uses (ontology/<id>.schema.json). There is no second store.
import { nodeId } from './graph.js';
import { MARKING_PROP, openRecord, policyFor } from './markings.js';
import { loadTboxSchema, tboxVersion } from './shacl/tbox.js';

function asList(value) {
  if (Array.isArray(value)) return value.map(String);
  if (value == null) return [];
  return [String(value)];
}

function cardinalityOf(spec, required) {
  if (spec?.type === 'array') {
    const minItems = Number.isInteger(spec.minItems) && spec.minItems >= 0 ? spec.minItems : 0;
    const min = required ? Math.max(1, minItems) : minItems;
    const max = Number.isInteger(spec.maxItems) && spec.maxItems >= 0 ? spec.maxItems : null;
    return { min, max };
  }
  return { min: required ? 1 : 0, max: 1 };
}

function propertySpec(name, spec, required) {
  const item = spec?.type === 'array' ? (spec.items || {}) : (spec || {});
  return {
    name,
    type: spec?.type || null,
    itemType: spec?.type === 'array' ? (item.type || null) : null,
    format: item.format || null,
    required: !!required,
    cardinality: cardinalityOf(spec || {}, !!required),
    minLength: item.minLength ?? null,
    minimum: item.minimum ?? null,
    maximum: item.maximum ?? null,
    enum: Array.isArray(item.enum) ? [...item.enum] : null,
    description: typeof spec?.description === 'string' ? spec.description : '',
  };
}

/** Link types declared in x-edges. The same type listed twice is one link, the way the TBox index merges it. */
export function linkTypes(schema) {
  const map = new Map();
  const list = Array.isArray(schema?.['x-edges']) ? schema['x-edges'] : [];
  for (const edge of list) {
    if (!edge || typeof edge.type !== 'string') continue;
    const from = asList(edge.from);
    const to = asList(edge.to);
    const prev = map.get(edge.type);
    const properties = Object.entries(edge.props || {}).map(([name, spec]) => propertySpec(name, spec, !!spec?.required));
    if (!prev) {
      map.set(edge.type, {
        type: edge.type, from, to,
        description: typeof edge.description === 'string' ? edge.description : '',
        cardinality: { min: 0, max: null },
        properties,
      });
    } else {
      prev.from = [...new Set([...prev.from, ...from])];
      prev.to = [...new Set([...prev.to, ...to])];
      const seen = new Set(prev.properties.map(p => p.name));
      for (const prop of properties) if (!seen.has(prop.name)) prev.properties.push(prop);
      if (!prev.description && edge.description) prev.description = edge.description;
    }
  }
  return [...map.values()];
}

/**
 * Object types for one TBox. Properties keep required, type, and cardinality from the JSON Schema.
 * Links are the x-edges whose domain or range is that type. Unknown labels are not types.
 */
export function objectModel(id, schema = loadTboxSchema(id)) {
  const links = linkTypes(schema);
  const types = Object.keys(schema?.$defs || {}).sort().map(name => {
    const def = schema.$defs[name] || {};
    const required = new Set(Array.isArray(def.required) ? def.required : []);
    const properties = Object.entries(def.properties || {}).map(([key, spec]) => propertySpec(key, spec, required.has(key)));
    return {
      name,
      title: def.title || name,
      description: typeof def.description === 'string' ? def.description : '',
      properties,
      outgoing: links.filter(l => l.from.includes(name)).map(l => ({ type: l.type, to: l.to, cardinality: l.cardinality, properties: l.properties })),
      incoming: links.filter(l => l.to.includes(name)).map(l => ({ type: l.type, from: l.from, cardinality: l.cardinality, properties: l.properties })),
    };
  });
  return { id, version: tboxVersion(schema), types, links };
}

export function typeSpec(model, name) {
  return model.types.find(t => t.name === name) || null;
}

export function linkSpec(model, name) {
  return model.links.find(l => l.type === name) || null;
}

/** `id` may be the business key or the graph id `Type:key`. */
export function objectRef(type, id) {
  if (typeof type !== 'string' || !type || typeof id !== 'string' || !id) return null;
  if (id.startsWith(`${type}:`)) return { type, id, key: id.slice(type.length + 1) };
  return { type, id: nodeId(type, id), key: id };
}

export function typedValues(properties, props) {
  const out = {};
  for (const prop of properties || []) {
    const present = !!props && Object.prototype.hasOwnProperty.call(props, prop.name);
    out[prop.name] = present ? props[prop.name] : null;
  }
  return out;
}

export function provenanceOf(props = {}) {
  const listed = Array.isArray(props.source_runs) ? props.source_runs.filter(x => typeof x === 'string') : [];
  return {
    source_step: props.source_step ?? null,
    source_type: props.source_type ?? null,
    source_ref: props.source_ref ?? null,
    source_vintage: props.source_vintage ?? null,
    source_run: props.source_run ?? null,
    source_runs: listed.length ? listed : (typeof props.source_run === 'string' ? [props.source_run] : []),
    ingested_at: props.ingested_at ?? null,
    last_ingested_at: props.last_ingested_at ?? null,
  };
}

function historyRow(properties, props, clock) {
  return {
    valid_from: props?.valid_from ?? null,
    valid_to: props?.valid_to ?? null,
    tx_from: clock.tx_from,
    tx_to: clock.tx_to,
    run_id: clock.run_id ?? null,
    current: !!clock.current,
    properties: typedValues(properties, props),
  };
}

/**
 * One object. An unknown type and a node whose label is not that type fail closed.
 * Links that the TBox does not allow between the two types are left out.
 */
function seenProps(record, policy) {
  const opened = openRecord(record, policy, { path: 'objects' });
  if (!opened) return null;
  return opened;
}

function markedHistory(spec, props, clock, policy, label) {
  const opened = seenProps({ label, props: props || {} }, policy);
  const values = opened ? opened.props : {};
  const row = historyRow(spec.properties, values, clock);
  if (!opened) {
    for (const prop of spec.properties) row.properties[prop.name] = null;
    row.redacted = spec.properties.map(prop => prop.name);
  } else if (opened.redacted?.length) row.redacted = opened.redacted;
  return row;
}

export function readObject(graph, model, type, id, opts = {}) {
  const spec = typeSpec(model, type);
  if (!spec) return { object: null, code: 'unknown-type', error: `unknown type ${type}` };
  const ref = objectRef(type, id);
  if (!ref) return { object: null, code: 'not-found', error: 'type and id are required' };
  const node = graph.getNode(ref.id);
  if (!node || node.label !== type) return { object: null, code: 'not-found', error: `object not found: ${type} ${id}` };
  const policy = policyFor(graph, opts.policy);
  const opened = seenProps(node, policy);
  if (!opened) return { object: null, code: 'marked', error: 'object is not visible at this clearance' };
  const props = opened.props;
  const links = [];
  for (const edge of graph.edgesTouching(node.id)) {
    const outgoing = edge.from === node.id;
    const otherId = outgoing ? edge.to : edge.from;
    const other = graph.getNode(otherId);
    const specLink = linkSpec(model, edge.type);
    if (!specLink || !other) continue;
    const fromLabel = outgoing ? node.label : other.label;
    const toLabel = outgoing ? other.label : node.label;
    if (!specLink.from.includes(fromLabel) || !specLink.to.includes(toLabel)) continue;
    const otherType = typeSpec(model, other.label);
    if (!otherType) continue;
    const otherOpened = seenProps(other, policy);
    if (!otherOpened) continue;
    const edgeOpened = seenProps({ label: edge.type, props: edge.props }, policy);
    links.push({
      type: edge.type,
      direction: outgoing ? 'out' : 'in',
      id: edge.id,
      properties: typedValues(specLink.properties, edgeOpened ? edgeOpened.props : {}),
      object: { type: other.label, id: other.id, key: other.key, properties: typedValues(otherType.properties, otherOpened.props) },
    });
  }
  const past = graph.versions(node.id).map(v => markedHistory(spec, v.props, {
    tx_from: v.tx_from, tx_to: v.tx_to, run_id: v.run_id, current: false,
  }, policy, node.label));
  const clock = graph.currentClock(node.id);
  const history = [...past, markedHistory(spec, props, {
    tx_from: clock?.tx_from || props.ingested_at || props.last_ingested_at || null,
    tx_to: null,
    run_id: clock?.run_id || props.source_run || null,
    current: true,
  }, policy, node.label)];
  return {
    object: {
      type: node.label,
      id: node.id,
      key: node.key,
      properties: typedValues(spec.properties, props),
      marking: props[MARKING_PROP] ?? policy.types?.[node.label] ?? null,
      redacted: opened.redacted || [],
      links,
      provenance: provenanceOf(node.props),
      history,
    },
  };
}

export function listObjects(graph, model, type, opts = {}) {
  const spec = typeSpec(model, type);
  if (!spec) return { objects: [], code: 'unknown-type', error: `unknown type ${type}` };
  const policy = policyFor(graph, opts.policy);
  const objects = [];
  for (const node of graph.nodes(type)) {
    if (!seenProps(node, policy)) continue;
    objects.push({ type: node.label, id: node.id, key: node.key });
  }
  return { objects };
}

