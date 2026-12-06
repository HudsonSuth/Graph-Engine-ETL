// Valid time, kept versions, and as-of reads.
// STREAMGRAPH_TEMPORAL=wrong copies ingest time into valid time and drops the previous version.
// test/wrong-temporal.test.js requires this file to fail then.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Pipeline, validateFlow } from '../src/flow.js';
import { GraphStore, edgeId } from '../src/graph.js';
import { attachShacl, ShaclRejection } from '../src/shacl/gate.js';
import { compileTbox } from '../src/shacl/tbox.js';
import { asOf, normalizeDateTime, pingInterval } from '../src/temporal.js';
import { loadMaritimeGraph } from '../src/eval/maritime.js';
import { readFixtureFiles } from '../explore/demos/registry-sanctions/build-graph.mjs';
import { buildModel, loadParsed } from '../explore/demos/registry-sanctions/model.mjs';
import { edgeQuads, fieldIri, nodeQuads, TEMPORAL_PREDICATES } from '../src/rdf/terms.js';
import { startServer } from '../src/app.js';
import { sink } from './helpers.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-temporal-'));
const csv = (name, body) => { writeFileSync(join(dir, name), body); return name; };
const XSD_DATE = 'http://www.w3.org/2001/XMLSchema#dateTime';

function officerFlow(file, { provenance } = {}) {
  const flow = {
    id: 'officers', name: 'officers', baseDir: dir,
    steps: [
      { id: 'src', type: 'file', config: { path: file, topic: 'raw', vintage: 'v1' } },
      sink({ raw: {
        nodes: [
          { label: 'Person', key: 'person', props: { name: 'person' } },
          { label: 'Company', key: 'company', props: { name: 'company' } },
          { label: 'Ping', key: 'person', props: { observed: 'observed' }, validTime: { at: 'observed' } },
        ],
        edges: [{
          type: 'OFFICER_OF',
          from: { label: 'Person', key: 'person' },
          to: { label: 'Company', key: 'company' },
          props: { role: 'role' },
          validTime: { from: 'started', to: 'ended' },
        }],
      } }),
    ],
    links: [{ from: 'src', to: 'sink' }],
  };
  if (provenance !== undefined) flow.provenance = provenance;
  return flow;
}

const ROW = 'person,company,name,role,started,ended,observed\nAda,Acme,Ada,director,2019-01-01,2023-12-31,2019-06-01T12:00:00Z\n';

test('valid time comes from the source field, not the ingest time', async () => {
  csv('officers.csv', ROW);
  const g = new GraphStore();
  const p = new Pipeline(officerFlow('officers.csv'), { graph: g });
  await p.runOnce();
  const ping = g.getNode('Ping:Ada').props;
  const edge = g.getEdge(edgeId('OFFICER_OF', 'Person:Ada', 'Company:Acme')).props;
  assert.equal(ping.valid_from, '2019-06-01T12:00:00.000Z');
  assert.equal(ping.valid_to, ping.valid_from, 'a single event time is a point, so the instant is inside the interval');
  assert.notEqual(ping.valid_from, ping.ingested_at);
  assert.equal(edge.valid_from, '2019-01-01T00:00:00.000Z');
  assert.equal(edge.valid_to, '2023-12-31T00:00:00.000Z');
  assert.equal(g.getNode('Person:Ada').props.valid_from, undefined, 'a mapping with no validTime does not invent a bound');
  assert.equal(normalizeDateTime('March 12, 2021'), null);
  assert.equal(pingInterval({}).valid_from, undefined);
});

test('an unchanged reload does not append history or a change-log row', async () => {
  csv('same.csv', ROW);
  const g = new GraphStore();
  const flow = officerFlow('same.csv');
  const p1 = new Pipeline(flow, { graph: g });
  await p1.runOnce();
  const edge = edgeId('OFFICER_OF', 'Person:Ada', 'Company:Acme');
  const firstSeen = g.getNode('Ping:Ada').props.ingested_at;
  const seq = g.maxSeq();
  await new Promise(r => setTimeout(r, 5));
  const p2 = new Pipeline(flow, { graph: g });
  await p2.runOnce();
  const ping = g.getNode('Ping:Ada').props;
  assert.equal(ping.ingested_at, firstSeen);
  assert.notEqual(ping.last_ingested_at, firstSeen);
  assert.deepEqual(ping.source_runs, [p1.runId, p2.runId]);
  assert.equal(g.versions('Ping:Ada').length, 0);
  assert.equal(g.versions(edge).length, 0);
  assert.equal(g.versions('Person:Ada').length, 0);
  assert.equal(g.maxSeq(), seq, 'last_ingested_at alone does not append a change');
  assert.equal(g.currentClock('Ping:Ada').tx_from, firstSeen, 'the version clock stays on the write that introduced the fact');
  assert.equal(g.currentClock('Ping:Ada').run_id, p1.runId);
});

