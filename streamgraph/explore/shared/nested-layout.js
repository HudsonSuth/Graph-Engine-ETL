// Nested layout for Explore container nodes (analytical-plan item 20).
// Recursive bottom-up: lay out each group's direct children, size the group to
// fit, then treat that group as one node at the parent level. Crossing links
// attach to ports on the container boundary. Ordinary drawings stay unchanged
// unless nested layout is turned on.
// Written in this repo. No third-party compound-layout code is copied.

import { nodeBlockBox } from './labels.js';
import { computeLayout, layoutOptions } from './layouts.js';
import { resolveRouting, routeEdge } from './routing.js';
import { NODE_PORT_GAP, PORT_GAP, assignContainerPorts, assignNodePorts, planContainerRoute } from './container-routing.js';
import {
  ancestorsOf, buildContainmentForest, childInsideParent, containerBoxes,
  isContainerGroupId, nestingStyle,
} from './container-nodes.js';

const WRONG = typeof process !== 'undefined' && process.env?.NESTED_LAYOUT_IMPL === 'wrong';

export const NESTED_CHILD_LAYOUTS = ['hierarchy', 'grid', 'force', 'circular'];
export const NESTED_CONTAINER_LAYOUTS = ['hierarchy', 'grid', 'force', 'circular'];

const GAP = 22;
const ROW_GAP = 18;
const CONTAINER_GAP = 72;

export function isWrongNestedImpl(wrong = WRONG) {
  return !!wrong;
}

export function nestedLayoutOptions(options = {}) {
  const child = NESTED_CHILD_LAYOUTS.includes(options.nestedChild) ? options.nestedChild : 'hierarchy';
  const container = NESTED_CONTAINER_LAYOUTS.includes(options.nestedContainer)
    ? options.nestedContainer
    : 'hierarchy';
  return {
    nested: !!options.nested,
    nestedChild: child,
    nestedContainer: container,
  };
}

function nodeSize(node) {
  if (Number.isFinite(node?.w) && Number.isFinite(node?.h)) {
    return { w: Math.max(34, node.w), h: Math.max(24, node.h) };
  }
  const box = nodeBlockBox({
    id: node?.id,
    x: 0,
    y: 0,
    label: node?.label || node?.id || '',
    name: node?.label || node?.id || '',
    type: node?.type || '',
    fontSize: 13,
  });
  return { w: Math.max(34, box.w), h: Math.max(24, box.h) };
}

function unionRects(rects) {
  const live = rects.filter(Boolean);
  if (!live.length) return { x: 0, y: 0, w: 40, h: 24 };
  const left = Math.min(...live.map(r => r.x));
  const top = Math.min(...live.map(r => r.y));
  const right = Math.max(...live.map(r => r.x + r.w));
  const bottom = Math.max(...live.map(r => r.y + r.h));
  return { x: left, y: top, w: right - left, h: bottom - top };
}

function inflate(box, pad, header) {
  return {
    x: box.x - pad,
    y: box.y - pad - header,
    w: box.w + pad * 2,
    h: box.h + pad * 2 + header,
  };
}

function overlaps(a, b, gap = 0) {
  return a.x < b.x + b.w + gap && a.x + a.w + gap > b.x && a.y < b.y + b.h + gap && a.y + a.h + gap > b.y;
}

function itemRect(item, pos) {
  return { x: pos.x - item.w / 2, y: pos.y - item.h / 2, w: item.w, h: item.h };
}

function separateBoxes(items, positions, gap = GAP) {
  const ids = items.map(item => item.id);
  for (let iter = 0; iter < 80; iter++) {
    let moved = 0;
    for (let i = 0; i < ids.length; i++) {
      for (let j = i + 1; j < ids.length; j++) {
        const a = items[i], b = items[j];
        const pa = positions.get(a.id), pb = positions.get(b.id);
        if (!pa || !pb) continue;
        const ra = itemRect(a, pa), rb = itemRect(b, pb);
        if (!overlaps(ra, rb, gap)) continue;
        const dx = (pa.x - pb.x) || 0.01;
        const dy = (pa.y - pb.y) || 0.01;
        const overlapX = (a.w + b.w) / 2 + gap - Math.abs(dx);
        const overlapY = (a.h + b.h) / 2 + gap - Math.abs(dy);
        if (overlapX < overlapY) {
          const push = overlapX / 2 + 0.5;
          const sx = dx >= 0 ? 1 : -1;
          pa.x += sx * push;
          pb.x -= sx * push;
        } else {
          const push = overlapY / 2 + 0.5;
          const sy = dy >= 0 ? 1 : -1;
          pa.y += sy * push;
          pb.y -= sy * push;
        }
        moved += 1;
      }
    }
    if (!moved) break;
  }
  return positions;
}

