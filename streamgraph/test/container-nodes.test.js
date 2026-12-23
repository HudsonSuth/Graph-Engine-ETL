// Container nodes (analytical-plan item 19): parent boxes, nesting, move, collapse,
// crossing links, and access-filtered membership.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContainmentForest, childInsideParent, containerBoxes, crossingLinks,
  descendantsOf, hiddenByCollapsedContainers, membershipForViewer, moveContainer,
  nestingDepth, nestingStyle,
} from '../explore/shared/container-nodes.js';

const nodes = [
  { id: 'cat', type: 'Category', label: 'Footwear', properties: {} },
  { id: 'p1', type: 'Product', label: 'Trail Shoe', properties: {} },
  { id: 'p2', type: 'Product', label: 'Wool Sock', properties: {} },
  { id: 'ord', type: 'Order', label: 'O1', properties: {} },
  { id: 'cust', type: 'Customer', label: 'Ada Park', properties: {} },
  { id: 'hold', type: 'LegalEntity', label: 'Hold Co', properties: {} },
  { id: 'sub', type: 'LegalEntity', label: 'Sub Co', properties: { parent: 'hold' } },
  { id: 'bank', type: 'LegalEntity', label: 'Bank', properties: { parentId: 'sub' } },
  { id: 'br', type: 'Branch', label: 'Branch', properties: {} },
  { id: 'usa', type: 'Country', label: 'United States', properties: { continent: 'North America' } },
  { id: 'nyc', type: 'Place', label: 'New York', properties: {} },
  { id: 'secret', type: 'Product', label: 'Hidden SKU', properties: { parent: 'cat' } },
];
const links = [
  { id: 'e1', source: 'p1', target: 'cat', type: 'IN_CATEGORY' },
  { id: 'e2', source: 'p2', target: 'cat', type: 'IN_CATEGORY' },
  { id: 'e3', source: 'cust', target: 'ord', type: 'PLACED' },
  { id: 'e4', source: 'ord', target: 'p1', type: 'CONTAINS' },
  { id: 'e5', source: 'hold', target: 'sub', type: 'owns' },
  { id: 'e6', source: 'bank', target: 'br', type: 'has_branch' },
  { id: 'e7', source: 'nyc', target: 'usa', type: 'IN' },
  { id: 'e8', source: 'secret', target: 'cat', type: 'IN_CATEGORY' },
];

const members = {
  cat: { x: 100, y: 40, w: 70, h: 28 },
  p1: { x: 70, y: 90, w: 70, h: 28 },
  p2: { x: 150, y: 90, w: 70, h: 28 },
  ord: { x: 260, y: 90, w: 50, h: 28 },
  cust: { x: 260, y: 40, w: 70, h: 28 },
  hold: { x: 40, y: 200, w: 70, h: 28 },
  sub: { x: 40, y: 250, w: 70, h: 28 },
  bank: { x: 40, y: 300, w: 70, h: 28 },
  br: { x: 40, y: 350, w: 70, h: 28 },
  usa: { x: 400, y: 200, w: 90, h: 28 },
  nyc: { x: 400, y: 250, w: 70, h: 28 },
};

function forestFor(allowed = nodes.map(node => node.id)) {
  return buildContainmentForest(nodes, links, { allowedIds: allowed });
}

test('containment starts from parent properties and containment links', () => {
  const forest = forestFor();
  assert.equal(forest.parentOf.p1, 'cat');
  assert.equal(forest.parentOf.ord, 'cust');
  assert.equal(forest.parentOf.sub, 'hold');
  assert.equal(forest.parentOf.bank, 'sub');
  assert.equal(forest.parentOf.br, 'bank');
  assert.equal(forest.parentOf.nyc, 'usa');
  assert.match(forest.parentOf.usa, /North America/);
  assert.ok(forest.containers.some(item => item.id === 'cat' && item.children.includes('p1')));
});

test('a parent box holds its children and nested boxes keep their depth', () => {
  const forest = forestFor();
  const boxes = containerBoxes(forest, members);
  const category = boxes.find(box => box.id === 'cat');
  const holding = boxes.find(box => box.id === 'hold');
  const sub = boxes.find(box => box.id === 'sub');
  const bank = boxes.find(box => box.id === 'bank');
  assert.ok(category, 'category container missing');
  assert.equal(childInsideParent(members.p1, category), true, 'child sits outside its parent box');
  assert.equal(childInsideParent(members.p2, category), true);
  assert.ok(holding && sub && bank);
  assert.equal(nestingDepth(forest, 'hold'), 0);
  assert.equal(nestingDepth(forest, 'sub'), 1);
  assert.equal(nestingDepth(forest, 'bank'), 2);
  assert.equal(childInsideParent(sub, holding), true, 'nested container sits outside its parent');
  assert.equal(childInsideParent(bank, sub), true);
  assert.notEqual(nestingStyle(0).dash.join(','), nestingStyle(1).dash.join(','));
  assert.ok(nestingStyle(1).pad > 0);
});

test('moving a parent moves its children and nested descendants', () => {
  const forest = forestFor();
  const positions = Object.fromEntries(Object.entries(members).map(([id, box]) => [id, { x: box.x, y: box.y }]));
  const moved = moveContainer(positions, forest, 'hold', 15, -8);
  assert.equal(moved.hold.x, positions.hold.x + 15);
  assert.equal(moved.sub.x, positions.sub.x + 15);
  assert.equal(moved.bank.y, positions.bank.y - 8);
  assert.equal(moved.br.x, positions.br.x + 15);
  assert.equal(moved.cat.x, positions.cat.x);
});

test('collapsing a parent hides its children and keeps nested state', () => {
  const forest = forestFor();
  const hidden = hiddenByCollapsedContainers(forest, new Set(['hold']));
  assert.deepEqual([...hidden].sort(), ['bank', 'br', 'sub']);
  const still = hiddenByCollapsedContainers(forest, new Set(['sub']));
  assert.deepEqual([...still].sort(), ['bank', 'br']);
  const boxes = containerBoxes(forest, members, { collapsed: new Set(['hold']) });
  const holding = boxes.find(box => box.id === 'hold');
  assert.equal(holding.collapsed, true);
  assert.equal(childInsideParent(members.hold, holding), true);
});

test('ordinary links can cross container boundaries', () => {
  const forest = forestFor();
  const crossed = crossingLinks(links, forest);
  assert.ok(crossed.some(link => link.id === 'e4'), 'CONTAINS should cross from the order into the category');
  assert.equal(crossed.some(link => link.id === 'e1'), false);
});

test('container membership does not reveal nodes the viewer cannot see', () => {
  const allowed = nodes.map(node => node.id).filter(id => id !== 'secret');
  const forest = forestFor(allowed);
  assert.equal(forest.parentOf.secret, undefined);
  const view = membershipForViewer(forest, allowed);
  const category = view.find(item => item.id === 'cat');
  assert.ok(category);
  assert.equal(category.children.includes('secret'), false);
  assert.equal(category.children.includes('p1'), true);
  const leaked = membershipForViewer(forestFor(), allowed).find(item => item.id === 'cat');
  assert.equal(leaked.children.includes('secret'), false);
});

test('geo continent groups nest countries that contain places', () => {
  const forest = forestFor();
  const continent = forest.containers.find(item => /North America/.test(item.label));
  assert.ok(continent);
  assert.ok(descendantsOf(forest, continent.id).includes('usa'));
  assert.ok(descendantsOf(forest, continent.id).includes('nyc'));
  assert.ok(nestingDepth(forest, 'nyc') >= 2);
});
