// Draw hierarchy row summaries on the Explore canvas and keep zoom, click,
// search, and export in sync with the shared planner.
import { fittedViewScale } from '../shared/layout-quality.js';
import {
  collapseRowSummary, emptyRowSummaryState, expandRowSummary, exportIdsForKind,
  isRowSummaryId, isRowSummaryMetaEdgeId, layoutRowSummaryView, packAffectedHierarchyRows,
  revealHiddenMember, rowSummaryView, settleRowSummaries, summaryForMember, updateRowSummaryLod,
} from '../shared/row-summary.js';

const $ = s => document.querySelector(s);

export function isRowSummary(id) {
  return isRowSummaryId(id);
}

function graphNodes(api) {
  const rows = [];
  api.graph.forEachNode((id, attr) => {
    if (isRowSummaryId(id) || attr.item?.supernode || attr.item?.containerSummary) return;
    const item = attr.item || {};
    rows.push({
      id,
      type: item.type || attr.nodeType || '',
      label: item.label || attr.label || id,
      properties: item.properties || {},
    });
  });
  return rows;
}

function graphLinks(api) {
  const rows = [];
  api.graph.forEachEdge((id, attr, source, target) => {
    if (isRowSummaryMetaEdgeId(id) || attr.item?.meta || attr.item?.rowSummaryMeta) return;
    if (isRowSummaryId(source) || isRowSummaryId(target)) return;
    rows.push({
      id,
      source,
      target,
      type: attr.item?.type || attr.edgeType || '',
      directed: attr.item?.directed !== false,
    });
  });
  return rows;
}

function currentPositions(api) {
  const positions = {};
  api.graph.forEachNode((id, attr) => {
    if (isRowSummaryId(id)) return;
    if (Number.isFinite(attr.x) && Number.isFinite(attr.y)) positions[id] = { x: attr.x, y: attr.y };
  });
  return positions;
}

function allowedIds(api) {
  return graphNodes(api).map(node => node.id);
}

function stateOf(api) {
  if (!api.S.rowSummaries) api.S.rowSummaries = { ...emptyRowSummaryState(), enabled: true };
  return api.S.rowSummaries;
}

function writeState(api, state) {
  api.S.rowSummaries = state;
}

function dropSummaries(api, keep = new Set()) {
  const drop = [];
  api.graph.forEachNode(id => { if (isRowSummaryId(id) && !keep.has(id)) drop.push(id); });
  for (const id of drop) if (api.graph.hasNode(id)) api.graph.dropNode(id);
}

function dropMetaEdges(api) {
  const drop = [];
  api.graph.forEachEdge(id => { if (isRowSummaryMetaEdgeId(id)) drop.push(id); });
  for (const id of drop) if (api.graph.hasEdge(id)) api.graph.dropEdge(id);
}

function cameraScale(api) {
  const renderer = api.renderer?.();
  if (!renderer) return 1;
  const a = renderer.graphToViewport({ x: 0, y: 0 });
  const b = renderer.graphToViewport({ x: 1, y: 0 });
  const scale = Math.hypot(b.x - a.x, b.y - a.y);
  return scale > 0 ? scale : 1;
}

function parkHiddenMembers(api) {
  for (const group of api.S.rowSummaries?.groups || []) {
    const host = api.S.rowSummaryLaidPositions?.[group.id];
    if (!host) continue;
    for (const id of group.members || []) {
      if (!api.graph.hasNode(id)) continue;
      api.graph.mergeNodeAttributes(id, { x: host.x, y: host.y });
    }
  }
}

function fitPackedCamera(api) {
  const renderer = api.renderer?.();
  if (!renderer) return;
  parkHiddenMembers(api);
  renderer.refresh();
  const ids = [];
  api.graph.forEachNode(id => {
    if (api.S.rowSummaryHidden?.has(id)) return;
    ids.push(id);
  });
  api.fitCamera?.(ids, false);
  renderer.refresh();
}