function packTreeRows(items, { parentId = null, gap = GAP } = {}) {
  const positions = new Map();
  const parent = parentId ? items.find(item => item.id === parentId) : null;
  const rest = items.filter(item => item.id !== parentId).sort((a, b) => a.id.localeCompare(b.id));
  const avgW = rest.length ? rest.reduce((s, item) => s + item.w, 0) / rest.length : 80;
  const maxW = rest.length ? Math.max(...rest.map(item => item.w)) : 80;
  const targetW = Math.max(parent?.w || 80, maxW, Math.min(920, Math.ceil(Math.sqrt(Math.max(1, rest.length))) * (avgW + gap)));
  let y = 0;
  if (parent) {
    positions.set(parent.id, { x: 0, y: parent.h / 2 });
    y = parent.h + ROW_GAP;
  }
  let row = [];
  let rowW = 0;
  let rowH = 0;
  const flush = () => {
    if (!row.length) return;
    let x = -rowW / 2;
    for (const item of row) {
      positions.set(item.id, { x: x + item.w / 2, y: y + rowH / 2 });
      x += item.w + gap;
    }
    y += rowH + ROW_GAP;
    row = [];
    rowW = 0;
    rowH = 0;
  };
  for (const item of rest) {
    const nextW = row.length ? rowW + gap + item.w : item.w;
    if (row.length && nextW > targetW) flush();
    row.push(item);
    rowW = row.length === 1 ? item.w : rowW + gap + item.w;
    rowH = Math.max(rowH, item.h);
  }
  flush();
  if (parent && rest.length) {
    const xs = rest.map(item => positions.get(item.id).x);
    const mid = (Math.min(...xs) + Math.max(...xs)) / 2;
    positions.set(parent.id, { x: mid, y: parent.h / 2 });
  }
  return positions;
}

function packGrid(items, { gap = GAP } = {}) {
  const positions = new Map();
  const sorted = [...items].sort((a, b) => a.id.localeCompare(b.id));
  const cols = Math.max(1, Math.ceil(Math.sqrt(sorted.length)));
  const colW = [];
  const rowH = [];
  sorted.forEach((item, i) => {
    const c = i % cols, r = Math.floor(i / cols);
    colW[c] = Math.max(colW[c] || 0, item.w);
    rowH[r] = Math.max(rowH[r] || 0, item.h);
  });
  const colX = [];
  let x = 0;
  for (let c = 0; c < cols; c++) {
    colX[c] = x + (colW[c] || 0) / 2;
    x += (colW[c] || 0) + gap;
  }
  const rowY = [];
  let y = 0;
  const rows = Math.ceil(sorted.length / cols) || 1;
  for (let r = 0; r < rows; r++) {
    rowY[r] = y + (rowH[r] || 0) / 2;
    y += (rowH[r] || 0) + gap;
  }
  sorted.forEach((item, i) => {
    positions.set(item.id, { x: colX[i % cols], y: rowY[Math.floor(i / cols)] });
  });
  return positions;
}

function packCircular(items, { parentId = null, gap = GAP } = {}) {
  const positions = new Map();
  const parent = parentId ? items.find(item => item.id === parentId) : null;
  const rest = items.filter(item => item.id !== parentId).sort((a, b) => a.id.localeCompare(b.id));
  if (parent) positions.set(parent.id, { x: 0, y: 0 });
  if (!rest.length) return positions;
  const maxSpan = Math.max(...rest.map(item => Math.hypot(item.w, item.h)));
  const radius = Math.max(maxSpan + gap, (rest.length * (maxSpan + gap)) / (2 * Math.PI));
  rest.forEach((item, i) => {
    const a = (2 * Math.PI * i) / rest.length - Math.PI / 2;
    positions.set(item.id, { x: Math.cos(a) * radius, y: Math.sin(a) * radius });
  });
  return positions;
}

