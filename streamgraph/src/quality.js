// Data-quality expectations on a flow. SHACL checks shapes. These check the batch:
// counts, change against the previous succeeded run, null rates, uniqueness, allowed
// values, numeric ranges, edge endpoints, and source freshness.
//
// No `expectations` array means the gates do not run and the sink writes as it does today.
// A block gate drops the batch before any sink write. A warn gate records the miss and writes.
//
// STREAMGRAPH_GATES=wrong: DELIBERATELY WRONG (a block gate still writes the first staged
// record). test/wrong-etl-gaps.test.js requires the untouched-sink test to fail.
import { normalizeDateTime } from './temporal.js';

export const GATE_KINDS = Object.freeze(['count', 'change', 'nullRate', 'unique', 'allowed', 'range', 'referential', 'freshness']);
export const SEVERITIES = Object.freeze(['warn', 'block']);

export const GATES_WRONG = () => process.env.STREAMGRAPH_GATES === 'wrong';

export class QualityBlocked extends Error {
  constructor(report) {
    super(report?.summary || 'quality gate blocked the batch');
    this.name = 'QualityBlocked';
    this.code = 'quality';
    this.report = report;
  }
}

function isObject(v) { return v != null && typeof v === 'object' && !Array.isArray(v); }

export function isEmpty(v) {
  if (v == null) return true;
  if (typeof v === 'string' && v.trim() === '') return true;
  return false;
}

