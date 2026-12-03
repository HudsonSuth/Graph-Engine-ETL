// Write-time SHACL check for the maritime TBox.
// rdf-validate-shacl (MIT, pure JS) runs the shapes that jsonld-from-schema generates.
// GraphStore.upsertNode is synchronous and these shapes have no owl:imports, so the check
// calls the validator's synchronous engine after the shapes have been parsed. The async
// validate() entry point only awaits owl:imports, which we do not use.
import { Parser } from 'n3';
import SHACLValidator from 'rdf-validate-shacl';
import { compileTbox } from './tbox.js';

const XSD = 'http://www.w3.org/2001/XMLSchema#';
const RDF_TYPE = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type';
const NODE = 'https://streamgraph.local/node/';

export function shaclMode(explicit, env = process.env) {
  if (env.STREAMGRAPH_SHACL === 'broken') return 'broken';
  const m = explicit || env.STREAMGRAPH_SHACL || 'warn';
  switch (m) {
    case 'off':
    case 'warn':
    case 'enforce':
    case 'broken':
      return m;
    default:
      return 'warn';
  }
}

let ready;
let readyValue;
/** Parsed shapes and a reusable validator. Cached for the process. The engine stays in this module, not on the graph. */
export async function shaclEngine() {
  if (!readyValue) readyValue = await (ready ||= buildEngine());
  return readyValue;
}
export function shaclEngineSync() { return readyValue || null; }

async function buildEngine() {
  const tbox = await compileTbox();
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

/** One property value as a literal, or null when the datatype does not match (the raw value is still emitted so SHACL can fail it). */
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
  if (spec.format === 'date-time') {
    const d = dateTimeOf(value);
    return factory.literal(d == null ? String(value) : d, factory.namedNode(d == null ? `${XSD}string` : `${XSD}dateTime`));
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

/**
 * Validate one node. Unknown labels conform (the TBox is not closed over every demo type).
 * STREAMGRAPH_SHACL=broken accepts every node and returns no violations.
 */
export async function validateNode(node, env = process.env) {
  if (shaclMode(undefined, env) === 'broken' || env.STREAMGRAPH_SHACL === 'broken') return { ok: true, violations: [], skipped: 'broken' };
  const { tbox, engine } = await shaclEngine();
  return validateWith(engine, tbox, node);
}

export function validateWith(engine, tbox, node) {
  if (!tbox.classes[node.label]) return { ok: true, violations: [], skipped: 'unknown-label' };
  const projected = projectNode(engine.factory, tbox, node);
  engine.validationEngine.violationsCount = 0;
  engine.setDataGraph(projected.dataset);
  engine.validationEngine.validateAll(engine.$data);
  const report = engine.validationEngine.getReport();
  const violations = report.results.map(result => ({
    id: node.id,
    label: node.label,
    key: node.key,
    path: localName(result.path),
    component: localName(result.sourceConstraintComponent),
    message: messageOf(result),
    focus: result.focusNode?.value || '',
  }));
  return { ok: report.conforms && violations.length === 0, violations };
}

export function formatReport(violations) {
  return violations.map(v => `${v.label} ${v.key}: ${v.message}`).join('; ');
}