function packForce(items, links, options, { gap = GAP } = {}) {
  const nodes = items.map(item => ({ id: item.id, type: item.type || '', label: item.label || item.id }));
  const ids = new Set(nodes.map(n => n.id));
  const sub = (links || []).filter(link => ids.has(link.source) && ids.has(link.target));
  const laid = computeLayout({
    nodes,
    links: sub,
    options: { ...options, kind: 'force', incremental: false, nested: false },
  });
  const positions = new Map();
  for (const item of items) {
    const p = laid.get(item.id) || { x: 0, y: 0 };
    positions.set(item.id, { x: p.x, y: p.y });
  }
  return separateBoxes(items, positions, gap);
}

function packItems(items, kind, links, options, extra = {}) {
  if (!items.length) return new Map();
  if (items.length === 1) return new Map([[items[0].id, { x: 0, y: 0 }]]);
  if (kind === 'grid') return packGrid(items, extra);
  if (kind === 'circular') return packCircular(items, extra);
  if (kind === 'force') return packForce(items, links, options, extra);
  return packTreeRows(items, extra);
}

function localRects(items, positions) {
  return items.map(item => {
    const p = positions.get(item.id) || { x: 0, y: 0 };
    return itemRect(item, p);
  });
}

function shiftPositions(positions, dx, dy) {
  for (const [id, p] of positions) positions.set(id, { x: p.x + dx, y: p.y + dy });
}

/**
 * Recursive bottom-up nested layout.
 * Returns Map id -> {x,y} for real nodes. Virtual groups have no graph node;
 * their children still sit inside the sized box.
 */