test('a changed reload keeps the previous version', async () => {
  csv('v1.csv', ROW);
  const g = new GraphStore();
  const flow = officerFlow('v1.csv');
  const p1 = new Pipeline(flow, { graph: g });
  await p1.runOnce();
  const edge = edgeId('OFFICER_OF', 'Person:Ada', 'Company:Acme');
  const tx1 = g.currentClock(edge).tx_from;
  csv('v1.csv', 'person,company,name,role,started,ended,observed\nAda,Acme,Ada,chair,2019-01-01,2024-12-31,2019-06-01T12:00:00Z\n');
  await new Promise(r => setTimeout(r, 5));
  const p2 = new Pipeline(flow, { graph: g });
  await p2.runOnce();
  const prior = g.versions(edge);
  assert.equal(prior.length, 1);
  assert.equal(prior[0].props.role, 'director');
  assert.equal(prior[0].valid_to, '2023-12-31T00:00:00.000Z');
  assert.equal(prior[0].tx_from, tx1);
  assert.equal(prior[0].run_id, p1.runId);
  assert.ok(prior[0].tx_to <= g.currentClock(edge).tx_from);
  assert.equal(g.getEdge(edge).props.role, 'chair');
  assert.equal(g.getEdge(edge).props.valid_to, '2024-12-31T00:00:00.000Z');
  assert.equal(g.currentClock(edge).run_id, p2.runId);
  assert.equal(g.versions('Ping:Ada').length, 0, 'the unchanged ping is not a new version');
});

test('as-of reads valid time and transaction time separately', () => {
  const g = new GraphStore();
  const t1 = '2024-01-01T00:00:00.000Z';
  const t2 = '2024-06-01T00:00:00.000Z';
  const person = 'Person:ada';
  const company = 'Company:acme';
  g.upsertNode(person, 'Person', 'ada', { name: 'Ada' }, { txAt: t1, runId: 'run-1' });
  g.upsertNode(company, 'Company', 'acme', { name: 'Acme' }, { txAt: t1, runId: 'run-1' });
  const edge = edgeId('OFFICER_OF', person, company);
  g.upsertEdge('OFFICER_OF', person, company, {
    role: 'director', valid_from: '2019-01-01T00:00:00.000Z', valid_to: '2020-12-31T00:00:00.000Z',
  }, { txAt: t1, runId: 'run-1' });
  g.upsertEdge('OFFICER_OF', person, company, {
    role: 'chair', valid_from: '2021-01-01T00:00:00.000Z', valid_to: '2022-12-31T00:00:00.000Z',
  }, { txAt: t2, runId: 'run-2' });

  const early = asOf(g, { id: person, valid: '2019-06-01T00:00:00.000Z', tx: t1 });
  assert.equal(early.focus.props.name, 'Ada');
  assert.equal(early.edges.length, 1);
  assert.equal(early.edges[0].props.role, 'director');
  assert.ok(early.nodes.some(n => n.id === company));

  const laterFact = asOf(g, { id: person, valid: '2019-06-01T00:00:00.000Z', tx: t2 });
  assert.equal(laterFact.edges.length, 0, 'the version known in June 2024 is not valid in 2019');

  const knownLater = asOf(g, { id: edge, valid: '2021-06-01T00:00:00.000Z', tx: t1 });
  assert.equal(knownLater.focus, null, 'the 2021 interval was not known at the first transaction');

  const both = asOf(g, { id: edge, valid: '2021-06-01T00:00:00.000Z', tx: t2 });
  assert.equal(both.focus.props.role, 'chair');
  assert.equal(both.focus.run_id, 'run-2');
  assert.equal(both.focus.tx_from, t2);
  assert.equal(both.focus.tx_to, null);

  const point = asOf(g, { id: person, valid: '2019-01-01T00:00:00.000Z' });
  assert.equal(point.focus.id, person, 'a node with no valid time stays visible');
  g.upsertNode('Ping:ada', 'Ping', 'ada', { valid_from: '2019-06-01T12:00:00.000Z', valid_to: '2019-06-01T12:00:00.000Z' }, { txAt: t1 });
  assert.equal(asOf(g, { id: 'Ping:ada', valid: '2019-06-01T12:00:00.000Z' }).focus.id, 'Ping:ada');
  assert.equal(asOf(g, { id: 'Ping:ada', valid: '2019-06-01T12:00:01.000Z' }).focus, null);
  assert.equal(asOf(g, { id: 'Ping:missing', valid: t1 }).focus, null);
  assert.equal(asOf(g, { id: person, valid: 'not-a-time' }).error, 'valid is not a dateTime');
});

