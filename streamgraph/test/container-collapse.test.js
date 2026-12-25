// Collapse and expand containers (analytical-plan item 21): summary nodes,
// boundary link rewiring, nested state, and in-place expand.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildContainmentForest } from '../explore/shared/container-nodes.js';
import {
  collapseContainerInPlace, containerCollapseView, emptyContainerCollapseState,
  expandContainerInPlace, summaryIdFor,
} from '../explore/shared/container-collapse.js';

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
  { id: 'nyc', type: 'Place', label: 'New York', properties: {} },
  { id: 'free', type: 'Warehouse', label: 'WH1', properties: {} },
];
const links = [
  { id: 'e1', source: 'p1', target: 'cat', type: 'IN_CATEGORY', directed: true },
  { id: 'e2', source: 'p2', target: 'cat', type: 'IN_CATEGORY', directed: true },
  { id: 'e3', source: 'p3', target: 'cat2', type: 'IN_CATEGORY', directed: true },
  { id: 'e4', source: 'cust', target: 'ord', type: 'PLACED', directed: true },
  { id: 'e5', source: 'ord', target: 'p1', type: 'CONTAINS', directed: true },
  { id: 'e6', source: 'ord', target: 'p2', type: 'CONTAINS', directed: true },
  { id: 'e7', source: 'hold', target: 'sub', type: 'owns', directed: true },
  { id: 'e8', source: 'bank', target: 'br', type: 'has_branch', directed: true },
  { id: 'e9', source: 'nyc', target: 'usa', type: 'IN', directed: true },
  { id: 'e10', source: 'free', target: 'p1', type: 'STOCKS', directed: true },
  { id: 'e11', source: 'p3', target: 'p1', type: 'RELATED', directed: true },
  { id: 'e12', source: 'cust', target: 'free', type: 'USES', directed: true },
];
const positions = {
  cat: { x: 100, y: 40 },
  cat2: { x: 220, y: 40 },
  p1: { x: 80, y: 90 },
  p2: { x: 130, y: 90 },
  p3: { x: 220, y: 90 },
  ord: { x: 40, y: 40 },
  cust: { x: 40, y: 0 },
  hold: { x: 40, y: 180 },
  sub: { x: 40, y: 220 },
  bank: { x: 40, y: 260 },
  br: { x: 40, y: 300 },
  usa: { x: 320, y: 180 },
  nyc: { x: 320, y: 220 },
  free: { x: 300, y: 40 },
};

function forest() {
  return buildContainmentForest(nodes, links);
}

function snapshot(ids, pos) {
  return Object.fromEntries(ids.map(id => [id, { ...pos[id] }]));
}

test('collapsing a container draws one summary node and hides descendants', () => {
  const built = forest();
  const collapsed = collapseContainerInPlace(emptyContainerCollapseState(), 'cat', {
    forest: built, nodes, links, positions,
  });
  assert.equal(collapsed.ok, true);
  assert.equal(collapsed.summaryId, 'cat');
  const visible = collapsed.view.nodes.map(node => node.id).sort();
  assert.equal(visible.includes('p1'), false);
  assert.equal(visible.includes('p2'), false);
  assert.equal(visible.includes('cat'), true);
  const summary = collapsed.view.nodes.find(node => node.id === 'cat');
  assert.equal(summary.containerSummary, true);
  assert.equal(summary.hiddenCount, 2);
  assert.match(summary.label, /2 hidden/);
  assert.equal(collapsed.positions.cat2.x, positions.cat2.x);
  assert.equal(collapsed.positions.free.y, positions.free.y);
  assert.equal(collapsed.positions.hold.x, positions.hold.x);
});

test('boundary links rewire onto the summary and internal links stay hidden', () => {
  const built = forest();
  const collapsed = collapseContainerInPlace(emptyContainerCollapseState(), 'cat', {
    forest: built, nodes, links, positions,
  });
  const meta = collapsed.view.metaEdges;
  const fromOrder = meta.find(edge => edge.source === 'ord' && edge.target === 'cat');
  const fromFree = meta.find(edge => edge.source === 'free' && edge.target === 'cat');
  const fromApparel = meta.find(edge => edge.source === 'p3' && edge.target === 'cat');
  assert.ok(fromOrder, 'order links into the category should rewire to the summary');
  assert.equal(fromOrder.count, 2);
  assert.equal(fromOrder.label, '×2');
  assert.equal(fromOrder.directed, true);
  assert.ok(fromFree);
  assert.equal(fromFree.count, 1);
  assert.ok(fromApparel);
  assert.equal(collapsed.view.internal.some(link => link.id === 'e1' || link.id === 'e2'), true);
  assert.equal(collapsed.view.links.some(link => link.id === 'e5' || link.id === 'e6' || link.id === 'e10'), false);
  assert.equal(collapsed.view.links.some(link => link.id === 'e12'), true);
  assert.equal(collapsed.view.links.some(link => link.id === 'e4'), true);
});

