// Collapse and expand Explore containers (analytical-plan item 21).
// A collapsed container becomes one summary node. Descendants and internal
// links hide. Links that cross the container boundary rewire onto the summary
// using the same meta-edge combiner as explicit supernodes (item 8). Expanding
// puts descendants back where they were and leaves every other node still.
// Nested containers keep their own collapsed or expanded state.
// Written in this repo. No third-party grouping code is copied.

import {
  ancestorsOf, descendantsOf, hiddenByCollapsedContainers, isContainerGroupId,
} from './container-nodes.js';
import { buildMetaEdges, supernodeCentre } from './supernodes.js';

const WRONG = typeof process !== 'undefined' && process.env?.CONTAINER_COLLAPSE_IMPL === 'wrong';

export const CONTAINER_SUMMARY_PREFIX = 'cs:';
export const CONTAINER_META_PREFIX = 'cm:';

export function isWrongContainerCollapseImpl(wrong = WRONG) {
  return !!wrong;
}

export function isContainerSummaryId(id) {
  return String(id || '').startsWith(CONTAINER_SUMMARY_PREFIX);
}

export function isContainerMetaEdgeId(id) {
  return String(id || '').startsWith(CONTAINER_META_PREFIX);
}

export function containerIdFromSummary(id) {
  const raw = String(id || '');
  return isContainerSummaryId(raw) ? raw.slice(CONTAINER_SUMMARY_PREFIX.length) : raw;
}

export function summaryIdFor(containerId, forest) {
  const container = forest?.containers?.find(item => item.id === containerId);
  if (container && !container.virtual && !isContainerGroupId(containerId)) return containerId;
  if (!container?.virtual && forest?.nodes?.some(node => node.id === containerId)) return containerId;
  return `${CONTAINER_SUMMARY_PREFIX}${containerId}`;
}

