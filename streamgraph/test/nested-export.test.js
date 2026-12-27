// Save and export nested drawings (analytical-plan item 24): saved-view
// round-trip, legacy views, and JSON / GraphML / CSV / SVG nested structure.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { normalizeViewState } from '../explore/shared/saved-views.js';
import {
  applyNestedDrawing, captureNestedDrawing, emptyNestedDrawing, exportDrawingPayload,
} from '../explore/shared/nested-drawing.js';
import {
  nestedExportModel, renderNestedCsv, renderNestedGraphML, renderNestedJson,
} from '../explore/shared/nested-export.js';
import { renderSvg } from '../explore/server/export-svg.js';
import { SavedViewStore } from '../explore/server/views.js';
import { buildContainmentForest, containerBoxes } from '../explore/shared/container-nodes.js';
import { layoutSwimPools } from '../explore/shared/swim-pools.js';
import { emptySwimLaneState } from '../explore/shared/swim-lanes.js';
import { nodeBlockBox } from '../explore/shared/labels.js';
import { rectContains, rectsOverlap, regionGeometry } from '../explore/shared/layout-labels.js';

const nodes = [
  { id: 'c1', kind: 'node', type: 'Customer', label: 'Ada Park', properties: { pool: 'Demand' } },
  { id: 'o1', kind: 'node', type: 'Order', label: 'O-100', properties: { pool: 'Demand' } },
  { id: 'cat', kind: 'node', type: 'Category', label: 'Footwear', properties: { pool: 'Catalog' } },
  { id: 'p1', kind: 'node', type: 'Product', label: 'Trail Shoe', properties: { pool: 'Catalog', parent: 'cat' } },
  { id: 'w1', kind: 'node', type: 'Warehouse', label: 'WH1', properties: { pool: 'Catalog' } },
];
const links = [
  { id: 'e1', kind: 'link', type: 'PLACED', fromId: 'c1', toId: 'o1', source: 'c1', target: 'o1', directed: true },
  { id: 'e2', kind: 'link', type: 'CONTAINS', fromId: 'o1', toId: 'p1', source: 'o1', target: 'p1', directed: true },
  { id: 'e3', kind: 'link', type: 'IN_CATEGORY', fromId: 'p1', toId: 'cat', source: 'p1', target: 'cat', directed: true },
  { id: 'e4', kind: 'link', type: 'STOCKED_AT', fromId: 'p1', toId: 'w1', source: 'p1', target: 'w1', directed: true },
];

function laidOut(orientation = 'horizontal') {
  const forest = buildContainmentForest(nodes, links);
  const state = {
    ...emptySwimLaneState(),
    on: true,
    poolsOn: true,
    poolBy: 'shop',
    orientation,
    groupBy: 'type',
    order: ['Warehouse', 'Product', 'Category', 'Order', 'Customer'],
    sizes: { Product: 160 },
    collapsed: ['Warehouse'],
    poolCollapsed: ['Demand'],
  };
  const laid = layoutSwimPools(nodes, links, {
    ...state,
    forest,
    containersOn: true,
    collapsedContainers: ['cat'],
  });
  const members = {};
  for (const node of nodes) {
    const point = laid.positions[node.id];
    if (!point) continue;
    const box = nodeBlockBox({ id: node.id, x: point.x, y: point.y, label: node.label, name: node.label, type: node.type, fontSize: 13 });
    members[node.id] = { x: point.x - box.w / 2, y: point.y - box.h / 2, w: box.w, h: box.h };
  }
  const boxes = containerBoxes(forest, members, { collapsed: ['cat'], yUp: true });
  const drawing = exportDrawingPayload({
    containers: { on: true, collapsed: ['cat'], forest, mode: 'auto' },
    swimLanes: { ...state, assignment: laid.assignment, pools: laid.pools || state.pools, poolOrder: laid.poolOrder, lanePool: laid.lanePool },
    forest,
    laneBands: laid.bands,
    poolBands: laid.poolBands,
    containerBoxes: boxes,
    layoutLabels: { pool: { template: '{name} pool' } },
  });
  return { forest, laid, drawing, boxes };
}

