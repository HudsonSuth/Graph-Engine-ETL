// Bundle layout connectors: parallel links between the same two blocks slide onto separate
// lanes instead of drawing on top of each other, and a self-link loops off its block instead
// of collapsing into the bundle. Hyperbolic auto routing inherits the straight-lane treatment.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bundledViewportPaths } from '../explore/shared/bundling.js';
import { routeEdge, resolveRouting, portLaneSlide } from '../explore/shared/routing.js';

const center = box => ({ x: box.x + box.w / 2, y: box.y + box.h / 2 });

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

function lanes(count) {
  return Array.from({ length: count }, (_, i) => i - (count - 1) / 2);
}

function onBoundary(point, box, slack = 1.0) {
  const inX = point.x >= box.x - slack && point.x <= box.x + box.w + slack;
  const inY = point.y >= box.y - slack && point.y <= box.y + box.h + slack;
  const gap = Math.min(Math.abs(point.x - box.x), Math.abs(point.x - (box.x + box.w)), Math.abs(point.y - box.y), Math.abs(point.y - (box.y + box.h)));
  return inX && inY && gap <= slack;
}

test('parallel bundle links fan onto separate lanes', () => {
  const edges = [
    { id: 'a', x1: 20, y1: 60, x2: 240, y2: 40, lane: -0.5 },
    { id: 'b', x1: 20, y1: 60, x2: 240, y2: 40, lane: 0.5 },
  ];
  const paths = bundledViewportPaths(edges);
  const [pa, pb] = [paths.get('a'), paths.get('b')];
  assert.equal(pa.length, 3, 'lane connectors are simple arcs');
  const gap = polylineDistance(pa, pb);
  assert.ok(gap > 2.5, `parallel bundle lanes are ${gap.toFixed(2)}px apart`);
  assert.ok(Math.hypot(pa[0].x - pb[0].x, pa[0].y - pb[0].y) > 2, 'lanes leave the source block at separate points');
  assert.ok(Math.hypot(pa[2].x - pb[2].x, pa[2].y - pb[2].y) > 2, 'lanes reach the target block at separate points');
  // Each lane keeps to its own side of the shared chord, so the arcs cannot cross.
  const side = (points, from, to) => Math.sign((to.x - from.x) * (points[1].y - from.y) - (to.y - from.y) * (points[1].x - from.x));
  const chord = { x: 20, y: 60 }, chordEnd = { x: 240, y: 40 };
  assert.equal(side(pa, chord, chordEnd), -1, 'the first lane bows to one side');
  assert.equal(side(pb, chord, chordEnd), 1, 'the second lane bows to the other side');
});

test('three parallel bundle links stay pairwise apart', () => {
  const edges = [-1, 0, 1].map((lane, i) => ({ id: `p${i}`, x1: 10, y1: 30, x2: 300, y2: 90, lane }));
  const paths = bundledViewportPaths(edges);
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) {
    const gap = polylineDistance(paths.get(`p${i}`), paths.get(`p${j}`));
    assert.ok(gap > 2.5, `bundle lanes ${i} and ${j} are ${gap.toFixed(2)}px apart`);
  }
});

test('a lone bundle link keeps the shared hub path', () => {
  const plain = { id: 'a', x1: 0, y1: 40, x2: 120, y2: 0 };
  const loned = { ...plain, lane: 0 };
  const [base] = [...bundledViewportPaths([plain]).values()];
  const [withLane] = [...bundledViewportPaths([loned]).values()];
  assert.deepEqual(withLane, base, 'lane 0 does not move a lone connector');
});

test('bundle layout auto routing stays orthogonal for ordinary links', () => {
  assert.equal(resolveRouting('auto', 'bundle'), 'orthogonal');
  assert.equal(resolveRouting('auto', 'hyperbolic'), 'straight');
});

