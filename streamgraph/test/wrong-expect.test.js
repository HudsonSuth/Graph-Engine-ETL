// Proof the expectation/health suite catches a deliberately wrong implementation (SG_EXPECT_IMPL=wrong):
// every check passes and every flow is reported healthy. The wrong run is kept in test-output/wrong-expect-run.txt.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('expectation and health suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./expect.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { SG_EXPECT_IMPL: 'wrong' }, logFile: testOutput('wrong-expect-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of ['EXP2 drop keeps a bad record out of the graph', 'EXP3 stop closes routing immediately', 'EXP7 freshness uses the latest successful poll'])
    assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 7, `expected at least 7 failing tests, got ${fails}`);
});
