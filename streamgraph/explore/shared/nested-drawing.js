// Nested drawing persistence for saved views and exports (analytical-plan item 24).
// Captures containers, swim lanes, pools, and layoutLabels so a nested drawing
// round-trips. Older views without these fields keep today's defaults.
// Written in this repo. No third-party grouping or export code is copied.

import { emptySwimLaneState } from './swim-lanes.js';

const WRONG = typeof process !== 'undefined' && process.env?.NESTED_EXPORT_IMPL === 'wrong';

const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
const fin = v => typeof v === 'number' && Number.isFinite(v);
const strs = (v, max = 5000) => (Array.isArray(v) ? [...new Set(v.filter(x => typeof x === 'string' && x.length && x.length <= 500))].slice(0, max) : []);
const clip = (v, n = 200) => (typeof v === 'string' ? v.slice(0, n) : '');

export function isWrongNestedExportImpl(wrong = WRONG) {
  return !!wrong;
}

export function emptyNestedDrawing() {
  return {
    containers: {
      on: true,
      mode: 'auto',
      field: null,
      collapsed: [],
      layouts: {},
      membership: {},
    },
    swimLanes: {
      on: false,
      orientation: 'horizontal',
      groupBy: 'type',
      order: [],
      sizes: {},
      collapsed: [],
      membership: {},
    },
    pools: {
      on: false,
      poolBy: 'auto',
      pools: [],
      poolOrder: [],
      lanePool: {},
      collapsed: [],
    },
    layoutLabels: null,
  };
}

function boundsOf(raw) {
  if (!isObj(raw)) return null;
  if (![raw.x, raw.y, raw.w, raw.h].every(fin)) return null;
  return { x: raw.x, y: raw.y, w: raw.w, h: raw.h };
}

function membershipOf(raw, max = 50000) {
  if (!isObj(raw)) return {};
  const out = {};
  let n = 0;
  for (const [id, parent] of Object.entries(raw)) {
    if (n >= max) break;
    if (typeof id !== 'string' || !id || id.length > 500) continue;
    if (typeof parent !== 'string' || !parent || parent.length > 500) continue;
    out[id] = parent;
    n += 1;
  }
  return out;
}

function sizesOf(raw) {
  if (!isObj(raw)) return {};
  const out = {};
  for (const [id, size] of Object.entries(raw)) {
    if (typeof id !== 'string' || !id || id.length > 200) continue;
    if (!fin(size) || size <= 0) continue;
    out[id] = size;
  }
  return out;
}

function layoutsOf(raw) {
  if (!isObj(raw)) return {};
  const allowed = new Set(['hierarchy', 'grid', 'force', 'circular']);
  const out = {};
  for (const [id, kind] of Object.entries(raw)) {
    if (typeof id !== 'string' || !id) continue;
    if (allowed.has(kind)) out[id] = kind;
  }
  return out;
}

function poolDefs(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const pool of raw.slice(0, 200)) {
    if (!isObj(pool) || typeof pool.id !== 'string' || !pool.id) continue;
    out.push({
      id: pool.id.slice(0, 200),
      label: clip(pool.label || pool.id, 200) || pool.id.slice(0, 200),
      lanes: strs(pool.lanes || pool.laneIds, 500),
      order: Number.isFinite(pool.order) ? pool.order : out.length,
    });
  }
  return out;
}

function layoutLabelsOf(raw) {
  if (!isObj(raw)) return null;
  const out = {};
  for (const [kind, spec] of Object.entries(raw)) {
    if (typeof kind !== 'string' || !kind || !isObj(spec)) continue;
    const clean = {};
    if (typeof spec.template === 'string') clean.template = spec.template.slice(0, 200);
    if (fin(spec.truncate)) clean.truncate = spec.truncate;
    if (typeof spec.wrap === 'boolean') clean.wrap = spec.wrap;
    if (typeof spec.headerPlacement === 'string') clean.headerPlacement = spec.headerPlacement;
    if (fin(spec.headerSize)) clean.headerSize = spec.headerSize;
    if (fin(spec.pad)) clean.pad = spec.pad;
    if (isObj(spec.colors)) clean.colors = spec.colors;
    if (Object.keys(clean).length) out[kind] = clean;
  }
  return Object.keys(out).length ? out : null;
}

