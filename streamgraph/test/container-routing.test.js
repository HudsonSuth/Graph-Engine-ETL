// Container-aware orthogonal routing: edges leave and enter containers through spread ports,
// stay inside the container they belong to, and keep clear of sibling blocks and unrelated
// boxes. Ordinary routing stays in place when no boundary has to be crossed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildContainmentForest, containerBoxes } from '../explore/shared/container-nodes.js';
import { nestedLayout } from '../explore/shared/nested-layout.js';
import { routeIsOrthogonal, routeEdge } from '../explore/shared/routing.js';
import { routeNestedEdge, routeNestedEdges } from '../explore/shared/nested-layout.js';
import { NODE_PORT_GAP, PORT_GAP, assignContainerPorts, planContainerRoute, routeContainerEdge, segmentCrossesBoxInterior } from '../explore/shared/container-routing.js';

const EPS = 1e-4;
const node = (id, parent) => ({ id, type: 'X', label: id, properties: parent ? { parent } : {} });

// Fixture: P is the top-level container. A and D sit inside P, E sits outside P.
// Every container node also has its own block inside its box (where the node is drawn).
const NODES = [
  node('P'), node('A', 'P'), node('D', 'P'), node('E'),
  node('a1', 'A'), node('a2', 'A'), node('a3', 'A'), node('d1', 'D'), node('e1', 'E'),
];
const BLOCKS = {
  P: { x: 8, y: 6, w: 24, h: 14 },
  A: { x: 28, y: 44, w: 24, h: 14 },
  D: { x: 188, y: 44, w: 24, h: 14 },
  E: { x: 388, y: 44, w: 24, h: 14 },
  a1: { x: 35, y: 82, w: 30, h: 16 },
  a2: { x: 35, y: 112, w: 30, h: 16 },
  a3: { x: 100, y: 82, w: 30, h: 16 },
  d1: { x: 215, y: 112, w: 40, h: 16 },
  e1: { x: 415, y: 112, w: 40, h: 16 },
};
const BOXES = [
  { id: 'P', x: 0, y: 0, w: 320, h: 240 },
  { id: 'A', x: 20, y: 20, w: 120, h: 140 },
  { id: 'D', x: 180, y: 20, w: 110, h: 140 },
  { id: 'E', x: 380, y: 20, w: 110, h: 140 },
];
const FOREST = buildContainmentForest(NODES, []);
const OBSTACLES = Object.values(BLOCKS);
const center = box => ({ x: box.x + box.w / 2, y: box.y + box.h / 2 });
const inflate = (box, pad) => ({ x: box.x - pad, y: box.y - pad, w: box.w + pad * 2, h: box.h + pad * 2 });
const boxOf = id => BOXES.find(box => box.id === id);

function plan(sourceId, targetId, extra = {}) {
  return planContainerRoute(center(BLOCKS[sourceId]), center(BLOCKS[targetId]), {
    forest: FOREST,
    boxes: BOXES,
    obstacles: OBSTACLES,
    sourceId,
    targetId,
    sourceBox: BLOCKS[sourceId],
    targetBox: BLOCKS[targetId],
    routing: 'auto',
    layoutKind: 'hierarchy',
    ...extra,
  });
}

function onBoundary(point, box, slack = 1e-6) {
  const inX = point.x >= box.x - slack && point.x <= box.x + box.w + slack;
  const inY = point.y >= box.y - slack && point.y <= box.y + box.h + slack;
  const sides = [Math.abs(point.x - box.x), Math.abs(point.x - (box.x + box.w)), Math.abs(point.y - box.y), Math.abs(point.y - (box.y + box.h))];
  return inX && inY && Math.min(...sides) <= slack;
}

function hasPoint(points, p, slack = 1e-4) {
  return points.some(q => Math.abs(q.x - p.x) <= slack && Math.abs(q.y - p.y) <= slack);
}

/**
 * Number of times the polyline enters or leaves the open interior of a rectangle.
 * Each connected run inside contributes two crossings, less one when the run starts or
 * ends at that endpoint (the endpoint itself sits inside the box). Running along a side
 * or touching it without going inside contributes nothing.
 */
