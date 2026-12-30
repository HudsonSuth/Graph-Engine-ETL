// Layout engine (SPEC §9). Pure function of (visible graph, options, previous positions, pins).
// Runs inside a Web Worker in the UI; the same code is unit-tested in Node.
import Graph from 'graphology';
import forceAtlas2 from 'graphology-layout-forceatlas2';
import louvain from 'graphology-communities-louvain';
import { ROUTING_KINDS, routeEdge, countDrawnCrossings } from './routing.js';
import { nodeBlockBox } from './labels.js';
import { RENDER_GAP_PX, RENDER_VIEW, fittedViewScale, renderedNodeBoxes } from './layout-quality.js';
import { layoutHyperbolic } from './hyperbolic.js';
import { embedGraph, scaleEmbedding, separateEmbeddingBoxes } from './embedding.js';
import { nestedLayoutIfEnabled, nestedLayoutOptions } from './nested-layout.js';

export const LAYOUT_KINDS = ['force', 'hierarchy', 'radial', 'circular', 'grid', 'structural', 'timeline', 'geo', 'community', 'bundle', 'symmetric', 'hyperbolic', 'embedding'];
// Edge routing follows Tom Sawyer's split between node placement and connector routing.
// 'auto' draws orthogonal routes: horizontal and vertical segments with right-angle turns.
export { ROUTING_KINDS };
export const DEFAULT_LAYOUT = { kind: 'force', spacing: 5, animate: true, durationMs: 400, incremental: true, roots: null, levelProperty: null, orientation: 'down', orderBy: 'type', pack: 'circle', iterations: null, seed: 1234, timeProperty: null, groupBy: null, routing: 'auto', wrong: false, nested: false, nestedChild: 'hierarchy', nestedContainer: 'hierarchy' };

const ENV_WRONG = typeof process !== 'undefined' && process.env?.SCALE_IMPL === 'wrong'; // SPEC §24.7 deliberately wrong build (Node); the browser passes it explicitly
const POLISH_WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_POLISH_IMPL === 'wrong';
export function rng(seed = 42) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const unit = o => 40 * (11 - Math.max(0, Math.min(10, Number.isFinite(+o.spacing) ? +o.spacing : 5))) / 6; // 0..10 tightness, higher = closer

/** Normalize options; unknown keys are ignored (forward compatible). */
export function layoutOptions(o = {}) {
  const out = { ...DEFAULT_LAYOUT };
  for (const k of Object.keys(DEFAULT_LAYOUT)) if (o[k] !== undefined) out[k] = o[k];
  if (!LAYOUT_KINDS.includes(out.kind)) out.kind = 'force';
  if (!ROUTING_KINDS.includes(out.routing)) out.routing = 'auto';
  const nested = nestedLayoutOptions(out);
  out.nested = nested.nested;
  out.nestedChild = nested.nestedChild;
  out.nestedContainer = nested.nestedContainer;
  out.wrong = !!(o.wrong ?? ENV_WRONG) || ENV_WRONG;
  return out;
}
function bbox(pos, ids) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const id of ids) { const p = pos.get(id); if (!p) continue; x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
  return x0 === Infinity ? { x0: 0, y0: 0, x1: 0, y1: 0, diag: 0, cx: 0, cy: 0 } : { x0, y0, x1, y1, diag: Math.hypot(x1 - x0, y1 - y0), cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}
function adjacency(nodes, links) {
  const ids = new Set(nodes.map(n => n.id)), adj = new Map(nodes.map(n => [n.id, new Set()])), out = new Map(nodes.map(n => [n.id, new Set()])), inn = new Map(nodes.map(n => [n.id, new Set()]));
  for (const l of links) { if (!ids.has(l.source) || !ids.has(l.target) || l.source === l.target) continue; adj.get(l.source).add(l.target); adj.get(l.target).add(l.source); out.get(l.source).add(l.target); inn.get(l.target).add(l.source); }
  return { adj, out, inn };
}
function components(nodes, adj) {
  const seen = new Set(), comps = [];
  for (const n of nodes) { if (seen.has(n.id)) continue; const c = [], st = [n.id]; seen.add(n.id); while (st.length) { const u = st.pop(); c.push(u); for (const v of adj.get(u)) if (!seen.has(v)) { seen.add(v); st.push(v); } } comps.push(c); }
  return comps.sort((a, b) => b.length - a.length);
}
function orderKey(o, byId) { return id => { const n = byId.get(id); if (o.orderBy === 'type') return `${n.type ?? ''}\u0000${id}`; if (o.orderBy && o.orderBy !== 'insertion' && n.properties?.[o.orderBy] != null) return String(n.properties[o.orderBy]).padStart(20, '0') + '\u0000' + id; return null; }; }
function sortIds(ids, o, byId) { const k = orderKey(o, byId); if (o.orderBy === 'insertion' || !o.orderBy) return [...ids].sort((a, b) => a < b ? -1 : a > b ? 1 : 0); return [...ids].sort((a, b) => { const ka = k(a), kb = k(b); if (ka == null || kb == null || ka === kb) return a < b ? -1 : a > b ? 1 : 0; return ka < kb ? -1 : 1; }); }

/** Same drawing for the same graph, regardless of the order nodes and links arrive in. */
export function canonicalGraphOrder(nodes = [], links = []) {
  if (typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong') return { nodes, links };
  return {
    nodes: [...nodes].sort((a, b) => String(a.id).localeCompare(String(b.id))),
    links: [...links].sort((a, b) => `${a.source}\0${a.target}`.localeCompare(`${b.source}\0${b.target}`)),
  };
}

/**
 * Place new (position-less) nodes: near already-placed neighbours, else in free space outside the current mass (§9.3).
 */
/** Bounding box over the 2nd-98th percentile of positions (ignores far outliers). */
function robustBox(pos, ids) {
  if (ids.length < 20) return bbox(pos, ids);
  const xs = ids.map(id => pos.get(id).x).sort((a, b) => a - b), ys = ids.map(id => pos.get(id).y).sort((a, b) => a - b);
  const q = (a, f) => a[Math.min(a.length - 1, Math.floor(f * a.length))];
  const x0 = q(xs, 0.02), x1 = q(xs, 0.98), y0 = q(ys, 0.02), y1 = q(ys, 0.98);
  return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, diag: Math.hypot(x1 - x0, y1 - y0) };
}
const hashUnit = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
export function placeNewNodes(nodes, links, pos, { spacing = 5, seed = 7, unitOverride = null } = {}) {
  const r = rng(seed), u = unitOverride || unit({ spacing }), { adj } = adjacency(nodes, links);
  const placedIds = nodes.filter(n => pos.has(n.id)).map(n => n.id);
  const box = robustBox(pos, placedIds);
  const pending = nodes.filter(n => !pos.has(n.id)).map(n => n.id);
  let guard = 0, ring = 0;
  while (pending.length && guard++ < 50) {
    const next = [];
    for (const id of pending) {
      const nb = [...adj.get(id)].filter(v => pos.has(v));
      if (nb.length) {
        let x = 0, y = 0; for (const v of nb) { x += pos.get(v).x; y += pos.get(v).y; } x /= nb.length; y /= nb.length;
        const a = r() * Math.PI * 2, d = u * (0.6 + r() * 0.8);
        pos.set(id, { x: x + Math.cos(a) * d, y: y + Math.sin(a) * d });
      } else next.push(id);
    }
    if (next.length === pending.length) {
      // no placed neighbours: start a free region on a ring outside the existing bounding box
      // angle from the id (not the shared seed) so isolated nodes added one per delta spread round the ring instead of lining up
      const id = next.shift(), R = (placedIds.length ? box.diag / 2 : 0) + u * (2 + ring++), a = (hashUnit(id) + r() * 0.1) * Math.PI * 2;
      pos.set(id, { x: box.cx + Math.cos(a) * R, y: box.cy + Math.sin(a) * R });
    }
    pending.length = 0; pending.push(...next);
  }
  return pos;
}

/** Force (organic) layout as a generator: yields intermediate positions so a worker can stream them. */
export function* forceSteps(nodes, links, o, prev, pinned, newIds) {
  ({ nodes, links } = canonicalGraphOrder(nodes, links));
  const g = new Graph({ type: 'undirected', multi: false, allowSelfLoops: false });
  const r = o.wrong ? Math.random : rng(Number.isFinite(+o.seed) ? +o.seed : 1234), u = unit(o); // seeded: same seed = same drawing (SPEC §24.4)
  const pos = new Map();
  const incremental = o.incremental && prev && nodes.some(n => prev.has(n.id));
  for (const n of nodes) {
    const p = prev?.get(n.id);
    if (pinned.has(n.id) && p) pos.set(n.id, { ...p });
    else if (incremental && p && !newIds.has(n.id)) pos.set(n.id, { ...p });
  }
  if (!incremental) { const R = Math.sqrt(nodes.length) * u; for (const n of nodes) if (!pos.has(n.id)) pos.set(n.id, { x: (r() - 0.5) * 2 * R, y: (r() - 0.5) * 2 * R }); }
  if (incremental) {
    // stable placement: existing nodes stay; only new nodes are relaxed locally (springs to neighbours + short-range repulsion)
    const free = nodes.filter(n => !pinned.has(n.id) && (newIds.has(n.id) || !prev.has(n.id))).map(n => n.id);
    if (!free.length) { yield { positions: pos, done: true, progress: 1 }; return; }
    const { adj } = adjacency(nodes, links);
    const lu = localUnit(links, prev, u);
    placeNewNodes(nodes, links, pos, { spacing: o.spacing, unitOverride: lu });
    localRelax(pos, free, adj, lu, o.iterations ?? 60);
    yield { positions: pos, done: true, progress: 1 };
    return;
  }
  for (const n of nodes) { const p = pos.get(n.id); g.addNode(n.id, { x: p.x, y: p.y, fixed: pinned.has(n.id) }); }
  for (const l of links) if (l.source !== l.target && g.hasNode(l.source) && g.hasNode(l.target) && !g.hasEdge(l.source, l.target)) g.addEdge(l.source, l.target);
  // large graphs: multilevel-lite seed (label propagation -> community graph FA2 -> scatter) so FA2 starts near a clustered
  // drawing; measured on the 10k/20k synthetic fixture: better community separation with half the iterations.
  const seeded = g.order > 3000 && !pinned.size ? seedCommunities(g, Math.sqrt(g.order) * u, r) : 0;
  const free = g.filterNodes((_, a) => !a.fixed).length;
  if (!free || !g.order) { yield { positions: pos, done: true, progress: 1 }; return; }
  const settings = { ...forceAtlas2.inferSettings(g), barnesHutOptimize: g.order > 1500, scalingRatio: u / 4, gravity: 1, slowDown: 1 + Math.log10(g.order + 1) };
  const total = o.iterations ?? (g.order < 500 ? 400 : g.order < 3000 ? 200 : seeded ? 60 : g.order < 20000 ? 120 : 60);
  const chunk = Math.max(5, Math.min(25, Math.ceil(total / 8)));
  for (let done = 0; done < total; done += chunk) {
    forceAtlas2.assign(g, { iterations: Math.min(chunk, total - done), settings, getEdgeWeight: null });
    const snap = new Map(); g.forEachNode((id, a) => snap.set(id, { x: a.x, y: a.y }));
    yield { positions: snap, done: done + chunk >= total, progress: Math.min(1, (done + chunk) / total) };
  }
}

/** Label propagation + a small FA2 on the community graph; writes x/y seeds into g. Returns the number of communities. */
export function seedCommunities(g, R, r) {
  const lab = new Map(); g.forEachNode(n => lab.set(n, n));
  const order = g.nodes();
  for (let pass = 0; pass < 8; pass++) {
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    let changed = 0;
    for (const n of order) { const cnt = new Map(); g.forEachNeighbor(n, m => { const l = lab.get(m); cnt.set(l, (cnt.get(l) || 0) + 1); }); let best = lab.get(n), bc = 0; for (const [l, c] of cnt) if (c > bc || (c === bc && r() < 0.5)) { best = l; bc = c; } if (best !== lab.get(n)) { lab.set(n, best); changed++; } }
    if (changed < order.length * 0.01) break;
  }
  const groups = new Map(); for (const [n, l] of lab) { if (!groups.has(l)) groups.set(l, []); groups.get(l).push(n); }
  const cg = new Graph({ type: 'undirected' }); for (const l of groups.keys()) cg.addNode(l, { x: (r() - 0.5) * R, y: (r() - 0.5) * R });
  g.forEachEdge((e, a, s, t) => { const ls = lab.get(s), lt = lab.get(t); if (ls !== lt) { if (cg.hasEdge(ls, lt)) cg.updateEdgeAttribute(ls, lt, 'weight', w => w + 1); else cg.addEdge(ls, lt, { weight: 1 }); } });
  if (cg.size) forceAtlas2.assign(cg, { iterations: 200, settings: { ...forceAtlas2.inferSettings(cg), scalingRatio: 10, gravity: 1, barnesHutOptimize: cg.order > 1500 }, getEdgeWeight: 'weight' });
  let ext = 0; cg.forEachNode((l, a) => { ext = Math.max(ext, Math.hypot(a.x, a.y)); }); const k = ext ? R / ext : 1, unitR = R / Math.sqrt(g.order);
  for (const [l, ns] of groups) { const c = cg.getNodeAttributes(l), rad = Math.sqrt(ns.length) * unitR * 0.6; for (const n of ns) { const ang = r() * 2 * Math.PI, d = Math.sqrt(r()) * rad; g.mergeNodeAttributes(n, { x: c.x * k + Math.cos(ang) * d, y: c.y * k + Math.sin(ang) * d }); } }
  return groups.size;
}

/** Typical link length among already-placed nodes, so incremental placement matches the existing drawing's scale. */
export function localUnit(links, prev, fallback) {
  const d = []; for (const l of links) { const a = prev?.get(l.source), b = prev?.get(l.target); if (a && b && l.source !== l.target) d.push(Math.hypot(a.x - b.x, a.y - b.y)); if (d.length > 5000) break; }
  if (d.length < 3) return fallback;
  d.sort((x, y) => x - y); const m = d[d.length >> 1]; return m > 0 ? m : fallback;
}

/** Local relaxation for incremental placement: only `free` nodes move. Spatial hash keeps it O(free * local). */
export function localRelax(pos, free, adj, u, iterations = 60) {
  const cell = u * 2, key = (x, y) => `${Math.floor(x / cell)},${Math.floor(y / cell)}`;
  const freeSet = new Set(free);
  const hash = new Map();
  const put = (id, p) => { const k = key(p.x, p.y); let b = hash.get(k); if (!b) hash.set(k, b = []); b.push(id); };
  for (const [id, p] of pos) if (!freeSet.has(id)) put(id, p);
  for (let it = 0; it < iterations; it++) {
    const step = u * 0.5 * (1 - it / iterations) + u * 0.02;
    for (const id of free) {
      const p = pos.get(id); let fx = 0, fy = 0;
      for (const v of adj.get(id) || []) { const q = pos.get(v); if (!q) continue; const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1e-6; const f = (d - u) / d * 0.5; fx += dx * f; fy += dy * f; }
      const cx = Math.floor(p.x / cell), cy = Math.floor(p.y / cell);
      const near = []; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const b = hash.get(`${cx + i},${cy + j}`); if (b) near.push(...b); }
      for (const v of free) if (v !== id) near.push(v);
      for (const v of near) { if (v === id) continue; const q = pos.get(v); const dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy; if (d2 > cell * cell) continue; const d = Math.sqrt(d2) || 1e-3; const f = (u * u) / (d * d) * 0.25; fx += (dx / d) * f * u; fy += (dy / d) * f * u; }
      const m = Math.hypot(fx, fy); if (m > step) { fx *= step / m; fy *= step / m; }
      p.x += fx; p.y += fy;
    }
  }
  return pos;
}

