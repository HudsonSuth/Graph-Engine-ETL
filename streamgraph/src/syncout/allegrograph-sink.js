// Optional AllegroGraph sink. Each node and edge batch becomes RDF triples in the export vocabulary
// (urn:streamgraph:) and, when the batch names a TBox, that TBox's class and property IRIs.
// Writes are SPARQL Update (DELETE + INSERT DATA). The password is read from ALLEGROGRAPH_PASSWORD
// only. AllegroGraph is not bundled, vendored or started, and this process does not listen for it.
import { allowRemoteFromEnv, assertLoopbackUrl, DEFAULT_SPARQL_ENDPOINT } from '../rdf/endpoint.js';
import { sparqlPost } from '../rdf/sparql-http.js';
import { compileTbox, resolveTbox } from '../shacl/tbox.js';
import {
  FROM, REL_PRED, TO, edgeQuads, fieldIri, nodeIri, nodeQuads, quadsToNt,
} from '../rdf/terms.js';

function refusePassword(cfg) {
  if (cfg?.password != null && cfg.password !== '') {
    throw Object.assign(new Error('An AllegroGraph password in sink settings is not accepted. Set ALLEGROGRAPH_PASSWORD in the environment.'), { code: 'password_in_config' });
  }
}

async function termsFor(tboxId) {
  const id = resolveTbox({ option: tboxId, flowName: '' });
  if (!id) return null;
  const compiled = await compileTbox(id);
  const classes = compiled.classes || {};
  const edges = compiled.edges;
  return {
    classOf(label) {
      const info = classes[label];
      if (!info) return null;
      const propIris = {};
      for (const [key, spec] of Object.entries(info.props || {})) if (spec?.iri) propIris[key] = spec.iri;
      return { classIri: info.iri, propIris };
    },
    relIris(type) {
      if (!edges?.has(type)) return [];
      const vocab = compiled.schema?.['x-jsonld']?.['@vocab'];
      return vocab ? [vocab + type] : [];
    },
  };
}

export class AllegroGraphSink {
  constructor(cfg = {}, { fetchImpl, env = process.env } = {}) {
    this.cfg = cfg;
    this.fetchImpl = fetchImpl;
    this.env = env;
    this.ready = false;
  }
  settings() {
    refusePassword(this.cfg);
    const url = this.cfg.url || this.cfg.endpoint || this.env.ALLEGROGRAPH_URL || this.env.ALLEGROGRAPH_ENDPOINT || DEFAULT_SPARQL_ENDPOINT;
    assertLoopbackUrl(url, { allowRemote: allowRemoteFromEnv(this.env) });
    const password = this.env.ALLEGROGRAPH_PASSWORD || '';
    if (!password) {
      throw Object.assign(new Error('ALLEGROGRAPH_PASSWORD is not set; the AllegroGraph sink did not write'), { code: 'no_password' });
    }
    return { url: String(url), user: String(this.cfg.user || this.env.ALLEGROGRAPH_USER || 'admin'), password };
  }
  async open() {
    this.conn = this.settings();
    this.ready = true;
  }
  async update(sparql) {
    if (!this.ready) await this.open();
    await sparqlPost({ ...this.conn, query: sparql, update: true, fetchImpl: this.fetchImpl, env: this.env });
  }
  async test() {
    if (!this.ready) await this.open();
    await sparqlPost({
      ...this.conn,
      query: `SELECT ?s WHERE { ?s ?p ?o } LIMIT 1`,
      update: false,
      fetchImpl: this.fetchImpl,
      env: this.env,
    });
    return { ok: true };
  }
  async apply(batch) {
    const terms = await termsFor(batch?.tbox);
    const updates = [];
    for (const edge of batch?.delEdges || []) updates.push(edgeDelete(edge, terms));
    for (const node of batch?.delNodes || []) updates.push(nodeDelete(node));
    for (const node of batch?.nodes || []) updates.push(await nodeUpsert(node, batch.run, terms));
    for (const edge of batch?.edges || []) updates.push(await edgeUpsert(edge, batch.run, terms));
    if (updates.length) await this.update(updates.join(' ;\n'));
  }
  async sweep(run) {
    const n = Math.trunc(Number(run));
    if (!Number.isFinite(n)) return;
    const runField = fieldIri('_sg_run');
    await this.update(`DELETE {
      ?e ?p ?o .
      ?from ?rel ?to .
    } WHERE {
      ?e <${FROM}> ?from .
      ?e <${TO}> ?to .
      ?e <${REL_PRED}> ?rel .
      ?e <${runField}> ?run .
      ?e ?p ?o .
      ?from ?rel ?to .
      FILTER(xsd:integer(?run) < ${n})
    } ;
    DELETE WHERE {
      ?s <${runField}> ?run .
      ?s ?p ?o .
      FILTER(xsd:integer(?run) < ${n})
    }`);
  }
  async close() { this.ready = false; this.conn = null; }
}

function nodeDelete(node) {
  const id = nodeIri(node.label, node.key);
  return `DELETE WHERE { ?e <${FROM}> <${id}> . ?e ?p ?o } ;
DELETE WHERE { ?e <${TO}> <${id}> . ?e ?p ?o } ;
DELETE WHERE { <${id}> ?p ?o } ;
DELETE WHERE { ?s ?p <${id}> }`;
}

function edgeDelete(edge, terms) {
  const built = edgeQuads({ type: edge.type, from: edge.from, to: edge.to, relIris: terms?.relIris(edge.type) || [] });
  const drops = [`DELETE WHERE { <${built.id}> ?p ?o }`];
  for (const rel of built.rels) drops.push(`DELETE WHERE { <${built.fromId}> <${rel}> <${built.toId}> }`);
  return drops.join(' ;\n');
}

async function nodeUpsert(node, run, terms) {
  const mapped = terms?.classOf(node.label);
  const id = nodeIri(node.label, node.key);
  const quads = nodeQuads({
    iri: id,
    labels: [node.label],
    props: node.props,
    key: node.key,
    run,
    classIri: mapped?.classIri,
    propIris: mapped?.propIris,
  });
  const nt = await quadsToNt(quads);
  return `DELETE WHERE { <${id}> ?p ?o } ;
INSERT DATA {
${nt}}`;
}

async function edgeUpsert(edge, run, terms) {
  const built = edgeQuads({
    type: edge.type, from: edge.from, to: edge.to, props: edge.props, run,
    relIris: terms?.relIris(edge.type) || [],
  });
  const nt = await quadsToNt(built.quads);
  const drops = [`DELETE WHERE { <${built.id}> ?p ?o }`];
  for (const rel of built.rels) drops.push(`DELETE WHERE { <${built.fromId}> <${rel}> <${built.toId}> }`);
  return `${drops.join(' ;\n')} ;
INSERT DATA {
${nt}}`;
}
