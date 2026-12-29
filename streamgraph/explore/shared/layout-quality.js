// Pure-JS layout quality metrics for Explore drawings.
// Measures the laid-out nodes and the routed connectors: crossings, overlaps,
// row alignment, shared parent buses, edges through blocks, spacing, and aspect.
// No native addons and no third-party layout library.

import { nodeBlockBox, planGraphLabels, countLabelOverlaps, boxesOverlap } from './labels.js';
import { countDrawnCrossings, routeEdge } from './routing.js';

const ENV_WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_POLISH_IMPL === 'wrong';

function nodeId(link) {
  return {
    source: link.source ?? link.from ?? link.fromId,
    target: link.target ?? link.to ?? link.toId,
    type: link.type || '',
  };
}

function boxesOf(nodes, positions) {
  return nodes.map(node => {
    const p = positions.get(node.id) || { x: 0, y: 0 };
    const placed = {
      ...node,
      x: p.x,
      y: p.y,
      name: node.label || node.name || node.id,
      fontSize: node.fontSize || 13,
    };
    placed.block = node.block || nodeBlockBox(placed, placed.fontSize);
    return placed;
  });
}

function segmentHitsBox(p, q, box, pad = 0) {
  const x0 = box.x - pad, y0 = box.y - pad, x1 = box.x + box.w + pad, y1 = box.y + box.h + pad;
  if (Math.abs(p.y - q.y) < 1e-6) {
    if (p.y <= y0 || p.y >= y1) return false;
    return Math.max(p.x, q.x) > x0 && Math.min(p.x, q.x) < x1;
  }
  if (Math.abs(p.x - q.x) < 1e-6) {
    if (p.x <= x0 || p.x >= x1) return false;
    return Math.max(p.y, q.y) > y0 && Math.min(p.y, q.y) < y1;
  }
  return false;
}

function blockGap(a, b) {
  const dx = Math.max(0, Math.max(a.x - (b.x + b.w), b.x - (a.x + a.w)));
  const dy = Math.max(0, Math.max(a.y - (b.y + b.h), b.y - (a.y + a.h)));
  if (dx === 0 && dy === 0) return 0;
  return Math.hypot(dx, dy);
}

function drawingBox(placed) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const n of placed) {
    x0 = Math.min(x0, n.block.x);
    y0 = Math.min(y0, n.block.y);
    x1 = Math.max(x1, n.block.x + n.block.w);
    y1 = Math.max(y1, n.block.y + n.block.h);
  }
  if (x0 === Infinity) return { x0: 0, y0: 0, x1: 0, y1: 0, w: 0, h: 0 };
  return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
}

function layerKey(node, levels, orientation) {
  if (levels?.has(node.id)) return `L${levels.get(node.id)}`;
  const axis = orientation === 'left' || orientation === 'right' ? node.x : node.y;
  return `Y${axis.toFixed(3)}`;
}

function horizontalBusY(points) {
  if (!Array.isArray(points)) return null;
  for (let i = 1; i < points.length; i++) {
    if (Math.abs(points[i].y - points[i - 1].y) < 1e-6 && Math.abs(points[i].x - points[i - 1].x) > 1) {
      return points[i].y;
    }
  }
  return null;
}

function routeAll(placed, links, options) {
  const byId = new Map(placed.map(n => [n.id, n]));
  const obstacles = placed.map(n => n.block);
  const routes = [];
  for (const [i, raw] of links.entries()) {
    const link = nodeId(raw);
    const a = byId.get(link.source), b = byId.get(link.target);
    if (!a || !b || a.id === b.id) continue;
    const points = routeEdge({ x: a.x, y: a.y }, { x: b.x, y: b.y }, {
      routing: options.routing || 'orthogonal',
      layoutKind: options.layoutKind || 'hierarchy',
      orientation: options.orientation || 'down',
      sourceBox: a.block,
      targetBox: b.block,
      obstacles,
      sourceId: a.id,
      targetId: b.id,
      edgeType: link.type,
    });
    routes.push({ id: raw.id || `e${i}`, source: a.id, target: b.id, points });
  }
  return routes;
}

/**
 * Measure a drawing.
 * `positions` is a Map or object of id -> {x,y}.
 * `levels` is an optional Map of id -> layer index.
 * `routes` may be supplied; otherwise orthogonal hierarchy routes are planned.
 */
