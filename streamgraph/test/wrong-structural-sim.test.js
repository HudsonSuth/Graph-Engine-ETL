// Proof the structural similarity suite fails when STRUCTURAL_SIM_IMPL=wrong.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('structural similarity suite fails when role ranking repeats Jaccard or ignores degree profiles', () => {
  const file = fileURLToPath(new URL('./structural-sim.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, STRUCTURAL_SIM_IMPL: 'wrong' }, encoding: 'utf8', timeout: 120000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with STRUCTURAL_SIM_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*disjoint hub/);
  assert.match(out, /✖ [^\n]*matching leaf/);
  assert.match(out, /✖ [^\n]*neighbourhood degree profiles/);
});
