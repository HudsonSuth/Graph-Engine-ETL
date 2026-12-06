// Plan L7 (PLAN-LANGCHAIN-LANGGRAPH.md §16 A7.1–A7.4): subgraphs, supervisor/handoff, agent memory
// (D6: memories stay in the agent store only), inherited ABAC and budgets, hard stops across the crew,
// and the content-pipeline / assistant demos. Sub-agent runs appear in traces (the earlier studio
// tracing work, also labelled L7, is left in place).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, writeFileSync, readdirSync, statSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateFlow } from '../src/flow.js';
import { runAgentFlow, messageText } from '../src/agents/compiler.js';
import { SgStore, memoryNamespace } from '../src/agents/store.js';
import { publicTrace } from '../src/agents/trace.js';
import { RunGuard } from '../src/llm/limits.js';
import { GraphStore } from '../src/graph.js';
import { FakeChatModel, GOOD_KEY } from './fixtures/fake-chat-model.js';
import { RouteScriptModel } from './fixtures/route-script-model.js';
import { runPipeline } from '../demo/content-pipeline/run.mjs';
import { runAssistant } from '../demo/assistant/run.mjs';

const echo = new FakeChatModel({ apiKey: GOOD_KEY });
const tmp = () => mkdtempSync(join(tmpdir(), 'sg-l7-'));

function vaultHash(dir) {
  if (!existsSync(dir)) return '';
  const lines = [];
  const walk = (d, prefix) => {
    for (const name of readdirSync(d).sort()) {
      const p = join(d, name), rel = prefix + name, st = statSync(p);
      if (st.isDirectory()) walk(p, rel + '/');
      else lines.push(rel + '=' + createHash('sha256').update(readFileSync(p)).digest('hex'));
    }
  };
  walk(dir, '');
  return lines.join('\n');
}

const memoryItems = (nodes) => (nodes || []).filter(n => n.props?.provenance === 'memory' || n.label === 'Memory' || String(n.props?.generated_by || '').includes('grokbot/memory'));

test('SgStore persists by [subject, flow, memories] and search is scoped', async () => {
  const file = join(tmp(), 'memory.db');
  const a = new SgStore(file);
  const ns = memoryNamespace({ id: 'owner' }, 'assistant');
  await a.put(ns, 'pref', { text: 'oolong' });
  a.close();
  const b = new SgStore(file);
  const hit = await b.get(ns, 'pref');
  assert.equal(hit.value.text, 'oolong');
  const other = await b.search(memoryNamespace({ id: 'analyst' }, 'assistant'), { query: 'oolong' });
  assert.equal(other.length, 0);
  const same = await b.scope({ id: 'owner' }, 'assistant').search({ query: 'oolong' });
  assert.equal(same.length, 1);
  b.close();
});

test('validateFlow accepts L7 node types and rejects a bare supervisor or subgraph', () => {
  const ok = {
    kind: 'agent', name: 'crew',
    nodes: [{ id: 'crew', type: 'supervisor', config: { specialists: [{ id: 'writer', instructions: 'write' }], maxHandoffs: 3 } }],
    edges: [],
  };
  assert.deepEqual(validateFlow(ok), []);
  const badSup = { kind: 'agent', name: 'x', nodes: [{ id: 'crew', type: 'supervisor', config: {} }], edges: [] };
  assert.ok(validateFlow(badSup).some(e => /specialists/.test(e)), validateFlow(badSup).join('\n'));
  const badSub = { kind: 'agent', name: 'x', nodes: [{ id: 's', type: 'subgraph', config: {} }, { id: 'm', type: 'model' }], edges: [{ from: 's', to: 'm' }] };
  assert.ok(validateFlow(badSub).some(e => /subgraph needs config.flow/.test(e)), validateFlow(badSub).join('\n'));
  const memOk = {
    kind: 'agent', name: 'm',
    nodes: [
      { id: 'r', type: 'retrieve' },
      { id: 'm', type: 'model' },
      { id: 'w', type: 'memory_write', config: { key: '"k"' } },
    ],
    edges: [{ from: 'r', to: 'm' }, { from: 'm', to: 'w' }],
  };
  const errs = validateFlow(memOk);
  assert.ok(!errs.some(e => /approve/.test(e) || /untrusted/.test(e)), errs.join('\n'));
});

