// Proof the embedding suite fails when the layout ignores neighbourhood similarity.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('embedding suite fails when similar nodes are not placed together', () => {
  const file = fileURLToPath(new URL('./embedding.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, EMBEDDING_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(r.status, 0, 'suite must fail with EMBEDDING_IMPL=wrong');
  const out = `${r.stdout}\n${r.stderr}`;
  assert.match(out, /✖ [^\n]*clique/);
});
