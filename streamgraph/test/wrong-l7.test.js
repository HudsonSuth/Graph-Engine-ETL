// Proof the plan-L7 suite catches a build that ignores the handoff limit, shares memory across
// subjects, gives each sub-agent a fresh RunGuard, and leaks memories into the wiki or graph (D6).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('L7 suite fails against the broken implementation', { timeout: 300000 }, () => {
  const file = fileURLToPath(new URL('./l7.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_L7: 'broken' }, timeout: 240000, logFile: testOutput('wrong-l7-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'A7.1 a supervisor routes to specialists and stops at the handoff limit',
    'A7.2 memory persists across threads for the same subject and is invisible to another subject',
    'A7.4 after 50 memory writes the vault is unchanged and the graph has no memory-provenance items',
    'subgraphs inherit subject, store and the parent budget; tighter child limits cannot exceed what is left',
  ];
  for (const name of names) assert.match(r.stdout, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(r.stdout)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${r.stdout.slice(-2000)}`);
});
