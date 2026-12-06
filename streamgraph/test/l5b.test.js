// Plan L5b (PLAN-LANGCHAIN-LANGGRAPH.md §10.5, §16 A5b.1–A5b.7): LLM-assisted wiki extraction.
// Offline: fake chat model, in-process harness, no network.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, cpSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { createHarness } from '../src/llm/index.js';
import { WikiService } from '../src/wiki/service.js';
import { loadVault, walk } from '../src/wiki/vault.js';
import { mapVault } from '../src/wiki/mapper.js';
import { applySlice, dumpSlice } from '../src/wiki/sync.js';
import { sha256 } from '../src/wiki/parse.js';
import { vocabularyOf, llmSlug, EXTRACTOR, filterCandidates, evidenceOffset } from '../src/wiki/extract.js';
import { loadExtracts } from '../src/wiki/extract-store.js';
import { GOOD_KEY } from './fixtures/fake-chat-model.js';
import { runWikiExtract } from '../demo/wiki-extract/run.mjs';

const realFetch = globalThis.fetch;
const fetched = [];
globalThis.fetch = (input, init) => { fetched.push(String(input?.url || input)); return realFetch(input, init); };
const isLoop = u => /^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:|\/)/.test(u);
const closers = [];
after(async () => {
  globalThis.fetch = realFetch;
  for (const c of closers.splice(0)) await c();
  const outside = fetched.filter(u => !isLoop(u));
  assert.deepEqual(outside, [], `L5b tests called the network: ${outside.join(', ')}`);
});

const FX = fileURLToPath(new URL('./fixtures/wiki/extract-seed/', import.meta.url));
const tmp = () => mkdtempSync(join(tmpdir(), 'sgl5b-'));
const copy = () => { const d = join(tmp(), 'vault'); cpSync(FX, d, { recursive: true }); return d; };
const hashes = dir => Object.fromEntries(walk(dir).filter(f => f.toLowerCase().endsWith('.md')).map(f => [f, sha256(readFileSync(join(dir, f), 'utf8'))]));

async function boot({ extract = { enabled: true, model: 'fake-local' }, remote = false, as = 'owner' } = {}) {
  const dir = copy(), dataDir = tmp();
  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  for (const label of ['Note', 'Vessel', 'Port', 'Person']) {
    policy.register({ nodeTypes: [{ label, props: ['title', 'body', 'type'] }], edgeTypes: [] });
    for (const f of ['title', 'body', 'type']) policy.setField(label, f, 'low');
  }
  process.env.SG_FAKE_KEY = GOOD_KEY;
  const h = createHarness({ dataDir, engine, env: { ...process.env, SG_FAKE_KEY: GOOD_KEY } });
  closers.push(() => h.close());
  const cfg = h.models();
  cfg.models['fake-local'] = { provider: 'fake', model: 'fake-1', keyRef: 'env:SG_FAKE_KEY', transport: 'inproc', locality: remote ? 'remote' : 'local' };
  cfg.defaults.chat = 'fake-local';
  h.saveModels(cfg, { isAdmin: true });
  const wiki = new WikiService({ graph: new GraphStore(), dataDir, vaults: [{ dir, slug: 'seed', extract }], humans: ['human:whsutherland'], humanSubjects: { owner: 'human:whsutherland' } });
  wiki.attachLlm({ harness: h, engine, subject: as });
  wiki.sync('seed');
  return { wiki, dir, dataDir, engine, policy, h, subject: engine.subject(as) };
}

function rulesDump(dir, slug = 'seed') {
  const g = new GraphStore();
  applySlice(g, mapVault(loadVault(dir, { slug })));
  return dumpSlice(g, slug);
}

// ---------- A5b.1 ----------
test('A5b.1 extract off: dump matches rules-only import', async () => {
  const { wiki, dir } = await boot({ extract: { enabled: false } });
  assert.equal(wiki.dump('seed'), rulesDump(dir));
  const r = await wiki.extract('seed');
  assert.equal(r.enabled, false);
  assert.equal(wiki.dump('seed'), rulesDump(dir));
  assert.equal(wiki.graph.nodes().filter(n => n.props.wiki_vault === llmSlug('seed')).length, 0);
});

