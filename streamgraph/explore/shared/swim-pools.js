// Pools and lane groups for the Explore drawing (analytical-plan item 23).
// Several swim lanes can sit inside a named pool for process-style drawings.
// Pools stay off by default. Nested containers can live inside a lane, with or
// without pools. Cross-pool links reuse the supernode meta-edge combiner.
// Written in this repo. No third-party pool or swim-lane code is copied.

import { buildContainmentForest } from './container-nodes.js';
import { buildMetaEdges, supernodeCentre } from './supernodes.js';
import {
  COLLAPSED_BREADTH, LANE_HEADER, LANE_PAD, UNASSIGNED_LANE,
  assignNodesToLanes, emptySwimLaneState, isLaneMetaEdgeId, isLaneSummaryId,
  fitContainersInLaneContent, layoutSwimLanes, nodeInsideLane, swimLaneView,
} from './swim-lanes.js';
import {
  attachRegionGeometry, isWrongLayoutLabelsImpl, regionGeometry,
} from './layout-labels.js';

const WRONG = typeof process !== 'undefined' && process.env?.SWIM_POOLS_IMPL === 'wrong';

export const UNASSIGNED_POOL = 'Unassigned';
export const POOL_SUMMARY_PREFIX = 'sp:';
export const POOL_META_PREFIX = 'pm:';
export const POOL_RAIL = 40;
export const POOL_HEADER = 28;
export const POOL_GAP = 16;
export const POOL_PAD = 16;

const SHOP_POOLS = [
  { id: 'Demand', label: 'Demand', lanes: ['Customer', 'Order'] },
  { id: 'Catalog & Fulfillment', label: 'Catalog & Fulfillment', lanes: ['Category', 'Product', 'Warehouse'] },
];
const GEO_POOLS = [
  { id: 'Events', label: 'Events', lanes: ['Earthquake'] },
  { id: 'Geography', label: 'Geography', lanes: ['Place', 'Country'] },
];
const FIBO_POOLS = [
  { id: 'Parties', label: 'Parties', lanes: ['LegalEntity', 'Person', 'Organization'] },
  { id: 'Holdings', label: 'Holdings', lanes: ['Branch', 'Account', 'Security', 'Loan'] },
];

const POOL_FILLS = [
  'rgba(30,64,110,0.08)',
  'rgba(22,101,82,0.08)',
  'rgba(120,72,32,0.08)',
  'rgba(88,56,130,0.08)',
];
const POOL_STROKES = ['#1E406E', '#166552', '#784820', '#583882'];

export function isWrongSwimPoolImpl(wrong = WRONG) {
  return !!wrong;
}

export function isPoolSummaryId(id) {
  return String(id || '').startsWith(POOL_SUMMARY_PREFIX);
}

export function isPoolMetaEdgeId(id) {
  return String(id || '').startsWith(POOL_META_PREFIX);
}

export function poolSummaryId(key) {
  return `${POOL_SUMMARY_PREFIX}${key}`;
}

export function poolKeyFromSummary(id) {
  const raw = String(id || '');
  return isPoolSummaryId(raw) ? raw.slice(POOL_SUMMARY_PREFIX.length) : raw;
}

function nodeProps(node) {
  return node?.properties || node?.props || {};
}

