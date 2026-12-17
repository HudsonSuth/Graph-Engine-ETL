// Proof the natural-language Cypher suite catches a build that skips read-only, schema and access checks.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('natural-language Cypher suite fails when read-only, schema and access checks are skipped', () => {
  const file = fileURLToPath(new URL('./nl-cypher.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { SG_NL_CYPHER_IMPL: 'wrong' }, logFile: testOutput('wrong-nl-cypher-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'rejects write and injection Cypher',
    'rejects an unknown label or property',
    'hides restricted labels and properties and filters results',
    'refuses a remote model without export',
    'enforces the LIMIT cap',
  ];
  const out = r.out || '';
  for (const name of names) assert.match(out, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(out)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${out.slice(-2000)}`);
});
