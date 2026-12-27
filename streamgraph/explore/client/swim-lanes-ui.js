// Draw swim-lane bands on the Explore overlay and keep reorder / resize /
// collapse in sync with the shared swim-lane layout.
import { nodeBlockBox } from '../shared/labels.js';
import {
  categoricalProperties, clampNodePosition, collapseLaneInPlace, emptySwimLaneState,
  expandLaneInPlace, isLaneMetaEdgeId, isLaneSummaryId, laneKeyFromSummary,
  laneSummaryId, layoutSwimLanes, moveLane, resizeLane, swimLaneView,
} from '../shared/swim-lanes.js';
import { buildContainmentForest } from '../shared/container-nodes.js';
import {
  assignLaneToPool, collapsePoolInPlace, createPool,
  expandPoolInPlace, isPoolMetaEdgeId, isPoolSummaryId, layoutSwimPools, movePool,
  poolKeyFromSummary, renamePool, swimPoolView, ungroupPools,
} from '../shared/swim-pools.js';
import {
  formatLayoutLabel, layoutLabelColors, regionGeometry,
} from '../shared/layout-labels.js';

const $ = s => document.querySelector(s);

function viewScaleOf(api) {
  const renderer = api.renderer?.();
  if (!renderer) return 1;
  const a = renderer.graphToViewport({ x: 0, y: 0 });
  const b = renderer.graphToViewport({ x: 1, y: 0 });
  return Math.abs(b.x - a.x) || 1;
}

function graphNodes(api, viewScale = 1) {
  const rows = [];
  // Keep card graph sizes close to their pixel boxes. Inflating by 1/scale after
  // every fit makes the drawing grow faster than the camera can compensate.
  const scale = Math.max(0.85, Number(viewScale) > 0 ? Number(viewScale) : 1);
  api.graph.forEachNode((id, attr) => {
    const item = attr.item || {};
    // Collapsed container parents stay in their lane so a saved nested drawing
    // restores the same membership after reload. Virtual summary ids stay out.
    const collapsedParent = item.containerSummary && !String(id).startsWith('cs:');
    if (item.supernode || (item.containerSummary && !collapsedParent) || item.laneSummary || item.poolSummary || isLaneSummaryId(id) || isPoolSummaryId(id)) return;
    if (api.S.supernodeHidden?.has(id) || api.S.containerHidden?.has(id)) return;
    if (api.S.hiddenTypes?.has(item.type || attr.nodeType || attr.type)) return;
    if (api.S.manualHidden?.has(id)) return;
    const label = item.label || attr.label || id;
    const type = item.type || attr.nodeType || attr.type || '';
    const pixel = nodeBlockBox({ id, x: 0, y: 0, label, name: label, type, fontSize: 13 });
    rows.push({
      id,
      type,
      label,
      properties: item.properties || {},
      w: Math.max(34, pixel.w / scale),
      h: Math.max(24, pixel.h / scale),
    });
  });
  return rows;
}