function levelsOf(api, nodes, links) {
  if (api.S.rowSummaryLevels) return api.S.rowSummaryLevels;
  return null;
}

function packCurrentView(api, view, { affectedIds = null } = {}) {
  const orientation = api.S.layout?.orientation || 'down';
  const positions = {};
  for (const node of view.nodes) {
    const laid = api.S.rowSummaryLaidPositions?.[node.id];
    const full = api.S.rowSummaryFullPositions?.[node.id];
    const point = laid || full || (Number.isFinite(node.x) ? { x: node.x, y: node.y } : null);
    if (point) positions[node.id] = { x: point.x, y: point.y };
  }
  // Newly revealed members start on their hierarchy bus, using the packed row.
  const levelOf = id => {
    const levels = api.S.rowSummaryLevels;
    if (!levels) return null;
    return levels instanceof Map ? levels.get(id) : levels[id];
  };
  const busY = new Map();
  for (const node of view.nodes) {
    const point = api.S.rowSummaryLaidPositions?.[node.id];
    const level = node.level ?? levelOf(node.id) ?? levelOf(node.members?.[0]);
    if (point && Number.isFinite(level) && !busY.has(level)) busY.set(level, point.y);
  }
  for (const node of view.nodes) {
    if (api.S.rowSummaryLaidPositions?.[node.id]) continue;
    const level = node.level ?? levelOf(node.id);
    const full = api.S.rowSummaryFullPositions?.[node.id];
    const y = Number.isFinite(level) && busY.has(level) ? busY.get(level) : full?.y;
    if (Number.isFinite(y)) positions[node.id] = { x: full?.x ?? 0, y };
  }
  let laid;
  if (affectedIds && api.S.rowSummaryLaidPositions) {
    laid = packAffectedHierarchyRows(view.nodes, positions, affectedIds, orientation);
  } else {
    laid = layoutRowSummaryView({ ...view, nodes: view.nodes.map(node => ({ ...node, ...(positions[node.id] || {}) })) }, orientation, {
      levels: levelsOf(api),
      fullPositions: api.S.rowSummaryFullPositions || positions,
    });
  }
  const next = {};
  for (const node of view.nodes) {
    const point = laid.get(node.id) || positions[node.id];
    if (point) next[node.id] = { x: point.x, y: point.y };
  }
  api.S.rowSummaryLaidPositions = next;
  api.S.rowSummaryLayoutCalls = (api.S.rowSummaryLayoutCalls || 0) + 1;
  return { nodes: view.nodes.map(node => ({ id: node.id, ...(next[node.id] || {}) })) };
}

function applyLaidPositions(api, view) {
  const full = api.S.rowSummaryFullPositions || {};
  for (const [id, point] of Object.entries(full)) {
    if (!api.graph.hasNode(id) || !point) continue;
    if (api.S.rowSummaryHidden?.has(id)) api.graph.mergeNodeAttributes(id, { x: point.x, y: point.y });
  }
  for (const node of view.nodes) {
    if (!api.graph.hasNode(node.id)) continue;
    if (Number.isFinite(node.x) && Number.isFinite(node.y)) {
      api.graph.mergeNodeAttributes(node.id, { x: node.x, y: node.y, placed: true });
    }
  }
}