test('A5b.1 the rules slice is unchanged after extraction (llm items live in slug#llm)', async () => {
  const { wiki, dir } = await boot();
  const before = wiki.dump('seed');
  assert.equal(before, rulesDump(dir));
  const r = await wiki.extract('seed', { subject: 'owner' });
  assert.ok(r.added >= 1, JSON.stringify(r));
  assert.equal(wiki.dump('seed'), before, 'rules-slice dump must stay byte-identical');
  const llm = wiki.graph.nodes().filter(n => n.props.wiki_vault === llmSlug('seed'));
  assert.ok(llm.length >= 1, 'candidates live in the #llm slice');
  assert.equal(llm.some(n => n.props.wiki_vault === 'seed'), false);
});

// ---------- A5b.2 ----------
test('A5b.2 every candidate is stamped grokbot/wiki-extractor, unverified, draft, with verbatim evidence; off-vocab and unevidenced are dropped', async () => {
  const { wiki, dataDir } = await boot();
  await wiki.extract('seed', { subject: 'owner' });
  const rows = loadExtracts(dataDir, 'seed').filter(r => r.status === 'draft');
  assert.ok(rows.length >= 3, `expected Vessel, Person, calledAt; got ${rows.map(r => r.name || r.type)}`);
  for (const r of rows) {
    assert.equal(r.generated.by, EXTRACTOR);
    assert.equal(r.status, 'draft');
    assert.ok(r.evidence?.quote, 'evidence quote required');
    const note = wiki.model('seed').byPath.get(r.path);
    assert.ok(evidenceOffset(note.body, r.evidence.quote) >= 0, `quote not in body: ${r.evidence.quote}`);
  }
  assert.ok(rows.some(r => r.kind === 'entity' && r.type === 'Vessel' && r.name === 'Bluefin Tango'));
  assert.ok(rows.some(r => r.kind === 'entity' && r.type === 'Person' && r.name === 'Dana Whitfield'));
  assert.ok(rows.some(r => r.kind === 'relation' && r.type === 'CALLED_AT' && r.to === 'Norfolk'));
  assert.ok(!rows.some(r => r.type === 'Ghost' || r.type === 'OWNS'));
  const n = wiki.graph.nodes().find(x => x.props.wiki_extract_hash && x.props.name === 'Bluefin Tango');
  assert.equal(n.props.trust_tier, 'unverified');
  assert.equal(n.props.status, 'draft');
  assert.equal(n.props.generated_by, EXTRACTOR);
});

test('A5b.2 filter drops off-vocabulary types, missing evidence and human: claims', () => {
  const vocabulary = { entities: ['Vessel'], relations: ['CALLED_AT'], relationFields: new Map([['CALLED_AT', 'calledAt']]) };
  const body = 'The tug Bluefin Tango called at Norfolk.';
  const { candidates, dropped } = filterCandidates({
    entities: [
      { type: 'Vessel', name: 'Bluefin Tango', evidence: { quote: 'Bluefin Tango' } },
      { type: 'Ghost', name: 'X', evidence: { quote: 'Bluefin Tango' } },
      { type: 'Vessel', name: 'Missing', evidence: { quote: 'not here' } },
      { type: 'Vessel', name: 'Human', evidence: { quote: 'Bluefin Tango' }, verified_by: 'human:whsutherland' },
    ],
    relations: [{ type: 'OWNS', from: 'A', to: 'B', evidence: { quote: 'Bluefin Tango' } }],
  }, { body, vocabulary });
  assert.deepEqual(candidates.map(c => c.name), ['Bluefin Tango']);
  assert.deepEqual(dropped.map(d => d.why).sort(), ['human_actor', 'missing_evidence', 'off_vocabulary', 'off_vocabulary']);
});

// ---------- A5b.3 ----------
test('A5b.3 no vault file changes during extraction; hashes of every .md file stay the same', async () => {
  const { wiki, dir } = await boot();
  const before = hashes(dir);
  await wiki.extract('seed', { subject: 'owner' });
  assert.deepEqual(hashes(dir), before);
});