/**
 * Horizontal positions for a layered drawing using a tidy-tree (Reingold-Tilford style) pass:
 * every node is centred over its children, subtrees are packed without overlap, and the drawing
 * is centred on zero. Returns null when the level map has gaps (levelProperty) so the caller can
 * keep the plain per-level arrangement.
 *
 * This is the bend-minimisation half of an orthogonal drawing: nodes that share a parent end up
 * in one vertical channel, so the routed connectors need as few jogs as possible.
 */
function tidyHierarchyX(nodes, levels, keys, level, adj, primary, idx) {
  const rank = id => idx.get(id) ?? 0, minL = keys[0];
  const children = new Map(nodes.map(n => [n.id, []]));
  for (let ki = 1; ki < keys.length; ki++) {
    const prev = new Set(levels.get(keys[ki - 1]) || []);
    for (const id of levels.get(keys[ki]) || []) {
      // One primary parent per node: the edge that gave it its level. Extra parents still draw edges,
      // they just do not steer placement; steering by every parent needs a full Brandes-Köpf pass.
      let best = primary.get(id);
      if (best == null || !prev.has(best)) {
        best = null; let bestD = Infinity;
        for (const v of adj.get(id) || []) {
          if (v === id || !prev.has(v)) continue;
          const d = Math.abs(rank(v) - rank(id));
          if (d < bestD) { bestD = d; best = v; }
        }
      }
      if (best == null) return null; // level gaps (levelProperty) or a seeded cycle root: keep the plain arrangement
      children.get(best).push(id);
    }
  }
  for (const a of children.values()) a.sort((x, y) => rank(x) - rank(y));
  const roots = nodes.map(n => n.id).filter(id => level.get(id) === minL).sort((a, b) => rank(a) - rank(b));
  // subtree width in slots (leaves = 1); iterative post-order so deep trees do not blow the stack
  const width = new Map(), order = [], stack = [...roots].reverse();
  while (stack.length) { const id = stack.pop(); order.push(id); for (const c of children.get(id)) stack.push(c); }
  for (let i = order.length - 1; i >= 0; i--) {
    const kids = children.get(order[i]);
    width.set(order[i], kids.length ? kids.reduce((s, c) => s + (width.get(c) || 1), 0) : 1);
  }
  const x = new Map();
  const place = (id, left) => {
    const kids = children.get(id), w = width.get(id) || 1;
    if (!kids.length) { x.set(id, left + w / 2); return; }
    let cursor = left;
    for (const c of kids) { place(c, cursor); cursor += width.get(c) || 1; }
    x.set(id, (x.get(kids[0]) + x.get(kids[kids.length - 1])) / 2);
  };
  let cursor = 0;
  for (const r of roots) { place(r, cursor); cursor += (width.get(r) || 1) + 1; }
  if (x.size !== nodes.length) return null;
  let lo = Infinity, hi = -Infinity;
  for (const v of x.values()) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const mid = (lo + hi) / 2;
  return new Map([...x].map(([id, v]) => [id, v - mid]));
}

