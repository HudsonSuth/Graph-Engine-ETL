// Proof the convergence suite fails when STREAMGRAPH_CONVERGENCE=broken.
// A wrong build flags 2 types, ignores the 24 h and shorter slider windows, drops the
// external-data / UNTRUSTED label, fetches while the toggle is off, and writes cells into sg-nodes and the stores.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('convergence suite fails against the broken implementation', { timeout: 180000 }, () => {
  const file = fileURLToPath(new URL('./convergence.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_CONVERGENCE: 'broken' }, timeout: 120000, logFile: testOutput('wrong-convergence-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'B-C1 two distinct types in one cell are not flagged',
    'B-C1 events older than 24 h are ignored',
    'B-C1 a shorter time-slider window ignores events outside it',
    'graph nodes count only when included',
    'trust label an external convergence flag includes external data and stays UNTRUSTED',
    'B-C2 a fresh page leaves convergence off and makes no request',
    'B-C2 convergence is read-only and keeps a separate osint-convergence source',
  ];
  for (const name of names) assert.match(r.stdout + r.stderr, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name + '\n' + (r.stdout || '').slice(-3000));
  const fails = Number(/ℹ fail (\d+)/.exec(r.stdout)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${(r.stdout || '').slice(-2000)}`);
});
