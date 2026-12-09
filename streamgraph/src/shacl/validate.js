// Write-time SHACL check for a selected TBox.
// rdf-validate-shacl (MIT, pure JS) runs the shapes that jsonld-from-schema generates.
// GraphStore writes are synchronous and these shapes have no owl:imports, so the check
// calls the validator's synchronous engine after the shapes have been parsed. The async
// validate() entry point only awaits owl:imports, which we do not use.
// Relationship domain and range are checked from the schema's x-edges list. The SHACL
// engine stays in this module, not on the graph: util.inspect follows it and that walk
// exhausts memory.
import { Parser } from 'n3';
import SHACLValidator from 'rdf-validate-shacl';
import { compileTbox } from './tbox.js';

const XSD = 'http://www.w3.org/2001/XMLSchema#';
const RDF_TYPE = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type';
const NODE = 'https://streamgraph.local/node/';

export function shaclMode(explicit, env = process.env) {
  if (env.STREAMGRAPH_SHACL === 'broken') return 'broken';
  if (env.STREAMGRAPH_SHACL === 'open') return 'open';
  const m = explicit || env.STREAMGRAPH_SHACL || 'warn';
  switch (m) {
    case 'off':
    case 'warn':
    case 'strict':
    case 'broken':
    case 'open':
      return m;
    case 'enforce':
      return 'strict';
    default:
      return 'warn';
  }
}

const engines = new Map();
/** Parsed shapes and a reusable validator for one TBox. Cached for the process. */
export async function shaclEngine(id = 'maritime') {
  let slot = engines.get(id);
  if (!slot) {
    slot = { value: null, promise: null };
    slot.promise = buildEngine(id).then(v => { slot.value = v; return v; });
    engines.set(id, slot);
  }
  return slot.promise;
}
export function shaclEngineSync(id = 'maritime') { return engines.get(id)?.value || null; }

async function buildEngine(id) {
  const tbox = await compileTbox(id);
  const parsed = [];
  for (const part of tbox.parts) parsed.push(...new Parser({ format: 'Turtle' }).parse(part.turtle));
  const validator = new SHACLValidator(parsed);
  const quads = parsed.map(q => liftQuad(validator.factory, q));
  const shapes = validator.factory.dataset(quads);
  const engine = new SHACLValidator(shapes, { factory: validator.factory });
  engine.importsLoaded = true;
  return { tbox, engine };
}

function lift(factory, term) {
  switch (term.termType) {
    case 'NamedNode': return factory.namedNode(term.value);
    case 'BlankNode': return factory.blankNode(term.value);
    case 'DefaultGraph': return factory.defaultGraph();
    case 'Literal':
      if (term.language) return factory.literal(term.value, term.language);
      if (term.datatype && term.datatype.value !== 'http://www.w3.org/2001/XMLSchema#string') return factory.literal(term.value, factory.namedNode(term.datatype.value));
      return factory.literal(term.value);
    default: {
      const unexpected = term.termType;
      throw new Error(`Cannot lift RDF term ${unexpected}`);
    }
  }
}
function liftQuad(factory, q) {
  return factory.quad(lift(factory, q.subject), lift(factory, q.predicate), lift(factory, q.object), q.graph.termType === 'DefaultGraph' ? factory.defaultGraph() : lift(factory, q.graph));
}

function nodeIri(factory, id) {
  return factory.namedNode(NODE + encodeURIComponent(String(id)));
}

function doubleOf(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  if (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value))) return String(Number(value));
  return null;
}
function integerOf(value) {
  if (typeof value === 'number' && Number.isInteger(value)) return String(value);
  if (typeof value === 'string' && /^-?\d+$/.test(value.trim())) return value.trim();
  return null;
}
function dateTimeOf(value) {
  if (typeof value !== 'string') return null;
  return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/.test(value) ? value : null;
}
function dateOf(value) {
  if (typeof value !== 'string') return null;
  return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null;
}

export function datatypeOk(spec, value) {
  if (spec.type === 'number') return doubleOf(value) != null;
  if (spec.type === 'integer') return integerOf(value) != null;
  if (spec.type === 'boolean') return typeof value === 'boolean';
  if (spec.format === 'date-time') return dateTimeOf(value) != null;
  if (spec.format === 'date') return dateOf(value) != null;
  if (spec.type === 'string') return typeof value === 'string';
  return true;
}

