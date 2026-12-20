// Proof the encoding suite fails when opacity, border weight, or community groups stay flat.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('encoding suite fails when opacity, border weight, or community groups do not follow the result', () => {
  const file = fileURLToPath(new URL('./encoding.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, ENCODING_IMPL: 'wrong' }, encoding: 'utf8', timeout: 30000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with ENCODING_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*opacity rises/);
  assert.match(out, /✖ [^\n]*readable floor/);
  assert.match(out, /✖ [^\n]*border weight rises/);
  assert.match(out, /✖ [^\n]*Louvain communities/);
  assert.match(out, /✖ [^\n]*distinct colours and labels/);
});