function boundaryCrossings(points, box) {
  const left = box.x, right = box.x + box.w, top = box.y, bottom = box.y + box.h;
  const intervals = [];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i];
    let start, end, axis, origin;
    if (Math.abs(a.y - b.y) < 1e-6) {
      if (!(a.y > top + EPS && a.y < bottom - EPS)) continue;
      const lo = Math.min(a.x, b.x), hi = Math.max(a.x, b.x);
      start = Math.max(lo, left); end = Math.min(hi, right);
      if (end - start <= EPS) continue;
      axis = 'x'; origin = a.x;
    } else if (Math.abs(a.x - b.x) < 1e-6) {
      if (!(a.x > left + EPS && a.x < right - EPS)) continue;
      const lo = Math.min(a.y, b.y), hi = Math.max(a.y, b.y);
      start = Math.max(lo, top); end = Math.min(hi, bottom);
      if (end - start <= EPS) continue;
      axis = 'y'; origin = a.y;
    } else {
      continue;
    }
    const delta = (axis === 'x' ? b.x : b.y) - origin;
    const t0 = (start - origin) / delta, t1 = (end - origin) / delta;
    intervals.push({ s0: (i - 1) + Math.min(t0, t1), s1: (i - 1) + Math.max(t0, t1) });
  }
  intervals.sort((a, b) => a.s0 - b.s0);
  const length = points.length - 1;
  let count = 0;
  let merged = null;
  for (const interval of intervals) {
    if (merged && interval.s0 <= merged.s1 + 1e-6) {
      merged.s1 = Math.max(merged.s1, interval.s1);
    } else {
      if (merged) count += 2 - (merged.s0 <= EPS ? 1 : 0) - (merged.s1 >= length - EPS ? 1 : 0);
      merged = { ...interval };
    }
  }
  if (merged) count += 2 - (merged.s0 <= EPS ? 1 : 0) - (merged.s1 >= length - EPS ? 1 : 0);
  return count;
}

function assertOrthogonal(points, label = '') {
  assert.equal(points.length >= 2, true, `${label} needs at least two points`);
  assert.equal(routeIsOrthogonal(points), true, `${label} is orthogonal: ${JSON.stringify(points)}`);
}

function assertClear(points, boxes, label = '', pad = 0.5) {
  for (const box of boxes) {
    for (let i = 1; i < points.length; i++) {
      assert.equal(segmentCrossesBoxInterior(points[i - 1], points[i], inflate(box, pad)), false,
        `${label} crosses ${box.id || JSON.stringify(box)} on segment ${i}: ${JSON.stringify([points[i - 1], points[i]])}`);
    }
  }
}

test('a cross-container edge leaves and enters through boundary ports and routes around the container in between', () => {
  // A, B and C sit side by side; B is between the source in A and the target in C.
  const boxes = [
    { id: 'A', x: 0, y: 0, w: 120, h: 100 },
    { id: 'B', x: 160, y: 0, w: 120, h: 100 },
    { id: 'C', x: 320, y: 0, w: 120, h: 100 },
  ];
  const blocks = {
    A: { x: 12, y: 8, w: 24, h: 14 }, B: { x: 172, y: 8, w: 24, h: 14 }, C: { x: 332, y: 8, w: 24, h: 14 },
    a1: { x: 15, y: 22, w: 30, h: 16 }, c1: { x: 365, y: 22, w: 30, h: 16 },
    b1: { x: 200, y: 42, w: 40, h: 16 }, b2: { x: 200, y: 72, w: 40, h: 16 },
  };
  const forest = buildContainmentForest([node('A'), node('B'), node('C'), node('a1', 'A'), node('b1', 'B'), node('b2', 'B'), node('c1', 'C')], []);
  const result = planContainerRoute(center(blocks.a1), center(blocks.c1), {
    forest, boxes, obstacles: Object.values(blocks), sourceId: 'a1', targetId: 'c1', sourceBox: blocks.a1, targetBox: blocks.c1, routing: 'auto', layoutKind: 'hierarchy',
  });
  assert.ok(result, 'plan returned a route');
  assert.deepEqual(result.exits, ['A']);
  assert.deepEqual(result.enters, ['C']);
  assertOrthogonal(result.points, 'a1->c1');
  for (const port of result.ports) {
    const box = boxes.find(item => item.id === port.id);
    assert.equal(onBoundary(port, box), true, `port ${JSON.stringify(port)} sits on ${port.id}`);
    assert.equal(hasPoint(result.points, port), true, `route passes through port ${JSON.stringify(port)}`);
  }
  assert.equal(onBoundary(result.points[0], blocks.a1), true, 'starts on the source block');
  assert.equal(onBoundary(result.points[result.points.length - 1], blocks.c1), true, 'ends on the target block');
  // B, its children and the other children must be kept clear with a real gap.
  assertClear(result.points, [{ id: 'B', ...boxes[1] }, { id: 'b1', ...blocks.b1 }, { id: 'b2', ...blocks.b2 }], 'a1->c1', 3);
  assert.equal(boundaryCrossings(result.points, boxes[0]), 1, 'A is exited exactly once');
  assert.equal(boundaryCrossings(result.points, boxes[2]), 1, 'C is entered exactly once');
  assert.equal(boundaryCrossings(result.points, boxes[1]), 0, 'B is never touched');
  const ys = result.points.map(p => p.y);
  assert.equal(ys.some(y => y <= -3 || y >= 103), true, `the route detours above or below B: ${JSON.stringify(ys)}`);
});

