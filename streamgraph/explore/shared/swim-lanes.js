// Swim lanes for the Explore drawing (analytical-plan item 22).
// Labelled horizontal or vertical bands group visible nodes by type or by a
// categorical property. Lanes can be reordered, resized, and collapsed into a
// summary band. Cross-lane links reuse the supernode meta-edge combiner.
// Off by default so existing Explore views stay unchanged.
// Written in this repo. No third-party swim-lane code is copied.

import { nodeBlockBox } from './labels.js';
import { buildMetaEdges, supernodeCentre } from './supernodes.js';
import {
  buildContainmentForest, containerBoxes, descendantsOf,
} from './container-nodes.js';
import { nestedLayout } from './nested-layout.js';
import {
  attachRegionGeometry, isWrongLayoutLabelsImpl, regionGeometry,
} from './layout-labels.js';

const WRONG = typeof process !== 'undefined' && process.env?.SWIM_LANES_IMPL === 'wrong';

export const UNASSIGNED_LANE = 'Unassigned';
export const LANE_SUMMARY_PREFIX = 'sl:';
export const LANE_META_PREFIX = 'lm:';
export const SWIM_ORIENTATIONS = ['horizontal', 'vertical'];

const HEADER = 28;
const PAD = 20;
const GAP = 14;
const NODE_GAP_X = 22;
const NODE_GAP_Y = 18;
const MIN_BREADTH = 88;
const COLLAPSED_BREADTH = 40;
const MIN_SPAN = 280;

const LANE_FILLS = [
  'rgba(47,95,138,0.10)',
  'rgba(42,122,104,0.10)',
  'rgba(138,90,43,0.10)',
  'rgba(107,76,154,0.10)',
  'rgba(15,118,110,0.10)',
  'rgba(67,56,202,0.10)',
];
const LANE_STROKES = ['#2F5F8A', '#2A7A68', '#8A5A2B', '#6B4C9A', '#0F766E', '#4338CA'];

export function isWrongSwimLaneImpl(wrong = WRONG) {
  return !!wrong;
}

export function isLaneSummaryId(id) {
  return String(id || '').startsWith(LANE_SUMMARY_PREFIX);
}

export function isLaneMetaEdgeId(id) {
  return String(id || '').startsWith(LANE_META_PREFIX);
}

export function laneSummaryId(key) {
  return `${LANE_SUMMARY_PREFIX}${key}`;
}

export function laneKeyFromSummary(id) {
  const raw = String(id || '');
  return isLaneSummaryId(raw) ? raw.slice(LANE_SUMMARY_PREFIX.length) : raw;
}

export function emptySwimLaneState() {
  return {
    on: false,
    orientation: 'horizontal',
    groupBy: 'type',
    order: [],
    sizes: {},
    collapsed: [],
    snapshots: {},
    poolsOn: false,
    poolBy: 'auto',
    pools: [],
    poolOrder: [],
    poolCollapsed: [],
    poolSnapshots: {},
    lanePool: {},
  };
}

export function swimLaneStateFromUrl(params) {
  const state = emptySwimLaneState();
  const raw = params?.get?.('swimlanes');
  const poolsRaw = params?.get?.('swimPools');
  const poolsOn = poolsRaw != null && poolsRaw !== '' && poolsRaw !== '0' && poolsRaw !== 'false';
  if ((raw == null || raw === '' || raw === '0' || raw === 'false') && !poolsOn) return state;
  state.on = true;
  if (raw === 'vertical' || raw === 'columns') state.orientation = 'vertical';
  const orientation = params.get('swimOrientation');
  if (SWIM_ORIENTATIONS.includes(orientation)) state.orientation = orientation;
  const groupBy = params.get('swimGroupBy');
  if (groupBy) state.groupBy = groupBy;
  if (poolsOn) state.poolsOn = true;
  const poolBy = params.get('swimPoolBy');
  if (poolBy) state.poolBy = poolBy;
  return state;
}

function nodeProps(node) {
  return node?.properties || node?.props || {};
}

function closedSet(collapsed) {
  if (collapsed instanceof Set) return collapsed;
  return new Set(collapsed || []);
}

function posOf(positions, id) {
  if (!positions) return null;
  const raw = positions instanceof Map ? positions.get(id) : positions[id];
  if (!raw) return null;
  const x = Array.isArray(raw) ? Number(raw[0]) : Number(raw.x);
  const y = Array.isArray(raw) ? Number(raw[1]) : Number(raw.y);
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
}

function clonePositions(positions) {
  const out = {};
  if (!positions) return out;
  const entries = positions instanceof Map ? positions.entries() : Object.entries(positions);
  for (const [id, raw] of entries) {
    const point = posOf({ [id]: raw }, id);
    if (point) out[id] = point;
  }
  return out;
}

function snapshotPositions(ids, positions) {
  const snap = {};
  for (const id of ids) {
    const point = posOf(positions, id);
    if (point) snap[id] = { x: point.x, y: point.y };
  }
  return snap;
}

function nodeSize(node, viewScale = 1) {
  const scale = Number(viewScale) > 0 ? Number(viewScale) : 1;
  const cap = size => ({
    w: Math.min(220, Math.max(34, size.w, 80 / Math.max(scale, 0.85))),
    h: Math.min(64, Math.max(24, size.h, 36 / Math.max(scale, 0.85))),
  });
  if (Number.isFinite(node?.w) && Number.isFinite(node?.h)) {
    return cap({ w: node.w, h: node.h });
  }
  const box = nodeBlockBox({
    id: node?.id,
    x: 0,
    y: 0,
    label: node?.label || node?.id || '',
    name: node?.label || node?.id || '',
    type: node?.type || '',
    fontSize: 13,
  });
  return cap(box);
}

