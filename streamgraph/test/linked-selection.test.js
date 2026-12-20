import { test } from 'node:test';
import assert from 'node:assert/strict';
import { branchChildren, graphTree, inspectorFields, linkedRows, markTreeSelection, treePlacement } from '../explore/shared/selection.js';

test('selecting a node marks the same item in the tree and table rows', () => {
  const rows = linkedRows([
    { id: 'c1', label: 'Ada Park' },
    { id: 'c2', label: 'Ben Ortiz' },
  ], ['c1']);
  assert.equal(rows.find(row => row.id === 'c1').selected, true);
  assert.equal(rows.find(row => row.id === 'c2').selected, false);
});

test('the data tree groups nodes by type and lists each node\'s neighbours', () => {
  const tree = graphTree([
    { id: 'c1', label: 'Ada Park', type: 'Customer' },
    { id: 'o1', label: 'O1', type: 'Order' },
  ], [{ source: 'c1', target: 'o1', type: 'placed' }]);
  assert.deepEqual(tree.map(group => group.type), ['Customer', 'Order']);
  assert.equal(tree[0].nodes[0].children[0].id, 'o1');
  assert.equal(tree[0].nodes[0].children[0].rel, 'placed');
});

test('selecting a node marks that tree row and the same node where it appears as a neighbour', () => {
  const tree = markTreeSelection(graphTree([
    { id: 'c1', label: 'Ada Park', type: 'Customer' },
    { id: 'o1', label: 'O1', type: 'Order' },
  ], [{ source: 'c1', target: 'o1', type: 'placed' }]), ['c1']);
  assert.equal(tree[0].nodes[0].selected, true);
  assert.equal(tree[1].nodes[0].children[0].selected, true);
  assert.equal(tree[1].nodes[0].selected, false);
});

test('opening the tree from either button shows one tree', () => {
  assert.deepEqual(treePlacement({ linkedView: 'tree', designerTree: false }), { linked: true, designer: false });
  assert.deepEqual(treePlacement({ linkedView: '', designerTree: true }), { linked: true, designer: false });
  assert.deepEqual(treePlacement({ linkedView: 'tree', designerTree: true }), { linked: true, designer: false });
});

test('a neighbour expands to its own neighbours', () => {
  const neighbours = new Map([
    ['c1', [{ id: 'o1', label: 'O1' }]],
    ['o1', [{ id: 'c1', label: 'Ada Park' }, { id: 'p1', label: 'Wool Sock' }]],
    ['p1', [{ id: 'o1', label: 'O1' }]],
  ]);
  const branch = branchChildren(neighbours, 'o1', ['c1']);
  assert.equal(branch.alreadyShown, false);
  assert.deepEqual(branch.children.map(child => child.id), ['c1', 'p1']);
});

test('a node already on the path is shown but not expanded again', () => {
  const neighbours = new Map([
    ['c1', [{ id: 'o1', label: 'O1' }]],
    ['o1', [{ id: 'c1', label: 'Ada Park' }]],
  ]);
  const branch = branchChildren(neighbours, 'c1', ['c1', 'o1']);
  assert.equal(branch.alreadyShown, true);
  assert.equal(branch.children.length, 0);
});

test('the inspector lists the selected item attributes', () => {
  const fields = inspectorFields({ id: 'c1', type: 'Customer', label: 'Ada Park', properties: { city: 'Austin', tier: 2 } });
  assert.deepEqual(fields.map(field => field.name), ['id', 'type', 'label', 'city', 'tier']);
  assert.equal(fields.find(field => field.name === 'city').value, 'Austin');
});
