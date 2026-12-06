import { EventEmitter } from 'node:events';
import { readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import YAML from 'yaml';
import { FileSource } from './sources/file.js';
import { HttpSource } from './sources/http.js';
import { KafkaSource } from './sources/kafka.js';
import { SqlTableSource, CdcSource } from './sources/sql.js';
import { DocumentsSource } from './sources/documents.js';
import { TRANSFORMS, applyTransform, ROLLUP_OPS, rollupProblems } from './transforms.js';
import { layerPathProblem, layerUrlStaticProblem } from './geo-join.js';
import { ingestOf } from './provenance.js';
import { validTimeProblem } from './temporal.js';
import { beginRun, finishRun } from './lineage.js';
import { makeMapper } from './mapper.js';
import { GraphStore } from './graph.js';
import { checkSyntax } from './expr.js';
import { LLM_REQUIRED, LLM_KINDS, validateLlmStep } from './llm/etl.js';
import { isAgentFlow, validateAgentFlow } from './agents/validate.js';
import { expectProblems, newExpectStats } from './expect.js';
import { healthProblems, healthOf } from './health.js';
import { randomUUID } from 'node:crypto';

export const SOURCES = { file: FileSource, http: HttpSource, kafka: KafkaSource, sql: SqlTableSource, cdc: CdcSource, documents: DocumentsSource };
export const KINDS = { ...Object.fromEntries(Object.keys(SOURCES).map(k => [k, 'source'])), ...Object.fromEntries(Object.keys(TRANSFORMS).map(k => [k, 'transform'])), graph: 'sink' };
/** Agent-flow node types for the editor palette. Not ETL steps: validateFlow routes kind "agent" through validateAgentFlow. */
export const AGENT_KINDS = Object.freeze({ model: 'agent', tools: 'agent', retrieve: 'agent', branch: 'agent', approve: 'agent', sink: 'agent', transform: 'agent', send_map: 'agent', wiki_write_draft: 'agent', graph_upsert: 'agent', llm_router: 'agent' });
export const editorKinds = flow => (flow?.kind === 'agent' ? { ...AGENT_KINDS } : { ...KINDS });
const REQUIRED = { file: ['path', 'topic'], http: ['url', 'topic'], kafka: ['brokers', 'topics'], sql: ['table'], cdc: ['table', 'key'], documents: ['folder', 'topic'], graph: ['mapping'], filter: ['expr'], expect: ['checks'], rollup: ['key'], spatial_join: ['props'], ...LLM_REQUIRED };

export function loadFlow(path) {
  const flow = (path.endsWith('.yaml') || path.endsWith('.yml') ? YAML.parse : JSON.parse)(readFileSync(path, 'utf8'));
  flow.baseDir ??= dirname(path); return flow;
}

export function validateFlow(flow) {
  if (isAgentFlow(flow)) return validateAgentFlow(flow);
  const errs = [], steps = flow.steps || [], links = flow.links || [];
  if (flow.provenance != null && typeof flow.provenance !== 'boolean') errs.push('Flow provenance must be true or false');
  errs.push(...healthProblems(flow.health));
  const ids = new Map(steps.map(s => [s.id, s]));
  if (ids.size !== steps.length) errs.push('Duplicate step ids');
  for (const s of steps) {
    if (!KINDS[s.type]) { errs.push(`Step ${s.id}: unknown type "${s.type}"`); continue; }
    for (const f of REQUIRED[s.type] || []) if (s.config?.[f] == null) errs.push(`Step ${s.id}: missing config.${f}`);
    if (s.type === 'filter' && s.config?.expr) { const e = checkSyntax(s.config.expr); if (e) errs.push(`Step ${s.id}: bad expression: ${e}`); }
    if (s.type === 'expect') for (const p of expectProblems(s.config || {})) errs.push(`Step ${s.id}: ${p}`);
    if (s.type === 'rollup') {
      for (const [f, a] of Object.entries(s.config?.agg || {})) if (!ROLLUP_OPS.includes(a?.op)) errs.push(`Step ${s.id}: rollup ${f} needs op ${ROLLUP_OPS.join('|')}`);
      for (const p of rollupProblems(s.config || {})) errs.push(`Step ${s.id}: rollup ${p}`);
    }
    if (s.type === 'spatial_join') {
      const c = s.config || {}, n = [c.layer, c.path, c.url].filter(v => v != null).length;
      if (n !== 1) errs.push(`Step ${s.id}: spatial_join needs exactly one of config.layer, config.path or config.url`);
      if (c.props != null && (typeof c.props !== 'object' || Array.isArray(c.props))) errs.push(`Step ${s.id}: spatial_join config.props must be an object`);
      else if (c.props != null && (!Object.keys(c.props).length)) errs.push(`Step ${s.id}: spatial_join config.props is empty`);
      else for (const [k, v] of Object.entries(c.props || {})) if (typeof v !== 'string' || !v) errs.push(`Step ${s.id}: spatial_join props.${k} must be a feature property path`);
      if ((c.lat != null) !== (c.lon != null)) errs.push(`Step ${s.id}: spatial_join needs both config.lat and config.lon, or neither`);
      if (c.url != null) {
        const p = layerUrlStaticProblem(c.url, { allowPrivate: c.allowPrivate === true });
        if (p) errs.push(`Step ${s.id}: ${p}`);
      }
      if (c.path != null) {
        const p = layerPathProblem(c.path, { baseDir: flow.baseDir, allowOutside: c.allowOutside === true });
        if (p) errs.push(`Step ${s.id}: ${p}`);
      }
      if (c.allowPrivate != null && typeof c.allowPrivate !== 'boolean') errs.push(`Step ${s.id}: spatial_join allowPrivate must be true or false`);
      if (c.allowOutside != null && typeof c.allowOutside !== 'boolean') errs.push(`Step ${s.id}: spatial_join allowOutside must be true or false`);
      if (c.maxBytes != null && !(typeof c.maxBytes === 'number' && Number.isFinite(c.maxBytes) && c.maxBytes > 0)) errs.push(`Step ${s.id}: spatial_join config.maxBytes must be a positive number of bytes`);
      if (c.timeoutMs != null && !(typeof c.timeoutMs === 'number' && Number.isFinite(c.timeoutMs) && c.timeoutMs > 0)) errs.push(`Step ${s.id}: spatial_join config.timeoutMs must be a positive number of milliseconds`);
    }
    if (s.type === 'graph' && s.config?.mapping && typeof s.config.mapping === 'object') {
      for (const [topic, spec] of Object.entries(s.config.mapping)) {
        if (!spec || typeof spec !== 'object') continue;
        for (const n of spec.nodes || []) {
          const p = validTimeProblem(n?.validTime, `Step ${s.id} ${topic} ${n?.label || 'node'}`);
          if (p) errs.push(p);
        }
        for (const e of [...(spec.edges || []), spec.asEdge].filter(Boolean)) {
          const p = validTimeProblem(e?.validTime, `Step ${s.id} ${topic} ${e?.type || 'edge'}`);
          if (p) errs.push(p);
        }
      }
    }
    if (LLM_KINDS.includes(s.type)) errs.push(...validateLlmStep(s));
  }
  const kind = id => KINDS[ids.get(id)?.type];
  for (const l of links) {
    if (!ids.has(l.from) || !ids.has(l.to)) errs.push(`Link ${l.from}->${l.to}: unknown step`);
    else if (kind(l.to) === 'source') errs.push(`Link ${l.from}->${l.to}: sources cannot have inputs`);
    else if (kind(l.from) === 'sink') errs.push(`Link ${l.from}->${l.to}: sinks cannot have outputs`);
  }
  const srcs = steps.filter(s => KINDS[s.type] === 'source'), sinks = steps.filter(s => KINDS[s.type] === 'sink');
  if (!srcs.length) errs.push('Flow has no source');
  if (!sinks.length) errs.push('Flow has no sink');
  // cycle + reachability
  const adj = new Map(steps.map(s => [s.id, []])); links.forEach(l => adj.get(l.from)?.push(l.to));
  const state = new Map(); let cyc = false;
  const dfs = id => { state.set(id, 1); for (const n of adj.get(id) || []) { if (state.get(n) === 1) cyc = true; else if (!state.has(n)) dfs(n); } state.set(id, 2); };
  srcs.forEach(s => !state.has(s.id) && dfs(s.id)); steps.forEach(s => !state.has(s.id) && dfs(s.id));
  if (cyc) errs.push('Flow has a cycle');
  const reach = new Set(), st = srcs.map(s => s.id);
  while (st.length) { const n = st.pop(); if (reach.has(n)) continue; reach.add(n); st.push(...(adj.get(n) || [])); }
  for (const s of sinks) if (!reach.has(s.id)) errs.push(`Sink ${s.id} has no path from a source`);
  return errs;
}

export const copyFlow = (flow, name) => ({ ...structuredClone(flow), name });

const typeOf = v => v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v;
function note(schema, data) { for (const [k, v] of Object.entries(data || {})) { (schema[k] ??= new Set()).add(typeOf(v)); } }

export class Pipeline extends EventEmitter {
  #runHandle = null;
  constructor(flow, { graph, ctx = {} } = {}) {
    super();
    this.flow = flow; this.graph = graph || new GraphStore(); this.ctx = { baseDir: flow.baseDir || '.', ...ctx, onError: e => this.#err('source', e) };
    this.errors = validateFlow(flow);
    this.steps = new Map((flow.steps || []).map(s => [s.id, s]));
    this.next = new Map(); for (const l of flow.links || []) (this.next.get(l.from) ?? this.next.set(l.from, []).get(l.from)).push(l.to);
    this.stats = Object.fromEntries([...this.steps.entries()].map(([id, s]) => [id, { in: 0, out: 0, dropped: 0, ...(s.type === 'spatial_join' ? { unmatched: 0 } : {}), ...(s.type === 'expect' ? { expect: newExpectStats() } : {}), errors: 0, inSchema: {}, outSchema: {} }]));
    this.mappers = new Map(); this.queue = Promise.resolve(); this.running = false; this.lastErrors = [];
    this.startedAt = null; this.endedAt = null; this.stopReason = null; this.stopTasks = [];
    this.runId = randomUUID(); this.abort = new AbortController(); // LLM steps and dataset lineage share this run id; stop cancels in-flight model calls
    this.writes = { nodes: 0, edges: 0, deletedNodes: 0, deletedEdges: 0 };
    this.state = new Map(); // per-run transform state (rollup totals); a new Pipeline starts empty, so Run resets totals
  }
  #err(where, e) { this.lastErrors = [...this.lastErrors.slice(-19), `${where}: ${e.message}`]; this.emit('error-event', { where, message: e.message }); }
  #tick() { if (this.tickT) return; this.tickT = setTimeout(() => { this.tickT = null; this.emit('tick'); }, 150); }
  sources() {
    return (this.flow.steps || []).filter(s => KINDS[s.type] === 'source').map(s => ({ step: s, src: new SOURCES[s.type](s.config, { ...this.ctx,
      onError: e => { const st = this.stats[s.id]; st.errors++; st.lastErrorAt = Date.now(); st.lastError = e.message; this.#err(s.id, e); },
      onPoll: () => { this.stats[s.id].lastPollAt = Date.now(); } }) }));
  }
  emitter(stepId) {
    const step = this.steps.get(stepId), cfg = step?.config || {};
    return ev => (this.closed ? Promise.resolve() : this.queue = this.queue.then(async () => {
      if (this.closed) return; // in-flight record arrived after stop/reset: drop it
      // Source provenance: every record remembers which step, source and dataset vintage it came from (the sink
      // stamps it on the nodes it writes). Set once here so all sources and transforms carry it. `provenance: false`
      // on the flow turns the stamp off; anything else (including omitted) leaves it on.
      if (this.flow.provenance !== false && !ev.ingest) ev = { ...ev, ingest: ingestOf(stepId, step, cfg, new Date(), this.runId) };
      const st = this.stats[stepId]; st.out++; note(st.outSchema, ev.data); st.lastAt = Date.now(); (st.times ??= []).push(st.lastAt); if (st.times.length > 5000) st.times.splice(0, 1000);
      await this.#route(stepId, ev);
    }));
  }
  async #route(fromId, ev) {
    for (const id of this.next.get(fromId) || []) {
      const step = this.steps.get(id), st = this.stats[id];
      st.in++; note(st.inSchema, ev.data);
      try {
        if (this.closed) return;
        if (KINDS[step.type] === 'sink') {
          const m = this.mappers.get(id) ?? this.mappers.set(id, makeMapper(step.config.mapping)).get(id);
          const ops = await m.apply(ev, this.graph); st.out += ops.length;
          for (const op of ops) {
            if (op.op === 'node') this.writes.nodes++;
            else if (op.op === 'edge') this.writes.edges++;
            else if (op.op === 'del-node') this.writes.deletedNodes++;
            else if (op.op === 'del-edge') this.writes.deletedEdges++;
          }
          this.emit('applied', { ev, ops });
        } else {
          const out = await applyTransform(step, ev, { flow: this.flow, stepId: id, stats: st, runId: this.runId, signal: this.abort.signal, llm: this.ctx.llm, state: this.state, stop: reason => this.requestStop(reason) });
          if (!out) { st.dropped++; continue; }
          for (const o of Array.isArray(out) ? out : [out]) { st.out++; note(st.outSchema, o.data); await this.#route(id, o); }
        }
      } catch (e) { st.errors++; st.lastErrorAt = Date.now(); st.lastError = e.message; this.#err(id, e); }
    }
    this.#tick();
  }
  assertValid() { if (this.errors.length) throw new Error('Invalid flow:\n' + this.errors.join('\n')); }
  #outcome() {
    const failed = this.stopReason || this.lastErrors.length > 0 || Object.values(this.stats).some(s => s.errors > 0);
    return failed ? 'failed' : 'succeeded';
  }
  #finishContinuous() {
    if (!this.#runHandle) return;
    const handle = this.#runHandle; this.#runHandle = null;
    finishRun(this, handle, this.#outcome());
  }
  async runOnce() { // batch mode. One Pipeline execution is one run record, including when the run throws.
    const handle = await beginRun(this);
    this.startedAt = Date.now(); this.endedAt = null; this.running = true;
    try {
      this.assertValid();
      for (const { step, src } of this.sources()) {
        if (this.closed) break; // an expect stop leaves already-written nodes alone and skips the remaining sources
        await src.poll(this.emitter(step.id)); this.stats[step.id].lastPollAt = Date.now(); await src.stop?.();
      }
      await this.queue;
      finishRun(this, handle, this.#outcome());
      return this.graph.counts();
    } catch (e) {
      finishRun(this, handle, 'failed', e);
      throw e;
    } finally { this.running = false; this.endedAt = Date.now(); this.emit('tick'); }
  }
  async start() { // continuous mode. The run stays open until stop() or an expect stop.
    const handle = await beginRun(this);
    this.#runHandle = handle;
    this.startedAt = Date.now(); this.endedAt = null; this.running = true;
    try {
      this.assertValid(); this.live = this.sources();
      for (const { step, src } of this.live) src.start(this.emitter(step.id)).catch(e => this.#err(step.id, e));
    } catch (e) {
      finishRun(this, handle, 'failed', e);
      this.#runHandle = null; this.running = false; this.endedAt = Date.now();
      throw e;
    }
  }
  /** Close routing immediately, stop live sources in the background, and remember why an expect step stopped the run. */
  requestStop(reason = null) {
    if (reason && !this.stopReason) this.stopReason = reason;
    this.running = false; this.closed = true; this.endedAt ??= Date.now(); this.abort.abort();
    for (const { step, src } of this.live || []) this.stopTasks.push(Promise.resolve().then(() => src.stop()).catch(e => this.#err(step.id, e)));
    this.live = [];
    // An expect stop happens inside the queue, so finish a continuous lineage run after that queue has drained.
    if (reason) Promise.all(this.stopTasks).then(() => this.queue).then(() => this.#finishContinuous()).catch(e => this.#err('lineage', e));
  }
  async stop() { this.requestStop(); await Promise.all(this.stopTasks); await this.queue; this.#finishContinuous(); }
  async drain() { await this.queue; }
  health(now = Date.now()) {
    const sourceIds = [...this.steps.values()].filter(s => KINDS[s.type] === 'source').map(s => s.id);
    return healthOf({ flow: this.flow, stats: this.stats, sourceIds, running: this.running, startedAt: this.startedAt, endedAt: this.endedAt, stopReason: this.stopReason, now });
  }
  stepSchemas() {
    const ser = s => Object.fromEntries(Object.entries(s).map(([k, v]) => [k, [...v].join('|')]));
    const now = Date.now();
    return Object.fromEntries(Object.entries(this.stats).map(([id, { times, ...s }]) => [id, { ...s, perMinute: (times || []).filter(t => now - t < 60000).length, inSchema: ser(s.inSchema), outSchema: ser(s.outSchema) }]));
  }
}
