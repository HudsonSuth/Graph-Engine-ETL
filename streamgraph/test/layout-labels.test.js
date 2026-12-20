// Explore graph layout, slope routing, and label readability.
// These checks fail if labels become unreadable, edges detach from nodes, slope routing
// regresses to orthogonal or curved routes, or the layout sprawls.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeLayout, layoutQuality, edgeAttachPoints, layoutAspect, LAYOUT_KINDS } from '../explore/shared/layouts.js';
import { planGraphLabels, labelsAreReadable, countLabelOverlaps, countShownNodeLabels, edgeLabelAngle, edgeLabelIsHorizontal, MIN_LABEL_PX } from '../explore/shared/labels.js';
import { resolveRouting, routeEdge, routeSlope, routeOrthogonal, isSlopeRoute, routeIsOrthogonal, edgePathName } from '../explore/shared/routing.js';

function demoGraph() {
  const nodes = [
    { id: 'c1', type: 'Customer', label: 'Ada Park' }, { id: 'c2', type: 'Customer', label: 'Ben Ortiz' },
    { id: 'o1', type: 'Order', label: 'O1' }, { id: 'o2', type: 'Order', label: 'O2' }, { id: 'o3', type: 'Order', label: 'O3' },
    { id: 'p1', type: 'Product', label: 'Trail Shoe' }, { id: 'p2', type: 'Product', label: 'Rain Shell' },
    { id: 'k1', type: 'Category', label: 'Footwear' }, { id: 'k2', type: 'Category', label: 'Outerwear' },
    { id: 'w1', type: 'Warehouse', label: 'Reno' }, { id: 'w2', type: 'Warehouse', label: 'Newark' },
  ];
  const links = [
    { source: 'c1', target: 'o1' }, { source: 'c1', target: 'o2' }, { source: 'c2', target: 'o3' },
    { source: 'o1', target: 'p1' }, { source: 'o2', target: 'p1' }, { source: 'o3', target: 'p2' },
    { source: 'p1', target: 'k1' }, { source: 'p2', target: 'k2' },
    { source: 'p1', target: 'w1' }, { source: 'p2', target: 'w2' },
  ];
  return { nodes, links };
}

test('force layout stays compact: mean edge length is a small fraction of the drawing diagonal', () => {
  const { nodes, links } = demoGraph();
  const pos = computeLayout({ nodes, links, options: { kind: 'force', incremental: false, seed: 1234 } });
  const q = layoutQuality(pos, nodes, links);
  assert.equal(q.n, nodes.length);
  assert.ok(q.meanOverDiag < 0.28, `mean edge / diagonal ${q.meanOverDiag}`);
  assert.ok(q.maxOverDiag < 0.55, `longest edge / diagonal ${q.maxOverDiag}`);
  assert.ok(q.overlaps === 0, 'nodes occupy distinct positions');
});

test('hierarchy shortens cross-links so warehouse connectors do not span the whole drawing', () => {
  const { nodes, links } = demoGraph();
  const pos = computeLayout({ nodes, links, options: { kind: 'hierarchy', incremental: false, orientation: 'down' } });
  const q = layoutQuality(pos, nodes, links);
  assert.ok(q.maxOverDiag < 0.85, `longest hierarchy edge / diagonal ${q.maxOverDiag}`);
  const rain = pos.get('p2'), newark = pos.get('w2');
  assert.ok(Math.hypot(rain.x - newark.x, rain.y - newark.y) < q.diag * 0.85);
});

test('every layout kind still returns finite positions', () => {
  const { nodes, links } = demoGraph();
  for (const kind of LAYOUT_KINDS) {
    const pos = computeLayout({ nodes, links, options: { kind, incremental: false, seed: 7 } });
    assert.equal(pos.size, nodes.length, kind);
    for (const p of pos.values()) assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y), kind);
  }
});

