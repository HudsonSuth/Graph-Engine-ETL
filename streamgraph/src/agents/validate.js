import { checkNodeModelConfig } from '../llm/config.js';
import { brokenL45 } from '../llm/l45-wrong.js';
import { checkSyntax } from '../expr.js';
import { checkStateSchema, writtenKeys } from './state.js';
import { brokenL5 } from './l5-wrong.js';

const AGENT_NODE_TYPES = new Set(['model', 'tools', 'retrieve', 'approve', 'sink', 'branch', 'transform', 'send_map', 'wiki_write_draft', 'graph_upsert', 'llm_router', 'subgraph', 'supervisor', 'memory_read', 'memory_write']);

/**
 * Tools that change something (graph, wiki, views, outside systems). A `tools` node that allows one of these, or sets
 * config.write: true, is a write step. Tool results and retrieved text are untrusted input (plan §9.1, A5.3).
 */
export const WRITE_TOOLS = new Set(['remove_item', 'upsert_item', 'upsert_node', 'add_link', 'remove_link', 'set_property', 'save_view', 'set_layout', 'delete_view',
  'wiki_write_note', 'wiki_append_log', 'wiki_verify', 'wiki_ingest', 'wiki_write_draft', 'graph_upsert', 'send_email', 'post_message', 'http_post', 'code_exec']);
const WRITE_NODES = new Set(['wiki_write_draft', 'graph_upsert', 'sink']);
const UNTRUSTED_NODES = new Set(['retrieve', 'tools']);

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
    if (t === 'model' || t === 'supervisor' || t === 'subgraph') model = true;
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
    if (s.config?.think != null && typeof s.config.think !== 'boolean') errs.push(`Step ${s.id}: think must be true or false`);
  }
  for (const s of steps) {
    if (typeOf(s) !== 'retrieve' || !s.config) continue;
    const c = s.config;
    if (c.mode != null && !RETRIEVE_MODES.includes(c.mode)) errs.push(`Step ${s.id}: retrieve mode must be one of ${RETRIEVE_MODES.join(', ')}`);
    for (const [k, max] of [['maxNodes', 200], ['hops', 3], ['seeds', 20], ['maxEstMs', 60000]]) {
      if (c[k] != null && !(Number.isInteger(c[k]) && c[k] >= 1 && c[k] <= max)) errs.push(`Step ${s.id}: retrieve ${k} must be a whole number from 1 to ${max}`);
    }
    if (c.cite != null && typeof c.cite !== 'boolean') errs.push(`Step ${s.id}: retrieve cite must be true or false`);
    if (c.source != null && c.source !== 'graph' && c.source !== 'neo4j' && c.source !== 'allegrograph' && c.source !== 'both') errs.push(`Step ${s.id}: retrieve source must be "graph", "neo4j", "allegrograph" or "both"`);
    if (c.readBackend != null && c.readBackend !== 'neo4j' && c.readBackend !== 'allegrograph' && c.readBackend !== 'both') errs.push(`Step ${s.id}: retrieve readBackend must be "neo4j", "allegrograph" or "both"`);
    if (c.match != null && c.match !== 'keywords' && c.match !== 'substring') errs.push(`Step ${s.id}: retrieve match must be "keywords" or "substring"`);
    if (c.stem != null && typeof c.stem !== 'boolean') errs.push(`Step ${s.id}: retrieve stem must be true or false`);
    if (c.vector != null && typeof c.vector !== 'boolean') errs.push(`Step ${s.id}: retrieve vector must be true or false`);
    if (c.metaWeight != null && !(typeof c.metaWeight === 'number' && c.metaWeight >= 0 && c.metaWeight <= 10)) errs.push(`Step ${s.id}: retrieve metaWeight must be a number from 0 to 10`);
    if (c.metaProps != null && !(Array.isArray(c.metaProps) && c.metaProps.every(p => typeof p === 'string' && p))) errs.push(`Step ${s.id}: retrieve metaProps must be a list of property names`);
    if (c.query != null && typeof c.query !== 'string') errs.push(`Step ${s.id}: retrieve query must be a JSONata expression`);
    else if (typeof c.query === 'string' && c.query.trim()) { const m = syntax(`Step ${s.id} query`, c.query); if (m) errs.push(m); }
    if (c.neo4j != null && (typeof c.neo4j !== 'object' || Array.isArray(c.neo4j))) errs.push(`Step ${s.id}: retrieve neo4j must be an object`);
    if (c.password != null && c.password !== '') errs.push(`Step ${s.id}: a Neo4j password is not accepted in the flow. Set NEO4J_PASSWORD in the environment.`);
    if (c.neo4j?.password != null && c.neo4j.password !== '') errs.push(`Step ${s.id}: a Neo4j password is not accepted in the flow. Set NEO4J_PASSWORD in the environment.`);
    if (c.allegrograph != null && (typeof c.allegrograph !== 'object' || Array.isArray(c.allegrograph))) errs.push(`Step ${s.id}: retrieve allegrograph must be an object`);
    if (c.allegrograph?.password != null && c.allegrograph.password !== '') errs.push(`Step ${s.id}: an AllegroGraph password is not accepted in the flow. Set ALLEGROGRAPH_PASSWORD in the environment.`);
    if (c.sparql?.password != null && c.sparql.password !== '') errs.push(`Step ${s.id}: an AllegroGraph password is not accepted in the flow. Set ALLEGROGRAPH_PASSWORD in the environment.`);
    if (c.neo4j?.database != null && !/^[A-Za-z][A-Za-z0-9.-]{0,62}$/.test(String(c.neo4j.database))) errs.push(`Step ${s.id}: retrieve neo4j.database is not a database name`);
  }
  for (const flag of ['retrieve', 'approve', 'sink', 'branch']) {
    if (flow[flag] != null && typeof flow[flag] !== 'boolean') errs.push(`Agent flow ${flag} must be true or false`);
  }
  errs.push(...l3Checks(flow, steps));
  errs.push(...l5Checks(flow, steps));
  errs.push(...l7Checks(steps));
  return errs;
}

