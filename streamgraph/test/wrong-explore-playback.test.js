// Proof the Explore playback suite fails when stepping, position holds, the event plot, or history compare are broken.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('playback suite fails when playback moves nodes that should stay put', () => {
  const file = fileURLToPath(new URL('./explore-playback.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, TEMPORAL_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with TEMPORAL_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*playback steps the cumulative cut/);
  assert.match(out, /✖ [^\n]*keep their positions across time steps/);
  assert.match(out, /✖ [^\n]*time-aligned plot places later events/);
  assert.match(out, /✖ [^\n]*history compare on \/explore/);
});
