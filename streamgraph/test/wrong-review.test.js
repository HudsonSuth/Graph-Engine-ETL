// Proof the review suite catches a deliberately wrong implementation (STREAMGRAPH_REVIEW=wrong,
// see src/review.js): Splink candidates are written as accepted edges, and the decision skips the audit.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('review suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./review.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_REVIEW: 'wrong' }, logFile: testOutput('wrong-review-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'splink candidates stay pending proposals and are not accepted edges',
    'accept and reject write an audit row',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 2, `expected at least 2 failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});