test('strict SHACL rejects valid_from after valid_to', async () => {
  const maritime = await compileTbox('maritime');
  const position = maritime.parts.find(p => p.name === 'Position').turtle;
  assert.match(position, /dateTime/);
  assert.match(position, /https:\/\/schema\.org\/validFrom/);
  const graph = new GraphStore();
  await attachShacl(graph, { tbox: 'maritime', mode: 'strict', log: () => {} });
  assert.throws(() => graph.upsertNode('Position:bad', 'Position', 'bad', {
    lat: 1, lon: 1, ts: '2018-01-01T00:00:00.000Z',
    valid_from: '2020-01-02T00:00:00.000Z', valid_to: '2020-01-01T00:00:00.000Z',
  }), err => err instanceof ShaclRejection && err.violations.some(v => v.component === 'LessThanOrEqualsConstraint' && v.shape === 'Position'));
  assert.equal(graph.hasNode('Position:bad'), false);
  graph.upsertNode('Position:open', 'Position', 'open', {
    lat: 1, lon: 1, ts: '2018-01-01T00:00:00.000Z', valid_from: '2018-01-01T00:00:00.000Z',
  });
  assert.equal(graph.hasNode('Position:open'), true);
  graph.upsertNode('Position:ok', 'Position', 'ok', { lat: 1, lon: 1, ts: '2018-01-01T00:00:04.000Z' });
  graph.upsertNode('Port:1', 'Port', '1', { name: 'Baltimore' });
  const badEdge = edgeId('NEAR_PORT', 'Position:ok', 'Port:1');
  assert.throws(() => graph.upsertEdge('NEAR_PORT', 'Position:ok', 'Port:1', {
    valid_from: '2020-05-02T00:00:00.000Z', valid_to: '2020-05-01T00:00:00.000Z',
  }), err => err instanceof ShaclRejection && err.violations.some(v => v.shape === 'NEAR_PORT' && v.component === 'LessThanOrEqualsConstraint'));
  assert.equal(graph.getEdge(badEdge), undefined);
  assert.throws(() => graph.upsertEdge('NEAR_PORT', 'Position:ok', 'Port:1', { valid_from: 'yesterday' }), ShaclRejection);
  graph.upsertEdge('NEAR_PORT', 'Position:ok', 'Port:1', {
    valid_from: '2018-01-01T00:00:04.000Z', valid_to: '2018-01-01T00:00:04.000Z',
  });

  const sanctions = new GraphStore();
  await attachShacl(sanctions, { tbox: 'sanctions', mode: 'strict', log: () => {} });
  assert.throws(() => sanctions.upsertNode('Organization:a', 'Organization', 'a', {
    name: 'A', valid_from: '2021-01-02T00:00:00.000Z', valid_to: '2021-01-01T00:00:00.000Z',
  }), err => err instanceof ShaclRejection && /valid_from/.test(err.message));
  assert.equal(sanctions.hasNode('Organization:a'), false);
  sanctions.upsertNode('Organization:a', 'Organization', 'a', { name: 'A', valid_from: '2019-01-01T00:00:00.000Z' });
  sanctions.upsertNode('Identifier:i', 'Identifier', 'i', { name: 'SDN 1', scheme: 'sdn', value: '1' });
  assert.throws(() => sanctions.upsertEdge('listed_on', 'Organization:a', 'Identifier:i', {
    valid_from: '2020-01-02T00:00:00.000Z', valid_to: '2019-01-01T00:00:00.000Z',
  }), ShaclRejection);
  assert.equal(sanctions.edges().length, 0);
});

