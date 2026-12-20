// Proof the RDF suite fails when provenance is dropped or access filtering is skipped
// (STREAMGRAPH_RDF=wrong).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('rdf suite fails when triples drop provenance or bypass access filtering', () => {
  const file = fileURLToPath(new URL('./rdf.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, STREAMGRAPH_RDF: 'wrong' }, encoding: 'utf8', timeout: 120000,
  });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong RDF build');
  const out = `${r.stdout}\n${r.stderr}`;
  assert.match(out, /✖ [^\n]*provenance stays/);
  assert.match(out, /✖ [^\n]*access filtering/);
});
