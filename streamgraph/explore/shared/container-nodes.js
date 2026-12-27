// Container nodes for the Explore drawing (analytical-plan item 19).
// A parent node is drawn as a box that holds its children. Nesting follows a
// parent property or a containment relationship. Moving a parent moves its
// children; collapsing a parent hides its children. Ordinary links may cross
// container boundaries. Supernodes (item 8) stay a separate collapsed-group
// drawing and are not replaced here.
// Written in this repo. No third-party grouping code is copied.

import { inflateContainerBox } from './layout-labels.js';

const WRONG = typeof process !== 'undefined' && process.env?.CONTAINER_NODES_IMPL === 'wrong';

export const PARENT_PROPERTIES = ['parent', 'parentId', 'parent_id', 'groupId', 'group'];

/** Link type -> which end is the parent. */
export const CONTAINMENT_LINKS = {
  IN_CATEGORY: 'target',
  IN: 'target',
  PLACED: 'source',
  has_subsidiary: 'source',
  owns: 'source',
  has_branch: 'source',
  branch_of: 'target',
};

export const CONTAINER_GROUP_PREFIX = 'cg:';

const LEVEL_STYLES = [
  { stroke: '#2F5F8A', fill: 'rgba(47,95,138,0.12)', dash: [], width: 2.4, pad: 20, header: 18 },
  { stroke: '#2A7A68', fill: 'rgba(42,122,104,0.14)', dash: [8, 4], width: 1.9, pad: 16, header: 16 },
  { stroke: '#8A5A2B', fill: 'rgba(138,90,43,0.14)', dash: [3, 3], width: 1.6, pad: 13, header: 16 },
  { stroke: '#6B4C9A', fill: 'rgba(107,76,154,0.14)', dash: [2, 3], width: 1.4, pad: 11, header: 15 },
];

export function isWrongContainerImpl(wrong = WRONG) {
  return !!wrong;
}

export function isContainerGroupId(id) {
  return String(id || '').startsWith(CONTAINER_GROUP_PREFIX);
}

export function continentGroupId(continent) {
  return `${CONTAINER_GROUP_PREFIX}continent:${continent}`;
}

function nodeProps(node) {
  return node?.properties || node?.props || {};
}

function nodeType(node) {
  return node?.type || '';
}

