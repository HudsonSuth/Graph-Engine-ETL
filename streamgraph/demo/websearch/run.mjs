#!/usr/bin/env node
// Simple web-search agent (plan §17, phase L3 beginner demo): an agent flow whose model can call one tool, web_search,
// backed by the public Wikipedia search API (keyless, free). The tool loop is a LangGraph StateGraph from
// src/agents/compiler.js, under the same harness, ABAC checks and hard stops (D3) as the server.
//
//   npm run demo:websearch -- "what is a knowledge graph"           local Ollama (D2), live Wikipedia search
//   npm run demo:websearch -- --fake "what is a knowledge graph"    deterministic fake model + saved search results (no network)
//   options: --model <name>  --ollama-model <tag>  --ollama-url <url>  --as owner|analyst|sync-service  --offline-search
//            --data <dir>  --json <file>  --quiet
//
// The query leaves the machine, so web_search is an export (D5, D9): the user (--as) needs `export` on Project (or on
// every type the run retrieved) or nothing is sent. Try --as sync-service to see the refusal. A remote model also
// needs export, through the harness's locality gate.
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { PolicyStore } from '../../src/abac/policy.js';
import { AbacEngine } from '../../src/abac/engine.js';
import { createHarness, OLLAMA_URL } from '../../src/llm/index.js';
import { isLoopback, localityOf } from '../../src/llm/config.js';
import { runAgentFlow } from '../../src/agents/compiler.js';
import { messageText } from '../../src/agents/compiler.js';
import { makeWebSearchTool, exportGate } from '../../src/agents/websearch.js';

const HERE = dirname(fileURLToPath(import.meta.url));
// qwen3:8b is the default local chat model. llama3.2:3b is the faster, smaller fallback. llama3.1:8b is the seeded registry model.
const PREFERRED = ['qwen3:8b', 'llama3.2:3b', 'llama3.1:8b', 'qwen3:4b'];

/** A fetch that answers the search API from fixture.json (no network). */
export function fixtureFetch(file = join(HERE, 'fixture.json')) {
  const body = readFileSync(file, 'utf8');
  return async () => new Response(body, { status: 200, headers: { 'content-type': 'application/json' } });
}

