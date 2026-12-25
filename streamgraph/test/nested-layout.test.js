// Nested layout (analytical-plan item 20): children inside containers, sibling
// containers apart, nested levels, crossing ports, and default layout unchanged.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeLayout } from '../explore/shared/layouts.js';
import {
  nestedContainmentReport, nestedLayout, nestedLayoutOptions, routeHitsContainerPort,
  routeNestedEdge, routingObstacles,
} from '../explore/shared/nested-layout.js';
import { buildContainmentForest, crossingLinks } from '../explore/shared/container-nodes.js';
import { insertCrossingHops, routeIsOrthogonal } from '../explore/shared/routing.js';

const nodes = [
  { id: 'cat', type: 'Category', label: 'Footwear', properties: {} },
  { id: 'cat2', type: 'Category', label: 'Apparel', properties: {} },
  { id: 'p1', type: 'Product', label: 'Trail Shoe', properties: {} },
  { id: 'p2', type: 'Product', label: 'Wool Sock', properties: {} },
  { id: 'p3', type: 'Product', label: 'Rain Coat', properties: {} },
  { id: 'ord', type: 'Order', label: 'O1', properties: {} },
  { id: 'cust', type: 'Customer', label: 'Ada Park', properties: {} },
  { id: 'hold', type: 'LegalEntity', label: 'Hold Co', properties: {} },
  { id: 'sub', type: 'LegalEntity', label: 'Sub Co', properties: { parent: 'hold' } },
  { id: 'bank', type: 'LegalEntity', label: 'Bank', properties: { parentId: 'sub' } },
  { id: 'br', type: 'Branch', label: 'Branch', properties: {} },
  { id: 'usa', type: 'Country', label: 'United States', properties: { continent: 'North America' } },
  { id: 'can', type: 'Country', label: 'Canada', properties: { continent: 'North America' } },
  { id: 'nyc', type: 'Place', label: 'New York', properties: {} },
  { id: 'yyz', type: 'Place', label: 'Toronto', properties: {} },
  { id: 'free', type: 'Warehouse', label: 'WH1', properties: {} },
  { id: 'secret', type: 'Product', label: 'Hidden SKU', properties: { parent: 'cat' } },
];
const links = [
  { id: 'e1', source: 'p1', target: 'cat', type: 'IN_CATEGORY' },
  { id: 'e2', source: 'p2', target: 'cat', type: 'IN_CATEGORY' },
  { id: 'e3', source: 'p3', target: 'cat2', type: 'IN_CATEGORY' },
  { id: 'e4', source: 'cust', target: 'ord', type: 'PLACED' },
  { id: 'e5', source: 'ord', target: 'p1', type: 'CONTAINS' },
  { id: 'e6', source: 'hold', target: 'sub', type: 'owns' },
  { id: 'e7', source: 'bank', target: 'br', type: 'has_branch' },
  { id: 'e8', source: 'nyc', target: 'usa', type: 'IN' },
  { id: 'e9', source: 'yyz', target: 'can', type: 'IN' },
  { id: 'e10', source: 'secret', target: 'cat', type: 'IN_CATEGORY' },
];

function visible(allowed = nodes.map(node => node.id)) {
  return {
    nodes: nodes.filter(node => allowed.includes(node.id)),
    links: links.filter(link => allowed.includes(link.source) && allowed.includes(link.target)),
    allowed,
  };
}

test('nested layout is off by default and ordinary layouts stay the same', () => {
  assert.equal(nestedLayoutOptions({}).nested, false);
  const graph = visible();
  const plain = computeLayout({ nodes: graph.nodes, links: graph.links, options: { kind: 'grid', incremental: false } });
  const still = computeLayout({ nodes: graph.nodes, links: graph.links, options: { kind: 'grid', incremental: false, nested: false } });
  for (const node of graph.nodes) assert.deepEqual(plain.get(node.id), still.get(node.id));
});

test('children sit inside their container and sibling containers stay apart', () => {
  const graph = visible(nodes.map(node => node.id).filter(id => id !== 'secret'));
  const pos = nestedLayout(graph.nodes, graph.links, { nested: true, nestedChild: 'hierarchy', nestedContainer: 'hierarchy' });
  const report = nestedContainmentReport(graph.nodes, graph.links, pos, { allowedIds: graph.allowed });
  assert.equal(report.outside.length, 0, `children outside: ${JSON.stringify(report.outside)}`);
  assert.equal(report.siblingOverlaps.length, 0, `sibling overlap: ${JSON.stringify(report.siblingOverlaps)}`);
  const cat = report.boxes.find(box => box.id === 'cat');
  const cat2 = report.boxes.find(box => box.id === 'cat2');
  const cust = report.boxes.find(box => box.id === 'cust');
  assert.ok(cat && cat2 && cust);
  assert.ok(report.members.p1.x >= cat.x && report.members.p1.x + report.members.p1.w <= cat.x + cat.w);
});

