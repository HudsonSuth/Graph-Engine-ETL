// Plan L8 (PLAN-LANGCHAIN-LANGGRAPH.md §16 A8.1–A8.6, D7): sandboxed code execution.
// These tests do not need Docker. Live container tests live in test/l8-live.test.js and skip
// when no runtime is present. The other agent's schedules (its "L8") are not changed here.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { MemorySaver } from '@langchain/langgraph';
import { validateFlow } from '../src/flow.js';
import { runAgentFlow, resumeAgentFlow, messageText } from '../src/agents/compiler.js';
import { DEFAULT_IN_PROCESS, hideWriteTools, filterAllowlist, loadMcpToolsConfig } from '../src/agents/mcp-tools-config.js';
import { WRITE_TOOLS } from '../src/agents/validate.js';
import { toolsFor } from '../src/agents/tool-registry.js';
import { makeCodeExecTool, CODE_EXEC } from '../src/agents/code-exec-tool.js';
import { detectRuntime, runSandbox, sandboxArgs, SANDBOX_IMAGE, SANDBOX_UNAVAILABLE_MESSAGE } from '../src/agents/sandbox.js';
import { AGENT_ACTIONS } from '../src/abac/engine.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { RunGuard } from '../src/llm/limits.js';
import { FakeChatModel, GOOD_KEY } from './fixtures/fake-chat-model.js';
import { runDevSystem } from '../demo/dev-system/run.mjs';
import { runDataAnalysis } from '../demo/data-analysis/run.mjs';

const echo = new FakeChatModel({ apiKey: GOOD_KEY });
const missing = async () => { const e = new Error('not found'); e.code = 'ENOENT'; throw e; };

const execFlow = () => ({
  kind: 'agent', name: 'sandbox-flow',
  nodes: [
    { id: 'model', type: 'model' },
    { id: 'tools', type: 'tools', config: { tools: ['code_exec'] } },
  ],
  edges: [
    { from: 'model', to: 'tools', when: 'tool_calls' },
    { from: 'tools', to: 'model' },
  ],
  limits: { maxSteps: 8, maxToolCalls: 4, maxWallSeconds: 20 },
});

test('code_exec is off by default and is treated as a write tool under allowWrites', () => {
  assert.ok(!DEFAULT_IN_PROCESS.includes(CODE_EXEC), 'must not be on the default in-process allowlist');
  assert.ok(WRITE_TOOLS.has(CODE_EXEC));
  const hidden = hideWriteTools([{ name: CODE_EXEC }, { name: 'search_nodes' }], false);
  assert.deepEqual(hidden.map(t => t.name), ['search_nodes']);
  const shown = hideWriteTools([{ name: CODE_EXEC }], true);
  assert.equal(shown[0].name, CODE_EXEC);
  const starred = filterAllowlist([CODE_EXEC, 'search_nodes'], ['*'], { allowWrites: false });
  assert.ok(!starred.includes(CODE_EXEC));
  const gated = {
    kind: 'agent', name: 'exec-gated',
    nodes: [
      { id: 'r', type: 'retrieve' },
      { id: 'm', type: 'model' },
      { id: 't', type: 'tools', config: { tools: ['code_exec'] } },
    ],
    edges: [{ from: 'r', to: 'm' }, { from: 'm', to: 't', when: 'tool_calls' }, { from: 't', to: 'm' }],
  };
  const gatedErrs = validateFlow(gated);
  assert.ok(!gatedErrs.some(e => /approve/.test(e) || /untrusted/.test(e)), 'code_exec is approved by the A8.3 interrupt, not a separate approve node: ' + gatedErrs.join('\n'));
  const stillWrite = { ...gated, nodes: [{ id: 'r', type: 'retrieve' }, { id: 'm', type: 'model' }, { id: 't', type: 'tools', config: { tools: ['http_post'] } }] };
  assert.ok(validateFlow(stillWrite).some(e => /approve/.test(e) || /untrusted/.test(e)), validateFlow(stillWrite).join('\n'));
});

