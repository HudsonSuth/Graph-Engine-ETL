import { latLngToCell, cellToLatLng, getResolution } from 'h3-js';
import { geoOf, GRID_RES } from '../explore/shared/geo-core.js';
import { evaluate } from './expr.js';
import { LLM_TRANSFORMS } from './llm/etl.js';
import { GEO_WRONG } from './provenance.js';
import { loadLayer, featureAt, pickProps } from './geo-join.js';
import { applyExpect } from './expect.js';
const b = ev => ({ op: ev.op, topic: ev.topic });
const castOne = (t, v) => {
  if (v === null || v === undefined || v === '') return v;
  switch (t) {
    case 'String': return String(v);
    case 'Integer': case 'Long': case 'Short': { const n = parseInt(v, 10); return Number.isNaN(n) ? null : n; }
    case 'Double': case 'Float': { const n = parseFloat(v); return Number.isNaN(n) ? null : n; }
    case 'Boolean': return v === true || v === 1 || /^(true|1|yes|y)$/i.test(String(v));
    case 'Date': { const d = new Date(v); return isNaN(d) ? null : d.toISOString().slice(0, 10); }
    case 'Timestamp': { const d = new Date(v); return isNaN(d) ? null : d.toISOString(); }
    default: throw new Error(`Unknown type ${t}`);
  }
};
// Numbers may arrive as strings from CSV/JSON APIs; anything else is "no value" rather than NaN.
const numeric = v => { if (v === null || v === undefined || v === '') return null; const n = typeof v === 'number' ? v : Number(v); return Number.isFinite(n) ? n : null; };
const h3Res = r => { const n = Math.round(Number(r)); return Number.isFinite(n) ? Math.max(0, Math.min(10, n)) : GRID_RES.h3.default; };
const isIdent = s => typeof s === 'string' && /^[A-Za-z_$][\w$]*$/.test(s);
export const ROLLUP_OPS = Object.freeze(['sum', 'min', 'max', 'avg', 'count', 'first', 'last']);

/** Field names a rollup always emits: the key field, `count`, and each `agg` output. */
export function rollupOutputNames(cfg = {}) {
  const keyField = cfg.keyField || (isIdent(cfg.key) ? cfg.key : 'key');
  return { keyField, names: new Set([keyField, 'count', ...Object.keys(cfg.agg || {})]) };
}

/** Problems with `carry` that validateFlow (and the step) reject. Empty when carry is fine or absent. */
export function rollupProblems(cfg = {}) {
  const errs = [];
  if (cfg.carry == null) return errs;
  if (!Array.isArray(cfg.carry)) return ['config.carry must be an array of field names'];
  const { names } = rollupOutputNames(cfg);
  for (const f of cfg.carry) {
    if (typeof f !== 'string' || !f) errs.push('config.carry entries must be field names');
    else if (names.has(f)) errs.push(`carry field "${f}" collides with rollup output "${f}"`);
  }
  return errs;
}

