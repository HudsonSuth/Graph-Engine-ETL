// Draw containment boxes on the Explore overlay and keep move / collapse in sync.
import {
  buildContainmentForest, containerBoxes, descendantsOf, hiddenByCollapsedContainers,
  isContainerGroupId, moveContainer, pointInBox,
} from '../shared/container-nodes.js';

const $ = s => document.querySelector(s);

function graphNodes(api) {
  const rows = [];
  api.graph.forEachNode((id, attr) => {
    const item = attr.item || {};
    if (item.supernode) return;
    rows.push({
      id,
      type: item.type || attr.nodeType || '',
      label: item.label || attr.label || id,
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
    if (item.meta) return;
    rows.push({ id, source, target, type: item.type || attr.edgeType || '' });
  });
  return rows;
}

function allowedLoaded(api) {
  const ids = [];
  api.graph.forEachNode(id => {
    if (api.S.supernodeHidden?.has(id)) return;
    ids.push(id);
  });
  return ids;
}

export function refreshContainers(api) {
  const { S } = api;
  if (!S.containers) S.containers = { on: true, collapsed: new Set() };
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

export function containerMemberBoxes(api, viewportNodes) {
  const forest = api.S.containers?.forest;
  if (!api.S.containers?.on || !forest) return [];
  const members = {};
  for (const node of viewportNodes) members[node.id] = node.block || node;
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
    const caption = box.collapsed
      ? `${box.label} · ${box.childCount} hidden`
      : `${box.label} · ${box.childCount}`;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const width = ctx.measureText(caption).width;
    ctx.fillStyle = panel;
    ctx.fillRect(box.x + 6, box.y + 3, width + 10, 14);
    ctx.fillStyle = style.stroke || text;
    ctx.fillText(caption, box.x + 11, box.y + 10);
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
  return moved;
}

export function collapseContainer(api, id) {
  if (!api.S.containers) refreshContainers(api);
  const forest = api.S.containers.forest;
  if (!forest?.containers.some(item => item.id === id) && !isContainerGroupId(id)) return false;
  api.S.containers.collapsed.add(id);
  refreshContainers(api);
  api.applyVisibility();
  api.scheduleLabelPlan?.();
  if (api.S.layout?.nested) api.runLayout?.({ full: true });
  return true;
}

export function expandContainer(api, id) {
  if (!api.S.containers?.collapsed) return false;
  api.S.containers.collapsed.delete(id);
  refreshContainers(api);
  api.applyVisibility();
  api.scheduleLabelPlan?.();
  if (api.S.layout?.nested) api.runLayout?.({ full: true });
  return true;
}

export function toggleContainer(api, id) {
  if (api.S.containers?.collapsed?.has(id)) return expandContainer(api, id);
  return collapseContainer(api, id);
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
    if (renderer && api.graph.hasNode(hit.id)) {
      const display = renderer.getNodeDisplayData(hit.id);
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
  if (!api.S.containers) api.S.containers = { on: true, collapsed: new Set(), wrong: false };
  bindContainerPointer(api);
  const toggle = $('#containers-on');
  if (toggle) {
    toggle.checked = api.S.containers.on !== false;
    toggle.onchange = () => {
      api.S.containers.on = toggle.checked;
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
    else api.toast?.('Collapsed container');
  };
  if (expandBtn) expandBtn.onclick = () => {
    const id = [...api.S.selected][0];
    if (!id || !expandContainer(api, id)) api.toast?.('Select a collapsed container to expand');
    else api.toast?.('Expanded container');
  };
}

export function containerDetails(api, id) {
  const forest = api.S.containers?.forest;
  const container = forest?.containers.find(item => item.id === id);
  if (!container) return '';
  const state = api.S.containers.collapsed.has(id) ? 'collapsed' : 'expanded';
  return `<p class="muted small">Container · ${state} · ${container.children.length} visible children · depth ${container.depth}</p>`;
}
