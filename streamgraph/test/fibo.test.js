// FIBO financial demo: load, ownership, FIBO types, provenance, SHACL, RDF export.
// STREAMGRAPH_FIBO=wrong drops ownership links, FIBO types, and license/provenance.
// test/wrong-fibo.test.js requires this file to fail then.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { attachShacl } from '../src/shacl/gate.js';
import { auditGraph } from '../src/shacl/validate.js';
import { loadTboxSchema, resolveTbox } from '../src/shacl/tbox.js';
import { exportGraph, queryTriples } from '../src/rdf/layer.js';
import { fieldIri, relIri } from '../src/rdf/terms.js';
import {
  FIBO, buildFiboGraph, classIriFor, loadFiboGraphStore, loadManifest, ownershipLinks, relIrisFor,
} from '../explore/demos/fibo/graph.js';
import { startFiboDemo } from '../explore/demos/fibo/run.js';

const CITI = 'LegalEntity:CitigroupInc-US-DE';
const CITICORP = 'LegalEntity:CiticorpLLC-US-DE';
const CITIBANK = 'LegalEntity:CitibankNA-US-DE';

test('FIBO demo loads legal entities, identifiers, and ownership', () => {
  const g = buildFiboGraph();
  assert.ok(g.nodes.length >= 40, `expected a demo-sized graph, got ${g.nodes.length} nodes`);
  const byId = new Map(g.nodes.map(n => [n.id, n]));
  assert.equal(byId.get(CITI)?.label, 'LegalEntity');
  assert.equal(byId.get(CITICORP)?.label, 'LegalEntity');
  assert.equal(byId.get(CITIBANK)?.label, 'LegalEntity');
  assert.match(byId.get(CITI).props.name, /Citigroup/i);
  const owns = g.links.filter(l => l.type === 'owns');
  assert.ok(owns.some(l => l.from === CITI && l.to === CITICORP), 'Citigroup owns Citicorp');
  assert.ok(owns.some(l => l.from === CITICORP && l.to === CITIBANK), 'Citicorp owns Citibank');
  assert.ok(g.links.some(l => l.type === 'has_subsidiary' && l.from === CITI), 'Citigroup has a subsidiary link');
  assert.ok(ownershipLinks(g).length >= 8, 'ownership/control links are present');
  const leis = g.nodes.filter(n => n.label === 'Identifier' && n.props.scheme === 'lei');
  assert.ok(leis.some(n => n.props.value === '6SHGI4ZSSLCXXQSBB395'), 'Citigroup LEI is an identifier node');
  assert.ok(g.links.some(l => l.type === 'identified_by' && l.from === CITI), 'Citigroup is identified by an identifier');
  assert.ok(g.nodes.some(n => n.label === 'Security'), 'listed shares from FIBO equities examples are loaded');
  assert.ok(g.nodes.some(n => n.id === 'LegalEntity:gleif:549300WRCUOJHM095L81'), 'GLEIF-only Citifinancial entity is loaded');
});

test('loaded nodes map to FIBO types and keep license provenance', () => {
  const g = buildFiboGraph();
  const citi = g.nodes.find(n => n.id === CITI);
  assert.equal(citi.props.fiboType, 'ForProfitCorporation');
  assert.ok(citi.props.fiboIri.includes('ForProfitCorporation') || citi.props.fiboIri.includes('fibo'));
  const lei = g.nodes.find(n => n.label === 'Identifier' && n.props.value === '6SHGI4ZSSLCXXQSBB395');
  assert.equal(lei.props.fiboType, 'LegalEntityIdentifier');
  assert.equal(lei.props.fiboIri, FIBO.LegalEntityIdentifier);
  for (const n of g.nodes) {
    assert.ok(n.props.fiboType, `${n.id} is missing fiboType`);
    assert.ok(n.props.license, `${n.id} is missing license`);
    assert.ok(n.props.retrieved, `${n.id} is missing retrieved`);
    assert.ok(n.props.source, `${n.id} is missing source`);
    assert.ok(Array.isArray(n.props.provenance) && n.props.provenance.length, `${n.id} is missing provenance`);
    for (const p of n.props.provenance) {
      assert.ok(p.license, `${n.id} provenance is missing license`);
      assert.ok(p.retrieved, `${n.id} provenance is missing retrieved`);
      assert.ok(p.url, `${n.id} provenance is missing url`);
    }
  }
  const manifest = loadManifest();
  assert.equal(manifest.retrieved, '2026-12-20');
  assert.ok(manifest.sources.every(s => s.license && s.url && s.retrieved));
  assert.equal(manifest.sources.find(s => s.id === 'fibo').license, 'MIT');
  assert.equal(manifest.sources.find(s => s.id === 'gleif').license, 'CC0 1.0');
  for (const id of ['edgar', 'fdic', 'ffiec']) {
    const src = manifest.sources.find(s => s.id === id);
    assert.ok(src, `${id} is missing from the manifest`);
    assert.match(src.license, /public domain/i);
    assert.ok(src.url);
    assert.ok(src.retrieved);
    assert.ok(Array.isArray(src.files) && src.files.length);
    for (const file of src.files) assert.ok(src.fileUrls?.[file], `${id} file ${file} is missing an exact source URL`);
  }
});

