// Pools and lane groups (analytical-plan item 23): group swim lanes into
// named pools, keep horizontal and vertical geometry clean, collapse a pool
// with cross-pool meta-edges, and nest containers inside a lane in a pool.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nodeBlockBox } from '../explore/shared/labels.js';
import { buildContainmentForest, containerBoxes, descendantsOf } from '../explore/shared/container-nodes.js';
import { layoutSwimLanes, nodeInsideLane } from '../explore/shared/swim-lanes.js';
import {
  POOL_HEADER, POOL_RAIL, UNASSIGNED_POOL, assignLaneToPool, collapsePoolInPlace,
  createPool, expandPoolInPlace, layoutSwimPools, poolContainsLane, renamePool,
  reorderPools, resolvePools, swimPoolView,
} from '../explore/shared/swim-pools.js';

const nodes = [
  { id: 'c1', type: 'Customer', label: 'Ada Park', properties: { pool: 'Demand' } },
  { id: 'c2', type: 'Customer', label: 'Bo Chen', properties: { pool: 'Demand' } },
  { id: 'o1', type: 'Order', label: 'O-100', properties: { pool: 'Demand' } },
  { id: 'o2', type: 'Order', label: 'O-101', properties: { pool: 'Demand' } },
  { id: 'cat', type: 'Category', label: 'Footwear', properties: { pool: 'Catalog' } },
  { id: 'p1', type: 'Product', label: 'Trail Shoe', properties: { pool: 'Catalog', parent: 'cat' } },
  { id: 'p2', type: 'Product', label: 'Wool Sock', properties: { pool: 'Catalog', parent: 'cat' } },
  { id: 'w1', type: 'Warehouse', label: 'WH1', properties: { pool: 'Catalog' } },
  { id: 'x1', type: 'Airport', label: 'SFO', properties: {} },
];
const links = [
  { id: 'e1', source: 'c1', target: 'o1', type: 'PLACED', directed: true },
  { id: 'e2', source: 'c2', target: 'o2', type: 'PLACED', directed: true },
  { id: 'e3', source: 'o1', target: 'p1', type: 'CONTAINS', directed: true },
  { id: 'e4', source: 'o2', target: 'p2', type: 'CONTAINS', directed: true },
  { id: 'e5', source: 'p1', target: 'w1', type: 'STOCKED_AT', directed: true },
  { id: 'e6', source: 'p1', target: 'cat', type: 'IN_CATEGORY', directed: true },
  { id: 'e7', source: 'p2', target: 'cat', type: 'IN_CATEGORY', directed: true },
];

function boxOf(node, positions) {
  const point = positions[node.id];
  return nodeBlockBox({
    id: node.id, x: point.x, y: point.y, label: node.label, name: node.label, type: node.type, fontSize: 13,
  });
}

function poolOf(laid, key) {
  return (laid.poolBands || laid.pools || []).find(pool => pool.key === key || pool.id === key);
}

function laneOf(laid, key) {
  return laid.bands.find(band => band.key === key);
}

function assertPoolGeometry(laid, orientation) {
  for (const pool of laid.poolBands) {
    const members = laid.bands.filter(band => pool.lanes.includes(band.key));
    assert.ok(members.length, `pool ${pool.key} should keep its lanes`);
    for (const lane of members) {
      assert.equal(poolContainsLane(pool, lane), true, `${lane.key} spilled out of pool ${pool.key}`);
      if (orientation === 'horizontal') {
        assert.ok(lane.x >= pool.x + POOL_RAIL - 0.5, 'lane header must sit to the right of the pool rail');
      } else {
        assert.ok(lane.y + lane.h <= pool.y + pool.h - POOL_HEADER + 0.5, 'lane header must sit below the pool header');
      }
    }
  }
  for (const node of nodes) {
    if (!laid.positions[node.id]) continue;
    const lane = laneOf(laid, laid.assignment[node.id]);
    if (!lane || lane.collapsed) continue;
    assert.equal(nodeInsideLane(boxOf(node, laid.positions), lane), true, `${node.id} spilled out of ${lane.key}`);
    const pool = laid.poolBands.find(entry => entry.lanes.includes(lane.key));
    if (pool) {
      const box = boxOf(node, laid.positions);
      assert.ok(box.x >= pool.x - 0.5 && box.y >= pool.y - 0.5
        && box.x + box.w <= pool.x + pool.w + 0.5
        && box.y + box.h <= pool.y + pool.h + 0.5, `${node.id} spilled out of pool ${pool.key}`);
    }
  }
}

