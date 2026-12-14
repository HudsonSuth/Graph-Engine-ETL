// Agent-flow state (plan §6.2, phase L3). A flow may carry `state`: a draft-07 JSON Schema for the keys its nodes
// write besides `messages`. Each property's `x-reducer` (replace | append | merge | add) becomes the LangGraph reducer.
// Every node update is checked against the schema with Ajv before it is applied, and an invalid update fails the step.
// Without a schema the keys that transform, model `output` and send_map `into` name are still channels (send_map
// results append, everything else replaces) but nothing is validated.
// `__visits` counts how many times each node ran; maxVisits on edges and nodes reads it.
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { Annotation, MessagesAnnotation } from '@langchain/langgraph';
import { brokenL3 } from './l3-wrong.js';

export const REDUCERS = ['replace', 'append', 'merge', 'add'];
const RESERVED_KEYS = new Set(['messages', '__visits', '__fan', '__item', '__index', '__into', '__from']);
const DANGER = new Set(['__proto__', 'constructor', 'prototype']);
const ajv = new Ajv({ allErrors: false, strict: false });
addFormats(ajv);

const asList = v => (Array.isArray(v) ? v : [v]);
const reduce = {
  replace: (_a, b) => b,
  append: (a, b) => [...(Array.isArray(a) ? a : []), ...asList(b)],
  merge: (a, b) => ({ ...(a && typeof a === 'object' ? a : {}), ...(b && typeof b === 'object' ? b : {}) }),
  add: (a, b) => (Number(a) || 0) + (Number(b) || 0),
};
const defaults = { replace: () => null, append: () => [], merge: () => ({}), add: () => 0 };
const addCounts = (a, b) => {
  const out = { ...(a || {}) };
  for (const [k, v] of Object.entries(b || {})) if (!DANGER.has(k)) out[k] = (out[k] || 0) + (Number(v) || 0);
  return out;
};

export const reducerOf = (prop, fallback = 'replace') => (REDUCERS.includes(prop?.['x-reducer']) ? prop['x-reducer'] : fallback);
export const isReservedKey = k => RESERVED_KEYS.has(k) || DANGER.has(k);

/** Keys the flow's nodes write: transform `set`, model `output`, send_map `into` (append). -> Map key -> default reducer */
export function writtenKeys(nodes) {
  const out = new Map();
  for (const n of nodes) {
    const c = n.config || {};
    if (n.type === 'transform' && c.set && typeof c.set === 'object') for (const k of Object.keys(c.set)) if (!out.has(k)) out.set(k, 'replace');
    if ((n.type === 'model' || n.type === 'wiki_write_draft') && typeof c.output === 'string' && c.output) if (!out.has(c.output)) out.set(c.output, 'replace');
    if (n.type === 'send_map') out.set(c.into || 'results', 'append');
    if (n.type === 'llm_router') if (!out.has(c.output || 'route')) out.set(c.output || 'route', 'replace');
    if (n.type === 'memory_read') out.set(c.into || 'memories', 'replace');
    if (n.type === 'memory_write' && typeof c.into === 'string' && c.into) out.set(c.into, 'replace');
    if (n.type === 'supervisor' && typeof c.output === 'string' && c.output) out.set(c.output, 'replace');
    if (n.type === 'subgraph') {
      for (const k of [...(c.keys || []), ...(c.mapOut || [])]) if (k && k !== 'messages' && !out.has(k)) out.set(k, 'replace');
      if (typeof c.into === 'string' && c.into) out.set(c.into, 'replace');
    }
  }
  return out;
}

/** -> Annotation.Root for the flow: messages + __visits + __fan + every schema property + every key a node writes. */
export function stateAnnotation(flow, nodes) {
  const spec = { ...MessagesAnnotation.spec };
  spec.__visits = Annotation({ reducer: addCounts, default: () => ({}) });
  spec.__fan = Annotation({ reducer: (a, b) => ({ ...(a || {}), ...(b || {}) }), default: () => ({}) });
  const props = flow?.state?.properties || {};
  const keys = new Map(writtenKeys(nodes));
  for (const [k, p] of Object.entries(props)) keys.set(k, reducerOf(p, keys.get(k) || 'replace'));
  for (const [k, r] of keys) {
    if (isReservedKey(k)) continue;
    spec[k] = Annotation({ reducer: reduce[r], default: defaults[r] });
  }
  return Annotation.Root(spec);
}

