// Proof the SHACL suite catches a validator that ignores unknown labels and relationship ranges.
// STREAMGRAPH_SHACL=open still checks required properties and datatypes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('SHACL suite fails when the validator ignores unknown labels and ranges', { timeout: 180000 }, () => {
  const file = fileURLToPath(new URL('./tbox-demos.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_SHACL: 'open' }, logFile: testOutput('wrong-shacl-open-run.txt'), timeout: 180000 });
  assert.notEqual(r.status, 0, 'suite must fail when unknown labels and ranges are ignored');
  const names = [
    'maritime strict mode rejects a bad record and writes nothing',
    'shop strict mode rejects a bad record and writes nothing',
    'sanctions strict mode rejects a bad record and writes nothing',
    'strict mode rejects a Neo4j batch before the driver opens',
  ];
  for (const name of names) assert.match(r.out, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${r.out.slice(-1500)}`);
});