export function asNumber(v) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  if (typeof v === 'string' && v.trim() !== '') {
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

function checkKey(exp) {
  return GATE_KINDS.filter(k => exp[k] != null);
}

/** Problems in `flow.expectations`. Empty when the flow declares none. */
export function expectationProblems(flow) {
  const list = flow?.expectations;
  if (list == null) return [];
  if (!Array.isArray(list)) return ['Flow expectations must be an array'];
  const errs = [];
  const ids = new Set();
  list.forEach((exp, i) => {
    const where = `Expectation ${exp?.id || i + 1}`;
    if (!isObject(exp)) { errs.push(`${where} must be an object`); return; }
    if (exp.id != null && (typeof exp.id !== 'string' || !exp.id)) errs.push(`${where}: id must be a non-empty string`);
    if (exp.id && ids.has(exp.id)) errs.push(`${where}: duplicate id`);
    if (exp.id) ids.add(exp.id);
    if (!SEVERITIES.includes(exp.severity)) errs.push(`${where}: severity must be warn or block`);
    if (exp.dataset != null && (typeof exp.dataset !== 'string' || !exp.dataset)) errs.push(`${where}: dataset must be a source step id or topic`);
    if (exp.entity != null && (typeof exp.entity !== 'string' || !exp.entity)) errs.push(`${where}: entity must be a node label`);
    if (exp.field != null && typeof exp.field !== 'string') errs.push(`${where}: field must be a field name`);
    const keys = checkKey(exp);
    if (keys.length !== 1) { errs.push(`${where}: needs exactly one of ${GATE_KINDS.join(', ')}`); return; }
    const kind = keys[0];
    const spec = exp[kind];
    if (kind === 'referential') {
      if (spec !== true) errs.push(`${where}: referential must be true`);
      return;
    }
    if (kind === 'unique' && spec === true) {
      if (typeof (exp.field) !== 'string' || !exp.field) errs.push(`${where}: unique needs a field`);
      return;
    }
    if (!isObject(spec)) { errs.push(`${where}: ${kind} must be an object`); return; }
    if (kind === 'count') {
      if (spec.min == null && spec.max == null) errs.push(`${where}: count needs min or max`);
      for (const k of ['min', 'max']) if (spec[k] != null && typeof spec[k] !== 'number') errs.push(`${where}: count.${k} must be a number`);
    } else if (kind === 'change') {
      const bounds = ['maxAbs', 'maxRatio', 'min', 'max'];
      if (bounds.every(k => spec[k] == null)) errs.push(`${where}: change needs maxAbs, maxRatio, min, or max`);
      for (const k of bounds) if (spec[k] != null && typeof spec[k] !== 'number') errs.push(`${where}: change.${k} must be a number`);
    } else if (kind === 'nullRate') {
      if (typeof (spec.field || exp.field) !== 'string') errs.push(`${where}: nullRate needs a field`);
      if (typeof spec.max !== 'number' || spec.max < 0 || spec.max > 1) errs.push(`${where}: nullRate.max must be a fraction from 0 to 1`);
    } else if (kind === 'unique') {
      if (typeof (spec.field || exp.field) !== 'string') errs.push(`${where}: unique needs a field`);
    } else if (kind === 'allowed') {
      if (typeof (spec.field || exp.field) !== 'string') errs.push(`${where}: allowed needs a field`);
      if (!Array.isArray(spec.values) || !spec.values.length) errs.push(`${where}: allowed.values must be a non-empty list`);
    } else if (kind === 'range') {
      if (typeof (spec.field || exp.field) !== 'string') errs.push(`${where}: range needs a field`);
      if (spec.min == null && spec.max == null) errs.push(`${where}: range needs min or max`);
      for (const k of ['min', 'max']) if (spec[k] != null && typeof spec[k] !== 'number') errs.push(`${where}: range.${k} must be a number`);
    } else if (kind === 'freshness') {
      if (spec.maxAgeMs == null && spec.notBefore == null && spec.notAfter == null) errs.push(`${where}: freshness needs maxAgeMs, notBefore, or notAfter`);
      if (spec.maxAgeMs != null && !(typeof spec.maxAgeMs === 'number' && spec.maxAgeMs >= 0)) errs.push(`${where}: freshness.maxAgeMs must be a non-negative number of milliseconds`);
      for (const k of ['notBefore', 'notAfter']) if (spec[k] != null && (typeof spec[k] !== 'string' || !normalizeDateTime(spec[k]))) errs.push(`${where}: freshness.${k} must be a date or dateTime`);
      if (spec.field != null && typeof spec.field !== 'string') errs.push(`${where}: freshness.field must be a field name`);
    } else {
      const unexpected = kind;
      errs.push(`${where}: unknown gate ${unexpected}`);
    }
  });
  return errs;
}

function normalize(exp, index) {
  const kind = checkKey(exp)[0];
  let spec = exp[kind];
  if (spec === true) spec = {};
  if (isObject(spec) && exp.field && spec.field == null && kind !== 'count' && kind !== 'change' && kind !== 'referential') spec = { ...spec, field: exp.field };
  return { id: exp.id || `${kind}-${index + 1}`, severity: exp.severity, dataset: exp.dataset || null, entity: exp.entity || null, kind, spec };
}

function datasetRecords(records, dataset) {
  return records.filter(r => r.step === dataset || r.topic === dataset);
}

function explicitNodes(plan, exp) {
  return (plan?.nodes || []).filter(n => {
    if (n.implicit) return false;
    if (exp.entity && n.label !== exp.entity) return false;
    if (exp.dataset && n.topic !== exp.dataset && n.step !== exp.dataset) return false;
    return true;
  });
}

/** Rows the gate looks at. Dataset checks read source records. Entity checks read the nodes that would be written. */
function rowsFor(exp, ctx) {
  if (exp.kind === 'referential') return [];
  if (exp.entity && !exp.dataset) return explicitNodes(ctx.plan, exp).map(n => ({ ...(n.props || {}), key: n.key }));
  if (exp.dataset && exp.entity) return explicitNodes(ctx.plan, exp).map(n => ({ ...(n.props || {}), key: n.key }));
  if (exp.dataset) return datasetRecords(ctx.records, exp.dataset).map(r => r.data || {});
  return (ctx.records || []).map(r => r.data || {});
}

function countOf(exp, ctx) {
  if (exp.entity) {
    const ids = new Set(explicitNodes(ctx.plan, exp).map(n => n.id));
    return ids.size;
  }
  if (exp.dataset) return datasetRecords(ctx.records, exp.dataset).length;
  return (ctx.records || []).length;
}

function result(exp, ok, observed, message, extra = {}) {
  return { id: exp.id, kind: exp.kind, severity: exp.severity, dataset: exp.dataset, entity: exp.entity, ok, observed, message, ...extra };
}

function evalCount(exp, ctx) {
  const n = countOf(exp, ctx);
  const { min, max } = exp.spec;
  const low = min == null || n >= min;
  const high = max == null || n <= max;
  const ok = low && high;
  const message = ok ? `${n} in range` : `${n} outside ${min ?? '-inf'}..${max ?? 'inf'}`;
  return result(exp, ok, n, message, { min: min ?? null, max: max ?? null });
}

function evalChange(exp, ctx) {
  const n = countOf(exp, ctx);
  const prev = ctx.previous?.gates?.[exp.id];
  if (prev == null) return result(exp, true, n, 'no previous succeeded run', { previous: null, delta: null });
  const delta = n - prev;
  const ratio = prev === 0 ? (n === 0 ? 0 : Infinity) : Math.abs(delta) / Math.abs(prev);
  const { maxAbs, maxRatio, min, max } = exp.spec;
  let ok = true;
  if (maxAbs != null && Math.abs(delta) > maxAbs) ok = false;
  if (maxRatio != null && ratio > maxRatio) ok = false;
  if (min != null && delta < min) ok = false;
  if (max != null && delta > max) ok = false;
  const message = ok ? `changed by ${delta} from ${prev}` : `changed by ${delta} from ${prev} (ratio ${Number.isFinite(ratio) ? ratio.toFixed(3) : 'inf'})`;
  return result(exp, ok, n, message, { previous: prev, delta, ratio: Number.isFinite(ratio) ? ratio : null });
}

function evalNullRate(exp, ctx) {
  const rows = rowsFor(exp, ctx);
  const field = exp.spec.field;
  const empty = rows.filter(r => isEmpty(r?.[field])).length;
  const rate = rows.length ? empty / rows.length : 0;
  const ok = rate <= exp.spec.max;
  return result(exp, ok, rate, ok ? `${field} empty rate ${rate}` : `${field} empty rate ${rate} exceeds ${exp.spec.max}`, { empty, total: rows.length, max: exp.spec.max, field });
}

function evalUnique(exp, ctx) {
  const rows = rowsFor(exp, ctx);
  const field = exp.spec.field;
  const seen = new Map();
  const dupes = [];
  for (const row of rows) {
    const v = row?.[field];
    if (isEmpty(v)) continue;
    const k = String(v);
    seen.set(k, (seen.get(k) || 0) + 1);
  }
  for (const [k, n] of seen) if (n > 1) dupes.push(k);
  const ok = dupes.length === 0;
  return result(exp, ok, dupes.length, ok ? `${field} is unique` : `${field} repeated: ${dupes.slice(0, 5).join(', ')}`, { field, duplicates: dupes.slice(0, 20) });
}

function evalAllowed(exp, ctx) {
  const rows = rowsFor(exp, ctx);
  const field = exp.spec.field;
  const allow = new Set(exp.spec.values.map(v => String(v)));
  const bad = [];
  for (const row of rows) {
    const v = row?.[field];
    if (isEmpty(v)) continue;
    if (!allow.has(String(v))) bad.push(String(v));
  }
  const uniq = [...new Set(bad)];
  const ok = uniq.length === 0;
  return result(exp, ok, uniq.length, ok ? `${field} values allowed` : `${field} has ${uniq.slice(0, 5).join(', ')}`, { field });
}

function evalRange(exp, ctx) {
  const rows = rowsFor(exp, ctx);
  const field = exp.spec.field;
  const { min, max } = exp.spec;
  let bad = 0;
  for (const row of rows) {
    const v = row?.[field];
    if (isEmpty(v)) continue;
    const n = asNumber(v);
    if (n == null || (min != null && n < min) || (max != null && n > max)) bad++;
  }
  const ok = bad === 0;
  return result(exp, ok, bad, ok ? `${field} inside ${min ?? '-inf'}..${max ?? 'inf'}` : `${bad} ${field} values outside ${min ?? '-inf'}..${max ?? 'inf'}`, { field, min: min ?? null, max: max ?? null });
}

function evalReferential(exp, ctx) {
  const edges = (ctx.plan?.edges || []).filter(e => !exp.dataset || e.topic === exp.dataset || e.step === exp.dataset);
  const broken = edges.filter(e => e.implicitFrom || e.implicitTo);
  const ok = broken.length === 0;
  const sample = broken.slice(0, 5).map(e => `${e.type} ${e.from} -> ${e.to}`);
  return result(exp, ok, broken.length, ok ? 'edge endpoints exist' : `${broken.length} edges missing an endpoint`, { sample });
}

function epochOf(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  const norm = normalizeDateTime(v);
  if (norm) return Date.parse(norm);
  if (v == null || v === '') return null;
  const p = Date.parse(String(v));
  return Number.isNaN(p) ? null : p;
}

function evalFreshness(exp, ctx) {
  const spec = exp.spec;
  const rows = spec.field ? rowsFor({ ...exp, kind: 'freshness' }, ctx) : [];
  let newest = null, oldest = null;
  if (spec.field) {
    for (const row of rows) {
      const t = normalizeDateTime(row?.[spec.field]);
      if (!t) continue;
      if (!newest || t > newest) newest = t;
      if (!oldest || t < oldest) oldest = t;
    }
  } else {
    const obs = exp.dataset ? ctx.observed?.[exp.dataset] : null;
    const candidates = exp.dataset ? [obs] : Object.values(ctx.observed || {});
    for (const o of candidates) {
      if (!o) continue;
      const t = o.lastModified || (o.mtimeMs != null ? new Date(o.mtimeMs).toISOString() : null);
      if (!t) continue;
      const iso = new Date(epochOf(t)).toISOString();
      if (!newest || iso > newest) newest = iso;
      if (!oldest || iso < oldest) oldest = iso;
    }
  }
  const reasons = [];
  if (!newest) reasons.push('no timestamp');
  if (spec.notBefore && oldest && oldest < normalizeDateTime(spec.notBefore)) reasons.push(`older than ${spec.notBefore}`);
  if (spec.notAfter && newest && newest > normalizeDateTime(spec.notAfter)) reasons.push(`newer than ${spec.notAfter}`);
  if (spec.maxAgeMs != null && newest) {
    const age = ctx.now - Date.parse(newest);
    if (age > spec.maxAgeMs) reasons.push(`age ${age}ms exceeds ${spec.maxAgeMs}ms`);
  }
  const ok = reasons.length === 0;
  return result(exp, ok, newest, ok ? `fresh at ${newest}` : reasons.join('; '), { oldest, newest });
}

function evalOne(exp, ctx) {
  switch (exp.kind) {
    case 'count': return evalCount(exp, ctx);
    case 'change': return evalChange(exp, ctx);
    case 'nullRate': return evalNullRate(exp, ctx);
    case 'unique': return evalUnique(exp, ctx);
    case 'allowed': return evalAllowed(exp, ctx);
    case 'range': return evalRange(exp, ctx);
    case 'referential': return evalReferential(exp, ctx);
    case 'freshness': return evalFreshness(exp, ctx);
    default: {
      const unexpected = exp.kind;
      throw new Error(`Unknown quality gate ${unexpected}`);
    }
  }
}

function tally(ctx) {
  const datasets = {}, entities = {};
  for (const r of ctx.records || []) {
    const k = r.step || r.topic;
    if (k) datasets[k] = (datasets[k] || 0) + 1;
  }
  const seen = new Set();
  for (const n of ctx.plan?.nodes || []) {
    if (n.implicit || seen.has(n.id)) continue;
    seen.add(n.id);
    entities[n.label] = (entities[n.label] || 0) + 1;
  }
  return { datasets, entities };
}

/**
 * Evaluate every expectation. `ctx.records` are source rows `{ step, topic, data }`.
 * `ctx.plan` is `{ nodes, edges }` the sink would write. `ctx.previous` is the previous
 * succeeded run's `quality.counts`. `ctx.now` is epoch ms.
 */
export function evaluateExpectations(expectations, ctx) {
  const list = Array.isArray(expectations) ? expectations : [];
  const norms = list.map(normalize);
  const counts = tally(ctx);
  const results = norms.map(exp => evalOne(exp, ctx));
  counts.gates = Object.fromEntries(norms.map((exp, i) => [exp.id, countOf(exp, ctx)]));
  const blocked = results.some(r => !r.ok && r.severity === 'block');
  const warned = results.some(r => !r.ok && r.severity === 'warn');
  const status = blocked ? 'block' : warned ? 'warn' : 'pass';
  const failed = results.filter(r => !r.ok && r.severity === 'block').map(r => r.id);
  const summary = blocked ? `blocked by ${failed.join(', ')}` : warned ? 'passed with warnings' : 'passed';
  return { status, blocked, results, counts, summary };
}

/** The latest succeeded run's quality counts for this flow, ignoring `runId` when it is already stored. */
export function previousQualityCounts(graph, flowId, runId) {
  if (!graph || !flowId) return null;
  const runs = graph.listRuns({ flowId, status: 'succeeded' });
  for (let i = runs.length - 1; i >= 0; i--) {
    if (runs[i].runId === runId) continue;
    if (runs[i].quality?.counts) return runs[i].quality.counts;
  }
  return null;
}