function hierarchy(nodes, links, o, pinned, prev) {
  const byId = new Map(nodes.map(n => [n.id, n])), { adj, out, inn } = adjacency(nodes, links), u = unit(o);
  const level = new Map(), primary = new Map(); // primary = the BFS parent that assigned each level (the tidy-tree edge)
  if (o.levelProperty) for (const n of nodes) { const v = Number(n.properties?.[o.levelProperty] ?? n[o.levelProperty]); if (Number.isFinite(v)) level.set(n.id, v); }
  if (level.size < nodes.length) {
    // BFS along link direction from declared roots, else from nodes with no incoming links; cycles are broken by first visit
    const roots = (o.roots || []).filter(id => byId.has(id) && !level.has(id));
    const queue = [];
    const seedFrom = list => { for (const id of list) if (!level.has(id)) { level.set(id, 0); queue.push(id); } };
    seedFrom(roots.length ? roots : nodes.filter(n => !level.has(n.id) && ![...inn.get(n.id)].length).map(n => n.id));
    for (;;) {
      while (queue.length) { const x = queue.shift(); for (const y of out.get(x)) if (!level.has(y)) { level.set(y, level.get(x) + 1); primary.set(y, x); queue.push(y); } }
      const rest = nodes.filter(n => !level.has(n.id)); if (!rest.length) break;
      // unreached (cycle or pointed-to-only): seed the one with fewest incoming links, or undirected neighbours
      const pick = rest.reduce((a, b) => (inn.get(a.id).size <= inn.get(b.id).size ? a : b));
      const nbLevels = [...adj.get(pick.id)].filter(v => level.has(v)).map(v => level.get(v));
      level.set(pick.id, nbLevels.length ? Math.max(...nbLevels) + 1 : 0); queue.push(pick.id);
    }
  }
  const levels = new Map();
  for (const n of nodes) { const l = level.get(n.id); if (!levels.has(l)) levels.set(l, []); levels.get(l).push(n.id); }
  const keys = [...levels.keys()].sort((a, b) => a - b);
  for (const k of keys) levels.set(k, sortIds(levels.get(k), o, byId));
  // barycentre sweeps to reduce crossings
  const idx = new Map(); const reindex = () => { for (const k of keys) levels.get(k).forEach((id, i) => idx.set(id, i)); }; reindex();
  for (let pass = 0; pass < 4; pass++) {
    const seq = pass % 2 ? [...keys].reverse() : keys;
    for (const k of seq) {
      const bc = id => { const nb = [...adj.get(id)].filter(v => level.get(v) !== k); return nb.length ? nb.reduce((s, v) => s + idx.get(v), 0) / nb.length : idx.get(id); };
      const arr = levels.get(k).map(id => [id, bc(id)]).sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1)).map(x => x[0]); levels.set(k, arr); arr.forEach((id, i) => idx.set(id, i));
    }
  }
  const pos = new Map(), gapL = u * 4.4, gapN = u * 2.6;
  const tidy = tidyHierarchyX(nodes, levels, keys, level, adj, primary, idx);
  for (const k of keys) { const arr = levels.get(k); arr.forEach((id, i) => {
    const a = tidy ? tidy.get(id) * gapN : (i - (arr.length - 1) / 2) * gapN, b = (k - keys[0]) * gapL;
    const p = o.orientation === 'up' ? { x: a, y: b } : o.orientation === 'left' ? { x: -b, y: a } : o.orientation === 'right' ? { x: b, y: a } : { x: a, y: -b };
    pos.set(id, p);
  }); }
  // Extra parents and cross-links (a warehouse stocked from a product on the far side) leave long
  // horizontal spans after the tidy-tree pass. Median sweeps pull those nodes toward every neighbour
  // while the level bands stay put, so connectors stay short enough to follow.
  if (!o.wrong) refineHierarchy(pos, nodes, links, level, o, gapN);
  // Shop and FIBO stay on one row per layer. Very large trees still wrap so a
  // thousand-node rank does not become a single unreadable line.
  if (!o.wrong && nodes.length > 800) wrapCrowdedHierarchyLevels(pos, levels, keys, o, gapL, 5, false);
  if (!o.wrong && !POLISH_WRONG && nodes.length <= 80) evenSpaceLeafRanks(pos, nodes, levels, keys, primary, o);
  if (!o.wrong && !POLISH_WRONG && nodes.length <= 800) flattenHierarchyLayers(pos, levels, keys, o);
  if (!o.wrong && !POLISH_WRONG) separateHierarchyRanks(pos, levels, keys, o, gapN, nodes);
  if (!o.wrong && !POLISH_WRONG && nodes.length <= 800) recenterHierarchyParents(pos, primary, o, levels);
  if (!o.wrong && !POLISH_WRONG && nodes.length <= 800) reorderRowsByBarycenter(pos, links, o);
  if (!o.wrong && !POLISH_WRONG && nodes.length <= 800) flattenHierarchyLayers(pos, levels, keys, o);
  if (!o.wrong && !POLISH_WRONG && nodes.length <= 800) separateHierarchyRanks(pos, levels, keys, o, gapN, nodes);
  if (!o.wrong && !POLISH_WRONG && nodes.length <= 800) recenterHierarchyParents(pos, primary, o, levels);
  if (!o.wrong && !POLISH_WRONG && nodes.length <= 800) flattenHierarchyLayers(pos, levels, keys, o);
  if (!o.wrong && !POLISH_WRONG) separateHierarchyRanks(pos, levels, keys, o, gapN, nodes);
  if (POLISH_WRONG) jitterHierarchyRows(pos, levels, keys, o);
  // A layered drawing with many nodes on one rank is much wider than it is tall, so the camera
  // zooms out to the width and leaves empty canvas above and below. Stretch the level axis until
  // the drawing uses that space, without collapsing the bands or the tidy order.
  if (!o.wrong) spreadHierarchyLevels(pos, nodes, o);
  // Fit-to-screen happens after the level stretch, so rendered spacing has to use that final size.
  // Small drawings can keep an 8 px screen gap. A FIBO-sized row is already wider
  // than the canvas, and pushing it farther only shrinks the camera scale.
  if (!o.wrong && !POLISH_WRONG && nodes.length <= 80) {
    separateRenderedHierarchyRows(pos, levels, keys, o, nodes);
    recenterHierarchyParents(pos, primary, o, levels);
    separateRenderedHierarchyRows(pos, levels, keys, o, nodes);
    // Wider rows make the drawing flatter. Stretch the level axis again so the
    // fitted view still uses the canvas instead of a thin band.
    spreadHierarchyLevels(pos, nodes, o);
    separateRenderedHierarchyRows(pos, levels, keys, o, nodes);
  }
  return { pos, level };
}

function blockSlot(nodes) {
  let w = 72;
  for (const n of nodes) {
    const box = nodeBlockBox({ ...n, x: 0, y: 0, name: n.label || n.name || n.id, fontSize: 13 });
    w = Math.max(w, box.w);
  }
  return w + 18;
}

/** Put every node in a hierarchy layer on one shared coordinate. */
export function flattenHierarchyLayers(pos, levels, keys, o = {}) {
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const axis = vertical ? 'y' : 'x';
  for (const k of keys) {
    const ids = (levels.get(k) || []).filter(id => pos.get(id));
    if (!ids.length) continue;
    const mean = ids.reduce((s, id) => s + pos.get(id)[axis], 0) / ids.length;
    for (const id of ids) pos.set(id, { ...pos.get(id), [axis]: mean });
  }
  return pos;
}

/** Snap each visual hierarchy row onto one shared coordinate so siblings sit in an even band. */
export function alignHierarchyRows(pos, levels, keys, o = {}) {
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const axis = vertical ? 'y' : 'x';
  for (const k of keys) {
    const rows = new Map();
    for (const id of levels.get(k) || []) {
      const p = pos.get(id); if (!p) continue;
      const key = p[axis].toFixed(2);
      if (!rows.has(key)) rows.set(key, []);
      rows.get(key).push(id);
    }
    for (const ids of rows.values()) {
      const mean = ids.reduce((s, id) => s + pos.get(id)[axis], 0) / ids.length;
      for (const id of ids) pos.set(id, { ...pos.get(id), [axis]: mean });
    }
  }
  return pos;
}

/** Wrong polish build: knock nodes off their row so same-layer alignment fails. */
export function jitterHierarchyRows(pos, levels, keys, o = {}) {
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const axis = vertical ? 'y' : 'x';
  for (const k of keys) {
    (levels.get(k) || []).forEach((id, i) => {
      const p = pos.get(id); if (!p) return;
      pos.set(id, { ...p, [axis]: p[axis] + ((i % 5) - 2) * 9 });
    });
  }
  return pos;
}

/** Spread ranks that have no primary children across the current drawing width. */
export function evenSpaceLeafRanks(pos, nodes, levels, keys, primary, o = {}) {
  const parents = new Set(primary.values());
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const cross = vertical ? 'x' : 'y';
  let lo = Infinity, hi = -Infinity;
  for (const n of nodes) { const p = pos.get(n.id); if (!p) continue; lo = Math.min(lo, p[cross]); hi = Math.max(hi, p[cross]); }
  if (!(hi > lo)) return pos;
  for (const k of keys) {
    const ids = (levels.get(k) || []).filter(id => !parents.has(id));
    if (ids.length < 2 || ids.length !== (levels.get(k) || []).length) continue;
    ids.sort((a, b) => (pos.get(a)?.[cross] ?? 0) - (pos.get(b)?.[cross] ?? 0));
    ids.forEach((id, i) => {
      const p = pos.get(id); if (!p) return;
      const even = lo + (hi - lo) * (i / (ids.length - 1));
      pos.set(id, { ...p, [cross]: even });
    });
  }
  return pos;
}

/** Put mixed leaf types on separate rows so stocked-at and in-category buses do not share one band. */
export function splitMixedLeafRows(pos, nodes, levels, keys, primary, o = {}, gapL = 80) {
  const parents = new Set(primary.values());
  const byId = new Map(nodes.map(n => [n.id, n]));
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const axis = vertical ? 'y' : 'x';
  const cross = vertical ? 'x' : 'y';
  const dir = o.orientation === 'up' || o.orientation === 'right' ? 1 : -1;
  let lo = Infinity, hi = -Infinity;
  for (const n of nodes) { const p = pos.get(n.id); if (!p) continue; lo = Math.min(lo, p[cross]); hi = Math.max(hi, p[cross]); }
  for (const k of keys) {
    const ids = (levels.get(k) || []).filter(id => !parents.has(id));
    if (ids.length !== (levels.get(k) || []).length || ids.length < 2) continue;
    const groups = new Map();
    for (const id of ids) {
      const type = String(byId.get(id)?.type || '');
      if (!groups.has(type)) groups.set(type, []);
      groups.get(type).push(id);
    }
    if (groups.size < 2) continue;
    const base = pos.get(ids[0])?.[axis] ?? 0;
    [...groups.keys()].sort().forEach((type, gi) => {
      const row = groups.get(type).sort((a, b) => (pos.get(a)?.[cross] ?? 0) - (pos.get(b)?.[cross] ?? 0));
      row.forEach((id, i) => {
        const p = pos.get(id); if (!p) return;
        const even = row.length === 1 ? (lo + hi) / 2 : lo + (hi - lo) * (i / (row.length - 1));
        pos.set(id, { ...p, [cross]: even, [axis]: base + dir * gi * gapL * 0.72 });
      });
    });
  }
  return pos;
}

/** Spread a short named rank across the drawing so fitted blocks keep a readable gap. */
export function spreadNamedRanks(pos, nodes, o = {}, types = []) {
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const cross = vertical ? 'x' : 'y';
  let lo = Infinity, hi = -Infinity;
  for (const n of nodes) { const p = pos.get(n.id); if (!p) continue; lo = Math.min(lo, p[cross]); hi = Math.max(hi, p[cross]); }
  if (!(hi > lo)) return pos;
  for (const type of types) {
    const ids = nodes.filter(n => n.type === type && pos.has(n.id)).map(n => n.id);
    if (ids.length < 2 || ids.length > 8) continue;
    ids.sort((a, b) => pos.get(a)[cross] - pos.get(b)[cross] || (a < b ? -1 : 1));
    ids.forEach((id, i) => {
      const p = pos.get(id);
      pos.set(id, { ...p, [cross]: lo + (hi - lo) * (i / (ids.length - 1)) });
    });
  }
  return pos;
}