test('pools stay off unless enabled and shop lanes group into Demand and Catalog pools', () => {
  const plain = layoutSwimLanes(nodes, links, { orientation: 'horizontal', groupBy: 'type' });
  assert.equal(plain.poolBands, undefined);
  const resolved = resolvePools(plain.order, { nodes, assignment: plain.assignment, poolBy: 'shop' });
  assert.ok(resolved.pools.some(pool => pool.id === 'Demand' && pool.lanes.includes('Customer') && pool.lanes.includes('Order')));
  assert.ok(resolved.pools.some(pool => pool.id === 'Catalog & Fulfillment' && pool.lanes.includes('Product')));
  assert.equal(resolved.lanePool.Airport, UNASSIGNED_POOL);
  const laid = layoutSwimPools(nodes, links, { orientation: 'horizontal', groupBy: 'type', poolBy: 'shop', poolsOn: true });
  assert.ok(poolOf(laid, 'Demand'));
  assert.ok(poolOf(laid, 'Catalog & Fulfillment'));
  assertPoolGeometry(laid, 'horizontal');
});

test('poolBy property groups lanes and parks unmapped lanes in Unassigned', () => {
  const laid = layoutSwimPools(nodes, links, { orientation: 'horizontal', groupBy: 'type', poolBy: 'pool', poolsOn: true });
  assert.equal(laid.lanePool.Customer, 'Demand');
  assert.equal(laid.lanePool.Product, 'Catalog');
  assert.equal(laid.lanePool.Airport, UNASSIGNED_POOL);
  assert.ok(poolOf(laid, 'Demand'));
  assert.ok(poolOf(laid, UNASSIGNED_POOL));
  assertPoolGeometry(laid, 'horizontal');
});

test('horizontal pool rails enclose member lanes without covering lane headers or cards', () => {
  const laid = layoutSwimPools(nodes, links, { orientation: 'horizontal', groupBy: 'type', poolBy: 'shop', poolsOn: true });
  const demand = poolOf(laid, 'Demand');
  const catalog = poolOf(laid, 'Catalog & Fulfillment');
  assert.ok(demand && catalog);
  assert.notEqual(demand.y, catalog.y);
  const customer = laneOf(laid, 'Customer');
  assert.ok(customer.x >= demand.x + POOL_RAIL - 0.5);
  assert.ok(customer.x >= demand.x + POOL_RAIL - 0.5);
  assertPoolGeometry(laid, 'horizontal');
});

test('vertical pool headers span column lanes without covering lane headers or cards', () => {
  const laid = layoutSwimPools(nodes, links, { orientation: 'vertical', groupBy: 'type', poolBy: 'shop', poolsOn: true });
  const demand = poolOf(laid, 'Demand');
  const customer = laneOf(laid, 'Customer');
  const order = laneOf(laid, 'Order');
  assert.ok(demand && customer && order);
  assert.ok(customer.x !== order.x, 'vertical lanes stay in columns');
  assert.ok(demand.w + 0.5 >= (Math.max(customer.x + customer.w, order.x + order.w) - Math.min(customer.x, order.x)));
  assertPoolGeometry(laid, 'vertical');
});