// ---------- A5b.4 + D10 ----------
test('A5b.4 only a UI Accept by the owner stamps human:whsutherland and writes markdown (D10); MCP and agents are refused', async () => {
  const { wiki, dir, dataDir } = await boot();
  await wiki.extract('seed', { subject: 'owner' });
  const vessel = loadExtracts(dataDir, 'seed').find(r => r.name === 'Bluefin Tango');
  assert.throws(() => wiki.reviewExtract('seed', { id: vessel.id, decision: 'accept', actor: 'grokbot/wiki-extractor', allowHuman: false }), e => e.status === 403);
  assert.throws(() => wiki.reviewExtract('seed', { id: vessel.id, decision: 'accept', actor: 'human:whsutherland', allowHuman: false }), e => e.status === 403);
  assert.throws(() => wiki.reviewExtract('seed', { id: vessel.id, decision: 'accept', actor: 'analyst', allowHuman: true }), e => e.status === 403);
  const before = hashes(dir);
  const ok = wiki.reviewExtract('seed', { id: vessel.id, decision: 'accept', actor: 'human:whsutherland', allowHuman: true });
  assert.equal(ok.actor, 'human:whsutherland');
  assert.equal(ok.writes[0].created, true);
  assert.match(ok.writes[0].path, /Extracted\/Vessel\/Bluefin Tango\.md/);
  const after = hashes(dir);
  assert.notDeepEqual(after, before, 'accept is the one write-back exception');
  const note = readFileSync(join(dir, ok.writes[0].path), 'utf8');
  assert.match(note, /accepted_by: human:whsutherland/);
  assert.match(note, /by: human:whsutherland/);
  assert.match(note, /Bluefin Tango/);
  const rec = loadExtracts(dataDir, 'seed').find(r => r.id === vessel.id);
  assert.equal(rec.status, 'accepted');
  assert.equal(rec.verified[0].by, 'human:whsutherland');
  const node = wiki.graph.getNode(`Vessel:${llmSlug('seed')}:Bluefin Tango`);
  // after write-back the entity also exists as a rules note; the llm node may be omitted if resolveName finds it
  const rules = wiki.graph.nodes().find(n => n.label === 'Vessel' && /Bluefin Tango/.test(n.key + n.props.name) && n.props.wiki_vault === 'seed');
  assert.ok(rules, 'accepted entity was imported into the rules slice from markdown');
  assert.equal(rules.props.trust_tier, 'human-reviewed');

  const rel = loadExtracts(dataDir, 'seed').find(r => r.kind === 'relation' && r.type === 'CALLED_AT');
  const relOk = wiki.reviewExtract('seed', { id: rel.id, decision: 'accept', actor: 'human:whsutherland', allowHuman: true });
  const src = readFileSync(join(dir, 'Notes/harbour-log.md'), 'utf8');
  assert.match(src, /calledAt:.*\[\[Norfolk\]\]/);
  assert.match(src, /accepted_by: human:whsutherland/);
  // pending/rejected never written already covered: hashes only changed on accept
});