const EXEC_GATED = new Set(['code_exec']); // compiler always interrupts before code_exec (A8.3)
const isWriteNode = n => WRITE_NODES.has(n.type) || (n.type === 'tools' && (n.config.write === true || (Array.isArray(n.config.tools) && n.config.tools.some(t => WRITE_TOOLS.has(String(t)) && !EXEC_GATED.has(String(t))))));

/**
 * Plan L5: node config for wiki_write_draft and graph_upsert, tool allowlists, and A5.3: a step that reads untrusted
 * input (retrieve, tool results) must not reach a write step on any path that skips an approve step.
 */
function l5Checks(flow, steps) {
  const errs = [];
  const nodes = steps.map(s => ({ id: s?.id, type: typeOf(s), config: s?.config || {} }));
  for (const n of nodes) {
    if (n.type === 'tools' && n.config.tools != null && !(Array.isArray(n.config.tools) && n.config.tools.every(t => typeof t === 'string' && t))) errs.push(`Step ${n.id}: tools must be a list of tool names (the allowlist)`);
    if (n.type === 'wiki_write_draft') {
      if (typeof n.config.vault !== 'string' || !n.config.vault) errs.push(`Step ${n.id}: wiki_write_draft needs config.vault`);
      if (n.config.path != null && (typeof n.config.path !== 'string' || !n.config.path.endsWith('.md'))) errs.push(`Step ${n.id}: path must end in .md`);
    }
    if (n.type === 'llm_router') {
      const r = n.config.routes;
      if (!Array.isArray(r) || r.length < 2 || !r.every(x => typeof x === 'string' && x)) errs.push(`Step ${n.id}: llm_router needs config.routes (two or more route names)`);
      try { checkNodeModelConfig(n.config); checkNodeModelConfig(n.config?.model); } catch (e) { errs.push(`Step ${n.id}: ${e.message}`); }
    }
    if (n.type === 'graph_upsert') {
      if (!/^[A-Za-z][A-Za-z0-9_]{0,60}$/.test(String(n.config.label || ''))) errs.push(`Step ${n.id}: graph_upsert needs config.label (a type name)`);
      const m = syntax(`Step ${n.id} key`, n.config.key); if (m) errs.push(m);
      for (const [k, src] of Object.entries(n.config.props || {})) { const x = syntax(`Step ${n.id} props.${k}`, src); if (x) errs.push(x); }
    }
  }
  if (brokenL5()) return errs; // DELIBERATELY WRONG when broken: an untrusted read may feed a write step unchecked
  const edges = Array.isArray(flow.edges) && flow.edges.length ? flow.edges : null;
  if (!edges) {
    // flag flows: retrieve -> model -> (branch) -> (approve) -> sink
    if (flow.retrieve && flow.sink && !flow.approve) errs.push('This flow retrieves untrusted text and writes with sink, with no approve step between them. Add "approve": true (A5.3).');
    // the synthesized model <-> tools loop has no approve step in it, so a write tool there needs explicit edges
    for (const n of nodes.filter(x => x.type === 'tools' && isWriteNode(x))) errs.push(`Step ${n.id} runs write tools in the model/tools loop without an approve step; wire model -> approve -> ${n.id} with edges (A5.3)`);
    return errs;
  }
  const byId = new Map(nodes.map(n => [n.id, n]));
  const next = new Map();
  for (const e of edges) { if (!next.has(e.from)) next.set(e.from, []); next.get(e.from).push(e.to); }
  for (const n of nodes) {
    if (n.type === 'send_map' && n.config.to) { if (!next.has(n.id)) next.set(n.id, []); next.get(n.id).push(n.config.to); }
  }
  for (const src of nodes.filter(n => UNTRUSTED_NODES.has(n.type))) {
    const seen = new Set([src.id]);
    const queue = [...(next.get(src.id) || [])];
    while (queue.length) {
      const id = queue.shift();
      if (seen.has(id)) continue;
      seen.add(id);
      const n = byId.get(id);
      if (!n || n.type === 'approve') continue; // a human approves before anything after this runs
      if (isWriteNode(n)) { errs.push(`Step ${src.id} reads untrusted input and reaches write step ${n.id} without an approve step between them (A5.3)`); break; }
      queue.push(...(next.get(id) || []));
    }
    if (isWriteNode(src) && (next.get(src.id) || []).length) {
      // a write tools node whose own results feed back into the loop: the next write needs approval as well
      const back = [...(next.get(src.id) || [])];
      const loop = new Set();
      while (back.length) { const id = back.shift(); if (loop.has(id)) continue; loop.add(id); const n = byId.get(id); if (!n || n.type === 'approve') continue; if (id === src.id) { errs.push(`Step ${src.id} runs write tools in a loop without an approve step (A5.3)`); break; } back.push(...(next.get(id) || [])); }
    }
  }
  return [...new Set(errs)];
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

function l7Checks(steps) {
  const errs = [];
  for (const s of steps) {
    const t = typeOf(s), c = s.config || {}, id = s.id || '?';
    if (t === 'subgraph') {
      const f = c.flow;
      if (f == null || f === '') errs.push(`Step ${id}: subgraph needs config.flow (an agent flow object or a name)`);
      else if (typeof f !== 'string' && !(f && typeof f === 'object')) errs.push(`Step ${id}: subgraph config.flow must be an object or a name`);
    }
    if (t === 'supervisor') {
      const list = c.specialists;
      if (!Array.isArray(list) || !list.length) errs.push(`Step ${id}: supervisor needs config.specialists (a non-empty list)`);
      else if (!list.every(x => x && typeof x === 'object' && x.id)) errs.push(`Step ${id}: each specialist needs an id`);
      if (c.maxHandoffs != null && !(Number.isInteger(c.maxHandoffs) && c.maxHandoffs >= 1 && c.maxHandoffs <= 50)) errs.push(`Step ${id}: maxHandoffs must be a whole number from 1 to 50`);
      try { checkNodeModelConfig(c); checkNodeModelConfig(c.model); } catch (e) { errs.push(`Step ${id}: ${e.message}`); }
    }
    if (t === 'memory_write') {
      if (c.key == null || c.key === '') errs.push(`Step ${id}: memory_write needs config.key`);
    }
    if ((t === 'memory_read' || t === 'memory_write') && c.into != null && (typeof c.into !== 'string' || !c.into)) errs.push(`Step ${id}: into must be a state key`);
  }
  return errs;
}