test('SEC EDGAR source loads, joins to Citigroup, and keeps license provenance', () => {
  const g = buildFiboGraph();
  const stmt = g.nodes.find(n => n.label === 'FinancialStatement' && n.props.source === 'edgar');
  assert.ok(stmt, 'EDGAR financial statement node is missing');
  assert.equal(stmt.props.assets, 2657202000000);
  assert.equal(stmt.props.liabilities, 2443380000000);
  assert.equal(stmt.props.netIncome, 14306000000);
  assert.equal(stmt.props.license, 'US government work, public domain (17 USC 105)');
  assert.ok(stmt.props.provenance?.some(p => p.source === 'edgar' && p.url.includes('companyfacts/CIK0000831001')));
  const citi = g.nodes.find(n => n.id === CITI);
  assert.ok(g.links.some(l => l.type === 'reports' && l.from === stmt.id && l.to === CITI), 'EDGAR statement joins to Citigroup');
  assert.ok(citi.props.provenance.some(p => p.source === 'edgar'), 'Citigroup keeps EDGAR provenance');
  assert.equal(citi.props.assets, 2657202000000);
  const cik = g.nodes.find(n => n.label === 'Identifier' && n.props.scheme === 'cik' && n.props.value === '0000831001');
  assert.ok(cik, 'CIK identifier is loaded');
  assert.ok(g.links.some(l => l.type === 'identifies' && l.from === cik.id && l.to === CITI));
});

test('FDIC BankFind source loads, joins to Citibank, and keeps license provenance', () => {
  const g = buildFiboGraph();
  const bank = g.nodes.find(n => n.id === 'FunctionalEntity:CitibankNA');
  assert.ok(bank, 'Citibank functional entity is missing');
  const stmt = g.nodes.find(n => n.label === 'FinancialStatement' && n.props.source === 'fdic');
  assert.ok(stmt, 'FDIC financial statement node is missing');
  assert.equal(stmt.props.assets, 2018870000);
  assert.equal(stmt.props.deposits, 1579170000);
  assert.equal(stmt.props.fdicCert, '7213');
  assert.equal(stmt.props.license, 'US government work, public domain (17 USC 105)');
  assert.ok(g.links.some(l => l.type === 'reports' && l.from === stmt.id && l.to === bank.id), 'FDIC financials join to Citibank');
  assert.ok(bank.props.provenance.some(p => p.source === 'fdic' && p.license.includes('public domain')));
  const branches = g.nodes.filter(n => n.label === 'Branch' && n.props.source === 'fdic');
  assert.ok(branches.length >= 2, 'FDIC branches are loaded');
  assert.ok(branches.some(n => n.props.mainOffice === true));
  assert.ok(g.links.some(l => l.type === 'has_branch' && l.from === bank.id), 'Citibank has FDIC branch links');
  const cert = g.nodes.find(n => n.label === 'Identifier' && n.props.scheme === 'fdic' && n.props.value === '7213');
  assert.ok(cert, 'FDIC certificate 7213 remains an identifier');
});