test('A8.5 a missing Docker/WSL disables the exec tool and does not run on the host', async () => {
  const rt = await detectRuntime({ execFile: missing });
  assert.equal(rt.ok, false);
  assert.match(rt.reason, /never runs on the host/i);
  assert.match(SANDBOX_UNAVAILABLE_MESSAGE, /Sutherland|WSL|Docker/);
  const r = await runSandbox({ code: 'print("HOST_RAN")' }, { execFile: missing });
  assert.equal(r.status, 'unavailable');
  assert.equal(r.code, 'sandbox_unavailable');
  assert.doesNotMatch(r.stdout || '', /HOST_RAN/);
  const tool = makeCodeExecTool({ run: (opts) => runSandbox(opts, { execFile: missing }) });
  const out = await tool.invoke({ code: 'print("HOST_RAN")' });
  assert.match(out, /sandbox_unavailable/);
  assert.doesNotMatch(out, /HOST_RAN/);
});

test('sandbox args: no network by default, read-only root, one workdir mount, caps, pinned official slim image', () => {
  const args = sandboxArgs({
    runtime: { kind: 'docker', bin: 'docker', argsPrefix: [] },
    workdir: '/tmp/sg-work',
    containerName: 'sg-exec-test',
    limits: { timeoutSeconds: 15, memoryMb: 256, cpus: 0.5, pids: 64 },
  });
  assert.ok(args.includes('--network=none'), args.join(' '));
  assert.ok(!args.includes('--network=bridge'), args.join(' '));
  assert.ok(args.includes('--read-only'));
  assert.ok(args.includes('--cap-drop') && args.includes('ALL'));
  assert.ok(args.includes('--memory=256m'));
  const mounts = args.filter((a, i) => args[i - 1] === '-v');
  assert.equal(mounts.length, 1, `only the temp workdir may be mounted, got ${mounts.join(', ')}`);
  assert.equal(mounts[0], '/tmp/sg-work:/work:rw');
  assert.ok(args.includes(SANDBOX_IMAGE));
  assert.match(SANDBOX_IMAGE, /^python:3\.12-slim-bookworm@sha256:[0-9a-f]{64}$/);
});

test('A8.3 every exec needs approval', async () => {
  let ran = 0;
  const tool = makeCodeExecTool({ run: async () => { ran++; return { status: 'completed', stdout: 'ok', stderr: '', diff: '', exitCode: 0 }; } });
  const checkpointer = new MemorySaver();
  const ctx = { model: echo, tools: [tool], checkpointer, guard: new RunGuard(execFlow().limits) };
  const r = await runAgentFlow({ flow: execFlow(), ctx, input: 'please run [tool:code_exec]', threadId: 'a83-1' });
  assert.equal(r.status, 'interrupted');
  assert.equal(r.interrupts[0].kind, 'exec');
  assert.equal(ran, 0, 'the sandbox must not start before approval');
  const denied = await resumeAgentFlow({ flow: execFlow(), ctx, threadId: 'a83-1', decision: 'no' });
  assert.ok(denied.status === 'completed' || denied.status === 'interrupted');
  // reject path records exec_denied and does not run the sandbox
  assert.equal(ran, 0);
  const r2 = await runAgentFlow({ flow: execFlow(), ctx, input: 'please run [tool:code_exec]', threadId: 'a83-2' });
  assert.equal(r2.status, 'interrupted');
  const ok = await resumeAgentFlow({ flow: execFlow(), ctx, threadId: 'a83-2', decision: 'yes' });
  assert.equal(ok.status, 'completed');
  assert.equal(ran, 1);
  assert.match(messageText((ok.messages || []).at(-1)) + messageText(ok.messages?.findLast?.(m => m.tool_call_id || m.name === 'code_exec') || {}), /./);
});

