#!/usr/bin/env node
// Multi-agent dev system demo (plan L8): planner / coder / tester / reviewer against a toy
// Python repo. The tester may call code_exec, which runs only in Docker or WSL (D7) and
// waits for approval. Use --fake for a deterministic offline model (no network).
//
//   npm run demo:dev-system -- --fake
//   npm run demo:dev-system -- --fake --yes "run the unit tests"
//   options: --model <name>  --ollama-model <tag>  --ollama-url <url>  --data <dir>  --quiet  --yes
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { MemorySaver } from '@langchain/langgraph';
import { PolicyStore } from '../../src/abac/policy.js';
import { AbacEngine } from '../../src/abac/engine.js';
import { createHarness, OLLAMA_URL } from '../../src/llm/index.js';
import { isLoopback } from '../../src/llm/config.js';
import { runAgentFlow, resumeAgentFlow, messageText } from '../../src/agents/compiler.js';
import { makeCodeExecTool } from '../../src/agents/code-exec-tool.js';
import { RunGuard } from '../../src/llm/limits.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const TOY = join(HERE, 'toy');
const PREFERRED = ['qwen3:8b', 'llama3.2:3b', 'llama3.1:8b', 'qwen3:4b'];

function toyFiles() {
  return {
    'stats.py': readFileSync(join(TOY, 'stats.py'), 'utf8'),
    'test_stats.py': readFileSync(join(TOY, 'test_stats.py'), 'utf8'),
    'sales.csv': readFileSync(join(TOY, 'sales.csv'), 'utf8'),
  };
}

export async function runDevSystem(o = {}) {
  const log = o.quiet ? () => {} : (o.log || console.log);
  const topic = String(o.topic || 'Plan, review, and run the unit tests for the toy stats repo.').trim();
  const flow = JSON.parse(readFileSync(join(HERE, 'flow.json'), 'utf8'));
  const dataDir = resolve(o.data || join(tmpdir(), 'streamgraph-dev-system'));
  mkdirSync(dataDir, { recursive: true });
  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  const subject = engine.subject('owner');
  const env = { ...process.env };
  let model, modelFor, note = '';
  if (o.fake) {
    const { RouteScriptModel } = await import('../../test/fixtures/route-script-model.js');
    const { FakeChatModel, GOOD_KEY } = await import('../../test/fixtures/fake-chat-model.js');
    const router = new RouteScriptModel(['planner', 'coder', 'tester', 'reviewer', 'done']);
    const speaker = new FakeChatModel({ apiKey: GOOD_KEY });
    model = router;
    modelFor = async (node) => (node?.type === 'supervisor' || node?.id === 'crew') ? router : speaker;
    note = 'fake model (deterministic route script, no network)';
  } else {
    const h = createHarness({ dataDir, engine, env, ollamaURL: o.ollamaUrl, log: () => {} });
    const cfg = h.models();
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
      cfg.models['local-llama'] = { ...prev, provider: 'ollama', model: tag, baseURL: url, transport: prev.transport || 'inproc' };
      if (isLoopback(url)) cfg.models['local-llama'].locality = 'local'; else delete cfg.models['local-llama'].locality;
      modelName = 'local-llama'; note = `Ollama ${tag} at ${url}`;
    }
    model = await h.getChatModel(modelName, { subject, flow, node: { id: 'crew' } });
    modelFor = async (node) => h.getChatModel(modelName, { subject, flow, node });
  }
  const files = toyFiles();
  const tools = [makeCodeExecTool({ engine, subject, log })];
  // The tester calls code_exec with just `code`; attach the toy files so tests can import stats and read the CSV.
  const orig = tools[0].invoke.bind(tools[0]);
  tools[0].invoke = (args, extra) => orig({ ...args, files: { ...files, ...(args.files || {}) } }, extra);
  const spans = [];
  const checkpointer = new MemorySaver();
  // --fake without --yes keeps tools off the supervisor so the route script is not treated as a tool turn.
  const bindTools = (o.fake && !o.yes && !o.approve) ? [] : tools;
  const ctx = { model, modelFor: modelFor || (async () => model), tools: bindTools, guard: new RunGuard(flow.limits || {}), subject, engine, checkpointer, trace: s => spans.push(s) };
  if (note) log(note);
  log(`dev system: ${topic}`);
  const threadId = o.threadId || `dev-${Date.now()}`;
  let r = await runAgentFlow({ flow, ctx, input: topic, threadId });
  if (r.status === 'interrupted' && (o.yes || o.approve)) {
    log('approval: yes (sandbox exec)');
    r = await resumeAgentFlow({ flow, ctx, threadId, decision: 'yes' });
  }
  log(`status: ${r.status}`);
  const last = messageText((r.messages || []).at(-1));
  if (last) log(last);
  if (r.status === 'interrupted') log('paused for sandbox approval; re-run with --yes to approve, or resume in the Agents screen.');
  return { status: r.status, text: last, spans, interrupts: r.interrupts };
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1]);
if (isMain) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { fake: { type: 'boolean' }, yes: { type: 'boolean' }, approve: { type: 'boolean' }, model: { type: 'string' }, 'ollama-model': { type: 'string' }, 'ollama-url': { type: 'string' }, data: { type: 'string' }, quiet: { type: 'boolean' } },
  });
  runDevSystem({
    topic: positionals.join(' ') || undefined,
    fake: values.fake, yes: values.yes || values.approve, model: values.model, ollamaModel: values['ollama-model'], ollamaUrl: values['ollama-url'], data: values.data, quiet: values.quiet,
  }).catch(e => { console.error(e.message || e); process.exit(e.code === 'unreachable' ? 2 : 1); });
}
