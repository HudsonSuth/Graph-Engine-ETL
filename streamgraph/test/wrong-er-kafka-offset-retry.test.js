import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('offset retry suite fails when a concurrent sendOffsets aborts immediately', () => {
  const file = fileURLToPath(new URL('./er-kafka-offset-retry.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { ER_KAFKA_OFFSET_RETRY: 'wrong' }, logFile: testOutput('wrong-er-kafka-offset-retry-run.txt') });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /✖ a concurrent sendOffsets is retried on the same transaction/);
});