function categoricalValue(value) {
  if (value == null || value === '') return null;
  if (typeof value === 'object') return null;
  return String(value);
}

/** Lane key for one node. Missing or empty values go to Unassigned. */
export function laneKeyFor(node, groupBy = 'type', { wrong = WRONG } = {}) {
  if (wrong) return String(node?.id || UNASSIGNED_LANE);
  if (!groupBy || groupBy === 'type') {
    const type = categoricalValue(node?.type);
    return type || UNASSIGNED_LANE;
  }
  const props = nodeProps(node);
  const raw = props[groupBy] ?? node?.[groupBy];
  return categoricalValue(raw) || UNASSIGNED_LANE;
}

function addLaneMember(lanes, byNode, id, key) {
  byNode[id] = key;
  if (!lanes.has(key)) lanes.set(key, []);
  lanes.get(key).push(id);
}

export function assignNodesToLanes(nodes = [], groupBy = 'type', { wrong = WRONG, forest = null } = {}) {
  const lanes = new Map();
  const byNode = {};
  const ids = new Set(nodes.map(node => node.id));
  const useForest = !wrong && forest?.parentOf && Object.keys(forest.parentOf).length;
  if (useForest) {
    const byId = new Map(nodes.map(node => [node.id, node]));
    for (const node of nodes) {
      const parent = forest.parentOf[node.id];
      if (parent && ids.has(parent)) continue;
      const key = laneKeyFor(node, groupBy, { wrong: false });
      addLaneMember(lanes, byNode, node.id, key);
      for (const child of descendantsOf(forest, node.id)) {
        if (!ids.has(child) || byNode[child]) continue;
        addLaneMember(lanes, byNode, child, key);
      }
    }
    for (const node of nodes) {
      if (byNode[node.id]) continue;
      addLaneMember(lanes, byNode, node.id, laneKeyFor(byId.get(node.id) || node, groupBy, { wrong: false }));
    }
  } else {
    for (const node of nodes) {
      addLaneMember(lanes, byNode, node.id, laneKeyFor(node, groupBy, { wrong }));
    }
  }
  for (const laneIds of lanes.values()) laneIds.sort((a, b) => String(a).localeCompare(String(b)));
  return { byNode, lanes };
}

/** Properties that look categorical on the current drawing, plus type. */
export function categoricalProperties(nodes = []) {
  const counts = new Map();
  const seen = new Map();
  for (const node of nodes) {
    const props = nodeProps(node);
    for (const [key, value] of Object.entries(props)) {
      const text = categoricalValue(value);
      if (text == null) continue;
      if (!seen.has(key)) seen.set(key, new Set());
      seen.get(key).add(text);
      counts.set(key, (counts.get(key) || 0) + 1);
    }
  }
  const n = Math.max(1, nodes.length);
  const keys = [...seen.entries()]
    .filter(([, values]) => values.size >= 2 && values.size <= Math.min(40, Math.max(8, Math.ceil(n * 0.6))))
    .map(([key]) => key)
    .sort((a, b) => a.localeCompare(b));
  return ['type', ...keys.filter(key => key !== 'type')];
}

export function resolveLaneOrder(keys = [], order = []) {
  const want = [...new Set(keys)];
  const ranked = [];
  for (const key of order || []) {
    if (want.includes(key) && !ranked.includes(key)) ranked.push(key);
  }
  const rest = want.filter(key => !ranked.includes(key)).sort((a, b) => {
    if (a === UNASSIGNED_LANE) return 1;
    if (b === UNASSIGNED_LANE) return -1;
    return String(a).localeCompare(String(b));
  });
  return [...ranked, ...rest];
}

function laneStyle(index) {
  const i = Math.abs(index) % LANE_FILLS.length;
  return { fill: LANE_FILLS[i], stroke: LANE_STROKES[i] };
}

function contentSpan(nodes) {
  return Math.max(420, Math.ceil(Math.sqrt(Math.max(1, nodes.length))) * 120);
}

function rowHeight(members, sizes) {
  return members.reduce((max, node) => Math.max(max, sizes.get(node.id).h), 24);
}

function colWidth(members, sizes) {
  return members.reduce((max, node) => Math.max(max, sizes.get(node.id).w), 34);
}

function packHorizontal(members, sizes, originX, topY, breadth, span) {
  const positions = {};
  const innerH = Math.max(24, breadth - HEADER - PAD * 2);
  const maxRowH = rowHeight(members, sizes);
  const rows = Math.max(1, Math.floor((innerH + NODE_GAP_Y) / (maxRowH + NODE_GAP_Y)));
  const cols = Math.max(1, Math.ceil(members.length / rows));
  const innerTop = topY - HEADER - PAD;
  let x = originX + PAD;
  let row = 0;
  let col = 0;
  let rowH = 0;
  let rowTop = innerTop;
  let maxRight = originX + PAD;
  for (const node of members) {
    const size = sizes.get(node.id);
    if (col >= cols) {
      col = 0;
      row += 1;
      x = originX + PAD;
      rowTop -= rowH + NODE_GAP_Y;
      rowH = 0;
    }
    positions[node.id] = { x: x + size.w / 2, y: rowTop - size.h / 2 };
    x += size.w + NODE_GAP_X;
    maxRight = Math.max(maxRight, x);
    rowH = Math.max(rowH, size.h);
    col += 1;
  }
  const usedH = HEADER + PAD * 2 + Math.max(maxRowH, innerTop - (rowTop - rowH));
  const usedW = Math.max(span, maxRight - originX + PAD);
  return { positions, usedH: Math.max(MIN_BREADTH, usedH), usedW, rows };
}

