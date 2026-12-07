// Proof the apps suite catches a deliberately wrong implementation (STREAMGRAPH_APPS=wrong,
// see src/apps.js): a UI route reads the raw graph and leaks a marked property, and the map ignores as-of.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('apps suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./apps.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_APPS: 'wrong' }, logFile: testOutput('wrong-apps-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'object view redacts a property above the viewer clearance',
    'map as-of uses the coordinates that were valid then',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 2, `expected at least 2 failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});