test('a cousin container inside a shared parent is routed around, not through', () => {
  // G holds A, B and C side by side. The source is in A, the target in C, and B is the
  // cousin container between them. The route leaves A, goes around B inside G, enters C.
  const boxes = [
    { id: 'G', x: 0, y: 0, w: 500, h: 280 },
    { id: 'A', x: 12, y: 12, w: 140, h: 250 },
    { id: 'B', x: 180, y: 12, w: 140, h: 250 },
    { id: 'C', x: 348, y: 12, w: 140, h: 250 },
  ];
  const blocks = {
    G: { x: 8, y: 6, w: 24, h: 14 },
    A: { x: 28, y: 26, w: 24, h: 14 }, B: { x: 196, y: 26, w: 24, h: 14 }, C: { x: 364, y: 26, w: 24, h: 14 },
    a1: { x: 32, y: 120, w: 40, h: 18 }, c1: { x: 370, y: 120, w: 40, h: 18 },
    b1: { x: 210, y: 100, w: 44, h: 18 }, b2: { x: 210, y: 150, w: 44, h: 18 },
  };
  const nodes = [node('G'), node('A', 'G'), node('B', 'G'), node('C', 'G'), node('a1', 'A'), node('c1', 'C'), node('b1', 'B'), node('b2', 'B')];
  const forest = buildContainmentForest(nodes, []);
  const result = planContainerRoute(center(blocks.a1), center(blocks.c1), {
    forest, boxes, obstacles: Object.values(blocks), sourceId: 'a1', targetId: 'c1', sourceBox: blocks.a1, targetBox: blocks.c1, routing: 'auto', layoutKind: 'hierarchy',
  });
  assert.ok(result);
  assert.deepEqual(result.exits, ['A']);
  assert.deepEqual(result.enters, ['C']);
  assertOrthogonal(result.points, 'a1->c1');
  assert.equal(result.ports.length, 2);
  for (const port of result.ports) assert.equal(hasPoint(result.points, port), true);
  // B and its children block the middle, so the route detours above or below B while
  // staying inside G.
  assertClear(result.points, [{ id: 'B', ...boxes[2] }, { id: 'b1', ...blocks.b1 }, { id: 'b2', ...blocks.b2 }], 'a1->c1', 3);
  assert.equal(boundaryCrossings(result.points, boxes[1]), 1);
  assert.equal(boundaryCrossings(result.points, boxes[2]), 0);
  assert.equal(boundaryCrossings(result.points, boxes[3]), 1);
  assert.equal(boundaryCrossings(result.points, boxes[0]), 0, 'the route never leaves the shared parent G');
  const ys = result.points.map(p => p.y);
  assert.equal(ys.some(y => y < 12 - 3 || y > 262 + 3), true, `the route detours around B: ${JSON.stringify(ys)}`);
});

test('two children of one container route around their sibling and stay inside the box', () => {
  // A row of three children: left -> right has to go around the middle one.
  const box = { id: 'G', x: 0, y: 0, w: 240, h: 120 };
  const left = { x: 20, y: 52, w: 40, h: 16 };
  const middle = { x: 100, y: 52, w: 40, h: 16 };
  const right = { x: 180, y: 52, w: 40, h: 16 };
  const forest = buildContainmentForest([node('G'), node('left', 'G'), node('middle', 'G'), node('right', 'G')], []);
  const options = { forest, boxes: [box], obstacles: [left, middle, right], sourceId: 'left', targetId: 'right', sourceBox: left, targetBox: right, routing: 'auto', layoutKind: 'hierarchy' };
  const result = planContainerRoute(center(left), center(right), options);
  assert.ok(result);
  assert.deepEqual(result.exits, []);
  assert.deepEqual(result.enters, []);
  assertOrthogonal(result.points, 'left->right');
  assertClear(result.points, [{ id: 'middle', ...middle }], 'left->right', 3);
  assert.equal(boundaryCrossings(result.points, box), 0, 'siblings never leave their container');
  for (const p of result.points) {
    assert.ok(p.x >= box.x - EPS && p.x <= box.x + box.w + EPS && p.y >= box.y - EPS && p.y <= box.y + box.h + EPS, `point ${JSON.stringify(p)} stays inside G`);
  }
  // A clear sibling pair keeps the ordinary route untouched.
  const easy = plan('a1', 'a3');
  assert.equal(easy.direct, true, 'clear siblings reuse the ordinary router');
  assert.deepEqual(easy.points, routeEdge(center(BLOCKS.a1), center(BLOCKS.a3), {
    routing: 'auto', layoutKind: 'hierarchy', obstacles: OBSTACLES,
    sourceRadius: Math.max(BLOCKS.a1.w, BLOCKS.a1.h) / 2, targetRadius: Math.max(BLOCKS.a3.w, BLOCKS.a3.h) / 2,
    sourceBox: BLOCKS.a1, targetBox: BLOCKS.a3,
  }));
});