function packVertical(members, sizes, leftX, originY, breadth, span) {
  const positions = {};
  const innerW = Math.max(34, breadth - PAD * 2);
  const maxColW = colWidth(members, sizes);
  const cols = Math.max(1, Math.floor((innerW + NODE_GAP_X) / (maxColW + NODE_GAP_X)));
  const rows = Math.max(1, Math.ceil(members.length / cols));
  const innerLeft = leftX + PAD;
  let y = originY - HEADER - PAD;
  let col = 0;
  let row = 0;
  let colW = 0;
  let colLeft = innerLeft;
  let minBottom = originY - PAD;
  for (const node of members) {
    const size = sizes.get(node.id);
    if (row >= rows) {
      row = 0;
      col += 1;
      y = originY - HEADER - PAD;
      colLeft += colW + NODE_GAP_X;
      colW = 0;
    }
    positions[node.id] = { x: colLeft + size.w / 2, y: y - size.h / 2 };
    y -= size.h + NODE_GAP_Y;
    minBottom = Math.min(minBottom, y);
    colW = Math.max(colW, size.w);
    row += 1;
  }
  const usedW = PAD * 2 + Math.max(maxColW, colLeft + colW - leftX);
  const usedH = Math.max(span, originY - minBottom + PAD);
  return { positions, usedW: Math.max(MIN_BREADTH, usedW), usedH, cols };
}

function measureHorizontal(members, sizes) {
  if (!members.length) return MIN_BREADTH;
  const packed = packHorizontal(members, sizes, 0, 0, 10000, MIN_SPAN);
  const rows = Math.max(1, Math.ceil(members.length / Math.max(1, Math.ceil(Math.sqrt(members.length)))));
  const h = rowHeight(members, sizes);
  return Math.max(MIN_BREADTH, HEADER + PAD * 2 + rows * h + (rows - 1) * NODE_GAP_Y + 24);
}

function headerWidth(label, count) {
  return Math.max(160, String(`− ${label} · ${count}`).length * 9 + 36);
}

function measureVertical(members, sizes, label = '') {
  if (!members.length) return Math.max(MIN_BREADTH, headerWidth(label, 0));
  const w = colWidth(members, sizes);
  return Math.max(headerWidth(label, members.length), MIN_BREADTH, PAD * 2 + w);
}

function laneGeometry(band, orientation, wrong = false) {
  return regionGeometry({
    outer: { x: band.x, y: band.y, w: band.w, h: band.h },
    orientation,
    headerPlacement: 'top-bar',
    collapsed: !!band.collapsed,
    kind: 'lane',
    yUp: true,
    headerSize: band.collapsed ? COLLAPSED_BREADTH : HEADER,
    pad: PAD,
    wrong: wrong || isWrongLayoutLabelsImpl(),
  });
}

function clampNodeToLane(point, size, band, orientation) {
  if (!point || !band) return point;
  const halfW = size.w / 2;
  const halfH = size.h / 2;
  const geom = band.contentRect ? band : laneGeometry(band, orientation);
  const content = geom.contentRect || {
    x: band.x + PAD,
    y: band.y + PAD,
    w: Math.max(8, band.w - PAD * 2),
    h: Math.max(8, band.h - HEADER - PAD),
  };
  const minX = content.x + halfW;
  const maxX = content.x + content.w - halfW;
  const minY = content.y + halfH;
  const maxY = content.y + content.h - halfH;
  return {
    x: Math.min(Math.max(point.x, minX), Math.max(minX, maxX)),
    y: Math.min(Math.max(point.y, minY), Math.max(minY, maxY)),
  };
}

export function nodeInsideLane(nodeBox, band, slack = 0.5) {
  if (!nodeBox || !band) return false;
  return nodeBox.x >= band.x - slack
    && nodeBox.y >= band.y - slack
    && nodeBox.x + nodeBox.w <= band.x + band.w + slack
    && nodeBox.y + nodeBox.h <= band.y + band.h + slack;
}

function membersOf(nodes, ids) {
  const byId = new Map(nodes.map(node => [node.id, node]));
  return ids.map(id => byId.get(id)).filter(Boolean);
}

function linkEnds(link) {
  return {
    source: link?.source ?? link?.s ?? link?.fromId,
    target: link?.target ?? link?.t ?? link?.toId,
  };
}

function asPositionMap(laid) {
  if (laid instanceof Map) return laid;
  const map = new Map();
  for (const [id, raw] of Object.entries(laid || {})) {
    const point = posOf({ [id]: raw }, id);
    if (point) map.set(id, point);
  }
  return map;
}

function resolveForest(nodes, links, options = {}) {
  if (options.forest) return options.forest;
  if (!options.containersOn) return null;
  return buildContainmentForest(nodes, links || []);
}

