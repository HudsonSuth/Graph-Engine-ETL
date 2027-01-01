// Proof the default-auth suite catches a silent Owner fallback.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('auth default suite fails when the Owner fallback is silent', () => {
  const file = fileURLToPath(new URL('./auth-default.test.js', import.meta.url));
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT'));
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', file], { env: { ...env, AUTH_DEFAULT_IMPL: 'wrong' }, encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 });
  const out = `${r.stdout || ''}\n${r.stderr || ''}`;
  assert.notEqual(r.status, 0, 'suite must fail when AUTH_DEFAULT_IMPL=wrong');
  assert.match(out, /✖ [^\n]*OIDC is required|✖ [^\n]*refuses to start/);
});
