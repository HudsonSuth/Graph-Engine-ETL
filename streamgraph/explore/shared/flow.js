// Sankey-style weighted flow for the Explore linked view.
// Visible nodes sit in columns (layers). Bands between columns have thickness
// proportional to flow weight. Layers come from node type by default, or from
// community or a node property. Weight comes from a link property when one is
// present, otherwise from link count.
//
// Cycles: the group graph is condensed with Tarjan strongly connected
// components, then columns are ranked by longest path on that DAG. A band whose
// source column sits to the right of its target is a reverse (cycle) band and
// is drawn with a dashed centre line so the view still lays out.
// Same-layer links stay inside one column and are drawn as a side arc on that
// column; they do not create a new layer or break ranking.
//
// Written for this view from the usual Sankey / layered-graph description.
// No third-party Sankey or commercial toolkit code is copied here.

import { matrixCommunities } from './matrix.js';

const WRONG = typeof process !== 'undefined' && process.env?.FLOW_IMPL === 'wrong';

export const FLOW_GROUPINGS = ['type', 'community', 'property'];
export const PREFERRED_WEIGHT_PROPS = ['weight', 'qty', 'quantity', 'stock', 'count', 'value', 'amount', 'cost'];

const byLabelId = (a, b) => String(a.label || a.id).localeCompare(String(b.label || b.id)) || String(a.id).localeCompare(String(b.id));

