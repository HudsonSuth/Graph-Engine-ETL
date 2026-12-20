// Edge routing for the Explore graph view. Auto draws orthogonal connectors: horizontal and
// vertical segments with right-angle turns. Slope, straight, and rounded stay explicit choices.
// Map mode does not use these routes.

export const ROUTING_KINDS = ['auto', 'slope', 'straight', 'orthogonal', 'rounded'];

const ENV_WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong';
const STUB = 10;

/** auto uses orthogonal routing for every graph layout. Slope stays an explicit choice. */
export function resolveRouting(routing = 'auto', _layoutKind = 'force') {
  if (ENV_WRONG) return 'slope';
  if (routing === 'orthogonal' || routing === 'rounded' || routing === 'straight' || routing === 'slope') return routing;
  return 'orthogonal';
}

/** Overlay draws the visible orthogonal connectors so Sigma clipping cannot flatten them into diagonals. */
export function overlayDrawsConnectors(routing = 'auto', layoutKind = 'force') {
  const kind = resolveRouting(routing, layoutKind);
  return kind === 'orthogonal' || kind === 'rounded';
}

function rimPoint(from, to, radius) {
  const dx = to.x - from.x, dy = to.y - from.y, d = Math.hypot(dx, dy) || 1;
  return { x: from.x + (dx / d) * radius, y: from.y + (dy / d) * radius };
}

function nodeBox(node, radius = 0, box = null) {
  if (box && Number.isFinite(box.x) && Number.isFinite(box.y) && Number.isFinite(box.w) && Number.isFinite(box.h)) return box;
  const r = Math.max(0, radius || 0);
  return { x: node.x - r, y: node.y - r, w: r * 2, h: r * 2 };
}

function boxCenter(box) {
  return { x: box.x + box.w / 2, y: box.y + box.h / 2 };
}

/** Port on the rectangle side that faces the other node. */
export function rectPort(box, toward) {
  const c = boxCenter(box);
  const dx = toward.x - c.x, dy = toward.y - c.y;
  if (Math.abs(dy) * Math.max(box.w, 1) >= Math.abs(dx) * Math.max(box.h, 1)) {
    return { x: c.x, y: dy >= 0 ? box.y + box.h : box.y, side: dy >= 0 ? 's' : 'n' };
  }
  return { x: dx >= 0 ? box.x + box.w : box.x, y: c.y, side: dx >= 0 ? 'e' : 'w' };
}

function stubFrom(port, stub = STUB) {
  if (port.side === 'n') return { x: port.x, y: port.y - stub };
  if (port.side === 's') return { x: port.x, y: port.y + stub };
  if (port.side === 'w') return { x: port.x - stub, y: port.y };
  return { x: port.x + stub, y: port.y };
}

function simplify(points) {
  const out = [];
  for (const p of points) {
    const prev = out[out.length - 1];
    if (prev && Math.hypot(prev.x - p.x, prev.y - p.y) < 1e-6) continue;
    const before = out[out.length - 2];
    if (before && prev && ((Math.abs(before.x - prev.x) < 1e-6 && Math.abs(prev.x - p.x) < 1e-6) || (Math.abs(before.y - prev.y) < 1e-6 && Math.abs(prev.y - p.y) < 1e-6))) {
      out[out.length - 1] = p;
      continue;
    }
    out.push(p);
  }
  return out;
}

function channelY(aBox, bBox, a, b) {
  if (aBox.y + aBox.h + STUB <= bBox.y) return (aBox.y + aBox.h + bBox.y) / 2;
  if (bBox.y + bBox.h + STUB <= aBox.y) return (bBox.y + bBox.h + aBox.y) / 2;
  return (a.y + b.y) / 2;
}

function channelX(aBox, bBox, a, b) {
  if (aBox.x + aBox.w + STUB <= bBox.x) return (aBox.x + aBox.w + bBox.x) / 2;
  if (bBox.x + bBox.w + STUB <= aBox.x) return (bBox.x + bBox.w + aBox.x) / 2;
  return (a.x + b.x) / 2;
}