test('edges attach to node rims instead of stopping short of the node', () => {
  const a = { x: 0, y: 0 }, b = { x: 40, y: 10 };
  const ends = edgeAttachPoints(a, b, 6, 8);
  assert.ok(Math.abs(Math.hypot(ends.x1 - a.x, ends.y1 - a.y) - 6) < 1e-9);
  assert.ok(Math.abs(Math.hypot(ends.x2 - b.x, ends.y2 - b.y) - 8) < 1e-9);
});

test('label planner keeps shown text readable and non-overlapping', () => {
  const nodes = [
    { id: 'a', x: 40, y: 40, r: 8, label: 'Ada Park', fontSize: 13, priority: 3 },
    { id: 'b', x: 140, y: 44, r: 8, label: 'Ben Ortiz', fontSize: 13, priority: 2 },
    { id: 'c', x: 280, y: 120, r: 8, label: 'Trail Shoe', fontSize: 13, priority: 1 },
  ];
  const edges = [
    { id: 'e1', x1: 40, y1: 40, x2: 280, y2: 120, label: 'contains', fontSize: 11 },
    { id: 'e2', x1: 140, y1: 44, x2: 280, y2: 120, label: 'placed', fontSize: 11 },
    { id: 'e3', x1: 40, y1: 40, x2: 52, y2: 44, label: 'knows', fontSize: 11 },
  ];
  const plan = planGraphLabels({ nodes, edges });
  assert.equal(labelsAreReadable(plan), true);
  assert.equal(countLabelOverlaps(plan), 0);
  for (const rec of [...plan.nodes.values(), ...plan.edges.values()]) {
    if (rec.show) assert.ok(rec.fontSize >= MIN_LABEL_PX);
  }
  assert.equal(plan.nodes.get('a').show, true);
  assert.equal(plan.edges.get('e3').show, false, 'short overlapping edge label stays hidden');
  const packed = planGraphLabels({
    nodes: [
      { id: 'o1', x: 40, y: 40, r: 10, label: 'O1 order', fontSize: 13, priority: 2 },
      { id: 'o2', x: 62, y: 40, r: 10, label: 'O2 order', fontSize: 13, priority: 1 },
    ],
    edges: [],
  });
  // Right-side placement collides on this tight pair. Above/below placement can show both
  // names when those boxes fit; shown text still must not overlap.
  assert.equal(countLabelOverlaps(packed), 0);
  assert.equal(labelsAreReadable(packed), true);
});

test('hierarchy order labels stay visible when there is room above or below the row', () => {
  const nodes = [];
  for (let i = 0; i < 12; i++) nodes.push({ id: 'o' + i, x: 40 + i * 28, y: 80, r: 8, label: 'O' + (i + 1), fontSize: 13, priority: 1 });
  const plan = planGraphLabels({ nodes, edges: [] });
  const shown = countShownNodeLabels(plan);
  assert.ok(shown >= 10, `only ${shown} of 12 order labels stayed visible`);
  assert.equal(countLabelOverlaps(plan), 0);
  assert.equal(labelsAreReadable(plan), true);
  const positions = new Set([...plan.nodes.values()].filter(r => r.show).map(r => r.position));
  assert.ok(positions.has('above') || positions.has('below'), 'dense order labels use above/below placement');
});

test('edge labels stay horizontal on diagonal connectors', () => {
  const diagonal = { id: 'e1', x1: 20, y1: 20, x2: 180, y2: 140, label: 'placed', fontSize: 11 };
  const steep = { id: 'e2', x1: 40, y1: 10, x2: 70, y2: 190, label: 'contains', fontSize: 11 };
  assert.equal(edgeLabelAngle(diagonal), 0);
  assert.equal(edgeLabelIsHorizontal(edgeLabelAngle(diagonal)), true);
  assert.equal(edgeLabelIsHorizontal(edgeLabelAngle(steep)), true);
  const plan = planGraphLabels({
    nodes: [
      { id: 'a', x: 20, y: 20, r: 8, label: 'Ada Park', fontSize: 13, priority: 2 },
      { id: 'b', x: 180, y: 140, r: 8, label: 'Trail Shoe', fontSize: 13, priority: 1 },
    ],
    edges: [diagonal],
  });
  assert.equal(plan.edges.get('e1').angle, 0);
  assert.equal(edgeLabelIsHorizontal(plan.edges.get('e1').angle), true);
  assert.equal(edgeLabelIsHorizontal(Math.atan2(120, 160)), false, 'a rotated edge label is not horizontal');
});

