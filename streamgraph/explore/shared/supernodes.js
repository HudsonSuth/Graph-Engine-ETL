// Explicit supernodes for the Explore drawing.
// Group selection or collapse a community into one node with meta-edges, then
// expand in place. This stays until the user expands it. Semantic zoom community
// bubbles are a separate overlay and are not changed here.
// Written for this view; no third-party grouping code is copied here.

const WRONG = typeof process !== 'undefined' && process.env?.SUPERNODE_IMPL === 'wrong';

export const SUPERNODE_PREFIX = 'sn:';
export const META_EDGE_PREFIX = 'me:';

export function isSupernodeId(id) {
  return String(id || '').startsWith(SUPERNODE_PREFIX);
}

export function isMetaEdgeId(id) {
  return String(id || '').startsWith(META_EDGE_PREFIX);
}

export function emptySupernodeState() {
  return { groups: [], nextSeq: 1 };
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
    const p = posOf({ [id]: raw }, id);
    if (p) out[id] = p;
  }
  return out;
}

/** Centre of the member positions. Missing coordinates are skipped. */
export function supernodeCentre(memberIds = [], positions = {}) {
  let sx = 0, sy = 0, n = 0;
  for (const id of memberIds) {
    const p = posOf(positions, id);
    if (!p) continue;
    sx += p.x; sy += p.y; n += 1;
  }
  if (!n) return { x: 0, y: 0 };
  return { x: sx / n, y: sy / n };
}

export function readableSupernodeLabel({ members = [], nodesById = {}, community = null } = {}) {
  const count = members.length;
  if (community != null && community !== '') {
    const name = Number.isFinite(Number(community)) ? `Community ${Number(community) + 1}` : String(community);
    return `${name} · ${count} nodes`;
  }
  const labels = members.map(id => String(nodesById[id]?.label || id)).filter(Boolean);
  if (!labels.length) return `Group · ${count} nodes`;
  const head = labels.slice(0, 2).join(', ');
  const extra = labels.length > 2 ? ` +${labels.length - 2}` : '';
  return `${head}${extra} · ${count} nodes`;
}

function membershipEntries(values) {
  if (!values) return [];
  return values instanceof Map ? [...values.entries()] : Object.entries(values);
}

/** Members of one community from Analyze / community detection values. */
export function communityMembers(values, communityId, allowedIds = null) {
  const allowed = allowedIds ? new Set(allowedIds) : null;
  const want = String(communityId);
  const members = [];
  for (const [id, value] of membershipEntries(values)) {
    if (String(value) !== want) continue;
    if (allowed && !allowed.has(id)) continue;
    members.push(id);
  }
  return members.sort();
}

export function listCommunities(values, allowedIds = null) {
  const allowed = allowedIds ? new Set(allowedIds) : null;
  const groups = new Map();
  for (const [id, value] of membershipEntries(values)) {
    if (allowed && !allowed.has(id)) continue;
    const key = String(value);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(id);
  }
  return [...groups.entries()]
    .map(([id, members]) => ({
      id,
      members: members.sort(),
      count: members.length,
      label: Number.isFinite(Number(id)) ? `Community ${Number(id) + 1}` : `Community ${id}`,
    }))
    .sort((a, b) => b.count - a.count || String(a.id).localeCompare(String(b.id)));
}

/** If a selected id is already a supernode, take its original members. */
export function resolveGroupMembers(ids = [], groups = []) {
  const byId = new Map(groups.map(group => [group.id, group]));
  const members = [];
  const seen = new Set();
  for (const id of ids) {
    const group = byId.get(id);
    const list = group ? group.members : [id];
    for (const member of list) {
      if (isSupernodeId(member) || seen.has(member)) continue;
      seen.add(member);
      members.push(member);
    }
  }
  return members;
}

function membershipMap(groups = []) {
  const map = new Map();
  for (const group of groups) for (const member of group.members) map.set(member, group.id);
  return map;
}

function linkEnds(link) {
  return {
    source: link.source ?? link.s ?? link.fromId,
    target: link.target ?? link.t ?? link.toId,
  };
}

/**
 * Combine links that cross a supernode boundary.
 * Internal links stay hidden with the members. Parallel links to the same
 * outside node become one meta-edge. Directed links keep their direction.
 * A wrong build drops the combined count.
 */
export function buildMetaEdges(links = [], groups = [], { wrong = WRONG, prefix = META_EDGE_PREFIX } = {}) {
  const membership = membershipMap(groups);
  const hiddenMembers = new Set(membership.keys());
  const buckets = new Map();
  const internal = [];
  const kept = [];

  for (const link of links) {
    if (isMetaEdgeId(link.id)) continue;
    const { source, target } = linkEnds(link);
    if (source == null || target == null) continue;
    const mappedS = membership.get(source) || source;
    const mappedT = membership.get(target) || target;
    const sourceHidden = hiddenMembers.has(source);
    const targetHidden = hiddenMembers.has(target);
    if (!sourceHidden && !targetHidden) {
      kept.push(link);
      continue;
    }
    if (mappedS === mappedT) {
      internal.push(link);
      continue;
    }
    const directed = link.directed !== false;
    const key = directed ? `${mappedS}>${mappedT}|d` : `${[mappedS, mappedT].sort().join('|')}|u`;
    let bucket = buckets.get(key);
    if (!bucket) {
      const ends = directed ? [mappedS, mappedT] : [mappedS, mappedT].sort();
      bucket = {
        id: `${prefix}${key}`,
        source: ends[0],
        target: ends[1],
        directed,
        count: 0,
        types: {},
        linkIds: [],
        meta: true,
      };
      buckets.set(key, bucket);
    }
    bucket.count += 1;
    const type = link.type || '';
    bucket.types[type] = (bucket.types[type] || 0) + 1;
    bucket.linkIds.push(link.id || `${source}>${target}`);
  }

  const metaEdges = [...buckets.values()].map(edge => ({
    ...edge,
    count: wrong ? 1 : edge.count,
    label: wrong || edge.count <= 1 ? (edge.count === 1 ? Object.keys(edge.types)[0] || '' : '') : `×${edge.count}`,
  })).sort((a, b) => a.id.localeCompare(b.id));

  return { metaEdges, kept, internal, hiddenMembers };
}

