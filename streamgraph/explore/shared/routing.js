// Edge routing for the Explore graph view. Auto draws orthogonal connectors: horizontal and
// vertical segments with right-angle turns. Slope, straight, and rounded stay explicit choices.
// Map mode does not use these routes.

export const ROUTING_KINDS = ['auto', 'slope', 'straight', 'orthogonal', 'rounded'];

const ENV_WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong';
const POLISH_WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_POLISH_IMPL === 'wrong';
const STUB = 10;

/** auto uses orthogonal routing for tree layouts. Circular auto uses rim-to-rim routes so the circle is not filled with a grid. */
export function resolveRouting(routing = 'auto', layoutKind = 'force') {
  if (ENV_WRONG) return layoutKind === 'circular' ? 'orthogonal' : 'slope';
  if (routing === 'orthogonal' || routing === 'rounded' || routing === 'straight' || routing === 'slope') return routing;
  if (layoutKind === 'circular') return 'slope';
  if (layoutKind === 'hyperbolic') return 'straight';
  return 'orthogonal';
}

/** Overlay draws the visible connectors so Sigma clipping cannot flatten them into diagonals. */
export function overlayDrawsConnectors(routing = 'auto', layoutKind = 'force') {
  if (layoutKind === 'bundle') return true;
  const kind = resolveRouting(routing, layoutKind);
  return kind === 'orthogonal' || kind === 'rounded' || layoutKind === 'circular' || layoutKind === 'hyperbolic';
}

function rimPoint(from, to, radius) {
  const dx = to.x - from.x, dy = to.y - from.y, d = Math.hypot(dx, dy) || 1;
  return { x: from.x + (dx / d) * radius, y: from.y + (dy / d) * radius };
}

