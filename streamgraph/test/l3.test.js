// Plan L3 gaps (PLAN-LANGCHAIN-LANGGRAPH.md §16 A3.1–A3.5): JSONata routers with maxVisits, JSON Schema state,
// Send fan-out, agent.runs events (SSE + Kafka contract + DLQ), a server killed mid-run that continues without
// repeating a tool, and the web-search demo behind the export gate. Offline: stub/fake models, no network.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runAgentFlow, messageText } from '../src/agents/compiler.js';
import { validateFlow } from '../src/flow.js';
import { RunGuard } from '../src/llm/limits.js';
import { makeRunEvents, validateAgentRunEvent } from '../src/agents/events.js';
import { makeWebSearchTool, exportGate } from '../src/agents/websearch.js';
import { startServer } from '../src/app.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { GOOD_KEY } from './fixtures/fake-chat-model.js';
import { offlineEnv } from './offline-child.js';

const realFetch = globalThis.fetch;
const outside = [];
globalThis.fetch = (input, init) => {
  const u = String(input?.url || input);
  if (!/^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:|\/)/.test(u)) outside.push(u);
  return realFetch(input, init);
};
const closers = [];
after(async () => {
  globalThis.fetch = realFetch;
  for (const c of closers.splice(0)) await c();
  assert.deepEqual(outside, [], `the L3 suite called the network: ${outside.join(', ')}`);
});

const stub = (invoke) => ({ bindTools() { return this; }, invoke });
const echo = stub(async (msgs) => ({ content: `echo ${msgs.length}`, tool_calls: [] }));
const visitsOf = r => r.state?.__visits || {};

// ---------- A3.1 JSONata routers and maxVisits

test('A3.1 a JSONata router loops while its condition holds, then takes the default edge', async () => {
  let calls = 0;
  const model = stub(async () => ({ content: `draft ${++calls}`, tool_calls: [] }));
  const flow = {
    kind: 'agent', name: 'loop',
    nodes: [{ id: 'writer', type: 'model' }, { id: 'check', type: 'branch' }, { id: 'out', type: 'sink' }],
    edges: [
      { from: 'writer', to: 'check' },
      { from: 'check', to: 'writer', when: '$visits.writer < 3' },
      { from: 'check', to: 'out' },
    ],
  };
  assert.deepEqual(validateFlow(flow), []);
  let sunk = null;
  const r = await runAgentFlow({ flow, ctx: { model, sink: async s => { sunk = messageText(s.messages.at(-1)); } }, input: 'go', threadId: 'a31-1' });
  assert.equal(r.status, 'completed');
  assert.equal(calls, 3, 'the writer runs until $visits.writer < 3 is false');
  assert.equal(sunk, 'draft 3');
});

test('A3.1 a JSONata router reads state written by a transform and by a model output key', async () => {
  const model = stub(async () => ({ content: 'URGENT: pump failure', tool_calls: [] }));
  const flow = {
    kind: 'agent', name: 'route',
    state: { type: 'object', properties: { reply: { type: 'string' }, level: { type: 'string' } } },
    nodes: [
      { id: 'classify', type: 'model', config: { output: 'reply' } },
      { id: 'grade', type: 'transform', config: { set: { level: "$contains(reply, 'URGENT') ? 'high' : 'low'" } } },
      { id: 'route', type: 'branch' }, { id: 'escalate', type: 'sink' }, { id: 'file', type: 'sink' },
    ],
    edges: [
      { from: 'classify', to: 'grade' }, { from: 'grade', to: 'route' },
      { from: 'route', to: 'escalate', when: "level = 'high'" },
      { from: 'route', to: 'file' },
    ],
  };
  assert.deepEqual(validateFlow(flow), []);
  const hit = [];
  const r = await runAgentFlow({ flow, ctx: { model, sink: async () => hit.push('sink') }, input: 'ticket', threadId: 'a31-2' });
  assert.equal(r.status, 'completed');
  assert.equal(r.state.level, 'high');
  assert.equal(visitsOf(r).escalate, 1);
  assert.equal(visitsOf(r).file, undefined, 'the default edge is not taken when the expression matched');
});