test('nested containers are exited inner to outer and entered outer to inner', () => {
  const result = plan('a1', 'e1');
  assert.ok(result);
  assert.deepEqual(result.exits, ['A', 'P']);
  assert.deepEqual(result.enters, ['E']);
  assertOrthogonal(result.points, 'a1->e1');
  for (const port of result.ports) {
    const box = boxOf(port.id);
    assert.ok(box, `port belongs to a drawn box: ${port.id}`);
    assert.equal(onBoundary(port, box), true, `${port.id} port sits on the boundary`);
    assert.equal(hasPoint(result.points, port), true, `route passes through ${port.id} port`);
  }
  const order = result.ports.map(port => result.points.findIndex(p => Math.abs(p.x - port.x) < 1e-4 && Math.abs(p.y - port.y) < 1e-4));
  assert.deepEqual([...order].sort((a, b) => a - b), order, 'ports are visited A, P, E in order');
  // P (0..320) and E (380..490) are separate boxes; D inside P and A itself must not be cut through.
  assert.equal(boundaryCrossings(result.points, boxOf('A')), 1);
  assert.equal(boundaryCrossings(result.points, boxOf('P')), 1);
  assert.equal(boundaryCrossings(result.points, boxOf('E')), 1);
  assert.equal(boundaryCrossings(result.points, boxOf('D')), 0, 'D stays clear');
  assertClear(result.points, [{ id: 'a2', ...BLOCKS.a2 }, { id: 'a3', ...BLOCKS.a3 }, { id: 'D-block', ...BLOCKS.D }], 'a1->e1', 3);
});

test('a container node can be an endpoint of a routed edge', () => {
  const outward = plan('P', 'e1');
  assert.ok(outward);
  assert.deepEqual(outward.exits, ['P']);
  assert.deepEqual(outward.enters, ['E']);
  assertOrthogonal(outward.points, 'P->e1');
  assert.equal(onBoundary(outward.points[0], BLOCKS.P), true);
  assert.equal(onBoundary(outward.points[outward.points.length - 1], BLOCKS.e1), true);
  assert.equal(boundaryCrossings(outward.points, boxOf('P')), 1);
  assert.equal(boundaryCrossings(outward.points, boxOf('E')), 1);

  const inward = plan('a1', 'P');
  assert.ok(inward);
  assert.deepEqual(inward.exits, ['A']);
  assert.deepEqual(inward.enters, []);
  assertOrthogonal(inward.points, 'a1->P');
  assert.equal(onBoundary(inward.points[inward.points.length - 1], BLOCKS.P), true);
  // Both endpoints are inside P, so the edge never crosses P's outline.
  assert.equal(boundaryCrossings(inward.points, boxOf('P')), 0);
  assert.equal(boundaryCrossings(inward.points, boxOf('A')), 1);
  assertClear(inward.points, [{ id: 'a2', ...BLOCKS.a2 }, { id: 'a3', ...BLOCKS.a3 }], 'a1->P', 3);
});

test('sibling edges leaving the same container spread across its side instead of sharing one port', () => {
  const first = plan('a1', 'd1');
  const second = plan('a2', 'd1');
  assert.ok(first && second);
  const portA1 = first.ports.find(port => port.id === 'A');
  const portA2 = second.ports.find(port => port.id === 'A');
  assert.equal(portA1.side, 'e');
  assert.equal(portA2.side, 'e');
  assert.notEqual(portA1.y, portA2.y, 'each child gets its own port line');
  assert.ok(Math.abs(portA1.y - center(BLOCKS.a1).y) < 1e-6, 'a1 port lines up with a1');
  assert.ok(Math.abs(portA2.y - center(BLOCKS.a2).y) < 1e-6, 'a2 port lines up with a2');
  assertOk(first);
  assertOk(second);
  function assertOk(result) {
    assertOrthogonal(result.points);
    for (const port of result.ports) assert.equal(hasPoint(result.points, port), true);
  }
});