/** Slide a rim point sideways, keeping it on the node's rim circle when it has one. */
function shiftRim(from, point, radius, dx, dy) {
  if (!dx && !dy) return point;
  const x = point.x + dx, y = point.y + dy;
  if (!(radius > 0)) return { x, y };
  const rx = x - from.x, ry = y - from.y, d = Math.hypot(rx, ry) || 1;
  return { x: from.x + (rx / d) * radius, y: from.y + (ry / d) * radius };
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
export function routeSlope(source, target, options = {}) {
  const { sourceRadius = 0, targetRadius = 0, layoutKind = 'force', orientation = 'down', stub = 0.18 } = options;
  let a = rimPoint(source, target, sourceRadius);
  let b = rimPoint(target, source, targetRadius);
  const lane = laneShift(options);
  if (lane) {
    const ldx = b.x - a.x, ldy = b.y - a.y, llen = Math.hypot(ldx, ldy) || 1;
    const ox = (-ldy / llen) * lane, oy = (ldx / llen) * lane;
    a = shiftRim(source, a, sourceRadius, ox, oy);
    b = shiftRim(target, b, targetRadius, ox, oy);
  }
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

/** Sideways distance a parallel link is shifted off the centre line, zero for a lone link. */
function laneShift(options = {}) {
  const lane = Number.isFinite(options.lane) ? options.lane : 0;
  if (!lane) return 0;
  const gap = Number.isFinite(options.laneGap) ? options.laneGap : 8;
  return lane * gap;
}

/** Slide a port along its block side, staying clear of the corners. */
export function shiftPortAlongSide(box, port, delta) {
  if (!delta) return port;
  const insetX = Math.min(6, box.w / 4), insetY = Math.min(4, box.h / 4);
  if (port.side === 'n' || port.side === 's') {
    return { ...port, x: Math.min(box.x + box.w - insetX, Math.max(box.x + insetX, port.x + delta)) };
  }
  return { ...port, y: Math.min(box.y + box.h - insetY, Math.max(box.y + insetY, port.y + delta)) };
}

/** Restore a parallel lane's sideways offset on a snapped port. Re-deriving the facing port
 * erases the lane offset, so it comes back as a slide along the block side: the tangential
 * part of the lane shift, measured against the connector chord. Keeps lanes split at every
 * zoom level while dragging or panning. */
export function portLaneSlide(block, port, chordDx, chordDy, lane, gap = 8) {
  if (!lane || !port?.side) return port;
  const len = Math.hypot(chordDx, chordDy) || 1;
  const tangential = port.side === 'n' || port.side === 's' ? -chordDy / len : chordDx / len;
  return shiftPortAlongSide(block, port, lane * gap * tangential);
}

/** Move a bus channel sideways for a parallel link, keeping it between the two blocks. */
function nudgeChannel(value, delta, edgeA, edgeB) {
  if (!delta) return value;
  const lo = Math.min(edgeA, edgeB), hi = Math.max(edgeA, edgeB);
  if (hi - lo <= 4) return value;
  return Math.min(hi - 2, Math.max(lo + 2, value + delta));
}

/**
 * Hierarchy bus route: the parent drops to a shared channel, the channel runs across,
 * and a short stub drops into the child. Siblings that share a rank reuse the same
 * channel, so the drawing reads as one horizontal bus with vertical drops. Parallel
 * links between the same two blocks get their own lane off that centre line.
 */
export function routeHierarchyBus(source, target, options = {}) {
  const aBox = nodeBox(source, options.sourceRadius || 0, options.sourceBox);
  const bBox = nodeBox(target, options.targetRadius || 0, options.targetBox);
  const vertical = options.orientation !== 'left' && options.orientation !== 'right';
  const lane = laneShift(options);
  let { a, b } = facingPorts(aBox, bBox, vertical);
  if (lane) {
    a = shiftPortAlongSide(aBox, a, lane);
    b = shiftPortAlongSide(bBox, b, lane);
  }
  const aStub = stubFrom(a);
  const bStub = stubFrom(b);
  if (vertical) {
    let busY = channelY(aBox, bBox, aStub, bStub);
    // Hierarchy siblings share the channel halfway between the two row centres,
    // so a taller child block cannot pull its bus off the shared line.
    if ((options.layoutKind === 'hierarchy' || options.layoutKind === 'force') && Number.isFinite(source.y) && Number.isFinite(target.y)) {
      busY = (source.y + target.y) / 2;
    }
    if (lane) {
      const edges = aStub.y <= bStub.y ? [aBox.y + aBox.h, bBox.y] : [bBox.y + bBox.h, aBox.y];
      busY = nudgeChannel(busY, lane, edges[0], edges[1]);
    }
    // Wrong polish build: each child gets its own bus height, so siblings no longer share one channel.
    if (POLISH_WRONG || options.polishWrong) busY += ((Math.round(bStub.x) % 7) - 3) * 6;
    return simplify([a, aStub, { x: aStub.x, y: busY }, { x: bStub.x, y: busY }, bStub, b]);
  }
  let busX = channelX(aBox, bBox, aStub, bStub);
  if (lane) {
    const edges = aStub.x <= bStub.x ? [aBox.x + aBox.w, bBox.x] : [bBox.x + bBox.w, aBox.x];
    busX = nudgeChannel(busX, lane, edges[0], edges[1]);
  }
  return simplify([a, aStub, { x: busX, y: aStub.y }, { x: busX, y: bStub.y }, bStub, b]);
}

/** Orthogonal polyline: every segment is horizontal or vertical, with a stub off each block. */
/** Move a horizontal bus off a block it crosses, staying between the two rows. */
function shiftBusOffBlocks(points, aBox, bBox, obstacles) {
  const horiz = [];
  for (let i = 1; i < points.length; i++) {
    if (Math.abs(points[i - 1].y - points[i].y) < 1e-6 && Math.abs(points[i - 1].x - points[i].x) > 1) horiz.push(i);
  }
  if (horiz.length !== 1) return null;
  const i = horiz[0];
  const hit = obstacles.filter(box => segmentHitsBox(points[i - 1], points[i], box));
  if (!hit.length) return null;
  const lo = Math.min(boxCenterY(aBox), boxCenterY(bBox));
  const hi = Math.max(boxCenterY(aBox), boxCenterY(bBox));
  const candidates = [Math.min(...hit.map(box => box.y)) - 8, Math.max(...hit.map(box => box.y + box.h)) + 8]
    .filter(y => y > lo + 6 && y < hi - 6);
  for (const y of candidates) {
    const next = points.map(p => ({ ...p }));
    next[i - 1] = { ...next[i - 1], y };
    next[i] = { ...next[i], y };
    if (!polylineHitsObstacles(next, obstacles)) return simplify(next);
  }
  return null;
}

const SELF_LOOP_SIDES = ['e', 'w', 's', 'n'];

/** Two attachment points for one self loop, sharing a side when several loops land on it. */
function selfLoopSpan(box, side, tier, tiers) {
  const vertical = side === 'e' || side === 'w';
  const len = vertical ? box.h : box.w;
  const mid = vertical ? box.y + box.h / 2 : box.x + box.w / 2;
  const inset = vertical ? Math.min(4, Math.max(0, box.h / 4)) : Math.min(6, Math.max(0, box.w / 4));
  const lo = (vertical ? box.y : box.x) + inset + 1;
  const hi = (vertical ? box.y + box.h : box.x + box.w) - inset - 1;
  if (tiers <= 1 || hi <= lo) {
    const sep = Math.min(Math.max(6, len * 0.6), Math.max(0, len - 2));
    return { a: mid - sep / 2, b: mid + sep / 2 };
  }
  const band = (hi - lo) / tiers;
  const center = lo + (tier + 0.5) * band;
  const sep = Math.min(Math.max(2, band - 2), Math.max(0, len - 2));
  return { a: center - sep / 2, b: center + sep / 2 };
}

function selfLoopOnSide(box, side, a, b, depth) {
  if (side === 'e') { const x = box.x + box.w, x2 = x + depth; return [{ x, y: a, side }, { x: x2, y: a }, { x: x2, y: b }, { x, y: b, side }]; }
  if (side === 'w') { const x = box.x, x2 = x - depth; return [{ x, y: a, side }, { x: x2, y: a }, { x: x2, y: b }, { x, y: b, side }]; }
  if (side === 's') { const y = box.y + box.h, y2 = y + depth; return [{ x: a, y, side }, { x: a, y: y2 }, { x: b, y: y2 }, { x: b, y, side }]; }
  const y = box.y, y2 = y - depth;
  return [{ x: a, y, side }, { x: a, y: y2 }, { x: b, y: y2 }, { x: b, y, side }];
}

/**
 * Loop off one block side. Several loops from the same block rotate across the four sides,
 * then take separate bands along a side and step further out, so none draw on top of another.
 */
function selfLoopOrthogonal(box, index = 0, count = 1) {
  const loopIndex = Math.max(0, Math.floor(Number.isFinite(index) ? index : 0));
  const loops = Math.max(loopIndex + 1, Math.floor(Number.isFinite(count) ? count : 1));
  const sideIndex = loopIndex % SELF_LOOP_SIDES.length;
  const side = SELF_LOOP_SIDES[sideIndex];
  const tier = Math.floor(loopIndex / SELF_LOOP_SIDES.length);
  const tiers = Math.floor((loops - 1 - sideIndex) / SELF_LOOP_SIDES.length) + 1;
  const { a, b } = selfLoopSpan(box, side, tier, Math.max(1, tiers));
  return selfLoopOnSide(box, side, a, b, 12 + tier * 6);
}

export function routeOrthogonal(source, target, options = {}) {
  const aBox = nodeBox(source, options.sourceRadius || 0, options.sourceBox);
  const bBox = nodeBox(target, options.targetRadius || 0, options.targetBox);
  const sameBox = !!(options.sourceBox && options.targetBox && options.sourceBox === options.targetBox);
  const sameSpot = Math.abs((source.x ?? 0) - (target.x ?? 0)) < 1e-6 && Math.abs((source.y ?? 0) - (target.y ?? 0)) < 1e-6;
  if ((sameBox || sameSpot) && aBox.w > 0 && aBox.h > 0) return selfLoopOrthogonal(aBox, options.selfLoopIndex, options.selfLoopCount);
  if (options.layoutKind === 'hierarchy' || options.layoutKind === 'force') {
    const sameRow = Math.abs((source.y ?? 0) - (target.y ?? 0)) <= Math.abs((source.x ?? 0) - (target.x ?? 0)) * 0.2;
    const plain = routeHierarchyBus(source, target, { ...options, orientation: sameRow ? 'right' : (options.orientation || 'down') });
    const allObstacles = (options.obstacles || []).filter(box => box && box !== options.sourceBox && box !== options.targetBox);
    const obstacles = nearbyObstacles(plain, allObstacles);
    if (!obstacles.length || !polylineHitsObstacles(plain, obstacles)) return plain;
    if (POLISH_WRONG || options.polishWrong) {
      if (Math.abs(boxCenterY(aBox) - boxCenterY(bBox)) <= Math.max(aBox.h, bBox.h) * 0.75) return sameRowDetour(aBox, bBox, obstacles) || plain;
      return shiftBusOffBlocks(plain, aBox, bBox, obstacles) || plain;
    }
    // Prefer a shifted shared bus; use a gutter route only when the bus still hits a block.
    const shifted = shiftBusOffBlocks(plain, aBox, bBox, obstacles);
    if (shifted && !polylineHitsObstacles(shifted, obstacles)) return shifted;
    // Geo-scale drawings keep the cheaper bus shift. A full gutter search on
    // thousands of blocks adds crossings faster than it clears through-node hits.
    if (obstacles.length > 800) return shifted || plain;
    const clear = routeClearChannel(source, target, { ...options, obstacles });
    if (clear && !polylineHitsObstacles(clear, obstacles)) return clear;
    return shifted || clear || plain;
  }
  const lane = laneShift(options);
  let a = rectPort(aBox, boxCenter(bBox));
  let b = rectPort(bBox, boxCenter(aBox));
  if (lane) {
    a = shiftPortAlongSide(aBox, a, lane);
    b = shiftPortAlongSide(bBox, b, lane);
  }
  const aStub = stubFrom(a);
  const bStub = stubFrom(b);
  const aVert = a.side === 'n' || a.side === 's';
  const bVert = b.side === 'n' || b.side === 's';
  if (aVert && bVert) {
    let midY = channelY(aBox, bBox, aStub, bStub);
    if (lane) {
      const edges = aStub.y <= bStub.y ? [aBox.y + aBox.h, bBox.y] : [bBox.y + bBox.h, aBox.y];
      midY = nudgeChannel(midY, lane, edges[0], edges[1]);
    }
    return simplify([a, aStub, { x: aStub.x, y: midY }, { x: bStub.x, y: midY }, bStub, b]);
  }
  if (!aVert && !bVert) {
    let midX = channelX(aBox, bBox, aStub, bStub);
    if (lane) {
      const edges = aStub.x <= bStub.x ? [aBox.x + aBox.w, bBox.x] : [bBox.x + bBox.w, aBox.x];
      midX = nudgeChannel(midX, lane, edges[0], edges[1]);
    }
    return simplify([a, aStub, { x: midX, y: aStub.y }, { x: midX, y: bStub.y }, bStub, b]);
  }
  if (aVert) return simplify([a, aStub, { x: aStub.x, y: bStub.y }, bStub, b]);
  return simplify([a, aStub, { x: bStub.x, y: aStub.y }, bStub, b]);
}

function busShift(edgeType = '') {
  const kind = String(edgeType).toUpperCase();
  if (kind.includes('STOCK')) return 7;
  if (kind.includes('CATEGORY')) return -7;
  if (kind.includes('CONTAIN')) return 5;
  return 0;
}
function clampBus(y, lo, hi) {
  const pad = 4;
  if (hi - lo < pad * 2) return (lo + hi) / 2;
  return Math.min(hi - pad, Math.max(lo + pad, y));
}
function boxCenterY(box) { return box.y + box.h / 2; }
function boxCenterX(box) { return box.x + box.w / 2; }

function segmentHitsBox(p, q, box, pad = 3) {
  const x0 = box.x - pad, y0 = box.y - pad, x1 = box.x + box.w + pad, y1 = box.y + box.h + pad;
  if (Math.abs(p.y - q.y) < 1e-6) {
    if (p.y <= y0 || p.y >= y1) return false;
    const lo = Math.min(p.x, q.x), hi = Math.max(p.x, q.x);
    return hi > x0 && lo < x1;
  }
  if (Math.abs(p.x - q.x) < 1e-6) {
    if (p.x <= x0 || p.x >= x1) return false;
    const lo = Math.min(p.y, q.y), hi = Math.max(p.y, q.y);
    return hi > y0 && lo < y1;
  }
  return false;
}

function polylineHitsObstacles(points, obstacles) {
  for (let i = 1; i < points.length; i++) {
    for (const box of obstacles) if (segmentHitsBox(points[i - 1], points[i], box)) return true;
  }
  return false;
}

/** Keep obstacle checks on the rows the route actually crosses. */
function nearbyObstacles(points, obstacles) {
  if (!obstacles.length || !points?.length) return obstacles;
  let y0 = Infinity, y1 = -Infinity, x0 = Infinity, x1 = -Infinity;
  for (const p of points) { y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); }
  return obstacles.filter(box => box.y < y1 + 8 && box.y + box.h > y0 - 8 && box.x < x1 + 8 && box.x + box.w > x0 - 8);
}

function rowBands(boxes, vertical) {
  const items = boxes.map(box => ({ box, c: vertical ? boxCenterY(box) : boxCenterX(box), half: vertical ? box.h / 2 : box.w / 2 }));
  items.sort((a, b) => a.c - b.c);
  const rows = [];
  for (const item of items) {
    const row = rows[rows.length - 1];
    if (row && Math.abs(item.c - row.c) <= Math.max(10, item.half)) {
      row.boxes.push(item.box);
      row.c = (row.c * (row.boxes.length - 1) + item.c) / row.boxes.length;
      row.lo = Math.min(row.lo, vertical ? item.box.y : item.box.x);
      row.hi = Math.max(row.hi, vertical ? item.box.y + item.box.h : item.box.x + item.box.w);
    } else {
      rows.push({
        c: item.c,
        boxes: [item.box],
        lo: vertical ? item.box.y : item.box.x,
        hi: vertical ? item.box.y + item.box.h : item.box.x + item.box.w,
      });
    }
  }
  return rows;
}

function nearestRow(rows, box, vertical) {
  const c = vertical ? boxCenterY(box) : boxCenterX(box);
  let best = 0, dist = Infinity;
  rows.forEach((row, i) => { const d = Math.abs(row.c - c); if (d < dist) { dist = d; best = i; } });
  return best;
}

function gutterX(rows, from, to, prefer, vertical) {
  const lo = Math.min(from, to), hi = Math.max(from, to);
  const candidates = [prefer];
  for (let i = lo; i <= hi; i++) {
    const boxes = [...rows[i].boxes].sort((a, b) => (vertical ? a.x - b.x : a.y - b.y));
    if (!boxes.length) continue;
    candidates.push((vertical ? boxes[0].x : boxes[0].y) - 16);
    for (let k = 1; k < boxes.length; k++) {
      const prev = boxes[k - 1], cur = boxes[k];
      candidates.push(vertical ? (prev.x + prev.w + cur.x) / 2 : (prev.y + prev.h + cur.y) / 2);
    }
    const last = boxes[boxes.length - 1];
    candidates.push(vertical ? last.x + last.w + 16 : last.y + last.h + 16);
  }
  let best = prefer, bestScore = Infinity;
  for (const x of candidates) {
    let clear = true;
    for (let i = lo; i <= hi; i++) {
      for (const box of rows[i].boxes) {
        if (vertical) {
          if (x > box.x - 4 && x < box.x + box.w + 4) clear = false;
        } else if (x > box.y - 4 && x < box.y + box.h + 4) clear = false;
      }
    }
    const score = Math.abs(x - prefer) + (clear ? 0 : 10000);
    if (score < bestScore) { bestScore = score; best = x; }
  }
  return best;
}

/**
 * Orthogonal route that stays in the gaps between rows. A long edge drops into the
 * channel beside its own row, crosses an intervening row only in a gap between blocks,
 * and joins the target from the channel beside that row. Adjacent rows keep the shared bus.
 */
function sameRowDetour(aBox, bBox, obstacles) {
  const band = [aBox, bBox, ...obstacles.filter(box => Math.abs(boxCenterY(box) - boxCenterY(aBox)) <= Math.max(aBox.h, box.h))];
  const lo = Math.min(...band.map(box => box.y));
  const hi = Math.max(...band.map(box => box.y + box.h));
  const candidates = [lo - STUB - 6, hi + STUB + 6, lo - STUB - 18, hi + STUB + 18];
  let best = null, bestHits = Infinity;
  for (const y of candidates) {
    const a = { x: boxCenterX(aBox), y: y < boxCenterY(aBox) ? aBox.y : aBox.y + aBox.h, side: y < boxCenterY(aBox) ? 'n' : 's' };
    const b = { x: boxCenterX(bBox), y: y < boxCenterY(bBox) ? bBox.y : bBox.y + bBox.h, side: y < boxCenterY(bBox) ? 'n' : 's' };
    const points = simplify([a, { x: a.x, y }, { x: b.x, y }, b]);
    const hits = obstacles.filter(box => polylineHitsObstacles(points, [box])).length;
    if (hits < bestHits) { bestHits = hits; best = points; }
    if (!hits) return points;
  }
  return best;
}

export function routeClearChannel(source, target, options = {}) {
  const routed = { ...options };
  if (options.layoutKind === 'hierarchy' || options.layoutKind === 'force') {
    const sameRow = Math.abs((source.y ?? 0) - (target.y ?? 0)) <= Math.abs((source.x ?? 0) - (target.x ?? 0)) * 0.2;
    routed.orientation = sameRow ? 'right' : (options.orientation || 'down');
  }
  const plain = routeHierarchyBus(source, target, routed);
  const obstacles = (options.obstacles || []).filter(box => box && box !== options.sourceBox && box !== options.targetBox);
  if (!obstacles.length || !polylineHitsObstacles(plain, obstacles)) return plain;
  const aBox = nodeBox(source, options.sourceRadius || 0, options.sourceBox);
  const bBox = nodeBox(target, options.targetRadius || 0, options.targetBox);
  if (Math.abs(boxCenterY(aBox) - boxCenterY(bBox)) <= Math.max(aBox.h, bBox.h) * 0.75) {
    return sameRowDetour(aBox, bBox, obstacles) || plain;
  }
  const vertical = routed.orientation !== 'left' && routed.orientation !== 'right';
  const rows = rowBands([aBox, bBox, ...obstacles], vertical);
  const ai = nearestRow(rows, aBox, vertical), bi = nearestRow(rows, bBox, vertical);
  if (ai === bi) return sameRowDetour(aBox, bBox, obstacles) || plain;
  const { a, b } = facingPorts(aBox, bBox, vertical);
  const aStub = stubFrom(a), bStub = stubFrom(b);
  const step = bi > ai ? 1 : -1;
  const next = rows[ai + step];
  const prevTarget = rows[bi - step];
  if (!next || !prevTarget) return plain;
  const shift = busShift(options.edgeType);
  const busA = clampBus((rows[ai].hi + next.lo) / 2 + shift, rows[ai].hi, next.lo);
  const busB = clampBus((prevTarget.hi + rows[bi].lo) / 2 + shift, prevTarget.hi, rows[bi].lo);
  if (Math.abs(bi - ai) === 1) {
    if (vertical) return simplify([a, aStub, { x: aStub.x, y: busA }, { x: bStub.x, y: busA }, bStub, b]);
    return simplify([a, aStub, { x: busA, y: aStub.y }, { x: busA, y: bStub.y }, bStub, b]);
  }
  const gutter = gutterX(rows, ai + step, bi - step, vertical ? bStub.x : bStub.y, vertical);
  if (vertical) {
    return simplify([
      a, aStub, { x: aStub.x, y: busA }, { x: gutter, y: busA },
      { x: gutter, y: busB }, { x: bStub.x, y: busB }, bStub, b,
    ]);
  }
  return simplify([
    a, aStub, { x: busA, y: aStub.y }, { x: busA, y: gutter },
    { x: busB, y: gutter }, { x: busB, y: bStub.y }, bStub, b,
  ]);
}

function orient(a, b, c) {
  const v = (b.y - a.y) * (c.x - b.x) - (b.x - a.x) * (c.y - b.y);
  if (Math.abs(v) < 1e-6) return 0;
  return v > 0 ? 1 : 2;
}
function onSeg(a, b, c) {
  return c.x >= Math.min(a.x, b.x) - 1e-6 && c.x <= Math.max(a.x, b.x) + 1e-6 && c.y >= Math.min(a.y, b.y) - 1e-6 && c.y <= Math.max(a.y, b.y) + 1e-6;
}
function interiorCross(p1, q1, p2, q2) {
  const o1 = orient(p1, q1, p2), o2 = orient(p1, q1, q2), o3 = orient(p2, q2, p1), o4 = orient(p2, q2, q1);
  if (!(o1 !== o2 && o3 !== o4)) return null;
  const den = (p1.x - q1.x) * (p2.y - q2.y) - (p1.y - q1.y) * (p2.x - q2.x);
  if (Math.abs(den) < 1e-9) return null;
  const t = ((p1.x - p2.x) * (p2.y - q2.y) - (p1.y - p2.y) * (p2.x - q2.x)) / den;
  const u = ((p1.x - p2.x) * (p1.y - q1.y) - (p1.y - p2.y) * (p1.x - q1.x)) / den;
  const hit = { x: p1.x + t * (q1.x - p1.x), y: p1.y + t * (q1.y - p1.y) };
  const margin = 3;
  if (Math.hypot(hit.x - p1.x, hit.y - p1.y) < margin || Math.hypot(hit.x - q1.x, hit.y - q1.y) < margin) return null;
  if (Math.hypot(hit.x - p2.x, hit.y - p2.y) < margin || Math.hypot(hit.x - q2.x, hit.y - q2.y) < margin) return null;
  return hit;
}
function collinearOverlap(p1, q1, p2, q2) {
  const horiz = Math.abs(p1.y - q1.y) < 0.8 && Math.abs(p2.y - q2.y) < 0.8 && Math.abs(p1.y - p2.y) < 0.8;
  const vert = Math.abs(p1.x - q1.x) < 0.8 && Math.abs(p2.x - q2.x) < 0.8 && Math.abs(p1.x - p2.x) < 0.8;
  if (!horiz && !vert) return 0;
  if (horiz) return Math.max(0, Math.min(Math.max(p1.x, q1.x), Math.max(p2.x, q2.x)) - Math.max(Math.min(p1.x, q1.x), Math.min(p2.x, q2.x)));
  return Math.max(0, Math.min(Math.max(p1.y, q1.y), Math.max(p2.y, q2.y)) - Math.max(Math.min(p1.y, q1.y), Math.min(p2.y, q2.y)));
}
function shareEndpoint(a, b) {
  return a.source === b.source || a.source === b.target || a.target === b.source || a.target === b.target;
}

/**
 * Count drawn connector crossings.
 * A crossing is an interior intersection of two segments from different edges.
 * Collinear overlap is a shared bus when the edges share an endpoint; otherwise it is an overlap.
 * Endpoint touches, including a drop meeting its bus, are not crossings.
 */
export function countDrawnCrossings(routes = []) {
  let crossings = 0, shallow = 0, overlaps = 0, sharedBuses = 0;
  for (let i = 0; i < routes.length; i++) {
    for (let j = i + 1; j < routes.length; j++) {
      const A = routes[i].points || [], B = routes[j].points || [];
      for (let s = 1; s < A.length; s++) {
        for (let t = 1; t < B.length; t++) {
          const p1 = A[s - 1], q1 = A[s], p2 = B[t - 1], q2 = B[t];
          const ov = collinearOverlap(p1, q1, p2, q2);
          if (ov > 6) {
            if (shareEndpoint(routes[i], routes[j])) sharedBuses++;
            else overlaps++;
            continue;
          }
          const hit = interiorCross(p1, q1, p2, q2);
          if (!hit) continue;
          crossings++;
          const ang = Math.abs(Math.atan2(q1.y - p1.y, q1.x - p1.x) - Math.atan2(q2.y - p2.y, q2.x - p2.x)) * 180 / Math.PI;
          const folded = Math.min(ang % 180, 180 - (ang % 180));
          if (folded < 75) shallow++;
        }
      }
    }
  }
  return { crossings, shallow, overlaps, sharedBuses };
}

/** A zoom or pan only rescales and shifts routes, so the crossing count stays the same. */
export function crossingsUnchangedByZoom(routes = [], scale = 1.25, dx = 8, dy = -4) {
  if (ENV_WRONG) return false;
  const zoomed = routes.map(route => ({
    ...route,
    points: (route.points || []).map(p => ({ x: p.x * scale + dx, y: p.y * scale + dy })),
  }));
  return countDrawnCrossings(routes).crossings === countDrawnCrossings(zoomed).crossings;
}

/**
 * Mark a semicircular jump on the horizontal line at every crossing of two separate lines.
 * Shared buses meet at endpoints or run together, so they are not crossings and get no jump.
 */
export function insertCrossingHops(routes = [], hop = 7) {
  const jumps = routes.map(() => []);
  if (!ENV_WRONG) {
    for (let i = 0; i < routes.length; i++) {
      for (let j = i + 1; j < routes.length; j++) {
        const A = routes[i].points || [], B = routes[j].points || [];
        for (let s = 1; s < A.length; s++) {
          for (let t = 1; t < B.length; t++) {
            const hit = interiorCross(A[s - 1], A[s], B[t - 1], B[t]);
            if (!hit) continue;
            const aHoriz = Math.abs(A[s - 1].y - A[s].y) < 1e-6;
            const bHoriz = Math.abs(B[t - 1].y - B[t].y) < 1e-6;
            if (aHoriz === bHoriz) continue;
            const horiz = aHoriz ? A : B;
            const seg = aHoriz ? s : t;
            const owner = aHoriz ? i : j;
            const a = horiz[seg - 1], b = horiz[seg];
            const room = Math.min(Math.abs(hit.x - a.x), Math.abs(b.x - hit.x));
            const radius = Math.max(2.5, Math.min(hop, room - 0.75));
            if (room < 3) continue;
            jumps[owner].push({ seg, x: hit.x, y: hit.y, radius });
          }
        }
      }
    }
  }
  return routes.map((route, idx) => ({
    ...route,
    points: (route.points || []).map(p => ({ ...p })),
    jumps: jumps[idx],
    hops: jumps[idx].length,
  }));
}

/** Count jumps attached to routed connectors. */
export function countCrossingJumps(routes = []) {
  return routes.reduce((sum, route) => sum + (route.jumps?.length || route.hops || 0), 0);
}

/** Crossing points of separate lines, used to keep labels off jumps. */
export function listCrossingPoints(routes = []) {
  const hits = [];
  for (let i = 0; i < routes.length; i++) {
    for (let j = i + 1; j < routes.length; j++) {
      const A = routes[i].points || [], B = routes[j].points || [];
      for (let s = 1; s < A.length; s++) {
        for (let t = 1; t < B.length; t++) {
          const hit = interiorCross(A[s - 1], A[s], B[t - 1], B[t]);
          if (hit) hits.push(hit);
        }
      }
    }
  }
  return hits;
}

/** Boxes around crossings and jumps so a label cannot cover the intersection. */
export function crossingAvoidBoxes(routes = [], radius = 12) {
  return listCrossingPoints(routes).map(hit => ({ x: hit.x - radius, y: hit.y - radius, w: radius * 2, h: radius * 2 }));
}

/** Side of a block facing away from the circle centre, so a circular self-loop opens outward. */
function outwardSide(box, center) {
  if (!center || !Number.isFinite(center.x) || !Number.isFinite(center.y)) return 'e';
  const c = boxCenter(box);
  const dx = c.x - center.x, dy = c.y - center.y;
  if (!dx && !dy) return 'e';
  return Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? 'e' : 'w') : (dy >= 0 ? 's' : 'n');
}