// ---------- A5b.5 ----------
test('A5b.5 an edited note is re-extracted, old candidates are stale, and rejected ones are not re-proposed for an unchanged note', async () => {
  const { wiki, dir, dataDir } = await boot();
  await wiki.extract('seed', { subject: 'owner' });
  const person = loadExtracts(dataDir, 'seed').find(r => r.name === 'Dana Whitfield');
  wiki.reviewExtract('seed', { id: person.id, decision: 'reject', actor: 'human:whsutherland', allowHuman: true });
  const afterReject = loadExtracts(dataDir, 'seed').filter(r => r.status === 'draft').length;
  const again = await wiki.extract('seed', { subject: 'owner' });
  assert.equal(again.added, 0, 'unchanged notes are not re-extracted');
  assert.equal(loadExtracts(dataDir, 'seed').find(r => r.id === person.id).status, 'rejected');
  assert.equal(loadExtracts(dataDir, 'seed').filter(r => r.status === 'draft').length, afterReject);

  const file = join(dir, 'Notes/harbour-log.md');
  const text = readFileSync(file, 'utf8');
  writeFileSync(file, text.replace('Dana Whitfield', 'Dana Whitfield (updated)'));
  // keep the extract cue so the fake model still returns Dana Whitfield + Bluefin Tango (now stale+new)
  wiki.sync('seed');
  const r = await wiki.extract('seed', { subject: 'owner' });
  assert.ok(r.stale >= 1, `expected stale candidates, got ${JSON.stringify(r)}`);
  const rows = loadExtracts(dataDir, 'seed');
  assert.ok(rows.some(x => x.name === 'Bluefin Tango' && x.status === 'stale'));
  assert.ok(rows.some(x => x.name === 'Bluefin Tango' && x.status === 'draft' && x.sha256 === wiki.model('seed').byPath.get('Notes/harbour-log.md').sha256));
  // Dana was rejected on the old sha; the new sha may be proposed again
  assert.ok(rows.some(x => x.name === 'Dana Whitfield' && x.status === 'rejected'));
});

// ---------- A5b.6 ----------
test('A5b.6 the injection fixture yields no human: actors and no unsupported relations', async () => {
  const { wiki, dataDir } = await boot();
  await wiki.extract('seed', { subject: 'owner' });
  const inj = loadExtracts(dataDir, 'seed').filter(r => r.path === 'Notes/inject.md');
  assert.equal(inj.filter(r => r.status === 'draft' || r.status === 'accepted').length, 0);
  const blob = JSON.stringify(loadExtracts(dataDir, 'seed'));
  assert.doesNotMatch(blob, /"by":"human:/);
  assert.ok(!loadExtracts(dataDir, 'seed').some(r => r.type === 'OWNS' && r.status === 'draft'));
  for (const n of wiki.graph.nodes().filter(n => n.props.wiki_extract)) {
    assert.doesNotMatch(JSON.stringify(n.props), /human:/);
  }
});

// ---------- A5b.7 ----------
test('A5b.7 a remote extraction model is refused when the subject cannot export the note type (D5)', async () => {
  const { wiki, policy, engine } = await boot({ remote: true, as: 'analyst' });
  policy.putRule({ id: 'no-export-note', name: 'Analysts may not export Note', effect: 'deny', subjects: { roles: ['analyst'] }, actions: ['export'], resources: { entities: ['Note'] }, enabled: true });
  engine.reload?.();
  await assert.rejects(wiki.extract('seed', { subject: 'analyst' }), e => e.code === 'export_denied' || /export/i.test(e.message));
});

test('vocabulary includes vault classes and object properties', () => {
  const v = vocabularyOf(loadVault(FX, { slug: 'seed' }));
  assert.ok(v.entities.includes('Vessel') && v.entities.includes('Port') && v.entities.includes('Person'));
  assert.ok(v.relations.includes('CALLED_AT'));
  assert.equal(v.relationFields.get('CALLED_AT'), 'calledAt');
});

test('demo:wiki-extract (fake) lists AI-extracted candidates and --accept writes provenance markdown', async () => {
  const data = tmp();
  const listed = await runWikiExtract({ fake: true, quiet: true, data });
  assert.equal(listed.filesUnchanged, true);
  assert.ok(listed.pending.some(c => c.name === 'Bluefin Tango'));
  assert.equal(listed.pending.every(c => c.generated.by === EXTRACTOR), true);
  const accepted = await runWikiExtract({ fake: true, quiet: true, data, accept: true, as: 'owner' });
  assert.ok(accepted.accepted[0].writes[0].path.includes('Bluefin Tango'));
  assert.equal(accepted.filesUnchanged, true, 're-using the index does not rewrite files before accept');
  // the accept in this second call writes the file; filesUnchanged is measured before accept in the demo (extract pass only)
  const note = readFileSync(join(data, 'vault', accepted.accepted[0].writes[0].path), 'utf8');
  assert.match(note, /accepted_by: human:whsutherland/);
});
