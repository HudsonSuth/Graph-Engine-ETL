import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('timer suite fails when the kafkajs throttle delay stays negative', () => {
  const file = fileURLToPath(new URL('./kafkajs-timer.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { KAFKAJS_TIMER_IMPL: 'wrong' }, logFile: testOutput('wrong-kafkajs-timer-run.txt') });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /✖ an idle kafkajs request queue does not schedule a negative timeout/);
});
