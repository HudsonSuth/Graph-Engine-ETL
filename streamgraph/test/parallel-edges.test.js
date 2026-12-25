// Parallel links between the same two blocks route on separate lanes instead of drawing
// on top of each other.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routeEdge, routeIsOrthogonal } from '../explore/shared/routing.js';
import { buildContainmentForest } from '../explore/shared/container-nodes.js';
import { routeNestedEdges } from '../explore/shared/nested-layout.js';

const center = box => ({ x: box.x + box.w / 2, y: box.y + box.h / 2 });

function onBoundary(point, box, slack = 1e-4) {
  const inX = point.x >= box.x - slack && point.x <= box.x + box.w + slack;
  const inY = point.y >= box.y - slack && point.y <= box.y + box.h + slack;
  const gap = Math.min(Math.abs(point.x - box.x), Math.abs(point.x - (box.x + box.w)), Math.abs(point.y - box.y), Math.abs(point.y - (box.y + box.h)));
  return inX && inY && gap <= slack;
}

function segments(points) {
  const out = [];
  for (let i = 1; i < points.length; i++) out.push([points[i - 1], points[i]]);
  return out;
}

/** Positive-length collinear overlap between two orthogonal polylines. */
function sharedLength(a, b) {
  let total = 0;
  for (const [p, q] of segments(a)) for (const [u, v] of segments(b)) {
    const aHoriz = Math.abs(p.y - q.y) < 1e-4, bHoriz = Math.abs(u.y - v.y) < 1e-4;
    if (aHoriz !== bHoriz) continue;
    if (aHoriz) {
      if (Math.abs(p.y - u.y) > 0.5) continue;
      const overlap = Math.min(Math.max(p.x, q.x), Math.max(u.x, v.x)) - Math.max(Math.min(p.x, q.x), Math.min(u.x, v.x));
      if (overlap > 0.5) total += overlap;
    } else {
      if (Math.abs(p.x - u.x) > 0.5) continue;
      const overlap = Math.min(Math.max(p.y, q.y), Math.max(u.y, v.y)) - Math.max(Math.min(p.y, q.y), Math.min(u.y, v.y));
      if (overlap > 0.5) total += overlap;
    }
  }
  return total;
}

function routePair(a, b, lanes) {
  const base = { routing: 'auto', layoutKind: 'hierarchy', sourceBox: a, targetBox: b, sourceRadius: Math.max(a.w, a.h) / 2, targetRadius: Math.max(b.w, b.h) / 2 };
  return lanes.map(lane => routeEdge(center(a), center(b), { ...base, lane }));
}

test('parallel links on a vertical bus split into separate lanes', () => {
  const a = { x: 0, y: 0, w: 60, h: 24 }, b = { x: 200, y: 140, w: 60, h: 24 };
  const routes = routePair(a, b, [-0.5, 0.5]);
  for (const points of routes) {
    assert.equal(routeIsOrthogonal(points), true, `orthogonal: ${JSON.stringify(points)}`);
    assert.equal(onBoundary(points[0], a), true, 'starts on the source block');
    assert.equal(onBoundary(points[points.length - 1], b), true, 'ends on the target block');
  }
  assert.notDeepEqual(routes[0], routes[1]);
  assert.equal(sharedLength(routes[0], routes[1]), 0, 'parallel links share no drawn segment');
  // The horizontal bus runs at two separate heights, 8px apart.
  const busY = points => {
    const long = segments(points).filter(([p, q]) => Math.abs(p.y - q.y) < 1e-4 && Math.abs(p.x - q.x) > 20);
    return long.length ? long[0][0].y : null;
  };
  const y0 = busY(routes[0]), y1 = busY(routes[1]);
  assert.ok(y0 !== null && y1 !== null, `both routes have a bus run: ${JSON.stringify(routes)}`);
  assert.ok(Math.abs(Math.abs(y0 - y1) - 8) < 0.01, `bus lanes are 8px apart: ${y0} vs ${y1}`);
});