/**
 * Self-link on a circular layout: a quadratic loop off the block side facing away from
 * the circle centre. Several self-links rotate around the sides and step further out.
 */
function circularSelfLoop(box, options = {}) {
  const loopIndex = Math.max(0, Math.floor(Number.isFinite(options.selfLoopIndex) ? options.selfLoopIndex : 0));
  const loops = Math.max(loopIndex + 1, Math.floor(Number.isFinite(options.selfLoopCount) ? options.selfLoopCount : 1));
  const primary = outwardSide(box, options.center);
  const order = [primary, ...SELF_LOOP_SIDES.filter(side => side !== primary)];
  const slot = loopIndex % order.length;
  const side = order[slot];
  const tier = Math.floor(loopIndex / order.length);
  const tiers = Math.max(1, Math.floor((loops - 1 - slot) / order.length) + 1);
  const { a, b } = selfLoopSpan(box, side, tier, tiers);
  const depth = 24 + tier * 14;
  const mid = (a + b) / 2;
  if (side === 'e') { const x = box.x + box.w; return [{ x, y: a, side }, { x: x + depth, y: mid }, { x, y: b, side }]; }
  if (side === 'w') { const x = box.x; return [{ x, y: a, side }, { x: x - depth, y: mid }, { x, y: b, side }]; }
  if (side === 's') { const y = box.y + box.h; return [{ x: a, y, side }, { x: mid, y: y + depth }, { x: b, y, side }]; }
  const y = box.y;
  return [{ x: a, y, side }, { x: mid, y: y - depth }, { x: b, y, side }];
}