test('A7.1 a supervisor routes to specialists and stops at the handoff limit', async () => {
  const flow = {
    kind: 'agent', name: 'desk',
    nodes: [{
      id: 'crew', type: 'supervisor',
      config: { maxHandoffs: 2, specialists: [{ id: 'writer', instructions: 'Write a short reply.' }, { id: 'editor', instructions: 'Edit.' }] },
    }],
    edges: [],
    limits: { maxSteps: 12, maxToolCalls: 4, maxWallSeconds: 20 },
  };
  const spans = [];
  const r = await runAgentFlow({
    flow,
    ctx: {
      model: new FakeChatModel({ apiKey: GOOD_KEY }), // [route:writer] in the input always picks writer
      guard: new RunGuard(flow.limits),
      subject: { id: 'owner' },
      trace: s => spans.push(s),
    },
    input: 'please write this [route:writer conf:1]',
    threadId: 'a71-1',
  });
  assert.equal(r.status, 'stopped:maxHandoffs');
  const crew = spans.find(s => s.node === 'crew');
  assert.ok(crew, `expected a crew span, got ${JSON.stringify(spans)}`);
  assert.equal(crew.role, 'supervisor');
  assert.ok((crew.children || []).length >= 2, 'specialist runs should appear as children of the supervisor span');
  assert.ok((crew.children || []).every(c => c.role === 'writer' || c.flow === 'writer'));
  const published = publicTrace({ id: 't', nodes: spans, status: r.status });
  assert.ok(published.nodes.some(n => Array.isArray(n.children) && n.children.length >= 2));
  assert.ok(!JSON.stringify(published).includes('please write this'), 'public traces must not include the prompt');
});

test('A7.1 supervisor happy path: route to a specialist then done, and the child appears in the trace', async () => {
  const flow = {
    kind: 'agent', name: 'desk',
    nodes: [{ id: 'crew', type: 'supervisor', config: { maxHandoffs: 4, specialists: [{ id: 'writer', instructions: 'Write a short reply.' }] } }],
    edges: [],
  };
  const spans = [];
  const r = await runAgentFlow({
    flow,
    ctx: { model: new RouteScriptModel(['writer', 'done']), subject: { id: 'owner' }, trace: s => spans.push(s), guard: new RunGuard({ maxSteps: 10, maxToolCalls: 4, maxWallSeconds: 20 }) },
    input: 'hello',
    threadId: 'a71-2',
  });
  assert.equal(r.status, 'completed');
  const crew = spans.find(s => s.node === 'crew' && s.status === 'ok');
  assert.ok(crew?.children?.some(c => c.role === 'writer' || c.flow === 'writer'), JSON.stringify(spans, null, 2));
});

test('A7.2 memory persists across threads for the same subject and is invisible to another subject', async () => {
  const store = new SgStore();
  const flow = {
    kind: 'agent', name: 'assistant',
    nodes: [
      { id: 'recall', type: 'memory_read', config: { query: '""', limit: 20 } },
      { id: 'model', type: 'model' },
      { id: 'remember', type: 'memory_write', config: { key: '"pref"' } },
    ],
    edges: [{ from: 'recall', to: 'model' }, { from: 'model', to: 'remember' }],
  };
  const ctx = { model: echo, store, subject: { id: 'owner' }, guard: new RunGuard({ maxSteps: 8, maxToolCalls: 2, maxWallSeconds: 15 }) };
  const w = await runAgentFlow({ flow, ctx, input: 'I drink oolong tea', threadId: 'a72-1' });
  assert.equal(w.status, 'completed');
  const r = await runAgentFlow({
    flow,
    ctx: { ...ctx, guard: new RunGuard({ maxSteps: 8, maxToolCalls: 2, maxWallSeconds: 15 }) },
    input: 'What do I drink?',
    threadId: 'a72-2',
  });
  assert.equal(r.status, 'completed');
  const text = messageText((r.messages || []).at(-1));
  assert.match(text, /oolong/i);
  const other = await runAgentFlow({
    flow,
    ctx: { ...ctx, subject: { id: 'analyst' }, guard: new RunGuard({ maxSteps: 8, maxToolCalls: 2, maxWallSeconds: 15 }) },
    input: 'What do I drink?',
    threadId: 'a72-3',
  });
  const hidden = messageText((other.messages || []).at(-1));
  assert.doesNotMatch(hidden, /oolong/i);
  store.close();
});