test('parallel links on a horizontal bus split into separate lanes', () => {
  const a = { x: 0, y: 100, w: 60, h: 24 }, b = { x: 260, y: 130, w: 60, h: 24 };
  const routes = routePair(a, b, [-0.5, 0.5]);
  for (const points of routes) {
    assert.equal(routeIsOrthogonal(points), true, `orthogonal: ${JSON.stringify(points)}`);
    assert.equal(onBoundary(points[0], a), true, 'starts on the source block');
    assert.equal(onBoundary(points[points.length - 1], b), true, 'ends on the target block');
  }
  assert.equal(sharedLength(routes[0], routes[1]), 0, 'parallel links share no drawn segment');
  const busX = points => {
    const long = segments(points).filter(([p, q]) => Math.abs(p.x - q.x) < 1e-4 && Math.abs(p.y - q.y) > 20);
    return long.length ? long[0][0].x : null;
  };
  const x0 = busX(routes[0]), x1 = busX(routes[1]);
  assert.ok(x0 !== null && x1 !== null, 'both routes have a bus run');
  assert.ok(Math.abs(Math.abs(x0 - x1) - 8) < 0.01, `bus lanes are 8px apart: ${x0} vs ${x1}`);
});

test('three parallel links keep distinct attachment points and lanes', () => {
  const a = { x: 0, y: 0, w: 60, h: 24 }, b = { x: 180, y: 140, w: 60, h: 24 };
  const routes = routePair(a, b, [-1, 0, 1]);
  routes.forEach((points, i) => assert.equal(routeIsOrthogonal(points), true, `route ${i} orthogonal`));
  for (let i = 0; i < routes.length; i++) for (let j = i + 1; j < routes.length; j++) {
    assert.equal(sharedLength(routes[i], routes[j]), 0, `routes ${i} and ${j} do not overlap`);
  }
  const starts = routes.map(points => points[0].x).sort((x, y) => x - y);
  assert.deepEqual(starts.map(x => Math.round(x * 100) / 100), [22, 30, 38], 'source attachments are 8px apart');
});

function segmentDistance(p, q, u, v) {
  const cross = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  const d1 = cross(p, q, u), d2 = cross(p, q, v), d3 = cross(u, v, p), d4 = cross(u, v, q);
  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return 0;
  const pointDist = (a, b, c) => {
    const dx = c.x - b.x, dy = c.y - b.y, len = dx * dx + dy * dy || 1;
    const t = Math.max(0, Math.min(1, ((a.x - b.x) * dx + (a.y - b.y) * dy) / len));
    return Math.hypot(a.x - (b.x + dx * t), a.y - (b.y + dy * t));
  };
  return Math.min(pointDist(p, u, v), pointDist(q, u, v), pointDist(u, p, q), pointDist(v, p, q));
}

function polylineDistance(a, b) {
  let min = Infinity;
  for (let i = 1; i < a.length; i++) for (let j = 1; j < b.length; j++) {
    min = Math.min(min, segmentDistance(a[i - 1], a[i], b[j - 1], b[j]));
  }
  return min;
}

function quadSamples([a, c, b], n = 64) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, u = 1 - t;
    out.push({ x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y });
  }
  return out;
}

function innerCurve(points, n = 64) {
  const samples = quadSamples(points, n);
  return samples.slice(Math.round(0.2 * n), Math.round(0.8 * n) + 1);
}

function rimOn(point, centerPoint, radius, slack = 0.05) {
  return Math.abs(Math.hypot(point.x - centerPoint.x, point.y - centerPoint.y) - radius) <= slack;
}

function lanes(count) {
  return Array.from({ length: count }, (_, i) => ({ lane: i - (count - 1) / 2, laneRank: i }));
}

function nestedFixture() {
  const node = (id, parent) => ({ id, type: 'X', label: id, properties: parent ? { parent } : {} });
  const nodes = [node('A'), node('C'), node('a1', 'A'), node('a2', 'A'), node('c1', 'C')];
  const forest = buildContainmentForest(nodes, []);
  const members = {
    A: { x: 12, y: 8, w: 24, h: 14 }, C: { x: 232, y: 8, w: 24, h: 14 },
    a1: { x: 24, y: 60, w: 40, h: 18 }, a2: { x: 24, y: 100, w: 40, h: 18 }, c1: { x: 250, y: 60, w: 40, h: 18 },
  };
  const boxes = [{ id: 'A', x: 0, y: 0, w: 120, h: 160 }, { id: 'C', x: 220, y: 0, w: 120, h: 160 }];
  const obstacles = [members.a1, members.a2, members.c1];
  const request = (s, t, lane, rank = 0) => ({
    source: { x: members[s].x + members[s].w / 2, y: members[s].y + members[s].h / 2 },
    target: { x: members[t].x + members[t].w / 2, y: members[t].y + members[t].h / 2 },
    options: { forest, boxes, obstacles, sourceId: s, targetId: t, sourceBox: members[s], targetBox: members[t], routing: 'auto', layoutKind: 'hierarchy', lane, laneRank: rank },
  });
  return { boxes, request };
}