test('legacy saved views without nested fields keep container/lane/pool defaults', () => {
  const warnings = [];
  const state = normalizeViewState({ version: 1, layout: { kind: 'force' }, selection: ['c1'] }, warnings);
  assert.equal(state.nestedDrawing, undefined);
  assert.equal(state.layout.kind, 'force');
  const live = { containers: { on: false, collapsed: new Set(['cat']) }, swimLanes: { on: true, poolsOn: true } };
  applyNestedDrawing(live, state.nestedDrawing || null);
  assert.equal(live.containers.on, true);
  assert.equal(live.swimLanes.on, false);
  assert.equal(live.swimLanes.poolsOn, false);
  assert.deepEqual([...live.containers.collapsed], []);
});

test('saved view store round-trips nested drawing membership, order, sizes, and collapse', () => {
  const { drawing } = laidOut();
  const dir = mkdtempSync(join(tmpdir(), 'sg-nested-views-'));
  try {
    const store = new SavedViewStore({ dir });
    const captured = captureNestedDrawing({
      containers: { on: true, collapsed: drawing.containers.collapsed, forest: { parentOf: drawing.containers.membership } },
      swimLanes: {
        on: true,
        orientation: drawing.swimLanes.orientation,
        groupBy: drawing.swimLanes.groupBy,
        order: drawing.swimLanes.order,
        sizes: drawing.swimLanes.sizes,
        collapsed: drawing.swimLanes.collapsed,
        assignment: drawing.swimLanes.membership,
        poolsOn: true,
        poolBy: drawing.pools.poolBy,
        pools: drawing.pools.pools,
        poolOrder: drawing.pools.poolOrder,
        lanePool: drawing.pools.lanePool,
        poolCollapsed: drawing.pools.collapsed,
      },
      forest: { parentOf: drawing.containers.membership },
      layoutLabels: drawing.layoutLabels,
    });
    const created = store.create({
      name: 'Nested shop',
      state: {
        version: 1,
        layout: { kind: 'force', nested: true, nestedChild: 'grid', nestedContainer: 'hierarchy' },
        nestedDrawing: captured,
      },
    });
    const loaded = store.get(created.view.id);
    assert.equal(loaded.state.layout.nested, true);
    assert.equal(loaded.state.nestedDrawing.swimLanes.on, true);
    assert.equal(loaded.state.nestedDrawing.pools.on, true);
    assert.deepEqual(loaded.state.nestedDrawing.swimLanes.order, captured.swimLanes.order);
    assert.equal(loaded.state.nestedDrawing.swimLanes.sizes.Product, 160);
    assert.deepEqual(loaded.state.nestedDrawing.swimLanes.collapsed, ['Warehouse']);
    assert.deepEqual(loaded.state.nestedDrawing.pools.collapsed, ['Demand']);
    assert.deepEqual(loaded.state.nestedDrawing.containers.collapsed, ['cat']);
    assert.equal(loaded.state.nestedDrawing.containers.membership.p1, 'cat');
    assert.equal(loaded.state.nestedDrawing.swimLanes.membership.p1, 'Category');
    assert.equal(loaded.state.nestedDrawing.layoutLabels.pool.template, '{name} pool');
    const again = new SavedViewStore({ dir }).get(created.view.id);
    assert.deepEqual(again.state.nestedDrawing, loaded.state.nestedDrawing);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('JSON GraphML and CSV exports include container lane and pool membership bounds and collapse', () => {
  const { drawing, laid } = laidOut();
  const items = [...nodes, ...links];
  const json = JSON.parse(renderNestedJson(items, drawing, { title: 'Shop' }));
  assert.ok(Array.isArray(json.containers) && json.containers.length);
  const cat = json.containers.find(row => row.id === 'cat');
  assert.ok(cat);
  assert.equal(cat.collapsed, true);
  assert.ok(cat.memberIds.includes('p1'));
  assert.ok(cat.bounds && Number.isFinite(cat.bounds.w));
  assert.equal(json.swimLanes.enabled, true);
  assert.equal(json.swimLanes.orientation, 'horizontal');
  const categoryLane = json.swimLanes.lanes.find(lane => lane.id === 'Category');
  assert.ok(categoryLane.memberIds.includes('p1'));
  assert.ok(Number.isFinite(categoryLane.size));
  assert.ok(categoryLane.bounds);
  assert.equal(json.swimLanes.lanes.find(lane => lane.id === 'Product')?.size ?? drawing.swimLanes.sizes.Product, 160);
  const warehouse = json.swimLanes.lanes.find(lane => lane.id === 'Warehouse');
  assert.equal(warehouse.collapsed, true);
  assert.equal(json.pools.enabled, true);
  const demand = json.pools.pools.find(pool => pool.id === 'Demand');
  assert.equal(demand.collapsed, true);
  assert.ok(demand.bounds);
  const product = json.nodes.find(node => node.id === 'p1');
  assert.equal(product.containerId, 'cat');
  assert.equal(product.parentContainerId, 'cat');
  assert.equal(product.laneId, 'Category');
  assert.ok(product.poolId);

  const graphml = renderNestedGraphML(items, drawing);
  assert.match(graphml, /<graphml /);
  assert.match(graphml, /attr.name="containerId"/);
  assert.match(graphml, /attr.name="laneId"/);
  assert.match(graphml, /attr.name="poolId"/);
  assert.match(graphml, /<node id="container:cat">/);
  assert.match(graphml, /<data key="d_collapsed">true<\/data>/);
  assert.match(graphml, /<node id="lane:Category">/);
  assert.match(graphml, /<node id="pool:Demand">/);

  const csv = renderNestedCsv(items, drawing);
  assert.match(csv.split('\n')[0], /container,lane,pool/);
  assert.match(csv, /p1,node,Product,Trail Shoe,,,cat,Category,/);

  const plain = JSON.parse(renderNestedJson(items, null));
  assert.equal(plain.containers, undefined);
  assert.equal(plain.swimLanes, undefined);
  assert.equal(plain.pools, undefined);
  assert.equal(plain.nodes[0].laneId, undefined);
  const plainCsv = renderNestedCsv(items, emptyNestedDrawing());
  assert.equal(plainCsv.split('\n')[0], 'id,kind,type,label,fromId,toId');
  assert.ok(laid.bands.length);
});

test('SVG export draws pool rails, lane headers, and container boxes', () => {
  const { drawing, laid } = laidOut();
  const positions = Object.fromEntries(Object.entries(laid.positions).map(([id, p]) => [id, [p.x, p.y]]));
  const svg = renderSvg([...nodes, ...links], { positions, title: 'Nested shop', drawing });
  assert.match(svg, /class="nested-pool/);
  assert.match(svg, /class="nested-lane/);
  assert.match(svg, /class="nested-container/);
  assert.match(svg, /nested-pool-label/);
  assert.match(svg, /nested-lane-label/);
  assert.match(svg, /nested-container-label/);
  const plain = renderSvg([...nodes, ...links], { positions, title: 'Plain' });
  assert.doesNotMatch(plain, /nested-pool/);
  assert.doesNotMatch(plain, /nested-lane/);
  const again = renderSvg([...nodes, ...links], { positions, title: 'Nested shop', drawing });
  assert.equal(svg, again);
});

function parseNestedSvg(svg) {
  const labels = [...svg.matchAll(/<text class="nested-(pool|lane|container)-label"[^>]*>([^<]*)<\/text>/g)]
    .map(match => ({ kind: match[1], text: match[2].replace(/&amp;/g, '&').replace(/&#39;/g, "'") }));
  const boxes = [...svg.matchAll(/<rect class="nested-(pool|lane|container)( collapsed)?" x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"/g)]
    .map(match => ({
      kind: match[1],
      collapsed: !!match[2],
      x: Number(match[3]),
      y: Number(match[4]),
      w: Number(match[5]),
      h: Number(match[6]),
    }));
  return { labels, boxes };
}

function svgFor(orientation) {
  const { drawing, laid } = laidOut(orientation);
  const positions = Object.fromEntries(Object.entries(laid.positions).map(([id, p]) => [id, [p.x, p.y]]));
  return { drawing, laid, svg: renderSvg([...nodes, ...links], { positions, title: 'Nested shop', drawing }) };
}

test('collapsed swim pool nested SVG omits inner lane boxes and labels', () => {
  const { drawing, svg } = svgFor('horizontal');
  const parsed = parseNestedSvg(svg);
  assert.ok(parsed.labels.some(label => label.kind === 'pool' && /\+ Demand/.test(label.text)));
  assert.equal(parsed.labels.some(label => label.kind === 'lane' && /Customer/.test(label.text)), false);
  assert.equal(parsed.boxes.filter(box => box.kind === 'lane' && box.collapsed).some(box => {
    const pool = parsed.boxes.find(entry => entry.kind === 'pool' && entry.collapsed);
    return pool && rectsOverlap(box, pool, 0.5);
  }), false);
  const json = JSON.parse(renderNestedJson([...nodes, ...links], drawing));
  assert.ok(json.swimLanes.lanes.some(lane => lane.id === 'Customer'));
  assert.equal(json.pools.pools.find(pool => pool.id === 'Demand')?.collapsed, true);
  const graphml = renderNestedGraphML([...nodes, ...links], drawing);
  assert.match(graphml, /lane:Customer/);
  const csv = renderNestedCsv([...nodes, ...links], drawing);
  assert.match(csv, /c1,node,Customer,Ada Park,/);
});

function assertContainersInsideLanes(svg, orientation) {
  const parsed = parseNestedSvg(svg);
  const lanes = parsed.boxes.filter(box => box.kind === 'lane' && !box.collapsed);
  const pools = parsed.boxes.filter(box => box.kind === 'pool' && !box.collapsed);
  const containers = parsed.boxes.filter(box => box.kind === 'container');
  assert.ok(containers.length, 'expected container boxes in nested SVG');
  for (const container of containers) {
    const cx = container.x + container.w / 2;
    const cy = container.y + container.h / 2;
    const lane = lanes.find(entry => cx >= entry.x && cx <= entry.x + entry.w && cy >= entry.y && cy <= entry.y + entry.h);
    assert.ok(lane, `container at ${container.x},${container.y} is not inside an expanded lane`);
    const geom = regionGeometry({
      outer: lane,
      orientation,
      collapsed: false,
      kind: 'lane',
      yUp: false,
    });
    assert.equal(rectContains(geom.contentRect, container, 0.51), true, `container spilled out of lane contentRect in ${orientation}`);
    assert.equal(rectsOverlap(container, geom.headerRect, 0.5), false, `container overlaps lane header in ${orientation}`);
    for (const pool of pools) {
      const poolGeom = regionGeometry({
        outer: pool,
        orientation,
        collapsed: false,
        kind: 'pool',
        yUp: false,
      });
      assert.equal(rectsOverlap(container, poolGeom.headerRect, 0.5), false, `container overlaps pool rail/header in ${orientation}`);
    }
  }
}

test('nested SVG container boxes stay inside lane contentRect in horizontal and vertical orientations', () => {
  assertContainersInsideLanes(svgFor('horizontal').svg, 'horizontal');
  assertContainersInsideLanes(svgFor('vertical').svg, 'vertical');
});
