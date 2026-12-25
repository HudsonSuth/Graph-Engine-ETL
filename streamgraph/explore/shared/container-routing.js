// Container-aware orthogonal edge routing for the Explore drawing.
//
// When Nested layout is on, container boxes are already drawn around their children. An
// edge that crosses a container boundary leaves and enters through a port on the side that faces its destination,
// and the port line is aligned with the child it serves so sibling edges spread out
// instead of piling onto one point. Between ports every leg of the edge is routed on an
// orthogonal grid that goes around sibling blocks, unrelated containers and other
// children, keeping a real gap from them. Edges with no container crossing keep the
// ordinary router when that route is already clear.
//
// Written in this repo. No third-party orthogonal-routing code is copied.

import { ancestorsOf } from './container-nodes.js';
import { resolveRouting, rectPort, routeEdge } from './routing.js';

const WRONG = typeof process !== 'undefined' && process.env?.CONTAINER_ROUTING_IMPL === 'wrong';
const EPS = 1e-6;
const STUB = 9; // length of the straight segment off a block or through a container boundary
const CLEARANCE = 5; // minimum gap kept from blocks and boxes
export const PORT_GAP = 10; // minimum gap between boundary ports shared by sibling edges
export const NODE_PORT_GAP = 6; // minimum gap between attachment points on a shared node side
const TURN_COST = 28; // extra cost of a bend, so routes prefer fewer corners
const WINDOW_MARGIN = 72;
const MAX_SOLIDS = 96;
const MAX_GRID_POINTS = 90000;

const isBox = box => !!box && [box.x, box.y, box.w, box.h].every(Number.isFinite) && box.w > 0 && box.h > 0;
const boxRight = box => box.x + box.w;
const boxBottom = box => box.y + box.h;
const centerX = box => box.x + box.w / 2;
const centerY = box => box.y + box.h / 2;
const clamp = (v, lo, hi) => (hi < lo ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)));

function inflate(box, pad) {
  return { x: box.x - pad, y: box.y - pad, w: box.w + pad * 2, h: box.h + pad * 2 };
}

function sideNormal(side) {
  if (side === 'n') return { x: 0, y: -1 };
  if (side === 's') return { x: 0, y: 1 };
  if (side === 'w') return { x: -1, y: 0 };
  return { x: 1, y: 0 };
}

function insideBoxInterior(point, box) {
  return point.x > box.x + EPS && point.x < boxRight(box) - EPS && point.y > box.y + EPS && point.y < boxBottom(box) - EPS;
}

/**
 * True when an orthogonal segment passes through the inside of a box. Running along the
 * boundary or ending on it is not a crossing.
 */
export function segmentCrossesBoxInterior(p, q, box) {
  if (!p || !q || !isBox(box)) return false;
  const left = box.x, right = boxRight(box), top = box.y, bottom = boxBottom(box);
  if (Math.abs(p.y - q.y) < EPS) {
    if (!(p.y > top + EPS && p.y < bottom - EPS)) return false;
    const lo = Math.min(p.x, q.x), hi = Math.max(p.x, q.x);
    return hi > left + EPS && lo < right - EPS;
  }
  if (Math.abs(p.x - q.x) < EPS) {
    if (!(p.x > left + EPS && p.x < right - EPS)) return false;
    const lo = Math.min(p.y, q.y), hi = Math.max(p.y, q.y);
    return hi > top + EPS && lo < bottom - EPS;
  }
  return false;
}

function polylineCrossesBoxes(points, boxes) {
  for (let i = 1; i < points.length; i++) {
    for (const box of boxes) if (segmentCrossesBoxInterior(points[i - 1], points[i], box)) return true;
  }
  return false;
}

/** Box facing the target point: the same dominant-axis rule as rectPort. */
function chooseSide(box, toward) {
  const dx = toward.x - centerX(box), dy = toward.y - centerY(box);
  const vertical = Math.abs(dy) * Math.max(box.w, 1) >= Math.abs(dx) * Math.max(box.h, 1);
  if (vertical) return dy >= 0 ? 's' : 'n';
  return dx >= 0 ? 'e' : 'w';
}

/**
 * Port on a container side, aligned with the edge that uses it so one child's edge exits
 * where that child sits. Clamped away from the corners so connectors never cut a corner.
 */
function portInsets(box) {
  // Keep ports clear of the corners and of the caption strip at the top of the box.
  return { x: Math.min(14, box.w / 4), y: Math.min(24, box.h / 4) };
}

function nodePortInsets(box) {
  // Node blocks are smaller than container boxes, so keep a narrower corner margin.
  return { x: Math.min(4, box.w / 4), y: Math.min(3, box.h / 4) };
}

/** Side of a box a point sits on, or null when the point is off the outline. */
function sideOfPoint(box, point, slack = 0.5) {
  if (!isBox(box) || !point) return null;
  const inX = point.x >= box.x - slack && point.x <= boxRight(box) + slack;
  const inY = point.y >= box.y - slack && point.y <= boxBottom(box) + slack;
  if (!inX || !inY) return null;
  const sides = [
    ['n', Math.abs(point.y - box.y)],
    ['s', Math.abs(point.y - boxBottom(box))],
    ['w', Math.abs(point.x - box.x)],
    ['e', Math.abs(point.x - boxRight(box))],
  ].sort((a, b) => a[1] - b[1]);
  return sides[0][1] <= slack ? sides[0][0] : null;
}