test('provenance false leaves the stamp off and still maps valid time', async () => {
  csv('off.csv', ROW);
  const g = new GraphStore();
  const p = new Pipeline(officerFlow('off.csv', { provenance: false }), { graph: g });
  await p.runOnce();
  const ping = g.getNode('Ping:Ada').props;
  for (const k of ['source_step', 'source_type', 'source_ref', 'source_vintage', 'source_run', 'source_runs', 'ingested_at', 'last_ingested_at']) {
    assert.equal(ping[k], undefined, k);
  }
  assert.equal(ping.valid_from, '2019-06-01T12:00:00.000Z');
  assert.equal(g.currentClock('Ping:Ada').run_id, null);
  assert.equal(g.getRun(p.runId).status, 'succeeded');
});

test('validateFlow rejects a validTime that mixes a point and an interval', () => {
  const flow = officerFlow('x.csv');
  flow.steps[1].config.mapping.raw.nodes[0].validTime = { at: 'observed', from: 'started' };
  const errs = validateFlow(flow);
  assert.ok(errs.some(e => /validTime uses at or from\/to/.test(e)));
  flow.steps[1].config.mapping.raw.nodes[0].validTime = { at: 'observed' };
  assert.equal(validateFlow(flow).some(e => /validTime/.test(e)), false);
});

test('maritime pings and port calls use the source timestamp', () => {
  const g = loadMaritimeGraph();
  const pos = g.nodes('Position').find(n => n.props.ts && n.props.port_id);
  const when = normalizeDateTime(pos.props.ts);
  assert.equal(pos.props.valid_from, when);
  assert.equal(pos.props.valid_to, when);
  const near = g.edges().find(e => e.type === 'NEAR_PORT' && e.from === pos.id);
  const reported = g.edges().find(e => e.type === 'REPORTED_BY' && e.from === pos.id);
  assert.equal(near.props.valid_from, when);
  assert.equal(near.props.valid_to, when);
  assert.equal(reported.props.valid_from, when);
  const vessel = g.getNode(`Vessel:${pos.props.mmsi}`);
  assert.equal(vessel.props.valid_from, undefined);
  assert.ok(vessel.props.ts, 'the vessel still carries its last ping time as data, not as a valid interval');
});

test('sanctions and registry dates come from the parsers', () => {
  const parsed = loadParsed(readFixtureFiles(), '2026-01-01T00:00:00.000Z');
  const model = buildModel(parsed);
  const row = parsed.bis.find(r => r.startDate);
  const node = model.nodes.find(n => n.props.source === 'bis' && n.props.listed === row.startDate);
  assert.equal(node.props.valid_from, normalizeDateTime(row.startDate));
  assert.equal(node.props.valid_to, undefined, 'the fixture has no end_date, so the listing stays open');
  const listed = model.edges.find(e => e.type === 'listed_on' && e.from === node.id);
  assert.equal(listed.props.valid_from, node.props.valid_from);
  assert.equal(listed.props.valid_to, undefined);

  const rec = parsed.gleif.records.find(r => r.initialRegistrationAt && r.lastUpdateAt && r.initialRegistrationAt !== r.lastUpdateAt);
  assert.ok(rec, 'a GLEIF record whose registration and last update differ');
  const lei = model.nodes.find(n => n.key === `gleif:${rec.lei}`);
  assert.equal(lei.props.valid_from, rec.initialRegistrationAt);
  assert.notEqual(lei.props.valid_from, rec.lastUpdateAt);

  const rel = parsed.gleif.parents.find(p => p.startAt);
  const parent = model.edges.find(e => e.type === 'parent_of' && e.props.date === rel.start && e.props.valid_from);
  assert.equal(parent.props.valid_from, rel.startAt);
  assert.equal(parent.props.valid_to, undefined, 'RELATIONSHIP_PERIOD in the fixture has a start and no end');

  const edgar = model.nodes.find(n => n.props.source === 'edgar' && n.props.listed);
  assert.ok(edgar.props.listed);
  assert.equal(edgar.props.valid_from, undefined);
});