test('parallel nested links across containers come out of and into separate ports', () => {
  const { boxes, request } = nestedFixture();
  const routes = routeNestedEdges([request('a1', 'c1', -0.5, 0), request('a1', 'c1', 0.5, 1)], { boxes });
  for (const points of routes) assert.equal(routeIsOrthogonal(points), true, `orthogonal: ${JSON.stringify(points)}`);
  assert.equal(sharedLength(routes[0], routes[1]), 0, 'parallel nested links share no drawn segment');
  assert.notDeepEqual(routes[0][0], routes[1][0], 'separate attachment points on the shared source block');
  assert.notDeepEqual(routes[0][routes[0].length - 1], routes[1][routes[1].length - 1], 'separate attachment points on the shared target block');
});

test('parallel nested links inside one container get separate lanes and ports', () => {
  const { boxes, request } = nestedFixture();
  const routes = routeNestedEdges([request('a1', 'a2', -0.5, 0), request('a1', 'a2', 0.5, 1)], { boxes });
  for (const points of routes) assert.equal(routeIsOrthogonal(points), true, `orthogonal: ${JSON.stringify(points)}`);
  assert.equal(sharedLength(routes[0], routes[1]), 0, 'parallel same-container links share no drawn segment');
  assert.equal(Math.abs(routes[0][0].x - routes[1][0].x) > 0.5 || Math.abs(routes[0][0].y - routes[1][0].y) > 0.5, true, 'separate source ports');
});

test('parallel nested links entering one container side keep separate approach corridors', () => {
  // Two stacked containers: three links from a2 in the lower box to c1 in the upper box
  // all approach the upper box bottom side, so they must not share one horizontal corridor.
  const node = (id, parent) => ({ id, type: 'X', label: id, properties: parent ? { parent } : {} });
  const forest = buildContainmentForest([node('A'), node('C'), node('a2', 'A'), node('c1', 'C')], []);
  const a2 = { x: 289, y: 636, w: 47, h: 37 }, c1 = { x: 204, y: 126, w: 47, h: 37 };
  const boxes = [{ id: 'A', x: 141, y: 486, w: 214, h: 302 }, { id: 'C', x: 184, y: -26, w: 214, h: 302 }];
  const request = (lane, rank) => ({
    source: { x: a2.x + a2.w / 2, y: a2.y + a2.h / 2 },
    target: { x: c1.x + c1.w / 2, y: c1.y + c1.h / 2 },
    options: { forest, boxes, obstacles: [a2, c1], sourceId: 'a2', targetId: 'c1', sourceBox: a2, targetBox: c1, routing: 'auto', layoutKind: 'force', lane, laneRank: rank },
  });
  const routes = routeNestedEdges([request(-1, 0), request(0, 1), request(1, 2)], { boxes });
  routes.forEach((points, i) => assert.equal(routeIsOrthogonal(points), true, `route ${i} orthogonal`));
  for (let i = 0; i < routes.length; i++) for (let j = i + 1; j < routes.length; j++) {
    assert.equal(sharedLength(routes[i], routes[j]), 0, `routes ${i} and ${j} share no drawn segment`);
  }
  const ends = routes.map(points => Math.round(points[points.length - 1].x * 100) / 100);
  assert.equal(new Set(ends).size, 3, `links end at separate points on the shared target block: ${ends}`);
});