function containerPort(box, side, align) {
  const insetX = Math.min(14, box.w / 4), insetY = Math.min(24, box.h / 4);
  if (side === 'n' || side === 's') {
    return { x: clamp(align.x, box.x + insetX, boxRight(box) - insetX), y: side === 'n' ? box.y : boxBottom(box), side };
  }
  return { x: side === 'w' ? box.x : boxRight(box), y: clamp(align.y, box.y + insetY, boxBottom(box) - insetY), side };
}

/**
 * Place n ports on one side, near the positions each edge asked for, at least `gap` apart
 * and inside [lo, hi] (corner and caption insets). PAVA on shifted coordinates gives the
 * closest ordered placement; the whole set then shifts back inside the bounds.
 */
function spreadCoordinates(desired, gap, lo, hi) {
  const n = desired.length;
  if (!n) return [];
  if (n === 1) return [clamp(desired[0], lo, hi)];
  const width = Math.max(0, hi - lo);
  let step = gap;
  if ((n - 1) * step > width) step = width / (n - 1);
  if (!(step > 0)) return desired.map(() => clamp(desired[0], lo, hi));
  const targets = desired.map((v, i) => v - i * step);
  const means = [], counts = [];
  for (let i = 0; i < n; i++) {
    let sum = targets[i], count = 1;
    while (means.length && means[means.length - 1] > sum / count) {
      const prevCount = counts.pop(), prevMean = means.pop();
      sum += prevMean * prevCount;
      count += prevCount;
    }
    means.push(sum / count);
    counts.push(count);
  }
  const pos = [];
  for (let b = 0; b < means.length; b++) for (let k = 0; k < counts[b]; k++) pos.push(means[b]);
  for (let i = 0; i < n; i++) pos[i] += i * step;
  const low = pos[0], high = pos[n - 1];
  let shift = 0;
  if (low < lo) shift = lo - low;
  else if (high > hi) shift = hi - high;
  return pos.map(v => clamp(v + shift, lo, hi));
}

/**
 * Coordinate boundary ports so sibling edges sharing a container side keep separate
 * ports. Every plan is planned on its own first; ports that land on the same side are
 * grouped here, nudged apart around the point each edge wanted, and returned as per-plan
 * override maps keyed by container id. Plans whose ports did not move get an empty map.
 */
export function assignContainerPorts(plans = [], boxes = [], gap = PORT_GAP) {
  const boxById = new Map((boxes instanceof Map ? [...boxes.values()] : boxes).filter(isBox).map(box => [box.id, box]));
  const groups = new Map();
  plans.forEach((plan, pi) => {
    if (!plan || plan.direct || !Array.isArray(plan.ports)) return;
    for (const port of plan.ports) {
      const box = boxById.get(port.id);
      if (!box || !['n', 's', 'e', 'w'].includes(port.side)) continue;
      const item = { pi, id: port.id, side: port.side, x: port.x, y: port.y };
      item.desired = port.side === 'n' || port.side === 's' ? port.x : port.y;
      if (!Number.isFinite(item.desired)) continue;
      const key = `${port.id}\u0000${port.side}`;
      if (!groups.has(key)) groups.set(key, { box, side: port.side, items: [] });
      groups.get(key).items.push(item);
    }
  });
  const overrides = plans.map(() => new Map());
  for (const group of groups.values()) {
    const { box, side, items } = group;
    if (items.length < 2) continue;
    const alongX = side === 'n' || side === 's';
    items.sort((a, b) => a.desired - b.desired || a.pi - b.pi || (alongX ? a.y - b.y : a.x - b.x));
    const inset = portInsets(box);
    const lo = alongX ? box.x + inset.x : box.y + inset.y;
    const hi = alongX ? boxRight(box) - inset.x : boxBottom(box) - inset.y;
    const positions = spreadCoordinates(items.map(item => item.desired), gap, lo, hi);
    items.forEach((item, i) => {
      const next = positions[i];
      if (Math.abs(next - item.desired) < 0.01) return;
      const override = overrides[item.pi].get(item.id) || { x: item.x, y: item.y, side };
      if (alongX) override.x = next; else override.y = next;
      overrides[item.pi].set(item.id, override);
    });
  }
  return overrides;
}

/**
 * Coordinate node-side attachment points so several links from one node, or several links
 * into one node, leave or reach the block at separate points. Overrides are keyed by edge
 * endpoint (`source` / `target`) per plan; plans whose node ports did not move get nulls.
 */