function closedSet(values) {
  if (values instanceof Set) return values;
  return new Set(values || []);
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

function categoricalValue(value) {
  if (value == null || value === '') return null;
  if (typeof value === 'object') return null;
  return String(value);
}

function poolStyle(index) {
  const i = Math.abs(index) % POOL_FILLS.length;
  return { fill: POOL_FILLS[i], stroke: POOL_STROKES[i] };
}

function typesOf(nodes = []) {
  return new Set(nodes.map(node => node?.type).filter(Boolean));
}

export function detectPoolPreset(nodes = []) {
  const types = typesOf(nodes);
  if (['Customer', 'Order', 'Product'].every(type => types.has(type))) return 'shop';
  if (types.has('Earthquake') || (types.has('Country') && types.has('Place'))) return 'geo';
  if (types.has('LegalEntity') || types.has('Branch')) return 'fibo';
  return 'type';
}

function presetPools(name) {
  if (name === 'shop') return SHOP_POOLS.map(pool => ({ ...pool, lanes: [...pool.lanes] }));
  if (name === 'geo') return GEO_POOLS.map(pool => ({ ...pool, lanes: [...pool.lanes] }));
  if (name === 'fibo') return FIBO_POOLS.map(pool => ({ ...pool, lanes: [...pool.lanes] }));
  return [];
}

function majorityValue(nodes, field) {
  const counts = new Map();
  for (const node of nodes) {
    const raw = field === 'type' ? node?.type : (nodeProps(node)[field] ?? node?.[field]);
    const text = categoricalValue(raw);
    if (!text) continue;
    counts.set(text, (counts.get(text) || 0) + 1);
  }
  let best = null;
  let n = 0;
  for (const [value, count] of counts) {
    if (count > n) {
      best = value;
      n = count;
    }
  }
  return best;
}

function laneMembers(nodes, assignment, key) {
  return nodes.filter(node => assignment[node.id] === key);
}

/**
 * Build named pools for the current lanes. Manual lanePool assignments win.
 * Unmapped lanes go to Unassigned.
 */
export function resolvePools(laneKeys = [], {
  nodes = [],
  assignment = {},
  poolBy = 'auto',
  pools = [],
  lanePool = {},
  poolOrder = [],
  wrong = WRONG,
} = {}) {
  if (wrong) {
    return {
      pools: [{ id: 'all', label: 'all', lanes: [...laneKeys] }],
      poolOrder: ['all'],
      lanePool: Object.fromEntries(laneKeys.map(key => [key, 'all'])),
    };
  }
  const keys = [...new Set(laneKeys)];
  const presetName = !poolBy || poolBy === 'auto' ? detectPoolPreset(nodes) : poolBy;
  const preset = presetPools(presetName);
  const byId = new Map();
  const ensure = (id, label = id) => {
    if (!byId.has(id)) byId.set(id, { id, label, lanes: [] });
    return byId.get(id);
  };

  if (Array.isArray(pools) && pools.length) {
    for (const pool of pools) {
      if (!pool?.id) continue;
      ensure(pool.id, pool.label || pool.id);
    }
  } else if (preset.length) {
    for (const pool of preset) ensure(pool.id, pool.label);
  }

  const mapping = { ...(lanePool || {}) };
  for (const key of keys) {
    if (mapping[key] && (byId.has(mapping[key]) || mapping[key] === UNASSIGNED_POOL)) continue;
    let poolId = null;
    if (preset.length) {
      const hit = preset.find(pool => pool.lanes.includes(key));
      poolId = hit?.id || null;
    } else if (presetName && presetName !== 'type' && presetName !== 'shop' && presetName !== 'geo' && presetName !== 'fibo') {
      poolId = majorityValue(laneMembers(nodes, assignment, key), presetName);
    } else if (presetName === 'type') {
      poolId = key;
    }
    mapping[key] = poolId || UNASSIGNED_POOL;
  }

  for (const key of keys) {
    const poolId = mapping[key] || UNASSIGNED_POOL;
    ensure(poolId, poolId).lanes.push(key);
  }

  const present = [...byId.values()].filter(pool => pool.lanes.length);
  const ranked = [];
  for (const id of poolOrder || []) {
    const pool = present.find(entry => entry.id === id);
    if (pool && !ranked.includes(pool)) ranked.push(pool);
  }
  const rest = present.filter(pool => !ranked.includes(pool)).sort((a, b) => {
    if (a.id === UNASSIGNED_POOL) return 1;
    if (b.id === UNASSIGNED_POOL) return -1;
    return String(a.label).localeCompare(String(b.label));
  });
  const ordered = [...ranked, ...rest];
  return {
    pools: ordered,
    poolOrder: ordered.map(pool => pool.id),
    lanePool: mapping,
  };
}

export function laneOrderForPools(pools = [], laneOrder = []) {
  const ranked = [];
  for (const pool of pools) {
    const want = pool.lanes || [];
    const ordered = [];
    for (const key of laneOrder) {
      if (want.includes(key) && !ordered.includes(key)) ordered.push(key);
    }
    for (const key of want) {
      if (!ordered.includes(key)) ordered.push(key);
    }
    ranked.push(...ordered);
  }
  return ranked;
}

function unionBands(bands) {
  if (!bands.length) return { x: 0, y: 0, w: 40, h: 40 };
  const x = Math.min(...bands.map(band => band.x));
  const y = Math.min(...bands.map(band => band.y));
  const right = Math.max(...bands.map(band => band.x + band.w));
  const top = Math.max(...bands.map(band => band.y + band.h));
  return { x, y, w: right - x, h: top - y };
}

function poolGeometry(pool, orientation, wrong = false) {
  return regionGeometry({
    outer: { x: pool.x, y: pool.y, w: pool.w, h: pool.h },
    orientation,
    collapsed: !!pool.collapsed,
    kind: 'pool',
    yUp: true,
    headerSize: pool.collapsed ? COLLAPSED_BREADTH : (orientation === 'vertical' ? POOL_HEADER : POOL_RAIL),
    pad: POOL_PAD,
    wrong: wrong || isWrongLayoutLabelsImpl(),
  });
}

function decoratePoolBand(pool, orientation) {
  const geom = poolGeometry(pool, orientation);
  return attachRegionGeometry({
    ...pool,
    ...geom,
    header: POOL_HEADER,
    rail: orientation === 'horizontal' ? POOL_RAIL : 0,
    kind: 'pool',
    orientation,
    yUp: true,
  }, {
    orientation,
    kind: 'pool',
    yUp: true,
    collapsed: !!pool.collapsed,
    headerSize: pool.collapsed ? COLLAPSED_BREADTH : (orientation === 'vertical' ? POOL_HEADER : POOL_RAIL),
    pad: POOL_PAD,
  });
}

function decorateLaneAfterPool(band, orientation) {
  return attachRegionGeometry({ ...band, kind: 'lane', orientation, yUp: true }, {
    orientation,
    kind: 'lane',
    yUp: true,
    collapsed: !!band.collapsed,
  });
}

function shiftBand(band, dx, dy) {
  return { ...band, x: band.x + dx, y: band.y + dy };
}

function shiftPositions(positions, ids, dx, dy) {
  for (const id of ids) {
    if (!positions[id]) continue;
    positions[id] = { x: positions[id].x + dx, y: positions[id].y + dy };
  }
}

function laneNodeIds(band) {
  const ids = [...(band.members || [])];
  if (band.collapsed) ids.push(`sl:${band.key}`);
  return ids;
}

/**
 * Lay out lanes, then wrap them in pool bands. Horizontal pools get a left
 * header rail; vertical pools get a top header bar.
 */
export function layoutSwimPools(nodes = [], links = [], options = {}) {
  const wrong = options.wrong ?? WRONG;
  const orientation = options.orientation === 'vertical' ? 'vertical' : 'horizontal';
  const collapsedPools = closedSet(options.poolCollapsed);
  const base = layoutSwimLanes(nodes, links, { ...options, wrong: options.laneWrong ?? false });
  const resolved = resolvePools(base.order, {
    nodes,
    assignment: base.assignment,
    poolBy: options.poolBy || 'auto',
    pools: options.pools,
    lanePool: options.lanePool,
    poolOrder: options.poolOrder,
    wrong,
  });
  const groupedOrder = laneOrderForPools(resolved.pools, base.order);
  const laid = groupedOrder.join() === base.order.join()
    ? base
    : layoutSwimLanes(nodes, links, { ...options, order: groupedOrder, wrong: options.laneWrong ?? false });

  if (wrong) {
    const pools = resolved.pools.map((pool, index) => ({
      id: pool.id,
      key: pool.id,
      label: pool.label,
      x: 0,
      y: -index * 40 - 40,
      w: laid.bands[0]?.w || 200,
      h: 40,
      collapsed: collapsedPools.has(pool.id),
      lanes: [...pool.lanes],
      header: 0,
      rail: 0,
      ...poolStyle(index),
    }));
    return {
      ...laid,
      pools,
      poolBands: pools,
      poolOrder: resolved.poolOrder,
      lanePool: resolved.lanePool,
    };
  }

  const positions = { ...laid.positions };
  const bands = laid.bands.map(band => ({ ...band }));
  const poolBands = [];

  const labelsWrong = isWrongLayoutLabelsImpl();
  const railShift = labelsWrong ? 0 : POOL_RAIL + POOL_PAD;
  const headerShift = labelsWrong ? 0 : POOL_HEADER + POOL_PAD;

  if (orientation === 'horizontal') {
    for (const band of bands) {
      band.x += railShift;
      shiftPositions(positions, laneNodeIds(band), railShift, 0);
      band.w = Math.max(band.w, ...bands.map(item => item.w));
    }
    let extra = 0;
    for (const [index, pool] of resolved.pools.entries()) {
      const members = bands.filter(band => pool.lanes.includes(band.key));
      if (!members.length) continue;
      if (index > 0) extra += collapsedPools.size ? Math.max(POOL_GAP, 72) : POOL_GAP;
      if (extra) {
        for (const band of members) {
          band.y -= extra;
          shiftPositions(positions, laneNodeIds(band), 0, -extra);
        }
      }
      const box = unionBands(members);
      const collapsed = collapsedPools.has(pool.id);
      const poolBand = {
        id: pool.id,
        key: pool.id,
        label: pool.label,
        x: box.x - railShift,
        y: collapsed ? box.y + box.h - COLLAPSED_BREADTH : box.y - POOL_PAD,
        w: box.w + railShift + POOL_PAD,
        h: collapsed ? COLLAPSED_BREADTH : box.h + POOL_PAD * 2,
        collapsed,
        lanes: [...pool.lanes],
        count: members.reduce((sum, band) => sum + (band.count || 0), 0),
        header: POOL_HEADER,
        rail: POOL_RAIL,
        orientation,
        ...poolStyle(index),
      };
      if (collapsed) {
        poolBand.y = box.y + box.h - COLLAPSED_BREADTH;
        const dy = poolBand.y - box.y;
        if (dy) {
          for (const band of members) {
            band.y += dy;
            band.h = COLLAPSED_BREADTH;
            band.collapsed = true;
            shiftPositions(positions, laneNodeIds(band), 0, dy);
          }
        }
        const geom = poolGeometry(poolBand, orientation);
        positions[poolSummaryId(pool.id)] = { ...geom.summaryAnchor };
        extra += Math.max(0, box.h - COLLAPSED_BREADTH);
      }
      poolBands.push(poolBand);
    }
    if (collapsedPools.size && poolBands.length > 1) {
      const ordered = [...poolBands].sort((a, b) => (b.y + b.h) - (a.y + a.h));
      for (let i = 1; i < ordered.length; i++) {
        const above = ordered[i - 1];
        const below = ordered[i];
        const gap = above.y - (below.y + below.h);
        const want = 88;
        if (gap > want) {
          const dy = gap - want;
          below.y += dy;
          for (const band of bands.filter(item => below.lanes.includes(item.key))) {
            band.y += dy;
            shiftPositions(positions, laneNodeIds(band), 0, dy);
          }
          if (below.collapsed && positions[poolSummaryId(below.key)]) {
            positions[poolSummaryId(below.key)] = {
              x: positions[poolSummaryId(below.key)].x,
              y: positions[poolSummaryId(below.key)].y + dy,
            };
          }
        }
      }
    }
    const span = Math.max(...bands.map(band => band.x + band.w), ...poolBands.map(pool => pool.x + pool.w));
    for (const band of bands) band.w = span - band.x;
    for (const pool of poolBands) pool.w = span - pool.x;
  } else {
    for (const band of bands) {
      band.y -= headerShift;
      band.h += 0;
      shiftPositions(positions, laneNodeIds(band), 0, -headerShift);
    }
    let extra = 0;
    for (const [index, pool] of resolved.pools.entries()) {
      const members = bands.filter(band => pool.lanes.includes(band.key));
      if (!members.length) continue;
      if (index > 0) extra += POOL_GAP;
      if (extra) {
        for (const band of members) {
          band.x += extra;
          shiftPositions(positions, laneNodeIds(band), extra, 0);
        }
      }
      const box = unionBands(members);
      const collapsed = collapsedPools.has(pool.id);
      const poolBand = {
        id: pool.id,
        key: pool.id,
        label: pool.label,
        x: box.x,
        y: box.y,
        w: collapsed ? Math.max(148, box.w) : box.w,
        h: box.h + headerShift,
        collapsed,
        lanes: [...pool.lanes],
        count: members.reduce((sum, band) => sum + (band.count || 0), 0),
        header: POOL_HEADER,
        rail: 0,
        orientation,
        ...poolStyle(index),
      };
      poolBand.y = box.y;
      poolBand.h = box.h + headerShift;
      if (collapsed) {
        poolBand.h = Math.max(COLLAPSED_BREADTH, 148);
        const geom = poolGeometry(poolBand, orientation);
        positions[poolSummaryId(pool.id)] = { ...geom.summaryAnchor };
      }
      poolBands.push(poolBand);
    }
    const spanTop = Math.max(...poolBands.map(pool => pool.y + pool.h), 0);
    const spanBottom = Math.min(...poolBands.map(pool => pool.y), 0);
    for (const pool of poolBands) {
      if (pool.collapsed) continue;
      pool.y = spanBottom;
      pool.h = spanTop - spanBottom;
    }
    for (const band of bands) {
      const pool = poolBands.find(entry => entry.lanes.includes(band.key));
      if (pool?.collapsed) continue;
      band.y = spanBottom;
      band.h = (spanTop - headerShift) - spanBottom;
    }
  }

  const decoratedPools = poolBands.map(pool => decoratePoolBand(pool, orientation));
  const decoratedLanes = bands.map(band => decorateLaneAfterPool(band, orientation));
  const forest = options.forest || (options.containersOn ? buildContainmentForest(nodes, links) : null);
  fitContainersInLaneContent({
    bands: decoratedLanes.filter(band => !collapsedPools.has(
      resolved.lanePool?.[band.key] || decoratedPools.find(pool => (pool.lanes || []).includes(band.key))?.id,
    )),
    positions,
    nodes,
    forest,
    collapsedContainers: options.collapsedContainers || options.collapsedBoxes || [],
    orientation,
    viewScale: options.viewScale,
  });

  return {
    positions,
    bands: decoratedLanes,
    pools: decoratedPools,
    poolBands: decoratedPools,
    order: laid.order,
    assignment: laid.assignment,
    orientation,
    groupBy: laid.groupBy,
    poolOrder: resolved.poolOrder,
    lanePool: resolved.lanePool,
    poolBy: options.poolBy || 'auto',
  };
}

export function poolContainsLane(pool, lane) {
  if (!pool || !lane) return false;
  return lane.x >= pool.x - 0.5
    && lane.y >= pool.y - 0.5
    && lane.x + lane.w <= pool.x + pool.w + 0.5
    && lane.y + lane.h <= pool.y + pool.h + 0.5;
}

export function headersOverlap(pool, lane, orientation = 'horizontal') {
  if (!pool || !lane) return false;
  const poolGeom = pool.headerRect ? pool : poolGeometry(pool, orientation);
  const laneGeom = lane.headerRect ? lane : regionGeometry({
    outer: { x: lane.x, y: lane.y, w: lane.w, h: lane.h },
    orientation,
    kind: 'lane',
    collapsed: !!lane.collapsed,
    yUp: true,
  });
  const a = poolGeom.headerRect;
  const b = laneGeom.headerRect;
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function originalLinks(links = []) {
  return links.filter(link => (
    !isLaneMetaEdgeId(link.id) && !isPoolMetaEdgeId(link.id) && !link.meta && !link.laneMeta && !link.poolMeta
  ));
}

export function collapsedPoolGroups(nodes = [], state = {}, { wrong = WRONG } = {}) {
  const assigned = assignNodesToLanes(nodes, state.groupBy || 'type', { wrong: false, forest: state.forest || null });
  const resolved = resolvePools([...assigned.lanes.keys()], {
    nodes,
    assignment: assigned.byNode,
    poolBy: state.poolBy || 'auto',
    pools: state.pools,
    lanePool: state.lanePool,
    poolOrder: state.poolOrder,
    wrong: false,
  });
  const collapsed = closedSet(state.poolCollapsed);
  return [...collapsed].sort().map(key => {
    const pool = resolved.pools.find(entry => entry.id === key);
    const members = [];
    for (const lane of pool?.lanes || []) {
      for (const id of assigned.lanes.get(lane) || []) members.push(id);
    }
    return {
      id: poolSummaryId(key),
      key,
      members,
      count: members.length,
      label: `${key} · ${members.length} hidden`,
      lanes: [...(pool?.lanes || [])],
    };
  }).filter(group => group.count > 0 || wrong);
}

export function swimPoolView(state, {
  nodes = [],
  links = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const poolGroups = state?.poolsOn ? collapsedPoolGroups(nodes, state, { wrong }) : [];
  const hiddenByPool = new Set();
  for (const group of poolGroups) for (const member of group.members) hiddenByPool.add(member);
  const laneState = {
    ...emptySwimLaneState(),
    ...state,
    collapsed: (state.collapsed || []).filter(key => {
      const poolId = state.lanePool?.[key];
      return !(state.poolCollapsed || []).includes(poolId);
    }),
  };
  const laneView = swimLaneView(laneState, {
    nodes: nodes.filter(node => !hiddenByPool.has(node.id)),
    links,
    positions,
    wrong: false,
  });
  const visibleNodes = laneView.nodes.filter(node => !hiddenByPool.has(node.id) && !isPoolSummaryId(node.id));
  for (const group of poolGroups) {
    const snap = state?.poolSnapshots?.[group.key];
    const point = posOf(positions, group.id) || snap?.summaryPosition || supernodeCentre(group.members, positions);
    visibleNodes.push({
      id: group.id,
      label: group.label,
      type: 'SwimPool',
      poolSummary: true,
      hiddenCount: group.count,
      summaryOf: group.key,
      members: [...group.members],
      x: point.x,
      y: point.y,
    });
  }
  const built = buildMetaEdges(originalLinks(links), poolGroups, {
    wrong: false,
    prefix: POOL_META_PREFIX,
  });
  const hidden = new Set([...laneView.hiddenMembers, ...hiddenByPool]);
  const poolMeta = wrong ? [] : built.metaEdges.map(edge => ({ ...edge, poolMeta: true }));
  const collapsedPoolIds = new Set(state.poolCollapsed || []);
  const visibleLinks = [
    ...laneView.links.filter(link => {
      const source = link.source ?? link.s ?? link.fromId;
      const target = link.target ?? link.t ?? link.toId;
      if (hiddenByPool.has(source) || hiddenByPool.has(target)) return false;
      const lanePoolOf = id => {
        if (!isLaneSummaryId(id)) return null;
        return state.lanePool?.[String(id).slice(3)] || null;
      };
      if (collapsedPoolIds.has(lanePoolOf(source)) || collapsedPoolIds.has(lanePoolOf(target))) return false;
      const sourceOk = !hidden.has(source) || isLaneSummaryId(source);
      const targetOk = !hidden.has(target) || isLaneSummaryId(target);
      return sourceOk && targetOk;
    }),
    ...poolMeta,
  ];
  const viewPositions = {};
  for (const node of visibleNodes) {
    if (Number.isFinite(node.x) && Number.isFinite(node.y)) viewPositions[node.id] = { x: node.x, y: node.y };
  }
  return {
    nodes: visibleNodes,
    links: visibleLinks,
    hiddenMembers: [...hidden],
    internal: [...(laneView.internal || []), ...built.internal],
    metaEdges: [...(laneView.metaEdges || []), ...poolMeta],
    poolMetaEdges: poolMeta,
    groups: [...(laneView.groups || []), ...poolGroups],
    poolGroups,
    positions: viewPositions,
  };
}

export function collapsePoolInPlace(state, key, {
  nodes = [],
  links = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const current = {
    ...emptySwimLaneState(),
    ...state,
    sizes: { ...(state?.sizes || {}) },
    snapshots: { ...(state?.snapshots || {}) },
    poolSnapshots: { ...(state?.poolSnapshots || {}) },
    lanePool: { ...(state?.lanePool || {}) },
  };
  const groups = collapsedPoolGroups(nodes, { ...current, poolCollapsed: [key] }, { wrong: false });
  const group = groups.find(entry => entry.key === key);
  if (!group) return { ok: false, reason: 'unknown pool', state: current };
  const memberPositions = {};
  for (const id of group.members) {
    const point = posOf(positions, id);
    if (point) memberPositions[id] = point;
  }
  const summaryPosition = supernodeCentre(group.members, positions);
  const collapsed = closedSet(current.poolCollapsed);
  collapsed.add(key);
  const next = {
    ...current,
    poolCollapsed: [...collapsed].sort(),
    poolSnapshots: {
      ...current.poolSnapshots,
      [key]: { memberPositions, summaryPosition: { ...summaryPosition } },
    },
  };
  if (wrong) {
    const nextPositions = clonePositions(positions);
    nextPositions[poolSummaryId(key)] = { ...summaryPosition };
    return {
      ok: true,
      state: next,
      summaryId: poolSummaryId(key),
      positions: nextPositions,
      view: swimPoolView(next, { nodes, links, positions: nextPositions, wrong: true }),
    };
  }
  const relaid = layoutSwimPools(nodes, links, { ...next, poolsOn: true, wrong: false });
  return {
    ok: true,
    state: { ...next, lanePool: relaid.lanePool, poolOrder: relaid.poolOrder },
    summaryId: poolSummaryId(key),
    positions: relaid.positions,
    bands: relaid.bands,
    pools: relaid.poolBands,
    view: swimPoolView({ ...next, lanePool: relaid.lanePool }, { nodes, links, positions: relaid.positions, wrong: false }),
  };
}

export function expandPoolInPlace(state, key, {
  nodes = [],
  links = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const current = {
    ...emptySwimLaneState(),
    ...state,
    poolSnapshots: { ...(state?.poolSnapshots || {}) },
  };
  const collapsed = closedSet(current.poolCollapsed);
  if (!collapsed.has(key)) return { ok: false, reason: 'pool is not collapsed', state: current };
  collapsed.delete(key);
  const next = {
    ...current,
    poolCollapsed: [...collapsed].sort(),
    poolSnapshots: { ...current.poolSnapshots },
  };
  delete next.poolSnapshots[key];
  if (wrong) {
    return {
      ok: true,
      state: next,
      positions: clonePositions(positions),
      view: swimPoolView(next, { nodes, links, positions, wrong: true }),
    };
  }
  const relaid = layoutSwimPools(nodes, links, { ...next, poolsOn: true, wrong: false });
  return {
    ok: true,
    state: { ...next, lanePool: relaid.lanePool, poolOrder: relaid.poolOrder },
    positions: relaid.positions,
    bands: relaid.bands,
    pools: relaid.poolBands,
    view: swimPoolView({ ...next, lanePool: relaid.lanePool }, { nodes, links, positions: relaid.positions, wrong: false }),
  };
}

export function createPool(state, label) {
  const current = { ...emptySwimLaneState(), ...state, pools: [...(state?.pools || [])] };
  const name = String(label || '').trim() || `Pool ${current.pools.length + 1}`;
  if (current.pools.some(pool => pool.id === name)) return { ok: false, reason: 'pool exists', state: current };
  current.pools.push({ id: name, label: name, lanes: [] });
  current.poolOrder = [...(current.poolOrder || []), name];
  current.poolsOn = true;
  return { ok: true, state: current };
}

export function renamePool(state, key, label) {
  const current = { ...emptySwimLaneState(), ...state, pools: [...(state?.pools || [])], lanePool: { ...(state?.lanePool || {}) } };
  const name = String(label || '').trim();
  if (!name) return { ok: false, reason: 'empty name', state: current };
  const pools = current.pools.length ? current.pools : (current.poolOrder || []).map(id => ({ id, label: id, lanes: [] }));
  current.pools = pools.map(pool => (pool.id === key ? { ...pool, id: name, label: name } : pool));
  current.poolOrder = (current.poolOrder || []).map(id => (id === key ? name : id));
  for (const [lane, poolId] of Object.entries(current.lanePool)) {
    if (poolId === key) current.lanePool[lane] = name;
  }
  if (current.poolCollapsed) current.poolCollapsed = current.poolCollapsed.map(id => (id === key ? name : id));
  return { ok: true, state: current };
}

export function assignLaneToPool(state, laneKey, poolId) {
  const current = { ...emptySwimLaneState(), ...state, lanePool: { ...(state?.lanePool || {}) } };
  current.lanePool[laneKey] = poolId || UNASSIGNED_POOL;
  current.poolsOn = true;
  return { ok: true, state: current };
}

export function reorderPools(state, fromIndex, toIndex) {
  const current = { ...emptySwimLaneState(), ...state, poolOrder: [...(state?.poolOrder || [])] };
  const order = current.poolOrder;
  if (fromIndex < 0 || toIndex < 0 || fromIndex >= order.length || toIndex >= order.length || fromIndex === toIndex) {
    return { ok: false, reason: 'invalid pool move', state: current, order };
  }
  const [moved] = order.splice(fromIndex, 1);
  order.splice(toIndex, 0, moved);
  current.poolOrder = order;
  return { ok: true, state: current, order };
}

export function movePool(state, key, delta) {
  const order = [...(state?.poolOrder || [])];
  const from = order.indexOf(key);
  return reorderPools(state, from, from + delta);
}

export function ungroupPools(state) {
  return {
    ...emptySwimLaneState(),
    ...state,
    poolsOn: false,
    poolCollapsed: [],
  };
}

export { nodeInsideLane, LANE_HEADER, LANE_PAD };
