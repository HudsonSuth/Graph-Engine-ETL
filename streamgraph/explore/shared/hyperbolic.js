// Poincaré-disk hyperbolic layout and focus moves.
// Written from the published model: points stay inside the unit disk, and a focus
// change is a disk isometry (Möbius transformation), not a Euclidean translation.
// See Lamping, Rao and Pirolli, "A Focus+Context Technique Based on Hyperbolic
// Geometry for Visualizing Large Hierarchies" (CHI 1995), and the Poincaré disk
// distance formula. No third-party layout code is copied here.

const WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong';
const DISK_LIMIT = 0.999;

function conj(z) { return { x: z.x, y: -z.y }; }
function cmul(a, b) { return { x: a.x * b.x - a.y * b.y, y: a.x * b.y + a.y * b.x }; }
function cdiv(a, b) {
  const d = b.x * b.x + b.y * b.y;
  if (!(d > 1e-18)) return { x: 0, y: 0 };
  return { x: (a.x * b.x + a.y * b.y) / d, y: (a.y * b.x - a.x * b.y) / d };
}

export function clampToDisk(p, limit = DISK_LIMIT) {
  const r = Math.hypot(p.x, p.y);
  if (!(r >= limit)) return { x: p.x, y: p.y };
  const s = limit / (r || 1);
  return { x: p.x * s, y: p.y * s };
}

/** Möbius isometry of the unit disk that sends point `a` to the origin. */
export function mobiusToOrigin(z, a) {
  const num = { x: z.x - a.x, y: z.y - a.y };
  const caz = cmul(conj(a), z);
  return cdiv(num, { x: 1 - caz.x, y: -caz.y });
}

/** Isometry that sends `from` to `to`. Both points must lie inside the disk. */
export function mapHyperbolic(z, from, to) {
  const a = clampToDisk(from), b = clampToDisk(to);
  const atOrigin = mobiusToOrigin(z, a);
  return clampToDisk(mobiusToOrigin(atOrigin, { x: -b.x, y: -b.y }));
}

export function hyperbolicDistance(a, b) {
  const dx = a.x - b.x, dy = a.y - b.y;
  const aa = 1 - a.x * a.x - a.y * a.y, bb = 1 - b.x * b.x - b.y * b.y;
  if (!(aa > 0) || !(bb > 0)) return Infinity;
  const arg = 1 + (2 * (dx * dx + dy * dy)) / (aa * bb);
  return Math.acosh(Math.max(1, arg));
}

function snapshot(positions) {
  const out = new Map();
  for (const [id, p] of positions) out.set(id, { x: p.x, y: p.y });
  return out;
}

/** Move `focusId` to the origin. A plain translation is the deliberately wrong move. */
export function focusToCentre(positions, focusId, { wrong = WRONG } = {}) {
  const focus = positions.get(focusId);
  const next = snapshot(positions);
  if (!focus) return next;
  if (wrong) {
    for (const [id, p] of next) next.set(id, { x: p.x - focus.x, y: p.y - focus.y });
    return next;
  }
  for (const [id, p] of next) next.set(id, clampToDisk(mobiusToOrigin(p, focus)));
  return next;
}

/** Move `focusId` to `target` and carry every other node with the same isometry. */
export function moveFocus(positions, focusId, target, { wrong = WRONG } = {}) {
  const focus = positions.get(focusId);
  const next = snapshot(positions);
  if (!focus) return next;
  const dest = clampToDisk(target);
  if (wrong) {
    const dx = dest.x - focus.x, dy = dest.y - focus.y;
    for (const [id, p] of next) next.set(id, { x: p.x + dx, y: p.y + dy });
    return next;
  }
  for (const [id, p] of next) next.set(id, mapHyperbolic(p, focus, dest));
  return next;
}

function adjacency(nodes, links) {
  const ids = new Set(nodes.map(n => n.id));
  const adj = new Map(nodes.map(n => [n.id, []]));
  for (const link of links) {
    if (!ids.has(link.source) || !ids.has(link.target) || link.source === link.target) continue;
    adj.get(link.source).push(link.target);
    adj.get(link.target).push(link.source);
  }
  for (const [id, list] of adj) adj.set(id, [...new Set(list)].sort());
  return adj;
}

