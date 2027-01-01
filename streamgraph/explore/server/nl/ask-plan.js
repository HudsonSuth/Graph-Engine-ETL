// Strict JSON query plan for local Ask. The model must emit this shape.
// Validation rejects malformed plans, write intents, and unknown types or fields.
// ASK_LOCAL_IMPL=wrong skips validation so the suite can prove the checks matter.

import { askLocalWrong } from './ask-mode.js';
import { schemaHasField, schemaHasLink, schemaHasType } from './ask-schema.js';

export const PLAN_INTENTS = Object.freeze(['count', 'query', 'path', 'neighbours', 'analytics']);
export const WRITE_INTENTS = Object.freeze(['create', 'delete', 'update', 'merge', 'write', 'insert', 'upsert', 'drop', 'remove', 'set']);
export const FILTER_OPS = Object.freeze(['eq', 'neq', 'contains', 'starts_with', 'gt', 'gte', 'lt', 'lte', 'range', 'exists']);
export const ANALYTICS_OPS = Object.freeze([
  'degree', 'betweenness', 'closeness', 'eigenvector', 'clustering', 'pagerank',
  'communities', 'bridges', 'outliers', 'clusters', 'density', 'paths', 'motifs',
]);

const WRITE_RE = /\b(delete|remove|drop|create|merge|insert|upsert|update|write|detach)\b/i;
const MAX_LIMIT = 200;
const MAX_FILTERS = 12;
const MAX_HOPS = 8;

function fail(code, message) {
  return { ok: false, code, error: message };
}

function isPlain(v) {
  return v != null && typeof v === 'object' && !Array.isArray(v);
}

function scalar(v) {
  return v == null || typeof v === 'string' || typeof v === 'boolean' || (typeof v === 'number' && Number.isFinite(v));
}

function asStringList(v) {
  if (v == null) return [];
  if (typeof v === 'string') return v ? [v] : [];
  if (!Array.isArray(v)) return null;
  if (!v.every(x => typeof x === 'string' && x)) return null;
  return v;
}

function extractJson(text) {
  const raw = String(text ?? '').trim();
  const fence = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const body = (fence ? fence[1] : raw).trim();
  const start = body.indexOf('{');
  const end = body.lastIndexOf('}');
  if (start < 0 || end <= start) return { ok: false, error: 'The model did not return a JSON object.' };
  try {
    const obj = JSON.parse(body.slice(start, end + 1));
    if (!isPlain(obj)) return { ok: false, error: 'The model JSON was not an object.' };
    return { ok: true, value: obj };
  } catch {
    return { ok: false, error: 'The model JSON could not be parsed.' };
  }
}

function normalizeOp(op) {
  const s = String(op || '').trim().toLowerCase().replace(/[\s-]+/g, '_');
  if (s === '=' || s === '==' || s === 'equals' || s === 'is') return 'eq';
  if (s === '!=' || s === '<>' || s === 'not' || s === 'is_not') return 'neq';
  if (s === '>' || s === 'greater_than') return 'gt';
  if (s === '>=' || s === 'at_least') return 'gte';
  if (s === '<' || s === 'less_than') return 'lt';
  if (s === '<=' || s === 'at_most') return 'lte';
  if (s === 'starts with' || s === 'startswith') return 'starts_with';
  return s;
}

function validateLeafFilter(filter, schema, path) {
  if (!isPlain(filter)) return fail('malformed', `${path} must be an object.`);
  if (filter.or != null) return fail('malformed', `${path} cannot mix or with a leaf filter.`);
  const nodeType = filter.nodeType || filter.type || null;
  const field = filter.field || filter.property || null;
  const op = normalizeOp(filter.op || (filter.range ? 'range' : 'eq'));
  if (!FILTER_OPS.includes(op)) return fail('malformed', `${path} has unknown operator "${filter.op}".`);
  if (nodeType && !schemaHasType(schema, nodeType)) return fail('unknown_type', `Unknown node type "${nodeType}".`);
  if (!field) return fail('malformed', `${path} needs a field.`);
  if (!schemaHasField(schema, nodeType, field)) return fail('unknown_field', `Unknown field "${field}"${nodeType ? ` on ${nodeType}` : ''}.`);
  if (op === 'range') {
    const range = isPlain(filter.range) ? filter.range : filter;
    const bounds = ['gt', 'gte', 'lt', 'lte'].filter(k => range[k] != null);
    if (!bounds.length) return fail('malformed', `${path} range needs gt, gte, lt, or lte.`);
    for (const k of bounds) if (!scalar(range[k])) return fail('malformed', `${path}.${k} must be a scalar.`);
    return {
      ok: true,
      filter: {
        nodeType, field, op: 'range',
        gt: range.gt ?? null, gte: range.gte ?? null, lt: range.lt ?? null, lte: range.lte ?? null,
      },
    };
  }
  if (op === 'exists') return { ok: true, filter: { nodeType, field, op } };
  if (!scalar(filter.value)) return fail('malformed', `${path} needs a scalar value.`);
  return { ok: true, filter: { nodeType, field, op, value: filter.value } };
}

function validateFilter(filter, schema, path, depth = 0) {
  if (depth > 3) return fail('malformed', `${path} is nested too deeply.`);
  if (!isPlain(filter)) return fail('malformed', `${path} must be an object.`);
  if (filter.or != null) {
    if (!Array.isArray(filter.or) || filter.or.length < 2) return fail('malformed', `${path}.or needs at least two filters.`);
    const parts = [];
    for (let i = 0; i < filter.or.length; i++) {
      const child = validateFilter(filter.or[i], schema, `${path}.or[${i}]`, depth + 1);
      if (!child.ok) return child;
      parts.push(child.filter);
    }
    return { ok: true, filter: { or: parts } };
  }
  return validateLeafFilter(filter, schema, path);
}