test('AllegroGraph triples carry valid_from and valid_to as xsd:dateTime', () => {
  const when = '2018-01-01T00:00:04.000Z';
  const node = nodeQuads({
    labels: ['Position'], key: 'p1',
    props: { valid_from: when, valid_to: when },
    classIri: 'https://streamgraph.local/kb/maritime#Position',
    propIris: { valid_from: TEMPORAL_PREDICATES.valid_from, valid_to: TEMPORAL_PREDICATES.valid_to },
  });
  const from = node.filter(q => q.object.value === when && q.predicate.value === TEMPORAL_PREDICATES.valid_from);
  assert.equal(from.length, 1, 'the TBox IRI and the schema.org IRI are the same predicate, written once');
  assert.equal(from[0].object.datatype.value, XSD_DATE);
  assert.ok(node.some(q => q.predicate.value === fieldIri('valid_from') && q.object.datatype.value === XSD_DATE));
  const edge = edgeQuads({
    type: 'NEAR_PORT',
    from: { label: 'Position', key: 'p1' },
    to: { label: 'Port', key: '1' },
    props: { valid_from: when, valid_to: when },
  });
  assert.ok(edge.quads.some(q => q.predicate.value === TEMPORAL_PREDICATES.valid_to && q.object.datatype.value === XSD_DATE));
  assert.ok(edge.quads.some(q => q.predicate.value === fieldIri('valid_to')));
});

test('as-of over HTTP stays on 127.0.0.1 and the CLI reads the same store', async () => {
  const graphFile = join(dir, 'asof.db');
  const S = await startServer({ port: 0, graphFile, dataDir: join(dir, 'asof-data'), log: () => {}, tbox: 'none' });
  const person = 'Person:ada';
  const company = 'Company:acme';
  try {
    const addr = S.server.address();
    assert.equal(addr.address, '127.0.0.1');
    const g = S.app.graph;
    g.upsertNode(person, 'Person', 'ada', { name: 'Ada' }, { txAt: '2024-01-01T00:00:00.000Z', runId: 'run-1' });
    g.upsertNode(company, 'Company', 'acme', { name: 'Acme' }, { txAt: '2024-01-01T00:00:00.000Z', runId: 'run-1' });
    g.upsertEdge('OFFICER_OF', person, company, {
      role: 'director', valid_from: '2019-01-01T00:00:00.000Z', valid_to: '2023-12-31T00:00:00.000Z',
    }, { txAt: '2024-01-01T00:00:00.000Z', runId: 'run-1' });
    const base = `http://127.0.0.1:${addr.port}`;
    const q = new URLSearchParams({ id: person, valid: '2020-06-01T00:00:00.000Z', tx: '2024-02-01T00:00:00.000Z' });
    const body = await fetch(`${base}/api/lineage/asof?${q}`).then(r => r.json());
    assert.equal(body.focus.id, person);
    assert.equal(body.edges[0].props.role, 'director');
    assert.equal(body.edges[0].run_id, 'run-1');
    const officer = edgeId('OFFICER_OF', person, company);
    const missing = await fetch(`${base}/api/lineage/asof?id=${encodeURIComponent(officer)}&valid=2025-01-01T00:00:00.000Z&tx=2024-02-01T00:00:00.000Z`);
    assert.equal(missing.status, 404);
  } finally {
    await S.close();
  }
  const root = fileURLToPath(new URL('..', import.meta.url));
  const cli = spawnSync(process.execPath, ['src/lineage-cli.js', '--graph', graphFile, 'asof', person, '--valid', '2020-06-01T00:00:00.000Z', '--tx', '2024-02-01T00:00:00.000Z'], { cwd: root, encoding: 'utf8' });
  assert.equal(cli.status, 0, cli.stderr);
  const found = JSON.parse(cli.stdout);
  assert.equal(found.focus.id, person);
  assert.equal(found.edges[0].props.role, 'director');
  assert.ok(found.nodes.some(n => n.id === company));
});
