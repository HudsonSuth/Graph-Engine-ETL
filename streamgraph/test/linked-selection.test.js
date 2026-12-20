import { test } from 'node:test';
import assert from 'node:assert/strict';
import { graphTree, inspectorFields, linkedRows, markTreeSelection } from '../explore/shared/selection.js';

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

test('the inspector lists the selected item attributes', () => {
  const fields = inspectorFields({ id: 'c1', type: 'Customer', label: 'Ada Park', properties: { city: 'Austin', tier: 2 } });
  assert.deepEqual(fields.map(field => field.name), ['id', 'type', 'label', 'city', 'tier']);
  assert.equal(fields.find(field => field.name === 'city').value, 'Austin');
});