/** Normalize nested drawing fields from a saved view. Never throws. */
export function normalizeNestedDrawing(input, warnings = []) {
  if (isWrongNestedExportImpl()) return null;
  if (input == null) return null;
  if (!isObj(input) && !isObj(input?.containers) && !isObj(input?.swimLanes) && !isObj(input?.pools)) {
    if (input != null) warnings.push('nested drawing must be an object');
    return null;
  }
  const src = isObj(input) ? input : {};
  const c = isObj(src.containers) ? src.containers : {};
  const lanes = isObj(src.swimLanes) ? src.swimLanes : {};
  const pools = isObj(src.pools) ? src.pools : {};
  const orientation = lanes.orientation === 'vertical' ? 'vertical' : 'horizontal';
  return {
    containers: {
      on: c.on !== false,
      mode: ['auto', 'property', 'links'].includes(c.mode) ? c.mode : 'auto',
      field: typeof c.field === 'string' && c.field ? c.field.slice(0, 80) : null,
      collapsed: strs(c.collapsed, 5000),
      layouts: layoutsOf(c.layouts),
      membership: membershipOf(c.membership),
    },
    swimLanes: {
      on: lanes.on === true,
      orientation,
      groupBy: typeof lanes.groupBy === 'string' && lanes.groupBy ? lanes.groupBy.slice(0, 80) : 'type',
      order: strs(lanes.order, 500),
      sizes: sizesOf(lanes.sizes),
      collapsed: strs(lanes.collapsed, 500),
      membership: membershipOf(lanes.membership),
    },
    pools: {
      on: pools.on === true || lanes.poolsOn === true,
      poolBy: typeof (pools.poolBy || lanes.poolBy) === 'string' && (pools.poolBy || lanes.poolBy)
        ? String(pools.poolBy || lanes.poolBy).slice(0, 80)
        : 'auto',
      pools: poolDefs(pools.pools || lanes.pools),
      poolOrder: strs(pools.poolOrder || pools.order || lanes.poolOrder, 200),
      lanePool: membershipOf(pools.lanePool || lanes.lanePool, 500),
      collapsed: strs(pools.collapsed || lanes.poolCollapsed, 200),
    },
    layoutLabels: layoutLabelsOf(src.layoutLabels),
  };
}

export function nestedDrawingIsDefault(drawing) {
  if (!drawing) return true;
  const d = emptyNestedDrawing();
  const c = drawing.containers || d.containers;
  const lanes = drawing.swimLanes || d.swimLanes;
  const pools = drawing.pools || d.pools;
  return c.on !== false
    && !(c.collapsed || []).length
    && !Object.keys(c.layouts || {}).length
    && !lanes.on
    && !pools.on
    && !drawing.layoutLabels;
}

function membershipFromForest(forest) {
  const parentOf = forest?.parentOf || {};
  return membershipOf(parentOf);
}

function laneMembership(swimLanes, bands) {
  const saved = membershipOf(swimLanes?.membership);
  const live = isObj(swimLanes?.assignment) && Object.keys(swimLanes.assignment).length
    ? membershipOf(swimLanes.assignment)
    : {};
  if (!Object.keys(live).length) {
    for (const band of bands || []) {
      const key = band.key || band.id;
      for (const id of band.members || band.memberIds || []) live[id] = key;
    }
  }
  return { ...saved, ...live };
}

function serializablePools(swimLanes) {
  const pools = Array.isArray(swimLanes?.pools) ? swimLanes.pools : [];
  return pools.map((pool, i) => ({
    id: pool.id,
    label: pool.label || pool.id,
    lanes: [...(pool.lanes || pool.laneIds || [])],
    order: Number.isFinite(pool.order) ? pool.order : i,
  })).filter(pool => pool.id);
}

