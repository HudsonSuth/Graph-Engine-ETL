import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('ER default suite fails when the studio default is still duke', () => {
  const file = fileURLToPath(new URL('./er-default.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { ER_DEFAULT_IMPL: 'wrong' }, logFile: testOutput('wrong-er-default-run.txt') });
  assert.notEqual(r.status, 0);
  assert.match(r.stdout, /✖ the studio default ER engine is splink/);
  assert.match(r.stdout, /✖ a fresh data dir does not write settings and uses splink/);
});