test('collapsing an outer container hides nested containers and keeps inner state', () => {
  const built = forest();
  const inner = collapseContainerInPlace(emptyContainerCollapseState(), 'sub', {
    forest: built, nodes, links, positions,
  });
  assert.equal(inner.view.nodes.some(node => node.id === 'bank' || node.id === 'br'), false);
  assert.equal(inner.view.nodes.some(node => node.id === 'sub'), true);
  const outer = collapseContainerInPlace(inner.state, 'hold', {
    forest: built, nodes, links, positions: inner.positions,
  });
  assert.deepEqual(outer.state.collapsed, ['hold', 'sub']);
  assert.equal(outer.view.nodes.some(node => node.id === 'sub' || node.id === 'bank' || node.id === 'br'), false);
  assert.equal(outer.view.nodes.some(node => node.id === 'hold'), true);
  const opened = expandContainerInPlace(outer.state, 'hold', {
    forest: built, nodes, links, positions: outer.positions,
  });
  assert.equal(opened.ok, true);
  assert.deepEqual(opened.state.collapsed, ['sub']);
  assert.equal(opened.view.nodes.some(node => node.id === 'sub'), true);
  assert.equal(opened.view.nodes.some(node => node.id === 'bank' || node.id === 'br'), false);
  const innerSummary = opened.view.nodes.find(node => node.id === 'sub');
  assert.equal(innerSummary.containerSummary, true);
  const fully = expandContainerInPlace(opened.state, 'sub', {
    forest: built, nodes, links, positions: opened.positions,
  });
  assert.equal(fully.view.nodes.some(node => node.id === 'bank'), true);
  assert.equal(fully.view.nodes.some(node => node.id === 'br'), true);
});

test('expanding a container restores children in place and leaves other nodes still', () => {
  const built = forest();
  const others = snapshot(['cat2', 'p3', 'ord', 'cust', 'hold', 'free'], positions);
  const collapsed = collapseContainerInPlace(emptyContainerCollapseState(), 'cat', {
    forest: built, nodes, links, positions,
  });
  const dragged = {
    ...collapsed.positions,
    cat2: { x: 240, y: 44 },
    free: { x: 310, y: 36 },
  };
  const expanded = expandContainerInPlace(collapsed.state, 'cat', {
    forest: built, nodes, links, positions: dragged,
  });
  assert.equal(expanded.ok, true);
  assert.deepEqual(expanded.positions.p1, positions.p1);
  assert.deepEqual(expanded.positions.p2, positions.p2);
  assert.deepEqual(expanded.positions.cat, positions.cat);
  assert.deepEqual(expanded.positions.cat2, { x: 240, y: 44 });
  assert.deepEqual(expanded.positions.free, { x: 310, y: 36 });
  assert.deepEqual(expanded.positions.ord, others.ord);
  assert.deepEqual(expanded.positions.cust, others.cust);
  assert.deepEqual(expanded.positions.hold, others.hold);
  assert.equal(expanded.view.metaEdges.length, 0);
  assert.equal(expanded.view.links.some(link => link.id === 'e5'), true);
  const view = containerCollapseView(expanded.state, {
    forest: built, nodes, links, positions: expanded.positions,
  });
  assert.equal(view.nodes.some(node => node.id === 'p1'), true);
});

test('a virtual continent container collapses into its own summary node', () => {
  const built = forest();
  const continent = built.containers.find(item => /North America/.test(item.label));
  assert.ok(continent);
  const summaryId = summaryIdFor(continent.id, built);
  assert.match(summaryId, /^cs:/);
  const collapsed = collapseContainerInPlace(emptyContainerCollapseState(), continent.id, {
    forest: built, nodes, links, positions,
  });
  assert.equal(collapsed.ok, true);
  assert.equal(collapsed.summaryId, summaryId);
  assert.equal(collapsed.view.nodes.some(node => node.id === 'usa' || node.id === 'nyc'), false);
  const summary = collapsed.view.nodes.find(node => node.id === summaryId);
  assert.ok(summary);
  assert.equal(summary.containerSummary, true);
  assert.match(summary.label, /hidden/);
  const expanded = expandContainerInPlace(collapsed.state, continent.id, {
    forest: built, nodes, links, positions: collapsed.positions,
  });
  assert.equal(expanded.view.nodes.some(node => node.id === summaryId), false);
  assert.deepEqual(expanded.positions.usa, positions.usa);
  assert.deepEqual(expanded.positions.nyc, positions.nyc);
  assert.deepEqual(expanded.positions.free, positions.free);
});
