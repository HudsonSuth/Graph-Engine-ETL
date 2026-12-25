// Explicit supernodes on the Explore drawing: group a selection or collapse a
// community, draw meta-edges, and expand in place without relayout.
import {
  communityCollapseIds, communityMembers, emptySupernodeState, expandSupernodeInPlace,
  groupIntoSupernode, isMetaEdgeId, isSupernodeId, listCommunities, supernodeView,
} from '../shared/supernodes.js';

const $ = s => document.querySelector(s);

function originalNodes(api) {
  const rows = [];
  api.graph.forEachNode((id, attr) => {
    if (isSupernodeId(id) || attr.item?.supernode) return;
    rows.push({
      id,
      label: attr.item?.label || attr.label || id,
      type: attr.item?.type || attr.nodeType || '',
    });
  });
  return rows;
}

function originalLinks(api) {
  const rows = [];
  api.graph.forEachEdge((id, attr, source, target) => {
    if (isMetaEdgeId(id) || (attr.item?.meta && !attr.item?.containerMeta)) return;
    const item = attr.item || {};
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

function visibleOriginalIds(api) {
  const renderer = api.renderer();
  return api.graph.filterNodes(id => {
    if (isSupernodeId(id)) return !renderer.getNodeState(id).isHidden;
    return !renderer.getNodeState(id).isHidden || api.S.supernodeHidden?.has(id);
  });
}

function supernodeItem(group) {
  return {
    kind: 'node',
    id: group.id,
    type: 'Supernode',
    label: group.label,
    supernode: true,
    version: 1,
    sources: [],
    properties: {
      count: group.count,
      members: group.members.join(', '),
      community: group.community,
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
    version: 1,
    sources: [],
    properties: { count: edge.count, types: edge.types, links: edge.linkIds },
  };
}

function dropMetaEdges(api) {
  const drop = [];
  api.graph.forEachEdge(id => {
    const item = api.graph.getEdgeAttribute(id, 'item');
    if (isMetaEdgeId(id) || (item?.meta && !item?.containerMeta)) drop.push(id);
  });
  for (const id of drop) if (api.graph.hasEdge(id)) api.graph.dropEdge(id);
}

function dropSupernodeNodes(api) {
  const drop = [];
  api.graph.forEachNode(id => { if (isSupernodeId(id)) drop.push(id); });
  for (const id of drop) if (api.graph.hasNode(id)) api.graph.dropNode(id);
}

function syncDrawing(api) {
  const { S, graph } = api;
  const state = S.supernodes || emptySupernodeState();
  const nodes = originalNodes(api);
  const links = originalLinks(api);
  const positions = currentPositions(api);
  const view = supernodeView(state, { nodes, links, positions });
  S.supernodeHidden = new Set(view.hiddenMembers);
  dropMetaEdges(api);
  const live = new Set(state.groups.map(group => group.id));
  graph.forEachNode(id => {
    if (isSupernodeId(id) && !live.has(id) && graph.hasNode(id)) graph.dropNode(id);
  });
  for (const group of state.groups) {
    const item = supernodeItem(group);
    if (!graph.hasNode(group.id)) {
      graph.addNode(group.id, { item, type: 'Supernode', x: group.x, y: group.y, placed: true });
    } else {
      graph.mergeNodeAttributes(group.id, { item, type: 'Supernode', x: group.x, y: group.y, placed: true });
    }
    api.restyleNode(group.id);
    const size = 12 + 3.2 * Math.sqrt(group.count);
    graph.mergeNodeAttributes(group.id, {
      size,
      shape: 'circle',
      label: `${group.label}`,
      color: api.S.style?.colors?.select || '#7C3AED',
    });
  }
  for (const edge of view.metaEdges) {
    if (!graph.hasNode(edge.source) || !graph.hasNode(edge.target)) continue;
    const item = metaItem(edge);
    graph.addDirectedEdgeWithKey(edge.id, edge.source, edge.target, { item, type: item.type });
    api.restyleEdge(edge.id);
    graph.mergeEdgeAttributes(edge.id, {
      size: Math.min(8, 1.2 + Math.log2(1 + edge.count)),
      label: item.label,
    });
  }
  api.applyVisibility();
  api.scheduleLabelPlan?.();
  api.renderer()?.refresh?.();
  renderCommunityList(api);
}

export function clearSupernodes(api) {
  const { S } = api;
  S.supernodes = emptySupernodeState();
  S.supernodeHidden = new Set();
  dropMetaEdges(api);
  dropSupernodeNodes(api);
}

export function groupSelection(api, ids = [...api.S.selected], { community = null, kind = 'selection', label = null } = {}) {
  const { S } = api;
  if (!S.supernodes) S.supernodes = emptySupernodeState();
  const grouped = groupIntoSupernode(S.supernodes, {
    ids,
    nodes: originalNodes(api),
    links: originalLinks(api),
    positions: currentPositions(api),
    community,
    kind,
    label,
  });
  if (!grouped.ok) {
    api.toast(grouped.reason === 'need at least two nodes' ? 'Select at least two nodes to group' : grouped.reason);
    return null;
  }
  S.supernodes = grouped.state;
  syncDrawing(api);
  api.select(grouped.group.id);
  api.toast(`Grouped ${grouped.group.count} nodes into ${grouped.group.label}`);
  return grouped.group;
}

export function expandSupernode(api, supernodeId) {
  const { S, graph } = api;
  if (!S.supernodes) return null;
  const expanded = expandSupernodeInPlace(S.supernodes, supernodeId, {
    nodes: originalNodes(api),
    links: originalLinks(api),
    positions: currentPositions(api),
  });
  if (!expanded.ok) return null;
  S.supernodes = expanded.state;
  for (const [id, point] of Object.entries(expanded.group.memberPositions || {})) {
    if (graph.hasNode(id)) graph.mergeNodeAttributes(id, { x: point.x, y: point.y, placed: true });
  }
  syncDrawing(api);
  api.selectNodes(expanded.group.members);
  api.toast(`Expanded ${expanded.group.label}`);
  return expanded.group;
}

export function expandSelectedSupernodes(api) {
  const ids = [...api.S.selected].filter(id => isSupernodeId(id));
  if (!ids.length) {
    api.toast('Select a supernode to expand');
    return;
  }
  for (const id of ids) expandSupernode(api, id);
}

async function ensureCommunities(api) {
  if (api.S.communityResult?.values) return api.S.communityResult.values;
  if (api.runAlgo) {
    const result = await api.runAlgo('louvain', { scopeKind: 'visible', channels: null, ask: false });
    if (result?.values) return result.values;
  }
  return null;
}

export async function collapseCommunity(api, communityId = null) {
  const values = await ensureCommunities(api);
  if (!values) {
    api.toast('Run Louvain or Leiden in Analyze to find communities');
    return null;
  }
  const visible = visibleOriginalIds(api);
  const allowed = [];
  for (const id of visible) {
    if (isSupernodeId(id)) {
      const group = api.S.supernodes?.groups.find(item => item.id === id);
      if (group) allowed.push(...group.members);
    } else allowed.push(id);
  }
  const listed = listCommunities(values, allowed);
  if (!listed.length) {
    api.toast('No communities on the visible drawing');
    return null;
  }
  let chosen = communityId;
  if (chosen == null) {
    const selected = [...api.S.selected][0];
    const selectedMember = isSupernodeId(selected)
      ? api.S.supernodes?.groups.find(group => group.id === selected)?.members[0]
      : selected;
    const fromSelection = selectedMember == null ? null : (values instanceof Map ? values.get(selectedMember) : values[selectedMember]);
    chosen = fromSelection != null ? fromSelection : listed[0].id;
  }
  const members = communityMembers(values, chosen, allowed);
  const ids = communityCollapseIds(members, api.S.supernodes, visible.filter(id => api.graph.hasNode(id)));
  return groupSelection(api, ids, { community: chosen, kind: 'community' });
}

export function renderCommunityList(api) {
  const host = $('#community-collapse-list');
  if (!host) return;
  const values = api.S.communityResult?.values;
  if (!values) {
    host.innerHTML = '<p class="muted small">Run Louvain or Leiden, then collapse a community into a supernode.</p>';
    return;
  }
  const visible = [];
  api.graph.forEachNode(id => {
    if (isSupernodeId(id)) {
      const group = api.S.supernodes?.groups.find(item => item.id === id);
      if (group) visible.push(...group.members);
    } else if (!api.S.supernodeHidden?.has(id)) visible.push(id);
  });
  const listed = listCommunities(values, visible);
  host.innerHTML = listed.map(community => `<div class="community-collapse-row"><span>${community.label} · ${community.count}</span><button type="button" data-community="${community.id}">Collapse community</button></div>`).join('')
    || '<p class="muted small">No communities on the visible drawing.</p>';
  for (const button of host.querySelectorAll('button[data-community]')) {
    button.onclick = () => collapseCommunity(api, button.dataset.community);
  }
}

export function supernodeDetails(api, id) {
  if (!isSupernodeId(id) || !api.graph.hasNode(id)) return false;
  const group = api.S.supernodes?.groups.find(item => item.id === id);
  const item = api.graph.getNodeAttribute(id, 'item');
  const members = group?.members || [];
  const details = $('#details');
  if (!details) return true;
  details.innerHTML = `<h3>${item.label}</h3><p class="muted">Supernode · ${members.length} nodes</p>
    <p class="small">Double-click or use Expand supernode to put the members back where they were.</p>
    <ul class="small">${members.map(member => `<li>${api.graph.hasNode(member) ? (api.graph.getNodeAttribute(member, 'item')?.label || member) : member}</li>`).join('')}</ul>`;
  return true;
}

export function bindSupernodes(api) {
  if (!api.S.supernodes) api.S.supernodes = emptySupernodeState();
  if (!api.S.supernodeHidden) api.S.supernodeHidden = new Set();
  const groupBtn = $('#group-selection');
  const expandBtn = $('#expand-supernode');
  const collapseBtn = $('#collapse-community');
  const bulkGroup = $('#bulk-group');
  if (groupBtn) groupBtn.onclick = () => groupSelection(api);
  if (expandBtn) expandBtn.onclick = () => expandSelectedSupernodes(api);
  if (collapseBtn) collapseBtn.onclick = () => collapseCommunity(api);
  if (bulkGroup) bulkGroup.onclick = () => groupSelection(api);
  renderCommunityList(api);
}

export function isSupernode(id) {
  return isSupernodeId(id);
}