test('non-orthogonal routing choices and missing containers fall back to the ordinary router', () => {
  const source = center(BLOCKS.a1), target = center(BLOCKS.e1);
  const options = { forest: FOREST, boxes: BOXES, obstacles: OBSTACLES, sourceId: 'a1', targetId: 'e1', sourceBox: BLOCKS.a1, targetBox: BLOCKS.e1 };
  assert.equal(planContainerRoute(source, target, { ...options, routing: 'straight', layoutKind: 'force' }), null);
  assert.equal(planContainerRoute(source, target, { ...options, routing: 'slope', layoutKind: 'hierarchy' }), null);
  assert.equal(planContainerRoute(source, target, { ...options, boxes: [] }), null);
  assert.equal(planContainerRoute(source, target, { ...options, forest: null }), null);
  // routeNestedEdge keeps the straight choice straight, and falls back without containers.
  const straight = routeNestedEdge(source, target, { ...options, routing: 'straight', layoutKind: 'force' });
  assert.deepEqual(straight, routeEdge(source, target, { ...options, routing: 'straight', layoutKind: 'force' }));
  assert.deepEqual(routeContainerEdge(source, target, { ...options, routing: 'auto', layoutKind: 'hierarchy' }).length >= 2, true);
  // The wrong test implementation is ignored through the public router too.
  assert.deepEqual(routeNestedEdge(source, target, { ...options, routing: 'orthogonal', layoutKind: 'hierarchy', wrong: true }), routeEdge(source, target, { ...options, routing: 'orthogonal', layoutKind: 'hierarchy' }));
  // Batched routing keeps the same fallbacks per edge.
  const batch = routeNestedEdges([
    { source, target, options: { ...options, routing: 'straight', layoutKind: 'force' } },
    { source: center(BLOCKS.a1), target: center(BLOCKS.a3), options: { ...options, sourceId: 'a1', targetId: 'a3', sourceBox: BLOCKS.a1, targetBox: BLOCKS.a3, routing: 'auto', layoutKind: 'hierarchy' } },
  ], { boxes: BOXES });
  assert.deepEqual(batch[0], straight);
  assert.equal(batch[1].length >= 2, true, 'batched clear siblings still route');
});

test('edges that share a child or target spread onto separate boundary ports in one batch', () => {
  const request = (sourceId, targetId) => ({
    source: center(BLOCKS[sourceId]),
    target: center(BLOCKS[targetId]),
    options: {
      forest: FOREST, boxes: BOXES, obstacles: OBSTACLES, sourceId, targetId,
      sourceBox: BLOCKS[sourceId], targetBox: BLOCKS[targetId], routing: 'auto', layoutKind: 'hierarchy',
    },
  });
  const pairs = [['a1', 'd1'], ['a1', 'e1'], ['a2', 'e1']];
  const routes = routeNestedEdges(pairs.map(([s, t]) => request(s, t)), { boxes: BOXES });
  assert.equal(routes.length, 3);
  routes.forEach((points, i) => assertOrthogonal(points, `${pairs[i][0]}->${pairs[i][1]}`));
  assertClear(routes[0], [{ id: 'E', ...boxOf('E') }], 'a1->d1', 1);
  assertClear(routes[1], [{ id: 'D', ...boxOf('D') }], 'a1->e1', 1);
  assertClear(routes[2], [{ id: 'D', ...boxOf('D') }], 'a2->e1', 1);
  const portOn = (points, box, side) => {
    const hits = points.filter(p => onBoundary(p, box) && (side === 'e' ? Math.abs(p.x - (box.x + box.w)) < 1e-4 : Math.abs(p.x - box.x) < 1e-4));
    assert.equal(hits.length, 1, `one ${side} port on ${box.id}: ${JSON.stringify(points)}`);
    return hits[0];
  };
  // Two edges from a1 leave A through separate ports centred on a1; a2 keeps its own line.
  const a1Ports = [portOn(routes[0], boxOf('A'), 'e'), portOn(routes[1], boxOf('A'), 'e')];
  const a1Ys = a1Ports.map(p => p.y).sort((a, b) => a - b);
  assert.ok(a1Ys[1] - a1Ys[0] >= PORT_GAP - 1e-6, `a1 outgoing edges use distinct A ports: ${JSON.stringify(a1Ys)}`);
  assert.ok(Math.abs((a1Ys[0] + a1Ys[1]) / 2 - center(BLOCKS.a1).y) < 1e-6, 'a1 ports stay centred on a1');
  const a2Port = portOn(routes[2], boxOf('A'), 'e');
  assert.ok(Math.abs(a2Port.y - center(BLOCKS.a2).y) < 1e-6, 'a2 keeps its own port line');
  // Two edges into e1 enter E through separate ports centred on e1.
  const ePorts = [portOn(routes[1], boxOf('E'), 'w'), portOn(routes[2], boxOf('E'), 'w')];
  assert.ok(Math.abs(ePorts[0].y - ePorts[1].y) >= PORT_GAP - 1e-6, `edges into e1 use distinct E ports: ${JSON.stringify(ePorts)}`);
  assert.ok(Math.abs((ePorts[0].y + ePorts[1].y) / 2 - center(BLOCKS.e1).y) < 1e-6, 'E ports stay centred on e1');
});

