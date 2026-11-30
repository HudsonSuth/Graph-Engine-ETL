import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('publish suite fails when every batch is published immediately', () => {
  const file = fileURLToPath(new URL('./er-kafka-publish.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { ER_KAFKA_PUBLISH_IMPL: 'wrong' }, logFile: testOutput('wrong-er-kafka-publish-run.txt') });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /✖ a large follow-up batch is held for one publish/);
});