export function measureLayoutQuality({
  nodes = [],
  links = [],
  positions,
  routes = null,
  levels = null,
  labels = true,
  routing = 'orthogonal',
  layoutKind = 'hierarchy',
  orientation = 'down',
} = {}) {
  const pos = positions instanceof Map ? positions : new Map(Object.entries(positions || {}));
  const placed = boxesOf(nodes, pos);
  const planned = routes || routeAll(placed, links, { routing, layoutKind, orientation });
  const drawn = countDrawnCrossings(planned);

  let nodeOverlaps = 0, minSpacing = Infinity;
  for (let i = 0; i < placed.length; i++) {
    for (let j = i + 1; j < placed.length; j++) {
      if (boxesOverlap(placed[i].block, placed[j].block, 0)) nodeOverlaps++;
      minSpacing = Math.min(minSpacing, blockGap(placed[i].block, placed[j].block));
    }
  }

  const layers = new Map();
  for (const n of placed) {
    const key = layerKey(n, levels, orientation);
    if (!layers.has(key)) layers.set(key, []);
    layers.get(key).push(n);
  }
  const axis = orientation === 'left' || orientation === 'right' ? 'x' : 'y';
  let alignedLayers = 0, maxLayerSpread = 0, layerCount = 0;
  for (const group of layers.values()) {
    if (!group.length) continue;
    layerCount++;
    const vals = group.map(n => n[axis]);
    const spread = Math.max(...vals) - Math.min(...vals);
    maxLayerSpread = Math.max(maxLayerSpread, spread);
    // A wrapped layer is aligned when every sub-row shares one coordinate.
    const bands = new Map();
    for (const n of group) {
      const key = n[axis].toFixed(3);
      if (!bands.has(key)) bands.set(key, []);
      bands.get(key).push(n[axis]);
    }
    const subRowsAligned = [...bands.values()].every(band => Math.max(...band) - Math.min(...band) < 1e-3);
    if (subRowsAligned) alignedLayers++;
  }

  const children = new Map();
  const byId = new Map(placed.map(n => [n.id, n]));
  for (const raw of links) {
    const link = nodeId(raw);
    const a = byId.get(link.source), b = byId.get(link.target);
    if (!a || !b) continue;
    const parentFirst = orientation === 'up' || orientation === 'right' ? a[axis] < b[axis] - 4 : a[axis] > b[axis] + 4;
    if (!parentFirst) continue;
    if (!children.has(a.id)) children.set(a.id, []);
    children.get(a.id).push(b.id);
  }
  const routeByPair = new Map(planned.map(r => [`${r.source}->${r.target}`, r]));
  let parentsWithKids = 0, parentsSharedBus = 0;
  for (const [pid, kids] of children) {
    if (kids.length < 2) continue;
    parentsWithKids++;
    const buses = [];
    for (const kid of kids) {
      const route = routeByPair.get(`${pid}->${kid}`);
      const y = horizontalBusY(route?.points);
      if (y != null) buses.push(y);
    }
    const parent = byId.get(pid);
    const straight = kids.filter(kid => {
      const child = byId.get(kid);
      return parent && child && Math.abs(parent.x - child.x) < 1.5;
    });
    const bent = buses.filter((_, i) => !straight.includes(kids[i]));
    if (bent.length >= 2 && Math.max(...bent) - Math.min(...bent) < 1.5) parentsSharedBus++;
    else if (bent.length <= 1 && buses.length + straight.length >= 2) parentsSharedBus++;
    else if (kids.every(kid => {
      const child = byId.get(kid);
      return parent && child && Math.abs(parent.x - child.x) < 1.5;
    })) parentsSharedBus++;
  }

  let edgesThroughNodes = 0;
  for (const route of planned) {
    let hit = false;
    for (const n of placed) {
      if (n.id === route.source || n.id === route.target) continue;
      for (let i = 1; i < (route.points || []).length; i++) {
        if (segmentHitsBox(route.points[i - 1], route.points[i], n.block, 0)) { hit = true; break; }
      }
      if (hit) break;
    }
    if (hit) edgesThroughNodes++;
  }

  const box = drawingBox(placed);
  let labelOverlaps = 0, labelNodeOverlaps = 0, shownLabels = 0;
  if (labels && placed.length && placed.length <= 500) {
    // Measure in layout coordinates. Scaling positions without scaling block
    // sizes made every fitted FIBO label look overlapped.
    const viewNodes = placed.map(n => {
      const view = { id: n.id, x: n.x, y: n.y, r: 16, label: n.label || n.name || n.id, name: n.label || n.name || n.id, type: n.type, fontSize: 13, priority: 1 };
      view.block = n.block;
      return view;
    });
    const viewEdges = planned.map(route => ({
      id: route.id, x1: route.points[0].x, y1: route.points[0].y,
      x2: route.points.at(-1).x, y2: route.points.at(-1).y,
      points: route.points, label: '', fontSize: 11,
    }));
    const plan = planGraphLabels({ nodes: viewNodes, edges: viewEdges, blocks: true });
    labelOverlaps = countLabelOverlaps(plan);
    const shown = [...plan.nodes.values()].filter(r => r.show);
    shownLabels = shown.length;
    for (const rec of shown) {
      for (const n of viewNodes) {
        if (plan.nodes.get(n.id) === rec) continue;
        if (boxesOverlap(rec.box, n.block, 0)) labelNodeOverlaps++;
      }
    }
  }

  return {
    n: placed.length,
    e: planned.length,
    crossings: drawn.crossings,
    routeOverlaps: drawn.overlaps,
    sharedBuses: drawn.sharedBuses,
    nodeOverlaps,
    labelOverlaps,
    labelNodeOverlaps,
    shownLabels,
    layers: layerCount,
    alignedLayers,
    rowAlignment: layerCount ? alignedLayers / layerCount : 1,
    maxLayerSpread: +maxLayerSpread.toFixed(3),
    parentsWithKids,
    parentsSharedBus,
    busShare: parentsWithKids ? parentsSharedBus / parentsWithKids : 1,
    edgesThroughNodes,
    minSpacing: minSpacing === Infinity ? 0 : +minSpacing.toFixed(2),
    width: +box.w.toFixed(1),
    height: +box.h.toFixed(1),
    aspect: box.w > 0 ? +(box.h / box.w).toFixed(3) : 0,
    wrong: ENV_WRONG,
  };
}

export function layoutPolishWrong() {
  return ENV_WRONG;
}
