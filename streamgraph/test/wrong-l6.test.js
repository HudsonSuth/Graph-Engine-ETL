// Proof the plan-L6 suite catches a build that ignores tool allowlists, skips the UNTRUSTED
// banner and size cap, still offers write tools when allowWrites is false, and hides agent_run.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('L6 suite fails against the broken implementation', { timeout: 300000 }, () => {
  const file = fileURLToPath(new URL('./l6.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_L6: 'broken' }, timeout: 240000, logFile: testOutput('wrong-l6-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'A6.1 a tool not on the allowlist is never loaded',
    'A6.2 an external MCP client lists agent_run and runs a flow end to end',
    'A6.3 tool output carries the UNTRUSTED banner and is size-capped',
    'A6.4 allowWrites:false hides write tools from agents too',
  ];
  for (const name of names) assert.match(r.stdout, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(r.stdout)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${r.stdout.slice(-2000)}`);
});
