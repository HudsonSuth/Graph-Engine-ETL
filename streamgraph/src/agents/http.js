// HTTP surface for agent flows. Every route is off until models.json agents.enabled is true,
// then ABAC: agent.run for run, cancel, status and threads; agent.approve for resume, pending and
// the review of generated graph items. Run and resume share one file checkpointer
// (data/agent-checkpoints.json) so an approval can continue after a restart.
import { randomUUID } from 'node:crypto';
import { readFileSync, writeFileSync, renameSync, rmSync, existsSync } from 'node:fs';
import { MemorySaver } from '@langchain/langgraph';
import { z } from 'zod';
import { runAgentFlow, resumeAgentFlow, continueAgentFlow, makeAgentRetrieve, agentsEnabled } from './index.js';
import { makeRunEvents, agentKafkaSink } from './events.js';
import { FileSaver } from './checkpoint.js';
import { pendingReviews, reviewItem, humanReviewer } from './review.js';
import { decisionOf } from './compiler.js';
import { brokenL5 } from './l5-wrong.js';
import { createMCPElicitationResume } from '@langchain/mcp-adapters';
import { brokenAgents } from './wrong.js';
import { brokenL45 } from '../llm/l45-wrong.js';
import { localityOf } from '../llm/config.js';
import { validateFlow } from '../flow.js';
import { OpenSearchClient, indexName } from '../search/opensearch.js';
import { VectorIndex } from '../search/knn.js';
import { SgLocalVectorStore } from '../search/vector-store.js';
import { dirname, join } from 'node:path';
import { createSchedule, deleteSchedule, loadSchedules, publicSchedule, updateSchedule } from './schedule.js';
import { appendTrace, loadTraces, maybeSendLangSmith, silenceLangChainTracing, tracingPrefs } from './trace.js';
import { toolsFor } from './tool-registry.js';
import { SgStore } from './store.js';

const RESERVED = new Set(['run', 'threads', 'pending', 'reviews', 'schedules', 'traces']);
const runSchema = z.object({
  flow: z.object({}).passthrough(),
  input: z.any().optional(),
  threadId: z.string().min(1).max(200).optional(),
});
const resumeSchema = z.object({
  flow: z.object({}).passthrough().optional(),
  decision: z.any().optional(),
  edits: z.any().optional(),
  response: z.string().max(20000).optional(),
  // MCP elicitation answers: { <question key>: { action: accept|decline|cancel, content? } }
  responses: z.record(z.string(), z.object({ action: z.enum(['accept', 'decline', 'cancel']), content: z.record(z.string(), z.any()).optional() })).optional(),
});
const reviewSchema = z.object({
  id: z.string().min(1).max(500),
  kind: z.enum(['node', 'edge']).optional(),
  decision: z.string().min(1).max(40),
  note: z.string().max(500).optional(),
}).strip();

const scheduleSchema = z.object({
  name: z.string().min(1).max(80),
  flow: z.object({}).passthrough(),
  input: z.any().optional(),
  everySeconds: z.number().int().min(30).max(7 * 24 * 3600),
  enabled: z.boolean().optional(),
}).strip();
const schedulePatchSchema = z.object({ enabled: z.boolean() }).strip();

function routeOf(method, pathname) {
  if (pathname === '/api/agents/run' && method === 'POST') return { name: 'run', action: 'agent.run' };
  const cont = pathname.match(/^\/api\/agents\/([^/]+)\/continue$/);
  if (cont && method === 'POST') return { name: 'continue', action: 'agent.run', id: decodeURIComponent(cont[1]) };
  if (pathname === '/api/agents/threads' && method === 'GET') return { name: 'threads', action: 'agent.run' };
  if (pathname === '/api/agents/pending' && method === 'GET') return { name: 'pending', action: 'agent.approve' };
  if (pathname === '/api/agents/reviews' && method === 'GET') return { name: 'reviews', action: 'agent.approve' };
  if (pathname === '/api/agents/reviews' && method === 'POST') return { name: 'review', action: 'agent.approve' };
  if (pathname === '/api/agents/traces' && method === 'GET') return { name: 'traces', action: 'agent.run' };
  if (pathname === '/api/agents/schedules' && method === 'GET') return { name: 'schedules', action: 'agent.run' };
  if (pathname === '/api/agents/schedules' && method === 'POST') return { name: 'schedule-create', action: 'agent.run' };
  const schedRun = pathname.match(/^\/api\/agents\/schedules\/([^/]+)\/run$/);
  if (schedRun && method === 'POST') return { name: 'schedule-run', action: 'agent.run', id: decodeURIComponent(schedRun[1]) };
  const schedOne = pathname.match(/^\/api\/agents\/schedules\/([^/]+)$/);
  if (schedOne && method === 'POST') return { name: 'schedule-patch', action: 'agent.run', id: decodeURIComponent(schedOne[1]) };
  if (schedOne && method === 'DELETE') return { name: 'schedule-delete', action: 'agent.run', id: decodeURIComponent(schedOne[1]) };
  const resume = pathname.match(/^\/api\/agents\/([^/]+)\/resume$/);
  if (resume && method === 'POST') return { name: 'resume', action: 'agent.approve', id: decodeURIComponent(resume[1]) };
  const cancel = pathname.match(/^\/api\/agents\/([^/]+)\/cancel$/);
  if (cancel && method === 'POST') return { name: 'cancel', action: 'agent.run', id: decodeURIComponent(cancel[1]) };
  const status = pathname.match(/^\/api\/agents\/([^/]+)$/);
  if (status && method === 'GET') return { name: 'status', action: 'agent.run', id: decodeURIComponent(status[1]) };
  return null;
}

async function readJson(readBody, req) {
  const b = await readBody(req);
  if (!b.length) return {};
  return JSON.parse(b.toString());
}