function numeric(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function linkProps(link) {
  return link?.properties && typeof link.properties === 'object' ? link.properties : {};
}

/** Numeric property names found on the visible links. */
export function numericLinkProperties(links = []) {
  const names = new Set();
  for (const link of links) {
    const props = linkProps(link);
    for (const [key, value] of Object.entries(props)) {
      if (numeric(value) != null) names.add(key);
    }
    for (const key of PREFERRED_WEIGHT_PROPS) {
      if (numeric(link?.[key]) != null) names.add(key);
    }
  }
  return [...names].sort((a, b) => a.localeCompare(b));
}

/**
 * Pick the weight property. Prefer `weight`, then qty/quantity/stock/count/value/amount/cost.
 * Returns null when flow should use link count.
 */
export function detectWeightProperty(links = [], requested = 'auto') {
  if (WRONG) return null;
  if (requested === 'count' || requested === '') return null;
  const available = numericLinkProperties(links);
  if (requested && requested !== 'auto') return available.includes(requested) ? requested : (available[0] || null);
  for (const key of PREFERRED_WEIGHT_PROPS) {
    if (available.includes(key)) return key;
  }
  return available[0] || null;
}

/** Weight of one link. Missing or non-positive values count as 1 so the band still appears. */
export function linkFlowWeight(link, property) {
  if (WRONG || !property) return 1;
  const raw = linkProps(link)[property] ?? link?.[property];
  const n = numeric(raw);
  return n != null && n > 0 ? n : 1;
}

export function nodeGroupKey(node, grouping = 'type', { communities = null, property = '' } = {}) {
  if (WRONG) return 'all';
  if (grouping === 'community') {
    const value = communities?.[node.id];
    return value == null ? 'none' : String(value);
  }
  if (grouping === 'property') {
    const props = node?.properties && typeof node.properties === 'object' ? node.properties : {};
    const raw = property ? (props[property] ?? node?.[property]) : null;
    return raw == null || raw === '' ? '(none)' : String(raw);
  }
  return String(node?.type || node?.kind || '(none)');
}

export function nodePropertyNames(nodes = []) {
  const names = new Set();
  for (const node of nodes) {
    const props = node?.properties && typeof node.properties === 'object' ? node.properties : {};
    for (const [key, value] of Object.entries(props)) {
      if (value != null && typeof value !== 'object') names.add(key);
    }
  }
  return [...names].sort((a, b) => a.localeCompare(b));
}

function tarjanSccs(ids, outgoing) {
  let index = 0;
  const stack = [];
  const onStack = new Set();
  const indices = new Map();
  const low = new Map();
  const sccs = [];
  const strong = id => {
    indices.set(id, index);
    low.set(id, index);
    index += 1;
    stack.push(id);
    onStack.add(id);
    for (const next of outgoing.get(id) || []) {
      if (!indices.has(next)) {
        strong(next);
        low.set(id, Math.min(low.get(id), low.get(next)));
      } else if (onStack.has(next)) {
        low.set(id, Math.min(low.get(id), indices.get(next)));
      }
    }
    if (low.get(id) === indices.get(id)) {
      const group = [];
      let item;
      do {
        item = stack.pop();
        onStack.delete(item);
        group.push(item);
      } while (item !== id);
      sccs.push(group);
    }
  };
  for (const id of ids) if (!indices.has(id)) strong(id);
  return sccs;
}

/**
 * Rank groups left to right.
 * Cycles are handled by condensing strongly connected components, then taking
 * longest-path ranks on the DAG of components. Groups in one component share a
 * rank band and are ordered by name.
 */
export function rankFlowLayers(groupIds, groupEdges) {
  if (WRONG) return Object.fromEntries(groupIds.map(id => [id, 0]));
  const outgoing = new Map(groupIds.map(id => [id, []]));
  for (const edge of groupEdges) {
    if (!outgoing.has(edge.from) || !outgoing.has(edge.to) || edge.from === edge.to) continue;
    outgoing.get(edge.from).push(edge.to);
  }
  const sccs = tarjanSccs(groupIds, outgoing);
  const sccOf = new Map();
  sccs.forEach((group, i) => { for (const id of group) sccOf.set(id, i); });
  const sccOut = new Map(sccs.map((_, i) => [i, new Set()]));
  const indeg = new Map(sccs.map((_, i) => [i, 0]));
  for (const edge of groupEdges) {
    const a = sccOf.get(edge.from), b = sccOf.get(edge.to);
    if (a == null || b == null || a === b) continue;
    if (!sccOut.get(a).has(b)) {
      sccOut.get(a).add(b);
      indeg.set(b, indeg.get(b) + 1);
    }
  }
  const rank = new Map(sccs.map((_, i) => [i, 0]));
  const queue = [...indeg].filter(([, d]) => d === 0).map(([i]) => i);
  const seen = new Set(queue);
  while (queue.length) {
    const i = queue.shift();
    for (const j of sccOut.get(i)) {
      rank.set(j, Math.max(rank.get(j), rank.get(i) + 1));
      indeg.set(j, indeg.get(j) - 1);
      if (indeg.get(j) === 0 && !seen.has(j)) { seen.add(j); queue.push(j); }
    }
  }
  const ranks = {};
  for (const id of groupIds) ranks[id] = rank.get(sccOf.get(id)) ?? 0;
  return ranks;
}

function bezierPoint(x0, y0, x1, y1, t) {
  const mx = (x0 + x1) / 2;
  const u = 1 - t;
  const x = u * u * u * x0 + 3 * u * u * t * mx + 3 * u * t * t * mx + t * t * t * x1;
  const y = u * u * u * y0 + 3 * u * u * t * y0 + 3 * u * t * t * y1 + t * t * t * y1;
  return { x, y };
}

function distToBand(band, x, y) {
  let best = Infinity;
  for (let i = 0; i <= 24; i++) {
    const p = band.sameLayer
      ? sameLayerPoint(band, i / 24)
      : bezierPoint(band.x0, band.y0, band.x1, band.y1, i / 24);
    best = Math.min(best, Math.hypot(p.x - x, p.y - y));
  }
  return best;
}

function sameLayerPoint(band, t) {
  const cx = band.x0 + band.arc;
  const cy = (band.y0 + band.y1) / 2;
  const rx = Math.max(8, band.arc);
  const ry = Math.max(6, Math.abs(band.y1 - band.y0) / 2 + band.thickness / 2);
  const angle = -Math.PI / 2 + t * Math.PI;
  return { x: cx + Math.cos(angle) * rx * 0.15 + rx * 0.85, y: cy + Math.sin(angle) * ry };
}

/**
 * Build the layered flow model for the visible graph.
 * A wrong build puts every node in one column, ignores weights, and drops
 * reverse and same-layer bands.
 */
export function buildFlowModel(nodes = [], links = [], {
  grouping = 'type',
  property = '',
  weightProperty = 'auto',
  communities = null,
  seed = 1,
} = {}) {
  const groupMode = FLOW_GROUPINGS.includes(grouping) ? grouping : 'type';
  const membership = groupMode === 'community'
    ? (communities || matrixCommunities(nodes, links, seed))
    : null;
  const weightProp = detectWeightProperty(links, weightProperty);
  const groups = new Map();
  const nodeById = new Map();
  for (const node of nodes) {
    const key = nodeGroupKey(node, groupMode, { communities: membership, property });
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(node);
    nodeById.set(node.id, node);
  }
  for (const list of groups.values()) list.sort(byLabelId);

  const usableLinks = [];
  for (const link of links) {
    if (!nodeById.has(link.source) || !nodeById.has(link.target)) continue;
    usableLinks.push({
      ...link,
      weight: linkFlowWeight(link, weightProp),
    });
  }

  const groupEdges = [];
  const pairWeight = new Map();
  for (const link of usableLinks) {
    const from = nodeGroupKey(nodeById.get(link.source), groupMode, { communities: membership, property });
    const to = nodeGroupKey(nodeById.get(link.target), groupMode, { communities: membership, property });
    const key = `${from}\0${to}`;
    pairWeight.set(key, (pairWeight.get(key) || 0) + link.weight);
  }
  for (const [key, weight] of pairWeight) {
    const [from, to] = key.split('\0');
    groupEdges.push({ from, to, weight });
  }

  const groupIds = [...groups.keys()];
  const ranks = rankFlowLayers(groupIds, groupEdges);
  const columns = groupIds
    .map(id => ({
      id,
      label: groupMode === 'community' ? `Community ${id}` : id,
      rank: ranks[id] ?? 0,
      nodeIds: groups.get(id).map(node => node.id),
    }))
    .sort((a, b) => (a.rank - b.rank) || a.label.localeCompare(b.label));
  columns.forEach((column, index) => { column.index = index; });
  const columnOf = new Map();
  for (const column of columns) for (const id of column.nodeIds) columnOf.set(id, column.index);

  const inWeight = Object.fromEntries(nodes.map(node => [node.id, 0]));
  const outWeight = Object.fromEntries(nodes.map(node => [node.id, 0]));
  for (const link of usableLinks) {
    outWeight[link.source] += link.weight;
    inWeight[link.target] += link.weight;
  }

  const bands = [];
  let sameLayerCount = 0, reverseCount = 0, forwardCount = 0;
  for (const link of usableLinks) {
    if (WRONG && (columnOf.get(link.source) === columnOf.get(link.target) || columnOf.get(link.source) > columnOf.get(link.target))) continue;
    const fromCol = columnOf.get(link.source);
    const toCol = columnOf.get(link.target);
    const sameLayer = fromCol === toCol;
    const reverse = !sameLayer && fromCol > toCol;
    if (sameLayer) sameLayerCount += 1;
    else if (reverse) reverseCount += 1;
    else forwardCount += 1;
    bands.push({
      id: link.id,
      source: link.source,
      target: link.target,
      type: link.type || '',
      weight: link.weight,
      fromCol,
      toCol,
      sameLayer,
      reverse,
      directed: link.directed !== false,
    });
  }

  return {
    grouping: groupMode,
    property,
    weightProperty: weightProp,
    weightLabel: weightProp ? weightProp : 'link count',
    columns,
    nodes: nodes.map(node => ({
      ...node,
      group: nodeGroupKey(node, groupMode, { communities: membership, property }),
      column: columnOf.get(node.id),
      value: Math.max(inWeight[node.id] || 0, outWeight[node.id] || 0, 1),
      inWeight: inWeight[node.id] || 0,
      outWeight: outWeight[node.id] || 0,
    })),
    bands,
    links: usableLinks,
    stats: {
      nodes: nodes.length,
      links: usableLinks.length,
      columns: columns.length,
      sameLayer: sameLayerCount,
      reverse: reverseCount,
      forward: forwardCount,
      totalWeight: usableLinks.reduce((sum, link) => sum + link.weight, 0),
    },
    note: cycleNote(sameLayerCount, reverseCount),
  };
}

export function cycleNote(sameLayerCount, reverseCount) {
  const parts = [];
  if (reverseCount) parts.push(`${reverseCount} reverse band${reverseCount === 1 ? '' : 's'} from cycles (drawn dashed)`);
  if (sameLayerCount) parts.push(`${sameLayerCount} same-layer link${sameLayerCount === 1 ? '' : 's'} drawn as side arcs`);
  if (!parts.length) return 'Layers ranked left to right by flow. Cycles are condensed before ranking.';
  return `${parts.join('. ')}. Cycles are condensed into strongly connected components before ranking so a loop cannot break the columns.`;
}

/** Place columns, node blocks and band geometry into a viewport. */
export function layoutFlow(model, view = {}) {
  const viewW = Math.max(280, view.viewW || 520);
  const viewH = Math.max(180, view.viewH || 320);
  const padX = 72, padTop = 28, padBottom = 16;
  const columns = model.columns || [];
  const nCol = Math.max(1, columns.length);
  const colW = 16;
  const innerW = viewW - padX * 2;
  const gap = nCol === 1 ? 0 : (innerW - colW) / (nCol - 1);
  const nodeGap = 4;
  const blocks = [];
  const blockById = new Map();
  columns.forEach((column, i) => {
    const members = model.nodes.filter(node => node.column === column.index).sort(byLabelId);
    const total = members.reduce((sum, node) => sum + node.value, 0) || 1;
    const avail = Math.max(24, viewH - padTop - padBottom - nodeGap * Math.max(0, members.length - 1));
    let y = padTop;
    const x = padX + i * gap;
    column.x = x;
    column.y = padTop;
    column.w = colW;
    column.h = viewH - padTop - padBottom;
    for (const node of members) {
      const h = Math.max(6, (node.value / total) * avail);
      const block = {
        id: node.id,
        label: node.label || node.id,
        type: node.type || '',
        group: node.group,
        column: column.index,
        x, y, w: colW, h,
        value: node.value,
        color: node.color || '#1F5FD1',
      };
      blocks.push(block);
      blockById.set(node.id, block);
      y += h + nodeGap;
    }
  });

  const maxWeight = Math.max(1, ...model.bands.map(band => band.weight));
  const maxThick = 18;
  const placed = model.bands.map(band => {
    const source = blockById.get(band.source);
    const target = blockById.get(band.target);
    const thickness = Math.max(1.5, (band.weight / maxWeight) * maxThick);
    if (!source || !target) return { ...band, thickness, x0: 0, y0: 0, x1: 0, y1: 0 };
    if (band.sameLayer) {
      return {
        ...band,
        thickness,
        x0: source.x + source.w,
        y0: source.y + source.h / 2,
        x1: target.x + target.w,
        y1: target.y + target.h / 2,
        arc: 18 + thickness,
      };
    }
    const leftToRight = source.column <= target.column;
    return {
      ...band,
      thickness,
      x0: leftToRight ? source.x + source.w : source.x,
      y0: source.y + source.h / 2,
      x1: leftToRight ? target.x : target.x + target.w,
      y1: target.y + target.h / 2,
    };
  });

  return { viewW, viewH, columns, blocks, bands: placed, blockById, maxWeight };
}

/** Mark blocks and bands that match the drawing selection. A wrong build marks none. */
export function markFlowSelection(layout, selectedNodeIds = [], selectedLinkIds = []) {
  const selectedNodes = new Set(selectedNodeIds);
  const selectedLinks = new Set(selectedLinkIds);
  const blocks = (layout?.blocks || []).map(block => ({
    ...block,
    selected: WRONG ? false : selectedNodes.has(block.id),
  }));
  const bands = (layout?.bands || []).map(band => ({
    ...band,
    selected: WRONG ? false : (selectedLinks.has(band.id) || selectedNodes.has(band.source) || selectedNodes.has(band.target)),
  }));
  const columns = (layout?.columns || []).map(column => ({
    ...column,
    selected: WRONG ? false : column.nodeIds.some(id => selectedNodes.has(id)),
  }));
  return { blocks, bands, columns };
}

/**
 * What a flow click selects in the drawing.
 * A node block selects that node. A column header selects every node in the layer.
 * A band selects its link. A wrong build selects nothing.
 */
export function flowClickTarget(model, hit) {
  if (WRONG || !model || !hit) return { kind: 'none', nodeIds: [], linkIds: [] };
  if (hit.kind === 'block') {
    return hit.id ? { kind: 'node', nodeIds: [hit.id], linkIds: [] } : { kind: 'none', nodeIds: [], linkIds: [] };
  }
  if (hit.kind === 'column') {
    const column = model.columns.find(item => item.id === hit.id || item.index === hit.index);
    return column ? { kind: 'node', nodeIds: [...column.nodeIds], linkIds: [] } : { kind: 'none', nodeIds: [], linkIds: [] };
  }
  if (hit.kind === 'band') {
    return hit.id ? { kind: 'link', nodeIds: [], linkIds: [hit.id] } : { kind: 'none', nodeIds: [], linkIds: [] };
  }
  return { kind: 'none', nodeIds: [], linkIds: [] };
}

/** Hit-test a laid-out flow drawing. A wrong build hits nothing. */
export function flowHit(layout, x, y) {
  if (WRONG || !layout) return null;
  for (const column of layout.columns || []) {
    if (x >= column.x - 4 && x <= column.x + column.w + 4 && y >= 4 && y <= 24) {
      return { kind: 'column', id: column.id, index: column.index };
    }
  }
  for (const block of layout.blocks || []) {
    if (x >= block.x && x <= block.x + block.w && y >= block.y && y <= block.y + block.h) {
      return { kind: 'block', id: block.id };
    }
  }
  let best = null, bestD = Infinity;
  for (const band of layout.bands || []) {
    const d = distToBand(band, x, y);
    if (d <= band.thickness / 2 + 3 && d < bestD) {
      bestD = d;
      best = { kind: 'band', id: band.id };
    }
  }
  return best;
}

export function flowShowsAllLabels(count) {
  return count > 0 && count <= 48;
}
