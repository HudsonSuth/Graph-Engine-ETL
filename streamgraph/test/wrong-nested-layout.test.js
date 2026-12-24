// Proof the nested-layout suite fails when NESTED_LAYOUT_IMPL=wrong leaves
// children outside their container or lets sibling containers overlap.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('nested layout suite fails when NESTED_LAYOUT_IMPL=wrong', () => {
  const file = fileURLToPath(new URL('./nested-layout.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, NESTED_LAYOUT_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with NESTED_LAYOUT_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*children sit inside their container/);
});
