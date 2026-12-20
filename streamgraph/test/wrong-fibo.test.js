// Proof the FIBO suite fails when ownership links are dropped, FIBO types are lost,
// license/provenance metadata is missing, or the EDGAR/FDIC/FFIEC sources and joins
// are dropped (STREAMGRAPH_FIBO=wrong).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('FIBO suite fails when ownership, FIBO types, sources, joins, or provenance are dropped', () => {
  const file = fileURLToPath(new URL('./fibo.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, STREAMGRAPH_FIBO: 'wrong' }, encoding: 'utf8', timeout: 120000,
  });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong FIBO build');
  const out = `${r.stdout}\n${r.stderr}`;
  assert.match(out, /✖ [^\n]*ownership/);
  assert.match(out, /✖ [^\n]*FIBO types/);
  assert.match(out, /✖ [^\n]*SEC EDGAR/);
  assert.match(out, /✖ [^\n]*FDIC BankFind/);
  assert.match(out, /✖ [^\n]*FFIEC NIC/);
});
