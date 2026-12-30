// Level-of-detail row summaries for Explore hierarchy drawings.
// When a row cannot keep an 8 px gap and a readable label at the current camera
// scale, sibling runs collapse into one summary node on the parent's shared bus.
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
  if (types.length === 1) return `+${count} ${types[0][0]}`;
  return `+${count} · ${types.map(([type, n]) => `${n} ${type}`).join(', ')}`;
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
    type: kind === 'parent' ? (nodesById[sorted[0]]?.type || 'Summary') : (token || 'Summary'),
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
 * Plan summary groups for the current camera.
 * Groups prefer shared parents, then node type. Access filtering drops nodes
 * the viewer cannot see before any count is computed.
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
  const nodesById = nodeMap(live);
  const pinned = closedSet(pinnedOpen);
  const wasCollapsed = closedSet(collapsed);
  const rows = rowsOf(live, pos, levelMap, orientation);
  const groups = [];
  const expandScale = cameraScale * (1 + hysteresis);
  // Camera fit uses framed centre span, so a row that is only slightly
  // narrower than the canvas still overlaps after fit-to-screen.
  const canvasW = Math.max(320, Math.min(view.width || RENDER_VIEW.width, view.height || RENDER_VIEW.height) - 80);
  const drawingFits = (rowNodes, rowPos, scale) => (
    rowNeededWidth(rowNodes, minLabelPx) <= canvasW
    || rowFitsAtScale(rowNodes, rowPos, scale, { view, minLabelPx })
  );

  const placeSummaries = (rowGroups, basePos) => {
    const next = new Map(basePos);
    for (const group of rowGroups) {
      const xs = group.members.map(id => basePos.get(id)?.x ?? 0);
      const ys = group.members.map(id => basePos.get(id)?.y ?? 0);
      next.set(group.id, {
        x: xs.reduce((s, v) => s + v, 0) / Math.max(xs.length, 1),
        y: ys.reduce((s, v) => s + v, 0) / Math.max(ys.length, 1),
      });
    }
    return next;
  };

  const membersOfVisible = (visible, rowGroups) => visible.flatMap(node => {
    if (!isRowSummaryId(node.id)) return [node.id];
    const inner = rowGroups.find(group => group.id === node.id);
    return inner ? inner.members : [];
  });

  for (const [rowKey, row] of rows) {
    const rowWasCollapsed = [...wasCollapsed].some(key => String(key).includes(`:${rowKey}:`));
    const rowFitsNow = drawingFits(row, pos, cameraScale);
    const rowFitsExpanded = drawingFits(row, pos, expandScale);
    if (rowFitsNow && !(rowWasCollapsed && !rowFitsExpanded)) continue;
    if (rowWasCollapsed && rowFitsExpanded) continue;

    const parentBuckets = new Map();
    for (const node of row) {
      const parentId = parentOf.get(node.id) || '';
      if (!parentBuckets.has(parentId)) parentBuckets.set(parentId, []);
      parentBuckets.get(parentId).push(node);
    }

    let rowGroups = [];
    for (const [parentId, members] of [...parentBuckets.entries()].sort((a, b) => b[1].length - a[1].length)) {
      if (members.length < 2) continue;
      const key = groupKey('parent', rowKey, parentId || 'root');
      if (pinned.has(key) || pinned.has(`${ROW_SUMMARY_PREFIX}${key}`)) continue;
      rowGroups.push(makeGroup({
        kind: 'parent',
        rowKey,
        token: parentId || 'root',
        members: members.map(node => node.id),
        parentId: parentId || null,
        parentLabel: nodesById[parentId]?.label || parentId || 'root',
        nodesById,
        level: levelMap.get(members[0].id),
      }));
    }

    let remaining = visibleAfter(row, rowGroups);
    let remainingPos = placeSummaries(rowGroups, pos);
    const parentRowFits = drawingFits(remaining, remainingPos, cameraScale);

    if (!parentRowFits) {
      const flatMembers = membersOfVisible(remaining, rowGroups).map(id => nodesById[id]).filter(Boolean);
      const typeBuckets = new Map();
      for (const node of flatMembers) {
        const type = node.type || 'node';
        if (!typeBuckets.has(type)) typeBuckets.set(type, []);
        typeBuckets.get(type).push(node);
      }
      const typeGroups = [];
      const leftover = [];
      for (const [type, members] of typeBuckets) {
        const key = groupKey('type', rowKey, type);
        if (members.length < 2 || pinned.has(key) || pinned.has(`${ROW_SUMMARY_PREFIX}${key}`)) {
          leftover.push(...members);
          continue;
        }
        typeGroups.push(makeGroup({
          kind: 'type',
          rowKey,
          token: type,
          members: members.map(node => node.id),
          parentId: null,
          parentLabel: '',
          nodesById,
          level: levelMap.get(members[0].id),
        }));
      }
      rowGroups = typeGroups;
      remaining = [...leftover, ...visibleAfter([], typeGroups)];
      remainingPos = placeSummaries(typeGroups, pos);
    }

    const typeRowFits = drawingFits(remaining, remainingPos, cameraScale);
    if (!typeRowFits && remaining.length >= 2) {
      const key = groupKey('row', rowKey, 'all');
      if (!pinned.has(key) && !pinned.has(`${ROW_SUMMARY_PREFIX}${key}`)) {
        const members = membersOfVisible(remaining, rowGroups);
        if (members.length >= 2) {
          rowGroups = [makeGroup({
            kind: 'row',
            rowKey,
            token: 'all',
            members,
            parentId: null,
            parentLabel: '',
            nodesById,
            level: levelMap.get(members[0]),
          })];
        }
      }
    }

    groups.push(...rowGroups);
  }

  return groups.sort((a, b) => a.id.localeCompare(b.id));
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
  return packVisibleHierarchyRows(view.nodes, seeded, orientation);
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
  let pos = positions ? asPositionMap(positions) : computeLayout({
    nodes: liveNodes,
    links: links.map(link => {
      const ends = linkEnds(link);
      return { source: ends.source, target: ends.target, type: ends.type };
    }),
    options: { kind: 'hierarchy', incremental: false, orientation },
  });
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
    const visibleScale = fittedViewScale(laid.nodes, asPositionMap(laid.positions), view);
    const visibleRows = rowsOf(laid.nodes, laid.positions, null, orientation);
    let stillCrowded = false;
    for (const row of visibleRows.values()) {
      if (rowNeededWidth(row, minLabelPx) > Math.max(320, Math.min(view.width || RENDER_VIEW.width, view.height || RENDER_VIEW.height) - 80)) stillCrowded = true;
    }
    if (stillCrowded) {
      state = updateRowSummaryLod(state, {
        nodes: liveNodes,
        links,
        positions: pos,
        levels: levelMap,
        cameraScale: cameraScale * 0.5,
        view,
        minLabelPx,
        allowedIds,
        orientation,
      });
      nextView = rowSummaryView(state, { nodes: liveNodes, links, positions: pos, allowedIds, wrong });
      const laidPos2 = layoutVisible(nextView, orientation, { levels: levelMap, fullPositions: pos });
      const laidNodes2 = nextView.nodes.map(node => {
        const point = laidPos2.get(node.id) || { x: node.x, y: node.y };
        return { ...node, x: point.x, y: point.y };
      });
      const laidPositions2 = {};
      for (const node of laidNodes2) laidPositions2[node.id] = { x: node.x, y: node.y };
      laid = { ...nextView, nodes: laidNodes2, positions: laidPositions2 };
    }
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
