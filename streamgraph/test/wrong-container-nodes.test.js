// Proof the container suite fails when children sit outside the parent, nesting
// depth is ignored, or children stay behind when the parent moves.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('container suite fails when CONTAINER_NODES_IMPL=wrong', () => {
  const file = fileURLToPath(new URL('./container-nodes.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, CONTAINER_NODES_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with CONTAINER_NODES_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*parent box holds its children/);
  assert.match(out, /✖ [^\n]*moving a parent moves its children/);
});