export function emptyContainerCollapseState() {
  return { collapsed: [], snapshots: {} };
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

/** Collapsed containers that are not themselves hidden by a collapsed ancestor. */
export function activeCollapsedContainers(forest, collapsed = []) {
  const closed = closedSet(collapsed);
  return [...closed].filter(id => !ancestorsOf(forest, id).some(ancestor => closed.has(ancestor))).sort();
}

export function collapsedSummaryGroups(forest, collapsed = []) {
  return activeCollapsedContainers(forest, collapsed).map(containerId => {
    const container = forest.containers.find(item => item.id === containerId);
    const members = descendantsOf(forest, containerId);
    const summaryId = summaryIdFor(containerId, forest);
    const count = members.length;
    const label = container?.label || containerId;
    return {
      id: summaryId,
      containerId,
      members,
      count,
      virtual: summaryId !== containerId,
      label: `${label} · ${count} hidden`,
      containerLabel: label,
    };
  });
}

function originalLinks(links = []) {
  return links.filter(link => !isContainerMetaEdgeId(link.id) && !link.meta && !link.containerMeta);
}

/**
 * Visible drawing after collapsed containers become summary nodes.
 * Boundary links reuse the supernode meta-edge combiner. A wrong build drops
 * the rewired links so crossings vanish with the hidden descendants.
 */
export function containerCollapseView(state, {
  forest,
  nodes = [],
  links = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const collapsed = closedSet(state?.collapsed);
  const hidden = forest ? hiddenByCollapsedContainers(forest, collapsed) : new Set();
  const groups = forest ? collapsedSummaryGroups(forest, collapsed) : [];
  const hiddenSummaries = new Set();
  for (const group of groups) {
    if (hidden.has(group.containerId)) hiddenSummaries.add(group.id);
  }
  for (const container of forest?.containers || []) {
    const summaryId = summaryIdFor(container.id, forest);
    if (summaryId !== container.id && hidden.has(container.id)) hiddenSummaries.add(summaryId);
  }

  const visibleNodes = [];
  for (const node of nodes) {
    if (hidden.has(node.id) || isContainerSummaryId(node.id)) continue;
    const point = posOf(positions, node.id);
    const group = groups.find(item => item.id === node.id);
    visibleNodes.push({
      ...node,
      ...(point || {}),
      ...(group ? {
        containerSummary: true,
        hiddenCount: group.count,
        label: group.label,
        summaryOf: group.containerId,
      } : {}),
    });
  }
  for (const group of groups) {
    if (!group.virtual || hiddenSummaries.has(group.id)) continue;
    const snap = state?.snapshots?.[group.containerId];
    const point = posOf(positions, group.id)
      || snap?.summaryPosition
      || supernodeCentre(group.members, positions);
    visibleNodes.push({
      id: group.id,
      label: group.label,
      type: 'Container',
      containerSummary: true,
      hiddenCount: group.count,
      summaryOf: group.containerId,
      members: [...group.members],
      x: point.x,
      y: point.y,
    });
  }

  const liveGroups = groups.filter(group => !hiddenSummaries.has(group.id));
  const built = buildMetaEdges(originalLinks(links), liveGroups, {
    wrong: false,
    prefix: CONTAINER_META_PREFIX,
  });
  const metaEdges = wrong ? [] : built.metaEdges.map(edge => ({
    ...edge,
    containerMeta: true,
  }));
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
    hiddenSummaries: [...hiddenSummaries],
    internal: built.internal,
    metaEdges,
    groups: liveGroups,
    positions: viewPositions,
  };
}

function withCollapsed(state, collapsed) {
  return {
    collapsed: [...closedSet(collapsed)].sort(),
    snapshots: { ...(state?.snapshots || {}) },
  };
}

/**
 * Collapse one container into a summary node. Other node positions stay put.
 * Nested collapsed ids stay in the set so a later expand can restore them.
 */
export function collapseContainerInPlace(state, containerId, {
  forest,
  nodes = [],
  links = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const current = state || emptyContainerCollapseState();
  if (!forest?.containers?.some(item => item.id === containerId) && !isContainerGroupId(containerId)) {
    return { ok: false, reason: 'unknown container', state: current };
  }
  const members = descendantsOf(forest, containerId);
  const summaryId = summaryIdFor(containerId, forest);
  const memberPositions = snapshotPositions(
    summaryId === containerId ? members : [containerId, ...members],
    positions,
  );
  const summaryPosition = summaryId === containerId
    ? (posOf(positions, containerId) || supernodeCentre(members, positions))
    : supernodeCentre(members, positions);
  const nextPositions = clonePositions(positions);
  nextPositions[summaryId] = { x: summaryPosition.x, y: summaryPosition.y };
  if (wrong) {
    for (const id of Object.keys(nextPositions)) {
      if (id === summaryId || members.includes(id)) continue;
      nextPositions[id] = { x: nextPositions[id].x + 25, y: nextPositions[id].y };
    }
  }
  const collapsed = closedSet(current.collapsed);
  collapsed.add(containerId);
  const next = withCollapsed(current, collapsed);
  next.snapshots[containerId] = {
    memberPositions,
    summaryPosition: { x: summaryPosition.x, y: summaryPosition.y },
    innerCollapsed: [...closedSet(current.collapsed)].filter(id => members.includes(id)),
  };
  return {
    ok: true,
    state: next,
    summaryId,
    positions: nextPositions,
    view: containerCollapseView(next, { forest, nodes, links, positions: nextPositions, wrong }),
  };
}

/**
 * Expand one container in place. Descendants return to the positions they had
 * before the collapse, shifted if the summary node moved. Other nodes keep
 * their current positions. Inner containers keep their own collapsed state.
 * A wrong build moves the other nodes.
 */
export function expandContainerInPlace(state, containerId, {
  forest,
  nodes = [],
  links = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const current = state || emptyContainerCollapseState();
  const collapsed = closedSet(current.collapsed);
  if (!collapsed.has(containerId)) return { ok: false, reason: 'container is not collapsed', state: current };
  const snap = current.snapshots?.[containerId] || { memberPositions: {}, summaryPosition: null };
  const summaryId = summaryIdFor(containerId, forest);
  const nextPositions = clonePositions(positions);
  const currentSummary = posOf(positions, summaryId) || snap.summaryPosition;
  const origin = snap.summaryPosition || currentSummary || { x: 0, y: 0 };
  const dx = currentSummary ? currentSummary.x - origin.x : 0;
  const dy = currentSummary ? currentSummary.y - origin.y : 0;
  for (const [id, point] of Object.entries(snap.memberPositions || {})) {
    nextPositions[id] = { x: point.x + dx, y: point.y + dy };
  }
  if (summaryId !== containerId) delete nextPositions[summaryId];
  const members = new Set(Object.keys(snap.memberPositions || {}));
  if (wrong) {
    for (const id of Object.keys(nextPositions)) {
      if (members.has(id) || id === containerId || id === summaryId) continue;
      nextPositions[id] = { x: nextPositions[id].x + 25, y: nextPositions[id].y };
    }
  }
  collapsed.delete(containerId);
  const next = withCollapsed(current, collapsed);
  delete next.snapshots[containerId];
  return {
    ok: true,
    state: next,
    summaryId,
    positions: nextPositions,
    view: containerCollapseView(next, { forest, nodes, links, positions: nextPositions, wrong }),
  };
}
