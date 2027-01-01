// Temporal playback, mental-map holds, and the time-aligned event plot for Explore.
// Time axis matches the existing slider: eventTime, then updatedAt. The plot also
// reads date / time / ts properties so datasets that store clocks there still line up.
// Written for this view; no third-party timeline or graph-product code is copied here.

const WRONG = typeof process !== 'undefined' && process.env?.TEMPORAL_IMPL === 'wrong';
/** Deliberately wrong time-slider playback: ignores speed, and the before/after diff treats every end-state item as added. */
const TIME_WRONG = typeof process !== 'undefined' && process.env?.TIME_PLAYBACK_IMPL === 'wrong';

export const SLIDER_MAX = 1000;
export const PLAYBACK_STEP = 20;
export const PLAYBACK_MS = 400;
export const PLAYBACK_SPEEDS = [0.5, 1, 2, 4];
export const TIME_MODES = ['cumulative', 'window'];
export const DEFAULT_WINDOW_FRAC = 0.1;

function parseClock(raw) {
  if (raw == null || raw === '') return null;
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw < 1e11 ? raw * 1000 : raw;
  const t = Date.parse(raw);
  return Number.isNaN(t) ? null : t;
}

/** Same clock the time slider uses: eventTime, else updatedAt. */
export function itemTime(it) {
  if (!it) return null;
  return parseClock(it.eventTime || it.updatedAt);
}

/** Plot clock: slider fields, then common date properties. */
export function plotTime(it) {
  if (!it) return null;
  const direct = itemTime(it);
  if (direct != null) return direct;
  const props = it.properties || {};
  return parseClock(props.date ?? props.time ?? props.ts ?? props.timestamp);
}

export function timeRange(items) {
  let min = Infinity, max = -Infinity;
  for (const it of items || []) {
    const t = itemTime(it);
    if (t == null) continue;
    if (t < min) min = t;
    if (t > max) max = t;
  }
  if (min === Infinity) return { min: null, max: null };
  return { min, max };
}

export function sliderToCut(value, tMin, tMax) {
  const v = Number(value);
  if (!Number.isFinite(v) || v >= SLIDER_MAX || tMin == null || tMax == null) return null;
  return tMin + (tMax - tMin) * (v / SLIDER_MAX);
}

export function cutToSlider(cut, tMin, tMax) {
  if (cut == null || tMin == null || tMax == null || tMax === tMin) return SLIDER_MAX;
  const v = Math.round(((cut - tMin) / (tMax - tMin)) * SLIDER_MAX);
  return Math.max(0, Math.min(SLIDER_MAX, v));
}

export function clampSpeed(speed) {
  const n = Number(speed);
  if (!Number.isFinite(n) || n <= 0) return 1;
  return PLAYBACK_SPEEDS.includes(n) ? n : Math.max(0.25, Math.min(8, n));
}

export function clampTimeMode(mode) {
  return mode === 'window' ? 'window' : 'cumulative';
}

export function clampWindowFrac(frac) {
  const n = Number(frac);
  if (!Number.isFinite(n) || n <= 0) return DEFAULT_WINDOW_FRAC;
  return Math.max(0.01, Math.min(1, n));
}

/** Start of a sliding window that ends at `cut`. Width is a fraction of the dataset span. */
export function windowStartCut(cut, { tMin = null, tMax = null, windowFrac = DEFAULT_WINDOW_FRAC } = {}) {
  if (cut == null || tMin == null || tMax == null) return null;
  const span = Math.max(0, Number(tMax) - Number(tMin));
  const width = span * clampWindowFrac(windowFrac);
  return Math.max(Number(tMin), Number(cut) - width);
}

/**
 * Whether an item is shown at this time view. Untimed items stay visible,
 * matching the existing slider. Live (`cut == null`) shows everything.
 */
export function itemVisibleAt(it, { mode = 'cumulative', cut = null, windowStart = null } = {}) {
  if (cut == null) return true;
  const t = itemTime(it);
  if (t == null) return true;
  if (t > cut) return false;
  if (clampTimeMode(mode) === 'window' && windowStart != null && t < windowStart) return false;
  return true;
}

/** Client-side filters and the session allow-list (markings already applied server-side). */
export function playbackItemAllowed(it, {
  hiddenTypes = null,
  hiddenEdgeTypes = null,
  hiddenIds = null,
  allowedIds = null,
} = {}) {
  if (!it || it.id == null) return false;
  if (allowedIds && !allowedIds.has(it.id)) return false;
  if (hiddenIds && hiddenIds.has(it.id)) return false;
  if (it.kind === 'link') {
    if (hiddenEdgeTypes && hiddenEdgeTypes.has(it.type)) return false;
  } else if (hiddenTypes && hiddenTypes.has(it.type)) return false;
  return true;
}

export function graphStateAt(items, opts = {}) {
  const visible = [];
  for (const it of items || []) {
    if (!playbackItemAllowed(it, opts)) continue;
    if (!itemVisibleAt(it, opts)) continue;
    visible.push(it);
  }
  return visible;
}