test('parallel links on a circular layout fan into separate arcs', () => {
  const a = { x: 40, y: 20, w: 44, h: 20 }, b = { x: 180, y: 120, w: 44, h: 20 };
  const centerPoint = { x: 110, y: 80 };
  const base = { routing: 'auto', layoutKind: 'circular', sourceBox: a, targetBox: b, sourceRadius: 22, targetRadius: 22, center: centerPoint };
  const routes = lanes(3).map(opts => routeEdge(center(a), center(b), { ...base, ...opts }));
  for (const points of routes) {
    assert.equal(points.length, 3, 'circular connectors stay quadratic curves');
    assert.equal(onBoundary(points[0], a), true, 'starts on the source block');
    assert.equal(onBoundary(points[2], b), true, 'ends on the target block');
  }
  assert.deepEqual(routes[0][0], routes[1][0], 'parallel arcs share the source port');
  assert.deepEqual(routes[0][2], routes[1][2], 'parallel arcs share the target port');
  const chordMid = { x: (routes[0][0].x + routes[0][2].x) / 2, y: (routes[0][0].y + routes[0][2].y) / 2 };
  const chordDist = Math.hypot(chordMid.x - centerPoint.x, chordMid.y - centerPoint.y);
  for (const points of routes) {
    const control = points[1];
    assert.ok(Math.hypot(control.x - centerPoint.x, control.y - centerPoint.y) > chordDist + 2, 'arc bows away from the circle middle');
  }
  assert.notDeepEqual(routes[0][1], routes[1][1]);
  assert.notDeepEqual(routes[1][1], routes[2][1]);
  for (let i = 0; i < routes.length; i++) for (let j = i + 1; j < routes.length; j++) {
    const gap = polylineDistance(innerCurve(routes[i]), innerCurve(routes[j]));
    assert.ok(gap > 2.5, `parallel circular arcs ${i} and ${j} are ${gap.toFixed(2)}px apart`);
  }
});

test('parallel links across a circle diameter bow to the same side', () => {
  const a = { x: 0, y: 70, w: 44, h: 20 }, b = { x: 220, y: 70, w: 44, h: 20 };
  const centerPoint = { x: 132, y: 80 };
  const base = { routing: 'auto', layoutKind: 'circular', sourceBox: a, targetBox: b, sourceRadius: 22, targetRadius: 22, center: centerPoint };
  const routes = lanes(2).map(opts => routeEdge(center(a), center(b), { ...base, ...opts }));
  const sideA = Math.sign(routes[0][1].y - centerPoint.y), sideB = Math.sign(routes[1][1].y - centerPoint.y);
  assert.notEqual(sideA, 0, 'first arc bows off the diameter');
  assert.equal(sideA, sideB, 'both parallel arcs bow to the same side of the diameter');
  const gap = polylineDistance(innerCurve(routes[0]), innerCurve(routes[1]));
  assert.ok(gap > 2.5, `diameter arcs are ${gap.toFixed(2)}px apart`);
  assert.equal(routes[0][0].x, a.x + a.w, 'starts on the source block edge');
  assert.equal(routes[0][2].x, b.x, 'ends on the target block edge');
});

test('parallel straight and slope links split into separate lanes', () => {
  const a = { x: 40, y: 20, w: 44, h: 20 }, b = { x: 180, y: 120, w: 44, h: 20 };
  const ca = center(a), cb = center(b), radius = 22;
  const straight = lanes(3).map(opts => routeEdge(ca, cb, { routing: 'straight', layoutKind: 'hyperbolic', sourceRadius: radius, targetRadius: radius, ...opts }));
  for (const points of straight) {
    assert.equal(points.length, 2, 'straight links stay straight');
    assert.equal(rimOn(points[0], ca, radius), true, 'straight link starts on the source rim');
    assert.equal(rimOn(points[1], cb, radius), true, 'straight link ends on the target rim');
  }
  for (let i = 0; i < straight.length; i++) for (let j = i + 1; j < straight.length; j++) {
    const gap = polylineDistance(straight[i], straight[j]);
    assert.ok(gap > 1.5, `straight lanes ${i} and ${j} are ${gap.toFixed(2)}px apart`);
  }
  const slope = lanes(3).map(opts => routeEdge(ca, cb, { routing: 'slope', layoutKind: 'hierarchy', orientation: 'down', sourceRadius: radius, targetRadius: radius, ...opts }));
  for (const points of slope) {
    assert.equal(points.length, 4, 'hierarchy slope keeps its stubs and diagonal');
    assert.equal(rimOn(points[0], ca, radius), true, 'slope link starts on the source rim');
    assert.equal(rimOn(points[points.length - 1], cb, radius), true, 'slope link ends on the target rim');
  }
  for (let i = 0; i < slope.length; i++) for (let j = i + 1; j < slope.length; j++) {
    const gap = polylineDistance(slope[i], slope[j]);
    assert.ok(gap > 1.5, `slope lanes ${i} and ${j} are ${gap.toFixed(2)}px apart`);
  }
});