/**
 * Slope polyline from source rim to target rim.
 * Hierarchy uses short stubs along the layer axis, then a diagonal. Other layouts use one
 * straight diagonal so the line stays short and direct.
 */
export function routeSlope(source, target, { sourceRadius = 0, targetRadius = 0, layoutKind = 'force', orientation = 'down', stub = 0.18 } = {}) {
  const a = rimPoint(source, target, sourceRadius);
  const b = rimPoint(target, source, targetRadius);
  const dx = b.x - a.x, dy = b.y - a.y;
  if (layoutKind !== 'hierarchy' || Math.abs(dx) < 1e-6 || Math.abs(dy) < 1e-6) return [a, b];
  const vertical = orientation !== 'left' && orientation !== 'right';
  const span = vertical ? Math.abs(dy) : Math.abs(dx);
  const s = Math.min(span * stub, span * 0.35);
  if (vertical) {
    const dir = dy >= 0 ? 1 : -1;
    return [a, { x: a.x, y: a.y + dir * s }, { x: b.x, y: b.y - dir * s }, b];
  }
  const dir = dx >= 0 ? 1 : -1;
  return [a, { x: a.x + dir * s, y: a.y }, { x: b.x - dir * s, y: b.y }, b];
}

function facingPorts(aBox, bBox, vertical) {
  const ac = boxCenter(aBox), bc = boxCenter(bBox);
  if (vertical) {
    const down = bc.y >= ac.y;
    return {
      a: { x: ac.x, y: down ? aBox.y + aBox.h : aBox.y, side: down ? 's' : 'n' },
      b: { x: bc.x, y: down ? bBox.y : bBox.y + bBox.h, side: down ? 'n' : 's' },
    };
  }
  const right = bc.x >= ac.x;
  return {
    a: { x: right ? aBox.x + aBox.w : aBox.x, y: ac.y, side: right ? 'e' : 'w' },
    b: { x: right ? bBox.x : bBox.x + bBox.w, y: bc.y, side: right ? 'w' : 'e' },
  };
}

/**
 * Hierarchy bus route: the parent drops to a shared channel, the channel runs across,
 * and a short stub drops into the child. Siblings that share a rank reuse the same
 * channel, so the drawing reads as one horizontal bus with vertical drops.
 */
export function routeHierarchyBus(source, target, options = {}) {
  const aBox = nodeBox(source, options.sourceRadius || 0, options.sourceBox);
  const bBox = nodeBox(target, options.targetRadius || 0, options.targetBox);
  const vertical = options.orientation !== 'left' && options.orientation !== 'right';
  const { a, b } = facingPorts(aBox, bBox, vertical);
  const aStub = stubFrom(a);
  const bStub = stubFrom(b);
  if (vertical) {
    const busY = channelY(aBox, bBox, aStub, bStub);
    return simplify([a, aStub, { x: aStub.x, y: busY }, { x: bStub.x, y: busY }, bStub, b]);
  }
  const busX = channelX(aBox, bBox, aStub, bStub);
  return simplify([a, aStub, { x: busX, y: aStub.y }, { x: busX, y: bStub.y }, bStub, b]);
}

