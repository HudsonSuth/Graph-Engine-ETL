// RDF layer on the existing JSON-LD: round-trip, query, multimodal links, provenance, ABAC.
// STREAMGRAPH_RDF=wrong drops provenance and skips access filtering.
// test/wrong-rdf.test.js requires this file to fail then.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateContext, annotate } from 'jsonld-from-schema';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { loadTboxSchema } from '../src/shacl/tbox.js';
import { fieldIri, nodeIri, relIri } from '../src/rdf/terms.js';
import {
  MEDIA_KIND, MEDIA_LINK, RUN_GRAPH_NS,
  exportGraph, graphToTriples, importRdf, jsonldToTriples, linkMedia, mediaLinks,
  parseRdf, queryTriples, serializeRdf, triplesToJsonLd,
} from '../src/rdf/layer.js';

const shopOpts = () => {
  const schema = loadTboxSchema('shop');
  return {
    schema,
    opts: { vocab: schema['x-jsonld']['@vocab'], prefixes: schema['x-jsonld']['@prefixes'], pointer: '/$defs/Customer' },
  };
};

function access() {
  const graph = new GraphStore(), policy = new PolicyStore(), engine = new AbacEngine(policy);
  policy.setEntity('Customer', { tags: [], classification: 0 });
  policy.setEntity('Document', { tags: [], classification: 0 });
  policy.setEntity('Email', { tags: [], classification: 0 });
  policy.setEntity('Image', { tags: [], classification: 0 });
  policy.setEntity('LINKS_MEDIA', { tags: [], classification: 0 });
  policy.setEntity('HAS_EMAIL', { tags: [], classification: 0 });
  for (const [label, field, sensitivity] of [
    ['Customer', 'name', 'low'], ['Customer', 'email', 'high'], ['Customer', 'source_run', 'low'],
    ['Customer', 'source_file', 'low'], ['Document', 'file_name', 'low'], ['Document', 'sha256', 'low'],
    ['Document', 'source_file', 'low'], ['Document', 'source_run', 'low'],
    ['Email', 'subject', 'low'], ['Email', 'source_file', 'low'], ['Email', 'source_run', 'low'],
    ['Image', 'file_name', 'low'], ['Image', 'source_file', 'low'], ['Image', 'source_run', 'low'],
    ['LINKS_MEDIA', 'media_kind', 'low'], ['LINKS_MEDIA', 'source_file', 'low'], ['LINKS_MEDIA', 'source_run', 'low'],
    ['HAS_EMAIL', 'source_file', 'low'],
  ]) policy.setField(label, field, sensitivity);
  return { graph, policy, engine, owner: engine.subject('owner'), analyst: engine.subject('analyst') };
}

function seedCustomer(graph) {
  graph.upsertNode('Customer:ada', 'Customer', 'ada', {
    name: 'Ada', email: 'ada@example.com', source_run: 'run-1', source_file: 'customers.csv',
  });
}

test('JSON-LD from the shop TBox round-trips through triples without losing @context meaning', async () => {
  const { schema, opts } = shopOpts();
  const { context } = generateContext(schema, opts);
  const { document } = annotate({ id: 'ada', name: 'Ada', email: 'ada@example.com', points: 3 }, schema, opts);
  const { triples, context: kept } = await jsonldToTriples(document);
  assert.ok(triples.length >= 4);
  assert.equal(kept.name['@id'], 'shop:name');
  assert.equal(kept.email['@id'], 'shop:email');
  const back = await triplesToJsonLd(triples, kept);
  assert.equal(back['@context'].name['@id'], 'shop:name');
  assert.equal(back['@context']['@vocab'], context['@context']['@vocab']);
  assert.equal(back.name, 'Ada');
  assert.equal(back.email, 'ada@example.com');
  const again = await jsonldToTriples(back);
  const key = t => `${t.predicate} ${t.object} ${t.datatype}`;
  assert.deepEqual(again.triples.map(key).sort(), triples.map(key).sort());
});

test('N-Triples and Turtle export the same graph facts and parse back', async () => {
  const { graph } = access();
  seedCustomer(graph);
  const triples = await graphToTriples(graph);
  const nt = await serializeRdf(triples, 'ntriples');
  const ttl = await serializeRdf(triples, 'turtle');
  assert.match(nt, /<urn:streamgraph:node:Customer:ada>/);
  assert.match(ttl, /Customer:ada/);
  const fromNt = await parseRdf(nt, 'ntriples');
  const fromTtl = await parseRdf(ttl, 'turtle');
  const names = rows => queryTriples(rows, { predicate: fieldIri('name') }).map(t => t.object).sort();
  assert.deepEqual(names(fromNt), ['Ada']);
  assert.deepEqual(names(fromTtl), ['Ada']);
  const g2 = new GraphStore();
  await importRdf(g2, nt, 'ntriples');
  assert.equal(g2.getNode('Customer:ada').props.name, 'Ada');
  assert.equal(g2.getNode('Customer:ada').props.source_run, 'run-1');
});

