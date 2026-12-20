import { nodeBlockBox } from './labels.js';

// Structural embedding for the Explore drawing and, later, the projection view.
// Each node is described by Jaccard similarity of its closed neighbourhood, then
// classical multidimensional scaling (Torgerson) projects those distances to 2D.
// Written from the published descriptions: Jaccard, "The distribution of the flora
// in the alpine zone" (1912), and Torgerson, "Multidimensional scaling: I. Theory
// and method" (1952). No third-party embedding code is copied here.

const WRONG = typeof process !== 'undefined' && process.env?.EMBEDDING_IMPL === 'wrong';

function rng(seed = 42) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function closedNeighbourhoods(nodes, links) {
  const ids = nodes.map(n => n.id).sort();
  const index = new Map(ids.map((id, i) => [id, i]));
  const sets = ids.map((_, i) => new Set([i]));
  for (const link of links) {
    const a = index.get(link.source), b = index.get(link.target);
    if (a == null || b == null || a === b) continue;
    sets[a].add(b);
    sets[b].add(a);
  }
  return { ids, sets };
}

function jaccardDistance(a, b) {
  let inter = 0;
  const [small, large] = a.size < b.size ? [a, b] : [b, a];
  for (const v of small) if (large.has(v)) inter++;
  const union = a.size + b.size - inter;
  return union ? 1 - inter / union : 0;
}

function dot(a, b) { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; }
function norm(a) { return Math.sqrt(dot(a, a)) || 1; }

function multiply(B, v) {
  const n = v.length, out = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    let s = 0;
    const row = B[i];
    for (let j = 0; j < n; j++) s += row[j] * v[j];
    out[i] = s;
  }
  return out;
}

function powerEigen(B, seedVec, iterations = 80) {
  const n = seedVec.length;
  let v = Float64Array.from(seedVec);
  let scale = norm(v);
  for (let i = 0; i < n; i++) v[i] /= scale;
  for (let step = 0; step < iterations; step++) {
    const next = multiply(B, v);
    scale = norm(next);
    for (let i = 0; i < n; i++) v[i] = next[i] / scale;
  }
  const Bv = multiply(B, v);
  return { vector: v, value: dot(v, Bv) };
}

function classicalMds(distance, seed) {
  const n = distance.length;
  if (n === 0) return [];
  if (n === 1) return [{ x: 0, y: 0 }];
  const d2 = Array.from({ length: n }, (_, i) => Float64Array.from(distance[i], d => d * d));
  const rowMean = new Float64Array(n);
  let grand = 0;
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = 0; j < n; j++) s += d2[i][j];
    rowMean[i] = s / n;
    grand += s;
  }
  grand /= n * n;
  const B = Array.from({ length: n }, (_, i) => {
    const row = new Float64Array(n);
    for (let j = 0; j < n; j++) row[j] = -0.5 * (d2[i][j] - rowMean[i] - rowMean[j] + grand);
    return row;
  });
  const rand = rng(seed);
  const seedVec = () => Float64Array.from({ length: n }, () => rand() - 0.5);
  const first = powerEigen(B, seedVec());
  const lambda1 = Math.max(0, first.value);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) B[i][j] -= lambda1 * first.vector[i] * first.vector[j];
  const second = powerEigen(B, seedVec());
  const lambda2 = Math.max(0, second.value);
  const sx = Math.sqrt(lambda1), sy = Math.sqrt(lambda2);
  const coords = [];
  for (let i = 0; i < n; i++) coords.push({ x: first.vector[i] * sx, y: second.vector[i] * sy });
  // Eigenvector signs are arbitrary. Pin them so the same seed always draws the same way.
  const pivot = coords.findIndex(p => Math.abs(p.x) > 1e-12) ;
  if (pivot >= 0 && coords[pivot].x < 0) for (const p of coords) p.x = -p.x;
  const pivotY = coords.findIndex(p => Math.abs(p.y) > 1e-12);
  if (pivotY >= 0 && coords[pivotY].y < 0) for (const p of coords) p.y = -p.y;
  return coords;
}

/**
 * Return a 2D embedding for every node.
 * Structurally similar nodes, with similar closed neighbourhoods, land near each other.
 */
