// Proof the swim-lane suite fails when SWIM_LANES_IMPL=wrong ignores grouping,
// spills nodes across bands, skips reorder/resize, or drops cross-lane links.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('swim lane suite fails when SWIM_LANES_IMPL=wrong', () => {
  const file = fileURLToPath(new URL('./swim-lanes.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, SWIM_LANES_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with SWIM_LANES_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*horizontal swim lanes place nodes by type/);
  assert.match(out, /✖ [^\n]*collapsing a lane hides its nodes/);
});
