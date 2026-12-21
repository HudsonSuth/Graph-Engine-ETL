// Explicit supernodes: group a selection, collapse a community, combine meta-edges,
// expand in place, and keep member and neighbour positions.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMetaEdges, communityCollapseIds, communityMembers, emptySupernodeState,
  expandSupernodeInPlace, groupIntoSupernode, listCommunities, supernodeView,
} from '../explore/shared/supernodes.js';

const nodes = [
  { id: 'c1', label: 'Ada Park', type: 'Customer' },
  { id: 'c2', label: 'Ben Ortiz', type: 'Customer' },
  { id: 'o1', label: 'O1', type: 'Order' },
  { id: 'o2', label: 'O2', type: 'Order' },
  { id: 'p1', label: 'Trail Shoe', type: 'Product' },
  { id: 'p2', label: 'Camp Mug', type: 'Product' },
];
const links = [
  { id: 'e1', source: 'c1', target: 'o1', type: 'placed', directed: true },
  { id: 'e2', source: 'c1', target: 'o2', type: 'placed', directed: true },
  { id: 'e3', source: 'c2', target: 'o2', type: 'placed', directed: true },
  { id: 'e4', source: 'o1', target: 'p1', type: 'contains', directed: true },
  { id: 'e5', source: 'o2', target: 'p1', type: 'contains', directed: true },
  { id: 'e6', source: 'o2', target: 'p2', type: 'contains', directed: true },
  { id: 'e7', source: 'c1', target: 'c2', type: 'knows', directed: false },
];
const positions = {
  c1: { x: 0, y: 0 },
  c2: { x: 10, y: 0 },
  o1: { x: 0, y: 20 },
  o2: { x: 10, y: 20 },
  p1: { x: 0, y: 40 },
  p2: { x: 10, y: 40 },
};
const communities = { c1: 0, c2: 0, o1: 0, o2: 0, p1: 1, p2: 1 };

function snapshot(ids, pos) {
  return Object.fromEntries(ids.map(id => [id, { ...pos[id] }]));
}

test('grouping a selection replaces those nodes with one supernode at their centre', () => {
  const grouped = groupIntoSupernode(emptySupernodeState(), {
    ids: ['c1', 'c2', 'o1'],
    nodes, links, positions, kind: 'selection',
  });
  assert.equal(grouped.ok, true);
  assert.equal(grouped.group.count, 3);
  assert.match(grouped.group.label, /3 nodes/);
  assert.match(grouped.group.label, /Ada Park/);
  assert.deepEqual(grouped.group.members, ['c1', 'c2', 'o1']);
  assert.equal(grouped.group.x, (0 + 10 + 0) / 3);
  assert.equal(grouped.group.y, (0 + 0 + 20) / 3);
  const visible = grouped.view.nodes.map(node => node.id).sort();
  assert.deepEqual(visible, ['o2', 'p1', 'p2', grouped.group.id].sort());
  assert.equal(grouped.view.nodes.find(node => node.id === grouped.group.id).count, 3);
  assert.equal(grouped.positions.o2.x, 10);
  assert.equal(grouped.positions.p1.y, 40);
});

test('collapsing a community uses Analyze membership and makes one supernode', () => {
  const listed = listCommunities(communities);
  assert.equal(listed[0].id, '0');
  assert.equal(listed[0].count, 4);
  const members = communityMembers(communities, 0);
  assert.deepEqual(members, ['c1', 'c2', 'o1', 'o2']);
  const ids = communityCollapseIds(members, emptySupernodeState(), nodes.map(node => node.id));
  const collapsed = groupIntoSupernode(emptySupernodeState(), {
    ids, nodes, links, positions, community: 0, kind: 'community',
  });
  assert.equal(collapsed.ok, true);
  assert.equal(collapsed.group.label, 'Community 1 · 4 nodes');
  assert.deepEqual(collapsed.view.nodes.map(node => node.id).sort(), ['p1', 'p2', collapsed.group.id].sort());
});

test('meta-edges combine parallel links, keep direction, and hide internal links', () => {
  const grouped = groupIntoSupernode(emptySupernodeState(), {
    ids: ['o1', 'o2'], nodes, links, positions,
  });
  const sn = grouped.group.id;
  const meta = grouped.view.metaEdges;
  const into = meta.find(edge => edge.source === 'c1' && edge.target === sn);
  const fromC2 = meta.find(edge => edge.source === 'c2' && edge.target === sn);
  const toP1 = meta.find(edge => edge.source === sn && edge.target === 'p1');
  const toP2 = meta.find(edge => edge.source === sn && edge.target === 'p2');
  assert.equal(into.count, 2);
  assert.equal(into.directed, true);
  assert.equal(into.label, '×2');
  assert.equal(fromC2.count, 1);
  assert.equal(toP1.count, 2);
  assert.equal(toP1.directed, true);
  assert.equal(toP2.count, 1);
  assert.equal(meta.some(edge => edge.source === sn && edge.target === 'c1'), false);
  assert.equal(grouped.view.links.some(link => link.id === 'e4' || link.id === 'e5'), false);
  const customers = groupIntoSupernode(emptySupernodeState(), {
    ids: ['c1', 'c2'], nodes, links, positions,
  });
  assert.equal(customers.view.internal.some(link => link.id === 'e7'), true);
  assert.equal(customers.view.links.some(link => link.id === 'e7'), false);

  const undirected = buildMetaEdges(
    [{ id: 'u1', source: 'c1', target: 'p1', directed: false }, { id: 'u2', source: 'p1', target: 'c1', directed: false }],
    [{ id: 'sn:x', members: ['c1', 'c2'] }],
  );
  assert.equal(undirected.metaEdges.length, 1);
  assert.equal(undirected.metaEdges[0].directed, false);
  assert.equal(undirected.metaEdges[0].count, 2);
});

test('expanding a supernode restores members in place and leaves other nodes still', () => {
  const beforeOthers = snapshot(['o2', 'p1', 'p2'], positions);
  const grouped = groupIntoSupernode(emptySupernodeState(), {
    ids: ['c1', 'c2', 'o1'], nodes, links, positions,
  });
  const dragged = { ...grouped.positions, p2: { x: 18, y: 44 } };
  const expanded = expandSupernodeInPlace(grouped.state, grouped.group.id, {
    nodes, links, positions: dragged,
  });
  assert.equal(expanded.ok, true);
  assert.deepEqual(expanded.view.nodes.map(node => node.id).sort(), nodes.map(node => node.id).sort());
  assert.deepEqual(expanded.positions.c1, positions.c1);
  assert.deepEqual(expanded.positions.c2, positions.c2);
  assert.deepEqual(expanded.positions.o1, positions.o1);
  assert.deepEqual(expanded.positions.o2, beforeOthers.o2);
  assert.deepEqual(expanded.positions.p1, beforeOthers.p1);
  assert.deepEqual(expanded.positions.p2, { x: 18, y: 44 });
  assert.equal(expanded.view.metaEdges.length, 0);
  const view = supernodeView(expanded.state, { nodes, links, positions: expanded.positions });
  assert.equal(view.links.length, links.length);
});