/** Snapshot nested drawing state from Explore's live S object (plain JSON). */
export function captureNestedDrawing({
  containers,
  swimLanes,
  forest,
  laneBands,
  layoutLabels,
  wrong = isWrongNestedExportImpl(),
} = {}) {
  if (wrong) return null;
  const lanes = { ...emptySwimLaneState(), ...(swimLanes || {}) };
  const drawing = {
    containers: {
      on: containers?.on !== false,
      mode: containers?.mode || 'auto',
      field: containers?.field || null,
      collapsed: [...(containers?.collapsed || [])].map(String).sort(),
      layouts: layoutsOf(containers?.layouts),
      membership: membershipFromForest(forest || containers?.forest),
    },
    swimLanes: {
      on: !!lanes.on,
      orientation: lanes.orientation === 'vertical' ? 'vertical' : 'horizontal',
      groupBy: lanes.groupBy || 'type',
      order: [...(lanes.order || [])],
      sizes: sizesOf(lanes.sizes),
      collapsed: [...(lanes.collapsed || [])].map(String),
      membership: laneMembership(lanes, laneBands),
    },
    pools: {
      on: !!lanes.poolsOn,
      poolBy: lanes.poolBy || 'auto',
      pools: serializablePools(lanes),
      poolOrder: [...(lanes.poolOrder || [])],
      lanePool: membershipOf(lanes.lanePool, 500),
      collapsed: [...(lanes.poolCollapsed || [])].map(String),
    },
    layoutLabels: layoutLabelsOf(layoutLabels),
  };
  return drawing;
}

/** Apply a saved nested drawing onto Explore S. Missing drawing restores defaults. */
export function applyNestedDrawing(target, drawing) {
  const next = drawing && !isWrongNestedExportImpl() ? drawing : emptyNestedDrawing();
  const containers = next.containers || emptyNestedDrawing().containers;
  const lanes = next.swimLanes || emptyNestedDrawing().swimLanes;
  const pools = next.pools || emptyNestedDrawing().pools;
  if (!target.containers) target.containers = { on: true, collapsed: new Set(), snapshots: {}, originalLabels: {}, wrong: false };
  target.containers.on = containers.on !== false;
  target.containers.mode = containers.mode || 'auto';
  target.containers.field = containers.field || null;
  target.containers.collapsed = new Set(containers.collapsed || []);
  target.containers.layouts = { ...(containers.layouts || {}) };
  target.containers.membership = { ...(containers.membership || {}) };
  const swim = { ...emptySwimLaneState(), ...(target.swimLanes || {}) };
  swim.on = !!lanes.on;
  swim.orientation = lanes.orientation === 'vertical' ? 'vertical' : 'horizontal';
  swim.groupBy = lanes.groupBy || 'type';
  swim.order = [...(lanes.order || [])];
  swim.sizes = { ...(lanes.sizes || {}) };
  swim.collapsed = [...(lanes.collapsed || [])];
  swim.membership = { ...(lanes.membership || {}) };
  swim.poolsOn = !!pools.on;
  swim.poolBy = pools.poolBy || 'auto';
  swim.pools = (pools.pools || []).map(pool => ({
    id: pool.id,
    label: pool.label || pool.id,
    lanes: [...(pool.lanes || [])],
  }));
  swim.poolOrder = [...(pools.poolOrder || [])];
  swim.lanePool = { ...(pools.lanePool || {}) };
  swim.poolCollapsed = [...(pools.collapsed || [])];
  target.swimLanes = swim;
  return next.layoutLabels || null;
}

export function nestedDrawingIds(drawing) {
  if (!drawing) return [];
  const ids = new Set();
  for (const id of drawing.containers?.collapsed || []) ids.add(id);
  for (const [child, parent] of Object.entries(drawing.containers?.membership || {})) {
    ids.add(child);
    ids.add(parent);
  }
  for (const id of Object.keys(drawing.swimLanes?.membership || {})) ids.add(id);
  return [...ids];
}

