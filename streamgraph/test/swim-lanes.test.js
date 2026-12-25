// Swim lanes (analytical-plan item 22): horizontal and vertical placement by
// type and by node property, reorder, resize, and collapse/expand with
// cross-lane link rewiring.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nodeBlockBox } from '../explore/shared/labels.js';
import {
  UNASSIGNED_LANE, assignNodesToLanes, collapseLaneInPlace, emptySwimLaneState,
  expandLaneInPlace, laneKeyFor, layoutSwimLanes, nodeInsideLane, reorderLanes,
  resizeLane, swimLaneView,
} from '../explore/shared/swim-lanes.js';

const nodes = [
  { id: 'c1', type: 'Customer', label: 'Ada Park', properties: { tier: 'gold', department: 'Sales' } },
  { id: 'c2', type: 'Customer', label: 'Bo Chen', properties: { tier: 'silver', department: 'Sales' } },
  { id: 'o1', type: 'Order', label: 'O-100', properties: { department: 'Ops' } },
  { id: 'o2', type: 'Order', label: 'O-101', properties: { department: 'Ops' } },
  { id: 'p1', type: 'Product', label: 'Trail Shoe', properties: { department: 'Catalog' } },
  { id: 'p2', type: 'Product', label: 'Wool Sock', properties: { department: 'Catalog' } },
  { id: 'w1', type: 'Warehouse', label: 'WH1', properties: {} },
  { id: 'usa', type: 'Country', label: 'United States', properties: { continent: 'North America' } },
  { id: 'can', type: 'Country', label: 'Canada', properties: { continent: 'North America' } },
  { id: 'fra', type: 'Country', label: 'France', properties: { continent: 'Europe' } },
];
const links = [
  { id: 'e1', source: 'c1', target: 'o1', type: 'PLACED', directed: true },
  { id: 'e2', source: 'c2', target: 'o2', type: 'PLACED', directed: true },
  { id: 'e3', source: 'o1', target: 'p1', type: 'CONTAINS', directed: true },
  { id: 'e4', source: 'o2', target: 'p2', type: 'CONTAINS', directed: true },
  { id: 'e5', source: 'p1', target: 'w1', type: 'STOCKED_AT', directed: true },
  { id: 'e6', source: 'p1', target: 'p2', type: 'RELATED', directed: true },
  { id: 'e7', source: 'usa', target: 'can', type: 'NEAR', directed: false },
];

function boxOf(node, positions) {
  const point = positions[node.id];
  return nodeBlockBox({
    id: node.id,
    x: point.x,
    y: point.y,
    label: node.label,
    name: node.label,
    type: node.type,
    fontSize: 13,
  });
}

function bandOf(laid, key) {
  return laid.bands.find(band => band.key === key);
}

function assertInside(laid, subset = nodes) {
  for (const node of subset) {
    const key = laid.assignment[node.id];
    const band = bandOf(laid, key);
    assert.ok(band, `missing lane ${key}`);
    assert.equal(nodeInsideLane(boxOf(node, laid.positions), band), true, `${node.id} spilled out of ${key}`);
  }
}

test('horizontal swim lanes place nodes by type and keep them inside the band', () => {
  const laid = layoutSwimLanes(nodes, links, { orientation: 'horizontal', groupBy: 'type' });
  assert.equal(laid.assignment.c1, 'Customer');
  assert.equal(laid.assignment.o1, 'Order');
  assert.equal(laid.assignment.p1, 'Product');
  const customer = bandOf(laid, 'Customer');
  const order = bandOf(laid, 'Order');
  assert.ok(customer && order);
  assert.ok(customer.y !== order.y, 'horizontal lanes should occupy different rows');
  assert.equal(laid.positions.c1.y === laid.positions.o1.y, false);
  const customerYs = ['c1', 'c2'].map(id => laid.positions[id].y);
  assert.ok(Math.max(...customerYs) - Math.min(...customerYs) < customer.h);
  assertInside(laid);
});