test('nested containers stay inside their parent and keep a nested level', () => {
  const graph = visible();
  const pos = nestedLayout(graph.nodes, graph.links, { nested: true });
  const report = nestedContainmentReport(graph.nodes, graph.links, pos);
  const hold = report.boxes.find(box => box.id === 'hold');
  const sub = report.boxes.find(box => box.id === 'sub');
  const bank = report.boxes.find(box => box.id === 'bank');
  const continent = report.boxes.find(box => /North America/.test(box.label));
  const usa = report.boxes.find(box => box.id === 'usa');
  assert.ok(hold && sub && bank && continent && usa);
  assert.equal(sub.depth, 1);
  assert.equal(bank.depth, 2);
  assert.ok(sub.x >= hold.x && sub.y >= hold.y && sub.x + sub.w <= hold.x + hold.w && sub.y + sub.h <= hold.y + hold.h);
  assert.ok(bank.x >= sub.x && bank.y >= sub.y && bank.x + bank.w <= sub.x + sub.w && bank.y + bank.h <= sub.y + sub.h);
  assert.ok(usa.x >= continent.x && usa.y >= continent.y && usa.x + usa.w <= continent.x + continent.w && usa.y + usa.h <= continent.y + continent.h);
});

test('grid and force child layouts still keep children inside containers', () => {
  const graph = visible();
  for (const nestedChild of ['grid', 'force', 'circular']) {
    const pos = nestedLayout(graph.nodes, graph.links, { nested: true, nestedChild, nestedContainer: 'grid' });
    const report = nestedContainmentReport(graph.nodes, graph.links, pos);
    assert.equal(report.outside.length, 0, `${nestedChild} left children outside`);
    assert.equal(report.siblingOverlaps.length, 0, `${nestedChild} overlapped sibling containers`);
  }
});

test('crossing links route to ports on the container boundary and stay orthogonal', () => {
  const graph = visible();
  const pos = nestedLayout(graph.nodes, graph.links, { nested: true });
  const report = nestedContainmentReport(graph.nodes, graph.links, pos);
  const forest = buildContainmentForest(graph.nodes, graph.links);
  assert.ok(crossingLinks(graph.links, forest).some(link => link.id === 'e5'));
  const source = pos.get('ord');
  const target = pos.get('p1');
  const points = routeNestedEdge(source, target, {
    forest,
    boxes: report.boxes,
    sourceId: 'ord',
    targetId: 'p1',
    sourceBox: report.members.ord,
    targetBox: report.members.p1,
    routing: 'orthogonal',
    layoutKind: 'hierarchy',
  });
  assert.equal(routeIsOrthogonal(points), true);
  assert.equal(routeHitsContainerPort(points, report.boxes.filter(box => box.id === 'cust' || box.id === 'cat')), true);
  const hops = insertCrossingHops([
    { id: 'a', points, source: 'ord', target: 'p1' },
    { id: 'b', points: [{ x: points[0].x - 40, y: points[0].y + 20 }, { x: points[0].x + 80, y: points[0].y + 20 }], source: 'x', target: 'y' },
  ]);
  assert.ok(Array.isArray(hops));
});

test('nested layout does not place a node the viewer cannot see', () => {
  const allowed = nodes.map(node => node.id).filter(id => id !== 'secret');
  const graph = visible(allowed);
  const pos = nestedLayout(graph.nodes, graph.links, { nested: true }, { allowedIds: allowed });
  assert.equal(pos.has('secret'), false);
  const report = nestedContainmentReport(graph.nodes, graph.links, pos, { allowedIds: allowed });
  const cat = report.boxes.find(box => box.id === 'cat');
  assert.ok(cat);
  assert.equal(report.outside.length, 0);
});

test('computeLayout with nested on uses the nested placement', () => {
  const graph = visible();
  const pos = computeLayout({
    nodes: graph.nodes,
    links: graph.links,
    options: { kind: 'force', nested: true, incremental: false },
  });
  const report = nestedContainmentReport(graph.nodes, graph.links, pos);
  assert.equal(report.outside.length, 0);
  assert.equal(report.siblingOverlaps.length, 0);
});

test('nested routing keeps block obstacles when generic LOD skips them', () => {
  const blocks = [{ x: 0, y: 0, w: 20, h: 10 }, { x: 40, y: 0, w: 20, h: 10 }];
  const routeNodes = blocks.map((block, i) => ({ id: 'n' + i, x: block.x, y: block.y, block }));
  assert.deepEqual(routingObstacles({ obstacleRouting: true }, false, routeNodes), blocks);
  assert.deepEqual(routingObstacles({ obstacleRouting: false }, false, routeNodes), []);
  assert.deepEqual(routingObstacles({ obstacleRouting: false }, true, routeNodes), blocks, 'nested routes keep sibling blocks on large graphs');
});
