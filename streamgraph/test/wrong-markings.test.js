// Proof the markings suite catches a deliberately wrong implementation (STREAMGRAPH_MARKINGS=wrong,
// see src/markings.js): a marked property leaks on the object read, and DEMO_ONLY is included in a non-demo export.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('markings suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./markings.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_MARKINGS: 'wrong' }, logFile: testOutput('wrong-markings-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'object read redacts a property above the viewer clearance',
    'a non-demo export omits DEMO_ONLY',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 2, `expected at least 2 failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});
