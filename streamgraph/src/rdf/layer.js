// RDF layer on top of the existing JSON-LD paths.
// Wiki vaults already expand JSON-LD to N-Quads (src/wiki/rdf.js). jsonld-from-schema annotates
// TBox instances and emits canonical N-Quads. Explore export already writes Turtle / N-Triples
// and a compacted JSON-LD view. This module is the in-process triple form of the SQLite graph:
// the same urn:streamgraph: IRIs as src/rdf/terms.js, JSON-LD import/export that keeps the
// caller's @context, N-Triples and Turtle with no extra store, and multimodal links as triples
// with provenance. AllegroGraph stays an optional sidecar. STREAMGRAPH_RDF=wrong drops
// provenance and skips access filtering so the suite can prove those checks.
import jsonld from 'jsonld';
import { Parser, Writer, DataFactory } from 'n3';
import { MASK } from '../abac/engine.js';
import { viewGraph } from '../abac/guard.js';
import { nodeId } from '../graph.js';
import {
  EDGE_TYPE, FROM, NS, PROVENANCE_PROPS, RDF_TYPE, TO,
  edgeQuads, fieldIri, fieldName, labelsFromTypes, nodeIri, nodeQuads, relIri, typeIri,
} from './terms.js';

const { namedNode, literal, quad, defaultGraph } = DataFactory;

export const RDF_WRONG = () => process.env.STREAMGRAPH_RDF === 'wrong';

export const MEDIA_LABELS = Object.freeze(['Document', 'Section', 'Table', 'Row', 'Email', 'Attachment', 'Image']);
export const MEDIA_RELS = Object.freeze([
  'HAS_SECTION', 'HAS_TABLE', 'HAS_ROW', 'HAS_EMAIL', 'HAS_ATTACHMENT',
  'SENT', 'RECEIVED', 'IN_REPLY_TO', 'REFERENCES', 'LINKS_MEDIA',
]);
export const MEDIA_PROVENANCE_PROPS = Object.freeze([
  ...PROVENANCE_PROPS, 'source_file', 'source_location', 'source_row',
]);

export const MEDIA_LINK = `${NS}media`;
export const MEDIA_KIND = `${NS}mediaKind`;
export const RUN_GRAPH_NS = `${NS}run:`;

export const STREAMGRAPH_CONTEXT = Object.freeze({
  '@version': 1.1,
  sg: NS,
  xsd: 'http://www.w3.org/2001/XMLSchema#',
  rdfs: 'http://www.w3.org/2000/01/rdf-schema#',
  rdf: 'http://www.w3.org/1999/02/22-rdf-syntax-ns#',
});

const KIND_LABEL = Object.freeze({
  document: 'Document',
  image: 'Image',
  email: 'Email',
  attachment: 'Attachment',
  section: 'Section',
});

const MAX_RDF_BYTES = 20e6;

export const documentLoader = async url => {
  throw Object.assign(new Error(`remote JSON-LD context refused (local contexts only): ${url}`), { code: 'remote_context_refused' });
};

const remoteCtx = v => {
  if (Array.isArray(v)) return v.map(remoteCtx).find(Boolean);
  if (!v || typeof v !== 'object') return null;
  for (const [k, x] of Object.entries(v)) {
    if (k === '@context') {
      for (const c of [].concat(x)) if (typeof c === 'string') return c;
    }
    const r = remoteCtx(x);
    if (r) return r;
  }
  return null;
};

function contextOf(doc) {
  if (!doc || typeof doc !== 'object') return null;
  if (Array.isArray(doc)) return doc.map(contextOf).find(Boolean) || null;
  return doc['@context'] ?? null;
}

function wrapContext(context) {
  if (context == null) return { '@context': STREAMGRAPH_CONTEXT };
  if (Array.isArray(context) || typeof context === 'string') return { '@context': context };
  if (typeof context === 'object' && context['@context'] != null) return context;
  return { '@context': context };
}

function innerContext(context) {
  if (context == null) return STREAMGRAPH_CONTEXT;
  if (typeof context === 'object' && !Array.isArray(context) && context['@context'] != null) return context['@context'];
  return context;
}