/**
 * Space a fitted hierarchy row so the rendered blocks, including label width, do not overlap.
 * Layout boxes can clear each other while the fitted camera still draws those boxes on top of each other.
 */
export function separateRenderedHierarchyRows(pos, levels, keys, o = {}, nodes = [], view = RENDER_VIEW) {
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const cross = vertical ? 'x' : 'y';
  const axis = vertical ? 'y' : 'x';
  for (let pass = 0; pass < 12; pass++) {
    const scale = Math.max(fittedViewScale(nodes, pos, view), 0.05);
    const rendered = new Map(renderedNodeBoxes(nodes, pos, view).map(node => [node.id, node]));
    let moved = false;
    let tight = false;
    for (const node of rendered.values()) {
      for (const other of rendered.values()) {
        if (node.id >= other.id) continue;
        if (Math.abs(node.y - other.y) > 1) continue;
        const gap = (other.x - node.x) >= 0
          ? other.block.x - (node.block.x + node.block.w)
          : node.block.x - (other.block.x + other.block.w);
        if (gap < RENDER_GAP_PX) tight = true;
      }
    }
    if (!tight && pass > 0) break;
    for (const k of keys) {
      const rows = new Map();
      for (const id of levels.get(k) || []) {
        const p = pos.get(id); if (!p) continue;
        const key = p[axis].toFixed(3);
        if (!rows.has(key)) rows.set(key, []);
        rows.get(key).push(id);
      }
      for (const row of rows.values()) {
        row.sort((a, b) => pos.get(a)[cross] - pos.get(b)[cross] || (a < b ? -1 : 1));
        if (row.length < 2) continue;
        const before = row.map(id => pos.get(id)[cross]);
        const mid = (before[0] + before[before.length - 1]) / 2;
        for (let i = 1; i < row.length; i++) {
          const prevId = row[i - 1], curId = row[i];
          const prevBox = rendered.get(prevId)?.block;
          const curBox = rendered.get(curId)?.block;
          const prevSpan = prevBox ? (vertical ? prevBox.w : prevBox.h) : 34;
          const curSpan = curBox ? (vertical ? curBox.w : curBox.h) : 34;
          const need = (prevSpan + curSpan) / 2 / scale + (RENDER_GAP_PX + 0.5) / scale;
          const prev = pos.get(prevId), cur = pos.get(curId);
          if (cur[cross] < prev[cross] + need) {
            pos.set(curId, { ...cur, [cross]: prev[cross] + need });
            moved = true;
          }
        }
        const after = row.map(id => pos.get(id)[cross]);
        const shift = mid - (after[0] + after[after.length - 1]) / 2;
        if (Math.abs(shift) > 1e-6) {
          for (const id of row) {
            const p = pos.get(id);
            pos.set(id, { ...p, [cross]: p[cross] + shift });
          }
        }
      }
    }
    if (!moved) break;
  }
  return pos;
}

/** Push same-rank blocks apart when recentring leaves them closer than one slot. */
export function separateHierarchyRanks(pos, levels, keys, o = {}, gapN = 80, nodes = []) {
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const cross = vertical ? 'x' : 'y';
  const axis = vertical ? 'y' : 'x';
  const byId = new Map((nodes || []).map(n => [n.id, n]));
  const half = id => {
    const n = byId.get(id);
    if (!n) return gapN / 2;
    const box = nodeBlockBox({ ...n, x: 0, y: 0, name: n.label || n.name || n.id, fontSize: 13 });
    return (vertical ? box.w : box.h) / 2;
  };
  for (const k of keys) {
    const ids = [...(levels.get(k) || [])].filter(id => pos.get(id));
    // A wrapped rank occupies more than one row. Separate blocks on the same row only.
    const rows = new Map();
    for (const id of ids) {
      const key = pos.get(id)[axis].toFixed(3);
      if (!rows.has(key)) rows.set(key, []);
      rows.get(key).push(id);
    }
    for (const row of rows.values()) {
      row.sort((a, b) => pos.get(a)[cross] - pos.get(b)[cross] || (a < b ? -1 : 1));
      for (let i = 1; i < row.length; i++) {
        const prevId = row[i - 1], curId = row[i];
        const prev = pos.get(prevId), cur = pos.get(curId);
        const pad = 16;
        const need = byId.size ? Math.max(gapN * 0.45, half(prevId) + half(curId) + pad) : gapN;
        if (cur[cross] < prev[cross] + need) pos.set(curId, { ...cur, [cross]: prev[cross] + need });
      }
    }
  }
  return pos;
}

/** Keep each primary parent centred over its children after a row wrap. */
export function recenterHierarchyParents(pos, primary, o = {}, levels = null, rootsOnly = false) {
  const kids = new Map();
  for (const [child, parent] of primary) {
    if (!kids.has(parent)) kids.set(parent, []);
    kids.get(parent).push(child);
  }
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const cross = vertical ? 'x' : 'y';
  const depth = id => { let d = 0, cur = id; while (primary.has(cur) && d < 64) { cur = primary.get(cur); d++; } return d; };
  const rankOf = new Map();
  if (levels) for (const [k, ids] of levels) for (const id of ids) rankOf.set(id, ids);
  const parents = [...kids.keys()].filter(id => !rootsOnly || !primary.has(id)).sort((a, b) => depth(b) - depth(a));
  for (const id of parents) {
    const p = pos.get(id); if (!p) continue;
    const xs = kids.get(id).map(c => pos.get(c)?.[cross]).filter(Number.isFinite);
    if (!xs.length) continue;
    const target = xs.reduce((s, x) => s + x, 0) / xs.length;
    const rank = rankOf.get(id) || [];
    const clash = rank.some(other => other !== id && Math.abs((pos.get(other)?.[cross] ?? Infinity) - target) < 1);
    if (clash) continue;
    pos.set(id, { ...p, [cross]: target });
  }
  return pos;
}

/** Target level-span / cross-span so a hierarchy drawing fills a typical Explore canvas. */
export const HIERARCHY_CANVAS_ASPECT = 0.80;

/**
 * Stretch a hierarchy drawing along the level axis when it sits in a thin band.
 * Cross-axis order is unchanged, so parents stay over their children and connectors stay tidy.
 */
export function spreadHierarchyLevels(pos, nodes, o = {}, targetAspect = HIERARCHY_CANVAS_ASPECT) {
  if (!pos || nodes.length < 2) return pos;
  const levelAxis = o.orientation === 'left' || o.orientation === 'right' ? 'x' : 'y';
  const crossAxis = levelAxis === 'y' ? 'x' : 'y';
  let l0 = Infinity, l1 = -Infinity, c0 = Infinity, c1 = -Infinity;
  for (const n of nodes) {
    const p = pos.get(n.id); if (!p) continue;
    l0 = Math.min(l0, p[levelAxis]); l1 = Math.max(l1, p[levelAxis]);
    c0 = Math.min(c0, p[crossAxis]); c1 = Math.max(c1, p[crossAxis]);
  }
  const levelSpan = l1 - l0, crossSpan = c1 - c0;
  if (!(levelSpan > 0) || !(crossSpan > 0)) return pos;
  const want = Math.max(levelSpan, crossSpan * targetAspect);
  if (want <= levelSpan * 1.02) return pos;
  const k = want / levelSpan, mid = (l0 + l1) / 2;
  for (const n of nodes) {
    const p = pos.get(n.id); if (!p) continue;
    pos.set(n.id, { ...p, [levelAxis]: mid + (p[levelAxis] - mid) * k });
  }
  return pos;
}

/** Height / width of a drawing. Hierarchy uses this to prove the thin band is gone. */
export function layoutAspect(pos, ids) {
  const box = bbox(pos, ids);
  const w = box.x1 - box.x0, h = box.y1 - box.y0;
  return { w, h, aspect: w > 0 ? h / w : 0, diag: box.diag };
}

/** Split a crowded hierarchy rank onto extra bands so rectangular blocks do not cover each other. */
export function wrapCrowdedHierarchyLevels(pos, levels, keys, o = {}, gapL = 80, maxPerRow = 12, evenRows = true) {
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const dir = o.orientation === 'up' || o.orientation === 'right' ? 1 : -1;
  for (const k of keys) {
    const arr = [...(levels.get(k) || [])].sort((a, b) => {
      const pa = pos.get(a), pb = pos.get(b);
      if (!pa || !pb) return 0;
      return vertical ? pa.x - pb.x : pa.y - pb.y;
    });
    if (arr.length <= maxPerRow) continue;
    if (!evenRows) {
      arr.forEach((id, i) => {
        if (i % 2 === 0) return;
        const p = pos.get(id); if (!p) return;
        if (vertical) pos.set(id, { ...p, y: p.y + dir * gapL * 0.42 });
        else pos.set(id, { ...p, x: p.x + dir * gapL * 0.42 });
      });
      continue;
    }
    const rows = Math.ceil(arr.length / maxPerRow);
    const per = Math.ceil(arr.length / rows);
    const axis = vertical ? 'y' : 'x';
    const cross = vertical ? 'x' : 'y';
    const all = arr.map(id => pos.get(id)?.[cross]).filter(Number.isFinite);
    const lo = Math.min(...all), hi = Math.max(...all);
    for (let r = 0; r < rows; r++) {
      const slice = arr.slice(r * per, (r + 1) * per);
      if (!slice.length) continue;
      slice.forEach((id, i) => {
        const p = pos.get(id); if (!p) return;
        const even = slice.length === 1 ? (lo + hi) / 2 : lo + (hi - lo) * (i / (slice.length - 1));
        pos.set(id, { ...p, [cross]: even, [axis]: p[axis] + dir * r * gapL * 0.62 });
      });
    }
  }
  return pos;
}

/**
 * After a force pass, open gaps between blocks and snap nearly aligned neighbours
 * onto a shared row or column so orthogonal connectors can run straight.
 * Incremental placement skips this so existing nodes stay put.
 */
