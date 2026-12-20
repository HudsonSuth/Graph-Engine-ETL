// Proof the embedding view suite fails when the drawing stays at one pixel per unit
// and labels keep a fixed screen size.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('embedding view suite fails when the drawing is not fitted or labels ignore zoom', () => {
  const file = fileURLToPath(new URL('./embedding-view.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, EMBEDDING_VIEW_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(r.status, 0, 'suite must fail with EMBEDDING_VIEW_IMPL=wrong');
  const out = `${r.stdout}\n${r.stderr}`;
  assert.match(out, /✖ [^\n]*fits every node box/);
  assert.match(out, /✖ [^\n]*scale with the zoom/);
});