function termValue(term) {
  if (!term) return '';
  if (term.termType === 'DefaultGraph') return '';
  return term.value;
}

/** Plain triple used by query and tests. Quads keep a graph name when one is present. */
export function plainTriple(q) {
  return {
    subject: termValue(q.subject),
    subjectType: q.subject.termType,
    predicate: termValue(q.predicate),
    object: termValue(q.object),
    objectType: q.object.termType,
    datatype: q.object.termType === 'Literal' ? (q.object.datatype?.value || '') : '',
    language: q.object.termType === 'Literal' ? (q.object.language || '') : '',
    graph: q.graph?.termType === 'NamedNode' ? q.graph.value : '',
  };
}

function asQuad(t) {
  if (t?.subject?.termType) return t;
  const subject = t.subjectType === 'BlankNode' ? DataFactory.blankNode(t.subject) : namedNode(t.subject);
  const predicate = namedNode(t.predicate);
  let object;
  if (t.objectType === 'NamedNode') object = namedNode(t.object);
  else if (t.objectType === 'BlankNode') object = DataFactory.blankNode(t.object);
  else if (t.language) object = literal(t.object, t.language);
  else if (t.datatype) object = literal(t.object, namedNode(t.datatype));
  else object = literal(String(t.object ?? ''));
  const graph = t.graph ? namedNode(t.graph) : defaultGraph();
  return quad(subject, predicate, object, graph);
}

function nquadsOf(triples) {
  const writer = new Writer({ format: 'N-Quads' });
  writer.addQuads((triples || []).map(asQuad));
  return new Promise((resolve, reject) => writer.end((err, text) => (err ? reject(err) : resolve(text))));
}

function parseNQuads(text) {
  return new Parser({ format: 'N-Quads' }).parse(String(text || '')).map(plainTriple);
}

function assertSize(text) {
  if (String(text || '').length > MAX_RDF_BYTES) {
    throw Object.assign(new Error('RDF files are limited to 20 MB.'), { status: 400 });
  }
}

function provenanceGraph(props) {
  if (RDF_WRONG()) return '';
  const run = props?.source_run;
  return typeof run === 'string' && run ? `${RUN_GRAPH_NS}${encodeURIComponent(run)}` : '';
}

function stripProvenance(props) {
  if (!RDF_WRONG() || !props) return props || {};
  const out = { ...props };
  for (const k of MEDIA_PROVENANCE_PROPS) delete out[k];
  return out;
}

function visibleProps(props) {
  const out = {};
  for (const [k, v] of Object.entries(props || {})) {
    if (k.startsWith('_')) continue;
    if (v === MASK) continue;
    out[k] = v;
  }
  return stripProvenance(out);
}

function withGraph(quads, graphIri) {
  if (!graphIri) return quads.map(q => plainTriple(q));
  const named = namedNode(graphIri);
  const out = [];
  for (const q of quads) {
    out.push(plainTriple(q));
    out.push(plainTriple(quad(q.subject, q.predicate, q.object, named)));
  }
  return out;
}

function mediaKindOf(label, props) {
  if (typeof props?.media_kind === 'string' && props.media_kind) return props.media_kind;
  const found = Object.entries(KIND_LABEL).find(([, lab]) => lab === label);
  return found ? found[0] : String(label || '').toLowerCase();
}

function isMediaEdge(edge, nodesById) {
  if (MEDIA_RELS.includes(edge.type)) return true;
  const from = nodesById.get(edge.from), to = nodesById.get(edge.to);
  return MEDIA_LABELS.includes(from?.label) || MEDIA_LABELS.includes(to?.label);
}

function mediaQuads(edge, fromNode, toNode) {
  const fromIri = nodeIri(fromNode.label, fromNode.key);
  const toIri = nodeIri(toNode.label, toNode.key);
  const built = edgeQuads({
    type: edge.type,
    from: { label: fromNode.label, key: fromNode.key },
    to: { label: toNode.label, key: toNode.key },
    props: {},
  });
  const kind = mediaKindOf(MEDIA_LABELS.includes(toNode.label) ? toNode.label : fromNode.label, edge.props);
  return [
    quad(namedNode(fromIri), namedNode(MEDIA_LINK), namedNode(toIri)),
    quad(namedNode(built.id), namedNode(MEDIA_KIND), literal(kind)),
  ];
}

