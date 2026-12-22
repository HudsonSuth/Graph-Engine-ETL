// Proof the analytics Ask suite fails when NL_ANALYTICS_IMPL=wrong.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('analytics Ask suite fails when ranking, bridges, or explanations are broken', () => {
  const file = fileURLToPath(new URL('./nl-analytics.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, NL_ANALYTICS_IMPL: 'wrong' }, encoding: 'utf8', timeout: 120000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with NL_ANALYTICS_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*highest betweenness uses the same Analyze betweenness values/);
  assert.match(out, /✖ [^\n]*bridges, outliers, and dense clusters reuse insight surfacing/);
  assert.match(out, /✖ [^\n]*triangles and hubs reuse motif detection/);
});
