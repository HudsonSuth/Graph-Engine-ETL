// Proof the competency suite catches a scorer that marks every question as passing (STREAMGRAPH_COMPETENCY=broken).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('competency suite fails when every question is scored as passing', { timeout: 120000 }, () => {
  const file = fileURLToPath(new URL('./competency.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_COMPETENCY: 'broken' }, logFile: testOutput('wrong-competency-run.txt'), timeout: 120000 });
  assert.notEqual(r.status, 0, 'suite must fail when the scorer passes every question');
  const name = 'a partial retrieval does not pass';
  assert.match(r.out, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 1, `expected the scorer test to fail\n${r.out.slice(-1500)}`);
});
