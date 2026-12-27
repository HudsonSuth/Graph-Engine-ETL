// Grouped layout labeling: shared header/content geometry, zero overlap for
// pools, lanes, and nested containers, collapsed summary captions, and the
// extensible labeler registry.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nodeBlockBox } from '../explore/shared/labels.js';
import { buildContainmentForest, containerBoxes, descendantsOf } from '../explore/shared/container-nodes.js';
import { layoutSwimLanes } from '../explore/shared/swim-lanes.js';
import { layoutSwimPools, collapsePoolInPlace } from '../explore/shared/swim-pools.js';
import {
  applyLayoutLabelOverrides, contentFits, deoverlapLayoutLabels, formatLayoutLabel,
  getLayoutLabeler, headerAvoidBoxes, rectContains, rectsOverlap, regionGeometry,
  registerLayoutLabeler, resetLayoutLabelers,
} from '../explore/shared/layout-labels.js';

const nodes = [
  { id: 'c1', type: 'Customer', label: 'Ada Park', properties: { pool: 'Demand' } },
  { id: 'c2', type: 'Customer', label: 'Bo Chen', properties: { pool: 'Demand' } },
  { id: 'o1', type: 'Order', label: 'O-100', properties: { pool: 'Demand' } },
  { id: 'o2', type: 'Order', label: 'O-101', properties: { pool: 'Demand' } },
  { id: 'cat', type: 'Category', label: 'Footwear', properties: { pool: 'Catalog' } },
  { id: 'p1', type: 'Product', label: 'Trail Shoe', properties: { pool: 'Catalog', parent: 'cat' } },
  { id: 'p2', type: 'Product', label: 'Wool Sock', properties: { pool: 'Catalog', parent: 'cat' } },
  { id: 'w1', type: 'Warehouse', label: 'WH1', properties: { pool: 'Catalog' } },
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

function memberBoxes(laid) {
  const members = {};
  for (const node of nodes) {
    if (!laid.positions[node.id]) continue;
    members[node.id] = boxOf(node, laid.positions);
  }
  return members;
}

test('region geometry keeps headerRect disjoint from contentRect for every placement', () => {
  const outer = { x: 10, y: 20, w: 240, h: 160 };
  for (const headerPlacement of ['left-rail', 'top-bar', 'top-left-chip']) {
    for (const yUp of [false, true]) {
      const geom = regionGeometry({ outer, headerPlacement, kind: 'pool', yUp, orientation: headerPlacement === 'left-rail' ? 'horizontal' : 'vertical' });
      assert.equal(rectsOverlap(geom.headerRect, geom.contentRect), false, `${headerPlacement} yUp=${yUp} header overlaps content`);
      assert.equal(rectContains(outer, geom.headerRect), true);
      assert.equal(rectContains(outer, geom.contentRect), true);
    }
  }
  const collapsed = regionGeometry({ outer: { x: 0, y: 0, w: 320, h: 40 }, collapsed: true, kind: 'pool', orientation: 'horizontal', yUp: true });
  const labelBox = { x: collapsed.labelAnchor.x, y: collapsed.labelAnchor.y - 8, w: 140, h: 16 };
  const summaryBox = { x: collapsed.summaryAnchor.x - 8, y: collapsed.summaryAnchor.y - 8, w: 16, h: 16 };
  assert.equal(rectsOverlap(labelBox, summaryBox), false, 'collapsed summary anchor overlaps its header label');
});

test('custom registered labeler formats captions and style overrides apply', () => {
  resetLayoutLabelers();
  registerLayoutLabeler('phase', {
    template: '{badge}{name} [{count}]',
    format: (data) => `Phase ${data.name} · ${data.count} steps`,
    colors: { light: { text: '#123456' }, dark: { text: '#abcdef' } },
  });
  assert.equal(formatLayoutLabel('phase', { name: 'Intake', count: 4 }), 'Phase Intake · 4 steps');
  applyLayoutLabelOverrides({ layoutLabels: { pool: { template: '{name}/{count}' } } });
  assert.equal(formatLayoutLabel('pool', { name: 'Demand', count: 13, collapsed: false }), 'Demand/13');
  assert.equal(getLayoutLabeler('phase').colors.dark.text, '#abcdef');
  resetLayoutLabelers();
  assert.match(formatLayoutLabel('lane', { name: 'Order', count: 2 }), /Order/);
});

function assertGroupedGeometry(laid, orientation, forest = null) {
  const members = memberBoxes(laid);
  const containers = forest ? containerBoxes(forest, members, { yUp: true }) : [];
  for (const pool of laid.poolBands || []) {
    assert.ok(pool.headerRect && pool.contentRect, `pool ${pool.key} is missing geometry`);
    assert.equal(rectsOverlap(pool.headerRect, pool.contentRect), false, `pool ${pool.key} header overlaps its content`);
    for (const lane of laid.bands.filter(band => pool.lanes.includes(band.key))) {
      assert.equal(rectsOverlap(pool.headerRect, lane.headerRect), false, `pool ${pool.key} header overlaps lane ${lane.key} header`);
      assert.equal(rectContains(pool.contentRect, { x: lane.x, y: lane.y, w: lane.w, h: lane.h }, 1.5) || rectContains(pool, lane, 1.5), true);
      for (const box of containers) {
        if (lane.members?.includes(box.id) || descendantsOf(forest, box.id).some(id => lane.members?.includes(id))) {
          assert.equal(rectsOverlap(pool.headerRect, box), false, `pool header overlaps container ${box.id}`);
        }
      }
      for (const id of lane.members || []) {
        if (!members[id] || lane.collapsed) continue;
        assert.equal(rectsOverlap(pool.headerRect, members[id]), false, `pool header overlaps card ${id}`);
      }
    }
  }
  for (const lane of laid.bands) {
    assert.ok(lane.headerRect && lane.contentRect, `lane ${lane.key} is missing geometry`);
    assert.equal(rectsOverlap(lane.headerRect, lane.contentRect), false, `lane ${lane.key} header overlaps its content`);
    if (lane.collapsed) continue;
    for (const id of lane.members || []) {
      if (!members[id]) continue;
      assert.equal(rectsOverlap(lane.headerRect, members[id]), false, `lane ${lane.key} header overlaps card ${id}`);
      assert.equal(rectContains(lane.contentRect, members[id], 1.5), true, `${id} left lane ${lane.key} contentRect`);
    }
    for (const box of containers) {
      const owned = lane.members?.includes(box.id) || (forest && descendantsOf(forest, box.id).some(id => lane.members?.includes(id)));
      if (!owned) continue;
      assert.equal(rectsOverlap(lane.headerRect, box), false, `lane ${lane.key} header overlaps container ${box.id}`);
      assert.equal(rectContains(lane.contentRect, box, 2), true, `container ${box.id} left lane ${lane.key} contentRect in ${orientation}`);
    }
  }
}

test('horizontal pool rails stay clear of lane headers, containers, and cards', () => {
  const forest = buildContainmentForest(nodes, links);
  const laid = layoutSwimPools(nodes, links, {
    orientation: 'horizontal', groupBy: 'type', poolBy: 'shop', poolsOn: true, containersOn: true, forest,
  });
  assertGroupedGeometry(laid, 'horizontal', forest);
});

test('vertical pool headers stay clear and columns fit nested containers', () => {
  const forest = buildContainmentForest(nodes, links);
  const laid = layoutSwimPools(nodes, links, {
    orientation: 'vertical', groupBy: 'type', poolBy: 'shop', poolsOn: true, containersOn: true, forest,
  });
  assertGroupedGeometry(laid, 'vertical', forest);
  const category = laid.bands.find(band => band.key === 'Category');
  const members = memberBoxes(laid);
  const boxes = containerBoxes(forest, members, { yUp: true });
  const catBox = boxes.find(box => box.id === 'cat');
  assert.ok(category && catBox);
  assert.equal(rectContains(category.contentRect, catBox, 2), true, 'category container spilled out of its column');
});

test('lane headers stay clear of cards when pools are off', () => {
  const laid = layoutSwimLanes(nodes, links, { orientation: 'horizontal', groupBy: 'type' });
  const members = memberBoxes(laid);
  for (const lane of laid.bands) {
    for (const id of lane.members || []) {
      if (!members[id]) continue;
      assert.equal(rectsOverlap(lane.headerRect, members[id]), false);
      assert.equal(rectContains(lane.contentRect, members[id], 1.5), true);
    }
  }
});

test('collapsed pool summary anchor does not overlap its header label', () => {
  const start = layoutSwimPools(nodes, links, { orientation: 'horizontal', groupBy: 'type', poolBy: 'shop', poolsOn: true });
  const collapsed = collapsePoolInPlace({
    poolsOn: true, poolBy: 'shop', groupBy: 'type', order: start.order, lanePool: start.lanePool, poolOrder: start.poolOrder,
  }, 'Catalog & Fulfillment', { nodes, links, positions: start.positions });
  const pool = (collapsed.pools || []).find(entry => entry.key === 'Catalog & Fulfillment');
  assert.ok(pool?.collapsed);
  const summary = collapsed.positions[collapsed.summaryId];
  const labelBox = { x: pool.labelAnchor.x, y: pool.labelAnchor.y - 8, w: 160, h: 16 };
  const summaryBox = { x: summary.x - 10, y: summary.y - 10, w: 20, h: 20 };
  assert.equal(rectsOverlap(labelBox, summaryBox), false, 'collapsed pool summary sits on its header label');
  const demand = (collapsed.pools || []).find(entry => entry.key === 'Demand');
  assert.equal(rectsOverlap(demand.headerRect, demand.contentRect), false);
});

test('header avoid boxes keep de-overlapped captions off region headers', () => {
  const header = { x: 0, y: 0, w: 200, h: 28 };
  const labels = [
    { id: 'contains-a', box: { x: 40, y: 8, w: 70, h: 14 }, priority: 1 },
    { id: 'contains-b', box: { x: 50, y: 10, w: 70, h: 14 }, priority: 1 },
    { id: 'contains-c', box: { x: 46, y: 9, w: 70, h: 14 }, priority: 1 },
    { id: 'contains-d', box: { x: 52, y: 11, w: 70, h: 14 }, priority: 1 },
  ];
  const placed = deoverlapLayoutLabels(labels, headerAvoidBoxes([{ headerRect: header }]));
  for (const box of placed.values()) {
    assert.equal(rectsOverlap(box, header), false, 'a de-overlapped caption still sits on the header');
  }
  const values = [...placed.values()];
  assert.equal(rectsOverlap(values[0], values[1]), false, 'stacked captions still overlap each other');
  assert.equal(contentFits({ x: 0, y: 40, w: 200, h: 80 }, [{ x: 10, y: 50, w: 40, h: 20 }]), true);
});