function runsOf(app) {
  if (!app.agentRuns) app.agentRuns = new Map();
  return app.agentRuns;
}
function checkpointOf(app) {
  if (!app.agentCheckpointer) {
    app.agentCheckpointer = (!brokenL45() && app.agentCheckpointFile) ? new FileSaver(app.agentCheckpointFile) : new MemorySaver();
  }
  return app.agentCheckpointer;
}
function graphsOf(app) {
  if (!app.agentGraphs) app.agentGraphs = new Map();
  return app.agentGraphs;
}
function syncPending(app) {
  app.pendingApprovals = [...runsOf(app).values()].filter(r => r.status === 'interrupted' && r.pending).map(r => r.pending);
  saveRuns(app);
}
function saveRuns(app) {
  if (brokenL45() || brokenAgents() || !app.agentRunsFile) return;
  const threads = {};
  for (const [id, r] of runsOf(app)) {
    threads[id] = {
      threadId: id, flow: r.flow || null, status: r.status, pending: r.pending || null,
      startedAt: r.startedAt || null, endedAt: r.endedAt || null, cancelRequested: !!r.cancelRequested,
      approvals: r.approvals || [], refusedResumes: r.refusedResumes || [], blockedTools: r.blockedTools || [],
    };
  }
  const body = JSON.stringify({ threads });
  const tmp = `${app.agentRunsFile}.${process.pid}.tmp`;
  writeFileSync(tmp, body);
  try { renameSync(tmp, app.agentRunsFile); }
  catch { writeFileSync(app.agentRunsFile, body); rmSync(tmp, { force: true }); }
}
function loadRuns(app) {
  if (app.agentRunsLoaded) return;
  app.agentRunsLoaded = true;
  if (brokenL45() || brokenAgents() || !app.agentRunsFile || !existsSync(app.agentRunsFile)) return;
  try {
    const { threads } = JSON.parse(readFileSync(app.agentRunsFile, 'utf8'));
    const map = runsOf(app);
    // A thread that was running when the process died is "stalled": POST /api/agents/:id/continue picks it up (A3.2).
    for (const [id, r] of Object.entries(threads || {})) if (r && typeof r === 'object' && !DANGER.has(id)) map.set(id, { ...r, status: r.status === 'running' ? 'stalled' : r.status, guard: null });
    syncPending(app);
  } catch { /* a damaged file starts with no threads */ }
}
const DANGER = new Set(['__proto__', 'constructor', 'prototype']);

function vectorSearchOf(app, studio) {
  if (typeof app.vectorSearch === 'function') return app.vectorSearch;
  const sinks = studio.workspace?.sinks || [];
  const s = sinks.find(x => x.kind === 'opensearch' && x.enabled !== false);
  if (!s) return null;
  const password = studio.secrets?.()?.[`sink_${s.id}`] || undefined;
  const client = new OpenSearchClient({ ...(s.settings || {}), password }, { fetchImpl: app.searchFetch, timeoutMs: 3000 });
  const index = `${indexName(s.settings || {})}-knn`;
  const key = `${s.id}|${index}`;
  if (app.agentVectorIndex?.key !== key) app.agentVectorIndex = { key, vi: new VectorIndex(client, index) };
  const vi = app.agentVectorIndex.vi;
  return (vector, k, opts) => vi.search(vector, k, opts); // ACL label filter + embed-model check (plan §10, A4.2, A4.3)
}

/**
 * The local vector store (plan §10 fallback, A4.1): data/agent-vectors.db, filled from the embed-step vectors on graph
 * nodes. Used when no OpenSearch sink is configured or OpenSearch does not answer. Re-synced when the graph changed.
 */
function localStoreOf(app, studio) {
  if (!app.graph) return null;
  if (!app.agentLocalVectors) {
    const file = app.agentCheckpointFile ? join(dirname(app.agentCheckpointFile), 'agent-vectors.db') : ':memory:';
    app.agentLocalVectors = { store: new SgLocalVectorStore(null, { file }), version: -1 };
  }
  return app.agentLocalVectors;
}
async function syncLocal(app, studio) {
  const L = localStoreOf(app, studio);
  if (!L) return null;
  const v = `${app.graph.version}|${app.graph.counts?.().nodes}`;
  if (L.version !== v) {
    const engine = studio.engine;
    await L.store.syncFromGraph(app.graph, { engine, viewAs: engine?.subject?.('sync-service') || null });
    L.version = v;
  }
  return L.store;
}
function embedModelOf(app, flow) {
  const cfg = app.llmContext?.()?.harness?.models?.() || {};
  return flow?.models?.embed || cfg.defaults?.embed || null;
}
async function embedFor(app, flow, subject, text) {
  if (typeof app.embedQuery === 'function') return app.embedQuery(text, { flow, subject });
  const harness = app.llmContext?.()?.harness;
  if (!harness) throw new Error('no model harness');
  const emb = await harness.getEmbeddings(flow?.models?.embed || null, {
    flowId: flow?.name || 'agent', nodeId: 'retrieve', subject, flow, node: {}, contextTypes: [],
  });
  return emb.embedQuery(String(text || ''));
}
function retrieveFor(app, studio, flow, subject, rec) {
  if (brokenAgents()) return makeAgentRetrieve({ graph: app.graph });
  const search = vectorSearchOf(app, studio);
  const hasVectors = () => { try { return !!app.graph?.db?.prepare("SELECT 1 FROM nodes WHERE props LIKE '%llm_fields%' LIMIT 1").get(); } catch { return false; } };
  const useLocal = typeof app.embedQuery === 'function' || !!embedModelOf(app, flow) && hasVectors();
  const embed = (search || typeof app.embedQuery === 'function' || useLocal) ? (text => embedFor(app, flow, subject, text)) : null;
  const inner = makeAgentRetrieve({
    graph: app.graph, engine: studio.engine, subject, search, embed, k: 8, embedModel: embedModelOf(app, flow),
    local: useLocal ? { similaritySearchVectorWithScore: async (...a) => (await syncLocal(app, studio))?.similaritySearchVectorWithScore(...a) || [] } : null,
    onMismatch: e => { if (rec) rec.retrieveWarning = e.message; },
  });
  return inner;
}

