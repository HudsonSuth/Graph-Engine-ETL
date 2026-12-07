// Bitemporal facts on the embedded graph.
// Valid time is when the source says the fact held. Transaction time is when this process wrote a version.
// They are not the same clock. A missing bound stays open. It is never filled with ingest time.
//
// STREAMGRAPH_TEMPORAL=wrong: DELIBERATELY WRONG (valid time is copied from ingest time, and a changed
// upsert drops the previous version). test/wrong-temporal.test.js requires the temporal suite to fail.
import { checkSyntax, evaluate } from './expr.js';
import { policyFor, screenAsOf } from './markings.js';

export const TEMPORAL_WRONG = () => process.env.STREAMGRAPH_TEMPORAL === 'wrong';

// These move on a re-load of the same fact. They are not a new version and they do not append a change-log row.
export const TX_NOISE = new Set(['ingested_at', 'last_ingested_at', 'source_run', 'source_runs']);

const DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

/** UTC ISO dateTime, or null when the value is empty or not a calendar time. Free text is not parsed. */
export function normalizeDateTime(value) {
  if (value == null || value === '') return null;
  if (value instanceof Date) {
    const t = value.getTime();
    return Number.isFinite(t) ? value.toISOString() : null;
  }
  const s = String(value).trim();
  if (!s) return null;
  if (DATE_ONLY.test(s)) return `${s}T00:00:00.000Z`;
  if (!DATE_TIME.test(s)) return null;
  const t = new Date(s);
  return Number.isNaN(t.getTime()) ? null : t.toISOString();
}

/** One observation. Both bounds are that instant, so an as-of query on the instant still matches. */
export function pointInterval(value) {
  const t = normalizeDateTime(value);
  if (!t) return {};
  return { valid_from: t, valid_to: t };
}

/** An interval. A missing or unparseable side is left unset (open). Nothing is invented. */
export function openInterval(from, to) {
  const out = {};
  const a = normalizeDateTime(from);
  const b = normalizeDateTime(to);
  if (a) out.valid_from = a;
  if (b) out.valid_to = b;
  return out;
}

/** AIS ping `ts` (else `time`) as a point. A row with neither contributes no valid time. */
export function pingInterval(row) {
  if (!row) return {};
  return pointInterval(row.ts || row.time);
}

export function contentKey(props) {
  const src = props || {};
  const keys = Object.keys(src).filter(k => !TX_NOISE.has(k)).sort();
  const out = {};
  for (const k of keys) out[k] = src[k];
  return JSON.stringify(out);
}

export function validTimeProblem(vt, where) {
  if (vt == null) return null;
  if (typeof vt !== 'object' || Array.isArray(vt)) return `${where}: validTime must be an object with at, or from and to`;
  for (const k of Object.keys(vt)) {
    if (k !== 'at' && k !== 'from' && k !== 'to') return `${where}: validTime.${k} is not at, from, or to`;
  }
  if (vt.at != null && (vt.from != null || vt.to != null)) return `${where}: validTime uses at or from/to, not both`;
  if (vt.at == null && vt.from == null && vt.to == null) return `${where}: validTime needs at, from, or to`;
  for (const k of ['at', 'from', 'to']) {
    if (vt[k] == null) continue;
    if (typeof vt[k] !== 'string' || !vt[k]) return `${where}: validTime.${k} must be an expression`;
    const err = checkSyntax(vt[k]);
    if (err) return `${where}: validTime.${k}: ${err}`;
  }
  return null;
}

/**
 * Props for one mapping's validTime. `at` is a point. `from` / `to` are the two ends.
 * A declared field that is missing stays open. Ingest time is not a substitute.
 */
export async function validTimeProps(spec, data, ingest) {
  const vt = spec?.validTime;
  if (!vt || typeof vt !== 'object') return {};
  if (TEMPORAL_WRONG()) {
    const at = normalizeDateTime(ingest?.at);
    if (!at) return {};
    if (vt.at != null) return { valid_from: at, valid_to: at };
    const out = {};
    if (vt.from != null) out.valid_from = at;
    if (vt.to != null) out.valid_to = at;
    return out;
  }
  if (vt.at != null) return pointInterval(await evaluate(String(vt.at), data));
  return openInterval(
    vt.from != null ? await evaluate(String(vt.from), data) : null,
    vt.to != null ? await evaluate(String(vt.to), data) : null,
  );
}

