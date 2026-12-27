// Proof the pool suite fails when SWIM_POOLS_IMPL=wrong ignores grouping,
// spills lanes out of pools, overlaps headers, or drops cross-pool links.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('swim pool suite fails when SWIM_POOLS_IMPL=wrong', () => {
  const file = fileURLToPath(new URL('./swim-pools.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, SWIM_POOLS_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with SWIM_POOLS_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*horizontal pool rails enclose member lanes/);
  assert.match(out, /✖ [^\n]*collapsing a pool hides its lanes/);
});
