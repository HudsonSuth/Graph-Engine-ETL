// RDF terms for the optional AllegroGraph sidecar.
// Node, type, field and relationship IRIs match the N3 export in explore/server/rdf.js
// (`urn:streamgraph:node:`, `type:`, `field:`, `rel:`). When a batch carries a TBox id, the sink
// also asserts that TBox's class and property IRIs (https://streamgraph.local/kb/<pack>#…).
// Provenance props from the geo ingest stamp (source_*, ingested_at, last_ingested_at) are ordinary
// fields under urn:streamgraph:field:, so a later read sees the same names the graph store writes.
import N3 from 'n3';

const { Writer, DataFactory } = N3;
const { namedNode, literal, quad } = DataFactory;

export const NS = 'urn:streamgraph:';
export const RDF_TYPE = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type';
export const XSD = 'http://www.w3.org/2001/XMLSchema#';
export const FROM = `${NS}from`;
export const TO = `${NS}to`;
export const EDGE_TYPE = `${NS}edgeType`;
export const REL_PRED = `${NS}rel`;
export const TYPE_NS_MARK = `${NS}type:`;
export const FIELD_NS_MARK = `${NS}field:`;

export const PROVENANCE_PROPS = Object.freeze([
  'source_step', 'source_type', 'source_ref', 'source_vintage', 'ingested_at', 'last_ingested_at',
  'source_run', 'source_runs',
]);

// schema.org datatype properties. OWL-Time hasBeginning / hasEnd point at Instant nodes, so they
// are not used for these literal bounds. Transaction time stays in the SQLite version row.
export const TEMPORAL_PREDICATES = Object.freeze({
  valid_from: 'https://schema.org/validFrom',
  valid_to: 'https://schema.org/validThrough',
});

const DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;

const enc = s => encodeURIComponent(String(s)).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase());

export const nodeIri = (label, key) => `${NS}node:${enc(label)}:${enc(key)}`;
export const typeIri = label => `${NS}type:${enc(label)}`;
export const fieldIri = name => `${NS}field:${enc(name)}`;
export const relIri = type => `${NS}rel:${enc(type)}`;
export const edgeIri = (fromLabel, fromKey, type, toLabel, toKey) =>
  `${NS}edge:${enc(fromLabel)}:${enc(fromKey)}:${enc(type)}:${enc(toLabel)}:${enc(toKey)}`;

const TYPE_PREFIX = TYPE_NS_MARK;

/** Labels encoded in urn:streamgraph:type: IRIs. Other rdf:type values (TBox classes) are not labels. */
export function labelsFromTypes(typeIris) {
  const out = [];
  for (const iri of typeIris || []) {
    const s = String(iri || '');
    if (!s.startsWith(TYPE_PREFIX)) continue;
    try { out.push(decodeURIComponent(s.slice(TYPE_PREFIX.length))); }
    catch { out.push(s.slice(TYPE_PREFIX.length)); }
  }
  return out;
}

export function fieldName(predicate) {
  const p = `${NS}field:`;
  const s = String(predicate || '');
  if (!s.startsWith(p)) return null;
  try { return decodeURIComponent(s.slice(p.length)); }
  catch { return s.slice(p.length); }
}

/** SPARQL string literal. User text is placed only through this function, never concatenated raw. */
export function sparqlLiteral(value) {
  const escaped = String(value)
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/\t/g, '\\t')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
  return `"${escaped}"`;
}

/**
 * Comments and quoted literals removed, so an update keyword hiding inside user text is not an update.
 * An unclosed literal is refused: it could hide the rest of the query from the keyword check.
 */
export function stripSparqlLiterals(input) {
  const s = String(input ?? '');
  let out = '';
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '<') {
      const next = s[i + 1];
      if (!next || next === '=' || /\s/.test(next) || next === '?' || next === '(' || /[0-9]/.test(next)) {
        out += c;
        i++;
        continue;
      }
      const j = s.indexOf('>', i + 1);
      if (j < 0) throw Object.assign(new Error('SPARQL IRI is not closed'), { code: 'sparql_syntax' });
      out += s.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if (c === '#') {
      while (i < s.length && s[i] !== '\n') i++;
      out += ' ';
      continue;
    }
    if (c === '"' || c === "'") {
      const triple = s.startsWith(c + c + c, i);
      const q = triple ? c + c + c : c;
      i += q.length;
      while (i < s.length && !s.startsWith(q, i)) {
        if (s[i] === '\\') {
          if (i + 1 >= s.length) throw Object.assign(new Error('SPARQL literal is not closed'), { code: 'sparql_syntax' });
          i += 2;
          continue;
        }
        i++;
      }
      if (!s.startsWith(q, i)) throw Object.assign(new Error('SPARQL literal is not closed'), { code: 'sparql_syntax' });
      i += q.length;
      out += '""';
      continue;
    }
    out += c;
    i++;
  }
  return out;
}

const UPDATE = /\b(INSERT|DELETE|LOAD|CLEAR|DROP|CREATE|COPY|MOVE|ADD|SERVICE|WITH)\b/i;