export function restrictNestedDrawing(drawing, visible) {
  if (!drawing) return drawing;
  const keep = id => visible.has(id) || String(id).startsWith('cg:');
  const filterMap = raw => Object.fromEntries(Object.entries(raw || {}).filter(([id, parent]) => keep(id) && keep(parent)));
  const containers = drawing.containers ? {
    ...drawing.containers,
    collapsed: (drawing.containers.collapsed || []).filter(keep),
    membership: filterMap(drawing.containers.membership),
    layouts: Object.fromEntries(Object.entries(drawing.containers.layouts || {}).filter(([id]) => keep(id))),
  } : drawing.containers;
  const swimLanes = drawing.swimLanes ? {
    ...drawing.swimLanes,
    membership: Object.fromEntries(Object.entries(drawing.swimLanes.membership || {}).filter(([id]) => visible.has(id))),
  } : drawing.swimLanes;
  return { ...drawing, containers, swimLanes };
}

export function boundsFromBand(band) {
  return boundsOf(band);
}

function listBounds(band) {
  const box = boundsOf(band);
  if (!box) return null;
  return box;
}

/** Live drawing payload for structured and visual export. */
export function exportDrawingPayload({
  containers,
  swimLanes,
  forest,
  laneBands,
  poolBands,
  containerBoxes,
  layoutLabels,
  wrong = isWrongNestedExportImpl(),
} = {}) {
  const drawing = captureNestedDrawing({ containers, swimLanes, forest, laneBands, layoutLabels, wrong });
  if (!drawing) return null;
  const collapsedContainers = new Set(drawing.containers.collapsed || []);
  drawing.containerList = (containerBoxes || []).map(box => ({
    id: box.id,
    label: box.label || box.id,
    parentId: forest?.parentOf?.[box.id] || drawing.containers.membership?.[box.id] || null,
    memberIds: [...(forest?.childrenOf?.[box.id] || [])],
    collapsed: !!box.collapsed || collapsedContainers.has(box.id),
    bounds: listBounds(box),
    fill: box.style?.fill,
    stroke: box.style?.stroke,
    childCount: box.childCount,
  })).filter(row => row.bounds);
  drawing.laneList = (laneBands || []).map((band, i) => ({
    id: band.key || band.id,
    key: band.key || band.id,
    label: band.label || band.key || band.id,
    order: (drawing.swimLanes.order || []).indexOf(band.key || band.id) >= 0
      ? drawing.swimLanes.order.indexOf(band.key || band.id)
      : i,
    size: drawing.swimLanes.sizes?.[band.key || band.id] ?? (drawing.swimLanes.orientation === 'vertical' ? band.w : band.h),
    collapsed: !!band.collapsed,
    memberIds: [...(band.members || band.memberIds || [])],
    bounds: listBounds(band),
    fill: band.fill,
    stroke: band.stroke,
    count: band.count,
  })).filter(row => row.bounds);
  drawing.poolList = (poolBands || []).map((pool, i) => ({
    id: pool.key || pool.id,
    label: pool.label || pool.key || pool.id,
    order: (drawing.pools.poolOrder || []).indexOf(pool.key || pool.id) >= 0
      ? drawing.pools.poolOrder.indexOf(pool.key || pool.id)
      : i,
    laneIds: [...(pool.lanes || pool.laneIds || [])],
    collapsed: !!pool.collapsed,
    bounds: listBounds(pool),
    fill: pool.fill,
    stroke: pool.stroke,
    count: pool.count,
  })).filter(row => row.bounds);
  drawing.swimLanes.enabled = drawing.swimLanes.on;
  drawing.pools.enabled = drawing.pools.on;
  drawing.containersList = drawing.containerList;
  return drawing;
}
