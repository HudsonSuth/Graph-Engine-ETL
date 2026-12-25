// Draw swim-lane bands on the Explore overlay and keep reorder / resize /
// collapse in sync with the shared swim-lane layout.
import {
  categoricalProperties, clampNodePosition, collapseLaneInPlace, emptySwimLaneState,
  expandLaneInPlace, isLaneMetaEdgeId, isLaneSummaryId, laneKeyFromSummary,
  laneSummaryId, layoutSwimLanes, moveLane, resizeLane, swimLaneView,
} from '../shared/swim-lanes.js';

const $ = s => document.querySelector(s);

function graphNodes(api) {
  const rows = [];
  api.graph.forEachNode((id, attr) => {
    const item = attr.item || {};
    if (item.supernode || item.containerSummary || item.laneSummary || isLaneSummaryId(id)) return;
    if (api.S.supernodeHidden?.has(id) || api.S.containerHidden?.has(id)) return;
    if (api.S.hiddenTypes?.has(item.type || attr.nodeType || attr.type)) return;
    if (api.S.manualHidden?.has(id)) return;
    rows.push({
      id,
      type: item.type || attr.nodeType || attr.type || '',
      label: item.label || attr.label || id,
      properties: item.properties || {},
    });
  });
  return rows;
}

function graphLinks(api) {
  const rows = [];
  api.graph.forEachEdge((id, attr, source, target) => {
    const item = attr.item || {};
    if (item.meta || item.containerMeta || item.laneMeta) return;
    rows.push({
      id,
      source,
      target,
      type: item.type || attr.edgeType || '',
      directed: item.directed !== false,
    });
  });
  return rows;
}

function currentPositions(api) {
  const positions = {};
  api.graph.forEachNode((id, attr) => {
    if (Number.isFinite(attr.x) && Number.isFinite(attr.y)) positions[id] = { x: attr.x, y: attr.y };
  });
  return positions;
}

function laneState(api) {
  if (!api.S.swimLanes) api.S.swimLanes = emptySwimLaneState();
  return api.S.swimLanes;
}

function writePositions(api, positions) {
  for (const [id, point] of Object.entries(positions || {})) {
    if (!api.graph.hasNode(id) || !point) continue;
    api.graph.mergeNodeAttributes(id, { x: point.x, y: point.y, placed: true });
  }
}

function summaryItem(group) {
  return {
    kind: 'node',
    id: group.id,
    type: 'SwimLane',
    label: group.label,
    laneSummary: true,
    version: 1,
    sources: [],
    properties: { count: group.count, lane: group.key, members: group.members.join(', ') },
  };
}

function metaItem(edge) {
  return {
    kind: 'link',
    id: edge.id,
    type: edge.label || (edge.count > 1 ? `×${edge.count}` : 'meta'),
    label: edge.count > 1 ? `×${edge.count}` : (Object.keys(edge.types)[0] || 'link'),
    fromId: edge.source,
    toId: edge.target,
    directed: edge.directed,
    meta: true,
    laneMeta: true,
    version: 1,
    sources: [],
    properties: { count: edge.count, types: edge.types, links: edge.linkIds },
  };
}

function dropLaneMetaEdges(api) {
  const drop = [];
  api.graph.forEachEdge(id => {
    if (isLaneMetaEdgeId(id) || api.graph.getEdgeAttribute(id, 'item')?.laneMeta) drop.push(id);
  });
  for (const id of drop) if (api.graph.hasEdge(id)) api.graph.dropEdge(id);
}

function dropLaneSummaries(api, live = new Set()) {
  const drop = [];
  api.graph.forEachNode(id => {
    if (isLaneSummaryId(id) && !live.has(id)) drop.push(id);
  });
  for (const id of drop) if (api.graph.hasNode(id)) api.graph.dropNode(id);
}

export function refreshSwimLaneChoices(api) {
  const list = $('#swim-group-list');
  if (!list) return;
  const keys = categoricalProperties(graphNodes(api));
  list.innerHTML = keys.map(key => `<option value="${key}"></option>`).join('');
}

export function applySwimLaneLayout(api, { fit = false } = {}) {
  const state = laneState(api);
  if (!state.on) return null;
  const nodes = graphNodes(api);
  const laid = layoutSwimLanes(nodes, graphLinks(api), {
    ...state,
    wrong: !!state.wrong,
  });
  state.order = laid.order;
  state.bands = laid.bands;
  state.assignment = laid.assignment;
  writePositions(api, laid.positions);
  syncSwimLaneDrawing(api);
  api.scheduleLabelPlan?.();
  api.renderer?.()?.refresh?.();
  if (fit) api.fitCamera?.(api.graph.filterNodes(id => !api.renderer?.()?.getNodeState(id)?.isHidden), false);
  return laid;
}