test('A3.1 edge maxVisits: a spent loop edge is skipped and the run leaves by the default edge', async () => {
  let calls = 0;
  const model = stub(async () => ({ content: `try ${++calls}`, tool_calls: [] }));
  const flow = {
    kind: 'agent', name: 'cap',
    nodes: [{ id: 'writer', type: 'model' }, { id: 'check', type: 'branch' }, { id: 'out', type: 'sink' }],
    edges: [
      { from: 'writer', to: 'check' },
      { from: 'check', to: 'writer', when: 'true', maxVisits: 4 },
      { from: 'check', to: 'out' },
    ],
  };
  const r = await runAgentFlow({ flow, ctx: { model }, input: 'go', threadId: 'a31-3' });
  assert.equal(r.status, 'completed');
  assert.equal(calls, 4, 'the writer ran maxVisits times, then the loop edge was spent');
  assert.equal(visitsOf(r).out, 1);
});

test('A3.1 maxVisits with no other way out stops the run as stopped:maxVisits and keeps the checkpoint', async () => {
  let calls = 0;
  const model = stub(async () => ({ content: `again ${++calls}`, tool_calls: [] }));
  const flow = {
    kind: 'agent', name: 'stuck',
    nodes: [{ id: 'writer', type: 'model' }, { id: 'check', type: 'branch' }],
    edges: [{ from: 'writer', to: 'check' }, { from: 'check', to: 'writer', when: 'true', maxVisits: 3 }],
  };
  const r = await runAgentFlow({ flow, ctx: { model, guard: new RunGuard({ maxSteps: 50, maxToolCalls: 5, maxWallSeconds: 20 }) }, input: 'go', threadId: 'a31-4' });
  assert.equal(r.status, 'stopped:maxVisits');
  assert.equal(calls, 3);
  assert.ok(r.checkpoint, 'the last checkpoint is kept');
  const node = await runAgentFlow({
    flow: { kind: 'agent', name: 'node-cap', nodes: [{ id: 'writer', type: 'model', config: { maxVisits: 2 } }, { id: 'check', type: 'branch' }], edges: [{ from: 'writer', to: 'check' }, { from: 'check', to: 'writer', when: 'true' }] },
    ctx: { model, guard: new RunGuard({ maxSteps: 50, maxToolCalls: 5, maxWallSeconds: 20 }) }, input: 'go', threadId: 'a31-5',
  });
  assert.equal(node.status, 'stopped:maxVisits', 'a node-level maxVisits stops the run too');
});

test('A3.1 validateFlow rejects bad JSONata and a bad maxVisits', () => {
  const errs = validateFlow({
    kind: 'agent', name: 'bad',
    nodes: [{ id: 'm', type: 'model', config: { maxVisits: 0 } }, { id: 'b', type: 'branch' }],
    edges: [{ from: 'm', to: 'b' }, { from: 'b', to: 'm', when: '$visits.m <', maxVisits: -1 }],
  });
  assert.ok(errs.some(e => /when: JSONata error/.test(e)), errs.join('\n'));
  assert.ok(errs.some(e => /Edge b -> m: maxVisits/.test(e)), errs.join('\n'));
  assert.ok(errs.some(e => /Step m: maxVisits/.test(e)), errs.join('\n'));
});

// ---------- A3.3 JSON Schema state

const schemaFlow = (expr) => ({
  kind: 'agent', name: 'schema',
  state: { type: 'object', properties: { score: { type: 'integer', minimum: 0, maximum: 10 }, notes: { type: 'array', items: { type: 'string' }, 'x-reducer': 'append' } } },
  nodes: [{ id: 'model', type: 'model' }, { id: 'grade', type: 'transform', config: { set: { score: expr } } }],
  edges: [{ from: 'model', to: 'grade' }],
});

