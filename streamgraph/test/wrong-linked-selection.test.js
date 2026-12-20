import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('linked selection suite fails when rows stay unmarked or the inspector drops attributes', () => {
  const file = fileURLToPath(new URL('./linked-selection.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, LAYOUT_IMPL: 'wrong' }, encoding: 'utf8', timeout: 120000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with LAYOUT_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*marks the same item/);
  assert.match(out, /✖ [^\n]*data tree groups nodes/);
  assert.match(out, /✖ [^\n]*marks that tree row/);
  assert.match(out, /✖ [^\n]*shows one tree/);
  assert.match(out, /✖ [^\n]*neighbour expands/);
  assert.match(out, /✖ [^\n]*not expanded again/);
  assert.match(out, /✖ [^\n]*inspector lists/);
});
