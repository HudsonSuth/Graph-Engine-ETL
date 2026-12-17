// Proof the Kafka sweep suite catches a build that drops tombstones for vanished keys (SG_KAFKA_SWEEP_IMPL=wrong).
// The wrong run is kept in test-output/wrong-kafka-sweep-run.txt.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('kafka sweep suite fails when vanished keys are not tombstoned', () => {
  const file = fileURLToPath(new URL('./kafka-sweep.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { SG_KAFKA_SWEEP_IMPL: 'wrong' }, logFile: testOutput('wrong-kafka-sweep-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'a full snapshot tombstones vanished keys and prunes them from the index',
    'keys deleted while the process was down are tombstoned from the saved index',
    'sweep emits a tombstone for every indexed key the snapshot did not refresh',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 3, `expected at least 3 failing tests, got ${fails}`);
});
