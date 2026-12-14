// Proof the versions suite catches a deliberately wrong implementation (STREAMGRAPH_VERSIONS=wrong,
// see src/versions.js): the version id ignores input fingerprints, and restore deletes temporal history.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('versions suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./versions.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_VERSIONS: 'wrong' }, logFile: testOutput('wrong-versions-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'version id changes when the input fingerprint changes',
    'restore keeps history and the older version\'s current state',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 2, `expected at least 2 failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});