export function nestedLayout(nodes = [], links = [], options = {}, {
  forest = null,
  collapsed = new Set(),
  allowedIds = null,
  prev = null,
  changedId = null,
  wrong = WRONG,
} = {}) {
  const o = layoutOptions(options);
  const nested = nestedLayoutOptions(options);
  const built = forest || buildContainmentForest(nodes, links, { allowedIds });
  const closed = collapsed instanceof Set ? collapsed : new Set(collapsed || []);
  const byId = new Map(nodes.map(node => [node.id, node]));
  const sizes = new Map(nodes.map(node => [node.id, nodeSize(node)]));

  if (wrong || !built.containers.length) {
    return computeLayout({
      nodes,
      links,
      options: { ...o, nested: false, incremental: false },
    });
  }

  const hidden = new Set();
  for (const id of closed) {
    const walk = current => {
      for (const child of built.childrenOf[current] || []) {
        hidden.add(child);
        walk(child);
      }
    };
    walk(id);
  }

  const groupLayouts = new Map();

  const layoutGroup = groupId => {
    if (groupLayouts.has(groupId)) return groupLayouts.get(groupId);
    const container = built.containers.find(item => item.id === groupId);
    const depth = container?.depth || 0;
    const style = nestingStyle(depth);
    const items = [];
    const childGroups = [];

    if (!closed.has(groupId)) {
      for (const child of built.childrenOf[groupId] || []) {
        if (hidden.has(child)) continue;
        const nestedKids = built.childrenOf[child] || [];
        if (nestedKids.length && !closed.has(child)) {
          const inner = layoutGroup(child);
          childGroups.push(inner);
          items.push({
            id: child,
            w: inner.box.w,
            h: inner.box.h,
            kind: 'group',
            type: byId.get(child)?.type || '',
            label: inner.label,
          });
        } else if (byId.has(child)) {
          const size = sizes.get(child);
          items.push({
            id: child,
            w: size.w,
            h: size.h,
            kind: 'node',
            type: byId.get(child).type,
            label: byId.get(child).label,
          });
        } else if (nestedKids.length) {
          const inner = layoutGroup(child);
          childGroups.push(inner);
          items.push({
            id: child,
            w: inner.box.w,
            h: inner.box.h,
            kind: 'group',
            type: '',
            label: inner.label,
          });
        }
      }
    }

    const packed = packItems(items, nested.nestedChild, links, o, {});
    separateBoxes(items, packed, Math.max(GAP, 28));
    const childRects = localRects(items, packed);
    const parentSize = byId.has(groupId) && !hidden.has(groupId) ? sizes.get(groupId) : null;
    if (parentSize) {
      const childUnion = childRects.length ? unionRects(childRects) : { x: 0, y: 0, w: parentSize.w, h: 0 };
      childRects.push({
        x: childUnion.x + childUnion.w / 2 - parentSize.w / 2,
        y: childUnion.y - ROW_GAP - parentSize.h,
        w: parentSize.w,
        h: parentSize.h,
      });
    }
    const united = unionRects(childRects);
    const box = inflate(united, style.pad, style.header);
    const local = new Map();
    for (const item of items) {
      const p = packed.get(item.id) || { x: 0, y: 0 };
      local.set(item.id, { x: p.x - box.x, y: p.y - box.y });
    }
    if (parentSize) {
      const parentRect = childRects[childRects.length - 1];
      local.set(groupId, {
        x: parentRect.x + parentRect.w / 2 - box.x,
        y: parentRect.y + parentRect.h / 2 - box.y,
      });
      items.push({
        id: groupId,
        w: parentSize.w,
        h: parentSize.h,
        kind: 'node',
        type: byId.get(groupId).type,
        label: byId.get(groupId).label,
      });
    }
    const drawn = {
      id: groupId,
      label: container?.label || byId.get(groupId)?.label || groupId,
      box: { x: 0, y: 0, w: box.w, h: box.h },
      local,
      items,
      childGroups,
      style,
    };
    groupLayouts.set(groupId, drawn);
    return drawn;
  };

  const reuse = prev instanceof Map ? prev : (prev ? new Map(Object.entries(prev)) : null);
  const path = new Set();
  if (changedId && reuse) {
    path.add(changedId);
    for (const anc of ancestorsOf(built, changedId)) path.add(anc);
  }

  const roots = built.containers.filter(container => !built.parentOf[container.id]);
  for (const root of roots) layoutGroup(root.id);

  const topItems = [];
  for (const root of roots) {
    const group = groupLayouts.get(root.id);
    if (!group) continue;
    topItems.push({
      id: root.id,
      w: group.box.w,
      h: group.box.h,
      kind: 'group',
      type: byId.get(root.id)?.type || '',
      label: group.label,
    });
  }
  const contained = new Set();
  for (const container of built.containers) {
    contained.add(container.id);
    for (const child of built.childrenOf[container.id] || []) contained.add(child);
    const walk = id => {
      for (const child of built.childrenOf[id] || []) {
        contained.add(child);
        walk(child);
      }
    };
    walk(container.id);
  }
  for (const node of nodes) {
    if (contained.has(node.id) || hidden.has(node.id)) continue;
    const size = sizes.get(node.id);
    topItems.push({
      id: node.id,
      w: size.w,
      h: size.h,
      kind: 'node',
      type: node.type,
      label: node.label,
    });
  }

  const topPacked = packItems(topItems, nested.nestedContainer, links, o, {});
  separateBoxes(topItems, topPacked, CONTAINER_GAP);

  const positions = new Map();
  const emitGroup = (group, originX, originY) => {
    for (const item of group.items) {
      const local = group.local.get(item.id) || { x: group.box.w / 2, y: group.box.h / 2 };
      const cx = originX + local.x;
      const cy = originY + local.y;
      if (item.kind === 'group') {
        const inner = groupLayouts.get(item.id);
        if (inner) emitGroup(inner, cx - inner.box.w / 2, cy - inner.box.h / 2);
      } else if (byId.has(item.id)) {
        positions.set(item.id, { x: cx, y: cy });
      }
    }
  };

  for (const item of topItems) {
    const p = topPacked.get(item.id) || { x: 0, y: 0 };
    if (item.kind === 'group') {
      const group = groupLayouts.get(item.id);
      emitGroup(group, p.x - group.box.w / 2, p.y - group.box.h / 2);
    } else {
      positions.set(item.id, { x: p.x, y: p.y });
    }
  }

  // Collapsed descendants keep a position on the parent so a later expand has a seed.
  for (const id of hidden) {
    if (positions.has(id) || !byId.has(id)) continue;
    const parent = built.parentOf[id];
    const seed = (parent && positions.get(parent)) || { x: 0, y: 0 };
    positions.set(id, { x: seed.x, y: seed.y + 24 });
  }
  for (const node of nodes) {
    if (!positions.has(node.id)) positions.set(node.id, { x: 0, y: 0 });
  }

  // Keep uncontained nodes outside root container boxes so a parent box does
  // not cover a node that does not belong to it.
  const members = memberBoxes(nodes, positions);
  const drawn = containerBoxes(built, members);
  const rootBoxes = drawn.filter(box => !built.parentOf[box.id]);
  if (rootBoxes.length) {
    const outer = unionRects(rootBoxes);
    let slot = 0;
    for (const node of nodes) {
      if (contained.has(node.id) || hidden.has(node.id)) continue;
      const p = positions.get(node.id);
      const size = sizes.get(node.id);
      const box = { x: p.x - size.w / 2, y: p.y - size.h / 2, w: size.w, h: size.h };
      if (!rootBoxes.some(root => overlaps(box, root, 8))) continue;
      positions.set(node.id, {
        x: outer.x + outer.w + CONTAINER_GAP + size.w / 2,
        y: outer.y + slot * (size.h + GAP),
      });
      slot += 1;
    }
  }

  void reuse;
  void path;
  void shiftPositions;
  return positions;
}

