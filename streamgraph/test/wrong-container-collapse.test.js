// Proof the container-collapse suite fails when expand moves other nodes or
// boundary links are not rewired onto the summary node.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('container collapse suite fails when CONTAINER_COLLAPSE_IMPL=wrong', () => {
  const file = fileURLToPath(new URL('./container-collapse.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, CONTAINER_COLLAPSE_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with CONTAINER_COLLAPSE_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*boundary links rewire/);
  assert.match(out, /✖ [^\n]*expanding a container restores children/);
});
