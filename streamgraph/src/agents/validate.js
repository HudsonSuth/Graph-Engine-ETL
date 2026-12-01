import { checkNodeModelConfig } from '../llm/config.js';
import { brokenL45 } from '../llm/l45-wrong.js';
import { checkSyntax } from '../expr.js';
import { checkStateSchema, writtenKeys } from './state.js';

const AGENT_NODE_TYPES = new Set(['model', 'tools', 'retrieve', 'approve', 'sink', 'branch', 'transform', 'send_map']);

/** Retrieval modes (plan §10): auto = OpenSearch k-NN, then the local store, plus graph text; graph = neighbourhood (A4.4). */
export const RETRIEVE_MODES = ['auto', 'text', 'vector', 'hybrid', 'graph'];

const typeOf = s => s?.type || s?.kind || (s?.id === 'model' ? 'model' : '');

/** An agent flow is `kind: "agent"`, or a node list of agent types with no ETL steps. ETL flows stay on validateFlow's step checks. */
export function isAgentFlow(flow) {
  if (!flow || typeof flow !== 'object') return false;
  if (flow.kind === 'agent') return true;
  if (Array.isArray(flow.steps) && flow.steps.length) return false;
  const nodes = flow.nodes || [];
  return nodes.some(n => AGENT_NODE_TYPES.has(typeOf(n)));
}

function thin(flow) {
  const errs = [];
  if (!flow || typeof flow !== 'object') { errs.push('Flow must be an object'); return errs; }
  const steps = flow.nodes || flow.steps || [];
  const ids = new Set();
  let model = false;
  for (const s of steps) {
    const t = typeOf(s);
    if (!s?.id) errs.push('Agent node is missing an id');
    else if (ids.has(s.id)) errs.push(`Duplicate node id "${s.id}"`);
    else ids.add(s.id);
    if (t === 'model') model = true;
    else if (!t) errs.push(`Step ${s?.id || '?'}: missing agent node type`);
    else if (!AGENT_NODE_TYPES.has(t)) errs.push(`Step ${s.id}: unknown agent node type "${t}"`);
  }
  if (!model) errs.push('Agent flow has no model node');
  for (const e of flow.edges || []) {
    if (!ids.has(e?.from)) errs.push(`Edge from unknown node "${e?.from}"`);
    if (!ids.has(e?.to)) errs.push(`Edge to unknown node "${e?.to}"`);
  }
  return errs;
}

/**
 * Agent-flow checks. validateFlow calls this for an agent flow, so /api/validate and the compiler share one path.
 * The model-node rule is the same one ETL steps use: a node cannot set keyRef, baseURL, url, provider or transport.
 * A tool loop is allowed; the ETL cycle check does not apply here.
 */
export function validateAgentFlow(flow) {
  const errs = thin(flow);
  if (brokenL45() || !flow || typeof flow !== 'object') return errs;
  const steps = flow.nodes || flow.steps || [];
  for (const s of steps) {
    if (typeOf(s) !== 'model') continue;
    try { checkNodeModelConfig(s.config); checkNodeModelConfig(s.config?.model); }
    catch (e) { errs.push(`Step ${s.id || '?'}: ${e.message}`); }
  }
  for (const s of steps) {
    if (typeOf(s) !== 'retrieve' || !s.config) continue;
    const c = s.config;
    if (c.mode != null && !RETRIEVE_MODES.includes(c.mode)) errs.push(`Step ${s.id}: retrieve mode must be one of ${RETRIEVE_MODES.join(', ')}`);
    for (const [k, max] of [['maxNodes', 200], ['hops', 3], ['seeds', 20], ['maxEstMs', 60000]]) {
      if (c[k] != null && !(Number.isInteger(c[k]) && c[k] >= 1 && c[k] <= max)) errs.push(`Step ${s.id}: retrieve ${k} must be a whole number from 1 to ${max}`);
    }
    if (c.cite != null && typeof c.cite !== 'boolean') errs.push(`Step ${s.id}: retrieve cite must be true or false`);
  }
  for (const flag of ['retrieve', 'approve', 'sink', 'branch']) {
    if (flow[flag] != null && typeof flow[flag] !== 'boolean') errs.push(`Agent flow ${flag} must be true or false`);
  }
  errs.push(...l3Checks(flow, steps));
  return errs;
}

const posInt = v => Number.isInteger(v) && v > 0;
const syntax = (where, src) => {
  if (typeof src !== 'string' || !src.trim()) return `${where} must be a JSONata expression`;
  const bad = checkSyntax(src);
  return bad ? `${where}: JSONata error: ${bad}` : null;
};

/** Plan L3: JSONata routers, maxVisits, transform and send_map nodes, and the state schema. */
function l3Checks(flow, steps) {
  const errs = [];
  const ids = new Set(steps.map(s => s?.id).filter(Boolean));
  for (const e of flow.edges || []) {
    if (e?.when != null && e.when !== 'tool_calls') { const m = syntax(`Edge ${e.from} -> ${e.to} when`, e.when); if (m) errs.push(m); }
    if (e?.maxVisits != null && !posInt(e.maxVisits)) errs.push(`Edge ${e.from} -> ${e.to}: maxVisits must be a positive whole number`);
  }
  const nodes = steps.map(s => ({ id: s?.id, type: typeOf(s), config: s?.config || {} }));
  for (const n of nodes) {
    if (n.config.maxVisits != null && !posInt(n.config.maxVisits)) errs.push(`Step ${n.id}: maxVisits must be a positive whole number`);
    if (n.type === 'transform') {
      const set = n.config.set;
      if (!set || typeof set !== 'object' || Array.isArray(set) || !Object.keys(set).length) errs.push(`Step ${n.id}: transform needs config.set { key: "<JSONata>" }`);
      else for (const [k, src] of Object.entries(set)) { const m = syntax(`Step ${n.id} set.${k}`, src); if (m) errs.push(m); }
    }
    if (n.type === 'send_map') {
      const m = syntax(`Step ${n.id} over`, n.config.over); if (m) errs.push(m);
      const to = n.config.to || (flow.edges || []).find(e => e.from === n.id && !e.when)?.to;
      if (!to) errs.push(`Step ${n.id}: send_map needs config.to (the worker node)`);
      else if (!ids.has(to) || to === n.id) errs.push(`Step ${n.id}: send_map worker "${to}" is not another node in the flow`);
      if (n.config.max != null && !(posInt(n.config.max) && n.config.max <= 100)) errs.push(`Step ${n.id}: max must be a whole number from 1 to 100`);
    }
  }
  if (flow.state == null) for (const k of writtenKeys(nodes).keys()) if (ids.has(k)) errs.push(`Node id "${k}" is also a state key; LangGraph needs them to differ`);
  errs.push(...checkStateSchema(flow, nodes));
  return errs;
}
