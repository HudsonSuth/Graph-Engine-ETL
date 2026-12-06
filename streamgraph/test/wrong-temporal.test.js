// Proof the temporal suite catches a deliberately wrong implementation (STREAMGRAPH_TEMPORAL=wrong):
// valid time is taken from ingest time, and a changed upsert drops the previous version.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('temporal suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./temporal.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_TEMPORAL: 'wrong' }, logFile: testOutput('wrong-temporal-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'valid time comes from the source field, not the ingest time',
    'a changed reload keeps the previous version',
    'as-of reads valid time and transaction time separately',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 2, `expected at least 2 failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});