/** One property value as a literal, or null when the value is empty (the raw value is still emitted when the datatype does not match, so SHACL can fail it). */
function literalFor(factory, spec, value) {
  if (value == null || value === '') return null;
  if (spec.type === 'number') {
    const n = doubleOf(value);
    return factory.literal(n == null ? String(value) : n, factory.namedNode(n == null ? `${XSD}string` : `${XSD}double`));
  }
  if (spec.type === 'integer') {
    const n = integerOf(value);
    return factory.literal(n == null ? String(value) : n, factory.namedNode(n == null ? `${XSD}string` : `${XSD}integer`));
  }
  if (spec.type === 'boolean') {
    if (typeof value === 'boolean') return factory.literal(value ? 'true' : 'false', factory.namedNode(`${XSD}boolean`));
    return factory.literal(String(value), factory.namedNode(`${XSD}string`));
  }
  if (spec.format === 'date-time') {
    const d = dateTimeOf(value);
    return factory.literal(d == null ? String(value) : d, factory.namedNode(d == null ? `${XSD}string` : `${XSD}dateTime`));
  }
  if (spec.format === 'date') {
    const d = dateOf(value);
    return factory.literal(d == null ? String(value) : d, factory.namedNode(d == null ? `${XSD}string` : `${XSD}date`));
  }
  if (typeof value === 'object') return factory.literal(JSON.stringify(value), factory.namedNode(`${XSD}string`));
  return factory.literal(String(value), factory.namedNode(`${XSD}string`));
}

export function projectNode(factory, tbox, { id, label, props }) {
  const cls = tbox.classes[label];
  if (!cls) return null;
  const focus = nodeIri(factory, id);
  const quads = [factory.quad(focus, factory.namedNode(RDF_TYPE), factory.namedNode(cls.iri))];
  for (const [key, spec] of Object.entries(cls.props)) {
    if (!Object.prototype.hasOwnProperty.call(props || {}, key)) continue;
    const values = Array.isArray(props[key]) ? props[key] : [props[key]];
    for (const value of values) {
      const lit = literalFor(factory, spec, value);
      if (!lit) continue;
      quads.push(factory.quad(focus, factory.namedNode(spec.iri), lit));
    }
  }
  return { focus, dataset: factory.dataset(quads) };
}

function localName(term) {
  if (!term) return '';
  const v = term.value || '';
  const i = Math.max(v.lastIndexOf('#'), v.lastIndexOf('/'));
  return i >= 0 ? v.slice(i + 1) : v;
}

function messageOf(result) {
  const bits = (result.message || []).map(t => t.value).filter(Boolean);
  const path = localName(result.path);
  const component = localName(result.sourceConstraintComponent).replace(/ConstraintComponent$/, '');
  const value = result.value?.value;
  const head = [path, component].filter(Boolean).join(' ');
  const tail = bits.join('; ');
  const shown = [head, tail].filter(Boolean).join(': ');
  return value != null && value !== '' ? `${shown} (value ${JSON.stringify(value)})` : shown || 'violation';
}

function unknownLabel(node) {
  return {
    id: node.id,
    label: node.label,
    key: node.key,
    shape: node.label,
    path: '',
    component: 'ClassConstraint',
    message: `unknown label ${node.label}`,
    focus: '',
  };
}

/**
 * Validate one node against a compiled TBox.
 * A label that is not in the TBox is a violation, except when STREAMGRAPH_SHACL=open
 * (the test switch that ignores unknown labels and relationship ranges).
 * honorSwitch: false always applies the closed rules, so an audit is not affected by that switch.
 */
export function validateWith(engine, tbox, node, { honorSwitch = true } = {}) {
  const mode = honorSwitch ? shaclMode() : 'strict';
  if (mode === 'broken' || mode === 'off') return { ok: true, violations: [], skipped: mode };
  if (!tbox.classes[node.label]) {
    if (mode === 'open') return { ok: true, violations: [], skipped: 'unknown-label' };
    return { ok: false, violations: [unknownLabel(node)] };
  }
  const projected = projectNode(engine.factory, tbox, node);
  engine.validationEngine.violationsCount = 0;
  engine.setDataGraph(projected.dataset);
  engine.validationEngine.validateAll(engine.$data);
  const report = engine.validationEngine.getReport();
  const violations = report.results.map(result => ({
    id: node.id,
    label: node.label,
    key: node.key,
    shape: node.label,
    path: localName(result.path),
    component: localName(result.sourceConstraintComponent),
    message: messageOf(result),
    focus: result.focusNode?.value || '',
  }));
  const order = orderViolation(node);
  if (order) violations.push(order);
  return { ok: report.conforms && violations.length === 0, violations };
}

