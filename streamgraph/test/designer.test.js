// Designer templates, computed labels, filters, tags, and chart counts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatComputed, designerAllows, addTag, chartCounts } from '../explore/shared/designer.js';

const order = { id: 'o1', label: 'O1', type: 'Order', properties: { total: 42, status: 'paid' } };

test('computed labels and tooltips fill fields from the item data', () => {
  assert.equal(formatComputed('{label} · {type}', order), 'O1 · Order');
  assert.equal(formatComputed('{label} ${properties.total}', order), 'O1 $42');
});

test('a designer filter hides nodes that do not match the type, property, or tag', () => {
  const designer = { filterType: 'Order', filterProperty: 'status', filterValue: 'paid', tagFilter: 'rush', tags: { o1: ['rush'] } };
  assert.equal(designerAllows(designer, order, 'o1'), true);
  assert.equal(designerAllows(designer, { ...order, type: 'Customer' }, 'o1'), false);
  assert.equal(designerAllows({ ...designer, tags: { o1: [] } }, order, 'o1'), false);
});

test('tags mark an item and chart counts group the visible drawing by type', () => {
  const tags = addTag({}, 'o1', 'rush');
  assert.deepEqual(tags.o1, ['rush']);
  assert.deepEqual(chartCounts([{ type: 'Order' }, { type: 'Order' }, { type: 'Customer' }]), [['Order', 2], ['Customer', 1]]);
});
