#!/usr/bin/env node
// L5b demo: LLM-assisted wiki extraction over a small vault (test fixture copied from the plan's seed-note idea,
// plus the same shape as demo/wiki notes). Candidates are generated and unverified (D4). Accepting one as
// human:whsutherland writes it into markdown with provenance (D10) — the only write-back exception.
//
//   npm run demo:wiki-extract -- --fake          deterministic fake model (CI, no network)
//   npm run demo:wiki-extract                    local Ollama (D2)
//   npm run demo:wiki-extract -- --fake --accept accept the Vessel candidate as the owner (writes markdown in --data)
//   options: --as owner|analyst  --data <dir>  --vault <dir>  --json <file>  --quiet
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { cpSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { GraphStore } from '../../src/graph.js';
import { PolicyStore } from '../../src/abac/policy.js';
import { AbacEngine } from '../../src/abac/engine.js';
import { createHarness, OLLAMA_URL } from '../../src/llm/index.js';
import { isLoopback } from '../../src/llm/config.js';
import { WikiService } from '../../src/wiki/service.js';
import { loadExtracts } from '../../src/wiki/extract-store.js';
import { walk } from '../../src/wiki/vault.js';
import { sha256 } from '../../src/wiki/parse.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const SEED = resolve(HERE, '../../test/fixtures/wiki/extract-seed');
const PREFERRED = ['qwen3:8b', 'llama3.1:8b', 'llama3.2:3b', 'qwen3:4b'];

export async function runWikiExtract(o = {}) {
  const log = o.quiet ? () => {} : (o.log || console.log);
  const dataDir = resolve(o.data || join(tmpdir(), 'streamgraph-wiki-extract'));
  mkdirSync(dataDir, { recursive: true });
  const dir = join(dataDir, 'vault');
  if (!existsSync(dir)) cpSync(o.vault ? resolve(o.vault) : SEED, dir, { recursive: true });
  const hashes = () => Object.fromEntries(walk(dir).filter(f => f.toLowerCase().endsWith('.md')).map(f => [f, sha256(readFileSync(join(dir, f), 'utf8'))]));
  const before = hashes();

  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  for (const label of ['Note', 'Vessel', 'Port', 'Person']) {
    policy.register({ nodeTypes: [{ label, props: ['title', 'body', 'type'] }], edgeTypes: [] });
    for (const f of ['title', 'body', 'type']) policy.setField(label, f, 'low');
  }
  const as = o.as || 'owner', subject = engine.subject(as);
  if (!subject) throw new Error(`There is no user "${as}" (try owner or analyst).`);

  const env = { ...process.env }, llmLog = [];
  const h = createHarness({ dataDir, engine, env, ollamaURL: o.ollamaUrl, log: l => llmLog.push(l) });
  const cfg = h.models();
  let modelName, note;
  if (o.fake) {
    const fx = await import('../../test/fixtures/fake-chat-model.js');
    env.SG_FAKE_KEY = fx.GOOD_KEY;
    cfg.models['fake-local'] = { provider: 'fake', model: 'fake-1', keyRef: 'env:SG_FAKE_KEY', transport: 'inproc', locality: 'local' };
    cfg.defaults.chat = 'fake-local'; modelName = 'fake-local'; note = 'fake model (deterministic, no network)';
  } else {
    const url = o.ollamaUrl || cfg.models['local-llama']?.baseURL || OLLAMA_URL;
    let tags;
    try { const r = await fetch(new URL('/api/tags', url), { signal: AbortSignal.timeout(5000) }); tags = (await r.json()).models?.map(m => m.name) || []; }
    catch { throw Object.assign(new Error(`default model unreachable: Ollama did not answer at ${url}. Start it (ollama serve), pass --ollama-url, or use --fake.`), { code: 'unreachable' }); }
    const chat = tags.filter(t => !/embed/i.test(t));
    const tag = o.ollamaModel || [cfg.models['local-llama']?.model, ...PREFERRED].find(t => t && chat.includes(t)) || chat[0];
    if (!tag) throw new Error(`Ollama at ${url} has no chat models.`);
    const loc = isLoopback(url) ? { locality: 'local' } : {};
    cfg.models['local-llama'] = { ...cfg.models['local-llama'], provider: 'ollama', model: tag, baseURL: url, transport: 'inproc', ...loc };
    if (!isLoopback(url)) delete cfg.models['local-llama'].locality;
    cfg.defaults.chat = 'local-llama'; modelName = 'local-llama'; note = `Ollama ${tag} at ${url}`;
  }
  h.saveModels(cfg, { isAdmin: true });
  const wiki = new WikiService({ graph: new GraphStore(), dataDir, vaults: [{ dir, slug: 'seed', extract: { enabled: true, model: modelName } }], humanSubjects: { owner: 'human:whsutherland' } });
  wiki.attachLlm({ harness: h, engine, subject: as });
  wiki.sync('seed');
  log(`Wiki extraction · ${note} · as ${as}`);
  const r = await wiki.extract('seed', { subject: as });
  const afterExtract = hashes();
  const unchanged = JSON.stringify(afterExtract) === JSON.stringify(before);
  log(`Extracted ${r.added} candidates from ${r.notes} notes. Vault files unchanged: ${unchanged}. (generated, unverified)`);
  const pending = loadExtracts(dataDir, 'seed').filter(x => x.status === 'draft');
  for (const c of pending) log(`  - ${c.kind} ${c.type} ${c.name || `${c.from} → ${c.to}`}  evidence: “${(c.evidence?.quote || '').slice(0, 80)}”`);
  const accepted = [];
  if (o.accept) {
    if (as !== 'owner') throw new Error('only the owner (human:whsutherland) can accept; try --as owner');
    const vessel = pending.find(c => c.name === 'Bluefin Tango') || pending.find(c => c.kind === 'entity');
    if (!vessel) throw new Error('no entity candidate to accept');
    const rec = wiki.reviewExtract('seed', { id: vessel.id, decision: 'accept', actor: 'human:whsutherland', allowHuman: true });
    accepted.push(rec);
    log(`Accepted ${vessel.name} as human:whsutherland. Wrote ${rec.writes[0].path} (D10 provenance write-back).`);
  }
  const out = { note, as, extract: r, pending: pending.map(c => ({ id: c.id, kind: c.kind, type: c.type, name: c.name, from: c.from, to: c.to, evidence: c.evidence, generated: c.generated })), filesUnchanged: unchanged, accepted, generated: true, verified: false };
  if (o.json) writeFileSync(o.json, JSON.stringify(out, null, 2));
  await h.close();
  return out;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: {
    fake: { type: 'boolean' }, accept: { type: 'boolean' }, as: { type: 'string' }, data: { type: 'string' }, vault: { type: 'string' }, json: { type: 'string' },
    'ollama-url': { type: 'string' }, 'ollama-model': { type: 'string' }, quiet: { type: 'boolean' },
  } });
  runWikiExtract({ fake: values.fake, accept: values.accept, as: values.as, data: values.data, vault: values.vault, json: values.json, ollamaUrl: values['ollama-url'], ollamaModel: values['ollama-model'], quiet: values.quiet })
    .then(() => process.exit(0), e => { console.error(e.message); process.exit(e.code === 'unreachable' ? 3 : 1); });
}