async function allowedView(graph, opts) {
  const nodes = graph.nodes();
  const edges = graph.edges();
  if (RDF_WRONG() || !opts?.engine || !opts?.subject) return { nodes, edges };
  const subject = typeof opts.subject === 'string' ? opts.engine.subject(opts.subject) : opts.subject;
  if (!subject) return { nodes: [], edges: [] };
  return viewGraph(opts.engine, subject, opts.action || 'export', nodes, edges, opts.env || { via: 'export' });
}

function splitId(id) {
  const i = String(id).indexOf(':');
  return i < 0 ? [id, ''] : [id.slice(0, i), id.slice(i + 1)];
}

/**
 * Graph facts as RDF triples. Access filtering runs first when an engine and subject are given.
 * Provenance props stay on the subject, and a source_run also places the same facts in a named graph.
 */
export async function graphToTriples(graph, opts = {}) {
  const view = await allowedView(graph, opts);
  const nodes = view.nodes.map(n => ({ ...n, props: visibleProps(n.props) }));
  const edges = view.edges.map(e => ({ ...e, props: visibleProps(e.props) }));
  const byId = new Map(nodes.map(n => [n.id, n]));
  const triples = [];
  for (const n of nodes) {
    const built = nodeQuads({
      iri: nodeIri(n.label, n.key),
      labels: [n.label],
      key: n.key,
      props: n.props,
      classIri: opts.classIri?.(n.label) || undefined,
      propIris: opts.propIris?.(n.label) || undefined,
    });
    triples.push(...withGraph(built, provenanceGraph(n.props)));
  }
  for (const e of edges) {
    const fromNode = byId.get(e.from) || (() => { const [label, key] = splitId(e.from); return { id: e.from, label, key }; })();
    const toNode = byId.get(e.to) || (() => { const [label, key] = splitId(e.to); return { id: e.to, label, key }; })();
    if (!byId.has(fromNode.id) || !byId.has(toNode.id)) continue;
    const built = edgeQuads({
      type: e.type,
      from: { label: fromNode.label, key: fromNode.key },
      to: { label: toNode.label, key: toNode.key },
      props: e.props,
      relIris: opts.relIris?.(e.type) || [],
    });
    const g = provenanceGraph(e.props) || provenanceGraph(fromNode.props);
    triples.push(...withGraph(built.quads, g));
    if (isMediaEdge(e, byId)) triples.push(...withGraph(mediaQuads(e, fromNode, toNode), g));
  }
  return triples;
}

export function queryTriples(triples, pattern = {}) {
  return (triples || []).filter(t => {
    if (pattern.subject != null && t.subject !== pattern.subject) return false;
    if (pattern.predicate != null && t.predicate !== pattern.predicate) return false;
    if (pattern.object != null && t.object !== pattern.object) return false;
    if (pattern.graph != null && t.graph !== pattern.graph) return false;
    if (pattern.objectType != null && t.objectType !== pattern.objectType) return false;
    return true;
  });
}

export async function jsonldToTriples(docIn) {
  const doc = typeof docIn === 'string' ? JSON.parse(docIn) : docIn;
  const url = remoteCtx(doc);
  if (url) throw Object.assign(new Error(`remote JSON-LD context refused (local contexts only): ${url}`), { code: 'remote_context_refused', status: 400 });
  const nq = await jsonld.toRDF(doc, { documentLoader, format: 'application/n-quads', safe: false });
  return { triples: parseNQuads(nq), context: contextOf(doc) };
}

export async function triplesToJsonLd(triples, context) {
  const nq = await nquadsOf(triples);
  const expanded = nq.trim() ? await jsonld.fromRDF(nq, { format: 'application/n-quads' }) : [];
  const ctxDoc = wrapContext(context);
  const compacted = await jsonld.compact(expanded, ctxDoc, { documentLoader, base: null });
  if (context != null) compacted['@context'] = innerContext(context);
  return compacted;
}

