// Proof the SPARQL suite catches a build that allows updates or drops edge direction.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';

test('SPARQL suite fails when the read adapter allows updates or drops edge direction', () => {
  const file = fileURLToPath(new URL('./sparql-read.test.js', import.meta.url));
  const r = runSuiteChild([file], { env: { STREAMGRAPH_SPARQL_IMPL: 'wrong' }, logFile: testOutput('wrong-sparql-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the broken implementation');
  const names = [
    'SPARQL read adapter refuses updates',
    'SPARQL keyword search matches the Neo4j adapter rules and keeps edge direction',
  ];
  const out = r.stdout || r.out || '';
  for (const name of names) assert.match(out, new RegExp('✖ ' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/ℹ fail (\d+)/.exec(out)?.[1] || 0);
  assert.ok(fails >= names.length, `expected at least ${names.length} failing tests, got ${fails}\n${out.slice(-2000)}`);
});
