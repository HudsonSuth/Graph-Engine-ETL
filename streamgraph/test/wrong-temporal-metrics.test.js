// Proof the temporal metrics suite fails when time order, closeness, communities, or bursts are broken.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('temporal metrics suite fails when TEMPORAL_METRICS_IMPL=wrong', () => {
  const file = fileURLToPath(new URL('./temporal-metrics.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, TEMPORAL_METRICS_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with TEMPORAL_METRICS_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*time-respecting paths follow non-decreasing hop times/);
  assert.match(out, /✖ [^\n]*backward-only route reports that no time-respecting path exists/);
  assert.match(out, /✖ [^\n]*temporal closeness ranks a node/);
  assert.match(out, /✖ [^\n]*evolving communities record persist/);
  assert.match(out, /✖ [^\n]*burst windows fire/);
});
