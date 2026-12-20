// Embedding projection for the Explore linked view.
// Visible nodes are scattered with the same coordinates the embedding layout uses:
// embedGraph (Jaccard neighbourhood similarity, then classical MDS), then the
// layout's scale and stacked-node separation. The drawing keeps its own layout.
// Written for this view; no third-party scatter or embedding code is copied here.

import { embedGraph, scaleEmbedding, separateEmbeddingBoxes } from './embedding.js';

const WRONG = typeof process !== 'undefined' && process.env?.PROJECTION_IMPL === 'wrong';

function hashPoint(id) {
  let h = 2166136261;
  const text = String(id);
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return { x: (h >>> 0) % 1000, y: ((h >>> 8) % 1000) };
}

/**
 * Coordinates for the projection scatter.
 * These match the embedding layout: raw embedGraph positions, scaled, then
 * separated so stacked nodes stay distinct. A wrong build ignores the embedding.
 */
export function projectionCoordinates(nodes = [], links = [], { seed = 1234, wrong = WRONG } = {}) {
  if (wrong) {
    const pos = new Map();
    for (const node of nodes) pos.set(node.id, hashPoint(node.id));
    return pos;
  }
  const pos = scaleEmbedding(embedGraph(nodes, links, { seed }), 24);
  separateEmbeddingBoxes(pos, nodes);
  return pos;
}

/** Fit embedding coordinates into a viewport, keeping aspect ratio. */
export function projectionScreenPoints(coords, nodes = [], view = {}) {
  const viewW = Math.max(1, view.viewW || 320);
  const viewH = Math.max(1, view.viewH || 240);
  const pad = view.pad ?? 28;
  const points = [];
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const node of nodes) {
    const p = coords.get(node.id);
    if (!p) continue;
    x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x);
    y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y);
    points.push({
      id: node.id,
      label: node.label || node.id,
      type: node.type || '',
      color: node.color || '#1F5FD1',
      x: p.x,
      y: p.y,
    });
  }
  if (!points.length) return [];
  const spanX = Math.max(1e-6, x1 - x0);
  const spanY = Math.max(1e-6, y1 - y0);
  const scale = Math.min((viewW - pad * 2) / spanX, (viewH - pad * 2) / spanY);
  const midX = (x0 + x1) / 2, midY = (y0 + y1) / 2;
  const radius = points.length > 80 ? 3.5 : points.length > 48 ? 4.5 : 6;
  return points.map(point => ({
    ...point,
    sx: viewW / 2 + (point.x - midX) * scale,
    sy: viewH / 2 - (point.y - midY) * scale,
    r: radius,
  }));
}

/** Mark projection points that match the drawing selection. A wrong build marks none. */
export function markProjectionSelection(points = [], selectedIds = [], wrong = WRONG) {
  const selected = new Set(selectedIds);
  return points.map(point => ({ ...point, selected: wrong ? false : selected.has(point.id) }));
}

/** Nearest point under a click. A wrong build hits nothing. */
export function projectionHit(points = [], x, y, wrong = WRONG) {
  if (wrong) return null;
  let best = null, bestD = Infinity;
  for (const point of points) {
    const d = Math.hypot(point.sx - x, point.sy - y);
    const reach = Math.max(10, (point.r || 6) + 5);
    if (d <= reach && d < bestD) { best = point; bestD = d; }
  }
  return best;
}

/** Points whose centres fall inside a brush rectangle. A wrong build selects none. */
export function projectionBrush(points = [], rect = {}, wrong = WRONG) {
  if (wrong) return [];
  const x0 = Math.min(rect.x0, rect.x1), x1 = Math.max(rect.x0, rect.x1);
  const y0 = Math.min(rect.y0, rect.y1), y1 = Math.max(rect.y0, rect.y1);
  return points.filter(point => point.sx >= x0 && point.sx <= x1 && point.sy >= y0 && point.sy <= y1).map(point => point.id);
}

/** Show every label when the scatter is small enough to read. */
export function projectionShowsAllLabels(count) {
  return count > 0 && count <= 48;
}

function boxesOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

/**
 * Place labels beside points. Selected and hovered labels always show.
 * When the scatter is dense, other labels stay hidden until hover or selection.
 */
export function projectionLabelPlan(points = [], { showAll = projectionShowsAllLabels(points.length), hoveredId = null, viewW = 320, viewH = 240 } = {}) {
  const labels = [];
  const placed = [];
  const ordered = [...points].sort((a, b) => Number(b.selected) - Number(a.selected) || (a.id === hoveredId ? -1 : b.id === hoveredId ? 1 : 0) || a.id.localeCompare(b.id));
  for (const point of ordered) {
    const force = point.selected || point.id === hoveredId;
    if (!showAll && !force) continue;
    const text = String(point.label || point.id);
    const w = Math.min(140, Math.max(24, text.length * 6.2));
    const h = 14;
    const candidates = [
      { x: point.sx + point.r + 4, y: point.sy - h / 2 },
      { x: point.sx - point.r - 4 - w, y: point.sy - h / 2 },
      { x: point.sx - w / 2, y: point.sy - point.r - 4 - h },
      { x: point.sx - w / 2, y: point.sy + point.r + 4 },
      { x: point.sx + point.r + 4, y: point.sy - h - 2 },
      { x: point.sx + point.r + 4, y: point.sy + 2 },
      { x: point.sx - point.r - 4 - w, y: point.sy - h - 2 },
      { x: point.sx - point.r - 4 - w, y: point.sy + 2 },
      { x: point.sx + point.r + 10, y: point.sy - h / 2 },
      { x: point.sx - point.r - 10 - w, y: point.sy - h / 2 },
    ];
    let chosen = null;
    for (const candidate of candidates) {
      const box = { ...candidate, w, h };
      if (box.x < 2 || box.y < 2 || box.x + box.w > viewW - 2 || box.y + box.h > viewH - 2) continue;
      if (!force && placed.some(other => boxesOverlap(box, other))) continue;
      chosen = box;
      break;
    }
    if (!chosen && force) chosen = { x: Math.max(2, Math.min(viewW - w - 2, point.sx + point.r + 4)), y: Math.max(2, Math.min(viewH - h - 2, point.sy - h / 2)), w, h };
    if (!chosen) continue;
    placed.push(chosen);
    labels.push({ id: point.id, text, ...chosen, selected: !!point.selected, hovered: point.id === hoveredId });
  }
  return labels;
}

/** Build the scatter the view draws: embedding coordinates, screen points, selection marks, labels. */
export function buildProjection(nodes = [], links = [], view = {}, { seed = 1234, selectedIds = [], hoveredId = null, wrong = WRONG } = {}) {
  const coords = projectionCoordinates(nodes, links, { seed, wrong });
  const screen = projectionScreenPoints(coords, nodes, view);
  const points = markProjectionSelection(screen, selectedIds, wrong);
  const labels = projectionLabelPlan(points, {
    showAll: projectionShowsAllLabels(points.length),
    hoveredId,
    viewW: view.viewW,
    viewH: view.viewH,
  });
  return { coords, points, labels, showAllLabels: projectionShowsAllLabels(points.length) };
}