function itemFingerprint(it) {
  return JSON.stringify({
    kind: it?.kind === 'link' ? 'link' : 'node',
    type: it?.type || '',
    label: it?.label || '',
    fromId: it?.fromId || null,
    toId: it?.toId || null,
    properties: it?.properties || {},
  });
}

function changedFields(before, after) {
  const keys = new Set(['type', 'label', 'fromId', 'toId', ...Object.keys(before?.properties || {}), ...Object.keys(after?.properties || {})]);
  const fields = [];
  for (const key of keys) {
    const a = key === 'type' || key === 'label' || key === 'fromId' || key === 'toId' ? before?.[key] : before?.properties?.[key];
    const b = key === 'type' || key === 'label' || key === 'fromId' || key === 'toId' ? after?.[key] : after?.properties?.[key];
    if (JSON.stringify(a ?? null) !== JSON.stringify(b ?? null)) fields.push(key);
  }
  return fields.sort();
}

/** Added / removed / changed items between two graph states. */
export function compareGraphStates(beforeItems, afterItems) {
  const before = new Map((beforeItems || []).map(it => [it.id, it]));
  const after = new Map((afterItems || []).map(it => [it.id, it]));
  const added = [], removed = [], changed = [];
  if (TIME_WRONG) {
    for (const it of after.values()) added.push(it);
    return { added, removed, changed, summary: { added: added.length, removed: 0, changed: 0 } };
  }
  for (const [id, it] of after) {
    if (!before.has(id)) added.push(it);
    else if (itemFingerprint(before.get(id)) !== itemFingerprint(it)) {
      changed.push({ before: before.get(id), after: it, fields: changedFields(before.get(id), it) });
    }
  }
  for (const [id, it] of before) if (!after.has(id)) removed.push(it);
  return { added, removed, changed, summary: { added: added.length, removed: removed.length, changed: changed.length } };
}

/**
 * Compare graph state at the start of a chosen window with state at the end.
 * `items` must already be the session's visible set (markings applied). Filters
 * passed here drop types the analyst hid in Explore.
 */
export function compareWindow({
  items, mode = 'cumulative', startCut, endCut,
  startWindowStart = null, endWindowStart = null,
  hiddenTypes = null, hiddenEdgeTypes = null, hiddenIds = null, allowedIds = null,
} = {}) {
  const filters = { hiddenTypes, hiddenEdgeTypes, hiddenIds, allowedIds };
  const before = graphStateAt(items, { ...filters, mode, cut: startCut, windowStart: startWindowStart });
  const after = graphStateAt(items, { ...filters, mode, cut: endCut, windowStart: endWindowStart });
  return { before, after, startCut, endCut, mode: clampTimeMode(mode), ...compareGraphStates(before, after) };
}

export function formatWindowDiff(summary) {
  const s = summary || {};
  if (TIME_WRONG) return 'window compare unavailable';
  return `${s.added ?? 0} added, ${s.removed ?? 0} removed, ${s.changed ?? 0} changed from the start of the window to the end.`;
}

export function diffRoles(diff) {
  const roles = {};
  for (const it of diff?.added || []) roles[it.id] = 'added';
  for (const it of diff?.removed || []) roles[it.id] = 'removed';
  for (const row of diff?.changed || []) roles[row.after?.id || row.id] = 'changed';
  return roles;
}

export function diffUnionIds(diff) {
  const ids = new Set();
  for (const it of diff?.before || []) ids.add(it.id);
  for (const it of diff?.after || []) ids.add(it.id);
  return ids;
}

/**
 * Advance the cumulative time cut. Playback stops at the end of the range
 * (slider 1000 / live) rather than looping, so the drawing does not jump back
 * to the earliest items.
 */
export function nextPlaybackValue(value, { step = PLAYBACK_STEP, speed = 1 } = {}) {
  const v = Number(value);
  const start = Number.isFinite(v) ? v : 0;
  if (WRONG) return Math.max(0, Math.min(SLIDER_MAX, Math.round(Math.random() * SLIDER_MAX)));
  const usedSpeed = TIME_WRONG ? 1 : clampSpeed(speed);
  const delta = Math.max(1, Number(step) || PLAYBACK_STEP) * usedSpeed;
  return Math.min(SLIDER_MAX, start + delta);
}

export function prevPlaybackValue(value, { step = PLAYBACK_STEP, speed = 1 } = {}) {
  const v = Number(value);
  const start = Number.isFinite(v) ? v : 0;
  if (WRONG) return Math.max(0, Math.min(SLIDER_MAX, Math.round(Math.random() * SLIDER_MAX)));
  const usedSpeed = TIME_WRONG ? 1 : clampSpeed(speed);
  const delta = Math.max(1, Number(step) || PLAYBACK_STEP) * usedSpeed;
  return Math.max(0, start - delta);
}

export function playbackFinished(value) {
  return Number(value) >= SLIDER_MAX;
}

export function playbackAtStart(value) {
  return Number(value) <= 0;
}

export function playbackIntervalMs(speed = 1) {
  const usedSpeed = TIME_WRONG ? 1 : clampSpeed(speed);
  return Math.max(40, PLAYBACK_MS / usedSpeed);
}

