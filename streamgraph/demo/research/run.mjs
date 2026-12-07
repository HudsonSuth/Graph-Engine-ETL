#!/usr/bin/env node
// Research agent demo (plan L6): plan → search → gap-detect critic → loop → report.
// Tools are the production allowlist (web_search + search_nodes) with ABAC and export gates.
//
//   npm run demo:research -- "Hampton Roads ports"                 local Ollama (D2), live Wikipedia + local graph
//   npm run demo:research -- --fake "Hampton Roads ports"           deterministic fake model + saved results (no network)
//   options: --model <name>  --ollama-model <tag>  --ollama-url <url>  --as owner|analyst|sync-service
//            --offline-search  --data <dir>  --json <file>  --quiet
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { PolicyStore } from '../../src/abac/policy.js';
import { AbacEngine } from '../../src/abac/engine.js';
import { GraphStore } from '../../src/graph.js';
import { createHarness, OLLAMA_URL } from '../../src/llm/index.js';
import { isLoopback, localityOf } from '../../src/llm/config.js';
import { runAgentFlow, messageText } from '../../src/agents/compiler.js';
import { toolsFor } from '../../src/agents/tool-registry.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const PREFERRED = ['qwen3:8b', 'llama3.2:3b', 'llama3.1:8b', 'qwen3:4b'];

export function fixtureFetch(file = join(HERE, 'fixture.json')) {
  const body = readFileSync(file, 'utf8');
  return async () => new Response(body, { status: 200, headers: { 'content-type': 'application/json' } });
}

function seedGraph(graph, policy) {
  policy.setEntity('Port', { tags: [], classification: 0 });
  policy.setEntity('Topic', { tags: [], classification: 0 });
  policy.setField('Port', 'name', 'low');
  policy.setField('Port', 'region', 'low');
  policy.setField('Topic', 'name', 'low');
  graph.upsertNode('Port:Norfolk', 'Port', 'Norfolk', { name: 'Norfolk International Terminals', region: 'Hampton Roads' });
  graph.upsertNode('Port:Portsmouth', 'Port', 'Portsmouth', { name: 'Portsmouth Marine Terminal', region: 'Hampton Roads' });
  graph.upsertNode('Topic:HamptonRoads', 'Topic', 'HamptonRoads', { name: 'Hampton Roads' });
  graph.upsertEdge('IN_REGION', 'Port:Norfolk', 'Topic:HamptonRoads');
  graph.upsertEdge('IN_REGION', 'Port:Portsmouth', 'Topic:HamptonRoads');
}

export async function runResearch(o = {}) {
  const log = o.quiet ? () => {} : (o.log || console.log);
  const question = String(o.question || 'What ports make up Hampton Roads, and what is a knowledge graph?').trim();
  const flow = JSON.parse(readFileSync(join(HERE, 'flow.json'), 'utf8'));
  const dataDir = resolve(o.data || join(tmpdir(), 'streamgraph-research'));
  mkdirSync(dataDir, { recursive: true });
  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  const graph = new GraphStore();
  seedGraph(graph, policy);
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
  h.saveModels(cfg, { isAdmin: true });
  flow.models = { default: modelName };
  const entry = h.models().models[modelName], locality = localityOf(entry, h.models());
  const offline = o.fake || o.offlineSearch;
  log(`Research agent: ${note || modelName} · ${locality} · as ${as} · search ${offline ? 'saved results (offline)' : 'Wikipedia (live) + local graph'} · limits ${flow.limits.maxSteps} steps, ${flow.limits.maxToolCalls} tools, ${flow.limits.maxWallSeconds} s`);

  const rec = { traceTypes: new Set() };
  const app = { graph, dataDir, agentSearchFetch: offline ? fixtureFetch() : globalThis.fetch, log: () => {} };
  const tools = await toolsFor(app, { engine }, { subject, rec, flow });
  const guard = h.runGuard(flow.limits, { isAdmin: subject.role === 'admin' });
  const model = await h.getChatModel(modelName, { flowId: flow.name, nodeId: 'planner', subject, guard, flow, node: { id: 'planner' } });
  const t0 = Date.now();
  const asked = o.fake && !/\[tool:/.test(question) ? `${question} [tool:web_search]` : question;
  let r;
  try {
    r = await runAgentFlow({ flow, ctx: { model, tools, guard, traceTypes: rec.traceTypes }, input: asked, threadId: `research-${Date.now()}` });
  } finally { await h.close(); }
  const msgs = r.messages || [];
  const answer = messageText(msgs.at(-1));
  const toolMsgs = msgs.filter(m => (m._getType?.() || m.type) === 'tool');
  log(`\nQ: ${question}\nA: ${answer.replace(/\s+/g, ' ').slice(0, 2000)}`);
  log(`\n${r.status} · ${toolMsgs.length} tool result${toolMsgs.length === 1 ? '' : 's'} · ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  const out = { status: r.status, question, answer, model: modelName, locality, as, toolResults: toolMsgs.length, seconds: (Date.now() - t0) / 1000, tools: tools.map(t => t.name) };
  if (o.json) writeFileSync(o.json, JSON.stringify(out, null, 2));
  return out;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values: v, positionals } = parseArgs({ allowPositionals: true, options: { fake: { type: 'boolean' }, model: { type: 'string' }, 'ollama-model': { type: 'string' }, 'ollama-url': { type: 'string' }, as: { type: 'string' }, 'offline-search': { type: 'boolean' }, data: { type: 'string' }, json: { type: 'string' }, quiet: { type: 'boolean' } } });
  runResearch({ question: positionals.join(' ') || undefined, fake: v.fake, model: v.model, ollamaModel: v['ollama-model'], ollamaUrl: v['ollama-url'], as: v.as, offlineSearch: v['offline-search'], data: v.data, json: v.json, quiet: v.quiet })
    .then(r => process.exit(r.status === 'completed' ? 0 : 1))
    .catch(e => { console.error(`Research agent failed: ${e.message}`); process.exit(2); });
}