export function syncRowSummaryDrawing(api, { relayout = false } = {}) {
  const { S, graph } = api;
  const state = stateOf(api);
  dropMetaEdges(api);
  if (!state.enabled || S.layout?.kind !== 'hierarchy') {
    dropSummaries(api);
    S.rowSummaryHidden = new Set();
    S.rowSummaryMetaEdges = [];
    return null;
  }
  const nodes = graphNodes(api);
  const links = graphLinks(api);
  const positions = S.rowSummaryFullPositions || currentPositions(api);
  const view = rowSummaryView(state, { nodes, links, positions, allowedIds: allowedIds(api) });
  S.rowSummaryHidden = new Set(view.hiddenMembers);
  S.rowSummaryMetaEdges = view.metaEdges;
  const live = new Set(view.nodes.filter(node => isRowSummaryId(node.id)).map(node => node.id));
  dropSummaries(api, live);

  if (relayout && state.groups.length) {
    const settled = settleRowSummaries({
      nodes, links, positions, allowedIds: allowedIds(api), pinnedOpen: state.pinnedOpen,
    });
    writeState(api, { ...settled.state, enabled: true });
    applyLaidPositions(api, settled.view);
    return syncRowSummaryDrawing(api, { relayout: false });
  }

  for (const node of view.nodes) {
    if (!isRowSummaryId(node.id)) continue;
    const item = {
      id: node.id,
      label: node.label,
      type: node.type || 'Summary',
      rowSummary: true,
      count: node.count,
      members: node.members || [],
      properties: { count: node.count },
    };
    const prev = graph.hasNode(node.id) ? graph.getNodeAttributes(node.id) : null;
    const x = Number.isFinite(prev?.x) && prev?.placed ? prev.x : node.x;
    const y = Number.isFinite(prev?.y) && prev?.placed ? prev.y : node.y;
    if (!graph.hasNode(node.id)) graph.addNode(node.id, { item, type: item.type, x, y, placed: true });
    else graph.mergeNodeAttributes(node.id, { item, type: item.type, x, y, placed: true });
    api.restyleNode?.(node.id);
    graph.mergeNodeAttributes(node.id, {
      size: 12 + 3.2 * Math.sqrt(node.count || 1),
      shape: 'square',
      label: node.label,
      color: '#3D6B4F',
    });
  }

  for (const edge of view.metaEdges) {
    if (!graph.hasNode(edge.source) || !graph.hasNode(edge.target)) continue;
    if (graph.hasEdge(edge.id)) graph.dropEdge(edge.id);
    const item = {
      id: edge.id,
      type: edge.label || 'summarized',
      label: edge.label || '',
      directed: edge.directed !== false,
      meta: true,
      rowSummaryMeta: true,
      count: edge.count,
      properties: { count: edge.count },
    };
    if (edge.directed === false) graph.addUndirectedEdgeWithKey(edge.id, edge.source, edge.target, { item, type: item.type });
    else graph.addDirectedEdgeWithKey(edge.id, edge.source, edge.target, { item, type: item.type });
    api.restyleEdge?.(edge.id);
    graph.mergeEdgeAttributes(edge.id, {
      size: Math.min(8, 1.2 + Math.log2(1 + edge.count)),
      label: item.label,
    });
  }
  return view;
}

