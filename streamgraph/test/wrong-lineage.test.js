// Proof the lineage suite catches a deliberately wrong implementation (STREAMGRAPH_LINEAGE=wrong, see src/provenance.js
// and src/lineage.js): nodes are stamped with a run id that did not write them, and a failed run is deleted.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('lineage suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./lineage.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_LINEAGE: 'wrong' }, logFile: testOutput('wrong-lineage-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'lineage attributes a node to the run that wrote it',
    'lineage keeps a failed run',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 2, `expected at least 2 failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});
