// Explore graph layout, orthogonal routing, and label readability.
// These checks fail if labels become unreadable, edges detach from nodes, auto routing
// leaves orthogonal connectors, edge labels that have room stay hidden, or the layout sprawls.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeLayout, layoutQuality, edgeAttachPoints, layoutAspect, LAYOUT_KINDS, countAlignedForceEdges } from '../explore/shared/layouts.js';
import { planGraphLabels, labelsAreReadable, countLabelOverlaps, countShownNodeLabels, countShownEdgeLabels, edgeLabelCoversNodeName, edgeLabelAngle, edgeLabelIsHorizontal, edgeLabelCandidates, MIN_LABEL_PX, nodeLabelBox, isFarLabelPosition, nodeBlockBox } from '../explore/shared/labels.js';
import { resolveRouting, routeEdge, routeSlope, routeOrthogonal, routeHierarchyBus, isSlopeRoute, routeIsOrthogonal, routeHasRightAngle, overlayDrawsConnectors, edgePathName, countDrawnCrossings, insertCrossingHops, countCrossingJumps, crossingAvoidBoxes, crossingsUnchangedByZoom } from '../explore/shared/routing.js';
import { reorderRowsByBarycenter } from '../explore/shared/layouts.js';
import { bundledViewportPaths } from '../explore/shared/bundling.js';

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

test('bundle layout pulls related connectors onto shared paths', () => {
  const edges = [
    { id: 'a', x1: 0, y1: 40, x2: 120, y2: 0 },
    { id: 'b', x1: 0, y1: 40, x2: 120, y2: 40 },
    { id: 'c', x1: 0, y1: 40, x2: 120, y2: 80 },
  ];
  const paths = bundledViewportPaths(edges);
  const join = id => paths.get(id)[1];
  const spread = Math.hypot(join('a').x - join('b').x, join('a').y - join('b').y) + Math.hypot(join('b').x - join('c').x, join('b').y - join('c').y);
  assert.ok(paths.get('a').length > 2, 'bundled connectors stayed straight');
  assert.ok(spread < 2, 'related connectors did not share a path');
});

test('circular layout places nodes with the same neighbours next to each other', () => {
  const { nodes, links } = demoGraph();
  const pos = computeLayout({ nodes, links, options: { kind: 'circular', incremental: false, seed: 7 } });
  const neigh = new Map(nodes.map(n => [n.id, []]));
  for (const link of links) { neigh.get(link.source)?.push(link.target); neigh.get(link.target)?.push(link.source); }
  const groups = new Map();
  for (const node of nodes) {
    const key = [...neigh.get(node.id)].sort().join('|');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(node.id);
  }
  let split = 0;
  for (const ids of groups.values()) {
    if (ids.length < 2) continue;
    const cx = ids.reduce((sum, id) => sum + pos.get(id).x, 0) / ids.length;
    const cy = ids.reduce((sum, id) => sum + pos.get(id).y, 0) / ids.length;
    const radius = Math.max(...nodes.map(n => Math.hypot(pos.get(n.id).x - pos.get(ids[0]).x, pos.get(n.id).y - pos.get(ids[0]).y)));
    const component = nodes.filter(n => Math.hypot(pos.get(n.id).x - cx, pos.get(n.id).y - cy) <= radius * 0.55).map(n => n.id);
    const ordered = component.sort((a, b) => Math.atan2(pos.get(a).y - cy, pos.get(a).x - cx) - Math.atan2(pos.get(b).y - cy, pos.get(b).x - cx));
    const idx = ids.map(id => ordered.indexOf(id)).sort((a, b) => a - b);
    if (idx.some(i => i < 0)) { split++; continue; }
    const span = idx[idx.length - 1] - idx[0];
    if (span !== ids.length - 1 && span !== ordered.length - 1) split++;
  }
  assert.equal(split, 0, 'nodes with the same neighbours were split around the circle');
});

test('circular connectors curve away from the middle instead of filling the circle with a grid', () => {
  assert.equal(resolveRouting('auto', 'circular'), 'slope');
  const circularRoute = routeEdge({ x: 0, y: 0 }, { x: 80, y: 40 }, { routing: 'auto', layoutKind: 'circular', sourceRadius: 8, targetRadius: 8, center: { x: 40, y: 0 } });
  assert.equal(circularRoute.length, 3, 'circular connectors stayed on an orthogonal grid');
  assert.ok(Math.hypot(circularRoute[1].x - 40, circularRoute[1].y - 20) > 4, 'circular connectors did not curve away from the chord');
});