export function refreshRowSummaries(api, { fit = false, relayout = false } = {}) {
  const { S } = api;
  if (S.layout?.kind !== 'hierarchy') {
    writeState(api, { ...emptyRowSummaryState(), enabled: stateOf(api).enabled !== false });
    S.rowSummaryLaidPositions = null;
    return syncRowSummaryDrawing(api);
  }
  const nodes = graphNodes(api);
  const links = graphLinks(api);
  const livePositions = currentPositions(api);
  if (!S.rowSummaryFullPositions || fit) S.rowSummaryFullPositions = { ...(S.rowSummaryFullPositions || {}), ...livePositions };
  const positions = S.rowSummaryFullPositions;
  const state = stateOf(api);
  if (!state.enabled) {
    S.rowSummaryLaidPositions = null;
    return syncRowSummaryDrawing(api);
  }
  if (fit) {
    if (!S.rowSummaryBasePositions) S.rowSummaryBasePositions = livePositions;
    S.rowSummaryFullPositions = S.rowSummaryBasePositions;
    S.rowSummaryCoordScale = 1;
    const settled = settleRowSummaries({
      nodes, links, positions: S.rowSummaryBasePositions, allowedIds: allowedIds(api), pinnedOpen: state.pinnedOpen,
    });
    writeState(api, { ...settled.state, enabled: true, fitScale: settled.cameraScale });
    S.rowSummaryLaidPositions = settled.view.positions;
    S.rowSummaryLevels = settled.levels;
    S.rowSummaryLayoutCalls = (S.rowSummaryLayoutCalls || 0) + 1;
    const view = syncRowSummaryDrawing(api);
    applyLaidPositions(api, settled.view);
    fitPackedCamera(api);
    S.rowSummaryFitCameraScale = cameraScale(api);
    S.rowSummaryLodScale = S.rowSummaryFitCameraScale;
    return view;
  }

  const liveScale = cameraScale(api);
  const fitCam = S.rowSummaryFitCameraScale || liveScale;
  const baseScale = fittedViewScale(nodes, new Map(Object.entries(positions || {})));
  const planScale = fitCam > 0 ? baseScale * (liveScale / fitCam) : liveScale;
  const previous = state.collapsed?.join('|') || '';
  const next = updateRowSummaryLod(state, {
    nodes, links, positions, cameraScale: planScale, allowedIds: allowedIds(api),
    orientation: S.layout?.orientation || 'down',
  });
  const changed = (next.collapsed?.join('|') || '') !== previous;
  writeState(api, { ...next, enabled: true, fitScale: state.fitScale });
  if (!changed && !relayout && S.rowSummaryLaidPositions) {
    const view = syncRowSummaryDrawing(api);
    applyLaidPositions(api, { nodes: Object.entries(S.rowSummaryLaidPositions).map(([id, point]) => ({ id, ...point })) });
    return view;
  }
  const view = syncRowSummaryDrawing(api);
  if (!view) return null;
  const affected = new Set();
  const before = new Set((state.groups || []).flatMap(group => group.members));
  const after = new Set((next.groups || []).flatMap(group => group.members));
  for (const id of before) if (!after.has(id)) affected.add(id);
  for (const id of after) if (!before.has(id)) affected.add(id);
  for (const group of [...(state.groups || []), ...(next.groups || [])]) affected.add(group.id);
  const packed = packCurrentView(api, view, { affectedIds: changed && S.rowSummaryLaidPositions ? affected : null });
  applyLaidPositions(api, packed);
  parkHiddenMembers(api);
  S.rowSummaryLodScale = liveScale;
  return view;
}

export function expandClickedSummary(api, id) {
  if (!isRowSummaryId(id)) return false;
  const expanded = expandRowSummary(stateOf(api), id, { pin: true });
  if (!expanded.ok) return false;
  writeState(api, expanded.state);
  refreshRowSummaries(api, { fit: false, relayout: true });
  api.applyVisibility?.();
  api.renderer?.()?.refresh?.();
  api.scheduleLabelPlan?.();
  api.toast?.('Expanded row summary');
  return true;
}

export function collapsePinnedSummary(api, id) {
  const state = stateOf(api);
  const group = (state.groups || []).find(item => item.id === id) || summaryForMember(state, id);
  const key = group?.key || (state.pinnedOpen || []).find(item => item === id);
  if (!key && !(state.pinnedOpen || []).length) return false;
  const collapsed = collapseRowSummary(state, key || id);
  writeState(api, collapsed.state);
  refreshRowSummaries(api, { fit: true });
  api.applyVisibility?.();
  return true;
}

export function revealSummaryMember(api, id) {
  const state = stateOf(api);
  if (!summaryForMember(state, id)) return false;
  const revealed = revealHiddenMember(state, id);
  if (!revealed.ok) return false;
  writeState(api, revealed.state);
  refreshRowSummaries(api, { fit: false, relayout: true });
  api.renderer?.()?.refresh?.();
  api.scheduleLabelPlan?.();
  return true;
}

