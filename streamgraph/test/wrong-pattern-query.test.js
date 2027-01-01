// Proof the pattern-query suite catches OR-as-AND and a ignored variable-length upper bound.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('pattern query suite fails when OR is AND or the var-length upper bound is ignored', () => {
  const file = fileURLToPath(new URL('./pattern-query.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { PATTERN_QUERY_IMPL: 'wrong' }, logFile: testOutput('wrong-pattern-query-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const out = r.out || '';
  assert.match(out, /✖ conformance table: Cypher subset queries return the expected rows/);
  const fails = Number(/ℹ fail (\d+)/.exec(out)?.[1] || 0);
  assert.ok(fails >= 1, `expected the conformance table to fail, got ${fails}\n${out.slice(-2000)}`);
});
