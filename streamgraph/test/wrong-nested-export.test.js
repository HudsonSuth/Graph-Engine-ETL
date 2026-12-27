// Nested save/export (item 24): the real implementation keeps membership,
// collapse, and visual structure. NESTED_EXPORT_IMPL=wrong drops them, so this
// file passes normally and fails under the wrong switch.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeViewState } from '../explore/shared/saved-views.js';
import { captureNestedDrawing, exportDrawingPayload } from '../explore/shared/nested-drawing.js';
import { renderNestedCsv, renderNestedGraphML, renderNestedJson } from '../explore/shared/nested-export.js';
import { renderSvg } from '../explore/server/export-svg.js';

const drawing = exportDrawingPayload({
  containers: {
    on: true,
    collapsed: ['cat'],
    forest: { parentOf: { p1: 'cat' }, childrenOf: { cat: ['p1'] } },
  },
  swimLanes: {
    on: true,
    orientation: 'horizontal',
    groupBy: 'type',
    order: ['Product', 'Customer'],
    sizes: { Product: 160 },
    collapsed: [],
    assignment: { p1: 'Product', c1: 'Customer' },
    poolsOn: true,
    poolBy: 'shop',
    pools: [{ id: 'Catalog', label: 'Catalog', lanes: ['Product'] }, { id: 'Demand', label: 'Demand', lanes: ['Customer'] }],
    poolOrder: ['Demand', 'Catalog'],
    lanePool: { Product: 'Catalog', Customer: 'Demand' },
    poolCollapsed: ['Demand'],
  },
  forest: { parentOf: { p1: 'cat' }, childrenOf: { cat: ['p1'] } },
  laneBands: [
    { key: 'Product', label: 'Product', x: 0, y: 0, w: 200, h: 160, members: ['p1'], collapsed: false },
    { key: 'Customer', label: 'Customer', x: 0, y: 180, w: 200, h: 80, members: ['c1'], collapsed: false },
  ],
  poolBands: [
    { key: 'Demand', id: 'Demand', label: 'Demand', x: 0, y: 180, w: 240, h: 80, lanes: ['Customer'], collapsed: true },
    { key: 'Catalog', id: 'Catalog', label: 'Catalog', x: 0, y: 0, w: 240, h: 160, lanes: ['Product'], collapsed: false },
  ],
  containerBoxes: [
    { id: 'cat', label: 'Footwear', x: 10, y: 10, w: 80, h: 50, collapsed: true, childCount: 1 },
  ],
  layoutLabels: { lane: { template: '{name}' } },
});

const items = [
  { id: 'c1', kind: 'node', type: 'Customer', label: 'Ada Park' },
  { id: 'p1', kind: 'node', type: 'Product', label: 'Trail Shoe' },
  { id: 'cat', kind: 'node', type: 'Category', label: 'Footwear' },
];

test('nested drawing survives saved-view normalisation', () => {
  const captured = captureNestedDrawing({
    containers: { on: true, collapsed: ['cat'], forest: { parentOf: { p1: 'cat' } } },
    swimLanes: {
      on: true, orientation: 'vertical', groupBy: 'type', order: ['Customer', 'Product'],
      sizes: { Product: 140 }, collapsed: ['Customer'], assignment: { p1: 'Product', c1: 'Customer' },
      poolsOn: true, poolBy: 'shop', poolCollapsed: ['Demand'],
      pools: [{ id: 'Demand', label: 'Demand', lanes: ['Customer'] }],
      lanePool: { Customer: 'Demand' },
    },
    forest: { parentOf: { p1: 'cat' } },
    layoutLabels: { pool: { template: '{name}' } },
  });
  const state = normalizeViewState({ version: 1, nestedDrawing: captured });
  assert.ok(state.nestedDrawing, 'nested drawing must be kept');
  assert.equal(state.nestedDrawing.swimLanes.on, true);
  assert.equal(state.nestedDrawing.swimLanes.orientation, 'vertical');
  assert.deepEqual(state.nestedDrawing.swimLanes.order, ['Customer', 'Product']);
  assert.equal(state.nestedDrawing.swimLanes.sizes.Product, 140);
  assert.deepEqual(state.nestedDrawing.swimLanes.collapsed, ['Customer']);
  assert.equal(state.nestedDrawing.pools.on, true);
  assert.deepEqual(state.nestedDrawing.pools.collapsed, ['Demand']);
  assert.deepEqual(state.nestedDrawing.containers.collapsed, ['cat']);
  assert.equal(state.nestedDrawing.containers.membership.p1, 'cat');
  assert.equal(state.nestedDrawing.layoutLabels.pool.template, '{name}');
});

test('JSON GraphML CSV and SVG exports keep nested membership and collapse', () => {
  const json = JSON.parse(renderNestedJson(items, drawing));
  assert.ok(json.containers?.some(row => row.id === 'cat' && row.collapsed));
  assert.equal(json.swimLanes?.enabled, true);
  assert.equal(json.pools?.enabled, true);
  assert.equal(json.nodes.find(node => node.id === 'p1')?.laneId, 'Product');
  assert.equal(json.nodes.find(node => node.id === 'p1')?.containerId, 'cat');
  const graphml = renderNestedGraphML(items, drawing);
  assert.match(graphml, /containerId/);
  assert.match(graphml, /lane:Product/);
  assert.match(graphml, /pool:Demand/);
  const csv = renderNestedCsv(items, drawing);
  assert.match(csv, /container,lane,pool/);
  assert.match(csv, /p1,node,Product,Trail Shoe,,,cat,Product,Catalog/);
  const svg = renderSvg(items, {
    positions: { c1: [0, 200], p1: [40, 40], cat: [40, 80] },
    drawing,
  });
  assert.match(svg, /nested-pool/);
  assert.match(svg, /nested-lane/);
  assert.match(svg, /nested-container/);
});
