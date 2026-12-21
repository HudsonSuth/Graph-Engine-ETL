// Proof the insight suite fails when a bridge is missed or a non-bridge is flagged.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('insight suite fails when bridges, outliers, or dense clusters are broken', () => {
  const file = fileURLToPath(new URL('./insights.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, INSIGHTS_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with INSIGHTS_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*path graph has internal articulation points/);
  assert.match(out, /✖ [^\n]*cycle has no bridges/);
  assert.match(out, /✖ [^\n]*two cliques joined by one node/);
  assert.match(out, /✖ [^\n]*hub on a cycle is an outlier/);
});