// sh:lessThanOrEquals would fail an open valid_to, because that constraint requires the other
// value to exist. The comparison runs only when both bounds are present. Datatypes stay on the
// generated shapes (xsd:dateTime).
function orderViolation(node) {
  const from = node.props?.valid_from;
  const to = node.props?.valid_to;
  if (from == null || from === '' || to == null || to === '') return null;
  const a = Date.parse(from);
  const b = Date.parse(to);
  if (!Number.isFinite(a) || !Number.isFinite(b) || a <= b) return null;
  return {
    id: node.id,
    label: node.label,
    key: node.key,
    shape: node.label,
    path: 'valid_from',
    component: 'LessThanOrEqualsConstraint',
    message: 'valid_from must be <= valid_to',
    focus: '',
  };
}

/** Domain, range and declared edge-property datatypes. An unknown relationship type is a violation unless the open switch is on. */
export function checkEdge(tbox, edge, { honorSwitch = true } = {}) {
  const mode = honorSwitch ? shaclMode() : 'strict';
  if (mode === 'broken' || mode === 'off' || !tbox.edges) return [];
  const spec = tbox.edges.get(edge.type);
  const id = edge.id || `${edge.fromLabel || '?'}-[${edge.type}]->${edge.toLabel || '?'}`;
  const base = { id, label: edge.type, key: id, shape: edge.type };
  if (!spec) {
    if (mode === 'open') return [];
    return [{ ...base, path: edge.type, component: 'UnknownRelationship', message: `unknown relationship ${edge.type}` }];
  }
  const violations = [];
  if (mode !== 'open') {
    const fromOk = spec.from.includes(edge.fromLabel);
    const toOk = spec.to.includes(edge.toLabel);
    if (!fromOk || !toOk) {
      violations.push({
        ...base,
        path: edge.type,
        component: 'RangeConstraint',
        message: `relationship ${edge.type} is not allowed from ${edge.fromLabel || '?'} to ${edge.toLabel || '?'}`,
      });
    }
  }
  for (const [key, prop] of Object.entries(spec.props || {})) {
    const value = edge.props?.[key];
    if (value == null || value === '') {
      if (prop.required) violations.push({ ...base, path: key, component: 'MinCountConstraint', message: `${key} is required` });
      continue;
    }
    if (!datatypeOk(prop, value)) {
      violations.push({ ...base, path: key, component: 'DatatypeConstraint', message: `${key} datatype (value ${JSON.stringify(value)})` });
    }
  }
  const order = orderViolation({ id, label: edge.type, key: id, props: edge.props });
  if (order) violations.push({ ...base, path: 'valid_from', component: 'LessThanOrEqualsConstraint', message: order.message });
  return violations;
}

/** Every violation on a loaded graph. `include` drops nodes that are not part of this demo's loader (wiki notes on the maritime graph). */
export async function auditGraph(graph, tboxId, { include } = {}) {
  const { tbox, engine } = await shaclEngine(tboxId);
  const keep = include || (() => true);
  const nodes = graph.nodes().filter(keep);
  const ids = new Set(nodes.map(n => n.id));
  const violations = [];
  for (const node of nodes) {
    const result = validateWith(engine, tbox, node, { honorSwitch: false });
    if (!result.ok) violations.push(...result.violations);
  }
  for (const edge of graph.edges()) {
    if (!ids.has(edge.from) || !ids.has(edge.to)) continue;
    const from = graph.getNode(edge.from);
    const to = graph.getNode(edge.to);
    violations.push(...checkEdge(tbox, { id: edge.id, type: edge.type, fromLabel: from?.label, toLabel: to?.label, props: edge.props }, { honorSwitch: false }));
  }
  return violations;
}

export async function validateNode(node, env = process.env) {
  if (shaclMode(undefined, env) === 'broken' || env.STREAMGRAPH_SHACL === 'broken') return { ok: true, violations: [], skipped: 'broken' };
  const { tbox, engine } = await shaclEngine();
  return validateWith(engine, tbox, node);
}

export function formatReport(violations) {
  return violations.map(v => `${v.label} ${v.key}: ${v.message}`).join('; ');
}

/** The fields a rejection and the warn report always carry. */
export function slimViolation(v) {
  return { id: v.id, shape: v.shape, message: v.message };
}