export function syncSwimLaneDrawing(api) {
  const state = laneState(api);
  dropLaneMetaEdges(api);
  if (!state.on) {
    dropLaneSummaries(api);
    api.S.swimLaneHidden = new Set();
    api.S.swimLaneMetaEdges = [];
    api.S.swimLaneBands = [];
    return null;
  }
  const view = swimLaneView(state, {
    nodes: graphNodes(api),
    links: graphLinks(api),
    positions: currentPositions(api),
    wrong: !!state.wrong,
  });
  api.S.swimLaneHidden = new Set(view.hiddenMembers);
  api.S.swimLaneMetaEdges = view.metaEdges;
  const live = new Set(view.nodes.filter(node => isLaneSummaryId(node.id)).map(node => node.id));
  dropLaneSummaries(api, live);
  for (const node of view.nodes) {
    if (!isLaneSummaryId(node.id)) continue;
    const group = view.groups.find(entry => entry.id === node.id);
    if (!group) continue;
    const item = summaryItem(group);
    if (!api.graph.hasNode(node.id)) {
      api.graph.addNode(node.id, { item, type: 'SwimLane', x: node.x, y: node.y, placed: true });
    } else {
      api.graph.mergeNodeAttributes(node.id, { item, type: 'SwimLane', x: node.x, y: node.y, placed: true });
    }
    api.restyleNode?.(node.id);
    api.graph.mergeNodeAttributes(node.id, {
      size: 12 + 2.4 * Math.sqrt(group.count || 1),
      shape: 'square',
      label: group.label,
      color: api.S.style?.colors?.select || '#2F5F8A',
    });
  }
  for (const edge of view.metaEdges) {
    if (!api.graph.hasNode(edge.source) || !api.graph.hasNode(edge.target)) continue;
    if (api.graph.hasEdge(edge.id)) api.graph.dropEdge(edge.id);
    const item = metaItem(edge);
    if (edge.directed === false) api.graph.addUndirectedEdgeWithKey(edge.id, edge.source, edge.target, { item, type: item.type });
    else api.graph.addDirectedEdgeWithKey(edge.id, edge.source, edge.target, { item, type: item.type });
    api.restyleEdge?.(edge.id);
    api.graph.mergeEdgeAttributes(edge.id, {
      size: Math.min(8, 1.2 + Math.log2(1 + edge.count)),
      label: item.label,
    });
  }
  return view;
}

function viewportBands(api, bands) {
  const renderer = api.renderer?.();
  if (!renderer) return [];
  return (bands || []).map(band => {
    const a = renderer.graphToViewport({ x: band.x, y: band.y });
    const b = renderer.graphToViewport({ x: band.x + band.w, y: band.y + band.h });
    const x = Math.min(a.x, b.x);
    const y = Math.min(a.y, b.y);
    return { ...band, x, y, w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y) };
  });
}

export function currentLaneBands(api) {
  const state = laneState(api);
  if (!state.on) return [];
  if (!state.bands?.length) {
    const laid = layoutSwimLanes(graphNodes(api), [], { ...state, collapsed: state.collapsed, wrong: false });
    state.bands = laid.bands;
    state.order = laid.order;
    state.assignment = laid.assignment;
  }
  return viewportBands(api, state.bands);
}

