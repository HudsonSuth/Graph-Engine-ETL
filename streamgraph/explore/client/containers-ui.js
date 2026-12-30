// Draw containment boxes on the Explore overlay and keep move / collapse in sync.
import {
  buildContainmentForest, containerBoxes, descendantsOf, hiddenByCollapsedContainers,
  isContainerGroupId, moveContainer, pointInBox,
} from '../shared/container-nodes.js';
import {
  collapseContainerInPlace, containerCollapseView, containerIdFromSummary,
  emptyContainerCollapseState, expandContainerInPlace, isContainerMetaEdgeId,
  isContainerSummaryId, summaryIdFor,
} from '../shared/container-collapse.js';
import { isMetaEdgeId, isSupernodeId } from '../shared/supernodes.js';
import { formatLayoutLabel, regionGeometry } from '../shared/layout-labels.js';

const $ = s => document.querySelector(s);

function graphNodes(api) {
  const rows = [];
  api.graph.forEachNode((id, attr) => {
    const item = attr.item || {};
    if (item.supernode || isSupernodeId(id) || item.containerSummary && isContainerSummaryId(id)) return;
    if (isContainerSummaryId(id)) return;
    rows.push({
      id,
      type: item.type || attr.nodeType || '',
      label: api.S.containers?.originalLabels?.[id] || item.label || attr.label || id,
      properties: item.properties || {},
      parent: item.parent,
      parentId: item.parentId,
      groupId: item.groupId,
    });
  });
  return rows;
}

