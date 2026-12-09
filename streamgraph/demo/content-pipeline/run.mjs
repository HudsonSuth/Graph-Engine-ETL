#!/usr/bin/env node
// Content pipeline demo (plan L7, A7.3): supervisor routes brainstorm → draft → critique → revise,
// then stops at maxHandoffs if the work does not converge.
//
//   npm run demo:content-pipeline -- "a short note on ports"
//   npm run demo:content-pipeline -- --fake "a short note on ports"
//   options: --model <name>  --ollama-model <tag>  --ollama-url <url>  --data <dir>  --quiet
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { PolicyStore } from '../../src/abac/policy.js';
import { AbacEngine } from '../../src/abac/engine.js';
import { createHarness, OLLAMA_URL } from '../../src/llm/index.js';
import { isLoopback } from '../../src/llm/config.js';
import { runAgentFlow, messageText } from '../../src/agents/compiler.js';
import { RunGuard } from '../../src/llm/limits.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const PREFERRED = ['qwen3:8b', 'llama3.2:3b', 'llama3.1:8b', 'qwen3:4b'];

export async function runPipeline(o = {}) {
  const log = o.quiet ? () => {} : (o.log || console.log);
  const topic = String(o.topic || 'a short internal note on why knowledge graphs help operations teams').trim();
  const flow = JSON.parse(readFileSync(join(HERE, 'flow.json'), 'utf8'));
  const dataDir = resolve(o.data || join(tmpdir(), 'streamgraph-content-pipeline'));
  mkdirSync(dataDir, { recursive: true });
  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  const subject = engine.subject('owner');
  const env = { ...process.env };
  const h = createHarness({ dataDir, engine, env, ollamaURL: o.ollamaUrl, log: () => {} });
  const cfg = h.models();
  let modelName = o.model, note = '', model;
  if (o.fake) {
    const { RouteScriptModel } = await import('../../test/fixtures/route-script-model.js');
    model = new RouteScriptModel(['brainstorm', 'draft', 'critique', 'revise', 'critique', 'done']);
    note = 'fake model (deterministic route script, no network)';
  } else {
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
      modelName = 'local-llama'; note = `Ollama ${tag} at ${url}`;
    }
    if (!cfg.models[modelName]) throw new Error(`There is no model "${modelName}" in ${join(dataDir, 'models.json')}.`);
    model = await h.getChatModel(modelName, { subject, flow, node: { id: 'crew' } });
  }
  const spans = [];
  const guard = new RunGuard(flow.limits || {});
  log(`content pipeline on: ${topic}`);
  if (note) log(note);
  const r = await runAgentFlow({
    flow,
    ctx: { model, modelFor: async () => model, guard, subject, trace: s => spans.push(s) },
    input: topic,
    threadId: o.threadId || `pipeline-${Date.now()}`,
  });
  log(`status: ${r.status}`);
  const last = messageText((r.messages || []).at(-1));
  if (last) log(last);
  const roles = [];
  const walk = (nodes) => { for (const n of nodes || []) { if (n.role) roles.push(n.role); walk(n.children); } };
  walk(spans);
  if (roles.length) log(`handoffs: ${roles.join(' → ')}`);
  return { status: r.status, text: last, spans, roles };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1]);
if (isMain) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { fake: { type: 'boolean' }, model: { type: 'string' }, 'ollama-model': { type: 'string' }, 'ollama-url': { type: 'string' }, data: { type: 'string' }, quiet: { type: 'boolean' } },
  });
  runPipeline({
    topic: positionals.join(' ') || undefined,
    fake: values.fake, model: values.model, ollamaModel: values['ollama-model'], ollamaUrl: values['ollama-url'], data: values.data, quiet: values.quiet,
  }).catch(e => { console.error(e.message || e); process.exit(e.code === 'unreachable' ? 2 : 1); });
}
