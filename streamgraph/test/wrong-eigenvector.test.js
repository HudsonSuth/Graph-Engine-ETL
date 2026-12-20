// Proof the eigenvector suite fails when centrality is replaced by degree.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('eigenvector suite fails when centrality is broken', () => {
  const file = fileURLToPath(new URL('./eigenvector.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, ALGO_IMPL: 'wrong' }, encoding: 'utf8', timeout: 30000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with ALGO_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*eigenvector centrality ranks the star hub/);
  assert.match(out, /✖ [^\n]*closeness centrality matches Freeman/);
});