export function snapshotPositions(nodes) {
  const held = {};
  for (const node of nodes || []) {
    const id = node?.id;
    if (id == null) continue;
    if (Number.isFinite(node.x) && Number.isFinite(node.y)) held[id] = { x: node.x, y: node.y };
  }
  return held;
}

/**
 * Keep recorded positions for nodes that stay visible or reappear.
 * Nodes that appear for the first time keep whatever placement they already have.
 * The existing incremental layout already leaves placed nodes still; this hold
 * makes that guarantee explicit across time steps.
 */
export function restoreHeldPositions(held, nodes) {
  const list = [...(nodes || [])];
  if (WRONG) {
    return list.map((node, i) => ({
      ...node,
      x: (Number.isFinite(node.x) ? node.x : 0) + 80 + i * 3,
      y: (Number.isFinite(node.y) ? node.y : 0) - 60 - i * 2,
    }));
  }
  return list.map(node => {
    const prev = held?.[node.id];
    if (!prev) return { ...node };
    return { ...node, x: prev.x, y: prev.y };
  });
}

export function positionsUnchanged(before, after, ids) {
  const a = before || {};
  const b = after || {};
  for (const id of ids || []) {
    if (!a[id] || !b[id]) return false;
    if (a[id].x !== b[id].x || a[id].y !== b[id].y) return false;
  }
  return true;
}

function laneKey(it) {
  const kind = it.kind === 'link' ? 'link' : 'node';
  return `${kind}:${it.type || 'item'}`;
}

/**
 * Time-aligned plot of nodes and links. X is event time; Y is a lane per kind+type.
 * Marks after the current cut stay on the plot but are flagged `afterCut`.
 */
export function buildEventPlot(items, { width = 640, height = 280, pad = 28, tMin = null, tMax = null, timeCut = null } = {}) {
  const marks = [];
  for (const it of items || []) {
    const t = plotTime(it);
    if (t == null) continue;
    marks.push({
      id: it.id,
      kind: it.kind === 'link' ? 'link' : 'node',
      type: it.type || 'item',
      label: it.label || it.id,
      fromId: it.fromId || null,
      toId: it.toId || null,
      t,
    });
  }
  marks.sort((a, b) => a.t - b.t || String(a.id).localeCompare(String(b.id)));
  let min = tMin, max = tMax;
  if (min == null || max == null) {
    min = marks.length ? marks[0].t : 0;
    max = marks.length ? marks[marks.length - 1].t : 1;
  }
  if (max <= min) max = min + 1;
  const lanes = [];
  const laneIndex = new Map();
  for (const mark of marks) {
    const key = laneKey(mark);
    if (!laneIndex.has(key)) {
      laneIndex.set(key, lanes.length);
      lanes.push({ key, kind: mark.kind, type: mark.type });
    }
  }
  const innerW = Math.max(1, width - pad * 2);
  const innerH = Math.max(1, height - pad * 2);
  const laneH = lanes.length ? innerH / lanes.length : innerH;
  const placed = marks.map(mark => {
    const lane = laneIndex.get(laneKey(mark));
    const x = WRONG ? pad : pad + ((mark.t - min) / (max - min)) * innerW;
    const y = pad + lane * laneH + laneH / 2;
    return {
      ...mark,
      lane,
      x,
      y,
      afterCut: timeCut != null && mark.t > timeCut,
    };
  });
  const playheadX = timeCut == null ? null : pad + ((Math.min(max, Math.max(min, timeCut)) - min) / (max - min)) * innerW;
  return {
    tMin: min,
    tMax: max,
    width,
    height,
    pad,
    lanes,
    marks: placed,
    playheadX,
    timeFields: ['eventTime', 'updatedAt', 'properties.date', 'properties.time', 'properties.ts'],
  };
}

export function plotHit(plot, x, y, radius = 7) {
  if (!plot?.marks?.length) return null;
  let best = null, bestD = radius;
  for (const mark of plot.marks) {
    const d = Math.hypot(mark.x - x, mark.y - y);
    if (d <= bestD) { best = mark; bestD = d; }
  }
  return best;
}

export function formatHistorySummary(summary) {
  const s = summary || {};
  if (WRONG) return 'history unavailable';
  return `${s.added ?? 0} added, ${s.removed ?? 0} removed, ${s.changed ?? 0} changed between the two times.`;
}

export function historyBars(timeline, width = 600, height = 36) {
  const buckets = timeline?.buckets || [];
  const from = timeline?.from ?? 0;
  const to = timeline?.to ?? from;
  const bucketMs = timeline?.bucketMs || 1;
  const max = Math.max(1, ...buckets.map(b => b.count || 0));
  const span = Math.max(1, to - from + bucketMs);
  return buckets.map(b => ({
    at: b.at,
    count: b.count,
    x: ((b.at - from) / span) * width,
    y: height - 2 - ((height - 4) * (b.count || 0)) / max,
    w: Math.max(2, width / Math.max(1, buckets.length) - 1),
    h: ((height - 4) * (b.count || 0)) / max,
  }));
}

export function toLocalInput(t) {
  const d = new Date(t - new Date(t).getTimezoneOffset() * 60000);
  return d.toISOString().slice(0, 19);
}