test('query finds a customer name triple and a named provenance graph', async () => {
  const { graph } = access();
  seedCustomer(graph);
  const triples = await graphToTriples(graph);
  const hit = queryTriples(triples, { subject: nodeIri('Customer', 'ada'), predicate: fieldIri('name') });
  assert.equal(hit.length >= 1, true);
  assert.equal(hit[0].object, 'Ada');
  const named = queryTriples(triples, { graph: `${RUN_GRAPH_NS}${encodeURIComponent('run-1')}`, predicate: fieldIri('source_run') });
  assert.equal(named.some(t => t.object === 'run-1'), true);
});

test('provenance stays on exported triples', async () => {
  const { graph } = access();
  seedCustomer(graph);
  const triples = await graphToTriples(graph);
  const runs = queryTriples(triples, { predicate: fieldIri('source_run'), object: 'run-1' });
  assert.ok(runs.length >= 1, 'source_run must be exported as a triple');
  const files = queryTriples(triples, { predicate: fieldIri('source_file'), object: 'customers.csv' });
  assert.ok(files.length >= 1, 'source_file must be exported as a triple');
});

test('a multimodal link is stored and exported as triples', async () => {
  const { graph } = access();
  seedCustomer(graph);
  graph.upsertNode('Document:docs/invoice.pdf', 'Document', 'docs/invoice.pdf', { file_name: 'invoice.pdf', sha256: 'abc', source_file: 'invoice.pdf' });
  graph.upsertNode('Document:docs/mail.eml', 'Document', 'docs/mail.eml', { file_name: 'mail.eml', source_file: 'mail.eml' });
  graph.upsertNode('Email:msg-1', 'Email', 'msg-1', { subject: 'Invoice', source_file: 'mail.eml', source_run: 'run-mail' });
  graph.upsertEdge('HAS_EMAIL', 'Document:docs/mail.eml', 'Email:msg-1', { source_file: 'mail.eml', source_run: 'run-mail' });
  linkMedia(graph, {
    from: { label: 'Customer', key: 'ada' },
    media: { label: 'Document', key: 'docs/invoice.pdf', props: { file_name: 'invoice.pdf', sha256: 'abc' } },
    kind: 'document',
    provenance: { source_file: 'invoice.pdf', source_run: 'run-1' },
  });
  linkMedia(graph, {
    from: { label: 'Customer', key: 'ada' },
    media: { label: 'Image', key: 'badge.png', props: { file_name: 'badge.png' } },
    kind: 'image',
    provenance: { source_file: 'badge.png', source_run: 'run-1' },
  });
  const stored = graph.edges().filter(e => e.type === 'LINKS_MEDIA');
  assert.equal(stored.length, 2);
  assert.equal(stored.every(e => e.props.source_file && e.props.source_run === 'run-1'), true);
  const exported = await exportGraph(graph, { format: 'ntriples' });
  const links = await mediaLinks(graph);
  assert.ok(links.some(l => l.from === nodeIri('Customer', 'ada') && l.to === nodeIri('Document', 'docs/invoice.pdf')));
  assert.ok(links.some(l => l.to === nodeIri('Image', 'badge.png')));
  assert.ok(queryTriples(exported.triples, { predicate: MEDIA_LINK }).length >= 2);
  assert.ok(queryTriples(exported.triples, { predicate: MEDIA_KIND, object: 'document' }).length >= 1);
  assert.ok(queryTriples(exported.triples, { predicate: MEDIA_KIND, object: 'image' }).length >= 1);
  assert.ok(queryTriples(exported.triples, { predicate: relIri('LINKS_MEDIA') }).length >= 2);
  assert.ok(queryTriples(exported.triples, { predicate: relIri('HAS_EMAIL') }).length >= 1);
  assert.match(exported.text, /urn:streamgraph:media/);
  const jsonld = await exportGraph(graph, { format: 'jsonld' });
  const back = await parseRdf(jsonld.text, 'jsonld');
  assert.ok(queryTriples(back, { predicate: MEDIA_LINK }).length >= 2);
});

test('access filtering keeps hidden fields and denied types out of triples', async () => {
  const { graph, engine, analyst, owner } = access();
  seedCustomer(graph);
  graph.upsertNode('Email:secret', 'Email', 'secret', { subject: 'classified', source_file: 'secret.eml' });
  const ownerTriples = await graphToTriples(graph, { engine, subject: owner });
  assert.ok(queryTriples(ownerTriples, { predicate: fieldIri('email'), object: 'ada@example.com' }).length >= 1);
  const analystTriples = await graphToTriples(graph, { engine, subject: analyst });
  assert.equal(queryTriples(analystTriples, { predicate: fieldIri('email') }).length, 0, 'analyst must not see the email triple');
  assert.ok(queryTriples(analystTriples, { predicate: fieldIri('name'), object: 'Ada' }).length >= 1);
  const text = await serializeRdf(analystTriples, 'ntriples');
  assert.doesNotMatch(text, /ada@example.com/);
});

test('remote JSON-LD contexts are refused', async () => {
  await assert.rejects(
    jsonldToTriples({ '@context': 'https://evil.example/ctx.jsonld', '@id': 'urn:x', name: 'y' }),
    /remote JSON-LD context refused/,
  );
});