function graphLinks(api) {
  const rows = [];
  api.graph.forEachEdge((id, attr, source, target) => {
    const item = attr.item || {};
    if (item.meta || item.containerMeta || item.laneMeta || item.poolMeta) return;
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

function layoutForest(api, nodes, links) {
  if (!api.S.containers?.on) return null;
  // Collapsed children are omitted from layout nodes, so rebuild from the live
  // forest that still knows those members. Otherwise restore drops the container
  // and packs the summary card against the lane header.
  if (api.S.containers.forest?.containers?.length) return api.S.containers.forest;
  return buildContainmentForest(nodes, links);
}

function layoutOptions(api, state, nodes, links) {
  const forest = layoutForest(api, nodes, links);
  if (forest) state.forest = forest;
  return {
    ...state,
    forest,
    containersOn: !!api.S.containers?.on,
    collapsedContainers: [...(api.S.containers?.collapsed || [])],
    wrong: !!state.wrong,
  };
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

function poolMetaItem(edge) {
  return {
    kind: 'link',
    id: edge.id,
    type: edge.label || (edge.count > 1 ? `×${edge.count}` : 'meta'),
    label: edge.count > 1 ? `×${edge.count}` : (Object.keys(edge.types || {})[0] || 'link'),
    fromId: edge.source,
    toId: edge.target,
    directed: edge.directed,
    meta: true,
    poolMeta: true,
    version: 1,
    sources: [],
    properties: { count: edge.count, types: edge.types, links: edge.linkIds },
  };
}

function dropPoolMetaEdges(api) {
  const drop = [];
  api.graph.forEachEdge(id => {
    if (isPoolMetaEdgeId(id) || api.graph.getEdgeAttribute(id, 'item')?.poolMeta) drop.push(id);
  });
  for (const id of drop) if (api.graph.hasEdge(id)) api.graph.dropEdge(id);
}

function dropPoolSummaries(api, live = new Set()) {
  const drop = [];
  api.graph.forEachNode(id => {
    if (isPoolSummaryId(id) && !live.has(id)) drop.push(id);
  });
  for (const id of drop) if (api.graph.hasNode(id)) api.graph.dropNode(id);
}

export function refreshSwimLaneChoices(api) {
  const list = $('#swim-group-list');
  if (!list) return;
  const keys = categoricalProperties(graphNodes(api));
  list.innerHTML = keys.map(key => `<option value="${key}"></option>`).join('');
}

function framedPoint(renderer, point) {
  const vp = renderer.graphToViewport({ x: point.x, y: point.y });
  return renderer.viewportToFramedGraph(vp);
}

function fitGroupedCamera(api) {
  const renderer = api.renderer?.();
  if (!renderer) return;
  api.fitCamera?.(api.graph.filterNodes(id => !renderer.getNodeState(id)?.isHidden), false);
  renderer.refresh?.();
  const host = document.querySelector('#canvas');
  const viewW = host?.clientWidth || 1;
  const viewH = host?.clientHeight || 1;
  const state = laneState(api);
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const band of [...(state.poolBands || []), ...(state.bands || [])]) {
    if (!band || !Number.isFinite(band.x)) continue;
    for (const corner of [
      { x: band.x, y: band.y },
      { x: band.x + band.w, y: band.y },
      { x: band.x, y: band.y + band.h },
      { x: band.x + band.w, y: band.y + band.h },
    ]) {
      const point = renderer.graphToViewport(corner);
      minX = Math.min(minX, point.x); maxX = Math.max(maxX, point.x);
      minY = Math.min(minY, point.y); maxY = Math.max(maxY, point.y);
    }
  }
  if (!Number.isFinite(minX)) return;
  const pad = 18;
  const overflowX = Math.max(0, pad - minX, maxX - (viewW - pad));
  const overflowY = Math.max(0, pad - minY, maxY - (viewH - pad));
  if (overflowX > 0 || overflowY > 0) {
    const cam = renderer.getCamera().getState();
    const grow = Math.max((maxX - minX + pad * 2) / viewW, (maxY - minY + pad * 2) / viewH, 1);
    renderer.getCamera().setState({ ...cam, ratio: Math.min(1.8, cam.ratio * grow) });
  }
}

export function applySwimLaneLayout(api, { fit = false, grown = 0 } = {}) {
  const state = laneState(api);
  if (!state.on) return null;
  const viewScale = viewScaleOf(api);
  const nodes = graphNodes(api, viewScale);
  const links = graphLinks(api);
  const options = layoutOptions(api, state, nodes, links);
  options.viewScale = viewScale;
  const laid = state.poolsOn
    ? layoutSwimPools(nodes, links, { ...options, wrong: !!state.poolWrong })
    : layoutSwimLanes(nodes, links, options);
  state.order = laid.order;
  state.bands = laid.bands;
  state.assignment = laid.assignment;
  state.poolBands = laid.poolBands || [];
  if (laid.poolOrder) state.poolOrder = laid.poolOrder;
  if (laid.lanePool) state.lanePool = laid.lanePool;
  if (laid.pools) state.pools = laid.pools.map(pool => ({ id: pool.id || pool.key, label: pool.label || pool.id || pool.key, lanes: [...(pool.lanes || [])] }));
  writePositions(api, laid.positions);
  syncSwimLaneDrawing(api);
  api.scheduleLabelPlan?.();
  api.renderer?.()?.refresh?.();
  if (fit && api.renderer?.()) {
    fitGroupedCamera(api);
    api.renderer?.()?.refresh?.();
    if (grown < 1) return applySwimLaneLayout(api, { fit: true, grown: grown + 1 });
  }
  return laid;
}

function growLanesForViewportCards(api) {
  if (api._swimLaneGrown === 'final') return false;
  const renderer = api.renderer?.();
  if (!renderer) return false;
  const state = laneState(api);
  const lanes = currentLaneBands(api);
  if (!lanes.length) return false;
  let grew = false;
  const sizes = { ...(state.sizes || {}) };
  for (const lane of lanes) {
    if (lane.collapsed || !lane.contentRect) continue;
    let maxCardH = 36;
    let maxCardW = 72;
    api.graph.forEachNode(id => {
      if (state.assignment?.[id] !== lane.key) return;
      if (renderer.getNodeState(id)?.isHidden) return;
      const rec = api.S.labelPlanDetail?.nodes?.get?.(id);
      const box = rec?.block;
      if (box) {
        maxCardH = Math.max(maxCardH, box.h);
        maxCardW = Math.max(maxCardW, box.w);
        return;
      }
      const display = renderer.getNodeDisplayData(id);
      if (!display) return;
      const p = renderer.framedGraphToViewport({ x: display.x, y: display.y });
      maxCardH = Math.max(maxCardH, 40);
      maxCardW = Math.max(maxCardW, 80);
      void p;
    });
    for (const box of api.S.containerBoxes || []) {
      const cx = box.x + box.w / 2, cy = box.y + box.h / 2;
      if (cx < lane.x || cx > lane.x + lane.w || cy < lane.y || cy > lane.y + lane.h) continue;
      maxCardH = Math.max(maxCardH, box.h);
      maxCardW = Math.max(maxCardW, box.w);
    }
    const needH = Math.max(lane.headerRect?.h || 28, 28) + maxCardH + 28;
    const needW = maxCardW + 36;
    const graphBand = (state.bands || []).find(band => band.key === lane.key);
    if (!graphBand) continue;
    if (state.orientation === 'vertical') {
      if (lane.w + 1 < needW) {
        const scale = needW / Math.max(1, lane.w);
        sizes[lane.key] = Math.max(sizes[lane.key] || graphBand.w, graphBand.w * scale);
        grew = true;
      }
    } else if (lane.h + 1 < needH) {
      const scale = needH / Math.max(1, lane.h);
      sizes[lane.key] = Math.max(sizes[lane.key] || graphBand.h, graphBand.h * scale);
      grew = true;
    }
  }
  if (!grew) return false;
  api._swimLaneGrown = grownFlag(api);
  state.sizes = sizes;
  setTimeout(() => { api._swimLaneGrown = false; }, 50);
  return true;
}

function grownFlag(api) {
  return api._swimLaneGrown === true ? 'final' : true;
}

export function syncSwimLaneDrawing(api) {
  const state = laneState(api);
  dropLaneMetaEdges(api);
  dropPoolMetaEdges(api);
  if (!state.on) {
    dropLaneSummaries(api);
    dropPoolSummaries(api);
    api.S.swimLaneHidden = new Set();
    api.S.swimLaneMetaEdges = [];
    api.S.swimLaneBands = [];
    api.S.swimPoolBands = [];
    return null;
  }
  const view = state.poolsOn
    ? swimPoolView(state, {
      nodes: graphNodes(api),
      links: graphLinks(api),
      positions: currentPositions(api),
      wrong: !!state.poolWrong,
    })
    : swimLaneView(state, {
      nodes: graphNodes(api),
      links: graphLinks(api),
      positions: currentPositions(api),
      wrong: !!state.wrong,
    });
  api.S.swimLaneHidden = new Set(view.hiddenMembers);
  api.S.swimLaneMetaEdges = view.metaEdges;
  const live = new Set(view.nodes.filter(node => isLaneSummaryId(node.id)).map(node => node.id));
  dropLaneSummaries(api, live);
  const livePools = new Set(view.nodes.filter(node => isPoolSummaryId(node.id)).map(node => node.id));
  dropPoolSummaries(api, livePools);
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
      size: 4,
      shape: 'square',
      label: group.label,
      color: api.S.style?.colors?.select || '#2F5F8A',
      hiddenSummaryCard: true,
    });
  }
  for (const node of view.nodes) {
    if (!isPoolSummaryId(node.id)) continue;
    const group = (view.poolGroups || view.groups || []).find(entry => entry.id === node.id);
    if (!group) continue;
    const item = {
      kind: 'node', id: group.id, type: 'SwimPool', label: group.label, poolSummary: true,
      version: 1, sources: [], properties: { count: group.count, pool: group.key, members: group.members.join(', ') },
    };
    if (!api.graph.hasNode(node.id)) api.graph.addNode(node.id, { item, type: 'SwimPool', x: node.x, y: node.y, placed: true });
    else api.graph.mergeNodeAttributes(node.id, { item, type: 'SwimPool', x: node.x, y: node.y, placed: true });
    api.restyleNode?.(node.id);
    api.graph.mergeNodeAttributes(node.id, {
      size: 4,
      shape: 'square',
      label: group.label,
      color: '#1E406E',
      hiddenSummaryCard: true,
    });
  }
  for (const edge of view.metaEdges) {
    if (!api.graph.hasNode(edge.source) || !api.graph.hasNode(edge.target)) continue;
    if (api.graph.hasEdge(edge.id)) api.graph.dropEdge(edge.id);
    const item = edge.poolMeta ? poolMetaItem(edge) : metaItem(edge);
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

function projectRect(renderer, rect) {
  if (!rect) return null;
  const a = renderer.graphToViewport({ x: rect.x, y: rect.y });
  const b = renderer.graphToViewport({ x: rect.x + rect.w, y: rect.y + rect.h });
  return {
    x: Math.min(a.x, b.x),
    y: Math.min(a.y, b.y),
    w: Math.abs(b.x - a.x),
    h: Math.abs(b.y - a.y),
  };
}

function projectPoint(renderer, point) {
  if (!point) return null;
  return renderer.graphToViewport({ x: point.x, y: point.y });
}

function viewportBands(api, bands, kind = 'lane') {
  const renderer = api.renderer?.();
  if (!renderer) return [];
  const orientation = api.S?.swimLanes?.orientation || 'horizontal';
  return (bands || []).map(band => {
    const outer = projectRect(renderer, { x: band.x, y: band.y, w: band.w, h: band.h });
    const view = { ...band, ...outer };
    if (band.headerRect && band.contentRect) {
      const headerRect = projectRect(renderer, band.headerRect);
      const contentRect = projectRect(renderer, band.contentRect);
      const labelAnchor = projectPoint(renderer, band.labelAnchor);
      const summaryAnchor = projectPoint(renderer, band.summaryAnchor);
      return { ...view, headerRect, contentRect, labelAnchor, summaryAnchor, geometry: { headerRect, contentRect, labelAnchor, summaryAnchor } };
    }
    const geom = regionGeometry({
      outer,
      orientation,
      collapsed: !!band.collapsed,
      kind,
      yUp: false,
    });
    return { ...view, ...geom, geometry: geom };
  });
}

export function currentLaneBands(api) {
  const state = laneState(api);
  if (!state.on) return [];
  if (!state.bands?.length) {
    const viewScale = viewScaleOf(api);
    const nodes = graphNodes(api, viewScale);
    const links = graphLinks(api);
    const options = layoutOptions(api, state, nodes, links);
    options.viewScale = viewScale;
    const laid = state.poolsOn ? layoutSwimPools(nodes, links, options) : layoutSwimLanes(nodes, links, options);
    state.bands = laid.bands;
    state.order = laid.order;
    state.assignment = laid.assignment;
    state.poolBands = laid.poolBands || [];
  }
  const collapsedPools = new Set(state.poolCollapsed || []);
  const bands = state.poolsOn
    ? (state.bands || []).filter(band => !collapsedPools.has(state.lanePool?.[band.key]))
    : state.bands;
  return viewportBands(api, bands, 'lane');
}

export function currentPoolBands(api) {
  const state = laneState(api);
  if (!state.on || !state.poolsOn) return [];
  return viewportBands(api, state.poolBands || [], 'pool');
}

export function drawSwimPools(ctx, pools, {
  text = '#111827',
  panel = '#FFFFFF',
  orientation = 'horizontal',
  theme = 'light',
} = {}) {
  for (const pool of pools) {
    const geom = pool.headerRect ? pool : regionGeometry({
      outer: { x: pool.x, y: pool.y, w: pool.w, h: pool.h },
      orientation,
      collapsed: !!pool.collapsed,
      kind: 'pool',
      yUp: false,
    });
    const colors = layoutLabelColors(pool.collapsed ? 'collapsedPool' : 'pool', theme);
    const caption = formatLayoutLabel(pool.collapsed ? 'collapsedPool' : 'pool', {
      name: pool.label,
      label: pool.label,
      count: pool.count || 0,
      hiddenCount: pool.count || 0,
      collapsed: !!pool.collapsed,
    });
    ctx.save();
    ctx.fillStyle = pool.fill || colors.fill;
    ctx.strokeStyle = pool.stroke || colors.stroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.rect(pool.x, pool.y, pool.w, pool.h);
    ctx.fill();
    ctx.stroke();
    const header = geom.headerRect;
    ctx.fillStyle = panel || colors.panel;
    ctx.fillRect(header.x, header.y, header.w, header.h);
    ctx.fillStyle = pool.stroke || text || colors.text;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.save();
    ctx.beginPath();
    ctx.rect(header.x, header.y, header.w, header.h);
    ctx.clip();
    if (!pool.collapsed && orientation !== 'vertical' && geom.headerPlacement === 'left-rail') {
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.translate(header.x + header.w / 2, header.y + header.h / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText(caption, 0, 0);
    } else {
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(caption, header.x + 8, header.y + header.h / 2);
    }
    ctx.restore();
    ctx.restore();
  }
}

export function drawSwimLanes(ctx, bands, {
  text = '#111827',
  panel = '#FFFFFF',
  muted = '#5B6475',
  orientation = 'horizontal',
  theme = 'light',
} = {}) {
  for (const band of bands) {
    const geom = band.headerRect ? band : regionGeometry({
      outer: { x: band.x, y: band.y, w: band.w, h: band.h },
      orientation,
      collapsed: !!band.collapsed,
      kind: 'lane',
      yUp: false,
    });
    const colors = layoutLabelColors(band.collapsed ? 'collapsedLane' : 'lane', theme);
    const caption = formatLayoutLabel(band.collapsed ? 'collapsedLane' : 'lane', {
      name: band.label,
      label: band.label,
      count: band.count || 0,
      hiddenCount: band.count || 0,
      collapsed: !!band.collapsed,
    });
    ctx.save();
    ctx.fillStyle = band.fill || 'rgba(47,95,138,0.10)';
    ctx.strokeStyle = band.stroke || colors.stroke;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.rect(band.x, band.y, band.w, band.h);
    ctx.fill();
    ctx.stroke();
    const header = geom.headerRect;
    ctx.fillStyle = panel || colors.panel;
    ctx.fillRect(header.x, header.y, header.w, header.h);
    ctx.fillStyle = band.stroke || text || colors.text;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    let font = 12;
    ctx.font = `bold ${font}px system-ui, sans-serif`;
    while (font > 9 && ctx.measureText(caption).width > header.w - 14) {
      font -= 1;
      ctx.font = `bold ${font}px system-ui, sans-serif`;
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(header.x, header.y, header.w, header.h);
    ctx.clip();
    ctx.fillText(caption, header.x + 8, header.y + header.h / 2);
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
  const header = band.headerRect || regionGeometry({
    outer: { x: band.x, y: band.y, w: band.w, h: band.h },
    orientation,
    collapsed: !!band.collapsed,
    kind: 'lane',
    yUp: false,
  }).headerRect;
  return point.x >= header.x && point.x <= header.x + header.w
    && point.y >= header.y && point.y <= header.y + header.h;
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

export function collapsePool(api, key) {
  const state = laneState(api);
  const poolKey = poolKeyFromSummary(key);
  const collapsed = collapsePoolInPlace(state, poolKey, {
    nodes: graphNodes(api),
    links: graphLinks(api),
    positions: currentPositions(api),
    wrong: !!state.poolWrong,
  });
  if (!collapsed.ok) return false;
  api.S.swimLanes = collapsed.state;
  api.applyVisibility();
  applySwimLaneLayout(api, { fit: true });
  api.applyVisibility();
  api.scheduleLabelPlan?.();
  api.renderer?.()?.refresh?.();
  return true;
}

export function expandPool(api, key) {
  const state = laneState(api);
  const poolKey = poolKeyFromSummary(key);
  const expanded = expandPoolInPlace(state, poolKey, {
    nodes: graphNodes(api),
    links: graphLinks(api),
    positions: currentPositions(api),
    wrong: !!state.poolWrong,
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

export function togglePool(api, key) {
  const poolKey = poolKeyFromSummary(key);
  if ((laneState(api).poolCollapsed || []).includes(poolKey)) return expandPool(api, poolKey);
  return collapsePool(api, poolKey);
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
  if (!state.on || !api.graph.hasNode(id) || isLaneSummaryId(id) || isPoolSummaryId(id)) return;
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
    const pools = api.S.swimPoolBands || [];
    const poolHit = pools.find(pool => {
      const header = pool.headerRect || regionGeometry({
        outer: { x: pool.x, y: pool.y, w: pool.w, h: pool.h },
        orientation: laneState(api).orientation,
        collapsed: !!pool.collapsed,
        kind: 'pool',
        yUp: false,
      }).headerRect;
      return point.x >= header.x && point.x <= header.x + header.w
        && point.y >= header.y && point.y <= header.y + header.h;
    });
    if (poolHit) {
      drag = { kind: 'pool', key: poolHit.key, point, moved: false };
      event.preventDefault();
      return;
    }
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
    } else if (drag.kind === 'header' || drag.kind === 'pool') {
      if (Math.hypot(point.x - drag.point.x, point.y - drag.point.y) > 6) drag.moved = true;
    }
  });
  window.addEventListener('mouseup', event => {
    if (!drag) return;
    const hostRect = host.getBoundingClientRect();
    const point = { x: event.clientX - hostRect.left, y: event.clientY - hostRect.top };
    if (drag.kind === 'pool' && !drag.moved) {
      togglePool(api, drag.key);
    } else if (drag.kind === 'header' && !drag.moved) {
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
  const poolBlock = state.poolsOn ? `<div id="swim-pool-list">${(state.poolOrder || []).map((key, index) => {
    const collapsed = (state.poolCollapsed || []).includes(key);
    return `<div class="swim-lane-row swim-pool-row" data-pool="${key}">
      <span>${key}</span>
      <button type="button" data-pool-move="-1" ${index === 0 ? 'disabled' : ''}>Up</button>
      <button type="button" data-pool-move="1" ${index === (state.poolOrder || []).length - 1 ? 'disabled' : ''}>Down</button>
      <button type="button" data-pool-collapse>${collapsed ? 'Expand' : 'Collapse'}</button>
      <button type="button" data-pool-rename>Rename</button>
    </div>`;
  }).join('')}</div>` : '';
  host.innerHTML = poolBlock + order.map((key, index) => {
    const poolId = state.lanePool?.[key] || '';
    const collapsed = (state.collapsed || []).includes(key);
    const up = state.orientation === 'vertical' ? 'Left' : 'Up';
    const down = state.orientation === 'vertical' ? 'Right' : 'Down';
    const poolSelect = state.poolsOn
      ? `<select data-pool-assign>${(state.poolOrder || []).map(id => `<option value="${id}" ${id === poolId ? 'selected' : ''}>${id}</option>`).join('')}</select>`
      : '';
    return `<div class="swim-lane-row" data-lane="${key}">
      <span>${key}</span>
      ${poolSelect}
      <button type="button" data-move="-1" ${index === 0 ? 'disabled' : ''}>${up}</button>
      <button type="button" data-move="1" ${index === order.length - 1 ? 'disabled' : ''}>${down}</button>
      <button type="button" data-collapse>${collapsed ? 'Expand' : 'Collapse'}</button>
    </div>`;
  }).join('');
  host.querySelectorAll('.swim-pool-row').forEach(row => {
    const key = row.dataset.pool;
    row.querySelectorAll('[data-pool-move]').forEach(btn => {
      btn.onclick = () => {
        const moved = movePool(laneState(api), key, Number(btn.dataset.poolMove));
        if (!moved.ok) return;
        api.S.swimLanes = moved.state;
        applySwimLaneLayout(api, { fit: true });
        renderLaneList(api);
      };
    });
    const collapseBtn = row.querySelector('[data-pool-collapse]');
    if (collapseBtn) collapseBtn.onclick = () => togglePool(api, key);
    const renameBtn = row.querySelector('[data-pool-rename]');
    if (renameBtn) renameBtn.onclick = () => {
      const next = typeof prompt === 'function' ? prompt('Pool name', key) : key;
      if (!next) return;
      const renamed = renamePool(laneState(api), key, next);
      if (!renamed.ok) return;
      api.S.swimLanes = renamed.state;
      applySwimLaneLayout(api);
      renderLaneList(api);
    };
  });
  host.querySelectorAll('.swim-lane-row[data-lane]').forEach(row => {
    const key = row.dataset.lane;
    row.querySelectorAll('[data-move]').forEach(btn => {
      btn.onclick = () => reorderLaneBy(api, key, Number(btn.dataset.move));
    });
    const collapseBtn = row.querySelector('[data-collapse]');
    if (collapseBtn) collapseBtn.onclick = () => toggleLane(api, key);
    const assign = row.querySelector('[data-pool-assign]');
    if (assign) assign.onchange = () => {
      const assigned = assignLaneToPool(laneState(api), key, assign.value);
      api.S.swimLanes = assigned.state;
      applySwimLaneLayout(api, { fit: true });
      renderLaneList(api);
    };
  });
}

function ensurePoolControls() {
  if ($('#swim-pools-on')) return;
  const group = $('#swimlanes-group');
  const host = group?.parentElement;
  if (!host) return;
  const row = document.createElement('div');
  row.className = 'row small';
  row.innerHTML = '<label><input type="checkbox" id="swim-pools-on"> Pools</label><input id="swim-pool-by" list="swim-pool-by-list" value="auto" title="Pool grouping: auto, shop, geo, fibo, type, or a property"><datalist id="swim-pool-by-list"><option value="auto"><option value="shop"><option value="geo"><option value="fibo"><option value="type"><option value="pool"><option value="region"><option value="domain"></datalist><button type="button" id="swim-pool-add">+ pool</button><button type="button" id="swim-pool-off">Ungroup</button>';
  host.after(row);
}

function writePoolUrl(state) {
  if (typeof history === 'undefined' || !location?.href) return;
  const url = new URL(location.href);
  if (state.on) url.searchParams.set('swimlanes', state.orientation === 'vertical' ? 'vertical' : '1');
  else url.searchParams.delete('swimlanes');
  if (state.poolsOn) url.searchParams.set('swimPools', '1');
  else url.searchParams.delete('swimPools');
  if (state.poolBy && state.poolBy !== 'auto') url.searchParams.set('swimPoolBy', state.poolBy);
  else url.searchParams.delete('swimPoolBy');
  if (state.groupBy && state.groupBy !== 'type') url.searchParams.set('swimGroupBy', state.groupBy);
  history.replaceState(null, '', url);
}

export function bindSwimLanes(api) {
  if (!api.S.swimLanes) api.S.swimLanes = emptySwimLaneState();
  bindSwimLanePointer(api);
  refreshSwimLaneChoices(api);
  ensurePoolControls();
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
      writePoolUrl(api.S.swimLanes);
    };
  }
  if (orientation) {
    orientation.value = api.S.swimLanes.orientation || 'horizontal';
    orientation.onchange = () => {
      api.S.swimLanes.orientation = orientation.value === 'vertical' ? 'vertical' : 'horizontal';
      if (api.S.swimLanes.on) applySwimLaneLayout(api, { fit: true });
      renderLaneList(api);
      writePoolUrl(api.S.swimLanes);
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
      writePoolUrl(api.S.swimLanes);
    };
  }
  const poolsOn = $('#swim-pools-on');
  const poolBy = $('#swim-pool-by');
  const addPool = $('#swim-pool-add');
  const ungroup = $('#swim-pool-off');
  if (poolsOn) {
    poolsOn.checked = !!api.S.swimLanes.poolsOn;
    poolsOn.onchange = () => {
      api.S.swimLanes.poolsOn = poolsOn.checked;
      if (poolsOn.checked) {
        api.S.swimLanes.on = true;
        if ($('#swimlanes-on')) $('#swimlanes-on').checked = true;
        applySwimLaneLayout(api, { fit: true });
      }
      api.applyVisibility();
      renderLaneList(api);
      writePoolUrl(api.S.swimLanes);
    };
  }
  if (poolBy) {
    poolBy.value = api.S.swimLanes.poolBy || 'auto';
    poolBy.onchange = () => {
      api.S.swimLanes.poolBy = poolBy.value.trim() || 'auto';
      api.S.swimLanes.lanePool = {};
      api.S.swimLanes.pools = [];
      api.S.swimLanes.poolOrder = [];
      if (api.S.swimLanes.poolsOn) applySwimLaneLayout(api, { fit: true });
      renderLaneList(api);
      writePoolUrl(api.S.swimLanes);
    };
  }
  if (addPool) {
    addPool.onclick = () => {
      const name = typeof prompt === 'function' ? prompt('New pool name', 'Pool') : 'Pool';
      if (!name) return;
      const created = createPool(laneState(api), name);
      if (!created.ok) return;
      api.S.swimLanes = created.state;
      api.S.swimLanes.on = true;
      applySwimLaneLayout(api, { fit: true });
      renderLaneList(api);
      writePoolUrl(api.S.swimLanes);
    };
  }
  if (ungroup) {
    ungroup.onclick = () => {
      api.S.swimLanes = ungroupPools(laneState(api));
      if ($('#swim-pools-on')) $('#swim-pools-on').checked = false;
      applySwimLaneLayout(api, { fit: true });
      api.applyVisibility();
      renderLaneList(api);
      writePoolUrl(api.S.swimLanes);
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

export function isPoolSummary(id) {
  return isPoolSummaryId(id);
}

export { emptySwimLaneState };