export function embedGraph(nodes = [], links = [], { seed = 1234, wrong = WRONG } = {}) {
  const pos = new Map();
  if (!nodes.length) return pos;
  const { ids, sets } = closedNeighbourhoods(nodes, links);
  if (wrong) {
    ids.forEach(id => {
      let h = 2166136261;
      for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 16777619); }
      pos.set(id, { x: (h >>> 0) % 1000, y: ((h >>> 8) % 1000) });
    });
    return pos;
  }
  const n = ids.length;
  const distance = Array.from({ length: n }, () => new Float64Array(n));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const d = jaccardDistance(sets[i], sets[j]);
    distance[i][j] = d;
    distance[j][i] = d;
  }
  const coords = classicalMds(distance, seed);
  ids.forEach((id, i) => pos.set(id, coords[i]));
  return pos;
}

function blockSize(node) {
  const box = nodeBlockBox({
    x: 0, y: 0,
    label: node.label || node.id,
    name: node.label || node.id,
    type: node.type || '',
    fontSize: 13,
  }, 13);
  return { w: box.w, h: box.h };
}

/**
 * Spread embedded nodes just far enough that their label boxes no longer overlap.
 * This runs after embedGraph, so the reusable embedding coordinates stay unchanged.
 */
export function separateEmbeddingBoxes(pos, nodes, pinned = new Set()) {
  const byId = new Map(nodes.map(n => [n.id, n]));
  const size = new Map(nodes.map(n => [n.id, blockSize(n)]));
  const pad = 8;
  const order = nodes.map(n => n.id).filter(id => pos.has(id) && !pinned.has(id)).sort((a, b) => {
    const pa = pos.get(a), pb = pos.get(b);
    return pa.y - pb.y || pa.x - pb.x || a.localeCompare(b);
  });
  const placed = [];
  const hits = (box, other) => box.x < other.x + other.w + pad && box.x + box.w + pad > other.x && box.y < other.y + other.h + pad && box.y + box.h + pad > other.y;
  const boxAt = (id, p) => { const s = size.get(id); return { x: p.x - s.w / 2, y: p.y - s.h / 2, w: s.w, h: s.h }; };
  for (const id of nodes.map(n => n.id).sort()) {
    if (!pinned.has(id) || !pos.has(id)) continue;
    placed.push(boxAt(id, pos.get(id)));
  }
  for (const id of order) {
    const origin = pos.get(id);
    const target = { x: origin.x, y: origin.y };
    let chosen = target;
    if (placed.some(other => hits(boxAt(id, target), other))) {
      let found = false;
      for (let ring = 1; ring <= 80 && !found; ring++) {
        const radius = ring * 14;
        const steps = Math.max(8, ring * 6);
        for (let step = 0; step < steps; step++) {
          const angle = (2 * Math.PI * step) / steps;
          const candidate = { x: target.x + Math.cos(angle) * radius, y: target.y + Math.sin(angle) * radius };
          if (!placed.some(other => hits(boxAt(id, candidate), other))) { chosen = candidate; found = true; break; }
        }
      }
    }
    pos.set(id, chosen);
    placed.push(boxAt(id, chosen));
  }
  return pos;
}

/** Scale an embedding so nearby nodes have room for their labels. */
export function scaleEmbedding(pos, spacing = 180) {
  const ids = [...pos.keys()];
  if (ids.length < 2) return pos;
  const nearest = [];
  for (let i = 0; i < ids.length; i++) {
    const a = pos.get(ids[i]);
    let best = Infinity;
    for (let j = 0; j < ids.length; j++) {
      if (i === j) continue;
      const b = pos.get(ids[j]);
      best = Math.min(best, Math.hypot(a.x - b.x, a.y - b.y));
    }
    if (best > 1e-6) nearest.push(best);
  }
  nearest.sort((a, b) => a - b);
  // A few coincident points must not explode the scale. Use a typical neighbour gap.
  const typical = nearest.length ? nearest[Math.floor(nearest.length * 0.5)] : 0;
  let span = 0;
  for (const id of ids) { const p = pos.get(id); span = Math.max(span, Math.hypot(p.x, p.y)); }
  const factor = typical > 1e-6 ? spacing / typical : (span > 1e-9 ? spacing * Math.sqrt(ids.length) / span : 1);
  const out = new Map();
  for (const [id, p] of pos) out.set(id, { x: p.x * factor, y: p.y * factor });
  return out;
}