function graphLinks(api) {
  const rows = [];
  api.graph.forEachEdge((id, attr, source, target) => {
    const item = attr.item || {};
    if (item.meta || item.containerMeta || isMetaEdgeId(id) || isContainerMetaEdgeId(id)) return;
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

function allowedLoaded(api) {
  const ids = [];
  api.graph.forEachNode(id => {
    if (api.S.supernodeHidden?.has(id) || isContainerSummaryId(id) || isSupernodeId(id)) return;
    ids.push(id);
  });
  return ids;
}

function collapseState(api) {
  const { S } = api;
  if (!S.containers) S.containers = { on: true, collapsed: new Set(), snapshots: {}, wrong: false };
  if (!S.containers.collapsed) S.containers.collapsed = new Set();
  if (!S.containers.snapshots) S.containers.snapshots = {};
  return {
    collapsed: [...S.containers.collapsed],
    snapshots: S.containers.snapshots,
  };
}

function writeCollapseState(api, state) {
  api.S.containers.collapsed = new Set(state.collapsed || []);
  api.S.containers.snapshots = state.snapshots || {};
}

function summaryItem(group) {
  return {
    kind: 'node',
    id: group.id,
    type: 'Container',
    label: group.label,
    containerSummary: true,
    version: 1,
    sources: [],
    properties: {
      count: group.count,
      containerId: group.containerId,
      members: group.members.join(', '),
    },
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
    containerMeta: true,
    version: 1,
    sources: [],
    properties: { count: edge.count, types: edge.types, links: edge.linkIds },
  };
}

function dropContainerMetaEdges(api) {
  const drop = [];
  api.graph.forEachEdge(id => {
    if (isContainerMetaEdgeId(id) || api.graph.getEdgeAttribute(id, 'item')?.containerMeta) drop.push(id);
  });
  for (const id of drop) if (api.graph.hasEdge(id)) api.graph.dropEdge(id);
}

function dropVirtualSummaries(api, live = new Set()) {
  const drop = [];
  api.graph.forEachNode(id => {
    if (isContainerSummaryId(id) && !live.has(id)) drop.push(id);
  });
  for (const id of drop) if (api.graph.hasNode(id)) api.graph.dropNode(id);
}

function restoreParentLabels(api) {
  api.graph.forEachNode((id, attr) => {
    const item = attr.item;
    if (!item?.containerSummary || isContainerSummaryId(id)) return;
    const original = api.S.containers?.originalLabels?.[id];
    if (original) {
      api.graph.mergeNodeAttributes(id, { item: { ...item, label: original, containerSummary: false, hiddenCount: 0 } });
      api.restyleNode?.(id);
    }
  });
}

export function syncContainerCollapseDrawing(api) {
  const { S, graph } = api;
  if (!S.containers) S.containers = { on: true, collapsed: new Set(), snapshots: {}, wrong: false };
  if (!S.containers.originalLabels) S.containers.originalLabels = {};
  dropContainerMetaEdges(api);
  if (!S.containers.on) {
    dropVirtualSummaries(api);
    restoreParentLabels(api);
    S.containerHidden = new Set();
    S.containerMetaEdges = [];
    return null;
  }
  const forest = S.containers.forest;
  const view = containerCollapseView(collapseState(api), {
    forest,
    nodes: graphNodes(api),
    links: graphLinks(api),
    positions: currentPositions(api),
    wrong: !!S.containers.collapseWrong,
  });
  S.containerHidden = new Set(view.hiddenMembers);
  S.containerMetaEdges = view.metaEdges;
  const liveSummaries = new Set(view.nodes.filter(node => isContainerSummaryId(node.id)).map(node => node.id));
  dropVirtualSummaries(api, liveSummaries);

  const collapsedParents = new Set(view.groups.filter(group => !group.virtual).map(group => group.id));
  graph.forEachNode((id, attr) => {
    const item = attr.item || {};
    if (isContainerSummaryId(id) || isSupernodeId(id) || item.supernode) return;
    if (collapsedParents.has(id)) {
      if (!S.containers.originalLabels[id]) S.containers.originalLabels[id] = item.label || attr.label || id;
      const group = view.groups.find(entry => entry.id === id);
      graph.mergeNodeAttributes(id, {
        item: { ...item, label: group?.label || item.label, containerSummary: true, hiddenCount: group?.count || 0 },
      });
      api.restyleNode?.(id);
    } else if (item.containerSummary) {
      const original = S.containers.originalLabels[id] || item.label;
      graph.mergeNodeAttributes(id, { item: { ...item, label: original, containerSummary: false, hiddenCount: 0 } });
      api.restyleNode?.(id);
    }
  });

  for (const node of view.nodes) {
    if (!isContainerSummaryId(node.id)) continue;
    const group = view.groups.find(entry => entry.id === node.id);
    if (!group) continue;
    const item = summaryItem(group);
    if (!graph.hasNode(node.id)) {
      graph.addNode(node.id, { item, type: 'Container', x: node.x, y: node.y, placed: true });
    } else {
      graph.mergeNodeAttributes(node.id, { item, type: 'Container', x: node.x, y: node.y, placed: true });
    }
    api.restyleNode?.(node.id);
    const size = 12 + 3.2 * Math.sqrt(group.count || 1);
    graph.mergeNodeAttributes(node.id, {
      size,
      shape: 'square',
      label: group.label,
      color: api.S.style?.colors?.select || '#2F5F8A',
    });
  }

  for (const edge of view.metaEdges) {
    if (!graph.hasNode(edge.source) || !graph.hasNode(edge.target)) continue;
    if (graph.hasEdge(edge.id)) graph.dropEdge(edge.id);
    const item = metaItem(edge);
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

export function refreshContainers(api) {
  const { S } = api;
  if (!S.containers) S.containers = { on: true, collapsed: new Set(), snapshots: {}, wrong: false };
  if (!S.containers.collapsed) S.containers.collapsed = new Set();
  const allowed = allowedLoaded(api);
  const forest = buildContainmentForest(graphNodes(api), graphLinks(api), {
    allowedIds: allowed,
    wrong: !!S.containers.wrong,
  });
  S.containers.forest = forest;
  S.containerHidden = S.containers.on
    ? hiddenByCollapsedContainers(forest, S.containers.collapsed)
    : new Set();
  return forest;
}

function projectRect(renderer, rect) {
  const a = renderer.graphToViewport({ x: rect.x, y: rect.y });
  const b = renderer.graphToViewport({ x: rect.x + rect.w, y: rect.y + rect.h });
  return {
    x: Math.min(a.x, b.x),
    y: Math.min(a.y, b.y),
    w: Math.abs(b.x - a.x),
    h: Math.abs(b.y - a.y),
  };
}

export function containerMemberBoxes(api, viewportNodes) {
  const forest = api.S.containers?.forest;
  if (!api.S.containers?.on || !forest) return [];
  const renderer = api.renderer?.();
  if (api.S.swimLanes?.on && renderer) {
    const members = {};
    api.graph.forEachNode((id, attr) => {
      if (!Number.isFinite(attr.x) || !Number.isFinite(attr.y)) return;
      if (api.S.swimLaneHidden?.has(id) || api.S.containerHidden?.has(id) || api.S.hiddenTypes?.has(attr.item?.type || attr.type)) return;
      if (renderer.getNodeState?.(id)?.isHidden) return;
      const view = viewportNodes.find(node => node.id === id);
      const block = view?.block;
      const scaleX = (() => {
        const a = renderer.graphToViewport({ x: 0, y: 0 });
        const b = renderer.graphToViewport({ x: 1, y: 0 });
        return Math.abs(b.x - a.x) || 1;
      })();
      const scaleY = (() => {
        const a = renderer.graphToViewport({ x: 0, y: 0 });
        const b = renderer.graphToViewport({ x: 0, y: 1 });
        return Math.abs(b.y - a.y) || 1;
      })();
      const w = (block?.w || 72) / scaleX;
      const h = (block?.h || 36) / scaleY;
      members[id] = { x: attr.x - w / 2, y: attr.y - h / 2, w, h };
    });
    return containerBoxes(forest, members, {
      collapsed: api.S.containers.collapsed,
      wrong: !!api.S.containers.wrong,
      yUp: true,
    }).map(box => ({ ...box, ...projectRect(renderer, box) }));
  }
  const members = {};
  for (const node of viewportNodes) members[node.id] = node.block || node;
  for (const box of viewportNodes) {
    if (!isContainerSummaryId(box.id)) continue;
    const containerId = containerIdFromSummary(box.id);
    members[containerId] = box.block || box;
  }
  return containerBoxes(forest, members, {
    collapsed: api.S.containers.collapsed,
    wrong: !!api.S.containers.wrong,
  });
}

export function drawContainerBoxes(ctx, boxes, { text = '#111827', panel = '#FFFFFF' } = {}) {
  for (const box of boxes) {
    const style = box.style || {};
    ctx.save();
    ctx.fillStyle = style.fill || 'rgba(47,95,138,0.12)';
    ctx.strokeStyle = style.stroke || '#2F5F8A';
    ctx.lineWidth = style.width || 2;
    if (style.dash?.length) ctx.setLineDash(style.dash);
    ctx.beginPath();
    ctx.rect(box.x, box.y, box.w, box.h);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);
    const geom = regionGeometry({
      outer: { x: box.x, y: box.y, w: box.w, h: box.h },
      collapsed: !!box.collapsed,
      kind: 'container',
      headerPlacement: 'top-left-chip',
      yUp: false,
    });
    const caption = formatLayoutLabel(box.collapsed ? 'collapsedContainer' : 'container', {
      name: box.label,
      label: box.label,
      count: box.childCount,
      hiddenCount: box.childCount,
      childCount: box.childCount,
      collapsed: !!box.collapsed,
    });
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const width = ctx.measureText(caption).width;
    const chip = geom.headerRect;
    ctx.fillStyle = panel;
    ctx.fillRect(chip.x + 6, chip.y + 3, Math.min(chip.w - 12, width + 10), Math.max(14, chip.h - 4));
    ctx.fillStyle = style.stroke || text;
    ctx.fillText(caption, chip.x + 11, chip.y + chip.h / 2);
    box.headerRect = chip;
    box.contentRect = geom.contentRect;
    box.labelAnchor = geom.labelAnchor;
    ctx.restore();
  }
}

export function hitContainer(boxes, point) {
  const hits = boxes.filter(box => pointInBox(point, box));
  hits.sort((a, b) => b.depth - a.depth || (a.w * a.h) - (b.w * b.h));
  return hits[0] || null;
}

export function moveContainerMembers(api, parentId, dx, dy, { includeParent = true } = {}) {
  const forest = api.S.containers?.forest;
  if (!api.S.containers?.on || !forest) return [];
  const positions = {};
  api.graph.forEachNode((id, attr) => {
    if (Number.isFinite(attr.x) && Number.isFinite(attr.y)) positions[id] = { x: attr.x, y: attr.y };
  });
  const next = moveContainer(positions, forest, parentId, dx, dy, { wrong: !!api.S.containers.wrong });
  const moved = [];
  const ids = includeParent ? [parentId, ...descendantsOf(forest, parentId)] : descendantsOf(forest, parentId);
  for (const id of ids) {
    if (!next[id] || !api.graph.hasNode(id)) continue;
    api.graph.mergeNodeAttributes(id, { x: next[id].x, y: next[id].y, placed: true });
    moved.push(id);
  }
  const summaryId = summaryIdFor(parentId, forest);
  if (summaryId !== parentId && api.graph.hasNode(summaryId) && Number.isFinite(api.graph.getNodeAttribute(summaryId, 'x'))) {
    api.graph.mergeNodeAttributes(summaryId, {
      x: api.graph.getNodeAttribute(summaryId, 'x') + dx,
      y: api.graph.getNodeAttribute(summaryId, 'y') + dy,
      placed: true,
    });
    moved.push(summaryId);
  }
  return moved;
}

function resolveContainerId(api, id) {
  if (!id) return null;
  const containerId = containerIdFromSummary(id);
  const forest = api.S.containers?.forest;
  if (forest?.containers.some(item => item.id === containerId) || isContainerGroupId(containerId)) return containerId;
  return null;
}

export function collapseContainer(api, id) {
  if (!api.S.containers) refreshContainers(api);
  const containerId = resolveContainerId(api, id);
  if (!containerId) return false;
  const forest = api.S.containers.forest;
  const collapsed = collapseContainerInPlace(collapseState(api), containerId, {
    forest,
    nodes: graphNodes(api),
    links: graphLinks(api),
    positions: currentPositions(api),
    wrong: !!api.S.containers.collapseWrong,
  });
  if (!collapsed.ok) return false;
  writeCollapseState(api, collapsed.state);
  for (const [nodeId, point] of Object.entries(collapsed.positions)) {
    if (api.graph.hasNode(nodeId)) api.graph.mergeNodeAttributes(nodeId, { x: point.x, y: point.y, placed: true });
  }
  refreshContainers(api);
  api.applyVisibility();
  api.scheduleLabelPlan?.();
  api.showDetails?.();
  api.renderer?.()?.refresh?.();
  return true;
}

export function expandContainer(api, id) {
  if (!api.S.containers?.collapsed) return false;
  const containerId = resolveContainerId(api, id);
  if (!containerId) return false;
  const expanded = expandContainerInPlace(collapseState(api), containerId, {
    forest: api.S.containers.forest,
    nodes: graphNodes(api),
    links: graphLinks(api),
    positions: currentPositions(api),
    wrong: !!api.S.containers.collapseWrong,
  });
  if (!expanded.ok) return false;
  writeCollapseState(api, expanded.state);
  for (const [nodeId, point] of Object.entries(expanded.positions)) {
    if (api.graph.hasNode(nodeId)) api.graph.mergeNodeAttributes(nodeId, { x: point.x, y: point.y, placed: true });
  }
  refreshContainers(api);
  api.applyVisibility();
  api.scheduleLabelPlan?.();
  api.showDetails?.();
  api.renderer?.()?.refresh?.();
  return true;
}

export function toggleContainer(api, id) {
  const containerId = resolveContainerId(api, id) || id;
  if (api.S.containers?.collapsed?.has(containerId)) return expandContainer(api, containerId);
  return collapseContainer(api, containerId);
}

function graphDelta(api, from, to) {
  const renderer = api.renderer?.();
  if (!renderer) return { dx: 0, dy: 0 };
  const a = renderer.viewportToFramedGraph(from);
  const b = renderer.viewportToFramedGraph(to);
  return { dx: b.x - a.x, dy: b.y - a.y };
}

function bindContainerPointer(api) {
  const host = document.querySelector('#canvas');
  if (!host || host.dataset.containerPointer === '1') return;
  host.dataset.containerPointer = '1';
  let drag = null;
  host.addEventListener('mousedown', event => {
    if (event.button !== 0 || !api.S.containers?.on) return;
    const rect = host.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const boxes = api.S.containerBoxes || [];
    const hit = hitContainer(boxes, point);
    if (!hit) return;
    const renderer = api.renderer?.();
    const summaryId = summaryIdFor(hit.id, api.S.containers.forest);
    const dragId = api.graph.hasNode(hit.id) ? hit.id : summaryId;
    if (renderer && api.graph.hasNode(dragId)) {
      const display = renderer.getNodeDisplayData(dragId);
      if (display) {
        const vp = renderer.framedGraphToViewport({ x: display.x, y: display.y });
        if (Math.hypot(vp.x - point.x, vp.y - point.y) < 18) return; // node drag stays with the renderer
      }
    }
    drag = { id: hit.id, point, moved: false };
  });
  window.addEventListener('mousemove', event => {
    if (!drag) return;
    const rect = host.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const { dx, dy } = graphDelta(api, drag.point, point);
    if (!dx && !dy) return;
    drag.moved = true;
    moveContainerMembers(api, drag.id, dx, dy, { includeParent: api.graph.hasNode(drag.id) });
    drag.point = point;
    api.scheduleLabelPlan?.();
    api.renderer?.()?.refresh?.();
  });
  window.addEventListener('mouseup', () => {
    if (drag?.moved) api.scheduleLabelPlan?.();
    drag = null;
  });
}

export function bindContainers(api) {
  if (!api.S.containers) api.S.containers = { on: true, collapsed: new Set(), snapshots: {}, wrong: false };
  bindContainerPointer(api);
  const toggle = $('#containers-on');
  if (toggle) {
    toggle.checked = api.S.containers.on !== false;
    toggle.onchange = () => {
      api.S.containers.on = toggle.checked;
      api.S.containers.hierarchyOptIn = toggle.checked;
      refreshContainers(api);
      api.applyVisibility();
      api.scheduleLabelPlan?.();
    };
  }
  const collapseBtn = $('#collapse-container');
  const expandBtn = $('#expand-container');
  if (collapseBtn) collapseBtn.onclick = () => {
    const id = [...api.S.selected][0];
    if (!id || !collapseContainer(api, id)) api.toast?.('Select a container parent to collapse');
    else api.toast?.('Collapsed container into a summary node');
  };
  if (expandBtn) expandBtn.onclick = () => {
    const id = [...api.S.selected][0];
    if (!id || !expandContainer(api, id)) api.toast?.('Select a collapsed container to expand');
    else api.toast?.('Expanded container in place');
  };
}

export function containerDetails(api, id) {
  const forest = api.S.containers?.forest;
  const containerId = containerIdFromSummary(id);
  const container = forest?.containers.find(item => item.id === containerId);
  if (!container) return '';
  const collapsed = api.S.containers.collapsed.has(containerId);
  const hidden = descendantsOf(forest, containerId).length;
  const state = collapsed ? 'collapsed' : 'expanded';
  const action = collapsed
    ? `<button type="button" id="details-expand-container">Expand container</button>`
    : `<button type="button" id="details-collapse-container">Collapse container</button>`;
  return `<p class="muted small">Container · ${state} · ${container.children.length} children · ${hidden} descendants · depth ${container.depth}</p>
    <p class="small">${collapsed ? 'Shown as one summary node. Boundary links attach to this summary.' : 'Click the header toggle, or use Collapse container, to draw this box as one summary node.'}</p>
    <div class="row">${action}</div>`;
}

export function bindContainerDetails(api, id) {
  const collapseBtn = $('#details-collapse-container');
  const expandBtn = $('#details-expand-container');
  if (collapseBtn) collapseBtn.onclick = () => {
    if (collapseContainer(api, id)) api.toast?.('Collapsed container into a summary node');
  };
  if (expandBtn) expandBtn.onclick = () => {
    if (expandContainer(api, id)) api.toast?.('Expanded container in place');
  };
}

export function isContainerSummary(id) {
  return isContainerSummaryId(id);
}

export { emptyContainerCollapseState };