test('sibling edges spread onto separate attachment points on a shared node side', () => {
  const request = (sourceId, targetId) => ({
    source: center(BLOCKS[sourceId]),
    target: center(BLOCKS[targetId]),
    options: {
      forest: FOREST, boxes: BOXES, obstacles: OBSTACLES, sourceId, targetId,
      sourceBox: BLOCKS[sourceId], targetBox: BLOCKS[targetId], routing: 'auto', layoutKind: 'hierarchy',
    },
  });
  const routes = routeNestedEdges([request('a1', 'd1'), request('a1', 'e1'), request('a2', 'e1')], { boxes: BOXES });
  routes.forEach((points, i) => assertOrthogonal(points, `node-port route ${i}`));
  assertClear(routes[0], [{ id: 'E', ...boxOf('E') }], 'a1->d1', 1);
  assertClear(routes[1], [{ id: 'D', ...boxOf('D') }], 'a1->e1', 1);
  assertClear(routes[2], [{ id: 'D', ...boxOf('D') }], 'a2->e1', 1);
  // Two links leave a1 through separate points on a1's east side, centred on a1.
  const a1Starts = routes.slice(0, 2).map(points => points[0]);
  for (const point of a1Starts) {
    assert.ok(Math.abs(point.x - (BLOCKS.a1.x + BLOCKS.a1.w)) < 1e-4, `point sits on a1 east side: ${JSON.stringify(point)}`);
    const inset = Math.min(3, BLOCKS.a1.h / 4);
    assert.ok(point.y >= BLOCKS.a1.y + inset - 1e-4 && point.y <= BLOCKS.a1.y + BLOCKS.a1.h - inset + 1e-4, `point clears a1 corners: ${JSON.stringify(point)}`);
  }
  const startYs = a1Starts.map(point => point.y).sort((a, b) => a - b);
  assert.ok(startYs[1] - startYs[0] >= NODE_PORT_GAP - 1e-4, `a1 starts are distinct: ${JSON.stringify(startYs)}`);
  assert.ok(Math.abs((startYs[0] + startYs[1]) / 2 - center(BLOCKS.a1).y) < 1e-4, 'a1 starts stay centred on a1');
  // Two links enter e1 through separate points on e1's west side, centred on e1.
  const e1Ends = routes.slice(1).map(points => points[points.length - 1]);
  for (const point of e1Ends) {
    assert.ok(Math.abs(point.x - BLOCKS.e1.x) < 1e-4, `point sits on e1 west side: ${JSON.stringify(point)}`);
  }
  const endYs = e1Ends.map(point => point.y).sort((a, b) => a - b);
  assert.ok(endYs[1] - endYs[0] >= NODE_PORT_GAP - 1e-4, `e1 ends are distinct: ${JSON.stringify(endYs)}`);
  assert.ok(Math.abs((endYs[0] + endYs[1]) / 2 - center(BLOCKS.e1).y) < 1e-4, 'e1 ends stay centred on e1');
});

test('links inside one container spread attachment points on a shared node side', () => {
  const box = { id: 'G', x: 0, y: 0, w: 180, h: 140 };
  const a = { x: 72, y: 22, w: 36, h: 18 };
  const b = { x: 26, y: 104, w: 36, h: 18 };
  const c = { x: 118, y: 104, w: 36, h: 18 };
  const blocks = { a, b, c };
  const forest = buildContainmentForest([node('G'), node('a', 'G'), node('b', 'G'), node('c', 'G')], []);
  const options = targetId => ({
    forest, boxes: [box], obstacles: Object.values(blocks), sourceId: 'a', targetId,
    sourceBox: a, targetBox: blocks[targetId], routing: 'auto', layoutKind: 'hierarchy',
  });
  const single = planContainerRoute(center(a), center(b), options('b'));
  assert.equal(single.direct, true, 'a lone clear sibling link keeps the ordinary route');
  assert.deepEqual(single.nodePorts.source, { x: center(a).x, y: a.y + a.h, side: 's' });
  const routes = routeNestedEdges([
    { source: center(a), target: center(b), options: options('b') },
    { source: center(a), target: center(c), options: options('c') },
  ], { boxes: [box] });
  routes.forEach((points, i) => assertOrthogonal(points, `same-container route ${i}`));
  assertClear(routes[0], [{ id: 'c', ...c }], 'a->b', 1);
  assertClear(routes[1], [{ id: 'b', ...b }], 'a->c', 1);
  const xs = routes.map(points => points[0]).map((p, i) => {
    assert.ok(Math.abs(p.y - (a.y + a.h)) < 1e-4, `route ${i} leaves a from the south side: ${JSON.stringify(p)}`);
    return p.x;
  }).sort((x, y) => x - y);
  assert.ok(xs[1] - xs[0] >= NODE_PORT_GAP - 1e-4, `same-container starts are spaced: ${JSON.stringify(xs)}`);
  assert.ok(Math.abs((xs[0] + xs[1]) / 2 - center(a).x) < 1e-4, 'same-container starts stay centred on a');
  for (const points of routes) {
    for (const p of points) {
      assert.ok(p.x >= box.x - EPS && p.x <= box.x + box.w + EPS && p.y >= box.y - EPS && p.y <= box.y + box.h + EPS,
        `same-container route stays inside G: ${JSON.stringify(p)}`);
    }
  }
});