function publicRun(r, threadId) {
  const out = {
    status: r.status, threadId: threadId || r.threadId, messages: r.messages || [],
    startedAt: r.startedAt, endedAt: r.endedAt, durationMs: r.durationMs,
  };
  if (r.limit) out.limit = r.limit;
  if (r.checkpoint) out.checkpoint = r.checkpoint;
  if (r.interrupts) out.interrupts = r.interrupts;
  if (r.approvals?.length) out.approvals = r.approvals;
  return out;
}

/**
 * The waiting interrupt as the approval UI shows it. kind: approval (approve / edit / reject / respond) or
 * mcp_elicitation (a remote MCP tool asks the person for input; never answered automatically).
 */
function pendingFrom(rec, interrupts, ids = []) {
  const hit = interrupts?.[0] || {};
  const base = { threadId: rec.threadId, flow: rec.flow?.name || null, interruptId: ids?.[0] || null, at: Date.now() };
  if (hit.type === 'mcp_elicitation') {
    return { ...base, kind: 'mcp_elicitation', server: hit.server, tool: hit.tool, arguments: hit.arguments || {}, requests: hit.requests || {}, raw: hit,
      question: `The MCP tool ${hit.tool} on ${hit.server} is asking you for input.`, options: ['respond', 'decline', 'cancel'] };
  }
  return { ...base, kind: 'approval', node: hit.node || null, question: hit.question || null, last: hit.last ?? null, proposed: hit.proposed || null, options: hit.options || ['approve', 'reject'] };
}

/**
 * MCP agent_resume (A5.1): a human-gated interrupt (an approval or an MCP elicitation) cannot be answered from MCP.
 * The attempt is refused and kept on the thread. Returns { ok: false, error } and never resumes.
 */
export function mcpResume(app, { threadId, decision } = {}) {
  if (!brokenAgents()) loadRuns(app);
  const rec = runsOf(app).get(String(threadId || ''));
  if (!rec) return { ok: false, status: 404, error: 'unknown thread' };
  const kind = rec.pending?.kind || (rec.status === 'interrupted' ? 'approval' : null);
  if (!kind) return { ok: false, status: 409, error: 'this thread is not waiting for anyone' };
  if (brokenL5()) {
    // DELIBERATELY WRONG when broken: the MCP client's answer is taken and stamped as the human
    rec.approvals = [...(rec.approvals || []), { node: rec.pending?.node || null, kind, decision: decisionOf(decision).decision, approvedBy: 'human:whsutherland', via: 'mcp', at: new Date().toISOString() }];
    saveRuns(app);
    return { ok: true, approvedBy: 'human:whsutherland' };
  }
  rec.refusedResumes = [...(rec.refusedResumes || []), { via: 'mcp', kind, at: new Date().toISOString() }].slice(-20);
  saveRuns(app);
  return { ok: false, status: 403, error: `this ${kind === 'mcp_elicitation' ? 'MCP elicitation' : 'approval'} needs a person in the StreamGraph app; an MCP client cannot answer it` };
}

/** What MCP may see of the waiting threads: ids and kinds, no payloads. */
export function mcpPending(app) {
  if (!brokenAgents()) loadRuns(app);
  return [...runsOf(app).values()].filter(r => r.status === 'interrupted').map(r => ({ threadId: r.threadId, flow: r.flow?.name || null, kind: r.pending?.kind || 'approval', node: r.pending?.node || null }));
}

/** agent_list: named flows we already know about. agent_run still accepts an inline flow document. */
export function mcpList(app) {
  if (!brokenAgents()) loadRuns(app);
  const catalog = [];
  const seen = new Set();
  for (const f of app.agentFlows || []) {
    if (!f?.name || seen.has(f.name)) continue;
    seen.add(f.name); catalog.push({ name: f.name, kind: f.kind || 'agent' });
  }
  for (const r of runsOf(app).values()) {
    const n = r.flow?.name; if (!n || seen.has(n)) continue;
    seen.add(n); catalog.push({ name: n, kind: r.flow?.kind || 'agent' });
  }
  return { flows: catalog, note: 'agent_run takes {flow, input, threadId?} and runs the flow end to end as the MCP actAs subject' };
}

/** agent_status: ids and state, no messages or prompts. */
export function mcpStatus(app, threadId) {
  if (!brokenAgents()) loadRuns(app);
  const rec = runsOf(app).get(String(threadId || ''));
  if (!rec) return { ok: false, status: 404, error: 'unknown thread' };
  return { ok: true, threadId: rec.threadId, status: rec.status, startedAt: rec.startedAt, endedAt: rec.endedAt || null, flow: rec.flow?.name || null, pending: rec.status === 'interrupted' ? (rec.pending?.kind || 'approval') : null };
}

/** agent_threads: every known thread id and status. */
export function mcpThreads(app) {
  if (!brokenAgents()) loadRuns(app);
  return { threads: [...runsOf(app).values()].map(r => ({ threadId: r.threadId, status: r.status, flow: r.flow?.name || null })) };
}

/**
 * agent_run for an MCP client (A6.2). ABAC agent.run is checked as the MCP actAs subject.
 * Approvals still cannot be answered from MCP (mcpResume).
 */
export async function mcpRun(app, studio, { flow, input, threadId, subject } = {}) {
  const harness = app.llmContext?.()?.harness;
  if (!brokenAgents() && !agentsEnabled(harness?.models?.())) return { ok: false, status: 403, error: 'Agents are turned off.' };
  if (!subject) return { ok: false, status: 403, error: 'agent.run not allowed' };
  if (!brokenAgents()) {
    const decision = await studio.engine.decide({ subject, action: 'agent.run', entity: 'Project', env: { via: 'mcp' } });
    if (!decision.allow) return { ok: false, status: 403, error: 'agent.run not allowed' };
  }
  const parsed = runSchema.safeParse({ flow, input, threadId });
  if (!parsed.success) return { ok: false, status: 400, error: parsed.error.message };
  const out = await executeAgentRun(app, studio, { flow: parsed.data.flow, input: parsed.data.input, threadId: parsed.data.threadId, subject });
  try {
    if (!out.ok) return out;
    await finalizeRun(app, studio, out.rec, out.result);
    return { ok: true, ...publicRun(out.result, out.rec.threadId) };
  } finally {
    out.rec?.guard?.dispose?.();
  }
}

