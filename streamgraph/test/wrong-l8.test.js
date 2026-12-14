// Proof the plan-L8 suite catches a build that runs code on the host, leaves network on,
// and skips the exec approval interrupt (D7).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('L8 suite fails against the broken implementation', { timeout: 300000 }, () => {
  const file = fileURLToPath(new URL('./l8.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_L8: 'broken' }, timeout: 240000, logFile: testOutput('wrong-l8-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'A8.5 a missing Docker/WSL disables the exec tool and does not run on the host',
    'sandbox args: no network by default, read-only root, one workdir mount, caps, pinned official slim image',
    'A8.3 every exec needs approval',
    'ABAC agent.exec is required, and network exec needs export',
  ];
  for (const name of names) assert.match(r.stdout, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(r.stdout)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${r.stdout.slice(-2000)}`);
});
