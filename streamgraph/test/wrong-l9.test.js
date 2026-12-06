// Proof the plan-L9 suite catches a build that posts review comments without
// approval and exposes merge / approve-PR methods (D8/D11).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('L9 suite fails against the broken implementation', { timeout: 300000 }, () => {
  const file = fileURLToPath(new URL('./l9.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_L9: 'broken' }, timeout: 240000, logFile: testOutput('wrong-l9-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'the code-review tool has no merge or approve-PR capability',
    'posting a review requires a human:whsutherland approval and stays dry-run',
  ];
  for (const name of names) assert.match(r.stdout, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name + '\n' + r.stdout.slice(-3000));
  const fails = Number(/ℹ fail (\d+)/.exec(r.stdout)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${r.stdout.slice(-2000)}`);
});
