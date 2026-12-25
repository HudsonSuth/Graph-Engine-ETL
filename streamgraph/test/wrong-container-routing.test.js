// Proof the container-routing suite fails when CONTAINER_ROUTING_IMPL=wrong skips the
// container-aware planner and lets ordinary routing cut through blocks and boxes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('container routing suite fails when CONTAINER_ROUTING_IMPL=wrong', () => {
  const file = fileURLToPath(new URL('./container-routing.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, CONTAINER_ROUTING_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with CONTAINER_ROUTING_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /cross-container edge leaves and enters/);
  assert.match(out, /plan returned a route/);
});
