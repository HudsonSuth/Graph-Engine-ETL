// Proof the layer-catalog suite fails when STREAMGRAPH_LAYERS=broken:
// globe is dropped after a basemap switch (A-G3 / W-c), a disabled external row
// fetches on load (B-P8 / W-d), and saved views or the URL lose the projection (A-P1, A-P3 / W-g).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('layers suite fails against the broken implementation', { timeout: 300000 }, () => {
  const file = fileURLToPath(new URL('./layers.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { STREAMGRAPH_LAYERS: 'broken' }, timeout: 240000, logFile: testOutput('wrong-layers-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'A-G3 basemap switch keeps globe',
    'B-P8 disabled external layer makes no outbound request on load',
    'A-P1 saved view round trip keeps layers and globe',
    'A-P3 URL params override saved view and invalid values are ignored',
  ];
  for (const name of names) assert.match(r.stdout, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name + '\n' + r.stdout.slice(-3000));
  const fails = Number(/ℹ fail (\d+)/.exec(r.stdout)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${r.stdout.slice(-2000)}`);
});