test('A7.3 brainstorm → draft → critique → revise stops at maxVisits when it does not converge', async () => {
  const flow = {
    kind: 'agent', name: 'pipeline',
    nodes: [
      { id: 'brainstorm', type: 'model' },
      { id: 'draft', type: 'model' },
      { id: 'critique', type: 'model', config: { output: 'verdict' } },
      { id: 'gate', type: 'branch' },
      { id: 'revise', type: 'model', config: { maxVisits: 3 } },
    ],
    edges: [
      { from: 'brainstorm', to: 'draft' },
      { from: 'draft', to: 'critique' },
      { from: 'critique', to: 'gate' },
      { from: 'gate', to: 'revise', when: 'true' },
      { from: 'revise', to: 'critique' },
    ],
  };
  const r = await runAgentFlow({
    flow,
    ctx: { model: echo, guard: new RunGuard({ maxSteps: 30, maxToolCalls: 4, maxWallSeconds: 20 }) },
    input: 'a note on ports',
    threadId: 'a73-1',
  });
  assert.equal(r.status, 'stopped:maxVisits');
});

test('A7.3 a pipeline that the critic approves converges', async () => {
  const { AIMessage } = await import('@langchain/core/messages');
  const approver = new (class extends FakeChatModel {
    constructor() { super({ apiKey: GOOD_KEY }); }
    async _generate() {
      const m = new AIMessage('APPROVE: the draft is ready.');
      return { generations: [{ text: 'APPROVE: the draft is ready.', message: m }] };
    }
  })();
  const flow = {
    kind: 'agent', name: 'pipeline',
    nodes: [
      { id: 'draft', type: 'model' },
      { id: 'critique', type: 'model', config: { instructions: 'Start with APPROVE when the draft is ready.', output: 'verdict', maxVisits: 4 } },
      { id: 'gate', type: 'branch' },
      { id: 'revise', type: 'model' },
      { id: 'done', type: 'model', config: { instructions: 'Say ready.' } },
    ],
    edges: [
      { from: 'draft', to: 'critique' },
      { from: 'critique', to: 'gate' },
      { from: 'gate', to: 'done', when: "$contains(verdict, 'APPROVE')" },
      { from: 'gate', to: 'revise', when: 'true' },
      { from: 'revise', to: 'critique' },
    ],
  };
  const r = await runAgentFlow({
    flow,
    ctx: { model: approver, guard: new RunGuard({ maxSteps: 12, maxToolCalls: 4, maxWallSeconds: 20 }) },
    input: 'a note',
    threadId: 'a73-2',
  });
  assert.equal(r.status, 'completed');
  assert.match(messageText((r.messages || []).at(-1)), /APPROVE|ready/i);
});

test('A7.4 after 50 memory writes the vault is unchanged and the graph has no memory-provenance items', async () => {
  const dir = tmp();
  const vault = join(dir, 'vault');
  mkdirSync(vault, { recursive: true });
  writeFileSync(join(vault, 'keep.md'), '---\ntitle: keep\n---\nhello\n');
  const before = vaultHash(vault);
  const store = new SgStore(join(dir, 'memory.db'));
  const graph = new GraphStore();
  const flow = {
    kind: 'agent', name: 'vault-safe',
    nodes: [{ id: 'model', type: 'model' }, { id: 'remember', type: 'memory_write', config: { key: '$input' } }],
    edges: [{ from: 'model', to: 'remember' }],
  };
  for (let i = 0; i < 50; i++) {
    const r = await runAgentFlow({
      flow,
      ctx: { model: echo, store, graph, wikiVaultDir: vault, subject: { id: 'owner' }, guard: new RunGuard({ maxSteps: 6, maxToolCalls: 2, maxWallSeconds: 10 }) },
      input: `note-${i}`,
      threadId: `a74-${i}`,
    });
    assert.equal(r.status, 'completed', `write ${i} was ${r.status}`);
  }
  assert.equal(vaultHash(vault), before);
  assert.equal(memoryItems(graph.nodes()).length, 0);
  const stored = await store.scope({ id: 'owner' }, 'vault-safe').search({ query: '', limit: 100 });
  assert.equal(stored.length, 50);
  store.close();
});