test('FFIEC NIC source loads, joins holding-company links, and keeps license provenance', () => {
  const g = buildFiboGraph();
  const citi = g.nodes.find(n => n.id === CITI);
  const citicorp = g.nodes.find(n => n.id === CITICORP);
  const citibank = g.nodes.find(n => n.id === CITIBANK);
  assert.ok(citi.props.provenance.some(p => p.source === 'ffiec'), 'Citigroup keeps FFIEC provenance');
  assert.ok(g.links.some(l => l.type === 'owns' && l.from === CITI && l.to === CITICORP), 'NIC Citigroup owns Citicorp');
  assert.ok(g.links.some(l => l.type === 'owns' && l.from === CITICORP && l.to === CITIBANK), 'NIC Citicorp owns Citibank');
  const citiOwns = g.links.find(l => l.type === 'owns' && l.from === CITI && l.to === CITICORP);
  assert.ok(citiOwns.props?.provenance?.some(p => p.source === 'ffiec') || citiOwns.props?.source === 'ffiec', 'Citicorp ownership keeps FFIEC provenance');
  assert.ok(g.nodes.find(n => n.id === CITICORP).props.provenance.some(p => p.source === 'ffiec'));
  assert.ok(g.nodes.find(n => n.id === CITIBANK).props.provenance.some(p => p.source === 'ffiec'));
  const ownership = g.nodes.filter(n => n.label === 'Ownership' && n.props.source === 'ffiec');
  assert.ok(ownership.length >= 2, 'NIC ownership situations are loaded');
  assert.ok(ownership.every(n => n.props.fiboType === 'DirectConsolidation' && n.props.license.includes('public domain')));
  const unmatched = g.nodes.find(n => n.id === 'LegalEntity:ffiec:2816410');
  assert.ok(unmatched, 'unmatched NIC subsidiary is loaded');
  assert.equal(unmatched.props.source, 'ffiec');
  assert.ok(g.links.some(l => l.type === 'owns' && l.from === CITI && l.to === unmatched.id));
});

test('FIBO TBox SHACL audit reports zero violations on the loaded demo', async () => {
  assert.equal(resolveTbox({ option: 'fibo' }), 'fibo');
  const schema = loadTboxSchema('fibo');
  assert.equal(schema.version, '1.1.0');
  const { graph } = loadFiboGraphStore();
  await attachShacl(graph, { tbox: 'fibo', mode: 'strict', log: () => {} });
  const violations = await auditGraph(graph, 'fibo');
  assert.equal(violations.length, 0, violations.slice(0, 5).map(v => v.message).join('; '));
});

test('JSON-LD export keeps ownership edges, FIBO types, and provenance', async () => {
  const { graph } = loadFiboGraphStore();
  const exported = await exportGraph(graph, {
    format: 'jsonld',
    classIri: classIriFor,
    relIris: relIrisFor,
  });
  assert.match(exported.text, /Citigroup/);
  const turtle = await exportGraph(graph, { format: 'turtle', classIri: classIriFor, relIris: relIrisFor });
  assert.ok(queryTriples(turtle.triples, { predicate: relIri('owns') }).length >= 2);
  assert.ok(queryTriples(turtle.triples, { predicate: FIBO.hasSubsidiary }).length >= 1);
  assert.ok(queryTriples(turtle.triples, { object: FIBO.LegalEntity }).length >= 1);
  assert.ok(queryTriples(turtle.triples, { predicate: fieldIri('license') }).length >= 1);
  assert.ok(queryTriples(turtle.triples, { predicate: fieldIri('fiboType') }).length >= 1);
  assert.ok(graph.nodes().length > 0);
});

test('demo runner binds to loopback and serves Explore', { timeout: 60000 }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-fibo-'));
  const app = await startFiboDemo({ port: 0, dataDir: dir, log: () => {} });
  try {
    assert.equal(app.validation.violations.length, 0);
    const explore = await fetch(`http://127.0.0.1:${app.port}/explore?style=/explore/fibo-style.json`);
    assert.equal(explore.status, 200);
    const html = await explore.text();
    assert.match(html, /explore/i);
    const rdf = await fetch(`http://127.0.0.1:${app.port}/api/explore/x/rdf?format=jsonld`);
    assert.equal(rdf.status, 200);
    const body = await rdf.text();
    assert.match(body, /LegalEntity|Citigroup|urn:streamgraph/);
    const tSession = Date.now();
    const session = await fetch(`http://127.0.0.1:${app.port}/api/explore/session`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
    assert.equal(session.status, 200);
    const snap = await session.json();
    console.log(`FIBO demo session fetch: ${Date.now() - tSession} ms`);
    assert.ok((snap.snapshot?.items || []).some(it => it.kind === 'node'), 'FIBO Explore session has nodes');
  } finally {
    await app.close();
  }
});