test('vertical swim lanes place nodes by type in columns', () => {
  const laid = layoutSwimLanes(nodes, links, { orientation: 'vertical', groupBy: 'type' });
  const customer = bandOf(laid, 'Customer');
  const product = bandOf(laid, 'Product');
  assert.ok(customer && product);
  assert.ok(customer.x !== product.x, 'vertical lanes should occupy different columns');
  assert.equal(laid.positions.c1.x === laid.positions.p1.x, false);
  assertInside(laid);
});

test('swim lanes group by a categorical node property and park missing values in Unassigned', () => {
  assert.equal(laneKeyFor(nodes.find(node => node.id === 'c1'), 'department'), 'Sales');
  assert.equal(laneKeyFor(nodes.find(node => node.id === 'w1'), 'department'), UNASSIGNED_LANE);
  const assigned = assignNodesToLanes(nodes, 'department');
  assert.deepEqual(assigned.lanes.get('Sales').sort(), ['c1', 'c2']);
  assert.ok(assigned.lanes.get(UNASSIGNED_LANE).includes('w1'));
  const laid = layoutSwimLanes(nodes, links, { orientation: 'horizontal', groupBy: 'department' });
  assert.equal(laid.assignment.usa, UNASSIGNED_LANE);
  assert.ok(bandOf(laid, 'Sales'));
  assert.ok(bandOf(laid, UNASSIGNED_LANE));
  assertInside(laid);
  const byContinent = layoutSwimLanes(nodes.filter(node => node.type === 'Country'), links, {
    orientation: 'vertical',
    groupBy: 'continent',
  });
  assert.equal(byContinent.assignment.usa, 'North America');
  assert.equal(byContinent.assignment.fra, 'Europe');
  assertInside(byContinent, nodes.filter(node => node.type === 'Country'));
});

test('reordering lanes moves each band and its nodes together', () => {
  const start = layoutSwimLanes(nodes, links, { orientation: 'horizontal', groupBy: 'type' });
  const from = start.order.indexOf('Customer');
  const to = start.order.indexOf('Product');
  const moved = reorderLanes({ ...emptySwimLaneState(), on: true, groupBy: 'type', order: start.order }, from, to, {
    nodes, positions: start.positions,
  });
  assert.equal(moved.ok, true);
  assert.equal(moved.order[to], 'Customer');
  const customer = moved.bands.find(band => band.key === 'Customer');
  const product = moved.bands.find(band => band.key === 'Product');
  assert.ok(customer && product);
  assert.notEqual(start.bands.find(band => band.key === 'Customer').y, customer.y);
  assert.equal(nodeInsideLane(boxOf(nodes.find(node => node.id === 'c1'), moved.positions), customer), true);
  assert.equal(nodeInsideLane(boxOf(nodes.find(node => node.id === 'p1'), moved.positions), product), true);
  const vertical = layoutSwimLanes(nodes, links, { orientation: 'vertical', groupBy: 'type' });
  const vMoved = reorderLanes({
    ...emptySwimLaneState(), on: true, orientation: 'vertical', groupBy: 'type', order: vertical.order,
  }, 0, vertical.order.length - 1, { nodes, positions: vertical.positions });
  assert.equal(vMoved.ok, true);
  assert.equal(vMoved.order[vMoved.order.length - 1], vertical.order[0]);
  const movedBand = vMoved.bands.find(band => band.key === vertical.order[0]);
  const sample = nodes.find(node => vMoved.state && vertical.assignment[node.id] === vertical.order[0]);
  assert.equal(nodeInsideLane(boxOf(sample, vMoved.positions), movedBand), true);
});

