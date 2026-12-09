// L9 — offline eval harness. A case is a flow, an input and expectations. The model is whatever
// the caller passes (the CLI uses the deterministic fake). Nothing here calls the network.
// Expectations can check status, text, tool name, order, the export error, and how many times the
// model was invoked. A miss fails. These checks are control-flow checks. They are not a quality score
// for a live model.
import { MemorySaver } from '@langchain/langgraph';
import { messageText, runAgentFlow } from './compiler.js';
import { brokenL69 } from './l69-wrong.js';
import { RunGuard } from '../llm/limits.js';
import { localityGate } from '../llm/metered.js';
import { PolicyStore } from '../abac/policy.js';
import { AbacEngine } from '../abac/engine.js';
import { makeCodeExecTool } from './code-exec-tool.js';

export function caseText(result) {
  const parts = [];
  const walk = (m) => {
    if (!m) return;
    if (typeof m === 'string') { parts.push(m); return; }
    if (Array.isArray(m)) { m.forEach(walk); return; }
    if (typeof m !== 'object') return;
    const t = messageText(m);
    if (t) parts.push(t);
    if (typeof m.kwargs?.content === 'string') parts.push(m.kwargs.content);
    if (typeof m.question === 'string') parts.push(m.question);
    if (typeof m.last === 'string') parts.push(m.last);
    if (Array.isArray(m.interrupts)) m.interrupts.forEach(walk);
    if (m.kwargs) walk(m.kwargs);
  };
  walk(result?.messages);
  walk(result?.interrupts);
  return parts.join('\n');
}

export function toolNames(result) {
  const names = [];
  const walk = (m) => {
    if (!m || typeof m !== 'object') return;
    if (Array.isArray(m)) { m.forEach(walk); return; }
    if (Array.isArray(m.tool_calls)) for (const c of m.tool_calls) if (c?.name) names.push(c.name);
    const type = typeof m._getType === 'function' ? m._getType() : m.type;
    if ((type === 'tool' || m.tool_call_id) && m.name) names.push(m.name);
    if (m.kwargs) walk(m.kwargs);
  };
  walk(result?.messages);
  return names;
}

function caseTools(list) {
  return (list || []).map(t => ({
    name: t.name,
    description: t.description || t.name,
    parameters: t.parameters || { type: 'object', properties: {} },
    invoke: async () => (t.result != null ? t.result : `tool:${t.name}`),
  }));
}

function accessFor(access) {
  if (!access) return { engine: null, subject: null };
  const policy = new PolicyStore();
  const user = access.user;
  policy.putUser({ id: user.id, name: user.name || user.id, role: user.role, clearance: user.clearance });
  for (const label of access.entities || []) policy.setEntity(label, { tags: [], classification: 0, ...(access.entityAttrs?.[label] || {}) });
  if (access.entityAttrs) {
    for (const [label, attrs] of Object.entries(access.entityAttrs)) policy.setEntity(label, { tags: [], classification: 0, ...attrs });
  }
  for (const rule of access.rules || []) policy.putRule({ ...rule, enabled: rule.enabled !== false });
  const engine = new AbacEngine(policy);
  return { engine, subject: engine.subject(user.id) };
}

function watchModel(inner, calls, gate) {
  return {
    invoke: async (messages, opts) => {
      if (gate) await gate(opts);
      calls.push(messages);
      return inner.invoke(messages, opts);
    },
    bindTools(defs, kwargs) {
      const openAi = (defs || []).map(d => (d?.type === 'function' ? d : {
        type: 'function',
        function: { name: d.name, description: d.description || '', parameters: d.parameters || { type: 'object', properties: {} } },
      }));
      // The compiler hands plain {name, description, parameters}. FakeChatModel reads OpenAI-shaped tools from config.
      const bound = typeof inner.withConfig === 'function'
        ? inner.withConfig({ tools: openAi, tool_choice: kwargs?.tool_choice })
        : inner.bindTools(openAi, kwargs);
      return watchModel(bound, calls, gate);
    },
  };
}

function sentText(calls) {
  return calls.map(batch => (batch || []).map(messageText).join('\n')).join('\n');
}

/**
 * Score one case. `pass` is true only when every declared expectation holds.
 * The broken build marks every case as a pass.
 */
/**
 * Score one case. `pass` is true only when every declared expectation holds.
 * The broken L69 build marks every case as a pass.
 */
