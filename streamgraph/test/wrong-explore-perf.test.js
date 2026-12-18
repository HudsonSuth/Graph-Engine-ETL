// Proof the load-perf suite fails when compression and validators are switched off.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('explore load-perf suite fails when compression and validators are disabled', () => {
  const file = fileURLToPath(new URL('./explore-load-perf.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { SG_EXPLORE_PERF_IMPL: 'wrong' }, logFile: testOutput('wrong-explore-perf-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail with SG_EXPLORE_PERF_IMPL=wrong');
  for (const name of [
    'static explore assets are gzip-compressed with Vary and ETag',
    'static explore assets answer 304 Not Modified',
    'explore JSON is compressed after access filtering',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 3, `expected at least 3 failing tests, got ${fails}\n${r.out.slice(-2000)}`);
});