export function nestedLayoutIfEnabled(nodes, links, options, extra = {}) {
  const nested = nestedLayoutOptions(options);
  if (!nested.nested) return null;
  const forest = extra.forest || buildContainmentForest(nodes, links, { allowedIds: extra.allowedIds || null });
  if (!forest.containers.length) return null;
  return nestedLayout(nodes, links, options, { ...extra, forest, collapsed: extra.collapsed || options.collapsed || [] });
}

function memberBoxes(nodes, positions) {
  const members = {};
  for (const node of nodes) {
    const p = positions.get(node.id);
    if (!p) continue;
    const size = nodeSize(node);
    members[node.id] = { x: p.x - size.w / 2, y: p.y - size.h / 2, w: size.w, h: size.h };
  }
  return members;
}

export function nestedContainmentReport(nodes, links, positions, {
  forest = null,
  allowedIds = null,
  collapsed = new Set(),
} = {}) {
  const built = forest || buildContainmentForest(nodes, links, { allowedIds });
  const members = memberBoxes(nodes, positions instanceof Map ? positions : new Map(Object.entries(positions || {})));
  const boxes = containerBoxes(built, members, { collapsed });
  const byId = new Map(boxes.map(box => [box.id, box]));
  const outside = [];
  for (const box of boxes) {
    if (box.collapsed) continue;
    for (const child of built.childrenOf[box.id] || []) {
      const childBox = members[child] || byId.get(child);
      if (!childBox) continue;
      if (!childInsideParent(childBox, box, 1)) outside.push({ parent: box.id, child });
    }
  }
  const siblingOverlaps = [];
  const roots = boxes.filter(box => !built.parentOf[box.id]);
  const checkSiblings = siblings => {
    for (let i = 0; i < siblings.length; i++) {
      for (let j = i + 1; j < siblings.length; j++) {
        if (overlaps(siblings[i], siblings[j], 0)) {
          siblingOverlaps.push({ a: siblings[i].id, b: siblings[j].id });
        }
      }
    }
  };
  checkSiblings(roots);
  for (const box of boxes) {
    const nested = (box.nestedIds || []).map(id => byId.get(id)).filter(Boolean);
    checkSiblings(nested);
  }
  return { boxes, outside, siblingOverlaps, members };
}

function pointOnBox(point, box, slack = 1.5) {
  if (!box || !point) return false;
  const onX = point.x >= box.x - slack && point.x <= box.x + box.w + slack;
  const onY = point.y >= box.y - slack && point.y <= box.y + box.h + slack;
  const onLeft = Math.abs(point.x - box.x) <= slack;
  const onRight = Math.abs(point.x - (box.x + box.w)) <= slack;
  const onTop = Math.abs(point.y - box.y) <= slack;
  const onBottom = Math.abs(point.y - (box.y + box.h)) <= slack;
  return onX && onY && (onLeft || onRight || onTop || onBottom);
}