/** The JSON Schema checker for node updates, or null when the flow has no `state`. */
export function stateChecker(flow) {
  const schema = flow?.state;
  if (!schema || typeof schema !== 'object') return null;
  const props = schema.properties || {};
  const validators = new Map();
  for (const [k, p] of Object.entries(props)) {
    if (isReservedKey(k)) continue;
    const r = reducerOf(p);
    // append: the update is one item or a list of items; check each against `items` (or the property when it has none)
    const target = r === 'append' ? (p.items || {}) : p;
    validators.set(k, { r, v: ajv.compile(target) });
  }
  return (nodeId, update) => {
    if (brokenL3()) return; // DELIBERATELY WRONG: updates are applied without the schema
    for (const [k, value] of Object.entries(update || {})) {
      if (isReservedKey(k)) continue;
      const hit = validators.get(k);
      if (!hit) throw stateError(nodeId, `"${k}" is not in the flow's state schema`);
      const values = hit.r === 'append' ? asList(value) : [value];
      for (const x of values) {
        if (!hit.v(x)) {
          const why = (hit.v.errors || []).map(e => `${e.instancePath || ''} ${e.message}`.trim()).join('; ');
          throw stateError(nodeId, `"${k}" ${why}`);
        }
      }
    }
  };
}

function stateError(nodeId, detail) {
  return Object.assign(new Error(`state update from "${nodeId}" fails the state schema: ${detail}`), { code: 'state_invalid', status: 400 });
}

/** Validate-time checks on `state` (used by validateAgentFlow). */
export function checkStateSchema(flow, nodes) {
  const errs = [];
  const schema = flow?.state;
  if (schema == null) return errs;
  if (typeof schema !== 'object' || Array.isArray(schema)) return ['Agent flow state must be a JSON Schema object'];
  if (schema.type && schema.type !== 'object') errs.push('Agent flow state schema must have type "object"');
  try { ajv.compile(schema); } catch (e) { errs.push(`Agent flow state schema does not compile: ${e.message}`); return errs; }
  const props = schema.properties || {};
  for (const [k, p] of Object.entries(props)) {
    if (isReservedKey(k)) errs.push(`State key "${k}" is reserved`);
    if (p && p['x-reducer'] != null && !REDUCERS.includes(p['x-reducer'])) errs.push(`State key "${k}": x-reducer must be one of ${REDUCERS.join(', ')}`);
  }
  for (const n of nodes) if (n.id && (n.id in props)) errs.push(`Node id "${n.id}" is also a state key; LangGraph needs them to differ`);
  for (const [k, r] of writtenKeys(nodes)) {
    if (!(k in props)) errs.push(`A node writes "${k}", which is not in the flow's state schema`);
    else if (r === 'append' && reducerOf(props[k]) !== 'append') errs.push(`send_map results key "${k}" needs "x-reducer": "append"`);
  }
  return errs;
}

/** What JSONata expressions see: the state keys (no messages), plus $last, $input, $visits, $item, $index bindings. */
export function exprView(state, textOf) {
  const data = {};
  for (const [k, v] of Object.entries(state || {})) if (!isReservedKey(k)) data[k] = v;
  const msgs = state?.messages || [];
  let input = '';
  for (let i = msgs.length - 1; i >= 0; i--) {
    const m = msgs[i];
    const t = typeof m?._getType === 'function' ? m._getType() : (m?.type || m?.role);
    if (t === 'human' || t === 'user') { input = textOf(m); break; }
  }
  const bindings = { last: textOf(msgs.at(-1)), input, visits: { ...(state?.__visits || {}) }, count: msgs.length };
  if (state && '__item' in state) { bindings.item = state.__item; bindings.index = state.__index; }
  return { data, bindings };
}