test('manual pool create, rename, assign, and reorder keep lanes inside their pool', () => {
  let state = { poolsOn: true, poolBy: 'shop', groupBy: 'type', pools: [], lanePool: {}, poolOrder: [] };
  const created = createPool(state, 'Returns');
  assert.equal(created.ok, true);
  state = created.state;
  const renamed = renamePool(state, 'Returns', 'After sales');
  assert.equal(renamed.ok, true);
  state = assignLaneToPool(renamed.state, 'Warehouse', 'After sales').state;
  const laid = layoutSwimPools(nodes, links, { ...state, orientation: 'horizontal', groupBy: 'type' });
  assert.equal(laid.lanePool.Warehouse, 'After sales');
  assert.ok(poolOf(laid, 'After sales').lanes.includes('Warehouse'));
  const moved = reorderPools({ ...state, poolOrder: laid.poolOrder }, 0, laid.poolOrder.length - 1);
  assert.equal(moved.ok, true);
  assert.equal(moved.order[moved.order.length - 1], laid.poolOrder[0]);
  assertPoolGeometry(laid, 'horizontal');
});

test('collapsing a pool hides its lanes and rewires cross-pool links', () => {
  const start = layoutSwimPools(nodes, links, { orientation: 'horizontal', groupBy: 'type', poolBy: 'shop', poolsOn: true });
  const collapsed = collapsePoolInPlace({
    poolsOn: true, poolBy: 'shop', groupBy: 'type', order: start.order, lanePool: start.lanePool, poolOrder: start.poolOrder,
  }, 'Catalog & Fulfillment', { nodes, links, positions: start.positions });
  assert.equal(collapsed.ok, true);
  assert.equal(collapsed.view.nodes.some(node => node.id === 'p1' || node.id === 'cat' || node.id === 'w1'), false);
  const summary = collapsed.view.nodes.find(node => node.poolSummary && node.summaryOf === 'Catalog & Fulfillment');
  assert.ok(summary);
  assert.match(summary.label, /hidden/);
  const fromOrder = collapsed.view.metaEdges.find(edge => edge.poolMeta && (edge.source === 'o1' || edge.target === 'o1' || edge.source === summary.id || edge.target === summary.id));
  assert.ok(fromOrder, 'cross-pool links should rewire onto the pool summary');
  assert.equal(collapsed.view.links.some(link => link.id === 'e3' || link.id === 'e5'), false);
  const expanded = expandPoolInPlace(collapsed.state, 'Catalog & Fulfillment', {
    nodes, links, positions: collapsed.positions,
  });
  assert.equal(expanded.ok, true);
  assert.equal(expanded.view.nodes.some(node => node.id === 'p1'), true);
  const view = swimPoolView(expanded.state, { nodes, links, positions: expanded.positions });
  assert.equal(view.hiddenMembers.includes('p1'), false);
});

test('nested containers stay inside a swim lane that sits inside a pool', () => {
  const forest = buildContainmentForest(nodes, links);
  assert.ok(forest.containers.some(container => container.id === 'cat'));
  const laid = layoutSwimPools(nodes, links, {
    orientation: 'horizontal',
    groupBy: 'type',
    poolBy: 'shop',
    poolsOn: true,
    containersOn: true,
    forest,
  });
  assert.equal(laid.assignment.p1, laid.assignment.cat, 'contained products stay with their category lane');
  const category = laneOf(laid, laid.assignment.cat);
  const catalog = poolOf(laid, 'Catalog & Fulfillment');
  assert.ok(category && catalog);
  assert.equal(poolContainsLane(catalog, category), true);
  const members = {};
  for (const node of nodes) {
    const point = laid.positions[node.id];
    if (!point) continue;
    const box = boxOf(node, laid.positions);
    members[node.id] = box;
  }
  const boxes = containerBoxes(forest, members);
  const catBox = boxes.find(box => box.id === 'cat');
  assert.ok(catBox);
  for (const child of descendantsOf(forest, 'cat')) {
    const childBox = members[child];
    if (!childBox) continue;
    assert.ok(childBox.x >= catBox.x - 1 && childBox.y >= catBox.y - 1
      && childBox.x + childBox.w <= catBox.x + catBox.w + 1
      && childBox.y + childBox.h <= catBox.y + catBox.h + 1, `${child} left its container`);
    assert.equal(nodeInsideLane(childBox, category), true, `${child} left the category lane`);
  }
  assert.equal(nodeInsideLane(members.cat, category), true);
  assertPoolGeometry(laid, 'horizontal');
});
