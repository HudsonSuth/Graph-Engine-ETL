// Proof the actions suite catches a deliberately wrong implementation (STREAMGRAPH_ACTIONS=wrong,
// see src/actions.js): a sink is written directly, and a rejected attempt stores no audit row.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('actions suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./actions.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_ACTIONS: 'wrong' }, logFile: testOutput('wrong-actions-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'action writes through the change log and not straight to a sink',
    'a rejected action keeps an audit record',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 2, `expected at least 2 failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});
