// Encrypted secrets store. SECRETS_IMPL=wrong writes plaintext.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { ciphertextContains, openSecretsStore } from '../src/secrets-store.js';
import { startServer } from '../src/app.js';

test('missing key fails closed', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'sg-sec-nokey-'));
  const prev = process.env.STREAMGRAPH_SECRETS_KEY;
  const prevPass = process.env.STREAMGRAPH_SECRETS_PASSPHRASE;
  delete process.env.STREAMGRAPH_SECRETS_KEY;
  delete process.env.STREAMGRAPH_SECRETS_PASSPHRASE;
  try {
    assert.throws(() => openSecretsStore({ dataDir: dir }), /STREAMGRAPH_SECRETS_KEY/);
  } finally {
    if (prev != null) process.env.STREAMGRAPH_SECRETS_KEY = prev;
    if (prevPass != null) process.env.STREAMGRAPH_SECRETS_PASSPHRASE = prevPass;
  }
});

test('ciphertext does not contain the secret and list returns names only', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'sg-sec-enc-'));
  process.env.STREAMGRAPH_SECRETS_KEY = process.env.STREAMGRAPH_SECRETS_KEY || 'streamgraph-test-secrets-key';
  const store = openSecretsStore({ dataDir: dir });
  store.set('api_token', 'super-secret-value-xyz');
  const raw = await readFile(join(dir, 'secrets.enc'));
  assert.equal(ciphertextContains(raw, 'super-secret-value-xyz'), false);
  assert.equal(raw.includes(Buffer.from('super-secret-value-xyz')), false);
  assert.deepEqual(store.names(), ['api_token']);
  assert.equal(store.get('api_token'), 'super-secret-value-xyz');
  const again = openSecretsStore({ dataDir: dir });
  assert.equal(again.get('api_token'), 'super-secret-value-xyz');
});

test('plaintext secrets.json is migrated and renamed', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'sg-sec-mig-'));
  process.env.STREAMGRAPH_SECRETS_KEY = process.env.STREAMGRAPH_SECRETS_KEY || 'streamgraph-test-secrets-key';
  await writeFile(join(dir, 'secrets.json'), JSON.stringify({ legacy: 'plain-secret-value' }));
  const store = openSecretsStore({ dataDir: dir });
  assert.equal(store.get('legacy'), 'plain-secret-value');
  assert.equal(existsSync(join(dir, 'secrets.enc')), true);
  assert.equal(existsSync(join(dir, 'secrets.json')), false);
  const raw = await readFile(join(dir, 'secrets.enc'));
  assert.equal(ciphertextContains(raw, 'plain-secret-value'), false);
});

test('CLI sets, lists names, and deletes without printing values', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'sg-sec-cli-'));
  const cli = fileURLToPath(new URL('../src/secrets-cli.js', import.meta.url));
  const env = { ...process.env, STREAMGRAPH_SECRETS_KEY: process.env.STREAMGRAPH_SECRETS_KEY || 'streamgraph-test-secrets-key' };
  const set = spawnSync(process.execPath, [cli, '--data', dir, 'set', 'db_password'], { env, input: 'cli-secret-value\n', encoding: 'utf8' });
  assert.equal(set.status, 0, set.stderr);
  assert.doesNotMatch(set.stdout, /cli-secret-value/);
  const list = spawnSync(process.execPath, [cli, '--data', dir, 'list'], { env, encoding: 'utf8' });
  assert.equal(list.status, 0, list.stderr);
  assert.match(list.stdout, /db_password/);
  assert.doesNotMatch(list.stdout, /cli-secret-value/);
  const rotated = spawnSync(process.execPath, [cli, '--data', dir, 'rotate'], { env: { ...env, STREAMGRAPH_SECRETS_KEY_NEW: 'rotated-test-secrets-key' }, encoding: 'utf8' });
  assert.equal(rotated.status, 0, rotated.stderr);
  const del = spawnSync(process.execPath, [cli, '--data', dir, 'delete', 'db_password'], { env: { ...env, STREAMGRAPH_SECRETS_KEY: 'rotated-test-secrets-key' }, encoding: 'utf8' });
  assert.equal(del.status, 0, del.stderr);
});

test('browser responses never include secret values', async () => {
  const dir = await mkdtemp(join(tmpdir(), 'sg-sec-http-'));
  const started = await startServer({ port: 0, dataDir: dir, log: () => {}, syncIntervalMs: 1e8 });
  try {
    const base = `http://127.0.0.1:${started.app.port}`;
    const saved = await fetch(`${base}/api/studio/sinks`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: 'Warehouse', kind: 'postgres', settings: { host: 'db.local', user: 'sg' }, secret: 'browser-must-not-see' }) });
    const text = await saved.text();
    assert.equal(saved.status, 200, text);
    assert.doesNotMatch(text, /browser-must-not-see/);
    const ws = await (await fetch(`${base}/api/studio/workspace`)).text();
    assert.doesNotMatch(ws, /browser-must-not-see/);
    const raw = await readFile(join(dir, 'secrets.enc'));
    assert.equal(ciphertextContains(raw, 'browser-must-not-see'), false);
  } finally { await started.close(); }
});
