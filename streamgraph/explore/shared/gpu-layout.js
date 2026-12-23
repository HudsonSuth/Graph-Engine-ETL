// GPU-side force layout experiment: the same step runs on the CPU (this file, used by tests and as
// the fallback) and on WebGPU (explore/client/webgpu/gpu-layout.js). It is opt-in and does not change
// DEFAULT_LAYOUT. Pairwise repulsion + Hooke attraction, original implementation, no vendor layout code.
// GPU_LAYOUT_IMPL=wrong swaps in gpu-layout-wrong.js.

export const GPU_LAYOUT_MAX_NODES = 4000;
export const GPU_LAYOUT_ITERS = 40;

const hashUnit = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };

/** Pack a visible subgraph into typed arrays. Hidden / missing ids are left out (access filter stays on the graph). */
export function packLayoutGraph(nodes, links, { seed = 1 } = {}) {
  const ids = nodes.map(n => (typeof n === 'string' ? n : n.id)).filter(Boolean);
  const index = new Map(ids.map((id, i) => [id, i]));
  const n = ids.length;
  const x = new Float32Array(n), y = new Float32Array(n), pinned = new Uint32Array(n);
  for (let i = 0; i < n; i++) {
    const src = typeof nodes[i] === 'object' ? nodes[i] : null;
    if (src && Number.isFinite(src.x) && Number.isFinite(src.y)) { x[i] = src.x; y[i] = src.y; }
    else { const a = hashUnit(ids[i] + ':' + seed) * Math.PI * 2, r = 40 + hashUnit(ids[i]) * 80; x[i] = Math.cos(a) * r; y[i] = Math.sin(a) * r; }
    pinned[i] = src?.pinned ? 1 : 0;
  }
  const edges = [];
  for (const l of links || []) {
    const s = index.get(l.source ?? l[0] ?? l.fromId), t = index.get(l.target ?? l[1] ?? l.toId);
    if (s === undefined || t === undefined || s === t) continue;
    edges.push(s, t);
  }
  return { ids, x, y, pinned, edges: Uint32Array.from(edges), n, e: edges.length / 2 };
}

export function layoutParams({ n, spacing = 5 } = {}) {
  const k = 18 + Math.max(0, 10 - spacing) * 2;
  return { n, k, repulsion: 1, attraction: 1, dt: 0.08, cooling: Math.max(4, k * 0.8) };
}

/** One force step. Writes into x/y in place. Pinned nodes stay put. */
export function forceStepCpu(state, params = layoutParams(state)) {
  const { x, y, pinned, edges, n } = state;
  const fx = new Float32Array(n), fy = new Float32Array(n);
  const k = params.k, rep = params.repulsion, att = params.attraction;
  for (let i = 0; i < n; i++) {
    if (pinned[i]) continue;
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      let dx = x[i] - x[j], dy = y[i] - y[j];
      let dist = Math.hypot(dx, dy); if (dist < 0.01) dist = 0.01;
      const f = rep * k * k / dist;
      fx[i] += (dx / dist) * f; fy[i] += (dy / dist) * f;
    }
  }
  for (let e = 0; e < edges.length; e += 2) {
    const a = edges[e], b = edges[e + 1];
    let dx = x[b] - x[a], dy = y[b] - y[a];
    let dist = Math.hypot(dx, dy); if (dist < 0.01) dist = 0.01;
    const f = att * dist * dist / k;
    const ux = dx / dist, uy = dy / dist;
    if (!pinned[a]) { fx[a] += ux * f; fy[a] += uy * f; }
    if (!pinned[b]) { fx[b] -= ux * f; fy[b] -= uy * f; }
  }
  const cool = params.cooling, dt = params.dt;
  for (let i = 0; i < n; i++) {
    if (pinned[i]) continue;
    let dx = fx[i], dy = fy[i];
    const len = Math.hypot(dx, dy);
    if (len > cool) { dx = dx / len * cool; dy = dy / len * cool; }
    x[i] += dx * dt; y[i] += dy * dt;
  }
  return state;
}

export function runForceCpu(state, { iterations = GPU_LAYOUT_ITERS, spacing = 5 } = {}) {
  const params = layoutParams({ n: state.n, spacing });
  for (let i = 0; i < iterations; i++) {
    params.cooling = Math.max(1.5, params.cooling * 0.96);
    forceStepCpu(state, params);
  }
  return state;
}

export function positionsFromState(state) {
  const out = new Map();
  for (let i = 0; i < state.n; i++) out.set(state.ids[i], { x: state.x[i], y: state.y[i] });
  return out;
}

export function meanEdgeLength(state) {
  if (!state.e) return 0;
  let s = 0;
  for (let e = 0; e < state.edges.length; e += 2) {
    const a = state.edges[e], b = state.edges[e + 1];
    s += Math.hypot(state.x[a] - state.x[b], state.y[a] - state.y[b]);
  }
  return s / state.e;
}

export function minNodeGap(state) {
  let m = Infinity;
  for (let i = 0; i < state.n; i++) for (let j = i + 1; j < state.n; j++) m = Math.min(m, Math.hypot(state.x[i] - state.x[j], state.y[i] - state.y[j]));
  return m === Infinity ? 0 : m;
}