export function drawSwimLanes(ctx, bands, {
  text = '#111827',
  panel = '#FFFFFF',
  muted = '#5B6475',
  orientation = 'horizontal',
} = {}) {
  for (const band of bands) {
    ctx.save();
    ctx.fillStyle = band.fill || 'rgba(47,95,138,0.10)';
    ctx.strokeStyle = band.stroke || '#2F5F8A';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.rect(band.x, band.y, band.w, band.h);
    ctx.fill();
    ctx.stroke();
    const headerH = Math.min(26, band.h);
    ctx.fillStyle = panel;
    ctx.fillRect(band.x, band.y, band.w, headerH);
    ctx.fillStyle = band.stroke || text;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    const mark = band.collapsed ? '+' : '−';
    const caption = `${mark} ${band.label} · ${band.count}`;
    let font = 12;
    ctx.font = `bold ${font}px system-ui, sans-serif`;
    while (font > 9 && ctx.measureText(caption).width > band.w - 14) {
      font -= 1;
      ctx.font = `bold ${font}px system-ui, sans-serif`;
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(band.x, band.y, band.w, headerH);
    ctx.clip();
    ctx.fillText(caption, band.x + 8, band.y + headerH / 2);
    ctx.restore();
    ctx.fillStyle = muted;
    ctx.restore();
  }
}

export function hitLane(bands, point, orientation = 'horizontal') {
  const hits = (bands || []).filter(band => (
    point.x >= band.x && point.x <= band.x + band.w && point.y >= band.y && point.y <= band.y + band.h
  ));
  return hits[0] || null;
}

function headerHit(band, point, orientation) {
  if (!band) return false;
  return point.y <= band.y + 26;
}

function dividerHit(band, point, orientation) {
  if (!band) return false;
  if (orientation === 'vertical') return Math.abs(point.x - (band.x + band.w)) <= 6;
  return Math.abs(point.y - (band.y + band.h)) <= 6;
}

export function collapseLane(api, key) {
  const state = laneState(api);
  const laneKey = laneKeyFromSummary(key);
  const collapsed = collapseLaneInPlace(state, laneKey, {
    nodes: graphNodes(api),
    links: graphLinks(api),
    positions: currentPositions(api),
    wrong: !!state.wrong,
  });
  if (!collapsed.ok) return false;
  api.S.swimLanes = collapsed.state;
  api.applyVisibility();
  applySwimLaneLayout(api);
  api.applyVisibility();
  api.scheduleLabelPlan?.();
  api.renderer?.()?.refresh?.();
  return true;
}

export function expandLane(api, key) {
  const state = laneState(api);
  const laneKey = laneKeyFromSummary(key);
  const expanded = expandLaneInPlace(state, laneKey, {
    nodes: graphNodes(api),
    links: graphLinks(api),
    positions: currentPositions(api),
    wrong: !!state.wrong,
  });
  if (!expanded.ok) return false;
  api.S.swimLanes = expanded.state;
  api.applyVisibility();
  applySwimLaneLayout(api);
  api.applyVisibility();
  api.scheduleLabelPlan?.();
  api.renderer?.()?.refresh?.();
  return true;
}

export function toggleLane(api, key) {
  const laneKey = laneKeyFromSummary(key);
  if ((laneState(api).collapsed || []).includes(laneKey)) return expandLane(api, laneKey);
  return collapseLane(api, laneKey);
}

export function reorderLaneBy(api, key, delta) {
  const state = laneState(api);
  const moved = moveLane(state, key, delta, {
    nodes: graphNodes(api),
    positions: currentPositions(api),
    wrong: !!state.wrong,
  });
  if (!moved.ok) return false;
  api.S.swimLanes = moved.state;
  writePositions(api, moved.positions);
  applySwimLaneLayout(api);
  api.applyVisibility();
  return true;
}

export function resizeLaneTo(api, key, breadth) {
  const state = laneState(api);
  const resized = resizeLane(state, key, breadth, {
    nodes: graphNodes(api),
    positions: currentPositions(api),
    wrong: !!state.wrong,
  });
  api.S.swimLanes = resized.state;
  writePositions(api, resized.positions);
  applySwimLaneLayout(api);
  api.applyVisibility();
  return true;
}

export function clampDraggedNode(api, id) {
  const state = laneState(api);
  if (!state.on || !api.graph.hasNode(id) || isLaneSummaryId(id)) return;
  const key = state.assignment?.[id];
  const band = (state.bands || []).find(item => item.key === key);
  if (!band || band.collapsed) return;
  const attr = api.graph.getNodeAttributes(id);
  const item = attr.item || {};
  const next = clampNodePosition(
    { x: attr.x, y: attr.y },
    { id, label: item.label || attr.label, type: item.type || attr.type },
    band,
    state.orientation,
  );
  api.graph.mergeNodeAttributes(id, { x: next.x, y: next.y });
}

function graphPoint(api, point) {
  const renderer = api.renderer?.();
  if (!renderer) return null;
  return renderer.viewportToFramedGraph(point);
}

function bindSwimLanePointer(api) {
  const host = document.querySelector('#canvas');
  if (!host || host.dataset.swimLanePointer === '1') return;
  host.dataset.swimLanePointer = '1';
  let drag = null;
  host.addEventListener('mousedown', event => {
    if (event.button !== 0 || !laneState(api).on) return;
    const rect = host.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const bands = api.S.swimLaneBands || [];
    const orientation = laneState(api).orientation;
    const divider = bands.find(band => dividerHit(band, point, orientation));
    if (divider) {
      drag = { kind: 'resize', key: divider.key, point, start: orientation === 'vertical' ? divider.w : divider.h };
      event.preventDefault();
      return;
    }
    const header = bands.find(band => headerHit(band, point, orientation));
    if (header) {
      drag = { kind: 'header', key: header.key, point, moved: false };
    }
  });
  window.addEventListener('mousemove', event => {
    if (!drag) return;
    const rect = host.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    if (drag.kind === 'resize') {
      const from = graphPoint(api, drag.point);
      const to = graphPoint(api, point);
      if (!from || !to) return;
      const orientation = laneState(api).orientation;
      const graphBand = (laneState(api).bands || []).find(band => band.key === drag.key);
      const startGraph = orientation === 'vertical' ? graphBand?.w : graphBand?.h;
      if (Number.isFinite(startGraph)) resizeLaneTo(api, drag.key, Math.max(88, startGraph + (orientation === 'vertical' ? to.x - from.x : from.y - to.y)));
      drag.point = point;
    } else if (drag.kind === 'header') {
      if (Math.hypot(point.x - drag.point.x, point.y - drag.point.y) > 6) drag.moved = true;
    }
  });
  window.addEventListener('mouseup', event => {
    if (!drag) return;
    const hostRect = host.getBoundingClientRect();
    const point = { x: event.clientX - hostRect.left, y: event.clientY - hostRect.top };
    if (drag.kind === 'header' && !drag.moved) {
      toggleLane(api, drag.key);
    } else if (drag.kind === 'header' && drag.moved) {
      const bands = api.S.swimLaneBands || [];
      const target = hitLane(bands, point, laneState(api).orientation);
      if (target && target.key !== drag.key) {
        const order = laneState(api).order || [];
        const from = order.indexOf(drag.key);
        const to = order.indexOf(target.key);
        const moved = moveLane(laneState(api), drag.key, to - from, {
          nodes: graphNodes(api),
          positions: currentPositions(api),
          wrong: !!laneState(api).wrong,
        });
        if (moved.ok) {
          api.S.swimLanes = moved.state;
          writePositions(api, moved.positions);
          applySwimLaneLayout(api);
          api.applyVisibility();
        }
      }
    }
    drag = null;
  });
}

function renderLaneList(api) {
  const host = $('#swim-lane-list');
  if (!host) return;
  const state = laneState(api);
  if (!state.on) {
    host.innerHTML = '';
    return;
  }
  const order = state.order || [];
  host.innerHTML = order.map((key, index) => {
    const collapsed = (state.collapsed || []).includes(key);
    const up = state.orientation === 'vertical' ? 'Left' : 'Up';
    const down = state.orientation === 'vertical' ? 'Right' : 'Down';
    return `<div class="swim-lane-row" data-lane="${key}">
      <span>${key}</span>
      <button type="button" data-move="-1" ${index === 0 ? 'disabled' : ''}>${up}</button>
      <button type="button" data-move="1" ${index === order.length - 1 ? 'disabled' : ''}>${down}</button>
      <button type="button" data-collapse>${collapsed ? 'Expand' : 'Collapse'}</button>
    </div>`;
  }).join('');
  host.querySelectorAll('.swim-lane-row').forEach(row => {
    const key = row.dataset.lane;
    row.querySelectorAll('[data-move]').forEach(btn => {
      btn.onclick = () => reorderLaneBy(api, key, Number(btn.dataset.move));
    });
    const collapseBtn = row.querySelector('[data-collapse]');
    if (collapseBtn) collapseBtn.onclick = () => toggleLane(api, key);
  });
}

export function bindSwimLanes(api) {
  if (!api.S.swimLanes) api.S.swimLanes = emptySwimLaneState();
  bindSwimLanePointer(api);
  refreshSwimLaneChoices(api);
  const toggle = $('#swimlanes-on');
  const orientation = $('#swimlanes-orientation');
  const group = $('#swimlanes-group');
  if (toggle) {
    toggle.checked = !!api.S.swimLanes.on;
    toggle.onchange = () => {
      api.S.swimLanes.on = toggle.checked;
      if (toggle.checked) applySwimLaneLayout(api, { fit: true });
      api.applyVisibility();
      renderLaneList(api);
    };
  }
  if (orientation) {
    orientation.value = api.S.swimLanes.orientation || 'horizontal';
    orientation.onchange = () => {
      api.S.swimLanes.orientation = orientation.value === 'vertical' ? 'vertical' : 'horizontal';
      if (api.S.swimLanes.on) applySwimLaneLayout(api, { fit: true });
      renderLaneList(api);
    };
  }
  if (group) {
    group.value = api.S.swimLanes.groupBy || 'type';
    group.onchange = () => {
      api.S.swimLanes.groupBy = group.value.trim() || 'type';
      api.S.swimLanes.order = [];
      api.S.swimLanes.sizes = {};
      api.S.swimLanes.collapsed = [];
      if (api.S.swimLanes.on) applySwimLaneLayout(api, { fit: true });
      api.applyVisibility();
      renderLaneList(api);
    };
  }
  renderLaneList(api);
}

export function syncSwimLaneControls(api) {
  refreshSwimLaneChoices(api);
  renderLaneList(api);
}

export function isLaneSummary(id) {
  return isLaneSummaryId(id);
}

export { emptySwimLaneState };
