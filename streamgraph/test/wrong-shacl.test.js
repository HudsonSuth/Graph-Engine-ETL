// Proof the SHACL suite catches a validator that accepts every node (STREAMGRAPH_SHACL=broken).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('SHACL suite fails when the validator accepts everything', { timeout: 120000 }, () => {
  const file = fileURLToPath(new URL('./shacl.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_SHACL: 'broken' }, logFile: testOutput('wrong-shacl-run.txt'), timeout: 120000 });
  assert.notEqual(r.status, 0, 'suite must fail when SHACL accepts every node');
  const names = [
    'warn mode records a violation and still writes the node',
    'enforce mode rejects a node that is missing a required property',
    'enforce mode rejects a value of the wrong datatype and accepts a valid node',
    'ingest rejects a mapped vessel with no name in enforce mode and only warns in warn mode',
  ];
  for (const name of names) assert.match(r.out, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});