export async function parseRdf(text, format = 'ntriples') {
  assertSize(text);
  const fmt = String(format || 'ntriples').toLowerCase();
  switch (fmt) {
    case 'jsonld':
    case 'json-ld':
      return (await jsonldToTriples(text)).triples;
    case 'turtle':
    case 'ttl':
      return new Parser({ format: 'Turtle' }).parse(String(text)).map(plainTriple);
    case 'nquads':
    case 'nq':
      return parseNQuads(text);
    case 'ntriples':
    case 'nt':
      return new Parser({ format: 'N-Triples' }).parse(String(text)).map(plainTriple);
    default: {
      const unexpected = fmt;
      throw new Error(`unknown RDF format ${unexpected} (ntriples | turtle | nquads | jsonld)`);
    }
  }
}

export async function serializeRdf(triples, format = 'ntriples', { context } = {}) {
  const fmt = String(format || 'ntriples').toLowerCase();
  switch (fmt) {
    case 'jsonld':
    case 'json-ld':
      return JSON.stringify(await triplesToJsonLd(triples, context ?? STREAMGRAPH_CONTEXT), null, 2) + '\n';
    case 'turtle':
    case 'ttl': {
      const writer = new Writer({ format: 'Turtle', prefixes: { sg: NS, rdf: STREAMGRAPH_CONTEXT.rdf, rdfs: STREAMGRAPH_CONTEXT.rdfs, xsd: STREAMGRAPH_CONTEXT.xsd } });
      writer.addQuads((triples || []).filter(t => !t.graph).map(asQuad));
      return new Promise((resolve, reject) => writer.end((err, text) => (err ? reject(err) : resolve(text))));
    }
    case 'nquads':
    case 'nq':
      return nquadsOf(triples);
    case 'ntriples':
    case 'nt': {
      const writer = new Writer({ format: 'N-Triples' });
      writer.addQuads((triples || []).filter(t => !t.graph).map(asQuad));
      return new Promise((resolve, reject) => writer.end((err, text) => (err ? reject(err) : resolve(text))));
    }
    default: {
      const unexpected = fmt;
      throw new Error(`unknown RDF format ${unexpected} (ntriples | turtle | nquads | jsonld)`);
    }
  }
}

export async function exportGraph(graph, opts = {}) {
  const triples = await graphToTriples(graph, opts);
  const format = opts.format || 'turtle';
  const text = await serializeRdf(triples, format, { context: opts.context });
  return { triples, text, format };
}

const NODE_IRI = new RegExp(`^${NS}node:([^:]+):(.+)$`);
const EDGE_IRI = new RegExp(`^${NS}edge:`);

function decodePart(s) {
  try { return decodeURIComponent(s); } catch { return s; }
}

function nodeFromIri(iri) {
  const m = NODE_IRI.exec(String(iri || ''));
  if (!m) return null;
  return { label: decodePart(m[1]), key: decodePart(m[2]) };
}

function literalValue(t) {
  const dt = t.datatype || '';
  if (/integer|long|int$/.test(dt)) {
    const n = Number(t.object);
    return Number.isSafeInteger(n) ? n : t.object;
  }
  if (/double|decimal|float/.test(dt)) return Number(t.object);
  if (dt.endsWith('boolean')) return t.object === 'true';
  return t.object;
}

