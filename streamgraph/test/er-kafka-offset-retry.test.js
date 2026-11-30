// Kafka ER worker: a CONCURRENT_TRANSACTIONS on sendOffsets is retried on the same transaction.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isConcurrentTransaction, sendOffsetsRetrying } from '../explore/er/kafka-worker.js';

const concurrent = () => Object.assign(new Error('The producer attempted to update a transaction while another concurrent operation on the same transaction was ongoing'), { type: 'CONCURRENT_TRANSACTIONS' });

test('a concurrent sendOffsets is retried on the same transaction', async () => {
  let calls = 0;
  const tx = { sendOffsets: async () => { calls++; if (calls < 3) throw concurrent(); return 'ok'; } };
  assert.equal(await sendOffsetsRetrying(tx, { consumerGroupId: 'g', topics: [] }, { sleep: async () => {} }), 'ok');
  assert.equal(calls, 3);
  assert.equal(isConcurrentTransaction(concurrent()), true);
});

test('a non-concurrent sendOffsets error is not retried', async () => {
  let calls = 0;
  const tx = { sendOffsets: async () => { calls++; throw Object.assign(new Error('not enough replicas'), { type: 'NOT_ENOUGH_REPLICAS' }); } };
  await assert.rejects(() => sendOffsetsRetrying(tx, { consumerGroupId: 'g', topics: [] }, { sleep: async () => {} }), /not enough replicas/);
  assert.equal(calls, 1);
});