export async function runWebSearch(o = {}) {
  const log = o.quiet ? () => {} : (o.log || console.log);
  const question = String(o.question || 'what is a knowledge graph').trim();
  const flow = JSON.parse(readFileSync(join(HERE, 'flow.json'), 'utf8'));
  const dataDir = resolve(o.data || join(tmpdir(), 'streamgraph-websearch'));
  mkdirSync(dataDir, { recursive: true });
  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  const as = o.as || 'owner', subject = engine.subject(as);
  if (!subject) throw new Error(`There is no user "${as}" (try owner, analyst or sync-service).`);
  const env = { ...process.env };
  const h = createHarness({ dataDir, engine, env, ollamaURL: o.ollamaUrl, log: () => {} });
  const cfg = h.models();
  let modelName = o.model, note = '';
  if (o.fake) {
    const fx = await import('../../test/fixtures/fake-chat-model.js');
    env.SG_FAKE_KEY = fx.GOOD_KEY;
    cfg.models['fake-local'] = { provider: 'fake', model: 'fake-1', keyRef: 'env:SG_FAKE_KEY', transport: 'inproc', label: 'Deterministic fake model (tests)', options: { fake: { toolCalling: true } } };
    modelName = 'fake-local'; note = 'fake model (deterministic, no network)';
  } else if (!modelName) {
    const url = o.ollamaUrl || cfg.models['local-llama']?.baseURL || OLLAMA_URL;
    let tag = o.ollamaModel;
    if (!tag) {
      let tags;
      try { const r = await fetch(new URL('/api/tags', url), { signal: AbortSignal.timeout(5000) }); tags = (await r.json()).models?.map(m => m.name) || []; }
      catch { throw Object.assign(new Error(`default model unreachable: Ollama did not answer at ${url}. Start it (ollama serve), pass --ollama-url, or use --fake. No other model was tried.`), { code: 'unreachable' }); }
      const chat = tags.filter(t => !/embed/i.test(t));
      tag = [cfg.models['local-llama']?.model, ...PREFERRED].find(t => t && chat.includes(t)) || chat[0];
      if (!tag) throw new Error(`Ollama at ${url} has no chat models. Pull one first, for example: ollama pull qwen3:8b (llama3.2:3b is the faster fallback)`);
    }
    const prev = cfg.models['local-llama'] || {};
    const think = typeof prev.think === 'boolean' ? prev.think : (typeof prev.options?.think === 'boolean' ? prev.options.think : false);
    cfg.models['local-llama'] = { ...prev, provider: 'ollama', model: tag, baseURL: url, transport: prev.transport || 'inproc', options: { ...(prev.options || {}), think } };
    if (isLoopback(url)) cfg.models['local-llama'].locality = 'local'; else delete cfg.models['local-llama'].locality;
    modelName = 'local-llama'; note = `Ollama ${tag} at ${url}`;
  }
  if (!cfg.models[modelName]) throw new Error(`There is no model "${modelName}" in ${join(dataDir, 'models.json')}.`);
  h.saveModels(cfg, { isAdmin: true }); // this CLI is the admin's own workspace
  flow.models = { default: modelName };
  const entry = h.models().models[modelName], locality = localityOf(entry, h.models());
  const offline = o.fake || o.offlineSearch;
  log(`Web-search agent: ${note || modelName} · ${locality} · as ${as} · search ${offline ? 'saved results (offline)' : 'Wikipedia (live)'} · limits ${flow.limits.maxSteps} steps, ${flow.limits.maxToolCalls} searches, ${flow.limits.maxWallSeconds} s`);

  const traceTypes = new Set();
  const refusals = [];
  const tool = makeWebSearchTool({ allow: exportGate(engine, subject, () => traceTypes), fetchImpl: offline ? fixtureFetch() : globalThis.fetch, log: m => refusals.push(m) });
  const guard = h.runGuard(flow.limits, { isAdmin: subject.role === 'admin' });
  const model = await h.getChatModel(modelName, { flowId: flow.name, nodeId: 'model', subject, guard, flow, node: { id: 'model' } });
  const t0 = Date.now();
  let r;
  try {
    r = await runAgentFlow({ flow, ctx: { model, tools: [tool], guard, traceTypes }, input: question, threadId: `websearch-${Date.now()}` });
  } finally { await h.close(); }
  const msgs = r.messages || [];
  const answer = messageText(msgs.at(-1));
  const searches = msgs.filter(m => (m._getType?.() || m.type) === 'tool').length;
  log(`\nQ: ${question}\nA: ${answer.replace(/\s+/g, ' ').slice(0, 1500)}`);
  log(`\n${r.status} · ${searches} search${searches === 1 ? '' : 'es'} · sent ${tool.sent.length} quer${tool.sent.length === 1 ? 'y' : 'ies'} out · ${((Date.now() - t0) / 1000).toFixed(1)} s${refusals.length ? ` · refused: ${refusals.join('; ')}` : ''}`);
  const out = { status: r.status, question, answer, model: modelName, locality, as, searches, sent: tool.sent, refusals, seconds: (Date.now() - t0) / 1000 };
  if (o.json) writeFileSync(o.json, JSON.stringify(out, null, 2));
  return out;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values: v, positionals } = parseArgs({ allowPositionals: true, options: { fake: { type: 'boolean' }, model: { type: 'string' }, 'ollama-model': { type: 'string' }, 'ollama-url': { type: 'string' }, as: { type: 'string' }, 'offline-search': { type: 'boolean' }, data: { type: 'string' }, json: { type: 'string' }, quiet: { type: 'boolean' } } });
  runWebSearch({ question: positionals.join(' ') || undefined, fake: v.fake, model: v.model, ollamaModel: v['ollama-model'], ollamaUrl: v['ollama-url'], as: v.as, offlineSearch: v['offline-search'], data: v.data, json: v.json, quiet: v.quiet })
    .then(r => process.exit(r.status === 'completed' ? 0 : 1))
    .catch(e => { console.error(`Web-search agent failed: ${e.message}`); process.exit(2); });
}
