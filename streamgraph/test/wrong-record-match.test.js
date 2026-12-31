// Proof the record-match suite catches RECORD_MATCH_IMPL=wrong: exact identifier
// matches are ignored, and survivorship picks the wrong source.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('record-match suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./record-match.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { RECORD_MATCH_IMPL: 'wrong' }, logFile: testOutput('wrong-record-match-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of [
    'exact LEI CIK and RSSD matches are strong evidence',
    'survivorship picks the configured source per field',
  ]) assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 2, `expected at least 2 failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});

test('record-match suite fails when the total ignores missing or disagreeing fields', () => {
  const file = fileURLToPath(new URL('./record-match.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { RECORD_MATCH_SCORE_IMPL: 'wrong' }, logFile: testOutput('wrong-record-match-score-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail when the total ignores missing or disagreeing fields');
  assert.match(r.out, /agree adds weight, disagree subtracts, and missing is neutral/);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 1, `expected at least 1 failing test, got ${fails}\n${r.out.slice(-1500)}`);
});
