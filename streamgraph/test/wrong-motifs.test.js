// Proof the motif suite fails when MOTIFS_IMPL=wrong.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('motif suite fails when triangles, feed-forward loops, or stars are broken', () => {
  const file = fileURLToPath(new URL('./motifs.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, MOTIFS_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with MOTIFS_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*triangle is one closed triple/);
  assert.match(out, /✖ [^\n]*open triad is a wedge/);
  assert.match(out, /✖ [^\n]*feed-forward loop needs the shortcut/);
  assert.match(out, /✖ [^\n]*star needs at least three independent leaves/);
});