function snapshotPositions(ids, positions) {
  const snap = {};
  for (const id of ids) {
    const p = posOf(positions, id);
    if (p) snap[id] = { x: p.x, y: p.y };
  }
  return snap;
}

/** Visible drawing after the current supernodes are applied. */
export function supernodeView(state, { nodes = [], links = [], positions = {}, wrong = WRONG } = {}) {
  const groups = state?.groups || [];
  const hidden = new Set();
  for (const group of groups) for (const member of group.members) hidden.add(member);
  const visibleNodes = [];
  for (const node of nodes) {
    if (hidden.has(node.id) || isSupernodeId(node.id)) continue;
    const p = posOf(positions, node.id);
    visibleNodes.push({ ...node, ...(p || {}) });
  }
  for (const group of groups) {
    visibleNodes.push({
      id: group.id,
      label: group.label,
      type: 'Supernode',
      supernode: true,
      count: group.count,
      members: [...group.members],
      community: group.community ?? null,
      x: group.x,
      y: group.y,
    });
  }
  const originalLinks = links.filter(link => !isMetaEdgeId(link.id));
  const { metaEdges, kept, internal } = buildMetaEdges(originalLinks, groups, { wrong });
  const visibleLinks = [
    ...kept.filter(link => {
      const { source, target } = linkEnds(link);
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
    internal,
    metaEdges,
    positions: viewPositions,
  };
}

/**
 * Replace the given nodes with one supernode at their centre.
 * Other node positions are left unchanged. Does not run a layout.
 */
export function groupIntoSupernode(state, {
  ids = [],
  nodes = [],
  links = [],
  positions = {},
  label = null,
  community = null,
  kind = 'selection',
  wrong = WRONG,
} = {}) {
  const current = state || emptySupernodeState();
  const members = resolveGroupMembers(ids, current.groups);
  if (members.length < 2) return { ok: false, reason: 'need at least two nodes', state: current };
  const memberSet = new Set(members);
  const remaining = current.groups.filter(group => !group.members.some(member => memberSet.has(member)));
  const nodesById = Object.fromEntries(nodes.map(node => [node.id, node]));
  const seq = current.nextSeq || 1;
  const centre = supernodeCentre(members, positions);
  const group = {
    id: `${SUPERNODE_PREFIX}${seq}`,
    members: members.slice().sort(),
    label: label || readableSupernodeLabel({ members, nodesById, community }),
    community: community ?? null,
    kind,
    count: members.length,
    x: centre.x,
    y: centre.y,
    memberPositions: snapshotPositions(members, positions),
    otherPositions: snapshotPositions(
      [...nodes.map(node => node.id), ...remaining.map(item => item.id)].filter(id => !memberSet.has(id)),
      positions,
    ),
  };
  const next = { groups: [...remaining, group], nextSeq: seq + 1 };
  const nextPositions = clonePositions(positions);
  nextPositions[group.id] = { x: group.x, y: group.y };
  for (const member of members) delete nextPositions[member];
  return {
    ok: true,
    state: next,
    group,
    positions: nextPositions,
    view: supernodeView(next, { nodes, links, positions: { ...clonePositions(positions), [group.id]: { x: group.x, y: group.y } }, wrong }),
  };
}

/**
 * Expand one supernode in place. Members return to the positions they had
 * before the collapse. Other nodes keep their current positions.
 * A wrong build moves the other nodes.
 */
export function expandSupernodeInPlace(state, supernodeId, {
  nodes = [],
  links = [],
  positions = {},
  wrong = WRONG,
} = {}) {
  const current = state || emptySupernodeState();
  const group = current.groups.find(item => item.id === supernodeId);
  if (!group) return { ok: false, reason: 'unknown supernode', state: current };
  const nextPositions = clonePositions(positions);
  delete nextPositions[group.id];
  for (const [id, point] of Object.entries(group.memberPositions || {})) nextPositions[id] = { x: point.x, y: point.y };
  if (wrong) {
    for (const id of Object.keys(nextPositions)) {
      if (group.members.includes(id)) continue;
      nextPositions[id] = { x: nextPositions[id].x + 25, y: nextPositions[id].y };
    }
  }
  const next = { groups: current.groups.filter(item => item.id !== supernodeId), nextSeq: current.nextSeq };
  return {
    ok: true,
    state: next,
    group,
    positions: nextPositions,
    view: supernodeView(next, { nodes, links, positions: nextPositions, wrong }),
  };
}

/** Ids to collapse for a community, including a supernode whose members all belong to it. */
export function communityCollapseIds(memberIds = [], state, visibleIds = []) {
  const want = new Set(memberIds);
  const groups = state?.groups || [];
  const byId = new Map(groups.map(group => [group.id, group]));
  const ids = [];
  for (const id of visibleIds) {
    if (want.has(id)) ids.push(id);
    else {
      const group = byId.get(id);
      if (group && group.members.every(member => want.has(member))) ids.push(id);
    }
  }
  return ids;
}