export function spaceAndAlignForce(pos, nodes, links, o = {}, pinned = new Set()) {
  ({ nodes, links } = canonicalGraphOrder(nodes, links));
  if (!pos || nodes.length < 2) return pos;
  if (nodes.length > 400) return pos;
  const ids = nodes.map(n => n.id);
  const minDist = Math.max(14, unit(o) * 0.35);
  separateNodes(pos, ids, minDist, pinned);
  const { adj } = adjacency(nodes, links);
  for (let iter = 0; iter < 2; iter++) {
    const next = new Map();
    for (const id of ids) {
      const p = pos.get(id); if (!p) continue;
      if (pinned.has(id)) { next.set(id, { ...p }); continue; }
      let x = p.x, y = p.y, nx = 1, ny = 1;
      for (const v of adj.get(id) || []) {
        const q = pos.get(v); if (!q) continue;
        const dx = Math.abs(q.x - p.x), dy = Math.abs(q.y - p.y);
        if (dx <= dy * 0.38) { x += q.x; nx++; }
        else if (dy <= dx * 0.38) { y += q.y; ny++; }
      }
      next.set(id, { x: x / nx, y: y / ny });
    }
    for (const id of ids) if (!pinned.has(id) && next.has(id)) pos.set(id, next.get(id));
    separateNodes(pos, ids, minDist, pinned);
  }
  // Small drawings then settle onto relationship rows. The force pass still chooses
  // the left-to-right order, so the same seed keeps the same drawing.
  if (!pinned.size) arrangeForceRows(pos, nodes, links, o);
  return pos;
}

/**
 * Place a small force drawing onto relationship rows: roots above, children below,
 * siblings in one even row. Force x only decides order inside a row.
 */
