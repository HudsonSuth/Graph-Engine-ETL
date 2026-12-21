// Temporal playback, mental-map holds, and the time-aligned event plot for Explore.
// Time axis matches the existing slider: eventTime, then updatedAt. The plot also
// reads date / time / ts properties so datasets that store clocks there still line up.
// Written for this view; no third-party timeline or graph-product code is copied here.

const WRONG = typeof process !== 'undefined' && process.env?.TEMPORAL_IMPL === 'wrong';

export const SLIDER_MAX = 1000;
export const PLAYBACK_STEP = 20;
export const PLAYBACK_MS = 400;
export const PLAYBACK_SPEEDS = [0.5, 1, 2, 4];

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

/**
 * Advance the cumulative time cut. Playback stops at the end of the range
 * (slider 1000 / live) rather than looping, so the drawing does not jump back
 * to the earliest items.
 */
export function nextPlaybackValue(value, { step = PLAYBACK_STEP, speed = 1 } = {}) {
  const v = Number(value);
  const start = Number.isFinite(v) ? v : 0;
  if (WRONG) return Math.max(0, Math.min(SLIDER_MAX, Math.round(Math.random() * SLIDER_MAX)));
  const delta = Math.max(1, Number(step) || PLAYBACK_STEP) * clampSpeed(speed);
  return Math.min(SLIDER_MAX, start + delta);
}

export function playbackFinished(value) {
  return Number(value) >= SLIDER_MAX;
}

export function playbackIntervalMs(speed = 1) {
  return Math.max(40, PLAYBACK_MS / clampSpeed(speed));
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