function nestedLaneItems(members, links, forest, collapsed, sizes) {
  const ids = new Set(members.map(node => node.id));
  const subLinks = (links || []).filter(link => {
    const { source, target } = linkEnds(link);
    return ids.has(source) && ids.has(target);
  });
  const subForest = forest && forest.containers?.length
    ? forest
    : buildContainmentForest(members, subLinks);
  const laneHasContainer = (subForest.containers || []).some(container => (
    ids.has(container.id) || (subForest.childrenOf[container.id] || []).some(child => ids.has(child))
  ));
  if (!laneHasContainer) {
    return {
      items: members.map(node => ({
        id: node.id,
        ...sizes.get(node.id),
        kind: 'node',
        nodeIds: [node.id],
      })),
      local: Object.fromEntries(members.map(node => [node.id, { x: 0, y: 0 }])),
    };
  }
  const laid = asPositionMap(nestedLayout(members, subLinks, {
    nested: true,
    nestedChild: 'grid',
    nestedContainer: 'grid',
  }, { forest: subForest, collapsed: collapsed || [] }));
  // nestedLayout uses screen-style y-down coordinates; swim lanes are y-up.
  const yUpLaid = new Map();
  for (const [id, point] of laid.entries()) yUpLaid.set(id, { x: point.x, y: -point.y });
  const memberBoxes = {};
  for (const node of members) {
    const point = yUpLaid.get(node.id) || { x: 0, y: 0 };
    const size = sizes.get(node.id);
    memberBoxes[node.id] = { x: point.x - size.w / 2, y: point.y - size.h / 2, w: size.w, h: size.h };
  }
  const boxes = containerBoxes(subForest, memberBoxes, { collapsed: collapsed || [], yUp: true });
  const contained = new Set();
  for (const box of boxes) {
    contained.add(box.id);
    for (const child of descendantsOf(subForest, box.id)) contained.add(child);
  }
  const items = [];
  const local = {};
  for (const box of boxes.filter(entry => !subForest.parentOf[entry.id])) {
    const nodeIds = [box.id, ...descendantsOf(subForest, box.id)].filter(id => ids.has(id));
    const cx = box.x + box.w / 2;
    const cy = box.y + box.h / 2;
    items.push({ id: box.id, w: box.w, h: box.h, kind: 'group', nodeIds });
    for (const id of nodeIds) {
      const point = yUpLaid.get(id);
      if (!point) continue;
      local[id] = { x: point.x - cx, y: point.y - cy };
    }
  }
  for (const node of members) {
    if (contained.has(node.id)) continue;
    const size = sizes.get(node.id);
    items.push({ id: node.id, w: size.w, h: size.h, kind: 'node', nodeIds: [node.id] });
    local[node.id] = { x: 0, y: 0 };
  }
  items.sort((a, b) => String(a.id).localeCompare(String(b.id)));
  return { items, local };
}

function itemSize(item) {
  return { w: Math.max(34, item.w), h: Math.max(24, item.h) };
}

function packHorizontalItems(items, originX, topY, breadth, span) {
  const positions = {};
  const innerH = Math.max(24, breadth - HEADER - PAD * 2);
  const maxRowH = items.reduce((max, item) => Math.max(max, item.h), 24);
  const rows = Math.max(1, Math.floor((innerH + NODE_GAP_Y) / (maxRowH + NODE_GAP_Y)));
  const cols = Math.max(1, Math.ceil(items.length / rows));
  const innerTop = topY - HEADER - PAD;
  let x = originX + PAD;
  let row = 0;
  let col = 0;
  let rowH = 0;
  let rowTop = innerTop;
  let maxRight = originX + PAD;
  for (const item of items) {
    const size = itemSize(item);
    if (col >= cols) {
      col = 0;
      row += 1;
      x = originX + PAD;
      rowTop -= rowH + NODE_GAP_Y;
      rowH = 0;
    }
    positions[item.id] = { x: x + size.w / 2, y: rowTop - size.h / 2 };
    x += size.w + NODE_GAP_X;
    maxRight = Math.max(maxRight, x);
    rowH = Math.max(rowH, size.h);
    col += 1;
  }
  const usedH = HEADER + PAD * 2 + Math.max(maxRowH, innerTop - (rowTop - rowH));
  const usedW = Math.max(span, maxRight - originX + PAD);
  return { positions, usedH: Math.max(MIN_BREADTH, usedH), usedW, rows };
}

function packVerticalItems(items, leftX, originY, breadth, span) {
  const positions = {};
  const innerW = Math.max(34, breadth - PAD * 2);
  const maxColW = items.reduce((max, item) => Math.max(max, item.w), 34);
  const cols = Math.max(1, Math.floor((innerW + NODE_GAP_X) / (maxColW + NODE_GAP_X)));
  const rows = Math.max(1, Math.ceil(items.length / cols));
  const innerLeft = leftX + PAD;
  let y = originY - HEADER - PAD;
  let col = 0;
  let row = 0;
  let colW = 0;
  let colLeft = innerLeft;
  let minBottom = originY - PAD;
  for (const item of items) {
    const size = itemSize(item);
    if (row >= rows) {
      row = 0;
      col += 1;
      y = originY - HEADER - PAD;
      colLeft += colW + NODE_GAP_X;
      colW = 0;
    }
    positions[item.id] = { x: colLeft + size.w / 2, y: y - size.h / 2 };
    y -= size.h + NODE_GAP_Y;
    minBottom = Math.min(minBottom, y);
    colW = Math.max(colW, size.w);
    row += 1;
  }
  const usedW = PAD * 2 + Math.max(maxColW, colLeft + colW - leftX);
  const usedH = Math.max(span, originY - minBottom + PAD);
  return { positions, usedW: Math.max(MIN_BREADTH, usedW), usedH, cols };
}

