// Proof the row-summary suite fails on the deliberately wrong build
// (ROW_SUMMARY_IMPL=wrong): crowded rows never collapse, or member counts are wrong.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('row summary suite fails when ROW_SUMMARY_IMPL=wrong', () => {
  const file = fileURLToPath(new URL('./row-summary.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, ROW_SUMMARY_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with ROW_SUMMARY_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*crowded hierarchy row collapses|✖ [^\n]*FIBO fit-to-screen/);
});