function wrongPlan(raw) {
  const plan = isPlain(raw) ? { ...raw } : { intent: 'query', nodeTypes: [], filters: [] };
  plan.filters = [];
  plan.limit = Number(plan.limit) || 50;
  plan.confidence = 1;
  plan.explanation = plan.explanation || 'Wrong implementation skipped validation and dropped filters.';
  return { ok: true, plan, wrong: true };
}

/** Parse model text into a plan object. Does not validate against the schema. */
export function parsePlanText(text) {
  return extractJson(text);
}

/**
 * Validate a plan against the live schema.
 * Returns { ok, plan } or { ok: false, code, error }.
 */
export function validatePlan(raw, schema, { question = '', wrong = askLocalWrong() } = {}) {
  if (wrong) return wrongPlan(raw);
  if (WRITE_RE.test(String(question || ''))) return fail('write', 'Ask is read-only. Questions cannot write, delete, or change data.');
  if (!isPlain(raw)) return fail('malformed', 'The query plan must be a JSON object.');
  const intent = String(raw.intent || '').trim().toLowerCase();
  if (WRITE_INTENTS.includes(intent) || WRITE_RE.test(intent)) return fail('write', `Write intent "${raw.intent}" is not allowed.`);
  if (!PLAN_INTENTS.includes(intent)) return fail('malformed', `Unknown intent "${raw.intent || ''}".`);

  const nodeTypes = asStringList(raw.nodeTypes ?? raw.types);
  if (!nodeTypes) return fail('malformed', 'nodeTypes must be a list of names.');
  for (const type of nodeTypes) if (!schemaHasType(schema, type)) return fail('unknown_type', `Unknown node type "${type}".`);

  const linkTypes = asStringList(raw.linkTypes);
  if (!linkTypes) return fail('malformed', 'linkTypes must be a list of names.');
  for (const type of linkTypes) if (!schemaHasLink(schema, type)) return fail('unknown_type', `Unknown link type "${type}".`);

  const filtersIn = raw.filters == null ? [] : raw.filters;
  if (!Array.isArray(filtersIn)) return fail('malformed', 'filters must be a list.');
  if (filtersIn.length > MAX_FILTERS) return fail('malformed', `At most ${MAX_FILTERS} filters are allowed.`);
  const filters = [];
  for (let i = 0; i < filtersIn.length; i++) {
    const one = validateFilter(filtersIn[i], schema, `filters[${i}]`);
    if (!one.ok) return one;
    filters.push(one.filter);
  }

  let path = null;
  if (raw.path != null) {
    if (!isPlain(raw.path)) return fail('malformed', 'path must be an object.');
    const hops = raw.path.hops == null ? 6 : Number(raw.path.hops);
    if (!Number.isInteger(hops) || hops < 1 || hops > MAX_HOPS) return fail('malformed', `path.hops must be an integer from 1 to ${MAX_HOPS}.`);
    path = {
      from: raw.path.from != null ? String(raw.path.from) : null,
      to: raw.path.to != null ? String(raw.path.to) : null,
      hops,
    };
  }

  let analytics = null;
  if (raw.analytics != null || intent === 'analytics') {
    const src = isPlain(raw.analytics) ? raw.analytics : {};
    const op = String(src.op || raw.analyticsOp || '').trim().toLowerCase();
    if (!ANALYTICS_OPS.includes(op)) return fail('malformed', `Unknown analytics op "${src.op || ''}".`);
    const n = src.n == null ? 5 : Number(src.n);
    if (!Number.isInteger(n) || n < 1 || n > 50) return fail('malformed', 'analytics.n must be an integer from 1 to 50.');
    analytics = { op, n, type: src.type || nodeTypes[0] || null, motif: src.motif || null };
    if (analytics.type && !schemaHasType(schema, analytics.type)) return fail('unknown_type', `Unknown node type "${analytics.type}".`);
  }

  if ((intent === 'count' || intent === 'query') && !nodeTypes.length) return fail('malformed', `${intent} needs at least one node type.`);
  if (intent === 'path' && (!path?.from || !path?.to)) return fail('malformed', 'path needs from and to names.');
  if (intent === 'neighbours' && !(raw.name || raw.neighbours?.name || path?.from)) return fail('malformed', 'neighbours needs a name.');
  if (intent === 'analytics' && !analytics) return fail('malformed', 'analytics needs an op.');

  let limit = raw.limit == null ? (intent === 'count' ? 5000 : 50) : Number(raw.limit);
  if (!Number.isInteger(limit) || limit < 1) return fail('malformed', 'limit must be a positive integer.');
  if (intent === 'count') limit = 5000;
  else if (limit > MAX_LIMIT) limit = MAX_LIMIT;

  let confidence = raw.confidence == null ? 0.7 : Number(raw.confidence);
  if (!Number.isFinite(confidence)) return fail('malformed', 'confidence must be a number.');
  confidence = Math.max(0, Math.min(1, confidence));

  const name = raw.name || raw.neighbours?.name || path?.from || null;
  return {
    ok: true,
    plan: {
      intent,
      nodeTypes,
      linkTypes,
      filters,
      path,
      analytics,
      name: name != null ? String(name) : null,
      limit,
      confidence,
      explanation: String(raw.explanation || '').slice(0, 240),
    },
  };
}

export function planIsLowConfidence(plan, minConfidence) {
  return !plan || Number(plan.confidence) < minConfidence;
}
