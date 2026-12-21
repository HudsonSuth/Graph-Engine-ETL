// Proof the supernode suite fails when expand moves other nodes or meta-edges lose their counts.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('supernode suite fails when expand moves other nodes or meta-edges lose counts', () => {
  const file = fileURLToPath(new URL('./supernodes.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, SUPERNODE_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with SUPERNODE_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*meta-edges combine/);
  assert.match(out, /✖ [^\n]*expanding a supernode restores members/);
});