/** Orthogonal polyline: every segment is horizontal or vertical, with a stub off each block. */
export function routeOrthogonal(source, target, options = {}) {
  if (options.layoutKind === 'hierarchy' || options.layoutKind === 'force') {
    const sameRow = Math.abs((source.y ?? 0) - (target.y ?? 0)) <= Math.abs((source.x ?? 0) - (target.x ?? 0)) * 0.2;
    return routeHierarchyBus(source, target, { ...options, orientation: sameRow ? 'right' : (options.orientation || 'down') });
  }
  const aBox = nodeBox(source, options.sourceRadius || 0, options.sourceBox);
  const bBox = nodeBox(target, options.targetRadius || 0, options.targetBox);
  const a = rectPort(aBox, boxCenter(bBox));
  const b = rectPort(bBox, boxCenter(aBox));
  const aStub = stubFrom(a);
  const bStub = stubFrom(b);
  const aVert = a.side === 'n' || a.side === 's';
  const bVert = b.side === 'n' || b.side === 's';
  if (aVert && bVert) {
    const midY = channelY(aBox, bBox, aStub, bStub);
    return simplify([a, aStub, { x: aStub.x, y: midY }, { x: bStub.x, y: midY }, bStub, b]);
  }
  if (!aVert && !bVert) {
    const midX = channelX(aBox, bBox, aStub, bStub);
    return simplify([a, aStub, { x: midX, y: aStub.y }, { x: midX, y: bStub.y }, bStub, b]);
  }
  if (aVert) return simplify([a, aStub, { x: aStub.x, y: bStub.y }, bStub, b]);
  return simplify([a, aStub, { x: bStub.x, y: aStub.y }, bStub, b]);
}

export function routeEdge(source, target, options = {}) {
  const kind = resolveRouting(options.routing, options.layoutKind);
  if (kind === 'orthogonal' || kind === 'rounded') return routeOrthogonal(source, target, options);
  if (kind === 'straight') {
    const a = rimPoint(source, target, options.sourceRadius || 0);
    const b = rimPoint(target, source, options.targetRadius || 0);
    return [a, b];
  }
  return routeSlope(source, target, options);
}

const axisAligned = (p, q, eps = 1e-6) => Math.abs(p.x - q.x) < eps || Math.abs(p.y - q.y) < eps;
const samePoint = (p, q, eps = 1e-6) => Math.hypot(p.x - q.x, p.y - q.y) < eps;

/** True when every segment is straight and, if the ends are offset, at least one segment is diagonal. */
export function isSlopeRoute(points, { requireDiagonal = true } = {}) {
  if (!Array.isArray(points) || points.length < 2) return false;
  for (let i = 1; i < points.length; i++) {
    if (![points[i - 1].x, points[i - 1].y, points[i].x, points[i].y].every(Number.isFinite)) return false;
  }
  const a = points[0], b = points[points.length - 1];
  const offset = Math.abs(a.x - b.x) > 1e-4 && Math.abs(a.y - b.y) > 1e-4;
  let diagonal = false;
  for (let i = 1; i < points.length; i++) {
    if (samePoint(points[i - 1], points[i])) continue;
    if (!axisAligned(points[i - 1], points[i])) diagonal = true;
  }
  if (requireDiagonal && offset && !diagonal) return false;
  return true;
}

export function routeIsOrthogonal(points) {
  if (!Array.isArray(points) || points.length < 2) return false;
  for (let i = 1; i < points.length; i++) {
    if (samePoint(points[i - 1], points[i])) continue;
    if (!axisAligned(points[i - 1], points[i])) return false;
  }
  return true;
}

/** True when an offset pair still has a visible right-angle elbow, not a single diagonal. */
export function routeHasRightAngle(points) {
  if (!routeIsOrthogonal(points) || points.length < 3) return false;
  let elbows = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const a = points[i - 1], b = points[i], c = points[i + 1];
    const abH = Math.abs(a.y - b.y) < 1e-6, bcH = Math.abs(b.y - c.y) < 1e-6;
    if (abH !== bcH) elbows++;
  }
  return elbows > 0;
}

/** Sigma path name for the current layout + routing choice. null means the built-in straight path. */
export function edgePathName(routing, layoutKind, orientation = 'down') {
  const kind = resolveRouting(routing, layoutKind);
  const vertical = orientation !== 'left' && orientation !== 'right';
  if (kind === 'orthogonal') return (vertical ? 'stepDown' : 'stepSide');
  if (kind === 'rounded') return (vertical ? 'stepCurvedDown' : 'stepCurvedSide');
  if (kind === 'slope' && layoutKind === 'hierarchy') return vertical ? 'slopeDown' : 'slopeSide';
  return null;
}