test('a link from a block to itself loops clear of the block inside its container', () => {
  const result = plan('a1', 'a1');
  assert.ok(result, 'plan returned a self loop');
  assert.equal(result.selfLoop, true);
  assertOrthogonal(result.points, 'a1->a1');
  assert.ok(result.points.length >= 4, 'the self loop has an outbound and return leg');
  assert.equal(onBoundary(result.points[0], BLOCKS.a1), true, 'loop starts on the block');
  assert.equal(onBoundary(result.points[result.points.length - 1], BLOCKS.a1), true, 'loop returns to the block');
  assert.notDeepEqual(result.points[0], result.points[result.points.length - 1], 'loop uses two attachment points');
  assert.equal(result.nodePorts.source.side, result.nodePorts.target.side, 'both loop ports share one side');
  assertClear(result.points, [{ id: 'a2', ...BLOCKS.a2 }, { id: 'a3', ...BLOCKS.a3 }], 'a1->a1', 1);
  assertClear(result.points, [{ id: 'a1', ...BLOCKS.a1 }], 'a1->a1 block interior', 0);
  assert.equal(boundaryCrossings(result.points, boxOf('A')), 0, 'the loop stays inside A');
  for (const p of result.points) {
    assert.ok(p.x >= boxOf('A').x && p.x <= boxOf('A').x + boxOf('A').w && p.y >= boxOf('A').y && p.y <= boxOf('A').y + boxOf('A').h, `loop point ${JSON.stringify(p)} stays inside A`);
  }
  // The ordinary router also draws a loop for same-node links instead of a line across the block.
  const plain = routeEdge(center(BLOCKS.a1), center(BLOCKS.a1), { routing: 'auto', layoutKind: 'hierarchy', sourceBox: BLOCKS.a1, targetBox: BLOCKS.a1 });
  assertOrthogonal(plain, 'plain self loop');
  assert.ok(plain.length >= 4, 'ordinary self loop goes out and back');
  assertClear(plain, [{ id: 'a1', ...BLOCKS.a1 }], 'plain self loop block interior', 0);
});

test('a self loop chooses a free side when neighbours block the preferred side', () => {
  const box = { id: 'G', x: 0, y: 0, w: 240, h: 140 };
  const left = { x: 20, y: 62, w: 52, h: 16 };
  const mid = { x: 80, y: 62, w: 40, h: 16 };
  const right = { x: 128, y: 62, w: 40, h: 16 };
  const forest = buildContainmentForest([node('G'), node('left', 'G'), node('mid', 'G'), node('right', 'G')], []);
  const result = planContainerRoute(center(mid), center(mid), {
    forest, boxes: [box], obstacles: [left, mid, right], sourceId: 'mid', targetId: 'mid',
    sourceBox: mid, targetBox: mid, routing: 'auto', layoutKind: 'hierarchy',
  });
  assert.ok(result);
  assert.equal(result.selfLoop, true);
  assertOrthogonal(result.points, 'mid->mid');
  assertClear(result.points, [{ id: 'left', ...left }, { id: 'right', ...right }], 'mid->mid', 1);
  assert.equal(boundaryCrossings(result.points, box), 0, 'loop stays inside G');
  assert.notEqual(result.nodePorts.source.side, 'e', 'east side is too narrow for a loop');
  assert.notEqual(result.nodePorts.source.side, 'w', 'west side is too narrow for a loop');
});

test('a self loop joins batched port spreading on its block side', () => {
  const box = { id: 'G', x: 0, y: 0, w: 320, h: 220 };
  const a = { x: 20, y: 80, w: 60, h: 24 };
  const b = { x: 210, y: 82, w: 60, h: 24 };
  const c = { x: 210, y: 112, w: 60, h: 24 };
  const blocks = { a, b, c };
  const forest = buildContainmentForest([node('G'), node('a', 'G'), node('b', 'G'), node('c', 'G')], []);
  const request = targetId => ({
    source: center(a), target: center(blocks[targetId]),
    options: { forest, boxes: [box], obstacles: [a, b, c], sourceId: 'a', targetId, sourceBox: a, targetBox: blocks[targetId], routing: 'auto', layoutKind: 'hierarchy' },
  });
  const routes = routeNestedEdges([request('a'), request('b'), request('c')], { boxes: [box] });
  routes.forEach((points, i) => assertOrthogonal(points, `self loop batch ${i}`));
  const loop = routes[0];
  assert.ok(loop.length >= 4, 'batched self loop keeps its outbound and return legs');
  assertClear(loop, [{ id: 'b', ...b }, { id: 'c', ...c }], 'batched self loop', 1);
  assertClear(loop, [{ id: 'a', ...a }], 'batched self loop block interior', 0);
  const starts = routes.map(points => points[0]);
  for (const start of starts) assert.equal(onBoundary(start, a), true, `attachment ${JSON.stringify(start)} sits on a`);
  const east = starts.filter(p => Math.abs(p.x - (a.x + a.w)) < 1e-4 && Math.abs(p.y - center(a).y) <= a.h / 2 + 1e-4);
  const ys = east.map(p => p.y).sort((x, y) => x - y);
  assert.ok(ys.length >= 2, `several links use a's east side: ${JSON.stringify(starts)}`);
  for (let i = 1; i < ys.length; i++) assert.ok(ys[i] - ys[i - 1] >= 4.5, `east attachments are distinct: ${JSON.stringify(ys)}`);
});