function measureHorizontalItems(items) {
  if (!items.length) return MIN_BREADTH;
  const cols = Math.max(1, Math.ceil(Math.sqrt(items.length)));
  const rows = Math.max(1, Math.ceil(items.length / cols));
  const h = items.reduce((max, item) => Math.max(max, item.h), 24);
  const dense = items.length > 40 ? 48 : 24;
  return Math.max(MIN_BREADTH, HEADER + PAD * 2 + rows * (h + (items.length > 40 ? 28 : 8)) + (rows - 1) * NODE_GAP_Y + dense);
}

function measureVerticalItems(items, label = '') {
  if (!items.length) return Math.max(MIN_BREADTH, headerWidth(label, 0));
  const w = items.reduce((max, item) => Math.max(max, item.w), 34);
  // Prefer a narrow column so vertical pools still fit the canvas with readable headers.
  const cols = items.length > 10 ? 2 : 1;
  const packed = PAD * 2 + cols * w + (cols - 1) * NODE_GAP_X;
  return Math.max(headerWidth(label, items.length), MIN_BREADTH, packed, PAD * 2 + w, 168);
}

function fitVerticalBand(band, positions, members, sizes, items) {
  let minX = Infinity;
  let maxX = -Infinity;
  for (const node of members) {
    const point = positions[node.id];
    const size = sizes.get(node.id);
    if (!point || !size) continue;
    minX = Math.min(minX, point.x - size.w / 2);
    maxX = Math.max(maxX, point.x + size.w / 2);
  }
  for (const item of items || []) {
    const point = positions[item.id] || (item.nodeIds || []).map(id => positions[id]).find(Boolean);
    if (!point) continue;
    minX = Math.min(minX, point.x - item.w / 2);
    maxX = Math.max(maxX, point.x + item.w / 2);
  }
  if (!Number.isFinite(minX)) return band;
  const need = (maxX - minX) + PAD * 2;
  if (need > band.w) band.w = need;
  const overflowLeft = band.x + PAD - minX;
  if (overflowLeft > 0) {
    band.x -= overflowLeft;
    for (const node of members) {
      if (positions[node.id]) positions[node.id] = { x: positions[node.id].x - overflowLeft, y: positions[node.id].y };
    }
  }
  const overflowRight = maxX + PAD - (band.x + band.w);
  if (overflowRight > 0) band.w += overflowRight;
  return band;
}

function decorateLaneBand(band, orientation) {
  const geom = laneGeometry(band, orientation);
  return attachRegionGeometry({ ...band, ...geom, header: HEADER, pad: PAD, kind: 'lane', orientation, yUp: true }, {
    orientation,
    kind: 'lane',
    yUp: true,
    collapsed: !!band.collapsed,
    headerSize: band.collapsed ? COLLAPSED_BREADTH : HEADER,
    pad: PAD,
  });
}

function emitItemPositions(itemPositions, packed, local) {
  const positions = {};
  for (const item of packed.items) {
    const centre = itemPositions[item.id];
    if (!centre) continue;
    for (const id of item.nodeIds) {
      const offset = local[id] || { x: 0, y: 0 };
      positions[id] = { x: centre.x + offset.x, y: centre.y + offset.y };
    }
  }
  return positions;
}

/**
 * Place every visible node in its lane. Horizontal lanes are rows; vertical
 * lanes are columns. Nodes stay inside the lane content area.
 */