export function arrangeForceRows(pos, nodes, links, o = {}) {
  if (!pos || nodes.length < 3 || nodes.length > 80) return pos;
  const { level } = hierarchy(nodes, links, layoutOptions({ kind: 'hierarchy', orientation: 'down' }), new Set(), new Map());
  const rows = new Map();
  for (const n of nodes) {
    const lv = level.get(n.id) ?? 0;
    if (!rows.has(lv)) rows.set(lv, []);
    rows.get(lv).push(n.id);
  }
  const keys = [...rows.keys()].sort((a, b) => a - b);
  const gapX = unit(o) * 5.4, gapY = unit(o) * 4.2, maxPerRow = 10;
  let rowIndex = 0;
  const placedRows = [];
  for (const k of keys) {
    const ids = rows.get(k).sort((a, b) => (pos.get(a)?.x ?? 0) - (pos.get(b)?.x ?? 0) || (a < b ? -1 : 1));
    for (let i = 0; i < ids.length; i += maxPerRow) {
      placedRows.push(ids.slice(i, i + maxPerRow));
      rowIndex++;
    }
  }
  const width = Math.max(...placedRows.map(r => r.length), 1);
  const full = Math.max(width - 1, 1) * gapX;
  placedRows.forEach((ids, r) => {
    ids.forEach((id, i) => {
      const x = ids.length === 1 ? 0 : -full / 2 + full * (i / (ids.length - 1));
      pos.set(id, { x, y: -r * gapY });
    });
  });
  reorderRowsByBarycenter(pos, links, { orientation: 'down' });
  // Categories and warehouses are both leaves. Sharing one row makes their connectors cross.
  if (!(typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong')) {
    splitMixedForceRows(pos, nodes, links, gapY);
    reorderRowsByBarycenter(pos, links, { orientation: 'down' });
  }
  return pos;
}

/** Give every row the same even slots across the drawing width. */
export function evenSpaceAllRows(pos, o = {}) {
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const cross = vertical ? 'x' : 'y';
  const axis = vertical ? 'y' : 'x';
  let lo = Infinity, hi = -Infinity;
  for (const p of pos.values()) { lo = Math.min(lo, p[cross]); hi = Math.max(hi, p[cross]); }
  if (!(hi > lo)) return pos;
  const rows = new Map();
  for (const [id, p] of pos) {
    const key = p[axis].toFixed(3);
    if (!rows.has(key)) rows.set(key, []);
    rows.get(key).push(id);
  }
  for (const ids of rows.values()) {
    if (ids.length < 2) continue;
    ids.sort((a, b) => pos.get(a)[cross] - pos.get(b)[cross] || (a < b ? -1 : 1));
    ids.forEach((id, i) => pos.set(id, { ...pos.get(id), [cross]: lo + (hi - lo) * (i / (ids.length - 1)) }));
  }
  return pos;
}

/** Move a mixed leaf row apart by type so category and warehouse routes use separate bands. */
export function splitMixedForceRows(pos, nodes, links, gapY = 80) {
  const byId = new Map(nodes.map(n => [n.id, n]));
  const rows = new Map();
  for (const n of nodes) {
    const p = pos.get(n.id); if (!p) continue;
    const key = p.y.toFixed(3);
    if (!rows.has(key)) rows.set(key, []);
    rows.get(key).push(n.id);
  }
  const parents = new Set(links.map(l => l.source));
  for (const ids of rows.values()) {
    if (ids.some(id => parents.has(id))) continue;
    const types = [...new Set(ids.map(id => String(byId.get(id)?.type || '')))];
    if (types.length < 2) continue;
    const base = pos.get(ids[0]).y;
    types.sort().forEach((type, gi) => {
      const row = ids.filter(id => String(byId.get(id)?.type || '') === type).sort((a, b) => pos.get(a).x - pos.get(b).x);
      const xs = row.map(id => pos.get(id).x).sort((a, b) => a - b);
      row.forEach((id, i) => pos.set(id, { x: xs[i], y: base - gi * gapY * 0.62 }));
    });
  }
  return pos;
}

/** Reorder nodes inside each row so neighbours sit closer and connectors cross less. */
export function reorderRowsByBarycenter(pos, links, o = {}) {
  if (!pos?.size || o.wrong || (typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong')) return pos;
  const vertical = o.orientation !== 'left' && o.orientation !== 'right';
  const cross = vertical ? 'x' : 'y';
  const axis = vertical ? 'y' : 'x';
  const adj = new Map();
  for (const id of pos.keys()) adj.set(id, []);
  for (const l of links) {
    if (!pos.has(l.source) || !pos.has(l.target) || l.source === l.target) continue;
    adj.get(l.source).push(l.target);
    adj.get(l.target).push(l.source);
  }
  for (let pass = 0; pass < 4; pass++) {
    const rows = new Map();
    for (const [id, p] of pos) {
      const key = p[axis].toFixed(3);
      if (!rows.has(key)) rows.set(key, []);
      rows.get(key).push(id);
    }
    const keys = [...rows.keys()].sort((a, b) => Number(a) - Number(b));
    if (pass % 2) keys.reverse();
    for (const key of keys) {
      const ids = rows.get(key);
      if (ids.length < 2) continue;
      const slots = ids.map(id => pos.get(id)[cross]).sort((a, b) => a - b);
      const scored = ids.map(id => {
        const nb = (adj.get(id) || []).filter(v => Math.abs(pos.get(v)[axis] - pos.get(id)[axis]) > 1);
        const score = nb.length ? nb.reduce((s, v) => s + pos.get(v)[cross], 0) / nb.length : pos.get(id)[cross];
        return [id, score];
      }).sort((a, b) => a[1] - b[1] || (a[0] < b[0] ? -1 : 1));
      scored.forEach(([id], i) => pos.set(id, { ...pos.get(id), [cross]: slots[i] }));
    }
  }
  return pos;
}

/** Count force edges whose ends share a row or a column after alignment. */
export function countAlignedForceEdges(pos, links, eps = 1.5) {
  let aligned = 0, total = 0;
  for (const l of links) {
    const a = pos.get(l.source), b = pos.get(l.target);
    if (!a || !b || l.source === l.target) continue;
    total++;
    if (Math.abs(a.x - b.x) <= eps || Math.abs(a.y - b.y) <= eps) aligned++;
  }
  return { aligned, total, fraction: total ? aligned / total : 1 };
}

function hierarchyAxis(o) { return o.orientation === 'left' || o.orientation === 'right' ? 'y' : 'x'; }

function maxAxisSpan(pos, links, axis) {
  let m = 0;
  for (const l of links) { const a = pos.get(l.source), b = pos.get(l.target); if (a && b) m = Math.max(m, Math.abs(a[axis] - b[axis])); }
  return m;
}

/** Median neighbour sweeps + same-level separation. Runs only when a connector already spans several slots. */
export function refineHierarchy(pos, nodes, links, level, o, gapN) {
  const axis = hierarchyAxis(o);
  if (maxAxisSpan(pos, links, axis) <= gapN * 3.2) return pos;
  const { adj } = adjacency(nodes, links);
  const byLevel = new Map();
  for (const n of nodes) { const l = level.get(n.id); if (!byLevel.has(l)) byLevel.set(l, []); byLevel.get(l).push(n.id); }
  for (let iter = 0; iter < 12; iter++) {
    const next = new Map();
    for (const n of nodes) {
      const p = pos.get(n.id);
      const nb = [...(adj.get(n.id) || [])].map(id => pos.get(id)?.[axis]).filter(Number.isFinite).sort((a, b) => a - b);
      next.set(n.id, nb.length ? p[axis] * 0.3 + nb[nb.length >> 1] * 0.7 : p[axis]);
    }
    for (const ids of byLevel.values()) {
      ids.sort((a, b) => next.get(a) - next.get(b) || (a < b ? -1 : 1));
      for (let i = 1; i < ids.length; i++) {
        const prev = next.get(ids[i - 1]), cur = next.get(ids[i]);
        if (cur < prev + gapN) next.set(ids[i], prev + gapN);
      }
    }
    for (const n of nodes) { const p = pos.get(n.id); pos.set(n.id, { ...p, [axis]: next.get(n.id) }); }
  }
  let lo = Infinity, hi = -Infinity;
  for (const n of nodes) { const v = pos.get(n.id)[axis]; lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const mid = (lo + hi) / 2;
  for (const n of nodes) { const p = pos.get(n.id); pos.set(n.id, { ...p, [axis]: p[axis] - mid }); }
  return pos;
}

/** Push overlapping nodes apart without changing the drawing's overall scale. Pinned nodes stay put. */
export function separateNodes(pos, ids, minDist, pinned = new Set()) {
  if (!(minDist > 0) || ids.length < 2) return pos;
  const cell = minDist, key = (x, y) => `${Math.floor(x / cell)},${Math.floor(y / cell)}`;
  for (let iter = 0; iter < 8; iter++) {
    const hash = new Map();
    for (const id of ids) { const p = pos.get(id); if (!p) continue; const k = key(p.x, p.y); let b = hash.get(k); if (!b) hash.set(k, b = []); b.push(id); }
    let moved = 0;
    for (const id of ids) {
      if (pinned.has(id)) continue;
      const p = pos.get(id); if (!p) continue;
      const cx = Math.floor(p.x / cell), cy = Math.floor(p.y / cell);
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
        const bucket = hash.get(`${cx + i},${cy + j}`); if (!bucket) continue;
        for (const other of bucket) {
          if (other <= id) continue;
          const q = pos.get(other); if (!q) continue;
          let dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
          if (d >= minDist) continue;
          if (d < 1e-6) { dx = 1e-3; dy = 0; d = 1e-3; }
          const push = (minDist - d) / 2, ux = dx / d, uy = dy / d;
          if (!pinned.has(id)) { p.x += ux * push; p.y += uy * push; }
          if (!pinned.has(other)) { q.x -= ux * push; q.y -= uy * push; }
          moved++;
        }
      }
    }
    if (!moved) break;
  }
  return pos;
}

/** Layout quality used by the readability tests: short edges, few crossings, finite positions. */
export function layoutQuality(pos, nodes, links) {
  const ids = nodes.map(n => n.id).filter(id => pos.has(id));
  const box = bbox(pos, ids);
  const lens = [];
  for (const l of links) { const a = pos.get(l.source), b = pos.get(l.target); if (a && b && l.source !== l.target) lens.push(Math.hypot(a.x - b.x, a.y - b.y)); }
  lens.sort((a, b) => a - b);
  const mean = lens.length ? lens.reduce((s, x) => s + x, 0) / lens.length : 0;
  const segs = links.map(l => { const a = pos.get(l.source), b = pos.get(l.target); return a && b && l.source !== l.target ? { s: l.source, t: l.target, x1: a.x, y1: a.y, x2: b.x, y2: b.y } : null; }).filter(Boolean);
  const orient = (ax, ay, bx, by, cx, cy) => Math.sign((bx - ax) * (cy - ay) - (by - ay) * (cx - ax));
  let crossings = 0;
  for (let i = 0; i < segs.length; i++) for (let j = i + 1; j < segs.length; j++) {
    const p = segs[i], q = segs[j];
    if (p.s === q.s || p.s === q.t || p.t === q.s || p.t === q.t) continue;
    const o1 = orient(p.x1, p.y1, p.x2, p.y2, q.x1, q.y1), o2 = orient(p.x1, p.y1, p.x2, p.y2, q.x2, q.y2);
    const o3 = orient(q.x1, q.y1, q.x2, q.y2, p.x1, p.y1), o4 = orient(q.x1, q.y1, q.x2, q.y2, p.x2, p.y2);
    if (o1 !== o2 && o3 !== o4) crossings++;
  }
  let overlaps = 0, minNN = Infinity;
  for (let i = 0; i < ids.length; i++) {
    const a = pos.get(ids[i]);
    for (let j = i + 1; j < ids.length; j++) {
      const b = pos.get(ids[j]), d = Math.hypot(a.x - b.x, a.y - b.y);
      minNN = Math.min(minNN, d);
      if (d < 1e-3) overlaps++;
    }
  }
  return { diag: box.diag, meanLen: mean, maxLen: lens.at(-1) || 0, meanOverDiag: box.diag ? mean / box.diag : 0, maxOverDiag: box.diag ? (lens.at(-1) || 0) / box.diag : 0, crossings, overlaps, minNN: minNN === Infinity ? 0 : minNN, n: ids.length, e: lens.length };
}

/** Edge endpoints on the node rims so a connector meets the node instead of stopping at the centre. */
export function edgeAttachPoints(a, b, ra = 0, rb = 0) {
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
  return { x1: a.x + (dx / d) * ra, y1: a.y + (dy / d) * ra, x2: b.x - (dx / d) * rb, y2: b.y - (dy / d) * rb };
}

function radial(nodes, links, o) {
  const byId = new Map(nodes.map(n => [n.id, n])), { adj } = adjacency(nodes, links), u = unit(o), pos = new Map();
  const comps = components(nodes, adj); let offsetX = 0;
  for (const comp of comps) {
    const inComp = new Set(comp);
    let roots = (o.roots || []).filter(id => inComp.has(id));
    if (!roots.length) roots = [comp.reduce((a, b) => (adj.get(a).size >= adj.get(b).size ? a : b))];
    const lvl = new Map(roots.map(r => [r, 0])), parent = new Map(), q = [...roots];
    while (q.length) { const x = q.shift(); for (const y of sortIds([...adj.get(x)], o, byId)) if (!lvl.has(y)) { lvl.set(y, lvl.get(x) + 1); parent.set(y, x); q.push(y); } }
    const rings = new Map(); for (const id of comp) { const l = lvl.get(id) ?? 0; if (!rings.has(l)) rings.set(l, []); rings.get(l).push(id); }
    const ang = new Map(), R = u * 3;
    const maxL = Math.max(...rings.keys());
    for (const l of [...rings.keys()].sort((a, b) => a - b)) {
      let ids = rings.get(l);
      if (l > 0) ids = ids.sort((a, b) => (ang.get(parent.get(a)) ?? 0) - (ang.get(parent.get(b)) ?? 0));
      ids.forEach((id, i) => {
        const a = l === 0 ? (ids.length === 1 ? 0 : (2 * Math.PI * i) / ids.length) : (2 * Math.PI * i) / ids.length;
        ang.set(id, a);
        const rr = l === 0 && ids.length === 1 ? 0 : (l + (l === 0 ? 0.5 : 0)) * R;
        pos.set(id, { x: offsetX + Math.cos(a) * rr, y: Math.sin(a) * rr });
      });
    }
    offsetX += (maxL + 1) * R * 2 + u * 4;
  }
  return pos;
}

function symmetric(nodes, links, o) {
  const pos = new Map();
  const byType = new Map();
  for (const node of nodes) {
    const type = node.type || '';
    if (!byType.has(type)) byType.set(type, []);
    byType.get(type).push(node.id);
  }
  const rank = { Customer: 0, Order: 1, Product: 2, Category: 3, Warehouse: 4 };
  const types = [...byType.keys()].sort((a, b) => (rank[a] ?? 9) - (rank[b] ?? 9) || a.localeCompare(b));
  const gapX = 220, gapY = 170, perRow = 8;
  const place = orderFor => {
    let row = 0;
    for (const type of types) {
      const ids = orderFor(type);
      for (let start = 0; start < ids.length; start += perRow) {
        const slice = ids.slice(start, start + perRow);
        const y = -row * gapY;
        slice.forEach((id, i) => {
          const offset = i - (slice.length - 1) / 2;
          pos.set(id, { x: offset * gapX, y });
        });
        row++;
      }
    }
  };
  place(type => byType.get(type).slice().sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)));
  if (o.wrong || (typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong')) return pos;
  const adj = new Map(nodes.map(n => [n.id, []]));
  for (const link of links) {
    if (!adj.has(link.source) || !adj.has(link.target) || link.source === link.target) continue;
    adj.get(link.source).push(link.target);
    adj.get(link.target).push(link.source);
  }
  for (let pass = 0; pass < 6; pass++) {
    place(type => byType.get(type).slice().sort((a, b) => {
      const score = id => {
        const nb = (adj.get(id) || []).filter(v => pos.has(v));
        return nb.length ? nb.reduce((sum, v) => sum + pos.get(v).x, 0) / nb.length : pos.get(id).x;
      };
      return score(a) - score(b) || (a < b ? -1 : 1);
    }));
    reorderRowsByBarycenter(pos, links, { orientation: 'down' });
  }
  const byId = new Map(nodes.map(n => [n.id, n]));
  const crossingsOf = () => {
    const blocks = nodes.map(n => {
      const p = pos.get(n.id);
      return { id: n.id, x: p.x, y: p.y, block: nodeBlockBox({ ...n, x: p.x, y: p.y, name: n.label, fontSize: 13 }) };
    });
    const blockById = new Map(blocks.map(b => [b.id, b]));
    return countDrawnCrossings(links.filter(link => blockById.has(link.source) && blockById.has(link.target)).map((link, i) => {
      const a = blockById.get(link.source), b = blockById.get(link.target);
      return { id: 'e' + i, source: link.source, target: link.target, points: routeEdge(a, b, { routing: 'orthogonal', layoutKind: 'symmetric', orientation: 'down', sourceBox: a.block, targetBox: b.block, obstacles: blocks.map(n => n.block), sourceId: link.source, targetId: link.target }) };
    })).crossings;
  };
  const customerOf = id => (adj.get(id) || []).find(v => byId.get(v)?.type === 'Customer' && pos.has(v));
  const orders = nodes.filter(n => n.type === 'Order').map(n => n.id);
  if (orders.length) {
    orders.sort((a, b) => {
      const ca = customerOf(a), cb = customerOf(b);
      const xa = ca ? pos.get(ca).x : pos.get(a).x, xb = cb ? pos.get(cb).x : pos.get(b).x;
      return xa - xb || (a < b ? -1 : 1);
    });
    const orderY = [...new Set(orders.map(id => pos.get(id).y))].sort((a, b) => b - a);
    const sizes = orderY.map(y => orders.filter(id => pos.get(id).y === y).length);
    let cursor = 0;
    orderY.forEach((y, rowIndex) => {
      const slice = orders.slice(cursor, cursor + sizes[rowIndex]);
      slice.forEach((id, i) => pos.set(id, { x: (i - (slice.length - 1) / 2) * 220, y }));
      cursor += sizes[rowIndex];
    });
    reorderRowsByBarycenter(pos, links, { orientation: 'down' });
  }
  const permute = ids => {
    if (ids.length <= 1) return [ids];
    const out = [];
    for (let i = 0; i < ids.length; i++) for (const rest of permute(ids.slice(0, i).concat(ids.slice(i + 1)))) out.push([ids[i], ...rest]);
    return out;
  };
  const snapshot = () => new Map([...pos].map(([id, p]) => [id, { ...p }]));
  const restore = saved => { for (const [id, p] of saved) pos.set(id, { ...p }); };
  const regroupOrders = () => {
    if (!orders.length) return;
    const ranked = orders.slice().sort((a, b) => {
      const ca = customerOf(a), cb = customerOf(b);
      const xa = ca ? pos.get(ca).x : pos.get(a).x, xb = cb ? pos.get(cb).x : pos.get(b).x;
      return xa - xb || (a < b ? -1 : 1);
    });
    const orderY = [...new Set(ranked.map(id => pos.get(id).y))].sort((a, b) => b - a);
    const sizes = orderY.map(y => ranked.filter(id => pos.get(id).y === y).length);
    let cursor = 0;
    orderY.forEach((y, rowIndex) => {
      const slice = ranked.slice(cursor, cursor + sizes[rowIndex]);
      slice.forEach((id, i) => pos.set(id, { x: (i - (slice.length - 1) / 2) * 220, y }));
      cursor += sizes[rowIndex];
    });
    reorderRowsByBarycenter(pos, links, { orientation: 'down' });
  };
  const rowsNow = () => {
    const rows = new Map();
    for (const [id, p] of pos) {
      if (!rows.has(p.y)) rows.set(p.y, []);
      rows.get(p.y).push(id);
    }
    return [...rows.values()];
  };
  for (const ids of rowsNow()) {
    if (ids.length < 2 || ids.length > 6) continue;
    const customerRow = ids.every(id => byId.get(id)?.type === 'Customer');
    const slots = ids.map(id => pos.get(id).x).sort((a, b) => a - b);
    let best = crossingsOf(), bestPos = snapshot();
    for (const order of permute(ids)) {
      order.forEach((id, i) => pos.set(id, { ...pos.get(id), x: slots[i] }));
      if (customerRow) regroupOrders();
      const next = crossingsOf();
      if (next < best) { best = next; bestPos = snapshot(); }
    }
    restore(bestPos);
  }
  return pos;
}

function circular(nodes, links, o) {
  const byId = new Map(nodes.map(n => [n.id, n])), u = unit(o), pos = new Map();
  const { adj } = adjacency(nodes, links);
  const groups = o.pack === 'keep' || o.perComponent === false ? [nodes.map(n => n.id)] : components(nodes, adj);
  let offsetX = 0;
  for (const g of groups) {
    // Nodes that share the same neighbours sit together, so the circle shows clusters.
    const ids = [...g].sort((a, b) => {
      const sa = [...(adj.get(a) || [])].sort().join('\u0001');
      const sb = [...(adj.get(b) || [])].sort().join('\u0001');
      if (sa !== sb) return sa < sb ? -1 : 1;
      const ta = String(byId.get(a)?.type || ''), tb = String(byId.get(b)?.type || '');
      if (ta !== tb) return ta < tb ? -1 : 1;
      return a < b ? -1 : a > b ? 1 : 0;
    });
    const R = Math.max(u, (ids.length * u * 1.2) / (2 * Math.PI));
    const place = ordered => {
      ordered.forEach((id, i) => { const a = (2 * Math.PI * i) / ordered.length; pos.set(id, { x: offsetX + R + Math.cos(a) * R, y: Math.sin(a) * R }); });
    };
    place(ids);
    if (!o.wrong && !(typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong') && ids.length <= 80) {
      const clusters = [];
      for (const id of ids) {
        const key = [...(adj.get(id) || [])].sort().join('\u0001');
        const last = clusters[clusters.length - 1];
        if (last && last.key === key) last.ids.push(id);
        else clusters.push({ key, ids: [id] });
      }
      const crossingsOf = () => countDrawnCrossings(links.filter(link => pos.has(link.source) && pos.has(link.target)).map((link, i) => ({
        id: 'e' + i, source: link.source, target: link.target,
        points: routeEdge(pos.get(link.source), pos.get(link.target), { routing: 'auto', layoutKind: 'circular', sourceRadius: 8, targetRadius: 8, center: { x: offsetX + R, y: 0 } }),
      }))).crossings;
      for (let pass = 0; pass < 3; pass++) {
        for (let i = 0; i < clusters.length; i++) {
          const item = clusters[i];
          const rest = clusters.filter((_, j) => j !== i);
          let best = crossingsOf(), bestAt = i;
          for (let at = 0; at <= rest.length; at++) {
            const trial = rest.slice(0, at).concat([item], rest.slice(at));
            place(trial.flatMap(cluster => cluster.ids));
            const next = crossingsOf();
            if (next < best) { best = next; bestAt = at; }
          }
          clusters.splice(i, 1);
          clusters.splice(bestAt, 0, item);
          place(clusters.flatMap(cluster => cluster.ids));
        }
      }
    }
    offsetX += 2 * R + u * 3;
  }
  return pos;
}

function grid(nodes, o) {
  const byId = new Map(nodes.map(n => [n.id, n])), u = unit(o) * 1.5, ids = sortIds(nodes.map(n => n.id), o, byId), cols = Math.max(1, Math.ceil(Math.sqrt(ids.length))), pos = new Map();
  ids.forEach((id, i) => pos.set(id, { x: (i % cols) * u, y: -Math.floor(i / cols) * u }));
  return pos;
}

function structural(nodes, links, o) {
  // nodes with the same neighbour set share a cluster; clusters are placed by a force pass on the quotient graph
  const { adj } = adjacency(nodes, links), u = unit(o), sig = new Map();
  for (const n of nodes) { const s = [...adj.get(n.id)].sort().join('\u0001'); if (!sig.has(s)) sig.set(s, []); sig.get(s).push(n.id); }
  const clusters = [...sig.values()], of = new Map(); clusters.forEach((c, i) => c.forEach(id => of.set(id, i)));
  const qNodes = clusters.map((c, i) => ({ id: 'c' + i })), qLinks = [];
  const seen = new Set(); for (const l of links) { const a = of.get(l.source), b = of.get(l.target); if (a == null || b == null || a === b) continue; const k = a < b ? `${a}-${b}` : `${b}-${a}`; if (!seen.has(k)) { seen.add(k); qLinks.push({ source: 'c' + a, target: 'c' + b }); } }
  let centers; for (const s of forceSteps(qNodes, qLinks, { ...o, incremental: false, spacing: o.spacing - 2 }, null, new Set(), new Set())) centers = s.positions;
  const pos = new Map();
  clusters.forEach((c, i) => { const ctr = centers.get('c' + i), R = c.length > 1 ? (u * 0.6 * c.length) / (2 * Math.PI) + u * 0.3 : 0; c.forEach((id, j) => { const a = (2 * Math.PI * j) / c.length; pos.set(id, { x: ctr.x * 1.5 + Math.cos(a) * R, y: ctr.y * 1.5 + Math.sin(a) * R }); }); });
  return pos;
}

/**
 * Compute a layout synchronously.
 * input: { nodes:[{id,type?,properties?}], links:[{source,target}], options, prev?: Map|object id->{x,y}, pinned?: Iterable<id>, newIds?: Iterable<id> }
 * returns Map id -> {x,y}. Pinned nodes always keep their previous coordinates (§9.4).
 */
export function hierarchyLevels(nodes, links, o, pinned, prev) {
  ({ nodes, links } = canonicalGraphOrder(nodes, links));
  return hierarchy(nodes, links, layoutOptions(o), pinned || new Set(), prev || new Map());
}

export function computeLayout({ nodes, links, options, prev, pinned = [], newIds = [] }) {
  ({ nodes, links } = canonicalGraphOrder(nodes, links));
  const o = layoutOptions(options);
  const prevMap = prev instanceof Map ? prev : new Map(Object.entries(prev || {}));
  const pins = new Set(pinned), fresh = new Set(newIds);
  if (o.incremental && prevMap.size) for (const n of nodes) if (!prevMap.has(n.id)) fresh.add(n.id);
  const nestedPos = nestedLayoutIfEnabled(nodes, links, o, { prev: prevMap, collapsed: options?.collapsed || o.collapsed || [] });
  if (nestedPos) {
    for (const id of pins) { const p = prevMap.get(id); if (p && nestedPos.has(id)) nestedPos.set(id, { x: p.x, y: p.y }); }
    return nestedPos;
  }
  let pos;
  if (o.kind === 'force' || o.kind === 'bundle') { for (const s of forceSteps(nodes, links, o, prevMap, pins, fresh)) pos = s.positions; }
  else if (o.kind === 'hierarchy') pos = hierarchy(nodes, links, o, pins, prevMap).pos;
  else if (o.kind === 'radial') pos = radial(nodes, links, o);
  else if (o.kind === 'circular') pos = circular(nodes, links, o);
  else if (o.kind === 'grid') pos = grid(nodes, o);
  else if (o.kind === 'timeline') pos = timeline(nodes, links, o);
  else if (o.kind === 'geo') pos = geographic(nodes, links, o);
  else if (o.kind === 'community') pos = groupInABox(nodes, links, o);
  else if (o.kind === 'symmetric') pos = symmetric(nodes, links, o);
  else if (o.kind === 'hyperbolic') pos = layoutHyperbolic(nodes, links, o);
  else if (o.kind === 'embedding') {
    // Separation is applied after embedGraph so the reusable coordinates stay the raw MDS projection.
    pos = scaleEmbedding(embedGraph(nodes, links, { seed: o.seed }), 24);
    separateEmbeddingBoxes(pos, nodes, pins);
  }
  else pos = structural(nodes, links, o);
  const layoutWrong = typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong';
  if (layoutWrong) {
    const r = rng(1);
    for (const n of nodes) if (!pins.has(n.id)) pos.set(n.id, { x: (r() - 0.5) * 4000, y: (r() - 0.5) * 4000 });
  } else if ((o.kind === 'force' || o.kind === 'bundle') && pos && !(o.incremental && prevMap.size)) {
    spaceAndAlignForce(pos, nodes, links, o, pins);
  } else if ((o.kind === 'force' || o.kind === 'bundle') && pos) {
    separateNodes(pos, nodes.map(n => n.id), Math.max(2, unit(o) * 0.22), pins);
  }
  for (const id of pins) { const p = prevMap.get(id); if (p && pos.has(id)) pos.set(id, { x: p.x, y: p.y }); }
  return pos;
}

/** Movement statistic used by the stability acceptance test (§9.7). */
export function movement(before, after, ids) {
  const box = bbox(before, ids), thr = box.diag;
  const d = ids.filter(id => before.has(id) && after.has(id)).map(id => Math.hypot(after.get(id).x - before.get(id).x, after.get(id).y - before.get(id).y));
  return { diag: thr, distances: d, fractionWithin: frac => (d.length ? d.filter(x => x < frac * thr).length / d.length : 1) };
}

// ---------------------------------------------------------------- Phase 2 layouts (SPEC §24.4): timeline, geographic, group-in-a-box
// Written here from the published descriptions (no third-party code): squarified treemap (Bruls, Huizing & van Wijk 2000),
// group-in-a-box (Rodrigues et al. 2011), Web Mercator projection (EPSG:3857).

/** Time of a node for the timeline layout: n.time (ms) from the client, else a date-like property, else eventTime / updatedAt. */
export function nodeTime(n, prop) {
  const raw = n.time ?? (prop ? n.properties?.[prop] : null) ?? n.eventTime ?? n.properties?.eventTime ?? n.properties?.date ?? n.properties?.time ?? n.updatedAt;
  if (raw == null || raw === '') return null;
  if (typeof raw === 'number') return Number.isFinite(raw) ? (raw < 1e11 ? raw * 1000 : raw) : null; // seconds or ms
  const t = Date.parse(raw); return Number.isNaN(t) ? null : t;
}
/** timeline / axis: x = time (linear), one lane per type (orderBy); inside a lane, nodes that would overlap stack into rows. */
function timeline(nodes, links, o) {
  const u = unit(o), pos = new Map(), width = Math.max(20, Math.sqrt(nodes.length)) * u * 2;
  const times = new Map(); for (const n of nodes) times.set(n.id, o.wrong ? null : nodeTime(n, o.timeProperty));
  const ts = [...times.values()].filter(t => t != null); const t0 = ts.length ? Math.min(...ts) : 0, t1 = ts.length ? Math.max(...ts) : 1;
  const span = t1 - t0 || 1, X = t => ((t - t0) / span) * width;
  const laneOf = n => (o.orderBy && o.orderBy !== 'type' && o.orderBy !== 'insertion' ? String(n.properties?.[o.orderBy] ?? '') : String(n.type ?? ''));
  const lanes = new Map(); for (const n of nodes) { const k = laneOf(n); if (!lanes.has(k)) lanes.set(k, []); lanes.get(k).push(n); }
  let y = 0; const gap = u * 0.9, undated = [];
  for (const k of [...lanes.keys()].sort()) {
    const list = lanes.get(k).filter(n => times.get(n.id) != null).sort((a, b) => times.get(a.id) - times.get(b.id) || (a.id < b.id ? -1 : 1));
    if (o.wrong) list.sort((a, b) => (a.id < b.id ? -1 : 1)); // wrong: ignores the time axis (ordered by id)
    const rowEnd = []; // greedy interval packing: first row whose last x is far enough left
    list.forEach((n, i) => { const x = o.wrong ? (i / Math.max(1, list.length - 1)) * width : X(times.get(n.id)); let r = rowEnd.findIndex(e => x - e >= gap); if (r < 0) { r = rowEnd.length; rowEnd.push(-Infinity); } rowEnd[r] = x; pos.set(n.id, { x, y: -(y + r * gap) }); });
    for (const n of lanes.get(k)) if (times.get(n.id) == null) undated.push(n.id);
    y += Math.max(1, rowEnd.length) * gap + u * 2;
  }
  // nodes without a date: a column left of the axis
  undated.sort().forEach((id, i) => pos.set(id, { x: -u * 4 - Math.floor(i / 40) * gap, y: -(i % 40) * gap }));
  return pos;
}
/** Web Mercator (x, y) in [-1, 1] for lon / lat (y up). */
export function mercator(lon, lat) { const φ = Math.max(-85.0511, Math.min(85.0511, lat)) * Math.PI / 180; return { x: lon / 180, y: Math.log(Math.tan(Math.PI / 4 + φ / 2)) / Math.PI }; }
/** geographic pinning: nodes with lat / lon (n.geo = {lat, lon} or [lon, lat], or lat/lon properties) are placed by Web Mercator;
 *  others go to the mean of their placed neighbours (or a ring below the map). */
function geographic(nodes, links, o) {
  const u = unit(o), pos = new Map(), R = Math.max(30, Math.sqrt(nodes.length)) * u * 3, { adj } = adjacency(nodes, links);
  const ll = n => { const g = n.geo; if (Array.isArray(g)) return { lon: +g[0], lat: +g[1] }; if (g && Number.isFinite(+g.lat)) return { lat: +g.lat, lon: +g.lon };
    const p = n.properties || {}; const lat = +(p.lat ?? p.latitude), lon = +(p.lon ?? p.lng ?? p.longitude); return Number.isFinite(lat) && Number.isFinite(lon) ? { lat, lon } : null; };
  for (const n of nodes) { const g = ll(n); if (!g || Math.abs(g.lat) > 90 || Math.abs(g.lon) > 180) continue; const m = o.wrong ? mercator(g.lat, g.lon) : mercator(g.lon, g.lat); pos.set(n.id, { x: m.x * R, y: m.y * R }); }
  const rest = nodes.filter(n => !pos.has(n.id)).map(n => n.id);
  for (let pass = 0; pass < 3; pass++) for (const id of rest) { if (pos.has(id)) continue; let x = 0, y = 0, k = 0; for (const v of adj.get(id)) { const p = pos.get(v); if (p) { x += p.x; y += p.y; k++; } } if (k) { const a = hashUnit(id) * Math.PI * 2; pos.set(id, { x: x / k + Math.cos(a) * u, y: y / k + Math.sin(a) * u }); } }
  const left = rest.filter(id => !pos.has(id)).sort(), box = pos.size ? bbox(pos, [...pos.keys()]) : { cx: 0, cy: 0, diag: R };
  left.forEach((id, i) => pos.set(id, { x: box.cx - box.diag / 2 + (i % 50) * u, y: box.cy - box.diag / 2 - u * 3 - Math.floor(i / 50) * u }));
  return pos;
}
/** Squarified treemap: items [{key, value}] in rect {x, y, w, h} -> Map key -> rect. */
export function squarify(items, rect) {
  const out = new Map(), total = items.reduce((s, i) => s + i.value, 0) || 1;
  const scaled = items.filter(i => i.value > 0).sort((a, b) => b.value - a.value || (a.key < b.key ? -1 : 1)).map(i => ({ key: i.key, a: (i.value / total) * rect.w * rect.h }));
  let { x, y, w, h } = rect, row = [];
  const worst = (r, side) => { const s = r.reduce((t, i) => t + i.a, 0), mx = Math.max(...r.map(i => i.a)), mn = Math.min(...r.map(i => i.a)); return Math.max((side * side * mx) / (s * s), (s * s) / (side * side * mn)); };
  const layoutRow = r => { const s = r.reduce((t, i) => t + i.a, 0); if (w >= h) { const cw = s / h; let cy = y; for (const i of r) { const ch = i.a / cw; out.set(i.key, { x, y: cy, w: cw, h: ch }); cy += ch; } x += cw; w -= cw; } else { const ch = s / w; let cx = x; for (const i of r) { const cw = i.a / ch; out.set(i.key, { x: cx, y, w: cw, h: ch }); cx += cw; } y += ch; h -= ch; } };
  for (const it of scaled) { const side = Math.min(w, h); if (!row.length || worst([...row, it], side) <= worst(row, side)) row.push(it); else { layoutRow(row); row = [it]; } }
  if (row.length) layoutRow(row);
  return out;
}
/** group-in-a-box: one treemap box per group (n.group, else groupBy property, else type), area ~ group size; inside each box a
 *  seeded force layout of the group's induced subgraph scaled to fit. Links between groups are left to the renderer. */
/** Seeded Louvain communities for layouts that group by community when the caller sent no groups. */
export function louvainGroups(nodes, links, seed = 1) {
  const g = new Graph({ type: 'undirected' }); for (const n of nodes) g.addNode(n.id);
  for (const l of links) if (l.source !== l.target && g.hasNode(l.source) && g.hasNode(l.target) && !g.hasEdge(l.source, l.target)) g.addEdge(l.source, l.target);
  return g.size ? louvain(g, { rng: rng(seed) }) : Object.fromEntries(nodes.map(n => [n.id, 0]));
}
function groupInABox(nodes, links, o) {
  if (o.groupBy === 'louvain' && !nodes.some(n => n.group != null)) { const c = louvainGroups(nodes, links, o.seed); nodes = nodes.map(n => ({ ...n, group: c[n.id] })); }
  const u = unit(o), groupOf = n => (o.wrong ? 'all' : String(n.group ?? (o.groupBy ? n.properties?.[o.groupBy] : null) ?? n.type ?? '')); // wrong: ignores the groups
  const groups = new Map(); for (const n of nodes) { const g = groupOf(n); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(n); }
  const side = Math.sqrt(nodes.length) * u * 1.6 + u, rects = squarify([...groups].map(([key, ns]) => ({ key, value: ns.length })), { x: 0, y: 0, w: side * 1.4, h: side });
  const byId = new Map(nodes.map(n => [n.id, n])), pos = new Map();
  for (const [key, ns] of groups) {
    const r = rects.get(key); if (!r) continue;
    const ids = new Set(ns.map(n => n.id)), sub = links.filter(l => ids.has(l.source) && ids.has(l.target));
    let inner;
    if (ns.length === 1) inner = new Map([[ns[0].id, { x: 0, y: 0 }]]);
    else for (const s of forceSteps(ns, sub, { ...o, incremental: false, iterations: ns.length > 3000 ? 40 : ns.length > 500 ? 80 : 150 }, null, new Set(), new Set())) inner = s.positions;
    const b = bbox(inner, [...ids]); let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of inner.values()) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
    const pad = Math.min(r.w, r.h) * 0.1, k = Math.min((r.w - 2 * pad) / ((x1 - x0) || 1), (r.h - 2 * pad) / ((y1 - y0) || 1));
    const cx = r.x + r.w / 2, cy = r.y + r.h / 2;
    for (const [id, p] of inner) pos.set(id, { x: cx + (p.x - (x0 + x1) / 2) * (ns.length === 1 ? 0 : k), y: -(cy + (p.y - (y0 + y1) / 2) * (ns.length === 1 ? 0 : k)) });
    void b; void byId;
  }
  return pos;
}
/** Group-in-a-box boxes (for drawing frames): Map group -> rect, same geometry as the layout. */
export function groupBoxes(nodes, o = {}) {
  o = layoutOptions(o); const u = unit(o), groups = new Map();
  if (o.groupBy === 'louvain' && o.links && !nodes.some(n => n.group != null)) { const c = louvainGroups(nodes, o.links, o.seed); nodes = nodes.map(n => ({ ...n, group: c[n.id] })); }
  for (const n of nodes) { const g = String(n.group ?? (o.groupBy ? n.properties?.[o.groupBy] : null) ?? n.type ?? ''); groups.set(g, (groups.get(g) || 0) + 1); }
  const side = Math.sqrt(nodes.length) * u * 1.6 + u; return squarify([...groups].map(([key, value]) => ({ key, value })), { x: 0, y: 0, w: side * 1.4, h: side });
}