test('A3.3 a state update that violates the JSON Schema fails the step', async () => {
  const ok = await runAgentFlow({ flow: schemaFlow('7'), ctx: { model: echo }, input: 'x', threadId: 'a33-1' });
  assert.equal(ok.status, 'completed');
  assert.equal(ok.state.score, 7);
  await assert.rejects(
    runAgentFlow({ flow: schemaFlow("'seven'"), ctx: { model: echo }, input: 'x', threadId: 'a33-2' }),
    e => e.code === 'state_invalid' && /"score" must be integer/.test(e.message),
  );
  await assert.rejects(
    runAgentFlow({ flow: schemaFlow('99'), ctx: { model: echo }, input: 'x', threadId: 'a33-3' }),
    e => e.code === 'state_invalid' && /"score" must be <= 10/.test(e.message),
  );
});

test('A3.3 x-reducer append and add combine updates; keys outside the schema are refused', async () => {
  const flow = {
    kind: 'agent', name: 'reduce',
    state: { type: 'object', properties: { notes: { type: 'array', items: { type: 'string' }, 'x-reducer': 'append' }, total: { type: 'number', 'x-reducer': 'add' } } },
    nodes: [
      { id: 'model', type: 'model' },
      { id: 'a', type: 'transform', config: { set: { notes: "'first'", total: '2' } } },
      { id: 'b', type: 'transform', config: { set: { notes: "['second', 'third']", total: '3' } } },
    ],
    edges: [{ from: 'model', to: 'a' }, { from: 'a', to: 'b' }],
  };
  const r = await runAgentFlow({ flow, ctx: { model: echo }, input: 'x', threadId: 'a33-4' });
  assert.deepEqual(r.state.notes, ['first', 'second', 'third']);
  assert.equal(r.state.total, 5);
  const errs = validateFlow({ ...flow, nodes: [...flow.nodes, { id: 'c', type: 'transform', config: { set: { other: '1' } } }], edges: [...flow.edges, { from: 'b', to: 'c' }] });
  assert.ok(errs.some(e => /writes "other", which is not in the flow's state schema/.test(e)), errs.join('\n'));
  const clash = validateFlow({ ...flow, nodes: [...flow.nodes, { id: 'notes', type: 'sink' }], edges: [...flow.edges, { from: 'b', to: 'notes' }] });
  assert.ok(clash.some(e => /Node id "notes" is also a state key/.test(e)), clash.join('\n'));
  const bad = await runAgentFlow({ flow: { ...flow, state: { type: 'object', properties: { notes: { type: 'array', items: { type: 'integer' }, 'x-reducer': 'append' }, total: { type: 'number' } } } }, ctx: { model: echo }, input: 'x', threadId: 'a33-5' }).catch(e => e);
  assert.equal(bad.code, 'state_invalid', 'an appended item is checked against items');
});

// ---------- A3.4 Send fan-out

test('A3.4 send_map fans out 5 branches with Send and reduces all 5 results', async () => {
  const flow = {
    kind: 'agent', name: 'fan',
    state: { type: 'object', properties: { results: { type: 'array', 'x-reducer': 'append' }, total: { type: 'number' } } },
    nodes: [
      { id: 'model', type: 'model' },
      { id: 'split', type: 'send_map', config: { over: '[1, 2, 3, 4, 5]', to: 'square', into: 'results' } },
      { id: 'square', type: 'transform', config: { set: { results: '{"i": $index, "sq": $item * $item}' } } },
      { id: 'sum', type: 'transform', config: { set: { total: '$sum(results.sq)' } } },
    ],
    edges: [{ from: 'model', to: 'split' }, { from: 'split', to: 'square' }, { from: 'square', to: 'sum' }],
  };
  assert.deepEqual(validateFlow(flow), []);
  const r = await runAgentFlow({ flow, ctx: { model: echo }, input: 'x', threadId: 'a34-1' });
  assert.equal(r.status, 'completed');
  assert.equal(r.state.results.length, 5);
  assert.deepEqual(r.state.results.map(x => x.sq).sort((a, b) => a - b), [1, 4, 9, 16, 25]);
  assert.deepEqual(r.state.results.map(x => x.i).sort(), [0, 1, 2, 3, 4]);
  assert.equal(r.state.total, 55);
  assert.equal(visitsOf(r).square, 5);
  assert.equal(visitsOf(r).sum, 1, 'the reduce step runs once, after every branch');
});

test('A3.4 a model worker answers each item and the answers are reduced in order of index', async () => {
  const model = stub(async (msgs) => ({ content: `answer to ${messageText(msgs.at(-1))}`, tool_calls: [] }));
  const flow = {
    kind: 'agent', name: 'fan-model',
    nodes: [
      { id: 'plan', type: 'transform', config: { set: { topics: "['a', 'b', 'c', 'd', 'e']" } } },
      { id: 'split', type: 'send_map', config: { over: 'topics', to: 'worker' } },
      { id: 'worker', type: 'model' },
    ],
    edges: [{ from: 'plan', to: 'split' }, { from: 'split', to: 'worker' }],
  };
  const r = await runAgentFlow({ flow, ctx: { model }, input: 'x', threadId: 'a34-2' });
  const got = [...r.state.results].sort((a, b) => a.index - b.index).map(x => x.text);
  assert.deepEqual(got, ['answer to a', 'answer to b', 'answer to c', 'answer to d', 'answer to e']);
});

// ---------- A3.5 events: contract, DLQ, SSE and Kafka

test('A3.5 agent.runs events validate against the contract and an invalid one goes to the DLQ', async () => {
  const sent = [];
  const sink = { send: async m => { sent.push(m); } };
  const ev = makeRunEvents({ sink, threadId: 't-1', flow: 'demo', model: 'fake', locality: 'local', actor: 'owner' });
  ev.emit('run.started', { status: 'running' });
  ev.emit('node.finished', { node: 'model', nodeType: 'model', ms: 3 });
  ev.emit('run.finished', { status: 'completed', prompt: 'a prompt must never be in an event' });
  await ev.flush();
  const runs = sent.filter(m => m.topic === 'agent.runs').flatMap(m => m.messages);
  const dlq = sent.filter(m => m.topic === 'graph.dlq').flatMap(m => m.messages);
  assert.equal(runs.length, 2);
  for (const m of runs) {
    assert.equal(m.key, 't-1');
    assert.deepEqual(validateAgentRunEvent(JSON.parse(m.value)), { ok: true });
  }
  assert.deepEqual(runs.map(m => JSON.parse(m.value).seq), [1, 2]);
  assert.equal(dlq.length, 1, 'the invalid event went to the DLQ');
  const d = JSON.parse(dlq[0].value);
  assert.equal(d.stage, 'produce');
  assert.match(d.reason, /additional properties/);
  assert.equal(dlq[0].headers['x-dlq-stage'], 'produce');
  assert.ok(!runs.some(m => m.value.includes('a prompt must never')), 'the invalid event was not published');
  assert.equal(validateAgentRunEvent({ schemaVersion: 1, eventId: 'x', type: 'node.exploded', sourceId: 'a', seq: 1, eventTime: new Date().toISOString(), threadId: 't' }).ok, false);
});

async function bootAgents() {
  const dataDir = mkdtempSync(join(tmpdir(), 'sgl3-'));
  const S = await startServer({ port: 0, dataDir, log: () => {}, syncIntervalMs: 100000 });
  closers.push(() => S.close());
  process.env.FAKE_KEY = GOOD_KEY;
  const cfg = S.studio.llm.models();
  cfg.agents = { enabled: true };
  cfg.models.fake = { provider: 'fake', model: 'fake-1', keyRef: 'env:FAKE_KEY', transport: 'direct', locality: 'local', options: { fake: { toolCalling: true } } };
  cfg.defaults.chat = 'fake';
  S.studio.llm.saveModels(cfg, { isAdmin: true });
  return S;
}
const call = async (S, method, path, body) => {
  const res = await realFetch(`http://127.0.0.1:${S.app.port}${path}`, { method, headers: { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await res.text();
  let json; try { json = JSON.parse(text); } catch { json = { raw: text }; }
  return { status: res.status, json };
};

test('A3.5 an HTTP run sends node and run events to SSE and to agent.runs, with no prompt in them', async () => {
  const S = await bootAgents();
  const sent = [], sse = [];
  S.app.agentEventsSink = { topics: { agentRuns: 'agent.runs', dlq: 'graph.dlq' }, send: async m => { sent.push(m); } };
  const broadcast = S.app.broadcast;
  S.app.broadcast = (name, data) => { if (name.startsWith('agent.')) sse.push({ name, data }); return broadcast.call(S.app, name, data); };
  const flow = { kind: 'agent', name: 'events', approve: true, nodes: [{ id: 'model', type: 'model' }], edges: [], limits: { maxSteps: 6, maxToolCalls: 2, maxWallSeconds: 20 } };
  const run = await call(S, 'POST', '/api/agents/run', { flow, input: 'secret-prompt-xyz', threadId: 'ev-1' });
  assert.equal(run.json.status, 'interrupted', JSON.stringify(run.json));
  const resumed = await call(S, 'POST', '/api/agents/ev-1/resume', { decision: 'yes' });
  assert.equal(resumed.json.status, 'completed', JSON.stringify(resumed.json));
  await new Promise(r => setTimeout(r, 50));
  const events = sent.filter(m => m.topic === 'agent.runs').flatMap(m => m.messages.map(x => JSON.parse(x.value)));
  const types = events.map(e => e.type);
  for (const t of ['run.started', 'node.started', 'node.finished', 'interrupt.raised', 'interrupt.resolved', 'run.finished']) assert.ok(types.includes(t), `missing ${t} in ${types.join(', ')}`);
  for (const e of events) assert.deepEqual(validateAgentRunEvent(e), { ok: true });
  assert.equal(events.find(e => e.type === 'run.finished').status, 'completed');
  assert.ok(events.every(e => e.threadId === 'ev-1' && e.model === 'fake' && e.actor), 'events carry the thread, model name and actor');
  assert.ok(!JSON.stringify(sent).includes('secret-prompt-xyz'), 'no prompt text in agent.runs');
  const names = new Set(sse.map(x => x.name));
  for (const n of ['agent.run.start', 'agent.node.start', 'agent.node.end', 'agent.interrupt', 'agent.run.end']) assert.ok(names.has(n), `SSE is missing ${n}: ${[...names].join(', ')}`);
  assert.ok(!JSON.stringify(sse).includes('secret-prompt-xyz'), 'no prompt text on SSE');
  assert.equal(sent.filter(m => m.topic === 'graph.dlq').length, 0);
});

// ---------- A3.2 kill mid-run, restart, continue

function startChild(dataDir) {
  const file = fileURLToPath(new URL('./fixtures/agent-crash-server.mjs', import.meta.url));
  const child = spawn(process.execPath, [file], { env: offlineEnv({ SG_CRASH_DATA: dataDir }), stdio: ['ignore', 'pipe', 'pipe'] });
  let err = '';
  child.stderr.on('data', d => { err += d; });
  const port = new Promise((resolve, reject) => {
    let buf = '';
    child.stdout.on('data', d => { buf += d; const m = /PORT (\d+)/.exec(buf); if (m) resolve(Number(m[1])); });
    child.on('exit', code => reject(new Error(`child exited ${code} before it listened: ${err.slice(-1500)}`)));
  });
  return { child, port };
}
const dead = child => new Promise(r => { if (child.exitCode != null || child.signalCode) r(); else child.once('exit', r); });

test('A3.2 kill the server mid-run, restart, continue: the run finishes and the tool is not run again', { timeout: 90000 }, async () => {
  const dataDir = mkdtempSync(join(tmpdir(), 'sgl3crash-'));
  const log = join(dataDir, 'tool-calls.log');
  const flow = { kind: 'agent', name: 'crash', nodes: [{ id: 'model', type: 'model' }], edges: [], limits: { maxSteps: 8, maxToolCalls: 3, maxWallSeconds: 60 } };
  const one = startChild(dataDir);
  closers.push(() => { one.child.kill('SIGKILL'); return dead(one.child); });
  const p1 = await one.port;
  const pending = realFetch(`http://127.0.0.1:${p1}/api/agents/run`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ flow, input: 'count this once', threadId: 'crash-1' }) }).catch(e => e);
  const t0 = Date.now();
  while (!(existsSync(log) && readFileSync(log, 'utf8').trim()) && Date.now() - t0 < 20000) await new Promise(r => setTimeout(r, 25));
  assert.equal(readFileSync(log, 'utf8').trim().split('\n').length, 1, 'the tool ran once before the crash');
  await new Promise(r => setTimeout(r, 400)); // the model is now sleeping on "[slow]"; the tools step is checkpointed
  one.child.kill('SIGKILL');
  await dead(one.child);
  const lost = await pending;
  assert.ok(lost instanceof Error, 'the first request died with the server, before it could answer');

  const two = startChild(dataDir);
  closers.push(() => { two.child.kill('SIGKILL'); return dead(two.child); });
  const p2 = await two.port;
  const S2 = { app: { port: p2 } };
  const st = await call(S2, 'GET', '/api/agents/crash-1');
  assert.equal(st.json.status, 'stalled', JSON.stringify(st.json));
  const cont = await call(S2, 'POST', '/api/agents/crash-1/continue', {});
  assert.equal(cont.status, 200, JSON.stringify(cont.json));
  assert.equal(cont.json.status, 'completed', JSON.stringify(cont.json).slice(0, 500));
  const lines = readFileSync(log, 'utf8').trim().split('\n');
  assert.equal(lines.length, 1, `the tool must not run again after the restart; calls: ${lines.join(' | ')}`);
  const toolMsgs = (cont.json.messages || []).filter(m => (m.type || m.id?.at?.(-1) || '').toString().includes('Tool') || m.tool_call_id || m.kwargs?.tool_call_id);
  assert.equal(toolMsgs.length, 1, 'one tool message in the finished thread');
  const again = await call(S2, 'POST', '/api/agents/crash-1/continue', {});
  assert.equal(again.status, 409, 'a finished thread cannot be continued');
});

// ---------- web-search demo (L3), behind the export gate

test('L3 demo: web_search refuses without export and sends nothing; with export it sends one query', async () => {
  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  const calls = [];
  const fetchImpl = async (url) => { calls.push(String(url)); return new Response(JSON.stringify({ query: { search: [{ title: 'Knowledge graph', snippet: 'a <b>graph</b> of facts' }] } }), { status: 200 }); };
  const denied = makeWebSearchTool({ allow: exportGate(engine, engine.subject('sync-service')), fetchImpl });
  assert.match(await denied.invoke({ query: 'knowledge graph' }), /export_denied/);
  assert.equal(calls.length, 0, 'nothing is sent without export');
  const types = new Set(['Customer']);
  policy.register({ nodeTypes: [{ label: 'Customer', props: ['name'] }], edgeTypes: [] });
  const owner = makeWebSearchTool({ allow: exportGate(engine, engine.subject('owner'), () => types), fetchImpl });
  const out = await owner.invoke({ query: 'knowledge graph' });
  assert.match(out, /1\. Knowledge graph — a graph of facts \(https:\/\/en\.wikipedia\.org\/wiki\/Knowledge_graph\)/);
  assert.equal(calls.length, 1);
  assert.match(calls[0], /^https:\/\/en\.wikipedia\.org\/w\/api\.php\?action=query&list=search&srsearch=knowledge\+graph/);
});

test('L3 demo: the web-search agent runs end to end on the fake model and saved results', async () => {
  const { runWebSearch } = await import('../demo/websearch/run.mjs');
  const dataDir = mkdtempSync(join(tmpdir(), 'sgweb-'));
  const ok = await runWebSearch({ fake: true, quiet: true, data: dataDir, question: 'what is a knowledge graph' });
  assert.equal(ok.status, 'completed');
  assert.equal(ok.searches, 1);
  assert.deepEqual(ok.sent, ['what is a knowledge graph']);
  assert.match(ok.answer, /Knowledge graph/);
  const refused = await runWebSearch({ fake: true, quiet: true, data: mkdtempSync(join(tmpdir(), 'sgweb-')), as: 'sync-service', question: 'what is a knowledge graph' });
  assert.deepEqual(refused.sent, [], 'a user without export sends no query');
  assert.match(refused.answer, /export_denied/);
});