function nodeLabel(node) {
  return node?.label || nodeProps(node).name || node?.id || '';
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

function parentFromProperties(node) {
  const props = nodeProps(node);
  for (const key of PARENT_PROPERTIES) {
    const value = props[key] ?? node[key];
    if (value == null || value === '') continue;
    return String(value);
  }
  return null;
}

function wouldCycle(parentOf, child, parent) {
  let walk = parent;
  const seen = new Set();
  while (walk) {
    if (walk === child) return true;
    if (seen.has(walk)) return true;
    seen.add(walk);
    walk = parentOf.get(walk);
  }
  return false;
}

function assignParent(parentOf, child, parent, allowed) {
  if (!child || !parent || child === parent) return;
  if (!allowed.has(child)) return;
  if (parentOf.has(child)) return;
  if (wouldCycle(parentOf, child, parent)) return;
  parentOf.set(child, parent);
}

/**
 * Build a forest from visible nodes and links.
 * Hidden or unreadable nodes are left out, so membership cannot reveal them.
 * A missing parent is ignored rather than invented as a visible node.
 */
export function buildContainmentForest(nodes = [], links = [], { allowedIds = null, wrong = WRONG } = {}) {
  const allowed = allowedSet(nodes, allowedIds);
  const visible = nodes.filter(node => allowed.has(node.id) && !node.supernode);
  const byId = new Map(visible.map(node => [node.id, node]));
  const parentOf = new Map();
  const groups = new Map();

  if (wrong) {
    // Wrong build: treat every link as containment and ignore nesting later.
    for (const link of links) {
      const { source, target } = linkEnds(link);
      if (!allowed.has(source) || !allowed.has(target)) continue;
      assignParent(parentOf, target, source, allowed);
    }
    return finishForest(visible, parentOf, groups, byId);
  }

  for (const node of visible) {
    const parent = parentFromProperties(node);
    if (!parent) continue;
    if (byId.has(parent)) {
      assignParent(parentOf, node.id, parent, allowed);
      continue;
    }
    // A parent the viewer cannot see is dropped. A group id that is not a node
    // still draws a box, labelled from the property, without inventing members.
    if (nodes.some(item => item.id === parent)) continue;
    const groupId = isContainerGroupId(parent) ? parent : `${CONTAINER_GROUP_PREFIX}${parent}`;
    groups.set(groupId, { id: groupId, label: parent.replace(/^cg:/, '').replace(/^continent:/, ''), virtual: true });
    assignParent(parentOf, node.id, groupId, new Set([...allowed, groupId]));
  }

  for (const link of links) {
    const { source, target, type } = linkEnds(link);
    const end = CONTAINMENT_LINKS[type];
    if (!end) continue;
    if (!allowed.has(source) || !allowed.has(target)) continue;
    const parent = end === 'source' ? source : target;
    const child = end === 'source' ? target : source;
    assignParent(parentOf, child, parent, allowed);
  }

  // Geo demo: Country.properties.continent is a documented parent property on
  // Natural Earth countries. Derive a continent group when no parent is set.
  for (const node of visible) {
    if (parentOf.has(node.id)) continue;
    if (nodeType(node) !== 'Country') continue;
    const continent = nodeProps(node).continent;
    if (!continent) continue;
    const groupId = continentGroupId(String(continent));
    groups.set(groupId, { id: groupId, label: String(continent), virtual: true });
    assignParent(parentOf, node.id, groupId, new Set([...allowed, groupId]));
  }

  return finishForest(visible, parentOf, groups, byId);
}

function finishForest(visible, parentOf, groups, byId) {
  const childrenOf = new Map();
  const addChild = (parent, child) => {
    if (!childrenOf.has(parent)) childrenOf.set(parent, []);
    childrenOf.get(parent).push(child);
  };
  for (const [child, parent] of parentOf) addChild(parent, child);
  for (const list of childrenOf.values()) list.sort();

  const containers = [];
  const containerIds = new Set([...childrenOf.keys()]);
  for (const id of containerIds) {
    const node = byId.get(id);
    const group = groups.get(id);
    containers.push({
      id,
      label: group?.label || nodeLabel(node) || id,
      virtual: !!group?.virtual,
      children: [...(childrenOf.get(id) || [])],
    });
  }
  containers.sort((a, b) => a.id.localeCompare(b.id));

  const depthOf = id => {
    let depth = 0;
    let walk = parentOf.get(id);
    const seen = new Set();
    while (walk && !seen.has(walk)) {
      seen.add(walk);
      depth += 1;
      walk = parentOf.get(walk);
    }
    return depth;
  };
  for (const container of containers) container.depth = depthOf(container.id);

  return {
    parentOf: Object.fromEntries(parentOf),
    childrenOf: Object.fromEntries([...childrenOf.entries()].map(([id, kids]) => [id, kids])),
    containers,
    groups: [...groups.values()],
    nodes: visible,
  };
}

export function descendantsOf(forest, id) {
  const out = [];
  const walk = current => {
    for (const child of forest?.childrenOf?.[current] || []) {
      out.push(child);
      walk(child);
    }
  };
  walk(id);
  return out;
}

export function ancestorsOf(forest, id) {
  const out = [];
  let walk = forest?.parentOf?.[id];
  const seen = new Set();
  while (walk && !seen.has(walk)) {
    seen.add(walk);
    out.push(walk);
    walk = forest.parentOf[walk];
  }
  return out;
}

export function nestingDepth(forest, id, { wrong = WRONG } = {}) {
  if (wrong) return 0;
  let depth = 0;
  let walk = forest?.parentOf?.[id];
  const seen = new Set();
  while (walk && !seen.has(walk)) {
    seen.add(walk);
    depth += 1;
    walk = forest.parentOf[walk];
  }
  const container = forest?.containers?.find(item => item.id === id);
  if (container && !forest.parentOf[id]) return container.depth || 0;
  return depth;
}

export function nestingStyle(depth, { wrong = WRONG } = {}) {
  if (wrong) return { ...LEVEL_STYLES[0], dash: [], pad: 4, header: 0 };
  return LEVEL_STYLES[Math.max(0, Math.min(LEVEL_STYLES.length - 1, depth | 0))];
}

function boxOf(entry) {
  if (!entry) return null;
  if (Number.isFinite(entry.x) && Number.isFinite(entry.w)) {
    return { x: entry.x, y: entry.y, w: entry.w, h: entry.h };
  }
  if (Number.isFinite(entry.x) && Number.isFinite(entry.y)) {
    const w = entry.w || entry.width || 24;
    const h = entry.h || entry.height || 16;
    return { x: entry.x - w / 2, y: entry.y - h / 2, w, h };
  }
  return null;
}

function unionBox(boxes) {
  const live = boxes.filter(Boolean);
  if (!live.length) return null;
  const left = Math.min(...live.map(box => box.x));
  const top = Math.min(...live.map(box => box.y));
  const right = Math.max(...live.map(box => box.x + box.w));
  const bottom = Math.max(...live.map(box => box.y + box.h));
  return { x: left, y: top, w: right - left, h: bottom - top };
}

function inflate(box, pad, header, yUp = false) {
  return inflateContainerBox(box, pad, header, { yUp });
}

/**
 * Axis-aligned boxes around each expanded container's visible members.
 * Nested containers sit inside their parents. Collapsed containers shrink to
 * the parent node. A wrong build draws a box around the parent only, so
 * children sit outside it, and ignores nesting depth.
 */
export function containerBoxes(forest, members = {}, {
  collapsed = new Set(),
  wrong = WRONG,
  yUp = false,
} = {}) {
  const closed = collapsed instanceof Set ? collapsed : new Set(collapsed || []);
  const boxes = [];
  const byContainer = new Map();

  const visibleMember = id => members[id] || members.get?.(id) || null;

  const build = (containerId, stack) => {
    if (byContainer.has(containerId) || stack.has(containerId)) return byContainer.get(containerId) || null;
    stack.add(containerId);
    const container = forest.containers.find(item => item.id === containerId);
    if (!container) return null;
    const depth = wrong ? 0 : (container.depth || 0);
    const style = nestingStyle(depth, { wrong });
    const collapsedHere = closed.has(containerId);
    const parts = [];
    const parentBox = boxOf(visibleMember(containerId));
    if (parentBox) parts.push(parentBox);

    const childIds = forest.childrenOf[containerId] || [];
    const nested = [];
    if (!collapsedHere && !wrong) {
      for (const child of childIds) {
        if ((forest.childrenOf[child] || []).length) {
          const inner = build(child, stack);
          if (inner) {
            nested.push(inner);
            parts.push(inner);
          }
        }
        const childBox = boxOf(visibleMember(child));
        if (childBox) parts.push(childBox);
        for (const desc of descendantsOf(forest, child)) {
          const descBox = boxOf(visibleMember(desc));
          if (descBox) parts.push(descBox);
        }
      }
    } else if (!collapsedHere && wrong) {
      // Wrong: children stay at their layout positions and are not enclosed.
      for (const child of childIds) {
        if ((forest.childrenOf[child] || []).length) build(child, stack);
      }
    }

    const united = unionBox(parts) || parentBox;
    if (!united) {
      stack.delete(containerId);
      return null;
    }
    const box = inflate(united, style.pad, style.header, yUp);
    const drawn = {
      id: containerId,
      label: container.label,
      depth,
      collapsed: collapsedHere,
      virtual: !!container.virtual,
      childCount: childIds.length,
      nestedIds: nested.map(item => item.id),
      ...box,
      style,
    };
    byContainer.set(containerId, drawn);
    boxes.push(drawn);
    stack.delete(containerId);
    return drawn;
  };

  const roots = forest.containers.filter(container => !forest.parentOf[container.id]);
  for (const root of roots) build(root.id, new Set());
  for (const container of forest.containers) build(container.id, new Set());
  boxes.sort((a, b) => a.depth - b.depth || a.id.localeCompare(b.id));
  return boxes;
}

export function pointInBox(point, box) {
  return !!box && point.x >= box.x && point.x <= box.x + box.w && point.y >= box.y && point.y <= box.y + box.h;
}

export function childInsideParent(childBox, parentBox, slack = 0.5) {
  if (!childBox || !parentBox) return false;
  return childBox.x >= parentBox.x - slack
    && childBox.y >= parentBox.y - slack
    && childBox.x + childBox.w <= parentBox.x + parentBox.w + slack
    && childBox.y + childBox.h <= parentBox.y + parentBox.h + slack;
}

/** Nodes hidden because an ancestor container is collapsed. */
export function hiddenByCollapsedContainers(forest, collapsed = new Set()) {
  const closed = collapsed instanceof Set ? collapsed : new Set(collapsed || []);
  const hidden = new Set();
  for (const id of closed) {
    for (const desc of descendantsOf(forest, id)) hidden.add(desc);
  }
  return hidden;
}

function posOf(positions, id) {
  if (!positions) return null;
  const raw = positions instanceof Map ? positions.get(id) : positions[id];
  if (!raw) return null;
  const x = Array.isArray(raw) ? Number(raw[0]) : Number(raw.x);
  const y = Array.isArray(raw) ? Number(raw[1]) : Number(raw.y);
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
}

/**
 * Move a parent and every descendant by the same delta.
 * A wrong build moves only the parent and leaves children behind.
 */
export function moveContainer(positions, forest, parentId, dx, dy, { wrong = WRONG } = {}) {
  const next = {};
  const entries = positions instanceof Map ? positions.entries() : Object.entries(positions || {});
  for (const [id, raw] of entries) {
    const point = posOf({ [id]: raw }, id);
    if (point) next[id] = point;
  }
  const moving = wrong ? [parentId] : [parentId, ...descendantsOf(forest, parentId)];
  for (const id of moving) {
    if (!next[id]) continue;
    next[id] = { x: next[id].x + dx, y: next[id].y + dy };
  }
  return next;
}

export function crossingLinks(links = [], forest) {
  const crossed = [];
  for (const link of links) {
    const { source, target } = linkEnds(link);
    if (source == null || target == null) continue;
    const sourceAnc = new Set([source, ...ancestorsOf(forest, source)]);
    const targetAnc = new Set([target, ...ancestorsOf(forest, target)]);
    const same = [...sourceAnc].some(id => targetAnc.has(id));
    if (!same) crossed.push(link);
  }
  return crossed;
}

export function membershipForViewer(forest, viewerIds) {
  const allowed = viewerIds instanceof Set ? viewerIds : new Set(viewerIds || []);
  return (forest?.containers || []).map(container => ({
    id: container.id,
    label: container.label,
    children: (container.children || []).filter(id => allowed.has(id) || isContainerGroupId(id)),
    depth: container.depth,
  })).filter(container => allowed.has(container.id) || isContainerGroupId(container.id));
}
