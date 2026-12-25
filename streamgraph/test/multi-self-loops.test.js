// Several links from a node back to itself get separate loops instead of drawing on top of each other.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { routeEdge, routeIsOrthogonal } from '../explore/shared/routing.js';
import { buildContainmentForest } from '../explore/shared/container-nodes.js';
import { routeNestedEdges } from '../explore/shared/nested-layout.js';

const box = { x: 20, y: 40, w: 40, h: 18 };
const center = b => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });

function onBoundary(point, b, slack = 1e-4) {
  const inX = point.x >= b.x - slack && point.x <= b.x + b.w + slack;
  const inY = point.y >= b.y - slack && point.y <= b.y + b.h + slack;
  const gap = Math.min(Math.abs(point.x - b.x), Math.abs(point.x - (b.x + b.w)), Math.abs(point.y - b.y), Math.abs(point.y - (b.y + b.h)));
  return inX && inY && gap <= slack;
}

function sideOf(point, b) {
  return [['n', Math.abs(point.y - b.y)], ['s', Math.abs(point.y - (b.y + b.h))], ['w', Math.abs(point.x - b.x)], ['e', Math.abs(point.x - (b.x + b.w))]]
    .sort((a, c) => a[1] - c[1])[0][0];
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

function circularLoops(count, b = box, centerPoint = { x: 60, y: 30 }) {
  return Array.from({ length: count }, (_, i) => routeEdge(center(b), center(b), {
    routing: 'auto', layoutKind: 'circular', sourceBox: b, targetBox: b, sourceRadius: 20, targetRadius: 20,
    center: centerPoint, selfLoopIndex: i, selfLoopCount: count,
  }));
}

function ordinaryLoops(count, b = box) {
  return Array.from({ length: count }, (_, i) => routeEdge(center(b), center(b), {
    routing: 'auto', layoutKind: 'hierarchy', sourceBox: b, targetBox: b, selfLoopIndex: i, selfLoopCount: count,
  }));
}

function nestedFixture() {
  const node = (id, parent) => ({ id, type: 'X', label: id, properties: parent ? { parent } : {} });
  const nodes = [node('A'), node('b1', 'A'), node('b2', 'A')];
  const forest = buildContainmentForest(nodes, []);
  const members = { A: { x: 12, y: 8, w: 24, h: 14 }, b1: { x: 30, y: 60, w: 40, h: 18 }, b2: { x: 110, y: 60, w: 40, h: 18 } };
  const boxes = [{ id: 'A', x: 0, y: 0, w: 200, h: 130 }];
  const obstacles = [members.b1, members.b2];
  return { forest, members, boxes, obstacles };
}

function nestedLoops(count) {
  const { forest, members, boxes, obstacles } = nestedFixture();
  const b = members.b1, c = center(b);
  const requests = Array.from({ length: count }, (_, i) => ({
    source: { x: c.x, y: c.y }, target: { x: c.x, y: c.y },
    options: { forest, boxes, obstacles, sourceId: 'b1', targetId: 'b1', sourceBox: b, targetBox: b, routing: 'auto', layoutKind: 'hierarchy', selfLoopIndex: i, selfLoopCount: count },
  }));
  return { b, box: boxes[0], routes: routeNestedEdges(requests, { boxes }) };
}

test('ordinary self-links on one node take separate sides', () => {
  const routes = ordinaryLoops(2);
  for (const points of routes) {
    assert.equal(routeIsOrthogonal(points), true, `orthogonal: ${JSON.stringify(points)}`);
    assert.equal(onBoundary(points[0], box), true, 'starts on the block');
    assert.equal(onBoundary(points[points.length - 1], box), true, 'ends on the block');
    assert.equal(sideOf(points[0], box), sideOf(points[points.length - 1], box), 'loop uses one block side');
  }
  assert.notEqual(sideOf(routes[0][0], box), sideOf(routes[1][0], box), 'two loops use different sides');
  assert.equal(sharedLength(routes[0], routes[1]), 0, 'loops share no drawn segment');
});

test('five ordinary self-links on one node stay separate', () => {
  const routes = ordinaryLoops(5);
  routes.forEach((points, i) => {
    assert.equal(routeIsOrthogonal(points), true, `loop ${i} orthogonal`);
    assert.equal(onBoundary(points[0], box) && onBoundary(points[points.length - 1], box), true, `loop ${i} touches the block`);
  });
  for (let i = 0; i < routes.length; i++) for (let j = i + 1; j < routes.length; j++) {
    assert.equal(sharedLength(routes[i], routes[j]), 0, `loops ${i} and ${j} share no drawn segment`);
  }
  const firstSide = sideOf(routes[0][0], box);
  assert.equal(sideOf(routes[4][0], box), firstSide, 'fifth loop returns to the first side');
  assert.notDeepEqual(routes[0], routes[4], 'fifth loop sits apart from the first on that side');
});

test('nested self-links on one node loop off different sides inside the container', () => {
  const { b, box: container, routes } = nestedLoops(2);
  for (const points of routes) {
    assert.equal(routeIsOrthogonal(points), true, `orthogonal: ${JSON.stringify(points)}`);
    assert.equal(onBoundary(points[0], b) && onBoundary(points[points.length - 1], b), true, 'loop touches its block');
    for (const p of points) {
      assert.equal(p.x >= container.x && p.x <= container.x + container.w && p.y >= container.y && p.y <= container.y + container.h, true, `loop stays inside its container: ${JSON.stringify(p)}`);
    }
  }
  assert.notEqual(sideOf(routes[0][0], b), sideOf(routes[1][0], b), 'loops use different block sides');
  assert.equal(sharedLength(routes[0], routes[1]), 0, 'loops share no drawn segment');
});

test('five nested self-links on one node all stay separate and inside the container', () => {
  const { b, box: container, routes } = nestedLoops(5);
  routes.forEach((points, i) => {
    assert.equal(routeIsOrthogonal(points), true, `loop ${i} orthogonal`);
    assert.equal(onBoundary(points[0], b) && onBoundary(points[points.length - 1], b), true, `loop ${i} touches its block`);
    for (const p of points) {
      assert.equal(p.x >= container.x && p.x <= container.x + container.w && p.y >= container.y && p.y <= container.y + container.h, true, `loop ${i} stays inside its container`);
    }
  });
  for (let i = 0; i < routes.length; i++) for (let j = i + 1; j < routes.length; j++) {
    assert.equal(sharedLength(routes[i], routes[j]), 0, `loops ${i} and ${j} share no drawn segment`);
  }
});

test('circular self-links loop off the side facing away from the circle centre', () => {
  const [route] = circularLoops(1);
  assert.equal(route.length, 3, 'circular self-links stay quadratic curves');
  assert.equal(onBoundary(route[0], box) && onBoundary(route[2], box), true, 'loop touches its block');
  assert.equal(sideOf(route[0], box), sideOf(route[2], box), 'loop uses one block side');
  assert.equal(sideOf(route[0], box), 'w', 'the loop opens away from the circle centre');
  for (const p of quadSamples(route)) {
    const strictlyInside = p.x > box.x + 0.05 && p.x < box.x + box.w - 0.05 && p.y > box.y + 0.05 && p.y < box.y + box.h - 0.05;
    assert.equal(strictlyInside, false, `loop stays off the block interior: ${JSON.stringify(p)}`);
  }
});

test('five circular self-links on one node fan around the block', () => {
  const routes = circularLoops(5);
  routes.forEach((points, i) => {
    assert.equal(points.length, 3, `loop ${i} stays a quadratic curve`);
    assert.equal(onBoundary(points[0], box) && onBoundary(points[2], box), true, `loop ${i} touches its block`);
    assert.equal(sideOf(points[0], box), sideOf(points[2], box), `loop ${i} uses one block side`);
  });
  const sides = routes.map(points => sideOf(points[0], box));
  assert.equal(new Set(sides).size, 4, `loops use all four block sides: ${sides.join(',')}`);
  assert.equal(sides[0], sides[4], 'fifth loop returns to the first side');
  const samples = routes.map(points => quadSamples(points));
  for (let i = 0; i < routes.length; i++) for (let j = i + 1; j < routes.length; j++) {
    const gap = polylineDistance(samples[i], samples[j]);
    assert.ok(gap > 1.5, `circular loops ${i} and ${j} are ${gap.toFixed(2)}px apart`);
  }
});

test('straight and slope self-links loop off their block instead of collapsing', () => {
  for (const routing of ['straight', 'slope']) {
    const routes = Array.from({ length: 2 }, (_, i) => routeEdge(center(box), center(box), {
      routing, layoutKind: 'force', sourceBox: box, targetBox: box, sourceRadius: 20, targetRadius: 20,
      selfLoopIndex: i, selfLoopCount: 2,
    }));
    routes.forEach((points, i) => {
      assert.equal(routeIsOrthogonal(points), true, `${routing} loop ${i} orthogonal`);
      assert.equal(onBoundary(points[0], box) && onBoundary(points[points.length - 1], box), true, `${routing} loop ${i} touches its block`);
    });
    assert.notEqual(sideOf(routes[0][0], box), sideOf(routes[1][0], box), `${routing} loops use different sides`);
    assert.equal(sharedLength(routes[0], routes[1]), 0, `${routing} loops share no drawn segment`);
  }
});