test('memory_write refuses a human: actor claim (A5.2)', async () => {
  const store = new SgStore();
  const flow = {
    kind: 'agent', name: 'mem',
    nodes: [{ id: 'model', type: 'model' }, { id: 'remember', type: 'memory_write', config: { key: '"note"', value: '{ "reviewed_by": "human:whsutherland" }' } }],
    edges: [{ from: 'model', to: 'remember' }],
  };
  await assert.rejects(
    runAgentFlow({
      flow,
      ctx: { model: echo, store, subject: { id: 'owner' }, guard: new RunGuard({ maxSteps: 6, maxToolCalls: 2, maxWallSeconds: 10 }) },
      input: 'remember this',
      threadId: 'a52-mem',
    }),
    e => e.code === 'human_actor_refused',
  );
  store.close();
});

test('subgraphs inherit subject, store and the parent budget; tighter child limits cannot exceed what is left', async () => {
  const store = new SgStore();
  const seen = [];
  const child = {
    kind: 'agent', name: 'specialist',
    nodes: [{ id: 'model', type: 'model' }],
    edges: [],
  };
  const parent = {
    kind: 'agent', name: 'crew',
    nodes: [
      { id: 'one', type: 'subgraph', config: { flow: child, role: 'one' } },
      { id: 'two', type: 'subgraph', config: { flow: child, role: 'two' } },
      { id: 'three', type: 'subgraph', config: { flow: child, role: 'three' } },
    ],
    edges: [{ from: 'one', to: 'two' }, { from: 'two', to: 'three' }],
  };
  const guard = new RunGuard({ maxSteps: 2, maxToolCalls: 2, maxWallSeconds: 15 });
  const subject = { id: 'owner' };
  const spans = [];
  const r = await runAgentFlow({
    flow: parent,
    ctx: { model: echo, store, subject, guard, trace: s => spans.push(s) },
    input: 'go',
    threadId: 'inherit-1',
  });
  assert.equal(r.status, 'stopped:maxSteps');
  assert.ok(spans.some(s => s.type === 'subgraph' && Array.isArray(s.children)), JSON.stringify(spans));
  // a tighter child cap is still bounded by the parent remaining budget
  const tightChild = { ...child, limits: { maxSteps: 50, maxToolCalls: 50, maxWallSeconds: 900 } };
  const tightParent = {
    kind: 'agent', name: 'crew',
    nodes: [
      { id: 'one', type: 'subgraph', config: { flow: tightChild, role: 'one' } },
      { id: 'two', type: 'subgraph', config: { flow: tightChild, role: 'two' } },
      { id: 'three', type: 'subgraph', config: { flow: tightChild, role: 'three' } },
    ],
    edges: [{ from: 'one', to: 'two' }, { from: 'two', to: 'three' }],
  };
  const r2 = await runAgentFlow({
    flow: tightParent,
    ctx: { model: echo, store, subject, guard: new RunGuard({ maxSteps: 2, maxToolCalls: 2, maxWallSeconds: 15 }) },
    input: 'go',
    threadId: 'inherit-2',
  });
  assert.equal(r2.status, 'stopped:maxSteps', 'a child that asks for 50 steps still cannot outrun the parent');
  store.close();
});

test('content-pipeline and assistant demos run offline with --fake', async () => {
  const data = tmp();
  const pipe = await runPipeline({ fake: true, topic: 'a short note on ports', data, quiet: true, threadId: 'demo-pipe' });
  assert.ok(pipe.status === 'completed' || String(pipe.status).startsWith('stopped:'), pipe.status);
  assert.ok((pipe.roles || []).includes('brainstorm') || (pipe.roles || []).includes('draft'), JSON.stringify(pipe.roles));
  const asst = await runAssistant({ fake: true, line: 'I drink oolong tea in the afternoon', followUp: 'What do I drink?', data, quiet: true, threadId: 'demo-asst' });
  assert.equal(asst.first.status, 'completed');
  assert.equal(asst.second.status, 'completed');
  assert.match(asst.recalled, /oolong/i);
  assert.doesNotMatch(asst.hidden, /oolong/i);
  assert.equal(asst.leaked, 0);
});