test('symmetric layout mirrors matching nodes across the centre', () => {
  const nodes = [
    { id: 'root', type: 'Product', label: 'Root' },
    { id: 'l1', type: 'Order', label: 'L1' }, { id: 'r1', type: 'Order', label: 'R1' },
    { id: 'l2', type: 'Customer', label: 'Left' }, { id: 'r2', type: 'Customer', label: 'Right' },
  ];
  const links = [
    { source: 'l2', target: 'l1' }, { source: 'l1', target: 'root' },
    { source: 'r2', target: 'r1' }, { source: 'r1', target: 'root' },
  ];
  const pos = computeLayout({ nodes, links, options: { kind: 'symmetric', incremental: false, seed: 7 } });
  const cx = pos.get('root').x;
  assert.ok(Math.abs((pos.get('l1').x - cx) + (pos.get('r1').x - cx)) < 1e-6, 'matching orders were not mirrored');
  assert.ok(Math.abs(pos.get('l1').y - pos.get('r1').y) < 1e-6, 'matching orders were not level');
  assert.ok(Math.abs((pos.get('l2').x - cx) + (pos.get('r2').x - cx)) < 1e-6, 'matching customers were not mirrored');
  const demo = demoGraph();
  const placed = computeLayout({ nodes: demo.nodes, links: demo.links, options: { kind: 'symmetric', incremental: false, seed: 7 } });
  const ids = demo.nodes.map(n => n.id);
  for (let i = 0; i < ids.length; i++) {
    for (let j = i + 1; j < ids.length; j++) {
      const a = placed.get(ids[i]), b = placed.get(ids[j]);
      assert.ok(Math.hypot(a.x - b.x, a.y - b.y) > 140, 'symmetric blocks overlapped');
    }
  }
});