export function assignNodePorts(plans = [], requests = [], gap = NODE_PORT_GAP) {
  const groups = new Map();
  plans.forEach((plan, pi) => {
    if (!plan || !plan.nodePorts) return;
    const options = requests[pi]?.options || {};
    for (const end of ['source', 'target']) {
      const port = plan.nodePorts[end];
      const id = end === 'source' ? options.sourceId : options.targetId;
      const box = end === 'source' ? options.sourceBox : options.targetBox;
      if (id == null || !isBox(box) || !port || !['n', 's', 'e', 'w'].includes(port.side)) continue;
      const item = { pi, end, side: port.side, x: port.x, y: port.y, box };
      item.desired = port.side === 'n' || port.side === 's' ? port.x : port.y;
      if (!Number.isFinite(item.desired)) continue;
      const key = `${id}\u0000${port.side}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
  });
  const overrides = plans.map(() => ({ source: null, target: null }));
  for (const items of groups.values()) {
    if (items.length < 2) continue;
    const box = items[0].box, side = items[0].side;
    const alongX = side === 'n' || side === 's';
    items.sort((a, b) => a.desired - b.desired || a.pi - b.pi || (alongX ? a.y - b.y : a.x - b.x) || (a.end < b.end ? -1 : 1));
    const inset = nodePortInsets(box);
    const lo = alongX ? box.x + inset.x : box.y + inset.y;
    const hi = alongX ? boxRight(box) - inset.x : boxBottom(box) - inset.y;
    const positions = spreadCoordinates(items.map(item => item.desired), gap, lo, hi);
    items.forEach((item, i) => {
      const next = positions[i];
      if (Math.abs(next - item.desired) < 0.01) return;
      const port = overrides[item.pi][item.end] || { x: item.x, y: item.y, side: item.side };
      if (alongX) port.x = next; else port.y = next;
      port.side = item.side;
      overrides[item.pi][item.end] = port;
    });
  }
  return overrides;
}

function dedupe(points) {
  const out = [];
  for (const p of points) {
    const prev = out[out.length - 1];
    if (prev && Math.abs(prev.x - p.x) < 1e-6 && Math.abs(prev.y - p.y) < 1e-6) continue;
    out.push({ x: p.x, y: p.y });
  }
  return out;
}

/**
 * Drop synthetic stub points that only sit on a straight run. Container ports and path
 * ends are kept as vertices so callers can see where an edge crosses a boundary.
 */
function pruneCollinear(points, keepKeys) {
  const keyOf = p => `${p.x.toFixed(3)},${p.y.toFixed(3)}`;
  let pts = dedupe(points);
  let changed = true;
  while (changed) {
    changed = false;
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (i > 0 && i < pts.length - 1 && !keepKeys.has(keyOf(p))) {
        const a = out[out.length - 1], c = pts[i + 1];
        const straightH = a && Math.abs(a.y - p.y) < 1e-6 && Math.abs(p.y - c.y) < 1e-6;
        const straightV = a && Math.abs(a.x - p.x) < 1e-6 && Math.abs(p.x - c.x) < 1e-6;
        if (straightH || straightV) { changed = true; continue; }
      }
      out.push(p);
    }
    if (out.length !== pts.length) pts = out;
  }
  return pts;
}

/** Drop grid points that only continue a straight run, keeping the bends. */
function dropCollinear(points) {
  const out = [];
  for (const p of points) {
    out.push(p);
    while (out.length >= 3) {
      const a = out[out.length - 3], b = out[out.length - 2], c = out[out.length - 1];
      const straight = (Math.abs(a.x - b.x) < 1e-6 && Math.abs(b.x - c.x) < 1e-6) || (Math.abs(a.y - b.y) < 1e-6 && Math.abs(b.y - c.y) < 1e-6);
      if (!straight) break;
      out.splice(out.length - 2, 1);
    }
  }
  return out;
}

// ---- orthogonal grid search ---------------------------------------------------------

class MinHeap {
  constructor() { this.score = []; this.value = []; }
  get size() { return this.score.length; }
  push(score, value) {
    const s = this.score, v = this.value;
    let i = s.length;
    s.push(score); v.push(value);
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (s[p] < score || (s[p] === score && v[p] <= value)) break;
      s[i] = s[p]; v[i] = v[p]; i = p;
    }
    s[i] = score; v[i] = value;
  }
  pop() {
    const s = this.score, v = this.value;
    const topScore = s[0], topValue = v[0];
    const lastScore = s.pop(), lastValue = v.pop();
    if (s.length) {
      let i = 0;
      const n = s.length;
      while (true) {
        let c = i * 2 + 1;
        if (c >= n) break;
        if (c + 1 < n && (s[c + 1] < s[c] || (s[c + 1] === s[c] && v[c + 1] < v[c]))) c++;
        if (lastScore < s[c] || (lastScore === s[c] && lastValue <= v[c])) break;
        s[i] = s[c]; v[i] = v[c]; i = c;
      }
      s[i] = lastScore; v[i] = lastValue;
    }
    return [topScore, topValue];
  }
}

function uniqueCoords(values) {
  const sorted = values.slice().sort((a, b) => a - b);
  const out = [];
  for (const v of sorted) if (!out.length || v - out[out.length - 1] > 1e-4) out.push(v);
  return out;
}

function nearestIndex(values, x) {
  let lo = 0, hi = values.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (values[mid] < x) lo = mid + 1; else hi = mid;
  }
  if (lo > 0 && Math.abs(values[lo - 1] - x) < Math.abs(values[lo] - x)) return lo - 1;
  return lo;
}

function pointInsideAny(x, y, boxes) {
  for (const s of boxes) {
    if (x > s.x + EPS && x < boxRight(s) - EPS && y > s.y + EPS && y < boxBottom(s) - EPS) return true;
  }
  return false;
}

function horizontalBlocked(x1, x2, y, boxes) {
  const lo = Math.min(x1, x2), hi = Math.max(x1, x2);
  for (const s of boxes) {
    if (!(y > s.y + EPS && y < boxBottom(s) - EPS)) continue;
    if (hi > s.x + EPS && lo < boxRight(s) - EPS) return true;
  }
  return false;
}

function verticalBlocked(y1, y2, x, boxes) {
  const lo = Math.min(y1, y2), hi = Math.max(y1, y2);
  for (const s of boxes) {
    if (!(x > s.x + EPS && x < boxRight(s) - EPS)) continue;
    if (hi > s.y + EPS && lo < boxBottom(s) - EPS) return true;
  }
  return false;
}

/**
 * Shortest orthogonal path from start to goal that keeps out of the inflated solid boxes,
 * with a cost per bend. Candidate tracks run along obstacle edges (inflated) plus the
 * start and goal lines, which is enough to find a minimal route when one exists.
 */
function gridRoute(start, goal, solids, bound = null, trackShift = 0) {
  if (Math.abs(start.x - goal.x) < 1e-6 && Math.abs(start.y - goal.y) < 1e-6) return [{ x: start.x, y: start.y }];
  // A leg inside a container may not wander out of it: candidate tracks stay just inside
  // the container rectangle, so any detour happens inside the box the leg belongs to.
  const loX = bound ? bound.x + 1 : -Infinity, hiX = bound ? boxRight(bound) - 1 : Infinity;
  const loY = bound ? bound.y + 1 : -Infinity, hiY = bound ? boxBottom(bound) - 1 : Infinity;
  if (bound && (start.x < loX || start.x > hiX || start.y < loY || start.y > hiY || goal.x < loX || goal.x > hiX || goal.y < loY || goal.y > hiY)) return null;
  const clampX = v => Math.min(hiX, Math.max(loX, v));
  const clampY = v => Math.min(hiY, Math.max(loY, v));
  const xv = [start.x, goal.x], yv = [start.y, goal.y];
  // Parallel links between the same pair of blocks shift their free tracks off the shared
  // centre line, so they run on separate corridors. Collision checks still use the solids.
  for (const s of solids) {
    xv.push(clampX(s.x + trackShift), clampX(boxRight(s) + trackShift));
    yv.push(clampY(s.y + trackShift), clampY(boxBottom(s) + trackShift));
  }
  const xs = uniqueCoords(xv), ys = uniqueCoords(yv);
  const nx = xs.length, ny = ys.length;
  if (nx * ny > MAX_GRID_POINTS) return null;

  const sx = nearestIndex(xs, start.x), sy = nearestIndex(ys, start.y);
  const gx = nearestIndex(xs, goal.x), gy = nearestIndex(ys, goal.y);
  const stateCount = nx * ny * 3;
  const dist = new Float64Array(stateCount).fill(Infinity);
  const prev = new Int32Array(stateCount).fill(-1);
  const heap = new MinHeap();
  const startState = (sy * nx + sx) * 3;
  dist[startState] = 0;
  heap.push(Math.abs(xs[sx] - goal.x) + Math.abs(ys[sy] - goal.y), startState);
  let goalState = -1;

  while (heap.size) {
    const [f, state] = heap.pop();
    const dir = state % 3;
    const cell = (state - dir) / 3;
    const ix = cell % nx, iy = (cell - ix) / nx;
    const g = dist[state];
    // Skip an outdated heap entry for a state that has since been reached more cheaply.
    if (f > g + Math.abs(xs[ix] - goal.x) + Math.abs(ys[iy] - goal.y) + 1e-9) continue;
    if (ix === gx && iy === gy) { goalState = state; break; }
    const x = xs[ix], y = ys[iy];
    // Left / right.
    for (const step of [-1, 1]) {
      const jx = ix + step;
      if (jx < 0 || jx >= nx) continue;
      if (horizontalBlocked(x, xs[jx], y, solids)) continue;
      const nd = dir === 2 ? g + Math.abs(xs[jx] - x) + TURN_COST : g + Math.abs(xs[jx] - x);
      const ns = (iy * nx + jx) * 3 + 1;
      if (nd < dist[ns] - 1e-9) {
        dist[ns] = nd; prev[ns] = state;
        heap.push(nd + Math.abs(xs[jx] - goal.x) + Math.abs(y - goal.y), ns);
      }
    }
    // Up / down.
    for (const step of [-1, 1]) {
      const jy = iy + step;
      if (jy < 0 || jy >= ny) continue;
      if (verticalBlocked(y, ys[jy], x, solids)) continue;
      const nd = dir === 1 ? g + Math.abs(ys[jy] - y) + TURN_COST : g + Math.abs(ys[jy] - y);
      const ns = (jy * nx + ix) * 3 + 2;
      if (nd < dist[ns] - 1e-9) {
        dist[ns] = nd; prev[ns] = state;
        heap.push(nd + Math.abs(x - goal.x) + Math.abs(ys[jy] - goal.y), ns);
      }
    }
  }
  if (goalState < 0) return null;

  const points = [];
  let state = goalState;
  let guard = 0;
  while (state >= 0 && guard++ < stateCount) {
    const dir = state % 3;
    const cell = (state - dir) / 3;
    const ix = cell % nx, iy = (cell - ix) / nx;
    points.push({ x: xs[ix], y: ys[iy] });
    if (state === startState) break;
    state = prev[state];
  }
  points.reverse();
  return dropCollinear(points);
}

function pointInAny(point, solids) {
  return solids.some(s => insideBoxInterior(point, s));
}

function routeFreeLeg(start, goal, solids, bound = null, trackShift = 0) {
  // Window around the two anchors keeps the grid small on big drawings. Boxes outside the
  // window cannot be touched by a route that stays inside it.
  const win = {
    x: Math.min(start.x, goal.x) - WINDOW_MARGIN,
    y: Math.min(start.y, goal.y) - WINDOW_MARGIN,
    x2: Math.max(start.x, goal.x) + WINDOW_MARGIN,
    y2: Math.max(start.y, goal.y) + WINDOW_MARGIN,
  };
  const near = solids.filter(s => s.x < win.x2 && boxRight(s) > win.x && s.y < win.y2 && boxBottom(s) > win.y);
  if (near.length > MAX_SOLIDS) return null;
  const path = gridRoute(start, goal, near, bound, trackShift);
  if (!path) return null;
  const strayed = path.some(p => p.x < win.x - EPS || p.x > win.x2 + EPS || p.y < win.y - EPS || p.y > win.y2 + EPS);
  if (strayed) {
    if (solids.length > MAX_SOLIDS || polylineCrossesBoxes(path, solids)) return null;
  } else if (polylineCrossesBoxes(path, near)) return null;
  return path;
}

// ---- edge plan ----------------------------------------------------------------------

function routeLeg(a, b, ctx) {
  const aPort = { x: a.port.x, y: a.port.y };
  const bPort = { x: b.port.x, y: b.port.y };
  // Direction of the stub leaving each anchor port into this leg's free space.
  const aSign = a.kind === 'enter' ? -1 : 1;
  const bSign = b.kind === 'exit' ? -1 : 1;
  const an = { x: a.normal.x * aSign, y: a.normal.y * aSign };
  const bn = { x: b.normal.x * bSign, y: b.normal.y * bSign };

  const solids = [];
  for (const box of ctx.boxes) if (!ctx.allowed.has(box.id)) solids.push(inflate(box, CLEARANCE));
  for (const block of ctx.obstacles) {
    if (block === ctx.sourceBox || block === ctx.targetBox) continue;
    const grown = inflate(block, CLEARANCE);
    // A block already inside a solid container adds nothing to the search.
    const covered = solids.some(s => grown.x >= s.x - EPS && grown.y >= s.y - EPS && boxRight(grown) <= boxRight(s) + EPS && boxBottom(grown) <= boxBottom(s) + EPS);
    if (!covered) solids.push(grown);
  }

  // Parallel links between the same blocks step out a little further on each lane, so
  // their free-track corridors do not share one line along the stub depth.
  let len = STUB + Math.max(0, ctx.stubExtra || 0);
  // Ports facing each other across a narrow gap: share the gap instead of crossing stubs.
  const facing = Math.abs(an.x + bn.x) < EPS && Math.abs(an.y + bn.y) < EPS;
  if (facing) {
    if (Math.abs(an.y) < EPS && Math.abs(aPort.y - bPort.y) < 0.5) {
      const gap = (bPort.x - aPort.x) * an.x;
      if (gap > 0) len = Math.min(len, Math.max(0.75, gap / 2 - 0.1));
    } else if (Math.abs(an.x) < EPS && Math.abs(aPort.x - bPort.x) < 0.5) {
      const gap = (bPort.y - aPort.y) * an.y;
      if (gap > 0) len = Math.min(len, Math.max(0.75, gap / 2 - 0.1));
    }
  }
  const stubOf = (port, n, l) => ({ x: port.x + n.x * l, y: port.y + n.y * l });
  // A port on a container boundary sits inside that container's inflated clearance box;
  // ignore the box the port belongs to and check the outward stub against the rest.
  const stubHits = (port, stub) => solids.some(s => !insideBoxInterior(port, s) && segmentCrossesBoxInterior(port, stub, s));
  let start = stubOf(aPort, an, len), end = stubOf(bPort, bn, len);
  for (let i = 0; i < 8 && (pointInAny(start, solids) || pointInAny(end, solids) || stubHits(aPort, start) || stubHits(bPort, end)); i++) {
    len *= 0.6;
    start = stubOf(aPort, an, len); end = stubOf(bPort, bn, len);
  }
  if (pointInAny(start, solids) || pointInAny(end, solids) || stubHits(aPort, start) || stubHits(bPort, end)) return null;
  if (Math.abs(start.x - end.x) < 1e-6 && Math.abs(start.y - end.y) < 1e-6) return dedupe([aPort, start, bPort]);
  const free = routeFreeLeg(start, end, solids, ctx.bound || null, ctx.trackShift || 0);
  if (!free) return null;
  return dedupe([aPort, ...free, bPort]);
}

const SELF_LOOP_DEPTHS = [10, 14, 6, 4, 20, 28];
const SELF_LOOP_SIDES = ['e', 'w', 's', 'n'];

/** Attachment span for a self loop on one side; wider blocks give it more room. */
function selfLoopSideSpan(box, side, tier, tiers) {
  const vertical = side === 'e' || side === 'w';
  const inset = nodePortInsets(box);
  if (tiers <= 1) {
    const half = Math.min(6, Math.max(1, ((vertical ? box.h - 2 * inset.y : box.w - 2 * inset.x)) / 2));
    const mid = vertical ? centerY(box) : centerX(box);
    return { a: mid - half, b: mid + half };
  }
  const lo = (vertical ? box.y : box.x) + (vertical ? inset.y : inset.x) + 1;
  const hi = (vertical ? boxBottom(box) : boxRight(box)) - (vertical ? inset.y : inset.x) - 1;
  const band = Math.max(2, (hi - lo) / tiers);
  const center = lo + (tier + 0.5) * band;
  const half = Math.min(6, Math.max(1, (band - 2) / 2));
  return { a: center - half, b: center + half };
}

function selfLoopPoints(box, side, a, b, depth) {
  if (side === 'e') { const x = boxRight(box), x2 = x + depth; return [{ x, y: a, side }, { x: x2, y: a }, { x: x2, y: b }, { x, y: b, side }]; }
  if (side === 'w') { const x = box.x, x2 = x - depth; return [{ x, y: a, side }, { x: x2, y: a }, { x: x2, y: b }, { x, y: b, side }]; }
  if (side === 's') { const y = boxBottom(box), y2 = y + depth; return [{ x: a, y, side }, { x: a, y: y2 }, { x: b, y: y2 }, { x: b, y, side }]; }
  const y = box.y, y2 = y - depth;
  return [{ x: a, y, side }, { x: a, y: y2 }, { x: b, y: y2 }, { x: b, y, side }];
}

function selfLoopFits(points, solids, bound) {
  if (bound && points.some(p => p.x < bound.x + 1 - EPS || p.x > boxRight(bound) - 1 + EPS || p.y < bound.y + 1 - EPS || p.y > boxBottom(bound) - 1 + EPS)) return false;
  return !polylineCrossesBoxes(points, solids);
}

function selfLoopPlan(points) {
  const first = points[0], last = points[points.length - 1];
  return {
    points, exits: [], enters: [], ports: [], direct: false, selfLoop: true,
    nodePorts: {
      source: { x: first.x, y: first.y, side: first.side },
      target: { x: last.x, y: last.y, side: last.side },
    },
  };
}

/**
 * Route a link from a block back to itself: a small orthogonal loop off one side of the
 * block, kept inside the innermost shared container and clear of other blocks/boxes.
 * Pinned batch ports stay on their side so sibling links can spread their attachment points.
 * Several self loops on one node rotate across the four sides, then take separate bands
 * along a shared side and step further out so they do not draw on top of each other.
 */
function planSelfLoop(box, solids, bound, pinned = null, loopIndex = 0, loopCount = 1) {
  const idx = Math.max(0, Math.floor(Number.isFinite(loopIndex) ? loopIndex : 0));
  const loops = Math.max(idx + 1, Math.floor(Number.isFinite(loopCount) ? loopCount : 1));
  const sideIndex = idx % SELF_LOOP_SIDES.length;
  const tier = Math.floor(idx / SELF_LOOP_SIDES.length);
  const tiers = Math.max(1, Math.floor((loops - 1 - sideIndex) / SELF_LOOP_SIDES.length) + 1);
  const depthOrder = SELF_LOOP_DEPTHS.map(depth => depth + tier * 10);
  if (pinned?.source && pinned?.target && pinned.source.side === pinned.target.side && ['n', 's', 'e', 'w'].includes(pinned.source.side)) {
    const side = pinned.source.side;
    const along = p => (side === 'n' || side === 's' ? p.x : p.y);
    const a = along(pinned.source), b = along(pinned.target);
    if (Math.abs(a - b) > 0.5) {
      for (const depth of depthOrder) {
        const points = selfLoopPoints(box, side, a, b, depth);
        if (selfLoopFits(points, solids, bound)) return selfLoopPlan(points);
      }
      return null;
    }
  }
  const order = SELF_LOOP_SIDES.map((_, k) => SELF_LOOP_SIDES[(sideIndex + k) % SELF_LOOP_SIDES.length]);
  for (const depth of depthOrder) {
    for (const side of order) {
      const primary = side === SELF_LOOP_SIDES[sideIndex];
      const { a, b } = selfLoopSideSpan(box, side, primary ? tier : idx, primary ? tiers : loops);
      const points = selfLoopPoints(box, side, a, b, depth + (primary ? 0 : idx * 10));
      if (selfLoopFits(points, solids, bound)) return selfLoopPlan(points);
    }
  }
  return null;
}

/**
 * Plan a container-aware orthogonal route. Returns { points, exits, enters, ports } or
 * null when the ordinary router should be used instead (no containers in play, a
 * non-orthogonal routing choice, or a crowded leg with no clear grid route).
 */
export function planContainerRoute(source, target, options = {}) {
  if (WRONG) return null;
  const routingKind = resolveRouting(options.routing, options.layoutKind);
  if (routingKind !== 'orthogonal' && routingKind !== 'rounded') return null;
  const { forest, sourceBox, targetBox, sourceId, targetId } = options;
  if (options.wrong || !forest || !isBox(sourceBox) || !isBox(targetBox) || sourceId == null || targetId == null) return null;
  const boxes = (options.boxes instanceof Map ? [...options.boxes.values()] : (options.boxes || [])).filter(isBox);
  if (!boxes.length) return null;
  const obstacles = (options.obstacles || []).filter(isBox);
  const overrideMap = options.portOverrides instanceof Map ? options.portOverrides : null;
  const overrideFor = id => {
    const port = overrideMap?.get(id);
    if (!port || !Number.isFinite(port.x) || !Number.isFinite(port.y) || !['n', 's', 'e', 'w'].includes(port.side)) return null;
    return port;
  };

  const byId = new Map(boxes.map(box => [box.id, box]));
  const chainFor = id => {
    const ids = [];
    if (byId.has(id)) ids.push(id);
    for (const ancestor of ancestorsOf(forest, id)) if (byId.has(ancestor) && !ids.includes(ancestor)) ids.push(ancestor);
    return ids.map(item => byId.get(item));
  };
  const srcChain = chainFor(sourceId), tgtChain = chainFor(targetId);
  const srcIds = new Set(srcChain.map(box => box.id)), tgtIds = new Set(tgtChain.map(box => box.id));
  const exits = srcChain.filter(box => !tgtIds.has(box.id)); // inner to outer
  const enters = tgtChain.filter(box => !srcIds.has(box.id)).reverse(); // outer to inner
  const commonIds = new Set(srcChain.filter(box => tgtIds.has(box.id)).map(box => box.id));

  const nodeOverrideFor = end => {
    const port = options.nodePorts?.[end];
    if (!port || !Number.isFinite(port.x) || !Number.isFinite(port.y) || !['n', 's', 'e', 'w'].includes(port.side)) return null;
    return port;
  };
  const hasNodeOverride = !!(nodeOverrideFor('source') || nodeOverrideFor('target'));

  if (sourceId === targetId || sourceBox === targetBox) {
    const innerCommon = srcChain.find(box => tgtIds.has(box.id)) || null;
    const solids = [];
    for (const box of boxes) if (!commonIds.has(box.id)) solids.push(inflate(box, CLEARANCE));
    for (const block of obstacles) {
      if (block === sourceBox || block === targetBox) continue;
      const grown = inflate(block, CLEARANCE);
      if (!solids.some(s => grown.x >= s.x - EPS && grown.y >= s.y - EPS && boxRight(grown) <= boxRight(s) + EPS && boxBottom(grown) <= boxBottom(s) + EPS)) solids.push(grown);
    }
    const loop = planSelfLoop(sourceBox, solids, innerCommon, {
      source: nodeOverrideFor('source'),
      target: nodeOverrideFor('target'),
    }, options.selfLoopIndex, options.selfLoopCount);
    return loop || null;
  }

  if (!exits.length && !enters.length) {
    // Both ends live in the same container (or outside all of them). Keep the ordinary
    // route when it is already clear of blocks and of the boxes it must not enter, and
    // when it stays inside the innermost container the two ends share. A batch may move
    // the attachment points along a block side, in which case the grid planner below
    // connects the new points instead.
    const plain = routeEdge(source, target, options);
    if (!Array.isArray(plain) || plain.length < 2) return null;
    const innerCommon = srcChain.find(box => tgtIds.has(box.id)) || null;
    const staysInside = !innerCommon || plain.every(p =>
      p.x >= innerCommon.x - EPS && p.x <= boxRight(innerCommon) + EPS &&
      p.y >= innerCommon.y - EPS && p.y <= boxBottom(innerCommon) + EPS);
    const solids = [];
    for (const box of boxes) if (!commonIds.has(box.id)) solids.push(inflate(box, CLEARANCE));
    for (const block of obstacles) {
      if (block === sourceBox || block === targetBox) continue;
      const grown = inflate(block, CLEARANCE);
      if (!solids.some(s => grown.x >= s.x - EPS && grown.y >= s.y - EPS && boxRight(grown) <= boxRight(s) + EPS && boxBottom(grown) <= boxBottom(s) + EPS)) solids.push(grown);
    }
    if (!hasNodeOverride && staysInside && !polylineCrossesBoxes(plain, solids)) {
      const srcSide = sideOfPoint(sourceBox, plain[0]);
      const tgtSide = sideOfPoint(targetBox, plain[plain.length - 1]);
      const nodePorts = srcSide && tgtSide ? {
        source: { x: plain[0].x, y: plain[0].y, side: srcSide },
        target: { x: plain[plain.length - 1].x, y: plain[plain.length - 1].y, side: tgtSide },
      } : null;
      return { points: plain, exits: [], enters: [], ports: [], nodePorts, direct: true };
    }
  }

  const srcCenter = { x: centerX(sourceBox), y: centerY(sourceBox) };
  const tgtCenter = { x: centerX(targetBox), y: centerY(targetBox) };

  let align = srcCenter;
  const exitPorts = exits.map(box => {
    const override = overrideFor(box.id);
    const port = override ? { x: override.x, y: override.y, side: override.side } : containerPort(box, chooseSide(box, tgtCenter), align);
    align = { x: port.x, y: port.y };
    return { ...port, box };
  });
  // Entering containers: the side faces where the edge comes from, while the port line is
  // aligned from the target outward, so the last outside leg and the inside leg line up.
  let back = exitPorts.length ? { x: exitPorts[exitPorts.length - 1].x, y: exitPorts[exitPorts.length - 1].y } : srcCenter;
  const enterSides = enters.map(box => {
    const override = overrideFor(box.id);
    if (override) { back = { x: override.x, y: override.y }; return { box, side: override.side }; }
    const port = containerPort(box, chooseSide(box, back), back);
    back = { x: port.x, y: port.y };
    return { box, side: port.side };
  });
  let alignEnter = tgtCenter;
  const enterReversed = [];
  for (let i = enterSides.length - 1; i >= 0; i--) {
    const { box, side } = enterSides[i];
    const override = overrideFor(box.id);
    const port = override ? { x: override.x, y: override.y, side } : containerPort(box, side, alignEnter);
    alignEnter = { x: port.x, y: port.y };
    enterReversed.push({ ...port, box });
  }
  const enterPorts = enterReversed.reverse();

  // Node ports face the first and last boundary port (or the other node when the edge
  // never crosses a container), so a straight exit line continues into the container port.
  // A batch may move these ports along the same side to separate links sharing a node.
  const firstExitPort = exitPorts[0], firstEnter = enterPorts[0];
  const lastEnter = enterPorts[enterPorts.length - 1], lastExitPort = exitPorts[exitPorts.length - 1];
  const srcToward = firstExitPort || firstEnter || tgtCenter;
  const tgtToward = lastEnter || lastExitPort || srcCenter;
  const nodePort = (box, toward, override) => {
    if (override && Number.isFinite(override.x) && Number.isFinite(override.y) && ['n', 's', 'e', 'w'].includes(override.side)) {
      const along = override.side === 'n' || override.side === 's' ? override.x : override.y;
      const edge = override.side === 'n' || override.side === 's'
        ? (override.side === 'n' ? box.y : boxBottom(box))
        : (override.side === 'w' ? box.x : boxRight(box));
      const onSide = Math.abs((override.side === 'n' || override.side === 's' ? override.y : override.x) - edge) < 1e-3;
      const within = along >= (override.side === 'n' || override.side === 's' ? box.x : box.y) - 1e-3 && along <= (override.side === 'n' || override.side === 's' ? boxRight(box) : boxBottom(box)) + 1e-3;
      if (onSide && within) return { x: override.x, y: override.y, side: override.side };
    }
    return rectPort(box, toward);
  };
  const nodePorts = options.nodePorts || {};
  const srcPort = nodePort(sourceBox, srcToward, nodePorts.source);
  const tgtPort = nodePort(targetBox, tgtToward, nodePorts.target);

  const checkpoints = [
    { kind: 'src', box: sourceBox, port: srcPort, normal: sideNormal(srcPort.side) },
    ...exitPorts.map(p => ({ kind: 'exit', box: p.box, port: p, normal: sideNormal(p.side) })),
    ...enterPorts.map(p => ({ kind: 'enter', box: p.box, port: p, normal: sideNormal(p.side) })),
    { kind: 'tgt', box: targetBox, port: tgtPort, normal: sideNormal(tgtPort.side) },
  ];

  const lane = Number.isFinite(options.lane) ? options.lane : 0;
  const laneGap = Number.isFinite(options.laneGap) ? options.laneGap : 8;
  const laneRank = Number.isFinite(options.laneRank) ? options.laneRank : 0;
  const trackShift = lane * laneGap;
  const stubExtra = Math.max(0, laneRank) * laneGap;
  let region = srcChain.map(box => box.id);
  const points = [];
  for (let i = 0; i < checkpoints.length - 1; i++) {
    const a = checkpoints[i], b = checkpoints[i + 1];
    // The region is the chain of containers the open space of this leg lives in, innermost
    // first. Only the containers on it may be entered freely; the first one also bounds the
    // leg so a detour cannot slip out of a container through an unplanned gap in its wall.
    const allowedIds = region.filter(id => (b.kind === 'enter' || b.kind === 'tgt') ? tgtIds.has(id) : true);
    const allowed = new Set(allowedIds);
    const bound = allowedIds.length ? byId.get(allowedIds[0]) || null : null;
    const leg = routeLeg(a, b, { allowed, bound, boxes, obstacles, sourceBox, targetBox, trackShift, stubExtra });
    if (!leg) return null;
    if (!points.length) points.push(...leg);
    else points.push(...leg.slice(1));
    if (b.kind === 'exit') region = region.filter(id => id !== b.box.id);
    else if (b.kind === 'enter') region = tgtChain.slice(tgtChain.indexOf(b.box)).map(box => box.id);
  }

  const ports = [...exitPorts, ...enterPorts].map(p => ({ id: p.box.id, x: p.x, y: p.y, side: p.side }));
  const keep = new Set(ports.map(p => `${p.x.toFixed(3)},${p.y.toFixed(3)}`));
  return {
    points: pruneCollinear(points, keep),
    exits: exits.map(box => box.id),
    enters: enters.map(box => box.id),
    ports,
    nodePorts: {
      source: { x: srcPort.x, y: srcPort.y, side: srcPort.side },
      target: { x: tgtPort.x, y: tgtPort.y, side: tgtPort.side },
    },
    direct: false,
  };
}

/**
 * Convenience wrapper: the container-aware polyline, or the ordinary route for this
 * routing choice when there is nothing container-specific to do.
 */
export function routeContainerEdge(source, target, options = {}) {
  const plan = planContainerRoute(source, target, options);
  return plan ? plan.points : routeEdge(source, target, options);
}
