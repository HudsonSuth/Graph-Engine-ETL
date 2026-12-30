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

/**
 * Explore canvas at the 1600×960 screenshot viewport.
 * Sigma stage padding is 30 px, and fit-to-view stops zooming out at camera ratio 1.35.
 * Blocks keep a screen size, so a row can overlap here even when layout boxes do not.
 */
export const RENDER_VIEW = { width: 1094, height: 839, padding: 30, maxRatio: 1.35 };
/** Adjacent rendered blocks need this much clear space. A smaller gap counts as touching. */
export const RENDER_GAP_PX = 8;

/** Shrink a fitted row's type until the rendered blocks fit across the canvas. */
export function rowFitFont(nodes, fontSize, canvasWidth) {
  let font = Math.max(6, Math.round(fontSize) || 13);
  while (font > 6) {
    const width = nodes.reduce((sum, node) => sum + nodeBlockBox({ ...node, x: 0, y: 0, name: node.label || node.name || node.id, fontSize: font }, font).w + 8, 0);
    if (width <= canvasWidth) return font;
    font--;
  }
  return 6;
}

export function renderedFontSize(fontSize, viewScale) {
  const size = Number(fontSize) || 13;
  if (!(viewScale < 0.98)) return size;
  return Math.max(7, Math.round(size * Math.max(0.42, Math.min(1, viewScale * 1.6))));
}

function correctionRatio(view, graphW, graphH) {
  const viewportRatio = view.height / view.width;
  const graphRatio = graphH / graphW;
  if ((viewportRatio < 1 && graphRatio > 1) || (viewportRatio > 1 && graphRatio < 1)) return 1;
  return Math.min(Math.max(graphRatio, 1 / graphRatio), Math.max(1 / viewportRatio, viewportRatio));
}

/**
 * Pixels per layout unit after Sigma frames the node centres and Explore fits the camera.
 * The fit uses framed centre span × 1.4, clamped to the screenshot camera limit.
 */
export function fittedViewScale(nodes, positions, view = RENDER_VIEW) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const node of nodes) {
    const p = positions.get(node.id);
    if (!p) continue;
    x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y);
    x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y);
  }
  const graphW = x1 - x0, graphH = y1 - y0;
  if (!(graphW > 0) && !(graphH > 0)) return 1;
  const span = Math.max(graphW, graphH, 1);
  const framedW = (graphW || 0) / span;
  const framedH = (graphH || 0) / span;
  const ratio = Math.max(0.08, Math.min(view.maxRatio ?? 1.35, Math.max(framedW, framedH) * 1.4));
  const padding = view.padding ?? 30;
  const smallest = Math.min(view.width, view.height) - 2 * padding;
  const framedPx = smallest * correctionRatio(view, graphW || 1, graphH || 1) / ratio;
  return framedPx / span;
}

/** Screen boxes of the fitted drawing, using the same canvas, camera fit, and row font as Explore. */
export function renderedNodeBoxes(nodes, positions, view = RENDER_VIEW) {
  const scale = fittedViewScale(nodes, positions, view);
  // Explore scales hierarchy type from framed pixels per unit. That span stays well above 1,
  // so the fitted labels stay at the 13 px style size until a crowded row shrinks them.
  const rows = new Map();
  for (const node of nodes) {
    const y = (positions.get(node.id) || { y: 0 }).y.toFixed(2);
    if (!rows.has(y)) rows.set(y, []);
    rows.get(y).push(node);
  }
  const fontById = new Map();
  for (const row of rows.values()) {
    const baseFont = row[0]?.fontSize || 13;
    const font = rowFitFont(row, baseFont, view.width);
    for (const node of row) fontById.set(node.id, font);
  }
  const fitted = nodes.map(node => {
    const p = positions.get(node.id) || { x: 0, y: 0 };
    const fontSize = fontById.get(node.id) || node.fontSize || 13;
    const placed = {
      ...node,
      x: p.x * scale,
      y: p.y * scale,
      name: node.label || node.name || node.id,
      fontSize,
    };
    placed.block = nodeBlockBox(placed, fontSize);
    return placed;
  });
  for (const row of rows.values()) {
    const members = fitted.filter(node => row.some(item => item.id === node.id));
    const width = members.reduce((sum, node) => sum + node.block.w + 6, 0);
    if (width > view.width && members.length) {
      const shrink = Math.max(0.45, view.width / width);
      for (const node of members) node.block = { ...node.block, x: node.x - (node.block.w * shrink) / 2, w: node.block.w * shrink };
    }
  }
  return fitted;
}

/** Clear distance between two boxes. Negative means the boxes overlap. */
export function renderedBoxGap(a, b) {
  const dx = Math.max(0, Math.max(a.x - (b.x + b.w), b.x - (a.x + a.w)));
  const dy = Math.max(0, Math.max(a.y - (b.y + b.h), b.y - (a.y + a.h)));
  if (dx === 0 && dy === 0) {
    const ox = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
    const oy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
    return -Math.min(ox, oy);
  }
  return Math.hypot(dx, dy);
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
  // Layout boxes can miss the fitted drawing: the camera shrinks positions, but
  // each block keeps a screen size based on its label. A gap under 8 px counts,
  // because touching borders are overlaps in the screenshot.
  let renderedOverlaps = 0;
  if (placed.length && placed.length <= 800) {
    const rendered = renderedNodeBoxes(nodes, pos);
    for (let i = 0; i < rendered.length; i++) {
      for (let j = i + 1; j < rendered.length; j++) {
        if (renderedBoxGap(rendered[i].block, rendered[j].block) < RENDER_GAP_PX) renderedOverlaps++;
      }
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
    renderedOverlaps,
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
