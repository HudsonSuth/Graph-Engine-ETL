// Proof the quality and incremental suites catch a deliberately wrong build.
// STREAMGRAPH_GATES=wrong writes part of a blocked batch. STREAMGRAPH_INCREMENTAL=wrong
// re-applies a committed batch on resume (rollup totals move). Both must fail.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('quality and incremental suites fail against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./quality-incremental.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], {
    env: { STREAMGRAPH_GATES: 'wrong', STREAMGRAPH_INCREMENTAL: 'wrong' },
    logFile: testOutput('wrong-etl-gaps-run.txt'),
    timeout: 180000,
  });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'block gate writes nothing',
    'resume matches a clean run',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 2, `expected at least 2 failing tests, got ${fails}\n${r.out.slice(-2000)}`);
});