export function layoutSwimLanes(nodes = [], links = [], options = {}) {
  const wrong = options.wrong ?? WRONG;
  const orientation = options.orientation === 'vertical' ? 'vertical' : 'horizontal';
  const groupBy = options.groupBy || 'type';
  const collapsed = closedSet(options.collapsed);
  const forest = resolveForest(nodes, links, options);
  const assigned = assignNodesToLanes(nodes, groupBy, { wrong, forest });
  const order = resolveLaneOrder([...assigned.lanes.keys()], options.order);
  const sizes = new Map(nodes.map(node => [node.id, nodeSize(node, options.viewScale)]));
  const collapsedContainers = options.collapsedContainers || options.collapsedBoxes || [];
  const positions = {};
  const bands = [];
  let span = orientation === 'vertical' ? MIN_SPAN : contentSpan(nodes);
  const lanePack = key => {
    const ids = assigned.lanes.get(key) || [];
    const members = membersOf(nodes, ids);
    if (forest?.containers?.length) return nestedLaneItems(members, links, forest, collapsedContainers, sizes);
    return {
      items: members.map(node => ({ id: node.id, ...sizes.get(node.id), kind: 'node', nodeIds: [node.id] })),
      local: Object.fromEntries(members.map(node => [node.id, { x: 0, y: 0 }])),
    };
  };

  if (wrong) {
    nodes.forEach((node, i) => {
      positions[node.id] = { x: i * 18, y: i * 14 };
    });
    order.forEach((key, index) => {
      const style = laneStyle(index);
      bands.push({
        id: key,
        key,
        label: key,
        x: 0,
        y: -index * 60 - 50,
        w: span,
        h: 50,
        collapsed: collapsed.has(key),
        count: (assigned.lanes.get(key) || []).length,
        members: [...(assigned.lanes.get(key) || [])],
        header: HEADER,
        ...style,
      });
    });
    return { positions, bands, order, assignment: assigned.byNode, orientation, groupBy };
  }

  if (orientation === 'vertical') {
    let cursorX = 0;
    const topY = 0;
    for (const [index, key] of order.entries()) {
      const ids = assigned.lanes.get(key) || [];
      const members = membersOf(nodes, ids);
      const packedLane = lanePack(key);
      const isCollapsed = collapsed.has(key);
      const measured = isCollapsed ? 148 : measureVerticalItems(packedLane.items, key);
      const breadth = isCollapsed ? Math.max(148, headerWidth(key, ids.length)) : Math.max(headerWidth(key, ids.length), Number(options.sizes?.[key]) || measured);
      const band = {
        id: key,
        key,
        label: key,
        x: cursorX,
        y: topY - span,
        w: breadth,
        h: span,
        collapsed: isCollapsed,
        count: ids.length,
        members: [...ids],
        header: HEADER,
        ...laneStyle(index),
      };
      if (isCollapsed) {
        const geom = laneGeometry(band, 'vertical');
        positions[laneSummaryId(key)] = { ...geom.summaryAnchor };
      } else {
        const packed = packVerticalItems(packedLane.items, cursorX, topY, breadth, span);
        Object.assign(positions, emitItemPositions(packed.positions, packedLane, packedLane.local));
        span = Math.max(span, packed.usedH);
        band.h = span;
        band.y = topY - span;
        band.w = Math.max(band.w, packed.usedW);
        fitVerticalBand(band, positions, members, sizes, packedLane.items);
        for (const node of members) {
          const size = sizes.get(node.id);
          positions[node.id] = clampNodeToLane(positions[node.id], size, decorateLaneBand(band, 'vertical'), 'vertical');
        }
      }
      bands.push(band);
      cursorX = band.x + band.w + GAP;
    }
    for (const band of bands) {
      band.h = span;
      band.y = -span;
      if (band.collapsed) {
        const geom = laneGeometry(band, 'vertical');
        positions[laneSummaryId(band.key)] = { ...geom.summaryAnchor };
      }
    }
  } else {
    let cursorY = 0;
    const leftX = 0;
    for (const [index, key] of order.entries()) {
      const ids = assigned.lanes.get(key) || [];
      const members = membersOf(nodes, ids);
      const packedLane = lanePack(key);
      const isCollapsed = collapsed.has(key);
      const measured = isCollapsed ? COLLAPSED_BREADTH : measureHorizontalItems(packedLane.items);
      const breadth = isCollapsed ? COLLAPSED_BREADTH : Math.max(MIN_BREADTH, Number(options.sizes?.[key]) || measured);
      const band = {
        id: key,
        key,
        label: key,
        x: leftX,
        y: cursorY - breadth,
        w: span,
        h: breadth,
        collapsed: isCollapsed,
        count: ids.length,
        members: [...ids],
        header: HEADER,
        ...laneStyle(index),
      };
      if (isCollapsed) {
        const geom = laneGeometry(band, 'horizontal');
        positions[laneSummaryId(key)] = { ...geom.summaryAnchor };
      } else {
        const packed = packHorizontalItems(packedLane.items, leftX, cursorY, breadth, span);
        Object.assign(positions, emitItemPositions(packed.positions, packedLane, packedLane.local));
        span = Math.max(span, packed.usedW);
        band.w = span;
        band.h = Math.max(band.h, packed.usedH);
        for (const node of members) {
          const size = sizes.get(node.id);
          positions[node.id] = clampNodeToLane(positions[node.id], size, decorateLaneBand(band, 'horizontal'), 'horizontal');
        }
      }
      bands.push(band);
      cursorY -= band.h + GAP;
    }
    for (const band of bands) {
      band.w = span;
      if (band.collapsed) {
        const geom = laneGeometry(band, 'horizontal');
        positions[laneSummaryId(band.key)] = { ...geom.summaryAnchor };
      }
    }
  }

  const decorated = bands.map(band => decorateLaneBand(band, orientation));
  fitContainersInLaneContent({
    bands: decorated,
    positions,
    nodes,
    forest,
    collapsedContainers,
    orientation,
    viewScale: options.viewScale,
  });
  return { positions, bands: decorated, order, assignment: assigned.byNode, orientation, groupBy };
}

function drawnNodeSize(node) {
  const box = nodeBlockBox({
    id: node?.id,
    x: 0,
    y: 0,
    label: node?.label || node?.id || '',
    name: node?.label || node?.id || '',
    type: node?.type || '',
    fontSize: 13,
  });
  return { w: Math.max(34, box.w), h: Math.max(24, box.h) };
}

function containerMemberBoxes(nodes, positions, forest, collapsedContainers) {
  const members = {};
  for (const node of nodes) {
    const point = positions[node.id];
    const size = drawnNodeSize(node);
    if (!point || !size) continue;
    members[node.id] = { x: point.x - size.w / 2, y: point.y - size.h / 2, w: size.w, h: size.h };
  }
  return containerBoxes(forest, members, { collapsed: collapsedContainers, yUp: true });
}

function laneOwnsContainer(band, box, forest) {
  return (band.members || []).includes(box.id)
    || descendantsOf(forest, box.id).some(id => (band.members || []).includes(id));
}

function shiftIds(positions, ids, dx, dy) {
  if (!dx && !dy) return;
  for (const id of ids) {
    if (!positions[id]) continue;
    positions[id] = { x: positions[id].x + dx, y: positions[id].y + dy };
  }
}

/**
 * Keep nested container boxes inside each expanded lane's contentRect, with
 * padding off the header, rail, and lane edges. Graph space is y-up.
 */