test('symmetric layout reorders rows so connectors cross less', () => {
  const { nodes, links } = demoGraph();
  const pos = computeLayout({ nodes, links, options: { kind: 'symmetric', incremental: false, seed: 7 } });
  const routes = links.map((link, i) => ({
    id: 'e' + i, source: link.source, target: link.target,
    points: routeEdge(pos.get(link.source), pos.get(link.target), { routing: 'orthogonal', layoutKind: 'symmetric', orientation: 'down', sourceRadius: 8, targetRadius: 8 }),
  }));
  const crossings = countDrawnCrossings(routes).crossings;
  const orderRows = new Set(nodes.filter(n => n.type === 'Order').map(n => pos.get(n.id).y.toFixed(3)));
  assert.equal(orderRows.size, 1, 'symmetric orders left their centred row');
  const liveRows = new Set(['c1', 'o1', 'p1'].map(id => pos.get(id).y));
  assert.equal(liveRows.size, 3, 'symmetric rows collapsed onto each other');
  assert.ok(crossings < 80, `symmetric connectors still cross too often (${crossings})`);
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
  if (plan.edges.get('e3').show) assert.equal(edgeLabelCoversNodeName(plan), false, 'a shown short edge label still cannot cover a node name');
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

// Viewport pixels from the demo hierarchy drawing after PR #69 (39 nodes, order row packed ~31 px apart).
const DEMO_HIERARCHY_NODES = [
  { id: 'Customer:c1', label: 'Ada Park', x: 191.84, y: 136.04, r: 15.95, size: 15.95 },
  { id: 'Warehouse:Austin', label: 'Austin', x: 481.89, y: 741.96, r: 14.5, size: 14.5 },
  { id: 'Category:Bags', label: 'Bags', x: 450.79, y: 741.96, r: 13.05, size: 13.05 },
  { id: 'Customer:c2', label: 'Ben Ortiz', x: 347.34, y: 136.04, r: 15.95, size: 15.95 },
  { id: 'Customer:c3', label: 'Cy Mendes', x: 840.41, y: 136.04, r: 13.05, size: 13.05 },
  { id: 'Product:P4', label: 'Day Pack', x: 481.88, y: 539.99, r: 13.05, size: 13.05 },
  { id: 'Customer:c4', label: 'Dee Shah', x: 714.47, y: 136.04, r: 13.05, size: 13.05 },
  { id: 'Customer:c5', label: 'Eli Novak', x: 512.97, y: 136.04, r: 13.05, size: 13.05 },
  { id: 'Product:P5', label: 'Fleece', x: 840.41, y: 539.99, r: 13.05, size: 13.05 },
  { id: 'Category:Footwear', label: 'Footwear', x: 300.84, y: 741.96, r: 13.05, size: 13.05 },
  { id: 'Warehouse:Newark', label: 'Newark', x: 809.32, y: 741.96, r: 14.5, size: 14.5 },
  { id: 'Order:O1', label: 'O1', x: 176.3, y: 338.01, r: 12.73, size: 12.73 },
  { id: 'Order:O2', label: 'O2', x: 393.98, y: 338.01, r: 11.6, size: 11.6 },
  { id: 'Order:O3', label: 'O3 $', x: 809.32, y: 338.01, r: 13.62, size: 13.62 },
  { id: 'Order:O4', label: 'O4 $', x: 745.57, y: 338.01, r: 15.15, size: 15.15 },
  { id: 'Order:O5', label: 'O5', x: 456.17, y: 338.01, r: 10.97, size: 10.97 },
  { id: 'Order:O6', label: 'O6', x: 580.56, y: 338.01, r: 11.69, size: 11.69 },
  { id: 'Order:O7', label: 'O7 $', x: 933.7, y: 338.01, r: 13.62, size: 13.62 },
  { id: 'Order:O8', label: 'O8 $', x: 300.68, y: 338.01, r: 15.15, size: 15.15 },
  { id: 'Order:O9', label: 'O9 $', x: 776.66, y: 338.01, r: 13.62, size: 13.62 },
  { id: 'Order:O10', label: 'O10', x: 331.78, y: 338.01, r: 10.07, size: 10.07 },
  { id: 'Order:O11', label: 'O11 $', x: 487.27, y: 338.01, r: 14.11, size: 14.11 },
  { id: 'Order:O12', label: 'O12', x: 840.41, y: 338.01, r: 12.09, size: 12.09 },
  { id: 'Order:O13', label: 'O13 $', x: 207.39, y: 338.01, r: 14.25, size: 14.25 },
  { id: 'Order:O14', label: 'O14 $', x: 683.37, y: 338.01, r: 16.04, size: 16.04 },
  { id: 'Order:O15', label: 'O15', x: 362.88, y: 338.01, r: 8.55, size: 8.55 },
  { id: 'Order:O16', label: 'O16 $', x: 518.36, y: 338.01, r: 13.22, size: 13.22 },
  { id: 'Order:O17', label: 'O17 $', x: 871.51, y: 338.01, r: 14.51, size: 14.51 },
  { id: 'Order:O18', label: 'O18', x: 238.49, y: 338.01, r: 12.73, size: 12.73 },
  { id: 'Order:O19', label: 'O19 $', x: 714.47, y: 338.01, r: 15.15, size: 15.15 },
  { id: 'Order:O20', label: 'O20', x: 425.07, y: 338.01, r: 10.97, size: 10.97 },
  { id: 'Order:O21', label: 'O21', x: 549.46, y: 338.01, r: 11.69, size: 11.69 },
  { id: 'Order:O22', label: 'O22 $', x: 902.61, y: 338.01, r: 13.62, size: 13.62 },
  { id: 'Order:O23', label: 'O23 $', x: 269.59, y: 338.01, r: 15.15, size: 15.15 },
  { id: 'Category:Outerwear', label: 'Outerwear', x: 840.41, y: 741.96, r: 13.05, size: 13.05 },
  { id: 'Product:P2', label: 'Rain Shell', x: 714.47, y: 539.99, r: 13.05, size: 13.05 },
  { id: 'Warehouse:Reno', label: 'Reno', x: 683.37, y: 741.96, r: 14.5, size: 14.5 },
  { id: 'Product:P1', label: 'Trail Shoe', x: 222.94, y: 539.99, r: 13.05, size: 13.05 },
  { id: 'Product:P3', label: 'Wool Sock', x: 347.34, y: 539.99, r: 13.05, size: 13.05 },
];

test('demo hierarchy order labels stay visible when near slots are blocked but far slots have room', () => {
  const nodes = DEMO_HIERARCHY_NODES.map(n => ({ ...n, fontSize: 13, priority: n.size }));
  const plan = planGraphLabels({ nodes, edges: [] });
  const hiddenWanted = ['O9 $', 'O10', 'O12', 'O15', 'O18', 'O21'];
  for (const label of hiddenWanted) {
    const node = nodes.find(n => n.label === label);
    const rec = plan.nodes.get(node.id);
    assert.equal(rec.show, true, `${label} stayed hidden even though a far slot had room`);
    assert.ok(rec.fontSize >= MIN_LABEL_PX, `${label} dropped below ${MIN_LABEL_PX}px`);
  }
  // Names PR #69 already showed stay visible.
  for (const label of ['O1', 'O13 $', 'O23 $', 'O8 $', 'O2', 'O20', 'O5', 'O11 $', 'O16 $', 'O6', 'Ada Park', 'Trail Shoe']) {
    const node = nodes.find(n => n.label === label);
    assert.equal(plan.nodes.get(node.id).show, true, `${label} disappeared`);
  }
  assert.equal(countShownNodeLabels(plan), nodes.length, 'every demo hierarchy node label should show');
  assert.equal(countLabelOverlaps(plan), 0, 'shown labels overlapped');
  assert.equal(labelsAreReadable(plan), true);
  const o18 = plan.nodes.get('Order:O18');
  assert.equal(isFarLabelPosition(o18.position), true, 'O18 needs a far slot because neighbour glyphs block the near sides');
  const near = nodeLabelBox(nodes.find(n => n.id === 'Order:O18'), 13, 'above');
  const far = nodeLabelBox(nodes.find(n => n.id === 'Order:O18'), 13, 'above2');
  assert.ok(far.y < near.y, 'far above sits further from the order row');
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

test('auto routing is orthogonal routing: offset nodes get right-angle segments', () => {
  assert.equal(resolveRouting('auto', 'force'), 'orthogonal');
  assert.equal(resolveRouting('auto', 'hierarchy'), 'orthogonal');
  assert.equal(resolveRouting('slope', 'hierarchy'), 'slope');
  assert.equal(resolveRouting('straight', 'force'), 'straight');
  const source = { x: 0, y: 0 }, target = { x: 80, y: 50 };
  const ortho = routeEdge(source, target, { routing: 'auto', layoutKind: 'force', sourceRadius: 6, targetRadius: 6 });
  assert.equal(routeIsOrthogonal(ortho), true);
  assert.equal(isSlopeRoute(ortho), false);
  const hierarchy = routeSlope(source, target, { layoutKind: 'hierarchy', orientation: 'down', sourceRadius: 6, targetRadius: 6 });
  assert.equal(isSlopeRoute(hierarchy), true);
  assert.equal(routeIsOrthogonal(hierarchy), false, 'slope hierarchy route is not a right-angle step');
  const explicit = routeOrthogonal(source, target, { orientation: 'down' });
  assert.equal(routeIsOrthogonal(explicit), true);
  assert.equal(edgePathName('auto', 'force'), 'stepDown');
  assert.equal(edgePathName('auto', 'hierarchy', 'down'), 'stepDown');
  assert.equal(edgePathName('slope', 'hierarchy', 'down'), 'slopeDown');
  assert.equal(edgePathName('orthogonal', 'hierarchy', 'down'), 'stepDown');
});

test('edge labels stay visible when the midpoint is blocked but a side slot has room', () => {
  const nodes = [
    { id: 'a', x: 40, y: 80, r: 10, label: 'Ada Park', name: 'Ada Park', type: 'Customer', fontSize: 13, priority: 2 },
    { id: 'b', x: 280, y: 80, r: 10, label: 'Trail Shoe', name: 'Trail Shoe', type: 'Product', fontSize: 13, priority: 1 },
    { id: 'blocker', x: 160, y: 80, r: 10, label: 'Mid Name', name: 'Mid Name', type: 'Order', fontSize: 13, priority: 3 },
  ];
  const edges = [
    { id: 'e1', x1: 40, y1: 80, x2: 280, y2: 80, label: 'placed', fontSize: 11 },
  ];
  const midOnly = planGraphLabels({ nodes, edges });
  const candidates = edgeLabelCandidates(edges[0], 11);
  assert.ok(candidates.length > 1, 'planner offers more than the midpoint');
  assert.equal(midOnly.edges.get('e1').show, true, 'edge label with room beside the line stayed hidden');
  assert.equal(edgeLabelCoversNodeName(midOnly), false, 'shown edge label covered a node name');
  assert.equal(countLabelOverlaps(midOnly), 0);
  assert.equal(edgeLabelIsHorizontal(midOnly.edges.get('e1').angle), true);
  assert.ok(countShownEdgeLabels(midOnly) >= 1);
  const boxed = [];
  for (let i = 0; i < 96; i++) boxed.push({ id: 'p' + i, x: 10 + (i % 8) * 16, y: -90 + Math.floor(i / 8) * 16, r: 10, label: 'Packed ' + i, fontSize: 13, priority: 1 });
  const blocked = planGraphLabels({
    nodes: boxed,
    edges: [{ id: 'short', x1: 40, y1: 40, x2: 58, y2: 40, label: 'knows well enough', fontSize: 11 }],
  });
  assert.equal(blocked.edges.get('short').show, false, 'a label with no free slot stays hidden');
  assert.equal(edgeLabelCoversNodeName(blocked), false);
});

test('force default connectors stay orthogonal with right-angle turns, and force labels with room stay visible', () => {
  assert.equal(resolveRouting('auto', 'force'), 'orthogonal');
  assert.equal(overlayDrawsConnectors('auto', 'force'), true);
  assert.equal(overlayDrawsConnectors('slope', 'force'), false);
  const { nodes, links } = demoGraph();
  const pos = computeLayout({ nodes, links, options: { kind: 'force', incremental: false, seed: 1234 } });
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const n of nodes) { const p = pos.get(n.id); x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
  const scale = 520 / Math.max(1, Math.max(x1 - x0, y1 - y0));
  const viewNodes = nodes.map(n => {
    const p = pos.get(n.id);
    const node = { id: n.id, x: 80 + (p.x - x0) * scale, y: 80 + (p.y - y0) * scale, r: 16, label: n.label, name: n.label, type: n.type, fontSize: 13, priority: 1 };
    node.block = nodeBlockBox(node, 13);
    return node;
  });
  const byId = new Map(viewNodes.map(n => [n.id, n]));
  const viewEdges = [];
  let offset = 0, elbows = 0;
  for (const [i, l] of links.entries()) {
    const A = byId.get(l.source), B = byId.get(l.target);
    const points = routeEdge({ x: A.x, y: A.y }, { x: B.x, y: B.y }, { routing: 'auto', layoutKind: 'force', sourceBox: A.block, targetBox: B.block });
    assert.equal(routeIsOrthogonal(points), true, `${l.source}->${l.target} left a diagonal force connector`);
    if (Math.abs(A.x - B.x) > 8 && Math.abs(A.y - B.y) > 8) {
      offset++;
      assert.equal(isSlopeRoute(points), false, `${l.source}->${l.target} stayed a diagonal`);
      if (routeHasRightAngle(points)) elbows++;
    }
    viewEdges.push({ id: 'e' + i, x1: A.x, y1: A.y, x2: B.x, y2: B.y, points, label: i % 2 ? 'placed' : 'contains', fontSize: 11 });
  }
  assert.ok(offset >= 4, 'demo force layout should have offset connectors');
  assert.equal(elbows, offset, 'an offset force connector stayed a straight diagonal');
  const plan = planGraphLabels({ nodes: viewNodes, edges: viewEdges, blocks: true });
  assert.equal(edgeLabelCoversNodeName(plan), false, 'a shown force edge label covered a node name');
  assert.equal(countLabelOverlaps(plan), 0);
  const room = planGraphLabels({
    nodes: [
      { id: 'a', x: 60, y: 80, r: 16, label: 'Ada Park', name: 'Ada Park', type: 'Customer', fontSize: 13, priority: 2 },
      { id: 'b', x: 320, y: 180, r: 16, label: 'Trail Shoe', name: 'Trail Shoe', type: 'Product', fontSize: 13, priority: 1 },
    ],
    edges: [{
      id: 'room', x1: 60, y1: 80, x2: 320, y2: 180, label: 'placed', fontSize: 11,
      points: routeEdge({ x: 60, y: 80 }, { x: 320, y: 180 }, { routing: 'auto', layoutKind: 'force', sourceBox: nodeBlockBox({ x: 60, y: 80, label: 'Ada Park', name: 'Ada Park', type: 'Customer' }, 13), targetBox: nodeBlockBox({ x: 320, y: 180, label: 'Trail Shoe', name: 'Trail Shoe', type: 'Product' }, 13) }),
    }],
    blocks: true,
  });
  assert.equal(room.edges.get('room').show, true, 'a force edge label with room stayed hidden');
  assert.equal(edgeLabelCoversNodeName(room), false, 'the force edge label covered a node name');
  assert.ok(countShownEdgeLabels(plan) >= 6, `only ${countShownEdgeLabels(plan)} force edge labels showed`);
});

test('hierarchy tree rows stay even and siblings share one orthogonal bus', () => {
  const nodes = [
    { id: 'c1', type: 'Customer', label: 'Ada Park' }, { id: 'c2', type: 'Customer', label: 'Ben Ortiz' },
    { id: 'o1', type: 'Order', label: 'O1' }, { id: 'o2', type: 'Order', label: 'O2' }, { id: 'o3', type: 'Order', label: 'O3' },
    { id: 'o4', type: 'Order', label: 'O4' }, { id: 'o5', type: 'Order', label: 'O5' }, { id: 'o6', type: 'Order', label: 'O6' },
    { id: 'p1', type: 'Product', label: 'Trail Shoe' }, { id: 'p2', type: 'Product', label: 'Rain Shell' },
    { id: 'k1', type: 'Category', label: 'Footwear' }, { id: 'k2', type: 'Category', label: 'Bags' }, { id: 'k3', type: 'Category', label: 'Outerwear' },
    { id: 'w1', type: 'Warehouse', label: 'Reno' }, { id: 'w2', type: 'Warehouse', label: 'Austin' }, { id: 'w3', type: 'Warehouse', label: 'Newark' },
  ];
  const links = [
    { source: 'c1', target: 'o1' }, { source: 'c1', target: 'o2' }, { source: 'c1', target: 'o3' },
    { source: 'c2', target: 'o4' }, { source: 'c2', target: 'o5' }, { source: 'c2', target: 'o6' },
    { source: 'o1', target: 'p1' }, { source: 'o2', target: 'p1' }, { source: 'o3', target: 'p1' },
    { source: 'o4', target: 'p2' }, { source: 'o5', target: 'p2' }, { source: 'o6', target: 'p2' },
    { source: 'p1', target: 'k1' }, { source: 'p2', target: 'k3' }, { source: 'p1', target: 'k2' },
    { source: 'p1', target: 'w1' }, { source: 'p2', target: 'w2' }, { source: 'p2', target: 'w3' },
  ];
  const pos = computeLayout({ nodes, links, options: { kind: 'hierarchy', incremental: false, orientation: 'down' } });
  const rowYs = type => [...new Set(nodes.filter(n => n.type === type).map(n => +pos.get(n.id).y.toFixed(4)))];
  assert.equal(rowYs('Customer').length, 1, 'customers stay on one even row');
  assert.equal(rowYs('Product').length, 1, 'products stay on one even row');
  const leafYs = [...rowYs('Category'), ...rowYs('Warehouse')];
  assert.ok(leafYs.length <= 2, `leaf ranks split across ${leafYs.length} rows`);
  const parent = pos.get('c1');
  const kids = ['o1', 'o2', 'o3'].map(id => pos.get(id));
  const buses = kids.map(kid => {
    const points = routeHierarchyBus(
      { x: parent.x, y: parent.y },
      { x: kid.x, y: kid.y },
      { orientation: 'down', layoutKind: 'hierarchy', sourceBox: { x: parent.x - 20, y: parent.y - 12, w: 40, h: 24 }, targetBox: { x: kid.x - 16, y: kid.y - 12, w: 32, h: 24 } },
    );
    assert.equal(routeIsOrthogonal(points), true);
    const horizontal = points.filter((p, i) => i && Math.abs(p.y - points[i - 1].y) < 1e-6 && Math.abs(p.x - points[i - 1].x) > 1e-6);
    if (!horizontal.length) {
      assert.ok(Math.abs(parent.x - kid.x) < 1e-6, 'a sibling connector is missing the horizontal bus');
      return null;
    }
    return horizontal[0].y;
  }).filter(y => y != null);
  assert.ok(buses.length >= 2, 'offset siblings should drop from a horizontal bus');
  assert.ok(Math.max(...buses) - Math.min(...buses) < 1e-6, 'siblings do not share one bus channel');
  const routed = routeEdge({ x: parent.x, y: parent.y }, { x: kids[1].x, y: kids[1].y }, { routing: 'auto', layoutKind: 'hierarchy', orientation: 'down' });
  assert.equal(routeIsOrthogonal(routed), true);
});

test('force layout groups related blocks into relationship rows', () => {
  const nodes = [
    { id: 'c1', type: 'Customer', label: 'Ada Park' }, { id: 'c2', type: 'Customer', label: 'Ben Ortiz' },
    { id: 'o1', type: 'Order', label: 'O1' }, { id: 'o2', type: 'Order', label: 'O2' }, { id: 'o3', type: 'Order', label: 'O3' },
    { id: 'p1', type: 'Product', label: 'Trail Shoe' }, { id: 'p2', type: 'Product', label: 'Rain Shell' },
    { id: 'k1', type: 'Category', label: 'Footwear' }, { id: 'w1', type: 'Warehouse', label: 'Reno' },
  ];
  const links = [
    { source: 'c1', target: 'o1' }, { source: 'c1', target: 'o2' }, { source: 'c2', target: 'o3' },
    { source: 'o1', target: 'p1' }, { source: 'o2', target: 'p1' }, { source: 'o3', target: 'p2' },
    { source: 'p1', target: 'k1' }, { source: 'p2', target: 'w1' },
  ];
  const pos = computeLayout({ nodes, links, options: { kind: 'force', incremental: false, seed: 1234 } });
  const rowYs = type => [...new Set(nodes.filter(n => n.type === type).map(n => +pos.get(n.id).y.toFixed(4)))];
  assert.equal(rowYs('Customer').length, 1, 'force customers stayed off one row');
  assert.equal(rowYs('Order').length, 1, 'force orders stayed off one row');
  assert.equal(rowYs('Product').length, 1, 'force products stayed off one row');
  assert.ok(pos.get('c1').y > pos.get('o1').y && pos.get('o1').y > pos.get('p1').y, 'force rows are not parent-above-child');
  const parent = pos.get('c1');
  const kids = ['o1', 'o2'].map(id => pos.get(id));
  const buses = kids.map(kid => {
    const points = routeEdge({ x: parent.x, y: parent.y }, { x: kid.x, y: kid.y }, { routing: 'auto', layoutKind: 'force', orientation: 'down' });
    assert.equal(routeIsOrthogonal(points), true);
    const horizontal = points.filter((p, i) => i && Math.abs(p.y - points[i - 1].y) < 1e-6 && Math.abs(p.x - points[i - 1].x) > 1e-6);
    return horizontal[0]?.y;
  }).filter(y => y != null);
  assert.ok(buses.length >= 1, 'force siblings did not drop from a shared bus');
});

test('force layout opens gaps and aligns neighbours onto rows or columns', () => {
  const { nodes, links } = demoGraph();
  const pos = computeLayout({ nodes, links, options: { kind: 'force', incremental: false, seed: 1234 } });
  const ids = nodes.map(n => n.id);
  let minNN = Infinity;
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
    const a = pos.get(ids[i]), b = pos.get(ids[j]);
    minNN = Math.min(minNN, Math.hypot(a.x - b.x, a.y - b.y));
  }
  assert.ok(minNN >= 13.5, `force blocks stayed crowded: min distance ${minNN}`);
  const aligned = countAlignedForceEdges(pos, links, 2.5);
  assert.ok(aligned.fraction >= 0.2, `only ${aligned.aligned} of ${aligned.total} force edges share a row or column`);
});

test('labels reposition after a zoom or drag and stay readable', () => {
  const nodes = [
    { id: 'a', x: 80, y: 80, r: 16, label: 'Ada Park', name: 'Ada Park', type: 'Customer', fontSize: 13, priority: 2 },
    { id: 'b', x: 260, y: 180, r: 16, label: 'Trail Shoe', name: 'Trail Shoe', type: 'Product', fontSize: 13, priority: 1 },
  ];
  const edges = [{ id: 'e1', x1: 80, y1: 80, x2: 260, y2: 180, label: 'placed', fontSize: 11 }];
  const before = planGraphLabels({ nodes, edges, blocks: true });
  const moved = nodes.map(n => ({ ...n, x: n.x * 1.4 + 30, y: n.y * 1.4 + 20 }));
  const movedEdges = [{ id: 'e1', x1: moved[0].x, y1: moved[0].y, x2: moved[1].x, y2: moved[1].y, label: 'placed', fontSize: 11 }];
  const after = planGraphLabels({ nodes: moved, edges: movedEdges, blocks: true });
  assert.equal(countShownNodeLabels(after), 2);
  assert.equal(countLabelOverlaps(after), 0);
  assert.equal(edgeLabelCoversNodeName(after), false);
  assert.equal(edgeLabelIsHorizontal(after.edges.get('e1').angle), true);
  assert.notEqual(after.nodes.get('a').box.x, before.nodes.get('a').box.x, 'node label stayed at the old position after the move');
});

test('a crowded edge label appears when the edge or an endpoint asks for it', () => {
  const nodes = [];
  for (let i = 0; i < 96; i++) nodes.push({ id: 'p' + i, x: 10 + (i % 8) * 16, y: -90 + Math.floor(i / 8) * 16, r: 10, label: 'Packed name ' + i, name: 'Packed name ' + i, type: 'Order', fontSize: 13, priority: 1 });
  const edges = [{ id: 'short', x1: 40, y1: 40, x2: 56, y2: 40, label: 'knows well enough to hide', fontSize: 11 }];
  const hidden = planGraphLabels({ nodes, edges });
  assert.equal(hidden.edges.get('short').show, false, 'crowded edge label should start hidden');
  const revealed = planGraphLabels({ nodes, edges, forceEdges: ['short'] });
  assert.equal(revealed.edges.get('short').show, true, 'hover or selection did not reveal the crowded edge label');
  assert.equal(edgeLabelIsHorizontal(revealed.edges.get('short').angle), true);
});

test('label plan follows live graph changes and drops removed items', () => {
  const nodes = [
    { id: 'a', x: 60, y: 70, r: 16, label: 'Ada Park', name: 'Ada Park', type: 'Customer', fontSize: 13, priority: 2 },
    { id: 'b', x: 240, y: 70, r: 16, label: 'Trail Shoe', name: 'Trail Shoe', type: 'Product', fontSize: 13, priority: 1 },
  ];
  const edges = [{ id: 'e1', x1: 60, y1: 70, x2: 240, y2: 70, label: 'placed', fontSize: 11 }];
  const first = planGraphLabels({ nodes, edges, blocks: true });
  assert.equal(first.nodes.get('a').show, true);
  const renamed = planGraphLabels({
    nodes: [{ ...nodes[0], label: 'Ada P.', name: 'Ada P.' }, nodes[1]],
    edges: [{ ...edges[0], label: 'placed order' }],
    blocks: true,
  });
  assert.equal(renamed.nodes.has('a'), true);
  assert.equal(renamed.edges.get('e1').show, true);
  const removed = planGraphLabels({ nodes: [nodes[1]], edges: [], blocks: true });
  assert.equal(removed.nodes.has('a'), false, 'removed node stayed in the label plan');
  assert.equal(removed.edges.has('e1'), false, 'removed edge stayed in the label plan');
  assert.equal(removed.nodes.has('b'), true);
});

test('every crossing of two separate lines gets a jump and a shared bus does not', () => {
  const crossing = [
    { id: 'h', source: 'a', target: 'b', points: [{ x: 0, y: 20 }, { x: 80, y: 20 }] },
    { id: 'v', source: 'c', target: 'd', points: [{ x: 40, y: 0 }, { x: 40, y: 50 }] },
  ];
  const counted = countDrawnCrossings(crossing);
  assert.equal(counted.crossings, 1, 'the crossing counter missed a right-angle crossing');
  const jumped = insertCrossingHops(crossing);
  assert.equal(countCrossingJumps(jumped), counted.crossings, 'a crossing was drawn without a jump');
  assert.ok(jumped.some(route => route.jumps?.some(jump => jump.radius >= 3)), 'the jump has no bridge radius');
  const bus = [
    { id: 'left', source: 'p', target: 'c1', points: [{ x: 10, y: 0 }, { x: 10, y: 16 }, { x: 30, y: 16 }, { x: 30, y: 32 }] },
    { id: 'right', source: 'p', target: 'c2', points: [{ x: 10, y: 0 }, { x: 10, y: 16 }, { x: 60, y: 16 }, { x: 60, y: 32 }] },
  ];
  assert.equal(countDrawnCrossings(bus).crossings, 0, 'a shared bus was counted as a crossing');
  assert.equal(countCrossingJumps(insertCrossingHops(bus)), 0, 'a shared bus received a jump');
});

test('labels stay off crossings and jumps', () => {
  const nodes = [
    { id: 'a', x: 40, y: 40, r: 16, label: 'Ada Park', name: 'Ada Park', type: 'Customer', fontSize: 13, priority: 2 },
    { id: 'b', x: 220, y: 40, r: 16, label: 'Ben Ortiz', name: 'Ben Ortiz', type: 'Customer', fontSize: 13, priority: 1 },
  ];
  const routes = [
    { id: 'h', source: 'a', target: 'b', points: [{ x: 40, y: 120 }, { x: 220, y: 120 }] },
    { id: 'v', source: 'c', target: 'd', points: [{ x: 130, y: 80 }, { x: 130, y: 170 }] },
  ];
  const avoid = crossingAvoidBoxes(routes, 14);
  const edges = [{ id: 'h', x1: 40, y1: 120, x2: 220, y2: 120, points: routes[0].points, label: 'placed', fontSize: 11 }];
  const plan = planGraphLabels({ nodes, edges, blocks: true, avoid });
  const rec = plan.edges.get('h');
  const hit = avoid.some(box => rec.box.x < box.x + box.w && rec.box.x + rec.box.w > box.x && rec.box.y < box.y + box.h && rec.box.y + rec.box.h > box.y);
  assert.equal(rec.show, true, 'the relationship label stayed hidden even though a free slot exists');
  assert.equal(hit, false, 'a shown label sat on a crossing or jump');
});

test('reordering nodes within rows reduces route crossings', () => {
  const pos = new Map([
    ['a', { x: 0, y: 0 }], ['b', { x: 100, y: 0 }],
    ['c', { x: 100, y: 80 }], ['d', { x: 0, y: 80 }],
  ]);
  const links = [{ source: 'a', target: 'c' }, { source: 'b', target: 'd' }];
  const routesOf = () => links.map((l, i) => ({ id: 'e' + i, source: l.source, target: l.target, points: [pos.get(l.source), pos.get(l.target)] }));
  const before = countDrawnCrossings(routesOf()).crossings;
  reorderRowsByBarycenter(pos, links, { orientation: 'down' });
  const after = countDrawnCrossings(routesOf()).crossings;
  assert.ok(before >= 1, 'the crossed order should start with a crossing');
  assert.ok(after < before, `reordering did not reduce crossings (${before} -> ${after})`);
});

test('a same-row connector goes around a block instead of through its name', () => {
  const source = { x: 40, y: 80 }, target = { x: 260, y: 80 }, middle = { x: 110, y: 62, w: 80, h: 36 };
  const points = routeEdge(source, target, {
    routing: 'orthogonal', layoutKind: 'force', orientation: 'down',
    sourceBox: { x: 16, y: 62, w: 48, h: 36 }, targetBox: { x: 236, y: 62, w: 48, h: 36 },
    obstacles: [middle],
  });
  const hits = points.some((p, i) => i && p.y > middle.y && p.y < middle.y + middle.h && Math.max(points[i - 1].x, p.x) > middle.x && Math.min(points[i - 1].x, p.x) < middle.x + middle.w && Math.abs(points[i - 1].y - p.y) < 1e-6);
  assert.equal(hits, false, 'a connector ran through a block on the same row');
  assert.equal(routeIsOrthogonal(points), true);
});

test('a relationship label uses a farther slot when the near channel is blocked', () => {
  const nodes = [
    { id: 'a', x: 40, y: 40, r: 16, label: 'Ada Park', name: 'Ada Park', type: 'Customer', fontSize: 13, priority: 2 },
    { id: 'b', x: 280, y: 40, r: 16, label: 'Ben Ortiz', name: 'Ben Ortiz', type: 'Customer', fontSize: 13, priority: 1 },
  ];
  const edge = { id: 'h', x1: 40, y1: 140, x2: 280, y2: 140, points: [{ x: 40, y: 140 }, { x: 280, y: 140 }], label: 'placed', fontSize: 11 };
  const avoid = [{ x: 130, y: 128, w: 60, h: 24 }];
  const plan = planGraphLabels({ nodes, edges: [edge], blocks: true, avoid });
  const rec = plan.edges.get('h');
  assert.equal(rec.show, true, 'the relationship label stayed hidden even though a farther slot was free');
  const hit = avoid.some(box => rec.box.x < box.x + box.w && rec.box.x + rec.box.w > box.x && rec.box.y < box.y + box.h && rec.box.y + rec.box.h > box.y);
  assert.equal(hit, false, 'the recovered label sat on a crossing');
});

test('a connector between rows goes around a block on the row between them', () => {
  const source = { x: 40, y: 40 }, target = { x: 220, y: 200 };
  const middle = { x: 90, y: 100, w: 80, h: 36 };
  const points = routeEdge(source, target, {
    routing: 'orthogonal', layoutKind: 'force', orientation: 'down',
    sourceBox: { x: 16, y: 22, w: 48, h: 36 }, targetBox: { x: 196, y: 182, w: 48, h: 36 },
    obstacles: [middle],
  });
  const hits = points.some((p, i) => {
    if (!i) return false;
    const a = points[i - 1];
    const minx = Math.min(a.x, p.x), maxx = Math.max(a.x, p.x), miny = Math.min(a.y, p.y), maxy = Math.max(a.y, p.y);
    return maxx > middle.x + 1 && minx < middle.x + middle.w - 1 && maxy > middle.y + 1 && miny < middle.y + middle.h - 1;
  });
  assert.equal(hits, false, 'a connector ran through a block on the row between its ends');
  assert.equal(routeIsOrthogonal(points), true);
});

test('force leaves put categories and warehouses on separate rows', () => {
  const { nodes, links } = demoGraph();
  const pos = computeLayout({ nodes, links, options: { kind: 'force', incremental: false, seed: 1234 } });
  const categoryY = nodes.filter(n => n.type === 'Category').map(n => pos.get(n.id).y);
  const warehouseY = nodes.filter(n => n.type === 'Warehouse').map(n => pos.get(n.id).y);
  assert.ok(categoryY.length && warehouseY.length, 'demo graph is missing leaf types');
  const shared = categoryY.some(y => warehouseY.some(w => Math.abs(y - w) < 1));
  assert.equal(shared, false, 'categories and warehouses still share one force row');
});

test('zooming a drawing keeps the same crossing count when routes are only rescaled', () => {
  const routes = [
    { id: 'a', source: 'a1', target: 'a2', points: [{ x: 0, y: 10 }, { x: 40, y: 10 }] },
    { id: 'b', source: 'b1', target: 'b2', points: [{ x: 20, y: 0 }, { x: 20, y: 30 }] },
  ];
  const zoomed = routes.map(route => ({ ...route, points: route.points.map(p => ({ x: p.x * 1.25 + 8, y: p.y * 1.25 - 4 })) }));
  assert.equal(countDrawnCrossings(routes).crossings, 1);
  assert.equal(countDrawnCrossings(zoomed).crossings, countDrawnCrossings(routes).crossings, 'a zoom changed the crossing count');
  assert.equal(crossingsUnchangedByZoom(routes), true, 'a zoom changed the crossing count');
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
