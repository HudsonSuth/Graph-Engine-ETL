// Explore UI: the Renderer select switches the active renderer (or falls back to WebGL), and a large
// graph records reduced LOD work. Skips without Chrome. Screenshots go to test-output/screenshots/.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadConfig } from '../server/app.js';
import { testOutput } from '../../test/test-output.js';

const exe = process.env.CHROME_PATH || ['/usr/bin/google-chrome', '/usr/bin/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
const built = existsSync(new URL('../public/explore.js', import.meta.url));
const skip = !exe ? 'no Chrome found (set CHROME_PATH)' : !built ? 'UI not built (npm run build:explore)' : false;
const SHOTS = testOutput('screenshots');
let app, browser, dir;

before(async () => {
  if (skip) return;
  const { chromium } = await import('playwright-core');
  const { startCombined } = await import('../combined.js');
  dir = mkdtempSync(join(tmpdir(), 'sgx-scale-lod-'));
  app = await startCombined({ port: 0, dataDir: dir, log: null, config: loadConfig(join(dir, 'none.json')), synthetic: 900 });
  await new Promise(r => setTimeout(r, 1500));
  browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
});
after(async () => { await browser?.close(); await app?.close(); if (dir) rmSync(dir, { recursive: true, force: true }); });

async function open(q = '') {
  const page = await browser.newPage({ viewport: { width: 1500, height: 900 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(`http://127.0.0.1:${app.port}/explore${q}`);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 120000, state: 'attached' });
  await page.waitForFunction(() => __explore.graph.order > 100, null, { timeout: 120000 });
  await page.waitForTimeout(800);
  return { page, errors };
}

test('S1 the Renderer select is live: WebGL stays WebGL, WebGPU falls back when the adapter is missing', { skip }, async () => {
  const { page, errors } = await open('?renderer=webgl');
  assert.equal(await page.locator('#renderer-kind').count(), 1);
  assert.equal(await page.evaluate(() => document.body.dataset.renderer), 'webgl');
  assert.equal(await page.evaluate(() => __explore.renderer.kind), undefined, 'sigma WebGL renderer');
  await page.selectOption('#renderer-kind', 'webgpu');
  await page.waitForFunction(() => __explore.rendererInfo.pref === 'webgpu');
  const info = await page.evaluate(() => __explore.rendererInfo);
  if (info.active === 'webgpu') assert.equal(await page.evaluate(() => __explore.renderer.kind), 'webgpu');
  else { assert.equal(info.active, 'webgl'); assert.match(info.note || '', /WebGPU/); }
  await page.selectOption('#renderer-kind', 'webgl');
  await page.waitForFunction(() => document.body.dataset.renderer === 'webgl');
  assert.equal(await page.evaluate(() => __explore.renderer.kind), undefined);
  await page.screenshot({ path: join(SHOTS, 'scale-renderer-select.png'), clip: { x: 0, y: 0, width: 1500, height: 90 } });
  assert.deepEqual(errors, []);
  await page.close();
});

test('S2 a large graph records LOD work below the full overlay cost', { skip }, async () => {
  const { page, errors } = await open('?renderer=webgl');
  await page.waitForFunction(() => __explore.S.lodWork && __explore.graph.order >= 800, null, { timeout: 120000 });
  await page.evaluate(() => { __explore.renderer.getCamera().setState({ ratio: 1.8 }); });
  await page.waitForFunction(() => __explore.S.lod && __explore.S.lod.obstacleRouting === false, null, { timeout: 15000 });
  const snap = await page.evaluate(() => ({ order: __explore.graph.order, lod: __explore.S.lod, work: __explore.S.lodWork, layout: __explore.S.layout.kind, routing: __explore.S.layout.routing }));
  assert.ok(snap.order >= 800, `expected a large graph, got ${snap.order}`);
  assert.equal(snap.lod.large, true);
  assert.equal(snap.lod.viewportCull, true);
  assert.equal(snap.work.obstacleChecks, 0);
  assert.equal(snap.work.jumps, 0);
  assert.ok(snap.work.nodesConsidered <= snap.order);
  const fullChecks = snap.order * Math.max(1, snap.order);
  assert.ok(snap.work.obstacleChecks < fullChecks, 'LOD must reduce overlay work on a large graph');
  assert.equal(snap.layout, 'force');
  assert.equal(snap.routing, 'auto');
  await page.screenshot({ path: join(SHOTS, 'scale-large-lod.png') });
  assert.deepEqual(errors, []);
  await page.close();
});

test('S3 the GPU layout experiment runs without changing the default layout kind', { skip, timeout: 120000 }, async () => {
  const { page, errors } = await open('?renderer=webgl');
  const before = await page.evaluate(() => __explore.S.layout.kind);
  const result = await page.evaluate(() => __explore.runGpuLayoutExperiment());
  assert.ok(result.nodes > 0);
  assert.ok(['cpu', 'webgpu'].includes(result.backend));
  assert.equal(await page.evaluate(() => __explore.S.layout.kind), before);
  assert.deepEqual(errors, []);
  await page.close();
});
