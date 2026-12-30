// Draw hierarchy row summaries on the Explore canvas and keep zoom, click,
// search, and export in sync with the shared planner.
import { fittedViewScale } from '../shared/layout-quality.js';
import {
  collapseRowSummary, emptyRowSummaryState, expandRowSummary, exportIdsForKind,
  isRowSummaryId, isRowSummaryMetaEdgeId, revealHiddenMember, rowSummaryView,
  settleRowSummaries, summaryForMember, updateRowSummaryLod,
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

function fitPackedCamera(api) {
  const renderer = api.renderer?.();
  if (!renderer) return;
  renderer.refresh();
  const scale = cameraScale(api);
  if (scale > 0 && scale < 0.98) {
    api.graph.forEachNode((id, attr) => {
      if (api.S.rowSummaryHidden?.has(id)) return;
      if (!Number.isFinite(attr.x) || !Number.isFinite(attr.y)) return;
      api.graph.mergeNodeAttributes(id, { x: attr.x / scale, y: attr.y / scale });
    });
    if (api.S.rowSummaryLaidPositions) {
      for (const [id, point] of Object.entries(api.S.rowSummaryLaidPositions)) {
        api.S.rowSummaryLaidPositions[id] = { x: point.x / scale, y: point.y / scale };
      }
    }
  }
  renderer.refresh();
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

export function refreshRowSummaries(api, { fit = false } = {}) {
  const { S } = api;
  if (S.layout?.kind !== 'hierarchy') {
    writeState(api, { ...emptyRowSummaryState(), enabled: stateOf(api).enabled !== false });
    return syncRowSummaryDrawing(api);
  }
  const nodes = graphNodes(api);
  const links = graphLinks(api);
  const livePositions = currentPositions(api);
  if (!S.rowSummaryFullPositions) S.rowSummaryFullPositions = livePositions;
  else {
    for (const [id, point] of Object.entries(livePositions)) {
      if (!S.rowSummaryHidden?.has(id)) S.rowSummaryFullPositions[id] = point;
    }
  }
  const positions = S.rowSummaryFullPositions;
  const state = stateOf(api);
  if (!state.enabled) return syncRowSummaryDrawing(api);
  if (fit) {
    const settled = settleRowSummaries({
      nodes, links, positions, allowedIds: allowedIds(api), pinnedOpen: state.pinnedOpen,
    });
    writeState(api, { ...settled.state, enabled: true });
    S.rowSummaryLaidPositions = settled.view.positions;
    const view = syncRowSummaryDrawing(api);
    applyLaidPositions(api, settled.view);
    fitPackedCamera(api);
    return view;
  }
  if (state.groups?.length && S.rowSummaryLaidPositions) {
    const view = syncRowSummaryDrawing(api);
    applyLaidPositions(api, { nodes: Object.entries(S.rowSummaryLaidPositions).map(([id, point]) => ({ id, ...point })) });
    return view;
  }
  const next = updateRowSummaryLod(state, {
    nodes, links, positions, cameraScale: cameraScale(api), allowedIds: allowedIds(api),
  });
  writeState(api, { ...next, enabled: true });
  if (next.groups.length) {
    const settled = settleRowSummaries({
      nodes, links, positions, allowedIds: allowedIds(api), pinnedOpen: next.pinnedOpen,
    });
    // Keep the zoom decision, but reuse fitted packing only when the group set is unchanged.
    if (settled.state.collapsed.join('|') === next.collapsed.join('|')) {
      S.rowSummaryLaidPositions = settled.view.positions;
      const view = syncRowSummaryDrawing(api);
      applyLaidPositions(api, settled.view);
      return view;
    }
  } else {
    S.rowSummaryLaidPositions = null;
  }
  return syncRowSummaryDrawing(api);
}

export function expandClickedSummary(api, id) {
  if (!isRowSummaryId(id)) return false;
  const expanded = expandRowSummary(stateOf(api), id, { pin: true });
  if (!expanded.ok) return false;
  writeState(api, expanded.state);
  refreshRowSummaries(api, { fit: false });
  api.applyVisibility?.();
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
  refreshRowSummaries(api, { fit: false });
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
  clearTimeout(api.S.rowSummaryTimer);
  api.S.rowSummaryTimer = setTimeout(() => {
    refreshRowSummaries(api, { fit: false });
    api.applyVisibility?.();
  }, 80);
}

export { fittedViewScale };
