// Proof the projection suite fails when embedding coordinates or linked selection are switched off.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('projection suite fails when coordinates or linked selection are disabled', () => {
  const file = fileURLToPath(new URL('./projection.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, PROJECTION_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with PROJECTION_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*match embedGraph/);
  assert.match(out, /✖ [^\n]*match the embedding layout/);
  assert.match(out, /✖ [^\n]*highlights the same projection points/);
  assert.match(out, /✖ [^\n]*clicking a projection point/);
});