function components(nodes, adj) {
  const seen = new Set(), comps = [];
  for (const node of nodes) {
    if (seen.has(node.id)) continue;
    const comp = [], stack = [node.id];
    seen.add(node.id);
    while (stack.length) {
      const id = stack.pop();
      comp.push(id);
      for (const nb of adj.get(id)) if (!seen.has(nb)) { seen.add(nb); stack.push(nb); }
    }
    comps.push(comp.sort());
  }
  return comps.sort((a, b) => b.length - a.length || a[0].localeCompare(b[0]));
}

function spanningTree(comp, adj, root) {
  const parent = new Map([[root, null]]);
  const children = new Map(comp.map(id => [id, []]));
  const queue = [root];
  while (queue.length) {
    const id = queue.shift();
    for (const nb of adj.get(id)) {
      if (parent.has(nb) || !children.has(nb)) continue;
      parent.set(nb, id);
      children.get(id).push(nb);
      queue.push(nb);
    }
  }
  const weight = new Map();
  const weigh = id => {
    const kids = children.get(id);
    if (!kids.length) { weight.set(id, 1); return 1; }
    let sum = 0;
    for (const kid of kids) sum += weigh(kid);
    weight.set(id, sum);
    return sum;
  };
  weigh(root);
  let depth = 0;
  const walk = (id, d) => { depth = Math.max(depth, d); for (const kid of children.get(id)) walk(kid, d + 1); };
  walk(root, 0);
  return { children, weight, depth };
}

function placeTree(root, children, weight, step, positions) {
  const place = (id, wedgeCenter, wedgeSpan) => {
    const kids = children.get(id);
    if (!kids.length) return;
    const total = kids.reduce((sum, kid) => sum + weight.get(kid), 0) || 1;
    let cursor = wedgeCenter - wedgeSpan / 2;
    const parent = positions.get(id);
    for (const kid of kids) {
      const span = wedgeSpan * (weight.get(kid) / total);
      const mid = cursor + span / 2;
      const radius = Math.tanh(step / 2);
      const local = { x: Math.cos(mid) * radius, y: Math.sin(mid) * radius };
      const world = Math.hypot(parent.x, parent.y) < 1e-12 ? local : mapHyperbolic(local, { x: 0, y: 0 }, parent);
      positions.set(kid, clampToDisk(world));
      const parentInChild = mobiusToOrigin(parent, positions.get(kid));
      const outward = Math.atan2(-parentInChild.y, -parentInChild.x);
      place(kid, outward, Math.min(Math.PI * 0.92, Math.max(span, 0.35)));
      cursor += span;
    }
  };
  place(root, 0, Math.PI * 2);
}

/**
 * Place a graph in the Poincaré disk.
 * The largest component is rooted near the centre. Other components are carried
 * into the disk by an isometry so they stay inside the boundary.
 */
export function layoutHyperbolic(nodes, links, options = {}) {
  const pos = new Map();
  if (!nodes.length) return pos;
  const adj = adjacency(nodes, links);
  const comps = components(nodes, adj);
  const roots = new Set(options.roots || []);
  comps.forEach((comp, index) => {
    const declared = comp.find(id => roots.has(id));
    const root = declared || comp.reduce((best, id) => (adj.get(id).length > adj.get(best).length || (adj.get(id).length === adj.get(best).length && id < best) ? id : best));
    const tree = spanningTree(comp, adj, root);
    const step = Math.max(0.55, Math.min(1.35, (2 * Math.atanh(0.86)) / Math.max(1, tree.depth)));
    const local = new Map([[root, { x: 0, y: 0 }]]);
    placeTree(root, tree.children, tree.weight, step, local);
    if (index === 0) {
      for (const [id, p] of local) pos.set(id, clampToDisk(p));
      return;
    }
    const angle = (2 * Math.PI * index) / comps.length;
    const anchor = { x: Math.cos(angle) * 0.42, y: Math.sin(angle) * 0.42 };
    for (const [id, p] of local) pos.set(id, mapHyperbolic(p, { x: 0, y: 0 }, anchor));
  });
  for (const node of nodes) if (!pos.has(node.id)) pos.set(node.id, { x: 0, y: 0 });
  return pos;
}