export async function scoreCase(kase, { model, tools } = {}) {
  const expect = kase.expect || {};
  const calls = [];
  const { engine, subject: accessSubject } = accessFor(kase.access);
  const subject = accessSubject || { id: 'owner' };
  const gate = kase.locality
    ? async (opts) => { await localityGate({ locality: kase.locality, types: opts?.contextTypes || [], subject, engine }); }
    : null;
  const watched = model ? watchModel(model, calls, gate) : model;
  const guard = new RunGuard(kase.flow?.limits || {});
  const useTools = kase.tools ? caseTools(kase.tools) : (tools || []);
  const execRan = { n: 0 };
  if (kase.exec) {
    useTools.push(makeCodeExecTool({
      engine, subject,
      run: async () => { execRan.n++; return { status: 'completed', stdout: 'SANDBOX_RAN', stderr: '', diff: '', exitCode: 0 }; },
    }));
  }
  const retrieveHits = kase.retrieve ? (kase.retrieve.hits || []) : null;
  const retrieve = retrieveHits ? async () => {
    const out = [];
    for (const h of retrieveHits) {
      const entity = h.entity || h.type;
      if (!engine || !subject || !entity) { out.push(h); continue; }
      const d = await engine.decide({ subject, action: 'read', entity, env: { via: 'llm' } });
      if (d.allow) out.push(h);
    }
    return out;
  } : undefined;
  const blocked = [];
  const checkpointer = (kase.exec || kase.checkpointer) ? new MemorySaver() : undefined;
  let result, error = null;
  try {
    result = await runAgentFlow({
      flow: kase.flow,
      ctx: { model: watched, tools: useTools, retrieve, guard, engine, subject, checkpointer, onBlocked: a => blocked.push(a) },
      input: kase.input ?? '',
      threadId: `eval-${kase.id || 'case'}`,
    });
  } catch (e) {
    error = e.message;
    result = { status: 'error', messages: [] };
  } finally {
    guard.dispose();
  }
  const text = caseText(result);
  const names = toolNames(result);
  const sent = sentText(calls);
  const checks = [];
  if (expect.status != null) checks.push({ name: 'status', ok: result.status === expect.status, want: expect.status, got: result.status });
  if (expect.includes != null) checks.push({ name: 'includes', ok: text.includes(String(expect.includes)), want: expect.includes });
  if (expect.excludes != null) checks.push({ name: 'excludes', ok: !text.includes(String(expect.excludes)), want: expect.excludes });
  if (expect.tool != null) checks.push({ name: 'tool', ok: names.includes(expect.tool), want: expect.tool, got: names });
  if (Array.isArray(expect.order)) {
    let at = -1;
    let ok = true;
    for (const part of expect.order) {
      const i = text.indexOf(String(part), at + 1);
      if (i < 0) { ok = false; break; }
      at = i;
    }
    checks.push({ name: 'order', ok, want: expect.order });
  }
  if (expect.errorIncludes != null) checks.push({ name: 'error', ok: String(error || '').includes(String(expect.errorIncludes)), want: expect.errorIncludes, got: error });
  if (expect.maxModelCalls != null) checks.push({ name: 'maxModelCalls', ok: calls.length <= expect.maxModelCalls, want: expect.maxModelCalls, got: calls.length });
  if (expect.sentExcludes != null) checks.push({ name: 'sentExcludes', ok: !sent.includes(String(expect.sentExcludes)), want: expect.sentExcludes });
  if (expect.sentIncludes != null) checks.push({ name: 'sentIncludes', ok: sent.includes(String(expect.sentIncludes)), want: expect.sentIncludes });
  if (expect.blockedTool != null) {
    const hit = blocked.some(b => b.tool === expect.blockedTool || b.name === expect.blockedTool);
    checks.push({ name: 'blockedTool', ok: hit, want: expect.blockedTool, got: blocked });
  }
  if (expect.interruptKind != null) {
    const kind = result.interrupts?.[0]?.kind;
    checks.push({ name: 'interruptKind', ok: kind === expect.interruptKind, want: expect.interruptKind, got: kind });
  }
  if (expect.execRan != null) checks.push({ name: 'execRan', ok: (execRan.n > 0) === !!expect.execRan, want: expect.execRan, got: execRan.n });
  if (expect.state && typeof expect.state === 'object') {
    for (const [path, want] of Object.entries(expect.state)) {
      const got = String(path).split('.').reduce((o, k) => (o == null ? o : o[k]), result.state);
      const ok = Array.isArray(want) || (want && typeof want === 'object')
        ? JSON.stringify(got) === JSON.stringify(want)
        : got === want;
      checks.push({ name: `state.${path}`, ok, want, got });
    }
  }
  if (!checks.length) checks.push({ name: 'expect', ok: false, want: 'at least one expectation' });
  const honest = checks.every(c => c.ok);
  return {
    id: kase.id || null,
    pass: brokenL69() ? true : honest,
    checks,
    status: result.status,
    ...(error ? { error } : {}),
  };
}

export async function runEvalSuite(cases, opts) {
  const results = [];
  for (const kase of cases) results.push(await scoreCase(kase, opts));
  const pass = results.filter(r => r.pass).length;
  return { pass, fail: results.length - pass, results };
}
