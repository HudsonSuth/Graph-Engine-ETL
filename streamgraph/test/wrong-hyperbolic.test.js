// Proof the hyperbolic suite fails on the deliberately wrong build (LAYOUT_IMPL=wrong):
// nodes leave the unit disk, and a focus move becomes a Euclidean translation.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('hyperbolic suite fails when nodes leave the disk or the focus move is a translation', () => {
  const file = fileURLToPath(new URL('./hyperbolic.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, LAYOUT_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(r.status, 0, 'suite must fail with LAYOUT_IMPL=wrong');
  const out = `${r.stdout}\n${r.stderr}`;
  assert.match(out, /✖ [^\n]*unit disk/);
  assert.match(out, /✖ [^\n]*hyperbolic distances/);
});
