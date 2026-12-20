// Proof the matrix suite fails when reordering or linked selection is switched off.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('matrix suite fails when reordering or linked selection is disabled', () => {
  const file = fileURLToPath(new URL('./matrix.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, MATRIX_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with MATRIX_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*community order/);
  assert.match(out, /✖ [^\n]*degree order/);
  assert.match(out, /✖ [^\n]*type order/);
  assert.match(out, /✖ [^\n]*highlights its matrix row/);
  assert.match(out, /✖ [^\n]*clicking a matrix row/);
  assert.match(out, /✖ [^\n]*matching matrix cell/);
});
