// Bulk Kafka publish keeps the latest derived event per id instead of sending every intermediate version.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { acceptEvents, orderedDerivedEvents, shouldFlushDerived } from '../explore/er/kafka-worker.js';

test('a large follow-up batch is held for one publish', () => {
  assert.equal(shouldFlushDerived({ pending: 5000, onlyThis: false, batchEvents: 1200 }), false);
  assert.equal(shouldFlushDerived({ pending: 2000, onlyThis: true, batchEvents: 2000 }), false);
});

test('a single small batch is published immediately', () => {
  assert.equal(shouldFlushDerived({ pending: 2, onlyThis: true, batchEvents: 2 }), true);
});

test('the buffer flushes once it reaches the cap', () => {
  assert.equal(shouldFlushDerived({ pending: 40000, onlyThis: false, batchEvents: 1000 }), true);
});

test('latest event per id is published, nodes before links', () => {
  const pending = new Map();
  acceptEvents(pending, [
    { op: 'node.upsert', payload: { id: 'e1', n: 1 } },
    { op: 'link.upsert', payload: { id: 'l1', n: 1 } },
  ]);
  acceptEvents(pending, [
    { op: 'link.remove', payload: { id: 'old' } },
    { op: 'node.upsert', payload: { id: 'e1', n: 2 } },
    { op: 'link.upsert', payload: { id: 'l1', n: 2 } },
  ]);
  assert.equal(pending.size, 3);
  assert.equal(pending.get('e1').payload.n, 2);
  assert.deepEqual(orderedDerivedEvents(pending).map(e => e.op), ['node.upsert', 'link.remove', 'link.upsert']);
});