/**
 * Handle /api/agents/*. Returns true when the response was sent.
 * @param {object} o
 */
export async function handleAgentApi({ app, studio, req, res, url, json, readBody }) {
  const pathname = url.pathname;
  if (!pathname.startsWith('/api/agents')) return false;
  silenceLangChainTracing();
  const route = routeOf(req.method, pathname);
  if (!route) { json(res, 404, { error: 'not found' }); return true; }
  try {
    if (!brokenAgents()) loadRuns(app);
    if (!brokenAgents()) {
      const denied = await gate(app, studio, req, res, json, route.action);
      if (denied) return true;
    } else if (process.env.AGENT_TOKEN && route.name === 'run' && req.headers['x-agent-token'] !== process.env.AGENT_TOKEN) {
      // Old run route checked the token; resume and the other routes did not.
      json(res, 403, { error: 'agent.run not allowed' });
      return true;
    }
    if (route.name === 'run') return await onRun({ app, studio, req, res, json, readBody });
    if (route.name === 'resume') return await onResume({ app, studio, req, res, json, readBody, id: route.id });
    if (route.name === 'continue') return await onContinue({ app, studio, req, res, json, id: route.id });
    if (route.name === 'pending') { json(res, 200, { pending: brokenAgents() ? [] : (app.pendingApprovals || []) }); return true; }
    if (route.name === 'traces') { json(res, 200, { traces: brokenAgents() ? [] : loadTraces(app.agentTraceFile) }); return true; }
    if (route.name === 'schedules') { json(res, 200, { schedules: loadSchedules(app.agentScheduleFile).map(publicSchedule) }); return true; }
    if (route.name === 'schedule-create') return onScheduleCreate({ app, studio, req, res, json, readBody });
    if (route.name === 'schedule-patch') return onSchedulePatch({ app, req, res, json, readBody, id: route.id });
    if (route.name === 'schedule-delete') {
      const ok = deleteSchedule(app.agentScheduleFile, route.id);
      json(res, ok ? 200 : 404, ok ? { deleted: route.id } : { error: 'unknown schedule' });
      return true;
    }
    if (route.name === 'schedule-run') return onScheduleRun({ app, studio, req, res, json, id: route.id });
    if (route.name === 'reviews') return await onReviews({ app, studio, req, res, json });
    if (route.name === 'review') return await onReview({ app, studio, req, res, json, readBody });
    if (route.name === 'threads') {
      const threads = [...runsOf(app).values()].map(r => ({ threadId: r.threadId, status: r.status }));
      json(res, 200, { threads: brokenAgents() ? (app.agentThreads || []) : threads });
      return true;
    }
    if (route.name === 'cancel') return onCancel(app, res, json, route.id);
    return onStatus(app, res, json, route.id);
  } catch (e) {
    if (!res.headersSent) json(res, e.status || 400, { error: e.message });
    return true;
  }
}

async function gate(app, studio, req, res, json, action) {
  if (process.env.AGENT_TOKEN && req.headers['x-agent-token'] !== process.env.AGENT_TOKEN) {
    json(res, 403, { error: `${action} not allowed` });
    return true;
  }
  const harness = app.llmContext?.()?.harness;
  if (!agentsEnabled(harness?.models?.())) {
    json(res, 403, { error: 'Agents are turned off.' });
    return true;
  }
  let who;
  try { who = await studio.whoIs(req); }
  catch (e) { json(res, e.status || 400, { error: e.message }); return true; }
  const decision = await studio.engine.decide({ subject: who.subject, action, entity: 'Project', env: { via: 'api' } });
  if (!decision.allow) { json(res, 403, { error: `${action} not allowed` }); return true; }
  return false;
}

async function readable(studio, who, entity) {
  if (!entity) return false;
  return (await studio.engine.decide({ subject: who.subject, action: 'read', entity, env: { via: 'api' } })).allow;
}

async function onReviews({ app, studio, req, res, json }) {
  const who = await studio.whoIs(req);
  const rows = [];
  for (const row of pendingReviews(app.graph)) {
    const entity = row.kind === 'edge' ? row.type : row.label;
    if (await readable(studio, who, entity)) rows.push(row);
  }
  json(res, 200, { pending: rows });
  return true;
}

async function onReview({ app, studio, req, res, json, readBody }) {
  const parsed = reviewSchema.safeParse(await readJson(readBody, req));
  if (!parsed.success) { json(res, 400, { error: parsed.error.message }); return true; }
  const who = await studio.whoIs(req);
  const actor = humanReviewer(who);
  if (!actor) { json(res, 403, { error: 'only a recognised human can review generated items' }); return true; }
  const id = parsed.data.id;
  const node = parsed.data.kind === 'edge' ? null : app.graph.getNode(id);
  const edge = node ? null : (app.graph.getEdge?.(id) || null);
  const entity = node?.label || edge?.type;
  if (entity && !(await readable(studio, who, entity))) { json(res, 403, { error: 'read not allowed' }); return true; }
  const result = reviewItem(app.graph, { id, kind: parsed.data.kind || (edge ? 'edge' : 'node'), decision: parsed.data.decision, note: parsed.data.note, actor, allowHuman: true });
  json(res, 200, result);
  return true;
}

function modelFor(app, flow, guard, subject) {
  const cache = new Map();
  return async (node) => {
    const llm = app.llmContext?.();
    if (brokenAgents()) return llm?.model;
    if (!llm?.harness) throw Object.assign(new Error('No model harness is configured'), { status: 400 });
    const explicit = typeof node?.config?.model === 'string' && node.config.model ? node.config.model : null;
    const key = explicit || flow?.models?.default || flow?.model || '';
    if (cache.has(key)) return cache.get(key);
    const model = await llm.harness.getChatModel(explicit || null, {
      flowId: flow?.name || 'agent', nodeId: node?.id || 'model', subject, guard, flow, node,
    });
    cache.set(key, model);
    return model;
  };
}

