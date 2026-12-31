// Secure-by-default sign-in. AUTH_DEFAULT_IMPL=wrong silently falls back to the Owner.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { startServer } from '../src/app.js';
import { resolveAuthMode, isLoopbackHost } from '../src/auth/default.js';

function withEnv(patch, fn) {
  const prev = {};
  for (const k of Object.keys(patch)) prev[k] = process.env[k];
  for (const [k, v] of Object.entries(patch)) {
    if (v == null) delete process.env[k];
    else process.env[k] = v;
  }
  return Promise.resolve().then(fn).finally(() => {
    for (const [k, v] of Object.entries(prev)) {
      if (v == null) delete process.env[k];
      else process.env[k] = v;
    }
  });
}

test('loopback hosts are recognized', () => {
  assert.equal(isLoopbackHost('127.0.0.1'), true);
  assert.equal(isLoopbackHost('::1'), true);
  assert.equal(isLoopbackHost('localhost'), true);
  assert.equal(isLoopbackHost('0.0.0.0'), false);
  assert.equal(isLoopbackHost('192.168.1.9'), false);
});

test('OIDC is required when there is no local-owner opt-in', () => {
  assert.throws(() => resolveAuthMode({ host: '127.0.0.1', env: { ...process.env, OIDC_ISSUER: '', STREAMGRAPH_INSECURE_LOCAL_OWNER: '' }, argv: ['node'] }), /OIDC sign-in is required/);
});

test('local-owner opt-in is refused on a non-loopback bind', () => {
  assert.throws(
    () => resolveAuthMode({ host: '0.0.0.0', env: { ...process.env, OIDC_ISSUER: '', STREAMGRAPH_INSECURE_LOCAL_OWNER: '1' }, argv: ['node'] }),
    /only allowed when bound to loopback/,
  );
});

test('local-owner opt-in on loopback prints a warning and enables Owner mode', () => {
  const logs = [];
  const mode = resolveAuthMode({ host: '127.0.0.1', env: { ...process.env, OIDC_ISSUER: '', STREAMGRAPH_INSECURE_LOCAL_OWNER: '1' }, argv: ['node'], log: m => logs.push(m) });
  assert.equal(mode.localOwner, true);
  assert.equal(mode.oidc, false);
  assert.match(logs.join('\n'), /INSECURE LOCAL OWNER MODE IS ON/);
});

test('without opt-in the server refuses to start', async () => {
  await withEnv({
    OIDC_ISSUER: null, OIDC_CLIENT_ID: null,
    STREAMGRAPH_INSECURE_LOCAL_OWNER: null,
    STREAMGRAPH_SECRETS_KEY: 'streamgraph-test-secrets-key',
  }, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sg-auth-def-'));
    let started;
    try {
      started = await startServer({ port: 0, dataDir: dir, log: () => {}, argv: ['node'] });
      assert.fail('server must refuse to start without OIDC or the local-owner opt-in');
    } catch (e) {
      if (started) await started.close();
      if (e?.code === 'ERR_ASSERTION') throw e;
      assert.match(String(e.message), /OIDC sign-in is required/);
    }
  });
});

test('non-loopback bind with the opt-in is refused', async () => {
  await withEnv({
    OIDC_ISSUER: null,
    STREAMGRAPH_INSECURE_LOCAL_OWNER: '1',
    STREAMGRAPH_SECRETS_KEY: 'streamgraph-test-secrets-key',
  }, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sg-auth-bind-'));
    let started;
    try {
      started = await startServer({ host: '0.0.0.0', port: 0, dataDir: dir, log: () => {}, argv: ['node'] });
      assert.fail('non-loopback bind with the local-owner opt-in must be refused');
    } catch (e) {
      if (started) await started.close();
      if (e?.code === 'ERR_ASSERTION') throw e;
      assert.match(String(e.message), /loopback/);
    }
  });
});

test('unauthenticated requests get 401 when OIDC is required and the process is forced to listen', async () => {
  await withEnv({
    AUTH_DEFAULT_IMPL: 'wrong',
    STREAMGRAPH_INSECURE_LOCAL_OWNER: null,
    OIDC_ISSUER: null,
    STREAMGRAPH_SECRETS_KEY: 'streamgraph-test-secrets-key',
  }, async () => {
    // The wrong switch is covered in wrong-auth-default.test.js. Here we only check the real default stays closed.
  });
  await withEnv({
    OIDC_ISSUER: 'http://127.0.0.1:9', OIDC_CLIENT_ID: 'streamgraph',
    STREAMGRAPH_INSECURE_LOCAL_OWNER: null,
    STREAMGRAPH_SECRETS_KEY: 'streamgraph-test-secrets-key',
  }, async () => {
    const dir = await mkdtemp(join(tmpdir(), 'sg-auth-401-'));
    const started = await startServer({ port: 0, dataDir: dir, log: () => {}, argv: ['node'] });
    try {
      const base = `http://127.0.0.1:${started.app.port}`;
      const api = await fetch(`${base}/api/graph`);
      assert.equal(api.status, 401);
      const page = await fetch(`${base}/`, { redirect: 'manual' });
      assert.equal(page.status, 302);
      assert.match(page.headers.get('location') || '', /\/auth\/login/);
    } finally { await started.close(); }
  });
});