/** Read adapter gate. SELECT, ASK, CONSTRUCT and DESCRIBE only. Update keywords outside literals are refused. */
export function assertReadOnlySparql(sparql) {
  const text = String(sparql ?? '');
  const stripped = stripSparqlLiterals(text);
  if (UPDATE.test(stripped) || !/^\s*(SELECT|ASK|CONSTRUCT|DESCRIBE)\b/i.test(stripped)) {
    throw Object.assign(new Error('SPARQL graph retrieval refuses an update'), { code: 'sparql_write' });
  }
  return text;
}

const SINK_FORBIDDEN = /\b(LOAD|CLEAR|DROP|CREATE|COPY|MOVE|ADD|SERVICE)\b/i;

/** Sink writes are SPARQL Update (INSERT / DELETE) only. LOAD, CLEAR, DROP and the rest are refused. */
export function assertSinkUpdate(sparql) {
  const text = String(sparql ?? '');
  const stripped = stripSparqlLiterals(text);
  if (SINK_FORBIDDEN.test(stripped) || !/\b(INSERT|DELETE)\b/.test(stripped)) {
    throw Object.assign(new Error('AllegroGraph sink refuses this SPARQL update'), { code: 'sparql_forbidden_update' });
  }
  return text;
}

export function isScalar(v) {
  if (v == null) return false;
  if (typeof v === 'string' || typeof v === 'boolean') return true;
  return typeof v === 'number' && Number.isFinite(v);
}

export function literalOf(v, name) {
  if (typeof v === 'boolean') return literal(v ? 'true' : 'false', namedNode(XSD + 'boolean'));
  if (typeof v === 'number') return literal(String(v), namedNode(XSD + (Number.isInteger(v) ? 'integer' : 'double')));
  if ((name === 'valid_from' || name === 'valid_to') && typeof v === 'string' && DATE_TIME.test(v)) {
    return literal(v, namedNode(XSD + 'dateTime'));
  }
  return literal(String(v));
}

export function quadsToNt(quads) {
  const writer = new Writer({ format: 'N-Triples' });
  writer.addQuads(quads);
  return new Promise((resolve, reject) => writer.end((err, text) => (err ? reject(err) : resolve(text))));
}

const q = (s, p, o) => quad(typeof s === 'string' ? namedNode(s) : s, typeof p === 'string' ? namedNode(p) : p, o);

/** One triple per scalar. A list of scalars (source_runs) becomes one triple per entry, in order. */
function writeFields(out, subject, name, value, mapped) {
  if (name === '_key' || name === '_sg_run') return;
  const values = Array.isArray(value) ? value.filter(isScalar) : (isScalar(value) ? [value] : []);
  const preds = new Set([fieldIri(name)]);
  if (mapped) preds.add(mapped);
  if (TEMPORAL_PREDICATES[name]) preds.add(TEMPORAL_PREDICATES[name]);
  for (const item of values) {
    const lit = literalOf(item, name);
    for (const pred of preds) out.push(q(subject, pred, lit));
  }
}

/**
 * Triples for one node. `key` sets urn:streamgraph:field:_key (the sink always passes it; a read fixture can omit it).
 * `classIri` / `propIris` add the TBox vocabulary beside the urn:streamgraph: export vocabulary.
 */
export function nodeQuads({ iri, labels, props, key, run, classIri, propIris } = {}) {
  const id = iri || nodeIri(labels?.[0] || 'Node', key ?? '');
  const out = [];
  for (const label of labels || []) out.push(q(id, RDF_TYPE, namedNode(typeIri(label))));
  if (classIri) out.push(q(id, RDF_TYPE, namedNode(classIri)));
  if (key != null) out.push(q(id, fieldIri('_key'), literalOf(key)));
  else if (isScalar(props?._key)) out.push(q(id, fieldIri('_key'), literalOf(props._key)));
  if (run != null) out.push(q(id, fieldIri('_sg_run'), literalOf(Math.trunc(Number(run)))));
  for (const [name, value] of Object.entries(props || {})) writeFields(out, id, name, value, propIris?.[name]);
  return out;
}

/** Directed edge: a reified resource plus one triple per relationship IRI (export rel, and the TBox IRI when known). */
export function edgeQuads({ type, from, to, props, run, relIris } = {}) {
  const fromId = nodeIri(from.label, from.key);
  const toId = nodeIri(to.label, to.key);
  const id = edgeIri(from.label, from.key, type, to.label, to.key);
  const rels = [...new Set([relIri(type), ...(relIris || [])])];
  const out = [
    q(id, FROM, namedNode(fromId)),
    q(id, TO, namedNode(toId)),
    q(id, EDGE_TYPE, literalOf(String(type))),
  ];
  for (const rel of rels) {
    out.push(q(fromId, rel, namedNode(toId)));
    out.push(q(id, REL_PRED, namedNode(rel)));
  }
  if (run != null) out.push(q(id, fieldIri('_sg_run'), literalOf(Math.trunc(Number(run)))));
  for (const [name, value] of Object.entries(props || {})) writeFields(out, id, name, value);
  return { id, fromId, toId, rels, quads: out };
}

const IRI_SAFE = /^(?:https?:\/\/|urn:)[^\s<>"{}|\\^`]*$/;

/** Ids that came back from a previous SELECT. Refuses anything that could break out of `<...>`. */
export function assertSafeIri(iri) {
  const s = String(iri || '');
  if (!IRI_SAFE.test(s)) throw Object.assign(new Error('SPARQL graph retrieval refused a node id'), { code: 'bad_iri' });
  return s;
}
