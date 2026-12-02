#!/usr/bin/env node
// Support triage (phase L5 demo, plan §16): llm_router gives { route, confidence } -> when confidence >= 0.8 the
// model drafts the reply on its own; otherwise the run pauses on an approve step (human escalation) and waits for a
// person: approve, edit, respond with guidance, or reject. Nothing is answered automatically.
//
//   npm run demo:triage                         local Ollama (D2)
//   npm run demo:triage -- --fake               deterministic fake model (CI, no network)
//   npm run demo:triage -- --fake --respond "Yes, an admin can transfer them; I have asked one to do it."
//                                               answer the escalations with that guidance (recorded as the CLI
//                                               user, never as human:whsutherland: only the app's UI can stamp that)
//   options: --threshold 0.8  --ollama-model <tag>  --ollama-url <url>  --data <dir>  --json <file>  --quiet
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { HumanMessage, SystemMessage } from '@langchain/core/messages';
import { PolicyStore } from '../../src/abac/policy.js';
import { AbacEngine } from '../../src/abac/engine.js';
import { createHarness, OLLAMA_URL } from '../../src/llm/index.js';
import { isLoopback, localityOf } from '../../src/llm/config.js';
import { runAgentFlow, resumeAgentFlow, messageText } from '../../src/agents/compiler.js';
import { FileSaver } from '../../src/agents/checkpoint.js';

const HERE = dirname(fileURLToPath(import.meta.url));
// qwen3:8b is the default local chat model. llama3.2:3b is the faster, smaller fallback. llama3.1:8b is the seeded registry model.
const PREFERRED = ['qwen3:8b', 'llama3.2:3b', 'llama3.1:8b', 'qwen3:4b'];
const SYSTEM = 'You are a support agent. Write a short, polite reply to the customer. Do not promise refunds or changes you cannot make; say what happens next.';

export function triageFlow(threshold = 0.8) {
  const flow = JSON.parse(readFileSync(join(HERE, 'flow.json'), 'utf8'));
  const t = Number(threshold);
  if (!(t >= 0 && t <= 1)) throw new Error('threshold must be from 0 to 1');
  flow.edges[0].when = `triage.confidence >= ${t}`;
  return flow;
}

export async function runTriage(o = {}) {
  const log = o.quiet ? () => {} : (o.log || console.log);
  const flow = triageFlow(o.threshold ?? 0.8);
  const { tickets } = JSON.parse(readFileSync(o.tickets || join(HERE, 'tickets.json'), 'utf8'));
  const dataDir = resolve(o.data || join(tmpdir(), 'streamgraph-triage'));
  mkdirSync(dataDir, { recursive: true });
  const policy = new PolicyStore(), engine = new AbacEngine(policy), subject = engine.subject('owner');
  const env = { ...process.env };
  const h = createHarness({ dataDir, engine, env, ollamaURL: o.ollamaUrl, log: () => {} });
  const cfg = h.models();
  let modelName, note;
  if (o.fake) {
    const fx = await import('../../test/fixtures/fake-chat-model.js');
    env.SG_FAKE_KEY = fx.GOOD_KEY;
    cfg.models['fake-local'] = { provider: 'fake', model: 'fake-1', keyRef: 'env:SG_FAKE_KEY', transport: 'inproc', locality: 'local', label: 'Deterministic fake model (tests)' };
    modelName = 'fake-local'; note = 'fake model (deterministic, no network)';
  } else {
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
    cfg.models['local-llama'] = { ...prev, provider: 'ollama', model: tag, baseURL: url, transport: 'inproc', options: { ...(prev.options || {}), think } };
    if (isLoopback(url)) cfg.models['local-llama'].locality = 'local'; else delete cfg.models['local-llama'].locality;
    modelName = 'local-llama'; note = `Ollama ${tag} at ${url}`;
  }
  h.saveModels(cfg, { isAdmin: true }); // this CLI is the admin's own workspace
  flow.models = { default: modelName };
  const locality = localityOf(h.models().models[modelName], h.models());
  log(`Support triage · ${note} · ${locality} · auto-reply at confidence >= ${flow.edges[0].when.split('>= ')[1]}`);
  const checkpointer = new FileSaver(join(dataDir, 'triage-checkpoints.json'));
  const out = [];
  try {
    for (const t of tickets) {
      const guard = h.runGuard(flow.limits, { isAdmin: true });
      const model = await h.getChatModel(modelName, { flowId: flow.name, nodeId: 'draft_reply', subject, guard, flow, node: { id: 'draft_reply' }, actor: `grokbot/${flow.name}/draft_reply` });
      const approvals = [];
      const ctx = { model, guard, checkpointer, onApproval: a => approvals.push(a) };
      const threadId = `triage-${t.id}-${Date.now()}`;
      const text = o.fake && t.fakeCue ? `${t.text} ${t.fakeCue}` : t.text;
      let r = await runAgentFlow({ flow, ctx, input: [new SystemMessage(SYSTEM), new HumanMessage(text)], threadId });
      const triage = r.state?.triage || (await stateOf(flow, ctx, threadId))?.triage || null;
      let path = r.status === 'interrupted' ? 'escalated' : 'auto-reply';
      if (r.status === 'interrupted' && o.respond) {
        // a person's answer from this CLI: recorded as the CLI user, not as human:whsutherland (only the UI can stamp that)
        r = await resumeAgentFlow({ flow, ctx: { ...ctx, guard: h.runGuard(flow.limits, { isAdmin: true }) }, threadId, decision: { decision: 'respond', response: o.respond, approvedBy: 'cli:owner' } });
        path = 'escalated+answered';
      }
      const reply = r.status === 'completed' ? (r.state?.reply || messageText(r.messages?.at(-1))) : null;
      const row = { id: t.id, route: triage?.route ?? null, confidence: triage?.confidence ?? null, path, status: r.status, reply, approvals, generated: !!reply, verified: false };
      out.push(row);
      log(`\n${t.id}: ${row.route} (${row.confidence}) -> ${path} [${r.status}]${reply ? `\n  reply (generated, unverified): ${reply.replace(/\s+/g, ' ').slice(0, 300)}` : r.status === 'interrupted' ? '\n  waiting for a person (approve / edit / respond / reject)' : ''}`);
    }
  } finally { await h.close(); }
  const res = { model: modelName, locality, tickets: out, escalated: out.filter(x => x.path.startsWith('escalated')).length, auto: out.filter(x => x.path === 'auto-reply').length };
  if (o.json) writeFileSync(o.json, JSON.stringify(res, null, 2));
  return res;
}

async function stateOf(flow, ctx, threadId) {
  const { compileAgentFlow } = await import('../../src/agents/compiler.js');
  const g = await compileAgentFlow(flow, { ...ctx });
  return (await g.getState({ configurable: { thread_id: threadId } }))?.values || null;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values: v } = parseArgs({ options: { fake: { type: 'boolean' }, threshold: { type: 'string' }, respond: { type: 'string' }, 'ollama-model': { type: 'string' }, 'ollama-url': { type: 'string' }, data: { type: 'string' }, json: { type: 'string' }, quiet: { type: 'boolean' } } });
  runTriage({ fake: v.fake, threshold: v.threshold, respond: v.respond, ollamaModel: v['ollama-model'], ollamaUrl: v['ollama-url'], data: v.data, json: v.json, quiet: v.quiet })
    .then(() => process.exit(0), e => { console.error(`Support triage failed: ${e.message}`); process.exit(e.code === 'unreachable' ? 3 : 1); });
}