test('hierarchy layout uses the canvas instead of a thin horizontal band', () => {
  const { nodes, links } = demoGraph();
  for (let i = 4; i <= 18; i++) {
    nodes.push({ id: 'o' + i, type: 'Order', label: 'O' + i });
    links.push({ source: i % 2 ? 'c1' : 'c2', target: 'o' + i });
    links.push({ source: 'o' + i, target: i % 2 ? 'p1' : 'p2' });
  }
  const pos = computeLayout({ nodes, links, options: { kind: 'hierarchy', incremental: false, orientation: 'down' } });
  const box = layoutAspect(pos, nodes.map(n => n.id));
  assert.ok(box.aspect > 0.5, `hierarchy stayed in a thin band: height/width ${box.aspect}`);
  const ys = nodes.filter(n => n.type === 'Order').map(n => pos.get(n.id).y);
  const ySpan = Math.max(...ys) - Math.min(...ys);
  assert.ok(ySpan < box.h * 0.2, 'order nodes stay on one level band');
});

test('auto routing is slope routing: offset nodes get a straight diagonal segment', () => {
  assert.equal(resolveRouting('auto', 'force'), 'slope');
  assert.equal(resolveRouting('auto', 'hierarchy'), 'slope');
  assert.equal(resolveRouting('orthogonal', 'hierarchy'), 'orthogonal');
  const source = { x: 0, y: 0 }, target = { x: 80, y: 50 };
  const slope = routeEdge(source, target, { routing: 'auto', layoutKind: 'force', sourceRadius: 6, targetRadius: 6 });
  assert.equal(isSlopeRoute(slope), true);
  assert.equal(routeIsOrthogonal(slope), false);
  const hierarchy = routeSlope(source, target, { layoutKind: 'hierarchy', orientation: 'down', sourceRadius: 6, targetRadius: 6 });
  assert.equal(isSlopeRoute(hierarchy), true);
  assert.equal(routeIsOrthogonal(hierarchy), false, 'slope hierarchy route is not a right-angle step');
  const ortho = routeOrthogonal(source, target, { orientation: 'down' });
  assert.equal(routeIsOrthogonal(ortho), true);
  assert.equal(isSlopeRoute(ortho), false);
  assert.equal(edgePathName('auto', 'force'), null);
  assert.equal(edgePathName('auto', 'hierarchy', 'down'), 'slopeDown');
  assert.equal(edgePathName('orthogonal', 'hierarchy', 'down'), 'stepDown');
});

test('slope routes meet the node rims and stay attached after layout', () => {
  const { nodes, links } = demoGraph();
  const pos = computeLayout({ nodes, links, options: { kind: 'force', incremental: false, seed: 1234 } });
  for (const l of links) {
    const a = pos.get(l.source), b = pos.get(l.target);
    const pts = routeEdge(a, b, { routing: 'slope', layoutKind: 'force', sourceRadius: 5, targetRadius: 5 });
    assert.equal(isSlopeRoute(pts), true);
    assert.ok(Math.abs(Math.hypot(pts[0].x - a.x, pts[0].y - a.y) - 5) < 1e-6);
    assert.ok(Math.abs(Math.hypot(pts.at(-1).x - b.x, pts.at(-1).y - b.y) - 5) < 1e-6);
  }
});
