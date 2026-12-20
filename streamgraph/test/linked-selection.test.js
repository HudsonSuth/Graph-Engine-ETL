import { test } from 'node:test';
import assert from 'node:assert/strict';
import { inspectorFields, linkedRows } from '../explore/shared/selection.js';

test('selecting a node marks the same item in the tree and table rows', () => {
  const rows = linkedRows([
    { id: 'c1', label: 'Ada Park' },
    { id: 'c2', label: 'Ben Ortiz' },
  ], ['c1']);
  assert.equal(rows.find(row => row.id === 'c1').selected, true);
  assert.equal(rows.find(row => row.id === 'c2').selected, false);
});

test('the inspector lists the selected item attributes', () => {
  const fields = inspectorFields({ id: 'c1', type: 'Customer', label: 'Ada Park', properties: { city: 'Austin', tier: 2 } });
  assert.deepEqual(fields.map(field => field.name), ['id', 'type', 'label', 'city', 'tier']);
  assert.equal(fields.find(field => field.name === 'city').value, 'Austin');
});
