import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { demoBundleStatus, DEMO_SKIP } from '../demo/vercel-full/ready.js';

test('a missing demo bundle is not ready and names the build order', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-demo-'));
  const s = demoBundleStatus(dir);
  assert.equal(s.ready, false);
  assert.equal(s.reason, DEMO_SKIP);
  assert.match(s.reason, /npm run demo:vercel/);
  assert.match(s.reason, /npm run test:demo/);
});

test('an index.html means the demo bundle is ready', () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-demo-'));
  writeFileSync(join(dir, 'index.html'), '<h1>ok</h1>');
  assert.deepEqual(demoBundleStatus(dir), { ready: true, reason: null });
});

test('test:demo skips before Chrome when the bundle is missing', { skip: process.env.DEMO_SMOKE_IMPL === 'wrong' }, () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-demo-'));
  const env = { ...process.env, SG_DEMO_PUBLIC: dir };
  delete env.NODE_TEST_CONTEXT;
  delete env.DEMO_SMOKE_IMPL;
  const r = spawnSync(process.execPath, ['demo/vercel-full/smoke.mjs'], { env, encoding: 'utf8', timeout: 15000 });
  assert.equal(r.status, 0, r.stderr || r.stdout);
  assert.match(r.stdout, /SKIP test:demo/);
  assert.match(r.stdout, /demo:vercel/);
  assert.equal(/Timeout/.test(r.stdout + r.stderr), false);
});