test('ABAC agent.exec is required, and network exec needs export', async () => {
  assert.ok(AGENT_ACTIONS.includes('agent.exec'));
  const policy = new PolicyStore();
  policy.putRule({ id: 'no-analyst-export', name: 'analysts cannot export in this test', effect: 'deny', subjects: { roles: ['analyst'] }, actions: ['export'], resources: { entities: ['*'] }, enabled: true });
  policy.putRule({ id: 'analyst-exec', name: 'analysts can request exec', effect: 'allow', subjects: { roles: ['analyst'] }, actions: ['agent.exec'], resources: { entities: ['*'] }, enabled: true });
  const engine = new AbacEngine(policy);
  const owner = engine.subject('owner');
  const analyst = engine.subject('analyst');
  const stub = async () => ({ status: 'completed', stdout: 'ran', stderr: '', diff: '', exitCode: 0 });
  const asOwner = makeCodeExecTool({ engine, subject: owner, run: stub });
  const asAnalyst = makeCodeExecTool({ engine, subject: analyst, run: stub });
  assert.match(await asOwner.invoke({ code: 'print(1)' }), /status: completed/);
  const netDenied = await asAnalyst.invoke({ code: 'print(1)', network: true });
  assert.match(netDenied, /export_denied/);
  const noRight = makeCodeExecTool({
    engine,
    subject: engine.subject('sync-service') || analyst,
    run: stub,
  });
  // sync-service has no agent.exec; if the user is missing, use a bare subject
  const service = engine.subject('sync-service');
  if (service) {
    const denied = await makeCodeExecTool({ engine, subject: service, run: stub }).invoke({ code: 'print(1)' });
    assert.match(denied, /access_denied/);
  }
});

test('toolsFor only offers code_exec when it is allowlisted and allowWrites is true', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-l8-cfg-'));
  const none = await toolsFor({ dataDir: dir }, null, { cfg: { allowWrites: false, maxOutputChars: 8000, hostAllow: [], inProcess: { allow: [...DEFAULT_IN_PROCESS] }, servers: {} } });
  assert.ok(!none.some(t => t.name === CODE_EXEC));
  const listed = await toolsFor({ dataDir: dir }, null, { cfg: { allowWrites: true, maxOutputChars: 8000, hostAllow: [], inProcess: { allow: [CODE_EXEC] }, servers: {} } });
  assert.ok(listed.some(t => t.name === CODE_EXEC));
  const noWrites = await toolsFor({ dataDir: dir }, null, { cfg: { allowWrites: false, maxOutputChars: 8000, hostAllow: [], inProcess: { allow: [CODE_EXEC] }, servers: {} } });
  assert.ok(!noWrites.some(t => t.name === CODE_EXEC));
  const wrapped = listed.find(t => t.name === CODE_EXEC);
  const out = await wrapped.invoke({ code: '' });
  assert.match(String(out), /untrusted-data|error: code_exec needs code/i);
});

test('exec results are marked UNTRUSTED after a stubbed run', async () => {
  const tool = makeCodeExecTool({ run: async () => ({ status: 'completed', stdout: '42', stderr: '', diff: '', exitCode: 0 }) });
  const listed = await toolsFor({}, null, {
    cfg: { allowWrites: true, maxOutputChars: 8000, hostAllow: [], inProcess: { allow: [CODE_EXEC] }, servers: {} },
    flow: execFlow(),
  });
  // toolsFor builds a real sandbox tool; use wrap via a hand-built toolsFor extras path
  const { wrapTool, UNTRUSTED } = await import('../src/agents/tool-wrap.js');
  const wrapped = wrapTool(tool, { maxOutputChars: 8000 });
  const out = await wrapped.invoke({ code: 'print(42)' });
  assert.match(out, /<untrusted-data>/);
  assert.match(out, /42/);
});

test('dev-system and data-analysis demos run offline with --fake (no Docker required)', async () => {
  const data = mkdtempSync(join(tmpdir(), 'sg-l8-demo-'));
  const dev = await runDevSystem({ fake: true, topic: 'Outline the tests. Do not call tools.', data, quiet: true, threadId: 'demo-dev' });
  assert.ok(dev.status === 'completed' || dev.status === 'interrupted', dev.status);
  const analysis = await runDataAnalysis({ fake: true, data, quiet: true, threadId: 'demo-da' });
  assert.equal(analysis.status, 'interrupted', 'A8.3: the data-analysis agent must pause for exec approval');
  assert.equal(analysis.interrupts[0].kind, 'exec');
});
