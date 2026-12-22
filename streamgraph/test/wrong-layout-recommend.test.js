// Proof the layout recommendation suite fails when LAYOUT_RECO_IMPL=wrong.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('layout recommendation suite fails when layout choice or reasons are broken', () => {
  const file = fileURLToPath(new URL('./layout-recommend.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, LAYOUT_RECO_IMPL: 'wrong' }, encoding: 'utf8', timeout: 120000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with LAYOUT_RECO_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*clear hierarchy recommends hierarchy/);
  assert.match(out, /✖ [^\n]*time fields recommends timeline/);
  assert.match(out, /✖ [^\n]*geographic graph recommends geo/);
  assert.match(out, /✖ [^\n]*small sparse graph recommends force/);
});