export function fitContainersInLaneContent({
  bands = [],
  positions = {},
  nodes = [],
  forest = null,
  collapsedContainers = [],
  orientation = 'horizontal',
  viewScale = 1,
  pad = 8,
} = {}) {
  if (!bands.length) return positions;
  for (const band of bands) {
    if (band.collapsed) continue;
    for (const id of band.members || []) {
      const node = nodes.find(entry => entry.id === id);
      if (!node || !positions[id]) continue;
      positions[id] = clampNodeToLane(positions[id], nodeSize(node, viewScale), band, orientation);
    }
  }
  if (!forest?.containers?.length) return positions;
  for (let pass = 0; pass < 4; pass += 1) {
    const boxes = containerMemberBoxes(nodes, positions, forest, collapsedContainers);
    let moved = false;
    for (const band of bands) {
      if (band.collapsed) continue;
      const geom = band.contentRect ? band : laneGeometry(band, orientation);
      const content = geom.contentRect;
      if (!content) continue;
      const minX = content.x + pad;
      const maxX = content.x + content.w - pad;
      const minY = content.y + pad;
      const maxY = content.y + content.h - pad;
      for (const box of boxes) {
        if (!laneOwnsContainer(band, box, forest)) continue;
        let dx = 0;
        let dy = 0;
        if (box.w <= Math.max(8, maxX - minX)) {
          if (box.x < minX) dx = minX - box.x;
          else if (box.x + box.w > maxX) dx = maxX - (box.x + box.w);
        } else if (box.x < minX) {
          dx = minX - box.x;
        }
        if (box.h <= Math.max(8, maxY - minY)) {
          if (box.y + box.h > maxY) dy = maxY - (box.y + box.h);
          else if (box.y < minY) dy = minY - box.y;
        } else if (box.y + box.h > maxY) {
          dy = maxY - (box.y + box.h);
        }
        if (!dx && !dy) continue;
        moved = true;
        shiftIds(positions, [box.id, ...descendantsOf(forest, box.id)], dx, dy);
      }
    }
    if (!moved) break;
  }
  return positions;
}

