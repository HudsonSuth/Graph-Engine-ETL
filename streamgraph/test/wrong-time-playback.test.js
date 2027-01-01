// Proof the time-slider gap-check suite fails when speed is ignored or the before/after diff is wrong.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('time playback suite fails when speed is ignored or the window diff is wrong', () => {
  const file = fileURLToPath(new URL('./time-playback.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, TIME_PLAYBACK_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with TIME_PLAYBACK_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*step back and forward honour the speed setting/);
  assert.match(out, /✖ [^\n]*before\/after compare reports added, removed, and changed/);
});