test('crowded sibling ports stay inside the side bounds and clear of the caption strip', () => {
  const box = boxOf('A');
  const plans = Array.from({ length: 6 }, () => ({ ports: [{ id: 'A', x: box.x, y: 22, side: 'w' }] }));
  const overrides = assignContainerPorts(plans, BOXES, PORT_GAP);
  const ys = overrides.map(map => map.get('A')?.y);
  assert.equal(ys.every(Number.isFinite), true, `every crowded port moved: ${JSON.stringify(ys)}`);
  const sorted = [...ys].sort((a, b) => a - b);
  const inset = Math.min(24, box.h / 4);
  assert.ok(sorted[0] >= box.y + inset - 1e-6, `first port clears the caption: ${sorted[0]}`);
  assert.ok(sorted[sorted.length - 1] <= box.y + box.h - inset + 1e-6, 'last port stays above the bottom edge');
  for (let i = 1; i < sorted.length; i++) assert.ok(sorted[i] - sorted[i - 1] >= PORT_GAP - 1e-6, `ports stay ${PORT_GAP}px apart: ${JSON.stringify(sorted)}`);
});

test('generated nested layouts route every child-to-child pair orthogonally and clear of other boxes', () => {
  const parents = 4, children = 5;
  const nodes = [], links = [];
  for (let p = 0; p < parents; p++) {
    nodes.push(node('P' + p));
    for (let c = 0; c < children; c++) {
      nodes.push(node(`P${p}c${c}`, 'P' + p));
      links.push({ id: `e${p}-${c}`, source: `P${p}c${c}`, target: 'P' + ((p + 1) % parents), type: 'REF' });
    }
  }
  const positions = nestedLayout(nodes, links, { nested: true, nestedChild: 'grid', nestedContainer: 'grid' });
  const forest = buildContainmentForest(nodes, links);
  const members = {};
  for (const item of nodes) {
    const p = positions.get(item.id);
    members[item.id] = { x: p.x - 28, y: p.y - 10, w: 56, h: 20 };
  }
  const boxes = containerBoxes(forest, members);
  const obstacles = Object.values(members);
  let routed = 0;
  for (const source of nodes) {
    if (!source.properties.parent) continue;
    for (const target of nodes) {
      if (target.id === source.id) continue;
      const result = planContainerRoute({ x: positions.get(source.id).x, y: positions.get(source.id).y }, { x: positions.get(target.id).x, y: positions.get(target.id).y }, {
        forest, boxes, obstacles, sourceId: source.id, targetId: target.id, sourceBox: members[source.id], targetBox: members[target.id], routing: 'auto', layoutKind: 'hierarchy',
      });
      assert.ok(result, `route ${source.id} -> ${target.id}`);
      routed++;
      assertOrthogonal(result.points, `${source.id}->${target.id}`);
      const allowed = new Set([...ancestorsOfSafe(forest, source.id), ...ancestorsOfSafe(forest, target.id), source.id, target.id]);
      for (const box of boxes) {
        if (allowed.has(box.id)) continue;
        assertClear(result.points, [{ id: box.id, ...box }], `${source.id}->${target.id}`, 2);
      }
      for (const [id, block] of Object.entries(members)) {
        // Container nodes draw their own block inside their box; the box checks above cover them.
        if (id === source.id || id === target.id || boxes.some(box => box.id === id)) continue;
        assertClear(result.points, [{ id, ...block }], `${source.id}->${target.id}`, 2);
      }
      for (const port of result.ports) {
        const box = boxes.find(item => item.id === port.id);
        assert.equal(onBoundary(port, box), true);
        assert.equal(hasPoint(result.points, port), true);
      }
    }
  }
  assert.ok(routed > 100, `checked ${routed} routes`);
});

function ancestorsOfSafe(forest, id) {
  const out = [];
  let walk = forest.parentOf?.[id];
  const seen = new Set();
  while (walk && !seen.has(walk)) { seen.add(walk); out.push(walk); walk = forest.parentOf[walk]; }
  return out;
}
