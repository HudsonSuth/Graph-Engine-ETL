// Level-of-detail row summaries for Explore hierarchy drawings.
// When a row cannot keep an 8 px gap and a readable label at the current camera
// scale, only the overflow folds away: as many real nodes as fit stay visible,
// and each parent's remainder becomes one "+N more" summary on the shared bus.
// Boundary links rewire with aggregated counts. Zooming in expands summaries;
// zooming out collapses them again, with hysteresis so the drawing does not flicker.
// Written in this repo. No third-party grouping code is copied.

import { MIN_LABEL_PX, nodeBlockBox } from './labels.js';
import { RENDER_GAP_PX, RENDER_VIEW, fittedViewScale, renderedBoxGap } from './layout-quality.js';
import { computeLayout, hierarchyLevels, layoutOptions } from './layouts.js';
import { buildMetaEdges } from './supernodes.js';

const WRONG = typeof process !== 'undefined' && process.env?.ROW_SUMMARY_IMPL === 'wrong';

export const ROW_SUMMARY_PREFIX = 'rs:';
export const ROW_SUMMARY_META_PREFIX = 'rm:';
export const READABLE_LABEL_PX = MIN_LABEL_PX;
export const ROW_SUMMARY_HYSTERESIS = 0.15;

let layoutCalls = 0;

export function rowSummaryLayoutCalls() {
  return layoutCalls;
}

export function resetRowSummaryLayoutCalls() {
  layoutCalls = 0;
}

function noteLayoutCall() {
  layoutCalls += 1;
}

export function isWrongRowSummaryImpl(wrong = WRONG) {
  return !!wrong;
}

export function isRowSummaryId(id) {
  return String(id || '').startsWith(ROW_SUMMARY_PREFIX);
}

export function isRowSummaryMetaEdgeId(id) {
  return String(id || '').startsWith(ROW_SUMMARY_META_PREFIX);
}