/** Write StreamGraph IRIs back into the SQLite graph. Other vocabularies stay triples only. */
export async function importTriples(graph, triples) {
  const nodes = new Map();
  const edges = new Map();
  const ensureNode = iri => {
    const parsed = nodeFromIri(iri);
    if (!parsed) return null;
    const id = nodeId(parsed.label, parsed.key);
    if (!nodes.has(id)) nodes.set(id, { ...parsed, id, props: {} });
    return nodes.get(id);
  };
  for (const t of triples || []) {
    if (t.graph) continue;
    if (t.predicate === RDF_TYPE && t.objectType === 'NamedNode') {
      const n = ensureNode(t.subject);
      const labels = labelsFromTypes([t.object]);
      if (n && labels[0]) n.label = labels[0];
      continue;
    }
    const field = fieldName(t.predicate);
    if (field && t.objectType === 'Literal') {
      const n = ensureNode(t.subject);
      if (n && field !== '_key' && field !== '_sg_run') n.props[field] = literalValue(t);
      else if (EDGE_IRI.test(t.subject)) {
        if (!edges.has(t.subject)) edges.set(t.subject, { props: {} });
        if (field !== '_sg_run') edges.get(t.subject).props[field] = literalValue(t);
      }
      continue;
    }
    if (t.predicate === FROM && t.objectType === 'NamedNode') {
      if (!edges.has(t.subject)) edges.set(t.subject, { props: {} });
      edges.get(t.subject).from = t.object;
      continue;
    }
    if (t.predicate === TO && t.objectType === 'NamedNode') {
      if (!edges.has(t.subject)) edges.set(t.subject, { props: {} });
      edges.get(t.subject).to = t.object;
      continue;
    }
    if (t.predicate === EDGE_TYPE && t.objectType === 'Literal') {
      if (!edges.has(t.subject)) edges.set(t.subject, { props: {} });
      edges.get(t.subject).type = t.object;
      continue;
    }
    if (t.predicate.startsWith(`${NS}rel:`) && t.objectType === 'NamedNode') {
      const from = ensureNode(t.subject), to = ensureNode(t.object);
      if (from && to) {
        const type = decodePart(t.predicate.slice(`${NS}rel:`.length));
        const id = `${from.id}-[${type}]->${to.id}`;
        if (!edges.has(id)) edges.set(id, { type, from: nodeIri(from.label, from.key), to: nodeIri(to.label, to.key), props: {} });
      }
    }
  }
  for (const n of nodes.values()) graph.upsertNode(n.id, n.label, n.key, n.props);
  const merged = new Map();
  for (const e of edges.values()) {
    if (!e.type || !e.from || !e.to) continue;
    const from = nodeFromIri(e.from), to = nodeFromIri(e.to);
    if (!from || !to) continue;
    const id = `${nodeId(from.label, from.key)}-[${e.type}]->${nodeId(to.label, to.key)}`;
    const prev = merged.get(id) || { type: e.type, from, to, props: {} };
    prev.props = { ...prev.props, ...(e.props || {}) };
    merged.set(id, prev);
  }
  for (const e of merged.values()) graph.upsertEdge(e.type, nodeId(e.from.label, e.from.key), nodeId(e.to.label, e.to.key), e.props);
  return { nodes: nodes.size, edges: merged.size };
}

export async function importRdf(graph, text, format = 'turtle') {
  const triples = await parseRdf(text, format);
  return importTriples(graph, triples);
}

function pickProv(src) {
  const out = {};
  for (const k of MEDIA_PROVENANCE_PROPS) if (src?.[k] != null) out[k] = src[k];
  return out;
}

/**
 * Store a multimodal link as a graph edge. Export turns that edge into triples:
 * the relationship, a media link, a media kind, and the provenance props.
 */
export function linkMedia(graph, { from, media, kind = 'document', provenance = {} } = {}) {
  if (!from?.label || from.key == null) throw new Error('linkMedia needs from.label and from.key');
  const mediaLabel = media?.label || KIND_LABEL[kind];
  if (!mediaLabel || media?.key == null) throw new Error('linkMedia needs a media label and key');
  const fromId = nodeId(from.label, from.key);
  const mediaId = nodeId(mediaLabel, media.key);
  if (!graph.getNode(fromId)) graph.upsertNode(fromId, from.label, from.key, from.props || {});
  const mediaProps = { ...(media.props || {}), ...pickProv(provenance), ...pickProv(media.props) };
  graph.upsertNode(mediaId, mediaLabel, media.key, mediaProps);
  const edgeProps = { media_kind: kind, ...pickProv(provenance) };
  graph.upsertEdge('LINKS_MEDIA', fromId, mediaId, RDF_WRONG() ? { media_kind: kind } : edgeProps);
  return { from: fromId, to: mediaId, type: 'LINKS_MEDIA', kind };
}

export function mediaLinksFromTriples(triples) {
  return queryTriples(triples, { predicate: MEDIA_LINK, objectType: 'NamedNode' })
    .filter(t => !t.graph)
    .map(t => ({ from: t.subject, to: t.object, graph: t.graph }));
}

export async function mediaLinks(graph, opts = {}) {
  return mediaLinksFromTriples(await graphToTriples(graph, opts));
}

export { fieldIri, nodeIri, relIri, typeIri };