export function routeEdge(source, target, options = {}) {
  const kind = resolveRouting(options.routing, options.layoutKind);
  if (kind === 'orthogonal' || kind === 'rounded') {
    return routeOrthogonal(source, target, options);
  }
  const aBox = nodeBox(source, options.sourceRadius || 0, options.sourceBox);
  const bBox = nodeBox(target, options.targetRadius || 0, options.targetBox);
  const sameBox = !!(options.sourceBox && options.targetBox && options.sourceBox === options.targetBox);
  const sameSpot = Math.abs((source.x ?? 0) - (target.x ?? 0)) < 1e-6 && Math.abs((source.y ?? 0) - (target.y ?? 0)) < 1e-6;
  if ((sameBox || sameSpot) && aBox.w > 0 && aBox.h > 0) {
    if (options.layoutKind === 'circular' && kind === 'slope') return circularSelfLoop(aBox, options);
    return selfLoopOrthogonal(aBox, options.selfLoopIndex, options.selfLoopCount);
  }
  if (kind === 'straight') {
    const radiusA = options.sourceRadius || 0, radiusB = options.targetRadius || 0;
    let a = rimPoint(source, target, radiusA);
    let b = rimPoint(target, source, radiusB);
    const lane = laneShift(options);
    if (lane) {
      const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
      const ox = (-dy / len) * lane, oy = (dx / len) * lane;
      a = shiftRim(source, a, radiusA, ox, oy);
      b = shiftRim(target, b, radiusB, ox, oy);
    }
    return [a, b];
  }
  if (options.layoutKind === 'circular' && kind === 'slope') return routeCircularCurve(source, target, options);
  return routeSlope(source, target, options);
}

/** Curve a circular connector away from the middle of the circle. Several links between
 * the same blocks share the port and fan out as nested arcs, each bowing further out. */
function routeCircularCurve(source, target, options = {}) {
  const aBox = nodeBox(source, options.sourceRadius || 0, options.sourceBox);
  const bBox = nodeBox(target, options.targetRadius || 0, options.targetBox);
  const a = rectPort(aBox, boxCenter(bBox));
  const b = rectPort(bBox, boxCenter(aBox));
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
  const gap = Number.isFinite(options.laneGap) ? options.laneGap : 8;
  const rank = Number.isFinite(options.laneRank) ? Math.max(0, options.laneRank) : 0;
  const bow = Math.min(90, len * 0.38) + rank * gap * 1.5;
  const left = { x: mx - (dy / len) * bow, y: my + (dx / len) * bow };
  const right = { x: mx + (dy / len) * bow, y: my - (dx / len) * bow };
  const center = options.center || { x: (source.x + target.x) / 2, y: (source.y + target.y) / 2 };
  const control = Math.hypot(left.x - center.x, left.y - center.y) >= Math.hypot(right.x - center.x, right.y - center.y) ? left : right;
  return [a, control, b];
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
