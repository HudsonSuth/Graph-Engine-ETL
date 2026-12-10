// Proof the OSINT suite fails when STREAMGRAPH_OSINT=broken.
// The suite walks the full batch 1 and batch 2 catalog. A wrong build writes external
// items into graph stores or sg-nodes (B-T1, B-L2), writes without approval (B-T1b),
// fetches a disabled layer on load (B-P8), and accepts a client-supplied URL (B-P1).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('osint suite fails against the broken implementation', { timeout: 300000 }, () => {
  const file = fileURLToPath(new URL('./osint.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_OSINT: 'broken' }, timeout: 240000, logFile: testOutput('wrong-osint-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'B-T1 external OSINT is not written to graph stores',
    'B-L2 external features stay on osint sources',
    'B-T1b untrusted OSINT cannot write without approval',
    'B-P8 disabled OSINT layer makes no outbound fetch on page load',
    'B-P1 allowlist rejects unknown layer ids and client URLs',
  ];
  for (const name of names) assert.match(r.stdout + r.stderr, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name + '\n' + (r.stdout || '').slice(-3000));
  const fails = Number(/ℹ fail (\d+)/.exec(r.stdout)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${(r.stdout || '').slice(-2000)}`);
});
