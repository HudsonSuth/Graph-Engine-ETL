// Proof the drafts suite catches a deliberately wrong implementation (DRAFT_MERGE_IMPL=wrong,
// see src/drafts.js): edits write live immediately, and conflict checks are skipped.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('drafts suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./drafts.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { DRAFT_MERGE_IMPL: 'wrong', STREAMGRAPH_DRAFT_SELF_APPROVE: '0' }, logFile: testOutput('wrong-drafts-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'draft isolation: live is unchanged until approved',
    'conflict detection blocks approval until rebase',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 2, `expected at least 2 failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});
