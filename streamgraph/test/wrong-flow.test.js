// Proof the flow and diffusion suite fails when FLOW_IMPL=wrong.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('flow suite fails when FLOW_IMPL=wrong', () => {
  const file = fileURLToPath(new URL('./flow.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key !== 'NODE_TEST_CONTEXT'));
  const result = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], {
    env: { ...env, FLOW_IMPL: 'wrong' }, encoding: 'utf8', timeout: 60000,
  });
  assert.notEqual(result.status, 0, 'suite must fail with FLOW_IMPL=wrong');
  const out = `${result.stdout}\n${result.stderr}`;
  assert.match(out, /✖ [^\n]*type grouping puts nodes in columns/);
  assert.match(out, /✖ [^\n]*flow weight uses a link property/);
  assert.match(out, /✖ [^\n]*cycles and same-layer links stay in the view/);
  assert.match(out, /✖ [^\n]*clicking a block, band or column/);
  assert.match(out, /✖ [^\n]*highlights the matching band and block/);
  assert.match(out, /✖ [^\n]*diffusion spreads from the selected seeds/);
});
