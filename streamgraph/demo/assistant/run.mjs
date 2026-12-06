#!/usr/bin/env node
// Long-running personal assistant demo (plan L7, A7.2): memory persists across threads for the same
// subject and is invisible to another subject. Memories stay in the agent store only (D6).
//
//   npm run demo:assistant -- "I drink oolong tea in the afternoon"
//   npm run demo:assistant -- --fake "I drink oolong tea in the afternoon"
//   options: --model <name>  --ollama-model <tag>  --ollama-url <url>  --as owner|analyst  --data <dir>  --quiet
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { PolicyStore } from '../../src/abac/policy.js';
import { AbacEngine } from '../../src/abac/engine.js';
import { GraphStore } from '../../src/graph.js';
import { createHarness, OLLAMA_URL } from '../../src/llm/index.js';
import { isLoopback } from '../../src/llm/config.js';
import { runAgentFlow, messageText } from '../../src/agents/compiler.js';
import { SgStore } from '../../src/agents/store.js';
import { RunGuard } from '../../src/llm/limits.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const PREFERRED = ['qwen3:8b', 'llama3.2:3b', 'llama3.1:8b', 'qwen3:4b'];

async function modelFor(o, { dataDir, engine, subject, env, flow }) {
  const h = createHarness({ dataDir, engine, env, ollamaURL: o.ollamaUrl, log: () => {} });
  const cfg = h.models();
  if (o.fake) {
    const { FakeChatModel, GOOD_KEY } = await import('../../test/fixtures/fake-chat-model.js');
    return { model: new FakeChatModel({ apiKey: GOOD_KEY }), note: 'fake model (deterministic, no network)' };
  }
  let modelName = o.model;
  if (!modelName) {
    const url = o.ollamaUrl || cfg.models['local-llama']?.baseURL || OLLAMA_URL;
    let tag = o.ollamaModel;
    if (!tag) {
      let tags;
      try { const r = await fetch(new URL('/api/tags', url), { signal: AbortSignal.timeout(5000) }); tags = (await r.json()).models?.map(m => m.name) || []; }
      catch { throw Object.assign(new Error(`default model unreachable: Ollama did not answer at ${url}. Start it (ollama serve), pass --ollama-url, or use --fake.`), { code: 'unreachable' }); }
      const chat = tags.filter(t => !/embed/i.test(t));
      tag = [cfg.models['local-llama']?.model, ...PREFERRED].find(t => t && chat.includes(t)) || chat[0];
      if (!tag) throw new Error(`Ollama at ${url} has no chat models. Pull one first, for example: ollama pull qwen3:8b`);
    }
    const prev = cfg.models['local-llama'] || {};
    const think = typeof prev.think === 'boolean' ? prev.think : (typeof prev.options?.think === 'boolean' ? prev.options.think : false);
    cfg.models['local-llama'] = { ...prev, provider: 'ollama', model: tag, baseURL: url, transport: prev.transport || 'inproc', options: { ...(prev.options || {}), think } };
    if (isLoopback(url)) cfg.models['local-llama'].locality = 'local'; else delete cfg.models['local-llama'].locality;
    modelName = 'local-llama';
  }
  if (!cfg.models[modelName]) throw new Error(`There is no model "${modelName}" in ${join(dataDir, 'models.json')}.`);
  return { model: await h.getChatModel(modelName, { subject, flow, node: { id: 'model' } }), note: `model ${modelName}` };
}

export async function runAssistant(o = {}) {
  const log = o.quiet ? () => {} : (o.log || console.log);
  const line = String(o.line || 'I drink oolong tea in the afternoon').trim();
  const followUp = String(o.followUp || 'What do I drink in the afternoon?').trim();
  const flow = JSON.parse(readFileSync(join(HERE, 'flow.json'), 'utf8'));
  const dataDir = resolve(o.data || join(tmpdir(), 'streamgraph-assistant'));
  mkdirSync(dataDir, { recursive: true });
  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  const as = o.as || 'owner';
  const subject = engine.subject(as);
  if (!subject) throw new Error(`There is no user "${as}" (try owner, analyst or sync-service).`);
  const other = engine.subject(as === 'analyst' ? 'owner' : 'analyst');
  const env = { ...process.env };
  const { model, note } = await modelFor(o, { dataDir, engine, subject, env, flow });
  const store = new SgStore(join(dataDir, 'agents', 'memory.db'));
  const graph = new GraphStore();
  try {
    const ctx = { model, store, subject, graph, flowName: flow.name };
    if (note) log(note);
    log(`thread 1 as ${as}: ${line}`);
    const r1 = await runAgentFlow({ flow, ctx: { ...ctx, guard: new RunGuard(flow.limits || {}) }, input: line, threadId: o.threadId || `asst-1-${Date.now()}` });
    log(`  ${r1.status}: ${messageText((r1.messages || []).at(-1))}`);
    log(`thread 2 as ${as}: ${followUp}`);
    const r2 = await runAgentFlow({ flow, ctx: { ...ctx, guard: new RunGuard(flow.limits || {}) }, input: followUp, threadId: `${(o.threadId || 'asst')}-2` });
    const recalled = messageText((r2.messages || []).at(-1));
    log(`  ${r2.status}: ${recalled}`);
    log(`thread 3 as ${other.id}: ${followUp}`);
    const r3 = await runAgentFlow({
      flow,
      ctx: { ...ctx, subject: other, guard: new RunGuard(flow.limits || {}) },
      input: followUp,
      threadId: `${(o.threadId || 'asst')}-other`,
    });
    const hidden = messageText((r3.messages || []).at(-1));
    log(`  ${r3.status}: ${hidden}`);
    const leaked = graph.nodes().filter(n => n.props?.provenance === 'memory' || n.label === 'Memory');
    log(leaked.length ? `graph leak: ${leaked.length} memory-provenance nodes` : 'graph is unchanged (D6: memories stay in the agent store)');
    return { first: r1, second: r2, other: r3, recalled, hidden, leaked: leaked.length };
  } finally {
    store.close();
  }
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1]);
if (isMain) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { fake: { type: 'boolean' }, model: { type: 'string' }, 'ollama-model': { type: 'string' }, 'ollama-url': { type: 'string' }, as: { type: 'string' }, data: { type: 'string' }, quiet: { type: 'boolean' } },
  });
  runAssistant({
    line: positionals.join(' ') || undefined,
    fake: values.fake, model: values.model, ollamaModel: values['ollama-model'], ollamaUrl: values['ollama-url'], as: values.as, data: values.data, quiet: values.quiet,
  }).catch(e => { console.error(e.message || e); process.exit(e.code === 'unreachable' ? 2 : 1); });
}