export function emptyRowSummaryState() {
  return {
    enabled: true,
    collapsed: [],
    pinnedOpen: [],
    groups: [],
  };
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

function asPositionMap(positions) {
  if (positions instanceof Map) return positions;
  const map = new Map();
  for (const [id, raw] of Object.entries(positions || {})) {
    const point = posOf({ [id]: raw }, id);
    if (point) map.set(id, point);
  }
  return map;
}

function linkEnds(link) {
  return {
    source: link.source ?? link.s ?? link.fromId ?? link.from,
    target: link.target ?? link.t ?? link.toId ?? link.to,
    type: link.type || '',
  };
}

function allowedSet(nodes, allowedIds) {
  if (!allowedIds) return new Set(nodes.map(node => node.id));
  return allowedIds instanceof Set ? allowedIds : new Set(allowedIds);
}

function nodeMap(nodes) {
  return Object.fromEntries((nodes || []).map(node => [node.id, node]));
}

function typeBreakdown(members, nodesById) {
  const counts = new Map();
  for (const id of members) {
    const type = nodesById[id]?.type || 'node';
    counts.set(type, (counts.get(type) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

export function rowSummaryLabel({ kind, members = [], parentLabel = '', nodesById = {} } = {}) {
  const count = members.length;
  const types = typeBreakdown(members, nodesById);
  if (kind === 'parent') {
    const head = `${count} children of ${parentLabel || 'parent'}`;
    if (types.length <= 1) return head;
    return `${head} · ${types.map(([type, n]) => `${n} ${type}`).join(', ')}`;
  }
  if (kind === 'overflow') {
    if (types.length === 1) return `+${count} ${types[0][0]}`;
    return `+${count} more`;
  }
  if (types.length === 1) return `+${count} ${types[0][0]}`;
  return `+${count} more`;
}

export function isDataNodeId(id) {
  return !isRowSummaryId(id);
}

export function isDataLinkId(id) {
  return !isRowSummaryMetaEdgeId(id);
}

/** Footer, legend, analytics, and export counts use the real graph only. */
export function realGraphCounts(nodes = [], links = []) {
  const dataNodes = nodes.filter(node => isDataNodeId(node.id || node) && !node.rowSummary && !node.supernode);
  const dataIds = new Set(dataNodes.map(node => node.id || node));
  const dataLinks = links.filter(link => {
    const id = link.id || link;
    if (!isDataLinkId(id) || link.rowSummaryMeta || link.meta) return false;
    const ends = typeof link === 'object' ? linkEnds(link) : null;
    if (!ends) return true;
    return dataIds.has(ends.source) && dataIds.has(ends.target);
  });
  return { nodes: dataNodes.length, links: dataLinks.length };
}

export function edgeEndpointsDrawn(edge, drawnIds) {
  const drawn = drawnIds instanceof Set ? drawnIds : new Set(drawnIds || []);
  const ends = linkEnds(edge);
  return drawn.has(ends.source) && drawn.has(ends.target);
}

function blockWidth(node, minLabelPx) {
  return nodeBlockBox({
    ...node,
    x: 0,
    y: 0,
    name: node.label || node.name || node.id,
    fontSize: minLabelPx,
  }, minLabelPx).w;
}

function degreeMap(nodes, links) {
  const degree = new Map(nodes.map(node => [node.id, 0]));
  for (const raw of links) {
    const link = linkEnds(raw);
    if (degree.has(link.source)) degree.set(link.source, degree.get(link.source) + 1);
    if (degree.has(link.target)) degree.set(link.target, degree.get(link.target) + 1);
  }
  return degree;
}

function rowBudget(view = RENDER_VIEW) {
  const width = view.width || RENDER_VIEW.width;
  const height = view.height || RENDER_VIEW.height;
  const padding = view.padding ?? RENDER_VIEW.padding ?? 30;
  // Fit-to-screen scales by the smaller canvas side, and boxes keep their
  // screen size, so a row has to fit that smaller span with the 8 px gap.
  return Math.max(320, Math.min(width, height) - 2 * padding - 24);
}

function neededWidthOf(nodes, minLabelPx, gap = RENDER_GAP_PX + 10) {
  // packVisibleHierarchyRows leaves the 8 px gap plus a 10 px label pad.
  return rowNeededWidth(nodes, minLabelPx, gap);
}

function screenBoxes(nodes, positions, cameraScale, fontSize) {
  const pos = asPositionMap(positions);
  return nodes.map(node => {
    const point = pos.get(node.id) || { x: 0, y: 0 };
    const placed = {
      ...node,
      x: point.x * cameraScale,
      y: point.y * cameraScale,
      name: node.label || node.name || node.id,
      fontSize,
    };
    placed.block = nodeBlockBox(placed, fontSize);
    return placed;
  });
}

export function rowNeededWidth(nodes, minLabelPx = READABLE_LABEL_PX, gap = RENDER_GAP_PX) {
  if (!nodes?.length) return 0;
  return nodes.reduce((sum, node, i) => {
    const box = nodeBlockBox({ ...node, x: 0, y: 0, name: node.label || node.name || node.id, fontSize: minLabelPx }, minLabelPx);
    return sum + box.w + (i ? gap : 0);
  }, 0);
}

/** True when every adjacent pair keeps the 8 px gap at this camera scale. */
export function rowFitsAtScale(nodes, positions, cameraScale, {
  view = RENDER_VIEW,
  minLabelPx = READABLE_LABEL_PX,
  gap = RENDER_GAP_PX,
} = {}) {
  if (!nodes?.length || nodes.length === 1) return true;
  const scale = Number(cameraScale) > 0 ? Number(cameraScale) : 1;
  const boxes = screenBoxes(nodes, positions, scale, minLabelPx).sort((a, b) => a.x - b.x || String(a.id).localeCompare(String(b.id)));
  for (let i = 1; i < boxes.length; i++) {
    if (renderedBoxGap(boxes[i - 1].block, boxes[i].block) < gap) return false;
  }
  return true;
}

function hierarchyParents(nodes, links, levels) {
  const inn = new Map(nodes.map(node => [node.id, []]));
  for (const raw of links) {
    const link = linkEnds(raw);
    if (!inn.has(link.target) || !inn.has(link.source)) continue;
    inn.get(link.target).push(link.source);
  }
  const parentOf = new Map();
  for (const node of nodes) {
    const parents = inn.get(node.id) || [];
    const level = levels.get(node.id);
    const primary = parents.find(id => levels.get(id) === level - 1) || parents[0] || null;
    parentOf.set(node.id, primary);
  }
  return parentOf;
}

function rowsOf(nodes, positions, levels, orientation = 'down') {
  const pos = asPositionMap(positions);
  const vertical = orientation !== 'left' && orientation !== 'right';
  const axis = vertical ? 'y' : 'x';
  const cross = vertical ? 'x' : 'y';
  const rows = new Map();
  for (const node of nodes) {
    const point = pos.get(node.id);
    if (!point) continue;
    // Wrapped ranks share a level but sit on different visual bands.
    const levelKey = levels?.has(node.id) ? `L${levels.get(node.id)}` : 'L?';
    const key = `${levelKey}:${point[axis].toFixed(2)}`;
    if (!rows.has(key)) rows.set(key, []);
    rows.get(key).push(node);
  }
  for (const row of rows.values()) {
    row.sort((a, b) => (pos.get(a.id)?.[cross] ?? 0) - (pos.get(b.id)?.[cross] ?? 0) || String(a.id).localeCompare(String(b.id)));
  }
  return rows;
}

function groupKey(kind, rowKey, token) {
  return `${kind}:${rowKey}:${token}`;
}

function makeGroup({ kind, rowKey, token, members, parentId, parentLabel, nodesById, level }) {
  const id = `${ROW_SUMMARY_PREFIX}${groupKey(kind, rowKey, token)}`;
  const sorted = [...members].sort();
  return {
    id,
    key: groupKey(kind, rowKey, token),
    kind,
    rowKey,
    level,
    parentId: parentId || null,
    members: sorted,
    count: sorted.length,
    label: rowSummaryLabel({ kind, members: sorted, parentLabel, nodesById }),
    type: kind === 'overflow' || kind === 'row' ? 'Summary' : (kind === 'parent' ? (nodesById[sorted[0]]?.type || 'Summary') : (token || 'Summary')),
  };
}

function visibleAfter(nodes, groups) {
  const hidden = new Set();
  for (const group of groups) for (const id of group.members) hidden.add(id);
  const visible = nodes.filter(node => !hidden.has(node.id));
  for (const group of groups) {
    visible.push({
      id: group.id,
      label: group.label,
      type: group.type,
      rowSummary: true,
      count: group.count,
    });
  }
  return visible;
}

/**
 * Plan overflow summaries for the current camera.
 * A row that can keep readable labels and an 8 px gap stays fully expanded.
 * A crowded row keeps as many real nodes as fit, preferring high-degree nodes
 * and parents of visible children, and folds only each parent's remainder.
 */
export function planRowSummaries({
  nodes = [],
  links = [],
  positions,
  levels = null,
  cameraScale = 1,
  view = RENDER_VIEW,
  minLabelPx = READABLE_LABEL_PX,
  enabled = true,
  pinnedOpen = [],
  collapsed = [],
  allowedIds = null,
  orientation = 'down',
  hysteresis = ROW_SUMMARY_HYSTERESIS,
  wrong = WRONG,
} = {}) {
  if (wrong || !enabled) return [];
  const allowed = allowedSet(nodes, allowedIds);
  const live = nodes.filter(node => allowed.has(node.id) && !isRowSummaryId(node.id));
  if (live.length < 2) return [];
  const pos = asPositionMap(positions);
  const levelMap = levels instanceof Map ? levels : new Map(Object.entries(levels || {}));
  if (!levelMap.size) {
    const computed = hierarchyLevels(live, links.map(link => {
      const ends = linkEnds(link);
      return { source: ends.source, target: ends.target };
    }), layoutOptions({ kind: 'hierarchy', orientation }), new Set(), new Map());
    for (const [id, level] of computed.level) levelMap.set(id, level);
  }
  const parentOf = hierarchyParents(live, links, levelMap);
  const childrenOf = new Map(live.map(node => [node.id, []]));
  for (const node of live) {
    const parentId = parentOf.get(node.id);
    if (parentId && childrenOf.has(parentId)) childrenOf.get(parentId).push(node.id);
  }
  const nodesById = nodeMap(live);
  const degrees = degreeMap(live, links);
  const pinned = closedSet(pinnedOpen);
  const wasCollapsed = closedSet(collapsed);
  const rows = new Map();
  for (const node of live) {
    const level = levelMap.get(node.id);
    const key = Number.isFinite(level) ? `L${level}` : 'L?';
    if (!rows.has(key)) rows.set(key, []);
    rows.get(key).push(node);
  }
  const vertical = orientation !== 'left' && orientation !== 'right';
  const cross = vertical ? 'x' : 'y';
  for (const row of rows.values()) {
    row.sort((a, b) => (pos.get(a.id)?.[cross] ?? 0) - (pos.get(b.id)?.[cross] ?? 0) || String(a.id).localeCompare(String(b.id)));
  }
  const groups = [];
  const kept = new Set();
  const budget = rowBudget(view);
  const fitScale = fittedViewScale(live, pos, view);
  const zoom = fitScale > 0 ? cameraScale / fitScale : 1;
  // Zooming in gives the row more screen room, so more real nodes can stay.
  const zoomBudget = budget * Math.max(1, zoom / (1 + hysteresis));
  const expandScale = cameraScale * (1 + hysteresis);
  const rowFits = (rowNodes, scale) => (
    neededWidthOf(rowNodes, minLabelPx) <= zoomBudget
    || rowFitsAtScale(rowNodes, pos, scale, { view, minLabelPx })
  );

  const orderedRows = [...rows.entries()].sort((a, b) => {
    const levelA = levelMap.get(a[1][0]?.id) ?? 0;
    const levelB = levelMap.get(b[1][0]?.id) ?? 0;
    return levelB - levelA || String(a[0]).localeCompare(String(b[0]));
  });

  for (const [rowKey, row] of orderedRows) {
    const rowWasCollapsed = [...wasCollapsed].some(key => String(key).includes(`:${rowKey}:`));
    const fitsNow = rowFits(row, cameraScale);
    const fitsExpanded = rowFits(row, expandScale);
    if (fitsNow && !(rowWasCollapsed && !fitsExpanded)) {
      for (const node of row) kept.add(node.id);
      continue;
    }
    if (rowWasCollapsed && fitsExpanded) {
      for (const node of row) kept.add(node.id);
      continue;
    }

    const locked = new Set();
    for (const node of row) {
      const kids = childrenOf.get(node.id) || [];
      if (kids.some(id => kept.has(id))) locked.add(node.id);
      if (groups.some(group => group.parentId === node.id || group.members.some(id => parentOf.get(id) === node.id))) locked.add(node.id);
    }

    const parentBuckets = new Map();
    for (const node of row) {
      const parentId = parentOf.get(node.id) || '';
      if (!parentBuckets.has(parentId)) parentBuckets.set(parentId, []);
      parentBuckets.get(parentId).push(node);
    }

    const hiddenByParent = new Map();
    const rowOverflow = new Set();
    const visibleNodes = () => {
      const shown = [];
      for (const node of row) {
        const parentId = parentOf.get(node.id) || '';
        const hidden = hiddenByParent.get(parentId);
        if (hidden?.has(node.id) || rowOverflow.has(node.id)) continue;
        shown.push(node);
      }
      for (const [parentId, hidden] of hiddenByParent) {
        if (hidden.size < 2) continue;
        const members = [...hidden];
        shown.push({
          id: `${ROW_SUMMARY_PREFIX}${groupKey('overflow', rowKey, parentId || 'root')}`,
          label: rowSummaryLabel({ kind: 'overflow', members, nodesById }),
          type: 'Summary',
          rowSummary: true,
        });
      }
      if (rowOverflow.size >= 2) {
        const members = [...rowOverflow];
        shown.push({
          id: `${ROW_SUMMARY_PREFIX}${groupKey('overflow', rowKey, 'more')}`,
          label: rowSummaryLabel({ kind: 'overflow', members, nodesById }),
          type: 'Summary',
          rowSummary: true,
        });
      }
      return shown;
    };

    const rank = (a, b) => (degrees.get(b.id) || 0) - (degrees.get(a.id) || 0) || String(a.id).localeCompare(String(b.id));

    // Fold the lowest-degree unlocked siblings until the visible row fits.
    let guard = 0;
    while (neededWidthOf(visibleNodes(), minLabelPx) > zoomBudget && guard < row.length + 4) {
      guard += 1;
      let folded = false;
      const candidates = [...parentBuckets.entries()]
        .map(([parentId, members]) => {
          const key = groupKey('overflow', rowKey, parentId || 'root');
          if (pinned.has(key) || pinned.has(`${ROW_SUMMARY_PREFIX}${key}`)) return null;
          const open = members.filter(node => !locked.has(node.id) && !hiddenByParent.get(parentId)?.has(node.id));
          if (open.length < 2 && !(hiddenByParent.get(parentId)?.size >= 1 && open.length >= 1)) return null;
          open.sort(rank);
          return { parentId, open };
        })
        .filter(Boolean)
        .sort((a, b) => b.open.length - a.open.length || String(a.parentId).localeCompare(String(b.parentId)));
      for (const candidate of candidates) {
        const hidden = hiddenByParent.get(candidate.parentId) || new Set();
        const victim = candidate.open[candidate.open.length - 1];
        if (!victim) continue;
        // Keep at least one real node from the parent group when the row can spare it.
        if (candidate.open.length === 1 && hidden.size === 0) continue;
        hidden.add(victim.id);
        hiddenByParent.set(candidate.parentId, hidden);
        folded = true;
        break;
      }
      if (!folded) break;
    }

    // Singleton children cannot form a parent summary. If the row is still
    // wider than the canvas, fold the lowest-degree unlocked leftovers into
    // one "+N more" so the kept real nodes still fit.
    if (neededWidthOf(visibleNodes(), minLabelPx) > zoomBudget) {
      const leftovers = row.filter(node => !locked.has(node.id) && !rowOverflow.has(node.id) && ![...hiddenByParent.values()].some(set => set.has(node.id)));
      leftovers.sort(rank);
      while (leftovers.length && neededWidthOf(visibleNodes(), minLabelPx) > zoomBudget) {
        const victim = leftovers.pop();
        rowOverflow.add(victim.id);
        // A one-node overflow is not a summary; keep folding until two fit in it
        // or the row is under budget with the node restored.
        if (rowOverflow.size === 1 && leftovers.length === 0) break;
      }
      if (rowOverflow.size === 1) {
        const only = [...rowOverflow][0];
        rowOverflow.delete(only);
      }
    }

    // Parent-group summaries can themselves overflow the row. Fold more
    // unlocked real nodes, then merge summaries, until the visible row fits.
    let tighten = 0;
    while (neededWidthOf(visibleNodes(), minLabelPx) > zoomBudget && tighten < row.length + 8) {
      tighten += 1;
      const unlocked = row.filter(node => !locked.has(node.id) && !rowOverflow.has(node.id) && ![...hiddenByParent.values()].some(set => set.has(node.id)));
      unlocked.sort(rank);
      if (unlocked.length) {
        rowOverflow.add(unlocked[unlocked.length - 1].id);
        continue;
      }
      const summaryParents = [...hiddenByParent.entries()].filter(([, hidden]) => hidden.size >= 2);
      if (summaryParents.length + (rowOverflow.size >= 2 ? 1 : 0) <= 1) break;
      summaryParents.sort((a, b) => a[1].size - b[1].size);
      const [, hidden] = summaryParents[0];
      for (const id of hidden) rowOverflow.add(id);
      hiddenByParent.delete(summaryParents[0][0]);
    }
    if (rowOverflow.size === 1) {
      const only = [...rowOverflow][0];
      rowOverflow.delete(only);
    }

    const hiddenIds = new Set();
    for (const [parentId, hidden] of hiddenByParent) {
      if (hidden.size < 2) continue;
      const members = [...hidden];
      for (const id of members) hiddenIds.add(id);
      groups.push(makeGroup({
        kind: 'overflow',
        rowKey,
        token: parentId || 'root',
        members,
        parentId: parentId || null,
        parentLabel: nodesById[parentId]?.label || parentId || 'root',
        nodesById,
        level: levelMap.get(members[0]),
      }));
    }
    if (rowOverflow.size >= 2) {
      const members = [...rowOverflow];
      for (const id of members) hiddenIds.add(id);
      groups.push(makeGroup({
        kind: 'overflow',
        rowKey,
        token: 'more',
        members,
        parentId: null,
        parentLabel: '',
        nodesById,
        level: levelMap.get(members[0]),
      }));
    }
    for (const node of row) {
      if (!hiddenIds.has(node.id)) kept.add(node.id);
    }
  }

  // If parents of the kept children still overflow their row, hide the
  // lowest-degree extra child and fold any parent that no longer has a
  // visible real child. Existing summaries absorb the newly hidden nodes.
  const hidden = new Set(groups.flatMap(group => group.members));
  const rowKeyOf = (id) => {
    const level = levelMap.get(id);
    return Number.isFinite(level) ? `L${level}` : 'L?';
  };
  const absorb = (id) => {
    hidden.add(id);
    kept.delete(id);
    const rowKey = rowKeyOf(id);
    const host = groups.find(group => group.rowKey === rowKey && group.members.length);
    if (host) {
      if (!host.members.includes(id)) host.members = [...host.members, id].sort();
      host.count = host.members.length;
      host.label = rowSummaryLabel({ kind: 'overflow', members: host.members, nodesById });
      return true;
    }
    const partner = live.find(node => rowKeyOf(node.id) === rowKey && node.id !== id && !hidden.has(node.id));
    if (!partner) {
      hidden.delete(id);
      kept.add(id);
      return false;
    }
    hidden.add(partner.id);
    kept.delete(partner.id);
    groups.push(makeGroup({
      kind: 'overflow', rowKey, token: 'more', members: [id, partner.id],
      parentId: null, parentLabel: '', nodesById, level: levelMap.get(id),
    }));
    return true;
  };
  const levelWidth = (level) => {
    const shown = live.filter(node => levelMap.get(node.id) === level && !hidden.has(node.id));
    for (const group of groups) {
      if ((levelMap.get(group.members[0]) ?? group.level) === level) shown.push(group);
    }
    return neededWidthOf(shown, minLabelPx);
  };
  const mergeLevelSummaries = (level) => {
    const rowGroups = groups.filter(group => (levelMap.get(group.members[0]) ?? group.level) === level);
    if (rowGroups.length < 2) return false;
    const members = [...new Set(rowGroups.flatMap(group => group.members))].sort();
    for (const group of rowGroups) groups.splice(groups.indexOf(group), 1);
    groups.push(makeGroup({
      kind: 'overflow', rowKey: `L${level}`, token: 'more', members,
      parentId: null, parentLabel: '', nodesById, level,
    }));
    return true;
  };
  const hideWithDescendants = (id) => {
    const stack = [id];
    const seen = new Set();
    let ok = true;
    while (stack.length) {
      const current = stack.pop();
      if (seen.has(current) || hidden.has(current)) continue;
      seen.add(current);
      if (!absorb(current)) ok = false;
      for (const child of childrenOf.get(current) || []) stack.push(child);
    }
    return ok;
  };
  for (let pass = 0; pass < live.length; pass++) {
    let changed = false;
    const levelsAsc = [...new Set([...levelMap.values()].filter(Number.isFinite))].sort((a, b) => a - b);
    for (const level of levelsAsc) {
      if (levelWidth(level) <= zoomBudget) continue;
      if (mergeLevelSummaries(level)) { changed = true; break; }
      const visible = live.filter(node => levelMap.get(node.id) === level && !hidden.has(node.id));
      const unlocked = visible.filter(node => !(childrenOf.get(node.id) || []).some(child => !hidden.has(child)));
      unlocked.sort((a, b) => (degrees.get(a.id) || 0) - (degrees.get(b.id) || 0) || String(a.id).localeCompare(String(b.id)));
      if (unlocked.length >= 1 && (groups.some(group => group.rowKey === `L${level}`) || unlocked.length >= 2)) {
        if (unlocked.length >= 2 && !groups.some(group => group.rowKey === `L${level}`)) {
          hidden.add(unlocked[0].id); hidden.add(unlocked[1].id);
          kept.delete(unlocked[0].id); kept.delete(unlocked[1].id);
          groups.push(makeGroup({
            kind: 'overflow', rowKey: `L${level}`, token: 'more', members: [unlocked[0].id, unlocked[1].id],
            parentId: null, parentLabel: '', nodesById, level,
          }));
          changed = true;
          break;
        }
        if (absorb(unlocked[0].id)) { changed = true; break; }
      }
      const childLevel = level + 1;
      const kids = live.filter(node => levelMap.get(node.id) === childLevel && !hidden.has(node.id));
      kids.sort((a, b) => (degrees.get(a.id) || 0) - (degrees.get(b.id) || 0) || String(a.id).localeCompare(String(b.id)));
      if (kids.length) {
        if (hideWithDescendants(kids[0].id)) { changed = true; break; }
      }
    }
    if (!changed) break;
  }
  // A visible child keeps its parent on the drawing.
  for (const node of live) {
    if (hidden.has(node.id)) continue;
    let parentId = parentOf.get(node.id);
    const seen = new Set();
    while (parentId && !seen.has(parentId)) {
      seen.add(parentId);
      if (hidden.has(parentId)) {
        hidden.delete(parentId);
        kept.add(parentId);
        for (const group of groups) {
          if (!group.members.includes(parentId)) continue;
          group.members = group.members.filter(member => member !== parentId);
          group.count = group.members.length;
          group.label = rowSummaryLabel({ kind: 'overflow', members: group.members, nodesById });
        }
      }
      parentId = parentOf.get(parentId);
    }
  }
  // Restoring parents can widen a row again. Fold overflow once more and
  // hide children whose parents no longer fit, without putting parents back.
  for (let pass = 0; pass < live.length; pass++) {
    let changed = false;
    const levelsAsc = [...new Set([...levelMap.values()].filter(Number.isFinite))].sort((a, b) => a - b);
    for (const level of levelsAsc) {
      if (levelWidth(level) <= zoomBudget) continue;
      if (mergeLevelSummaries(level)) { changed = true; break; }
      const visible = live.filter(node => levelMap.get(node.id) === level && !hidden.has(node.id));
      visible.sort((a, b) => (degrees.get(a.id) || 0) - (degrees.get(b.id) || 0) || String(a.id).localeCompare(String(b.id)));
      const victim = visible.find(node => !(childrenOf.get(node.id) || []).some(child => !hidden.has(child))) || visible[0];
      if (victim && hideWithDescendants(victim.id)) { changed = true; break; }
    }
    if (!changed) break;
  }
  for (const node of live) {
    if (hidden.has(node.id)) continue;
    const parentId = parentOf.get(node.id);
    if (parentId && hidden.has(parentId)) hideWithDescendants(node.id);
  }

  return groups.filter(group => group.members.filter(id => !hidden.has(id) ? false : true).length >= 2 || group.members.length >= 2)
    .map(group => {
      const members = group.members.filter(id => hidden.has(id));
      return { ...group, members, count: members.length, label: rowSummaryLabel({ kind: 'overflow', members, nodesById }) };
    })
    .filter(group => group.members.length >= 2)
    .sort((a, b) => a.id.localeCompare(b.id));
}

function originalLinks(links = []) {
  return links.filter(link => !isRowSummaryMetaEdgeId(link.id) && !link.rowSummaryMeta && !link.meta);
}

export function rowSummaryView(state, {
  nodes = [],
  links = [],
  positions = {},
  allowedIds = null,
  wrong = WRONG,
} = {}) {
  const allowed = allowedSet(nodes, allowedIds);
  const groups = (state?.groups || []).filter(group => group.members.every(id => allowed.has(id)) || group.members.some(id => allowed.has(id)))
    .map(group => {
      const members = group.members.filter(id => allowed.has(id));
      return { ...group, members, count: wrong ? 1 : members.length };
    })
    .filter(group => group.members.length >= 2);
  const hidden = new Set();
  for (const group of groups) for (const id of group.members) hidden.add(id);
  const pos = asPositionMap(positions);
  const visibleNodes = [];
  for (const node of nodes) {
    if (!allowed.has(node.id) || hidden.has(node.id) || isRowSummaryId(node.id)) continue;
    const point = pos.get(node.id);
    visibleNodes.push({ ...node, ...(point || {}) });
  }
  for (const group of groups) {
    const xs = [], ys = [];
    for (const id of group.members) {
      const point = pos.get(id);
      if (!point) continue;
      xs.push(point.x); ys.push(point.y);
    }
    const x = xs.length ? xs.reduce((s, v) => s + v, 0) / xs.length : 0;
    const y = ys.length ? ys.reduce((s, v) => s + v, 0) / ys.length : 0;
    visibleNodes.push({
      id: group.id,
      label: group.label,
      type: group.type || 'Summary',
      rowSummary: true,
      count: group.count,
      members: [...group.members],
      parentId: group.parentId,
      level: group.level,
      x,
      y,
    });
  }
  const liveGroups = groups.map(group => ({ id: group.id, members: group.members }));
  const built = buildMetaEdges(originalLinks(links).map(link => {
    const ends = linkEnds(link);
    return { ...link, source: ends.source, target: ends.target };
  }), liveGroups, { wrong: false, prefix: ROW_SUMMARY_META_PREFIX });
  const metaEdges = wrong ? [] : built.metaEdges.map(edge => ({ ...edge, rowSummaryMeta: true }));
  const visibleLinks = [
    ...built.kept.filter(link => {
      const ends = linkEnds(link);
      return !hidden.has(ends.source) && !hidden.has(ends.target) && allowed.has(ends.source) && allowed.has(ends.target);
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
    metaEdges,
    groups,
    positions: viewPositions,
  };
}

function layoutVisible(view, orientation = 'down', { levels = null, fullPositions = null } = {}) {
  if (!view.nodes.length) return new Map();
  const fullPos = asPositionMap(fullPositions);
  const levelMap = levels instanceof Map ? levels : new Map(Object.entries(levels || {}));
  const seeded = new Map();
  const vertical = orientation !== 'left' && orientation !== 'right';
  for (const node of view.nodes) {
    if (isRowSummaryId(node.id)) {
      const member = (node.members || [])[0];
      const level = node.level ?? levelMap.get(member) ?? 0;
      const origin = fullPos.get(member) || { x: node.x || 0, y: node.y || 0 };
      seeded.set(node.id, vertical ? { x: origin.x, y: -level * 160 } : { x: level * 160, y: origin.y });
    } else {
      const origin = fullPos.get(node.id) || { x: node.x || 0, y: node.y || 0 };
      const level = levelMap.get(node.id);
      if (Number.isFinite(level)) seeded.set(node.id, vertical ? { x: origin.x, y: -level * 160 } : { x: level * 160, y: origin.y });
      else seeded.set(node.id, { x: origin.x, y: origin.y });
    }
  }
  noteLayoutCall();
  return packVisibleHierarchyRows(view.nodes, seeded, orientation);
}

/** Re-pack only the rows that contain the changed nodes, leaving other buses still. */
export function packAffectedHierarchyRows(nodes, positions, changedIds, orientation = 'down', {
  minLabelPx = 13,
  gap = RENDER_GAP_PX,
} = {}) {
  const changed = changedIds instanceof Set ? changedIds : new Set(changedIds || []);
  const pos = asPositionMap(positions);
  if (!changed.size) return pos;
  noteLayoutCall();
  const vertical = orientation !== 'left' && orientation !== 'right';
  const axis = vertical ? 'y' : 'x';
  const cross = vertical ? 'x' : 'y';
  const affected = new Set();
  for (const node of nodes) {
    if (!changed.has(node.id)) continue;
    const point = pos.get(node.id);
    if (point) affected.add(point[axis].toFixed(2));
  }
  const rows = new Map();
  for (const node of nodes) {
    const point = pos.get(node.id);
    if (!point || !affected.has(point[axis].toFixed(2))) continue;
    const key = point[axis].toFixed(2);
    if (!rows.has(key)) rows.set(key, []);
    rows.get(key).push(node);
  }
  for (const row of rows.values()) {
    row.sort((a, b) => (pos.get(a.id)?.[cross] ?? 0) - (pos.get(b.id)?.[cross] ?? 0) || String(a.id).localeCompare(String(b.id)));
    const boxes = row.map(node => nodeBlockBox({
      ...node, x: 0, y: 0, name: node.label || node.name || node.id, fontSize: minLabelPx,
    }, minLabelPx));
    const width = boxes.reduce((sum, box, i) => sum + box.w + (i ? gap + 10 : 0), 0);
    let cursor = -width / 2;
    const axisValue = pos.get(row[0].id)?.[axis] ?? 0;
    row.forEach((node, i) => {
      const box = boxes[i];
      const next = { ...(pos.get(node.id) || { x: 0, y: 0 }) };
      next[cross] = cursor + box.w / 2;
      next[axis] = axisValue;
      pos.set(node.id, next);
      cursor += box.w + gap + 10;
    });
  }
  return pos;
}

export function layoutRowSummaryView(view, orientation = 'down', options = {}) {
  return layoutVisible(view, orientation, options);
}

/** Pack each hierarchy row so readable blocks keep an 8 px gap after fit-to-screen. */
export function packVisibleHierarchyRows(nodes, positions, orientation = 'down', {
  minLabelPx = 13,
  gap = RENDER_GAP_PX,
  view = RENDER_VIEW,
} = {}) {
  const pos = asPositionMap(positions);
  const vertical = orientation !== 'left' && orientation !== 'right';
  const cross = vertical ? 'x' : 'y';
  const axis = vertical ? 'y' : 'x';
  const rows = new Map();
  for (const node of nodes) {
    const point = pos.get(node.id);
    if (!point) continue;
    const key = point[axis].toFixed(2);
    if (!rows.has(key)) rows.set(key, []);
    rows.get(key).push(node);
  }
  const ordered = [...rows.entries()].sort((a, b) => Number(a[0]) - Number(b[0]));
  const packedRows = ordered.map(([, row]) => {
    row.sort((a, b) => (pos.get(a.id)?.[cross] ?? 0) - (pos.get(b.id)?.[cross] ?? 0) || String(a.id).localeCompare(String(b.id)));
    const boxes = row.map(node => nodeBlockBox({
      ...node, x: 0, y: 0, name: node.label || node.name || node.id, fontSize: minLabelPx,
    }, minLabelPx));
    const width = boxes.reduce((sum, box, i) => sum + box.w + (i ? gap + 10 : 0), 0);
    const height = Math.max(...boxes.map(box => box.h), 24);
    return { row, boxes, width, height };
  });
  let axisCursor = 0;
  for (const item of packedRows) {
    let cursor = -item.width / 2;
    item.row.forEach((node, i) => {
      const box = item.boxes[i];
      const centre = cursor + box.w / 2;
      const next = { ...(pos.get(node.id) || { x: 0, y: 0 }) };
      next[cross] = centre;
      next[axis] = axisCursor;
      pos.set(node.id, next);
      cursor += box.w + gap + 10;
    });
    axisCursor += item.height + 72;
  }
  if (vertical && orientation === 'up') {
    for (const [id, point] of pos) pos.set(id, { x: point.x, y: -point.y });
  }
  if (!vertical) {
    for (const [id, point] of pos) {
      pos.set(id, orientation === 'left' ? { x: -point.y, y: point.x } : { x: point.y, y: point.x });
    }
  }
  return pos;
}

function withGroups(state, groups, extra = {}) {
  return {
    enabled: state?.enabled !== false,
    collapsed: groups.map(group => group.key).sort(),
    pinnedOpen: [...closedSet(state?.pinnedOpen)].sort(),
    groups,
    ...extra,
  };
}

/**
 * Collapse or expand summaries for a camera scale, keeping pinned-open groups expanded.
 */
export function updateRowSummaryLod(state, options = {}) {
  const current = state || emptyRowSummaryState();
  if (current.enabled === false || options.enabled === false) {
    return { ...emptyRowSummaryState(), enabled: false, pinnedOpen: [...closedSet(current.pinnedOpen)] };
  }
  const groups = planRowSummaries({
    ...options,
    enabled: true,
    pinnedOpen: current.pinnedOpen,
    collapsed: current.collapsed,
  });
  return withGroups(current, groups);
}

export function expandRowSummary(state, summaryId, { pin = true } = {}) {
  const current = state || emptyRowSummaryState();
  const group = (current.groups || []).find(item => item.id === summaryId || item.key === summaryId);
  if (!group) return { ok: false, reason: 'unknown summary', state: current };
  const pinnedOpen = closedSet(current.pinnedOpen);
  if (pin) pinnedOpen.add(group.key);
  const groups = (current.groups || []).filter(item => item.key !== group.key);
  return {
    ok: true,
    group,
    state: {
      ...current,
      pinnedOpen: [...pinnedOpen].sort(),
      collapsed: groups.map(item => item.key).sort(),
      groups,
    },
  };
}

export function collapseRowSummary(state, summaryId) {
  const current = state || emptyRowSummaryState();
  const key = String(summaryId || '').startsWith(ROW_SUMMARY_PREFIX)
    ? String(summaryId).slice(ROW_SUMMARY_PREFIX.length)
    : String(summaryId || '');
  const pinnedOpen = closedSet(current.pinnedOpen);
  pinnedOpen.delete(key);
  pinnedOpen.delete(summaryId);
  return {
    ok: true,
    state: { ...current, pinnedOpen: [...pinnedOpen].sort() },
  };
}

export function revealHiddenMember(state, memberId) {
  const current = state || emptyRowSummaryState();
  const group = (current.groups || []).find(item => item.members.includes(memberId));
  if (!group) return { ok: false, reason: 'member is visible', state: current };
  return expandRowSummary(current, group.id, { pin: true });
}

export function summaryForMember(state, memberId) {
  return (state?.groups || []).find(group => group.members.includes(memberId)) || null;
}

/**
 * Fit-to-screen settle: plan summaries, relayout the visible drawing, and repeat
 * until the summary set is stable. Graphs whose rows already fit stay unchanged.
 */
export function settleRowSummaries({
  nodes = [],
  links = [],
  positions = null,
  levels = null,
  view = RENDER_VIEW,
  orientation = 'down',
  enabled = true,
  allowedIds = null,
  pinnedOpen = [],
  minLabelPx = READABLE_LABEL_PX,
  wrong = WRONG,
} = {}) {
  const liveNodes = nodes.filter(node => !isRowSummaryId(node.id));
  let pos = positions ? asPositionMap(positions) : (() => {
    noteLayoutCall();
    return computeLayout({
      nodes: liveNodes,
      links: links.map(link => {
        const ends = linkEnds(link);
        return { source: ends.source, target: ends.target, type: ends.type };
      }),
      options: { kind: 'hierarchy', incremental: false, orientation },
    });
  })();
  let levelMap = levels instanceof Map ? levels : null;
  if (!levelMap) {
    levelMap = hierarchyLevels(liveNodes, links.map(link => {
      const ends = linkEnds(link);
      return { source: ends.source, target: ends.target };
    }), layoutOptions({ kind: 'hierarchy', orientation }), new Set(), new Map()).level;
  }
  let state = { ...emptyRowSummaryState(), enabled: enabled !== false, pinnedOpen: [...closedSet(pinnedOpen)] };
  if (!state.enabled || wrong) {
    const view0 = rowSummaryView(state, { nodes: liveNodes, links, positions: pos, allowedIds, wrong });
    return { state, view: view0, positions: pos, levels: levelMap, cameraScale: fittedViewScale(liveNodes, pos, view) };
  }

  // Plan against the expanded drawing's fit scale. Fitting the summarized
  // drawing zooms the camera in, and that closer view must not immediately
  // expand the summaries again.
  const cameraScale = fittedViewScale(liveNodes, pos, view);
  state = updateRowSummaryLod(state, {
    nodes: liveNodes,
    links,
    positions: pos,
    levels: levelMap,
    cameraScale,
    view,
    minLabelPx,
    allowedIds,
    orientation,
  });
  let nextView = rowSummaryView(state, { nodes: liveNodes, links, positions: pos, allowedIds, wrong });
  let laid = nextView;
  if (state.groups.length) {
    const laidPos = layoutVisible(nextView, orientation, { levels: levelMap, fullPositions: pos });
    const laidNodes = nextView.nodes.map(node => {
      const point = laidPos.get(node.id) || { x: node.x, y: node.y };
      return { ...node, x: point.x, y: point.y };
    });
    const laidPositions = {};
    for (const node of laidNodes) laidPositions[node.id] = { x: node.x, y: node.y };
    laid = { ...nextView, nodes: laidNodes, positions: laidPositions };
  }
  return {
    state,
    view: laid,
    positions: pos,
    levels: levelMap,
    cameraScale: fittedViewScale(laid.nodes, asPositionMap(laid.positions), view),
  };
}

export function exportIdsForKind(kind, { visibleIds = [], allIds = [], summaryIds = [] } = {}) {
  const summaries = new Set(summaryIds);
  if (kind === 'svg' || kind === 'png') return [...visibleIds];
  return [...allIds].filter(id => !summaries.has(id) && !isRowSummaryId(id) && !isRowSummaryMetaEdgeId(id));
}

export function rowSummaryWrong() {
  return WRONG;
}