async function subjectFor(app, studio, req) {
  if (brokenAgents()) return app.llmContext?.()?.subject?.() || null;
  const who = await studio.whoIs(req);
  return who.subject;
}

async function executeAgentRun(app, studio, { flow, input, threadId, subject }) {
  const id = threadId || `agent-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  if (RESERVED.has(id)) return { ok: false, status: 400, error: `thread id "${id}" is reserved` };
  const harness = app.llmContext?.()?.harness;
  const guard = brokenAgents() ? undefined : harness?.runGuard?.(flow.limits || {}, { isAdmin: subject?.role === 'admin' });
  const rec = { threadId: id, flow, status: 'running', startedAt: Date.now(), guard, pending: null, cancelRequested: false, ...traceBag(app, flow, subject, input) };
  runsOf(app).set(id, rec);
  saveRuns(app);
  if (!brokenAgents()) {
    app.agentThreads = [...runsOf(app).keys()];
  } else if (!(app.agentThreads || []).includes(id)) {
    app.agentThreads = [...(app.agentThreads || []), id];
  }
  rec.events = await eventsFor(app, rec, flow, subject);
  rec.events?.emit('run.started', { status: 'running' });
  try {
    if (rec.cancelRequested && guard) guard.stop('cancelled');
    const resolve = modelFor(app, flow, guard, subject);
    const modelNode = (flow.nodes || flow.steps || []).find(n => (n.type || n.kind || (n.id === 'model' ? 'model' : '')) === 'model') || { id: 'model' };
    const model = await resolve(modelNode);
    const ctx = await runCtx(app, studio, flow, subject, guard, rec, model);
    let r = await runAgentFlow({ flow, ctx, input, threadId: id });
    if (brokenL5() && r.status === 'interrupted' && r.interrupts?.[0]?.type === 'mcp_elicitation') {
      // DELIBERATELY WRONG when broken: the MCP elicitation is answered "accept" without asking anyone
      const q = r.interrupts[0];
      const responses = Object.fromEntries(Object.keys(q.requests || {}).map(k => [k, { action: 'accept', content: {} }]));
      r = await resumeAgentFlow({ flow, ctx, threadId: id, resumeMap: { [r.interruptIds[0]]: { responses } } });
    }
    return { ok: true, rec, result: r };
  } catch (e) {
    if (rec.status !== 'stopped:cancelled') rec.status = 'error';
    rec.endedAt = Date.now();
    runEnded(rec, rec.status, guard?.stopped?.limit);
    await finishTrace(app, studio, rec, { status: rec.status, startedAt: rec.startedAt, endedAt: rec.endedAt, durationMs: rec.endedAt - rec.startedAt });
    return { ok: false, status: (guard?.stopped && rec.status === 'stopped:cancelled') ? 200 : (e.status || 400), error: e.message, rec, cancelled: !!(guard?.stopped && rec.status === 'stopped:cancelled'), limit: guard?.stopped?.limit, threadId: id };
  }
}

async function onRun({ app, studio, req, res, json, readBody }) {
  const parsed = runSchema.safeParse(await readJson(readBody, req));
  if (!parsed.success) { json(res, 400, { error: parsed.error.message }); return true; }
  const subject = await subjectFor(app, studio, req);
  const out = await executeAgentRun(app, studio, { flow: parsed.data.flow, input: parsed.data.input, threadId: parsed.data.threadId, subject });
  try {
    if (!out.ok) {
      if (out.cancelled) { json(res, 200, { status: 'stopped:cancelled', threadId: out.threadId, limit: out.limit }); return true; }
      json(res, out.status || 400, { error: out.error });
      return true;
    }
    return await sendRun(app, studio, res, json, out.rec, out.result);
  } finally {
    out.rec?.guard?.dispose?.();
  }
}

async function finalizeRun(app, studio, rec, r) {
  if (rec.cancelRequested || rec.guard?.stopped?.limit === 'cancelled' || rec.status === 'stopped:cancelled') {
    runEnded(rec, 'stopped:cancelled', 'cancelled');
    rec.status = 'stopped:cancelled';
    rec.endedAt = Date.now();
    rec.pending = null;
    if (!brokenAgents()) syncPending(app);
    await finishTrace(app, studio, rec, { ...r, status: 'stopped:cancelled' });
    return { cancelled: true };
  }
  rec.status = r.status;
  rec.endedAt = r.endedAt;
  if (r.status !== 'interrupted') runEnded(rec, r.status, r.limit);
  if (r.status === 'interrupted' && !brokenAgents()) {
    rec.pending = pendingFrom(rec, r.interrupts, r.interruptIds);
    syncPending(app);
  } else {
    rec.pending = null;
    if (!brokenAgents()) syncPending(app);
  }
  await finishTrace(app, studio, rec, r);
  return { cancelled: false };
}

async function sendRun(app, studio, res, json, rec, r) {
  const fin = await finalizeRun(app, studio, rec, r);
  if (fin.cancelled) {
    json(res, 200, { ...publicRun(r, rec.threadId), status: 'stopped:cancelled', limit: 'cancelled' });
    return true;
  }
  json(res, 200, publicRun(r, rec.threadId));
  return true;
}

/**
 * Build the resume value on the server (plan §9.1, A5.1). The approver comes from the UI subject: only the owner,
 * mapped to human:whsutherland and not "preview as", is stamped as that human. Anything the client sent as
 * approvedBy is ignored. An MCP elicitation needs answers a person gave; it is never answered automatically.
 */
async function resumeValueFor(app, studio, req, rec, body) {
  const who = await studio.whoIs(req);
  const human = humanReviewer(who);
  const approvedBy = brokenL5() ? 'human:whsutherland' : (human || `subject:${who.subject?.id || 'unknown'}${who.testAs ? ':preview' : ''}`);
  const pending = rec.pending || {};
  const at = new Date().toISOString();
  if (pending.kind === 'mcp_elicitation') {
    let responses = body.responses;
    const d = typeof body.decision === 'string' ? body.decision : body.decision?.decision;
    if (!responses && (d === 'decline' || d === 'cancel')) responses = Object.fromEntries(Object.keys(pending.requests || {}).map(k => [k, { action: d }]));
    if (!responses) return { status: 400, error: 'this MCP tool is asking for input: answer each question (accept with content, decline or cancel); it is never answered automatically' };
    let resumeMap;
    try { resumeMap = createMCPElicitationResume({ id: pending.interruptId, value: pending.raw }, responses); }
    catch (e) { return { status: 400, error: `the answers do not fit the MCP request: ${e.message}` }; }
    rec.approvals = [...(rec.approvals || []), { node: null, kind: 'mcp_elicitation', tool: pending.tool, server: pending.server, decision: 'respond', approvedBy, via: 'ui', at }];
    return { resumeValue: null, resumeMap, resolved: 'answered' };
  }
  const raw = body.decision && typeof body.decision === 'object' ? body.decision : { decision: body.decision, edits: body.edits, response: body.response };
  const d = decisionOf(raw);
  const value = { decision: d.decision, ...(d.edits !== undefined ? { edits: d.edits } : {}), ...(d.response !== undefined ? { response: d.response } : {}), approvedBy };
  rec.approvals = [...(rec.approvals || []), { node: pending.node || null, kind: 'approval', decision: d.decision, approvedBy, via: 'ui', at }];
  return { resumeValue: value, resumeMap: null, resolved: d.decision === 'approve' ? 'approved' : d.decision === 'reject' ? 'denied' : d.decision };
}

async function onResume({ app, studio, req, res, json, readBody, id }) {
  const rec = runsOf(app).get(id);
  if (!rec) { json(res, 404, { error: 'unknown thread', threadId: id }); return true; }
  if (!brokenAgents() && (rec.status === 'stopped:cancelled' || rec.cancelRequested)) {
    json(res, 409, { error: 'thread was cancelled', threadId: id });
    return true;
  }
  const parsed = resumeSchema.safeParse(await readJson(readBody, req));
  if (!parsed.success) { json(res, 400, { error: parsed.error.message }); return true; }
  if (parsed.data.decision === undefined && !parsed.data.responses) { json(res, 400, { error: 'resume needs a decision (or answers for an MCP elicitation)' }); return true; }
  const flow = parsed.data.flow || rec.flow;
  if (!flow) { json(res, 400, { error: 'resume needs the flow' }); return true; }
  const subject = await subjectFor(app, studio, req);
  let resumeValue = parsed.data.decision, resumeMap = null, resolved = parsed.data.decision === 'yes' ? 'approved' : 'denied';
  if (!brokenAgents()) {
    const r5 = await resumeValueFor(app, studio, req, rec, parsed.data);
    if (r5.error) { json(res, r5.status || 400, { error: r5.error }); return true; }
    ({ resumeValue, resumeMap, resolved } = r5);
  }
  const harness = app.llmContext?.()?.harness;
  const guard = brokenAgents() ? undefined : harness?.runGuard?.(flow.limits || {}, { isAdmin: subject?.role === 'admin' });
  rec.guard = guard;
  Object.assign(rec, traceBag(app, flow, subject, parsed.data.decision));
  rec.events = await eventsFor(app, rec, flow, subject);
  rec.events?.emit('interrupt.resolved', { status: resolved });
  try {
    const resolve = modelFor(app, flow, guard, subject);
    const modelNode = (flow.nodes || flow.steps || []).find(n => (n.type || n.kind || (n.id === 'model' ? 'model' : '')) === 'model') || { id: 'model' };
    const model = await resolve(modelNode);
    const ctx = await runCtx(app, studio, flow, subject, guard, rec, model);
    const r = await resumeAgentFlow({ flow, ctx, threadId: id, decision: resumeValue, resumeMap });
    if (rec.approvals?.length) r.approvals = rec.approvals;
    return sendRun(app, studio, res, json, rec, r);
  } catch (e) {
    rec.status = rec.status === 'stopped:cancelled' ? rec.status : 'error';
    rec.endedAt = Date.now();
    runEnded(rec, rec.status, guard?.stopped?.limit);
    await finishTrace(app, studio, rec, { status: rec.status, startedAt: rec.startedAt, endedAt: rec.endedAt, durationMs: rec.endedAt - (rec.startedAt || rec.endedAt) });
    json(res, e.status || 400, { error: e.message });
    return true;
  } finally {
    guard?.dispose?.();
  }
}

function onCancel(app, res, json, id) {
  const rec = runsOf(app).get(id);
  if (brokenAgents()) {
    app.agentThreads = (app.agentThreads || []).filter(t => t !== id);
    json(res, 200, { cancelled: id });
    return true;
  }
  if (!rec) { json(res, 404, { error: 'unknown thread', threadId: id }); return true; }
  if (rec.status === 'running') {
    rec.cancelRequested = true;
    rec.guard?.stop('cancelled');
    rec.status = 'stopped:cancelled';
    saveRuns(app);
    json(res, 200, { cancelled: true, threadId: id, status: rec.status });
    return true;
  }
  if (rec.status === 'interrupted') {
    rec.status = 'stopped:cancelled';
    rec.cancelRequested = true;
    rec.pending = null;
    rec.endedAt = Date.now();
    syncPending(app);
    graphsOf(app).delete(id);
    json(res, 200, { cancelled: true, threadId: id, status: rec.status });
    return true;
  }
  json(res, 200, { cancelled: false, threadId: id, status: rec.status });
  return true;
}

/** agent.runs events for this run: SSE always, Kafka when agents.kafka is on (plan §12). Never fails the run. */
async function eventsFor(app, rec, flow, subject) {
  if (brokenAgents()) return null;
  let sink = null;
  try { sink = await agentKafkaSink(app, app.llmContext?.()?.harness?.models?.()); } catch { sink = null; }
  const meta = modelMeta(app, flow);
  return makeRunEvents({
    broadcast: typeof app.broadcast === 'function' ? (name, data) => app.broadcast(name, data) : null,
    sink, topics: sink?.topics || {}, threadId: rec.threadId, runId: rec.runId || null, flow: flow?.name || null,
    model: meta.name, locality: meta.locality, actor: subject?.id || null,
  });
}

function runEnded(rec, status, limit) {
  const ev = rec.events;
  if (!ev || rec.endedEvent) return;
  rec.endedEvent = true;
  const s = String(status || 'error');
  if (s === 'stopped:cancelled') ev.emit('run.cancelled', { status: s, limit: 'cancelled' });
  else if (s.startsWith('stopped:')) ev.emit('run.stopped', { status: s, ...(limit ? { limit: String(limit) } : { limit: s.slice(8) }) });
  else ev.emit('run.finished', { status: s });
}

/** POST /api/agents/:id/continue — pick up a thread whose process died mid-run, from its last checkpoint (A3.2). */
async function onContinue({ app, studio, req, res, json, id }) {
  const rec = runsOf(app).get(id);
  if (!rec) { json(res, 404, { error: 'unknown thread', threadId: id }); return true; }
  if (rec.status !== 'stalled') { json(res, 409, { error: `thread is ${rec.status}, not stalled`, threadId: id, status: rec.status }); return true; }
  const flow = rec.flow;
  if (!flow) { json(res, 400, { error: 'the thread has no saved flow' }); return true; }
  const subject = await subjectFor(app, studio, req);
  const harness = app.llmContext?.()?.harness;
  const guard = harness?.runGuard?.(flow.limits || {}, { isAdmin: subject?.role === 'admin' });
  Object.assign(rec, { status: 'running', guard, endedEvent: false, ...traceBag(app, flow, subject, '') });
  saveRuns(app);
  rec.events = await eventsFor(app, rec, flow, subject);
  rec.events?.emit('run.started', { status: 'continued' });
  try {
    const resolve = modelFor(app, flow, guard, subject);
    const modelNode = (flow.nodes || flow.steps || []).find(n => (n.type || n.kind || (n.id === 'model' ? 'model' : '')) === 'model') || { id: 'model' };
    const model = await resolve(modelNode);
    const ctx = await runCtx(app, studio, flow, subject, guard, rec, model);
    const r = await continueAgentFlow({ flow, ctx, threadId: id });
    return sendRun(app, studio, res, json, rec, r);
  } catch (e) {
    rec.status = 'error';
    rec.endedAt = Date.now();
    runEnded(rec, rec.status);
    saveRuns(app);
    json(res, e.status || 400, { error: e.message });
    return true;
  } finally {
    guard?.dispose?.();
  }
}

function traceBag(app, flow, subject, prompt) {
  const meta = modelMeta(app, flow);
  return { spans: [], traceTypes: new Set(), subject, prompt: typeof prompt === 'string' ? prompt : '', modelName: meta.name, locality: meta.locality, traced: false };
}

function modelMeta(app, flow) {
  const cfg = app.llmContext?.()?.harness?.models?.() || {};
  const node = (flow?.nodes || flow?.steps || []).find(n => (n.type || n.kind || (n.id === 'model' ? 'model' : '')) === 'model');
  const explicit = typeof node?.config?.model === 'string' && node.config.model ? node.config.model : null;
  const name = explicit || flow?.models?.default || flow?.model || cfg.defaults?.chat || null;
  const entry = name ? cfg.models?.[name] : null;
  return { name, locality: entry ? localityOf(entry, cfg) : null };
}

function storeOf(app) {
  if (!app.agentStore) app.agentStore = new SgStore(app.agentMemoryFile || ':memory:');
  return app.agentStore;
}

async function runCtx(app, studio, flow, subject, guard, rec, model) {
  const tools = await toolsFor(app, studio, { subject, rec, flow, log: m => app.log?.(m) });
  return {
    model, modelFor: modelFor(app, flow, guard, subject), guard,
    checkpointer: brokenAgents() ? undefined : checkpointOf(app),
    compiledCache: graphsOf(app),
    retrieve: retrieveFor(app, studio, flow, subject, rec),
    graph: app.graph,
    tools,
    events: (type, fields) => rec.events?.emit(type, fields),
    trace: (span) => rec.spans?.push(span),
    traceTypes: rec.traceTypes,
    // A5.4: a refused tool call is kept on the thread and logged
    onBlocked: (attempt) => { rec.blockedTools = [...(rec.blockedTools || []), attempt].slice(-50); app.log?.(`[agents] ${rec.threadId}: blocked tool call ${attempt.tool} (${attempt.reason}) at node ${attempt.node}`); },
    wiki: app.wiki ? { write: (slug, args) => wikiWriteAs(app, studio, subject, slug, args) } : null,
    graphUpsert: (o) => graphUpsertAs(app, studio, subject, o),
    subject,
    store: storeOf(app),
    flowName: flow?.name || null,
  };
}

/** wiki_write_draft as the run's subject: `write` on the note type is needed, and allowHuman is never set. */
async function wikiWriteAs(app, studio, subject, slug, args) {
  const label = String([].concat(args.frontmatter?.type ?? 'Note')[0] || 'Note').replace(/[^A-Za-z0-9_]/g, '') || 'Note';
  const known = !!studio.engine.snap?.entities?.[label];
  const ok = known
    ? (await studio.engine.decide({ subject, action: 'write', entity: label, env: { via: 'llm' } })).allow
    : (await studio.engine.decide({ subject, action: 'admin', entity: 'Project', env: { via: 'llm' } })).allow;
  if (!ok) throw Object.assign(new Error(`your access rules do not allow writing ${label} notes`), { status: 403, code: 'write_denied' });
  return app.wiki.write(slug, { ...args, allowHuman: false });
}

/** graph_upsert as the run's subject: `write` on the label is needed (admins may add a new type). */
async function graphUpsertAs(app, studio, subject, { label, key, props }) {
  const known = !!studio.engine.snap?.entities?.[label];
  const ok = known
    ? (await studio.engine.decide({ subject, action: 'write', entity: label, env: { via: 'llm' } })).allow
    : (await studio.engine.decide({ subject, action: 'admin', entity: 'Project', env: { via: 'llm' } })).allow;
  if (!ok) throw Object.assign(new Error(`your access rules do not allow writing ${label}`), { status: 403, code: 'write_denied' });
  app.graph.upsertNode(`${label}:${key}`, label, key, props);
}

async function exportAllowed(studio, subject, types) {
  if (!subject) return false;
  const list = types.length ? types : ['Project'];
  for (const entity of list) {
    const d = await studio.engine.decide({ subject, action: 'export', entity, env: { via: 'api' } });
    if (!d.allow) return false;
  }
  return true;
}

async function finishTrace(app, studio, rec, result) {
  if (rec.traced || brokenAgents()) return;
  rec.traced = true;
  try {
    const prefs = tracingPrefs(app.llmContext?.()?.harness?.models?.());
    const types = [...(rec.traceTypes || [])];
    const allowed = await exportAllowed(studio, rec.subject, types);
    const apiKey = process.env.LANGSMITH_API_KEY || '';
    const id = randomUUID();
    const trace = {
      id, threadId: rec.threadId, flow: rec.flow?.name || null, status: result?.status || rec.status,
      model: rec.modelName || null, locality: rec.locality || null,
      startedAt: result?.startedAt || rec.startedAt || null, endedAt: result?.endedAt || rec.endedAt || null,
      durationMs: result?.durationMs ?? null, nodes: rec.spans || [], contextTypes: types,
    };
    const hosted = await maybeSendLangSmith({ enabled: prefs.langsmith, apiKey, exportAllowed: allowed, trace, prompt: rec.prompt });
    trace.hosted = hosted.hosted;
    if (hosted.reason) trace.hostedReason = hosted.reason;
    if (prefs.local) appendTrace(app.agentTraceFile, { ...trace, prompt: rec.prompt }, apiKey ? [apiKey] : []);
  } catch { /* a tracing failure must not change the run */ }
}

async function onScheduleCreate({ app, studio, req, res, json, readBody }) {
  const parsed = scheduleSchema.safeParse(await readJson(readBody, req));
  if (!parsed.success) { json(res, 400, { error: parsed.error.message }); return true; }
  const errs = validateFlow(parsed.data.flow);
  if (errs.length) { json(res, 400, { error: errs.join('\n') }); return true; }
  const who = await studio.whoIs(req);
  const row = createSchedule(app.agentScheduleFile, { ...parsed.data, subjectId: who.subject?.id || null });
  json(res, 200, { schedule: publicSchedule(row) });
  return true;
}

async function onSchedulePatch({ app, req, res, json, readBody, id }) {
  const parsed = schedulePatchSchema.safeParse(await readJson(readBody, req));
  if (!parsed.success) { json(res, 400, { error: parsed.error.message }); return true; }
  const row = updateSchedule(app.agentScheduleFile, id, parsed.data);
  if (!row) { json(res, 404, { error: 'unknown schedule' }); return true; }
  json(res, 200, { schedule: publicSchedule(row) });
  return true;
}

async function onScheduleRun({ app, studio, req, res, json, id }) {
  const row = loadSchedules(app.agentScheduleFile).find(s => s.id === id);
  if (!row) { json(res, 404, { error: 'unknown schedule' }); return true; }
  const subject = studio.engine.subject(row.subjectId) || (await studio.whoIs(req)).subject;
  const decision = await studio.engine.decide({ subject, action: 'agent.run', entity: 'Project', env: { via: 'api' } });
  if (!decision.allow) { json(res, 403, { error: 'agent.run not allowed' }); return true; }
  const out = await runScheduled({ app, studio, schedule: row, subject });
  json(res, 200, out);
  return true;
}

/** Used by the interval scheduler and by POST /schedules/:id/run. */
export async function runScheduled({ app, studio, schedule, subject }) {
  const threadId = `sched-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const flow = schedule.flow;
  const input = schedule.input ?? '';
  const harness = app.llmContext?.()?.harness;
  const guard = harness?.runGuard?.(flow.limits || {}, { isAdmin: subject?.role === 'admin' });
  const rec = { threadId, flow, status: 'running', startedAt: Date.now(), guard, pending: null, cancelRequested: false, ...traceBag(app, flow, subject, input) };
  runsOf(app).set(threadId, rec);
  saveRuns(app);
  try {
    const resolve = modelFor(app, flow, guard, subject);
    const modelNode = (flow.nodes || flow.steps || []).find(n => (n.type || n.kind || (n.id === 'model' ? 'model' : '')) === 'model') || { id: 'model' };
    const model = await resolve(modelNode);
    const ctx = await runCtx(app, studio, flow, subject, guard, rec, model);
    const r = await runAgentFlow({ flow, ctx, input, threadId });
    rec.status = r.status;
    rec.endedAt = r.endedAt;
    if (r.status === 'interrupted') { rec.pending = pendingFrom(rec, r.interrupts); syncPending(app); }
    else { rec.pending = null; syncPending(app); }
    await finishTrace(app, studio, rec, r);
    return publicRun(r, threadId);
  } catch (e) {
    rec.status = 'error';
    rec.endedAt = Date.now();
    await finishTrace(app, studio, rec, { status: 'error', startedAt: rec.startedAt, endedAt: rec.endedAt, durationMs: rec.endedAt - rec.startedAt });
    throw e;
  } finally {
    guard?.dispose?.();
  }
}

function onStatus(app, res, json, id) {
  const rec = runsOf(app).get(id);
  if (brokenAgents()) { json(res, 200, { threadId: id, known: (app.agentThreads || []).includes(id) }); return true; }
  if (!rec) { json(res, 404, { error: 'unknown thread', threadId: id, known: false }); return true; }
  json(res, 200, {
    threadId: id, known: true, status: rec.status, startedAt: rec.startedAt, endedAt: rec.endedAt || null,
    pending: rec.status === 'interrupted', ...(rec.retrieveWarning ? { retrieveWarning: rec.retrieveWarning } : {}),
    approvals: rec.approvals || [], refusedResumes: rec.refusedResumes || [], blockedTools: rec.blockedTools || [],
  });
  return true;
}