function boundsOf(version) {
  return {
    from: version?.valid_from ?? version?.props?.valid_from ?? null,
    to: version?.valid_to ?? version?.props?.valid_to ?? null,
  };
}

/** Closed interval. An absent bound is open. A point (from == to) matches that instant. */
export function coversValid(version, validAt) {
  if (!validAt) return true;
  const { from, to } = boundsOf(version);
  if (from && from > validAt) return false;
  if (to && to < validAt) return false;
  return true;
}

function viewCurrent(graph, id) {
  const node = graph.getNode(id);
  if (node) {
    return {
      kind: 'node', id: node.id, label: node.label, key: node.key, type: null, from: null, to: null,
      props: node.props, valid_from: node.props?.valid_from ?? null, valid_to: node.props?.valid_to ?? null, current: true,
    };
  }
  const edge = graph.getEdge(id);
  if (!edge) return null;
  return {
    kind: 'edge', id: edge.id, label: null, key: null, type: edge.type, from: edge.from, to: edge.to,
    props: edge.props, valid_from: edge.props?.valid_from ?? null, valid_to: edge.props?.valid_to ?? null, current: true,
  };
}

function withClock(view, clock) {
  if (!view) return null;
  return {
    ...view,
    tx_from: clock?.tx_from ?? null,
    tx_to: null,
    run_id: clock?.run_id ?? (typeof view.props?.source_run === 'string' ? view.props.source_run : null),
  };
}

/** The version known at `txAt`. No txAt means the current row. History is [tx_from, tx_to). */
export function selectVersion(graph, id, txAt) {
  const current = withClock(viewCurrent(graph, id), graph.currentClock(id));
  if (!txAt) return current;
  const past = graph.versions(id).find(v => v.tx_from <= txAt && txAt < v.tx_to);
  if (past) return past;
  if (current && (current.tx_from == null || current.tx_from <= txAt)) return current;
  return null;
}

function neighborhood(graph, focus, txAt, validAt) {
  if (focus.kind === 'edge') {
    const nodes = [];
    for (const end of [focus.from, focus.to]) {
      const v = selectVersion(graph, end, txAt);
      if (v && coversValid(v, validAt)) nodes.push(v);
    }
    return { nodes, edges: [focus] };
  }
  const nodes = [focus];
  const edges = [];
  for (const eid of graph.edgeIdsTouching(focus.id)) {
    const ev = selectVersion(graph, eid, txAt);
    if (!ev || !coversValid(ev, validAt)) continue;
    edges.push(ev);
    const other = ev.from === focus.id ? ev.to : ev.from;
    if (!other || nodes.some(n => n.id === other)) continue;
    const nv = selectVersion(graph, other, txAt);
    if (nv && coversValid(nv, validAt)) nodes.push(nv);
  }
  return { nodes, edges };
}

/**
 * One node or edge, plus its neighborhood, as of a valid time and/or a transaction time.
 * `valid` filters the fact. `tx` selects the version this store knew then. Either may be omitted.
 */
export function asOf(graph, { id, valid = null, tx = null, policy = null } = {}) {
  const empty = { valid: null, tx: null, focus: null, nodes: [], edges: [] };
  if (!id) return { ...empty, error: 'id is required' };
  let validAt = null;
  let txAt = null;
  if (valid != null && valid !== '') {
    validAt = normalizeDateTime(valid);
    if (!validAt) return { ...empty, error: 'valid is not a dateTime' };
  }
  if (tx != null && tx !== '') {
    txAt = normalizeDateTime(tx);
    if (!txAt) return { ...empty, valid: validAt, error: 'tx is not a dateTime' };
  }
  const focus = selectVersion(graph, id, txAt);
  if (!focus || !coversValid(focus, validAt)) return { valid: validAt, tx: txAt, focus: null, nodes: [], edges: [] };
  const around = neighborhood(graph, focus, txAt, validAt);
  return screenAsOf({ valid: validAt, tx: txAt, focus, nodes: around.nodes, edges: around.edges }, policyFor(graph, policy));
}
