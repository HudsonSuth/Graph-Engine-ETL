import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('match suite fails when every small poll is matched or a record is dropped', () => {
  const file = fileURLToPath(new URL('./er-kafka-match.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { ER_KAFKA_MATCH_IMPL: 'wrong' }, logFile: testOutput('wrong-er-kafka-match-run.txt') });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /✖ a partial Kafka buffer is not matched yet/);
  assert.match(r.stdout, /✖ every buffered id is kept, and a repeat replaces the previous change/);
});