test('a bundle self-link loops off its block instead of collapsing', () => {
  const box = { x: 100, y: 100, w: 64, h: 28 };
  const c = center(box);
  const points = routeEdge(c, c, { routing: 'auto', layoutKind: 'bundle', sourceBox: box, targetBox: box, sourceRadius: 20, targetRadius: 20 });
  assert.ok(points.length >= 4, `self-link draws a loop with ${points.length} points`);
  assert.equal(onBoundary(points[0], box), true, 'loop starts on the block');
  assert.equal(onBoundary(points[points.length - 1], box), true, 'loop ends on the block');
  const spots = new Set(points.map(p => `${Math.round(p.x)},${Math.round(p.y)}`));
  assert.ok(spots.size >= 3, 'the loop is not a single collapsed point');
  // The loop leaves the block: some point sits strictly outside it.
  const outside = points.some(p => p.x < box.x - 0.5 || p.x > box.x + box.w + 0.5 || p.y < box.y - 0.5 || p.y > box.y + box.h + 0.5);
  assert.equal(outside, true, 'the loop swings outside the block');
});

test('hyperbolic self-links loop off their block with auto routing', () => {
  const box = { x: 200, y: 140, w: 56, h: 24 };
  const c = center(box);
  const first = routeEdge(c, c, { routing: 'auto', layoutKind: 'hyperbolic', sourceBox: box, targetBox: box, sourceRadius: 20, targetRadius: 20, selfLoopIndex: 0, selfLoopCount: 2 });
  const second = routeEdge(c, c, { routing: 'auto', layoutKind: 'hyperbolic', sourceBox: box, targetBox: box, sourceRadius: 20, targetRadius: 20, selfLoopIndex: 1, selfLoopCount: 2 });
  for (const points of [first, second]) {
    assert.ok(points.length >= 4, `hyperbolic self-link draws a loop with ${points.length} points`);
    assert.equal(onBoundary(points[0], box), true, 'loop starts on the block');
    assert.equal(onBoundary(points[points.length - 1], box), true, 'loop ends on the block');
  }
  const gap = polylineDistance(first, second);
  assert.ok(gap > 1.5, `the two hyperbolic loops are ${gap.toFixed(2)}px apart`);
});

test('a lane port slides along its block side by the tangential lane offset', () => {
  const block = { x: 100, y: 100, w: 60, h: 24 };
  const north = { x: 130, y: 100, side: 'n' };
  // A vertical chord: the whole lane offset is tangential to the north side.
  const slid = portLaneSlide(block, north, 0, 40, 0.5);
  assert.equal(slid.x, north.x - 4, 'lane +0.5 slides the port sideways by 4px');
  assert.equal(slid.y, north.y, 'the slide stays on the side');
  const other = portLaneSlide(block, north, 0, 40, -0.5);
  assert.equal(other.x, north.x + 4, 'the opposite lane slides the other way');
  // A horizontal chord on a north port: the lane offset is normal to the side, so no slide.
  assert.deepEqual(portLaneSlide(block, north, 40, 0, 0.5), north, 'no tangential part means no slide');
  // An east port with a rightward chord slides down (the chord normal points down in screen space).
  const east = { x: 160, y: 112, side: 'e' };
  const slidEast = portLaneSlide(block, east, 40, 0, 1);
  assert.equal(slidEast.y, east.y + 8, 'east ports slide vertically');
  assert.equal(slidEast.x, east.x, 'east ports keep their x');
  assert.deepEqual(portLaneSlide(block, north, 0, 40, 0), north, 'lane 0 does not move the port');
});

test('a lane port never slides off its block side', () => {
  const block = { x: 100, y: 100, w: 60, h: 24 };
  const north = { x: 130, y: 100, side: 'n' };
  const slid = portLaneSlide(block, north, 0, 40, 6);
  assert.ok(slid.x >= block.x + 6 && slid.x <= block.x + block.w - 6, `the port stays inside the side: ${slid.x}`);
  assert.notEqual(slid.x, north.x + 48, 'a huge lane is clamped, not pushed past the corner');
});
