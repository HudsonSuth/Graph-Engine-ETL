// Proof the path suite fails when k-shortest order or path constraints are broken.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('path suite fails when k-shortest paths or constraints are broken', () => {
  const file = fileURLToPath(new URL('./paths.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, PATHS_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with PATHS_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*k-shortest paths are ordered/);
  assert.match(out, /✖ [^\n]*blocked link types/);
  assert.match(out, /✖ [^\n]*must-pass nodes/);
  assert.match(out, /✖ [^\n]*avoid nodes/);
});