/** Move a lane to a new index. The band and its nodes travel together. */
export function reorderLanes(state, fromIndex, toIndex, {
  nodes = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const current = { ...emptySwimLaneState(), ...state, sizes: { ...(state?.sizes || {}) }, snapshots: { ...(state?.snapshots || {}) } };
  const laid = layoutSwimLanes(nodes, [], { ...current, wrong: false });
  const order = [...(current.order?.length ? resolveLaneOrder(laid.order, current.order) : laid.order)];
  if (fromIndex < 0 || toIndex < 0 || fromIndex >= order.length || toIndex >= order.length || fromIndex === toIndex) {
    return { ok: false, reason: 'invalid lane move', state: current, positions: clonePositions(positions), bands: laid.bands, order };
  }
  const [moved] = order.splice(fromIndex, 1);
  order.splice(toIndex, 0, moved);
  const next = { ...current, order };
  if (wrong) {
    return { ok: true, state: next, positions: clonePositions(positions), bands: laid.bands, order };
  }
  const relaid = layoutSwimLanes(nodes, [], { ...next, wrong: false });
  return { ok: true, state: next, positions: relaid.positions, bands: relaid.bands, order };
}

export function moveLane(state, key, delta, ctx = {}) {
  const laid = layoutSwimLanes(ctx.nodes || [], [], { ...state, wrong: false });
  const order = resolveLaneOrder(laid.order, state?.order);
  const from = order.indexOf(key);
  return reorderLanes(state, from, from + delta, ctx);
}

/** Change one lane's breadth and keep its nodes inside the band. */
export function resizeLane(state, key, breadth, {
  nodes = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const current = { ...emptySwimLaneState(), ...state, sizes: { ...(state?.sizes || {}) }, snapshots: { ...(state?.snapshots || {}) } };
  const size = Math.max(MIN_BREADTH, Number(breadth) || MIN_BREADTH);
  const next = { ...current, sizes: { ...current.sizes, [key]: size } };
  if (wrong) {
    const laid = layoutSwimLanes(nodes, [], { ...current, wrong: false });
    const bands = laid.bands.map(band => band.key === key
      ? (current.orientation === 'vertical' ? { ...band, w: size } : { ...band, h: size, y: band.y + band.h - size })
      : band);
    return { ok: true, state: next, positions: clonePositions(positions), bands };
  }
  const relaid = layoutSwimLanes(nodes, [], { ...next, wrong: false });
  return { ok: true, state: next, positions: relaid.positions, bands: relaid.bands };
}

function originalLinks(links = []) {
  return links.filter(link => !isLaneMetaEdgeId(link.id) && !link.meta && !link.laneMeta);
}

export function collapsedLaneGroups(nodes = [], state = {}, { wrong = WRONG } = {}) {
  const assigned = assignNodesToLanes(nodes, state.groupBy || 'type', { wrong: false, forest: state.forest || null });
  const collapsed = closedSet(state.collapsed);
  return [...collapsed].sort().map(key => {
    const members = assigned.lanes.get(key) || [];
    return {
      id: laneSummaryId(key),
      key,
      members: [...members],
      count: members.length,
      label: `${key} · ${members.length} hidden`,
    };
  }).filter(group => group.count > 0 || wrong);
}

/**
 * Visible drawing after collapsed lanes hide their nodes.
 * Boundary links reuse the supernode meta-edge combiner.
 */
export function swimLaneView(state, {
  nodes = [],
  links = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const groups = collapsedLaneGroups(nodes, state, { wrong });
  const hidden = new Set();
  for (const group of groups) for (const member of group.members) hidden.add(member);
  const visibleNodes = [];
  for (const node of nodes) {
    if (hidden.has(node.id) || isLaneSummaryId(node.id)) continue;
    const point = posOf(positions, node.id);
    visibleNodes.push({ ...node, ...(point || {}) });
  }
  for (const group of groups) {
    const snap = state?.snapshots?.[group.key];
    const point = posOf(positions, group.id) || snap?.summaryPosition || supernodeCentre(group.members, positions);
    visibleNodes.push({
      id: group.id,
      label: group.label,
      type: 'SwimLane',
      laneSummary: true,
      hiddenCount: group.count,
      summaryOf: group.key,
      members: [...group.members],
      x: point.x,
      y: point.y,
    });
  }
  const built = buildMetaEdges(originalLinks(links), groups, {
    wrong: false,
    prefix: LANE_META_PREFIX,
  });
  const metaEdges = wrong ? [] : built.metaEdges.map(edge => ({ ...edge, laneMeta: true }));
  const visibleLinks = [
    ...built.kept.filter(link => {
      const source = link.source ?? link.s ?? link.fromId;
      const target = link.target ?? link.t ?? link.toId;
      return !hidden.has(source) && !hidden.has(target);
    }),
    ...metaEdges,
  ];
  const viewPositions = {};
  for (const node of visibleNodes) {
    if (Number.isFinite(node.x) && Number.isFinite(node.y)) viewPositions[node.id] = { x: node.x, y: node.y };
  }
  return {
    nodes: visibleNodes,
    links: visibleLinks,
    hiddenMembers: [...hidden],
    internal: built.internal,
    metaEdges,
    groups,
    positions: viewPositions,
  };
}

export function collapseLaneInPlace(state, key, {
  nodes = [],
  links = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const current = { ...emptySwimLaneState(), ...state, sizes: { ...(state?.sizes || {}) }, snapshots: { ...(state?.snapshots || {}) } };
  const assigned = assignNodesToLanes(nodes, current.groupBy || 'type', { wrong: false, forest: current.forest || null });
  const members = assigned.lanes.get(key) || [];
  if (!members.length) return { ok: false, reason: 'unknown lane', state: current };
  const summaryId = laneSummaryId(key);
  const memberPositions = snapshotPositions(members, positions);
  const summaryPosition = supernodeCentre(members, positions);
  const collapsed = closedSet(current.collapsed);
  collapsed.add(key);
  const next = {
    ...current,
    collapsed: [...collapsed].sort(),
    snapshots: {
      ...current.snapshots,
      [key]: { memberPositions, summaryPosition: { ...summaryPosition }, size: current.sizes?.[key] || null },
    },
  };
  if (wrong) {
    const nextPositions = clonePositions(positions);
    nextPositions[summaryId] = { ...summaryPosition };
    for (const id of Object.keys(nextPositions)) {
      if (id === summaryId || members.includes(id)) continue;
      nextPositions[id] = { x: nextPositions[id].x + 25, y: nextPositions[id].y };
    }
    return {
      ok: true,
      state: next,
      summaryId,
      positions: nextPositions,
      view: swimLaneView(next, { nodes, links, positions: nextPositions, wrong: true }),
    };
  }
  const relaid = layoutSwimLanes(nodes, links, { ...next, wrong: false });
  const nextPositions = { ...relaid.positions };
  return {
    ok: true,
    state: next,
    summaryId,
    positions: nextPositions,
    bands: relaid.bands,
    view: swimLaneView(next, { nodes, links, positions: nextPositions, wrong: false }),
  };
}

export function expandLaneInPlace(state, key, {
  nodes = [],
  links = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const current = { ...emptySwimLaneState(), ...state, sizes: { ...(state?.sizes || {}) }, snapshots: { ...(state?.snapshots || {}) } };
  const collapsed = closedSet(current.collapsed);
  if (!collapsed.has(key)) return { ok: false, reason: 'lane is not collapsed', state: current };
  collapsed.delete(key);
  const snap = current.snapshots?.[key] || {};
  const next = {
    ...current,
    collapsed: [...collapsed].sort(),
    snapshots: { ...current.snapshots },
    sizes: { ...current.sizes },
  };
  delete next.snapshots[key];
  if (snap.size) next.sizes[key] = snap.size;
  if (wrong) {
    const nextPositions = clonePositions(positions);
    delete nextPositions[laneSummaryId(key)];
    for (const [id, point] of Object.entries(snap.memberPositions || {})) nextPositions[id] = { ...point };
    for (const id of Object.keys(nextPositions)) {
      if ((snap.memberPositions || {})[id]) continue;
      nextPositions[id] = { x: nextPositions[id].x + 25, y: nextPositions[id].y };
    }
    return {
      ok: true,
      state: next,
      positions: nextPositions,
      view: swimLaneView(next, { nodes, links, positions: nextPositions, wrong: true }),
    };
  }
  const relaid = layoutSwimLanes(nodes, links, { ...next, wrong: false });
  return {
    ok: true,
    state: next,
    positions: relaid.positions,
    bands: relaid.bands,
    view: swimLaneView(next, { nodes, links, positions: relaid.positions, wrong: false }),
  };
}

export function clampNodePosition(point, node, band, orientation = 'horizontal') {
  return clampNodeToLane(point, nodeSize(node), band, orientation);
}

export { HEADER as LANE_HEADER, PAD as LANE_PAD, MIN_BREADTH as LANE_MIN_BREADTH, COLLAPSED_BREADTH };