export const TRANSFORMS = {
  async map(cfg, ev) { const data = { ...ev.data }; for (const [k, ex] of Object.entries(cfg.set || {})) data[k] = await evaluate(ex, ev.data, b(ev)); return { ...ev, data }; },
  async rename(cfg, ev) {
    const ren = o => o && Object.fromEntries(Object.entries(o).map(([k, v]) => [cfg.fields?.[k] || k, v]));
    return { ...ev, topic: cfg.topic || ev.topic, data: ren(ev.data), before: ren(ev.before) };
  },
  async filter(cfg, ev) { return (await evaluate(cfg.expr, ev.data, b(ev))) ? ev : null; },
  // expect: named data-quality checks. Every check runs; the strongest failure action wins (stop > drop > warn).
  // Failure stats contain check names and actions, never record values. See docs/data-quality.md.
  async expect(cfg, ev, rt) { return applyExpect(cfg, ev, rt); },
  async cast(cfg, ev) { const data = { ...ev.data }; for (const [k, t] of Object.entries(cfg.types || {})) if (k in data) data[k] = castOne(t, data[k]); return { ...ev, data }; },
  async normalize(cfg, ev) {
    const n = o => { if (!o) return o; const d = { ...o }; for (const f of cfg.fields || []) if (d[f] != null) d[f] = String(d[f]).trim().toLowerCase(); return d; };
    return { ...ev, data: n(ev.data), before: n(ev.before) };
  },
  // spatial_bin: lat/lon -> grid cell id (H3, the same h3-js call the map's grid_counts uses). ETL cells equal map
  // cells when both use the same resolution. Fields: lat/lon are expressions (default: auto-detect lat|latitude,
  // lon|lng|longitude, or a GeoJSON point); resolution 0-10 (omitted uses GRID_RES.h3.default, the map slider default);
  // out is the cell field (default "h3"); centroid (default on) also writes <out>_lat / <out>_lon for placing the cell
  // on a map. A record with no usable position is dropped (fail closed), so the step's `dropped` count says how many
  // were lost.
  async spatial_bin(cfg, ev) {
    const data = ev.data || {};
    let lat = null, lon = null;
    if (cfg.lat != null && cfg.lon != null) {
      lat = numeric(await evaluate(cfg.lat, data, b(ev)));
      lon = numeric(await evaluate(cfg.lon, data, b(ev)));
    } else {
      const g = geoOf({ properties: data, geometry: data.geometry });
      if (g) { lat = g.lat; lon = g.lon; }
    }
    if (lat === null || lon === null || lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;
    const res = h3Res(cfg.resolution), out = cfg.out || 'h3';
    const cell = GEO_WRONG() ? `${Math.round(lat)}:${Math.round(lon)}` : latLngToCell(lat, lon, res);
    const next = { ...ev, data: { ...data, [out]: cell, [`${out}_res`]: GEO_WRONG() ? res : getResolution(cell) } };
    if (cfg.centroid !== false && !GEO_WRONG()) { const [clat, clon] = cellToLatLng(cell); next.data[`${out}_lat`] = clat; next.data[`${out}_lon`] = clon; }
    return next;
  },
  // spatial_join: point -> properties of the first polygon in a GeoJSON layer that contains it. Ray casting in lon/lat
  // with dateline unwrapping, holes subtracted, Polygon/MultiPolygon/GeometryCollection accepted. The layer is loaded
  // once per run: inline `layer`, a `path` (inside the flow directory unless allowOutside) or a `url` (http, https or
  // data; private and link-local hosts refused unless allowPrivate; size cap and timeout), cached in the run state. `props`
  // maps an output field to a dotted path into the matched feature's properties. A record with no usable position, or
  // no containing polygon, passes through unchanged (or is dropped with dropUnmatched) and is counted in the step's
  // `unmatched` stat. Overlapping features resolve by layer order (first match wins).
  async spatial_join(cfg, ev, rt) {
    const data = ev.data || {};
    const layer = await loadLayer(cfg, rt);
    let lat = null, lon = null;
    if (cfg.lat != null && cfg.lon != null) {
      lat = numeric(await evaluate(cfg.lat, data, b(ev)));
      lon = numeric(await evaluate(cfg.lon, data, b(ev)));
    } else {
      const g = geoOf({ properties: data, geometry: data.geometry });
      if (g) { lat = g.lat; lon = g.lon; }
    }
    const inRange = lat !== null && lon !== null && lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180;
    const f = inRange ? featureAt(layer, lat, lon) : null;
    if (!f) {
      if (rt?.stats) rt.stats.unmatched = (rt.stats.unmatched || 0) + 1;
      return cfg.dropUnmatched ? null : ev;
    }
    return { ...ev, data: { ...data, ...pickProps(f, cfg.props) } };
  },
  // rollup: running aggregate per key (usually the cell id from spatial_bin). Every record updates its key's totals and
  // emits one upsert event with the current totals, so the graph ends with one node per key carrying everything seen so
  // far, and a late record just updates it. State lives in the run (rt.state), not in this module. `key` is an
  // expression; `agg` maps an output field to { op: sum|min|max|avg|count|first|last, of: <expression> } (of defaults to
  // the output field); `carry` copies plain fields (e.g. h3_lat, h3_lon) onto every aggregate; `maxKeys` (default
  // 100000) bounds memory and drops new keys beyond it. `carry` keeps the last non-null value of each named field
  // in the per-key state, so a later record that omits the field (a centroid, for example) does not emit an upsert
  // without it. The output topic is cfg.topic or the input topic.
  async rollup(cfg, ev, rt) {
    const carryErr = rollupProblems(cfg);
    if (carryErr.length) throw new Error(`rollup ${carryErr[0]}`);
    const state = rt?.state;
    if (!(state instanceof Map)) throw new Error('rollup needs a pipeline run (no per-run state)');
    const kv = await evaluate(cfg.key, ev.data, b(ev));
    if (kv === undefined || kv === null || kv === '') return null;
    const id = String(kv);
    let by = state.get(rt.stepId); if (!by) state.set(rt.stepId, by = new Map());
    let acc = by.get(id);
    if (!acc) {
      if (by.size >= (cfg.maxKeys ?? 100000)) return null;
      acc = { key: id, records: 0, f: {}, carry: {} }; by.set(id, acc);
    }
    if (GEO_WRONG()) { acc = { key: id, records: 0, f: {}, carry: {} }; by.set(id, acc); } // wrong: last record only, carry included
    acc.records++;
    for (const [out, spec] of Object.entries(cfg.agg || {})) {
      const op = spec?.op;
      if (!ROLLUP_OPS.includes(op)) throw new Error(`rollup ${out}: unknown op "${op}" (use ${ROLLUP_OPS.join(', ')})`);
      const s = (acc.f[out] ??= { sum: 0, n: 0, seen: false });
      const v = await evaluate(spec.of ?? out, ev.data, b(ev));
      if (op === 'first') { if (!s.seen) { s.first = v; s.seen = true; } continue; }
      if (op === 'last') { s.last = v; continue; }
      if (op === 'count') continue; // the record count below
      const n = numeric(v); if (n === null) continue;
      s.sum += n; s.n++;
      s.min = s.min === undefined ? n : Math.min(s.min, n);
      s.max = s.max === undefined ? n : Math.max(s.max, n);
    }
    const keyField = cfg.keyField || (isIdent(cfg.key) ? cfg.key : 'key');
    const data = { [keyField]: acc.key, count: acc.records };
    for (const [out, spec] of Object.entries(cfg.agg || {})) {
      const s = acc.f[out];
      let v;
      if (spec.op === 'sum') v = s.sum;
      else if (spec.op === 'avg') v = s.n ? s.sum / s.n : undefined;
      else if (spec.op === 'min') v = s.min;
      else if (spec.op === 'max') v = s.max;
      else if (spec.op === 'count') v = acc.records;
      else v = s[spec.op];
      if (v !== undefined) data[out] = v;
    }
    acc.carry ??= {};
    for (const f of cfg.carry || []) {
      const v = ev.data?.[f];
      if (v !== undefined && v !== null) acc.carry[f] = v; // a missing or null field keeps the last non-null value
    }
    Object.assign(data, acc.carry);
    if (ev.data?._llm) data._llm = ev.data._llm; // keep the LLM provenance of the last contributing record
    return { op: 'u', topic: cfg.topic || ev.topic, data, ingest: ev.ingest };
  },
  // LLM transforms (phase L2, src/llm/etl.js). They take a third argument, the run context from the Pipeline.
  ...LLM_TRANSFORMS,
};
// Steps can be scoped to topics so one flow can hold several streams.
// rt (run context: flow, stepId, stats, runId, signal, llm, state) is used by the LLM transforms and rollup.
// A transform returns one event, null (dropped) or a list of events (fan-out, used by llm_extract `split`).
export async function applyTransform(step, ev, rt) {
  const t = step.config?.topics; if (t && !t.includes(ev.topic)) return ev;
  return TRANSFORMS[step.type](step.config || {}, ev, rt);
}