/**
 * Route a link that crosses containers through spread ports on the container boundary,
 * keeping clear of sibling blocks and unrelated containers. Falls back to ordinary
 * routing when the routing choice is not orthogonal or a crowded leg has no clear path.
 * Line jumps stay with the existing crossing-hop pass.
 */
export function routeNestedEdge(source, target, options = {}) {
  const {
    forest,
    boxes = [],
    sourceId,
    targetId,
    wrong = WRONG,
  } = options;
  if (wrong || !forest || !sourceId || !targetId) {
    return routeEdge(source, target, options);
  }
  const kind = resolveRouting(options.routing, options.layoutKind);
  if (kind === 'orthogonal' || kind === 'rounded') {
    const plan = planContainerRoute(source, target, { ...options, boxes, wrong });
    if (plan) return plan.points;
  }
  return routeEdge(source, target, options);
}

/**
 * Route a batch of links together so ports on a shared container side or node side belong
 * to separate edges. Links are planned first, boundary ports and then node attachment
 * points are spread along each side, and only plans whose ports moved are planned again.
 */
export function routeNestedEdges(requests = [], shared = {}) {
  const plans = requests.map(({ source, target, options = {} }) => {
    const { forest, boxes = [], sourceId, targetId, wrong = WRONG } = options;
    if (wrong || !forest || !sourceId || !targetId) return null;
    const kind = resolveRouting(options.routing, options.layoutKind);
    if (kind !== 'orthogonal' && kind !== 'rounded') return null;
    return planContainerRoute(source, target, { ...options, boxes, wrong });
  });
  const boxes = shared.boxes || requests.find(request => request.options?.boxes)?.options.boxes || [];
  const containerOverrides = assignContainerPorts(plans, boxes, shared.portGap ?? PORT_GAP);
  const containerPlans = plans.map((plan, i) => {
    if (!plan || !containerOverrides[i]?.size) return plan;
    const { source, target, options = {} } = requests[i];
    const moved = planContainerRoute(source, target, {
      ...options,
      boxes: options.boxes ?? boxes,
      wrong: options.wrong ?? WRONG,
      portOverrides: containerOverrides[i],
    });
    return moved || plan;
  });
  const nodeOverrides = assignNodePorts(containerPlans, requests, shared.nodePortGap ?? NODE_PORT_GAP);
  return requests.map(({ source, target, options = {} }, i) => {
    const plan = plans[i];
    if (!plan) return routeEdge(source, target, options);
    const current = containerPlans[i] || plan;
    const nodeOverride = nodeOverrides[i];
    if (nodeOverride && (nodeOverride.source || nodeOverride.target)) {
      const basePorts = current.nodePorts || null;
      const moved = planContainerRoute(source, target, {
        ...options,
        boxes: options.boxes ?? boxes,
        wrong: options.wrong ?? WRONG,
        portOverrides: containerOverrides[i],
        nodePorts: {
          source: nodeOverride.source || basePorts?.source || null,
          target: nodeOverride.target || basePorts?.target || null,
        },
      });
      if (moved) return moved.points;
    }
    return current.points;
  });
}

/**
 * Block boxes the router must keep clear of. Nested links always need sibling blocks even
 * on large graphs where generic LOD skips obstacle checks to save work.
 */
export function routingObstacles(lod, nested, routeNodes = []) {
  return lod?.obstacleRouting || nested ? routeNodes.map(node => node.block) : [];
}

export function routeHitsContainerPort(points, boxes, slack = 2) {
  if (!Array.isArray(points) || points.length < 2) return false;
  for (const box of boxes || []) {
    for (const point of points) {
      if (pointOnBox(point, box, slack)) return true;
    }
  }
  return false;
}

export function nestedForestFor(nodes, links, allowedIds = null) {
  return buildContainmentForest(nodes, links, { allowedIds });
}

export { isContainerGroupId };
