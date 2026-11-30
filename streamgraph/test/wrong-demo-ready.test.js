import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('demo bundle check fails when a missing build is treated as ready', () => {
  const file = fileURLToPath(new URL('./demo-ready.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { DEMO_SMOKE_IMPL: 'wrong' }, logFile: testOutput('wrong-demo-ready-run.txt') });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /✖ a missing demo bundle is not ready and names the build order/);
});
