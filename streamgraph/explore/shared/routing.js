// Edge routing for the Explore graph view. Slope routing draws straight segments at arbitrary
// slopes (a diagonal, or a short axis stub plus a diagonal). Orthogonal routing stays available
// as an explicit option. Map mode does not use these routes.

export const ROUTING_KINDS = ['auto', 'slope', 'straight', 'orthogonal', 'rounded'];

const ENV_WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong';

/** auto uses slope routing for every graph layout. Orthogonal stays an explicit choice. */
export function resolveRouting(routing = 'auto', _layoutKind = 'force') {
  if (ENV_WRONG) return 'orthogonal';
  if (routing === 'orthogonal' || routing === 'rounded' || routing === 'straight' || routing === 'slope') return routing;
  return 'slope';
}

function rimPoint(from, to, radius) {
  const dx = to.x - from.x, dy = to.y - from.y, d = Math.hypot(dx, dy) || 1;
  return { x: from.x + (dx / d) * radius, y: from.y + (dy / d) * radius };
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

/** Orthogonal step polyline: every segment is horizontal or vertical. */
export function routeOrthogonal(source, target, { sourceRadius = 0, targetRadius = 0, orientation = 'down' } = {}) {
  const a = rimPoint(source, target, sourceRadius);
  const b = rimPoint(target, source, targetRadius);
  const vertical = orientation !== 'left' && orientation !== 'right';
  if (vertical) {
    const midY = (a.y + b.y) / 2;
    return [a, { x: a.x, y: midY }, { x: b.x, y: midY }, b];
  }
  const midX = (a.x + b.x) / 2;
  return [a, { x: midX, y: a.y }, { x: midX, y: b.y }, b];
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

/** Sigma path name for the current layout + routing choice. null means the built-in straight path. */
export function edgePathName(routing, layoutKind, orientation = 'down') {
  const kind = resolveRouting(routing, layoutKind);
  const vertical = orientation !== 'left' && orientation !== 'right';
  if (kind === 'orthogonal') return (vertical ? 'stepDown' : 'stepSide');
  if (kind === 'rounded') return (vertical ? 'stepCurvedDown' : 'stepCurvedSide');
  if (kind === 'slope' && layoutKind === 'hierarchy') return vertical ? 'slopeDown' : 'slopeSide';
  return null;
}
