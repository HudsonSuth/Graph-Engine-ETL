// Proof the OIDC suite catches a verifier that skips signature and claim checks and treats every token as an admin.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('OIDC suite fails when signature and claim checks are skipped', () => {
  const file = fileURLToPath(new URL('./oidc.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], { env: { ...env, SG_OIDC_IMPL: 'wrong' }, encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  const out = `${r.stdout || ''}\n${r.stderr || ''}`;
  assert.notEqual(r.status, 0, 'suite must fail with the broken OIDC verifier');
  assert.match(out, /✖ [^\n]*tampered ID token/);
  assert.match(out, /✖ [^\n]*expired ID token/);
  assert.match(out, /✖ [^\n]*low-clearance/);
});