test('resizing a lane changes its breadth and keeps nodes inside', () => {
  const start = layoutSwimLanes(nodes, links, { orientation: 'horizontal', groupBy: 'type' });
  const customer = start.bands.find(band => band.key === 'Customer');
  const taller = resizeLane({
    ...emptySwimLaneState(), on: true, groupBy: 'type', order: start.order, sizes: {},
  }, 'Customer', customer.h + 80, { nodes, positions: start.positions });
  const grown = taller.bands.find(band => band.key === 'Customer');
  assert.ok(grown.h > customer.h, 'horizontal resize should change lane height');
  assert.equal(nodeInsideLane(boxOf(nodes.find(node => node.id === 'c1'), taller.positions), grown), true);
  assert.equal(nodeInsideLane(boxOf(nodes.find(node => node.id === 'c2'), taller.positions), grown), true);

  const vertical = layoutSwimLanes(nodes, links, { orientation: 'vertical', groupBy: 'type' });
  const product = vertical.bands.find(band => band.key === 'Product');
  const wider = resizeLane({
    ...emptySwimLaneState(), on: true, orientation: 'vertical', groupBy: 'type', order: vertical.order,
  }, 'Product', product.w + 70, { nodes, positions: vertical.positions });
  const grownCol = wider.bands.find(band => band.key === 'Product');
  assert.ok(grownCol.w > product.w, 'vertical resize should change lane width');
  assert.equal(nodeInsideLane(boxOf(nodes.find(node => node.id === 'p1'), wider.positions), grownCol), true);
});

test('collapsing a lane hides its nodes and rewires cross-lane links', () => {
  const start = layoutSwimLanes(nodes, links, { orientation: 'horizontal', groupBy: 'type' });
  const collapsed = collapseLaneInPlace({
    ...emptySwimLaneState(), on: true, groupBy: 'type', order: start.order,
  }, 'Product', { nodes, links, positions: start.positions });
  assert.equal(collapsed.ok, true);
  assert.equal(collapsed.view.nodes.some(node => node.id === 'p1' || node.id === 'p2'), false);
  const summary = collapsed.view.nodes.find(node => node.laneSummary && node.summaryOf === 'Product');
  assert.ok(summary);
  assert.match(summary.label, /hidden/);
  const fromOrder = collapsed.view.metaEdges.find(edge => edge.source === 'o1' && edge.target === summary.id);
  const toWarehouse = collapsed.view.metaEdges.find(edge => edge.source === summary.id && edge.target === 'w1');
  assert.ok(fromOrder, 'order links into the product lane should rewire to the summary');
  assert.ok(toWarehouse, 'product links out of the lane should rewire to the summary');
  assert.equal(collapsed.view.internal.some(link => link.id === 'e6'), true);
  assert.equal(collapsed.view.links.some(link => link.id === 'e3' || link.id === 'e5' || link.id === 'e6'), false);
  assert.equal(collapsed.view.links.some(link => link.id === 'e1'), true);
  const others = ['c1', 'o1', 'w1'];
  for (const id of others) {
    assert.equal(Number.isFinite(collapsed.positions[id].x), true);
  }
});

test('expanding a lane restores its nodes in place and leaves other lanes still', () => {
  const start = layoutSwimLanes(nodes, links, { orientation: 'horizontal', groupBy: 'type' });
  const collapsed = collapseLaneInPlace({
    ...emptySwimLaneState(), on: true, groupBy: 'type', order: start.order,
  }, 'Order', { nodes, links, positions: start.positions });
  const expanded = expandLaneInPlace(collapsed.state, 'Order', {
    nodes, links, positions: collapsed.positions,
  });
  assert.equal(expanded.ok, true);
  assert.equal(expanded.view.nodes.some(node => node.id === 'o1'), true);
  assert.equal(expanded.view.nodes.some(node => node.id === 'o2'), true);
  assert.equal(expanded.view.metaEdges.length, 0);
  assert.equal(expanded.view.links.some(link => link.id === 'e1'), true);
  const laid = layoutSwimLanes(nodes, links, { ...expanded.state, orientation: 'horizontal', groupBy: 'type' });
  assertInside(laid);
  const view = swimLaneView(expanded.state, { nodes, links, positions: expanded.positions });
  assert.equal(view.hiddenMembers.length, 0);
});