export function setRowSummariesEnabled(api, enabled) {
  const state = stateOf(api);
  writeState(api, { ...state, enabled: !!enabled, groups: enabled ? state.groups : [], collapsed: enabled ? state.collapsed : [] });
  refreshRowSummaries(api, { fit: true });
  api.applyVisibility?.();
  const ids = [];
  api.graph.forEachNode(id => {
    if (api.S.rowSummaryHidden?.has(id)) return;
    if (isRowSummaryId(id) && api.S.rowSummaries?.enabled === false) return;
    ids.push(id);
  });
  api.fitCamera?.(ids, false);
}

export function rowSummaryDetails(api, id) {
  const state = stateOf(api);
  const group = (state.groups || []).find(item => item.id === id);
  if (!group) {
    const pinned = (state.pinnedOpen || []).length;
    if (!pinned) return '';
    return `<p class="muted small">Row summaries · ${pinned} pinned open</p>
      <div class="row"><button type="button" id="details-collapse-row-summary">Collapse pinned summaries</button></div>`;
  }
  return `<p class="muted small">Row summary · ${group.count} hidden · ${group.label}</p>
    <p class="small">Click the summary to expand and pin it. Zoom in to open summaries automatically.</p>
    <div class="row"><button type="button" id="details-expand-row-summary">Expand summary</button></div>`;
}

export function bindRowSummaryDetails(api, id) {
  const expandBtn = $('#details-expand-row-summary');
  const collapseBtn = $('#details-collapse-row-summary');
  if (expandBtn) expandBtn.onclick = () => expandClickedSummary(api, id);
  if (collapseBtn) collapseBtn.onclick = () => {
    const state = stateOf(api);
    writeState(api, { ...state, pinnedOpen: [] });
    refreshRowSummaries(api, { fit: true });
    api.applyVisibility?.();
  };
}

export function bindRowSummaries(api) {
  const toggle = $('#row-summaries');
  if (toggle && !toggle.dataset.bound) {
    toggle.dataset.bound = '1';
    toggle.checked = stateOf(api).enabled !== false;
    toggle.onchange = () => setRowSummariesEnabled(api, toggle.checked);
  }
  const collapseBtn = $('#collapse-row-summaries');
  if (collapseBtn && !collapseBtn.dataset.bound) {
    collapseBtn.dataset.bound = '1';
    collapseBtn.onclick = () => {
      const state = stateOf(api);
      writeState(api, { ...state, pinnedOpen: [] });
      refreshRowSummaries(api, { fit: true });
      api.applyVisibility?.();
      api.toast?.('Collapsed pinned row summaries');
    };
  }
}

export function exportIdsForRowSummaries(kind, api) {
  const visible = [];
  const all = [];
  api.graph.forEachNode(id => {
    all.push(id);
    try {
      if (!api.renderer?.()?.getNodeState(id).isHidden) visible.push(id);
    } catch { visible.push(id); }
  });
  return exportIdsForKind(kind, {
    visibleIds: visible.filter(id => !api.S.rowSummaryHidden?.has(id) || isRowSummaryId(id)),
    allIds: all,
    summaryIds: all.filter(isRowSummaryId),
  });
}

export function scheduleRowSummaryLod(api) {
  const state = stateOf(api);
  if (!state.enabled || api.S.layout?.kind !== 'hierarchy') return;
  const scale = cameraScale(api);
  const last = api.S.rowSummaryLodScale || api.S.rowSummaryFitCameraScale || scale;
  if (last > 0 && Math.abs(scale - last) / last < 0.04) return;
  clearTimeout(api.S.rowSummaryTimer);
  api.S.rowSummaryTimer = setTimeout(() => {
    const before = (stateOf(api).collapsed || []).join('|');
    refreshRowSummaries(api, { fit: false });
    const after = (stateOf(api).collapsed || []).join('|');
    if (before !== after) {
      api.applyVisibility?.();
      api.renderer?.()?.refresh?.();
      api.scheduleLabelPlan?.();
    }
  }, 120);
}

export { fittedViewScale };
