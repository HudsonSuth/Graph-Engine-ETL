import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('runtime floor suite fails when the unpdf engine declaration is dropped', () => {
  const file = fileURLToPath(new URL('./runtime-floor.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { NODE_FLOOR_IMPL: 'wrong' }, logFile: testOutput('wrong-runtime-floor-run.txt') });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /✖ the sqlite floor is 22\.5 and unpdf declares Node 24/);
});
