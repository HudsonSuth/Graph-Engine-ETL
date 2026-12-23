// Explore initial load: static compression, validators, a small eager payload, and a clean first paint.
// Byte budgets are the post-split shell (HTML + boot.js + the small responsive shell.js). The Sigma runtime is a second request.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { request } from 'node:http';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../explore/server/app.js';
import { startCombined } from '../explore/combined.js';

// 52 KB covers the 2026-12-23 startup shell: HTML + boot.js + responsive shell.js (4.8 KB raw) + auth-bar.js measured at 49.7 KB raw.
const EAGER_RAW_BUDGET = 52_000;
const EAGER_GZIP_BUDGET = 16_000;
const LINE_BUDGET = 4000;
const HEAVY = ['/explore/map.js', '/explore/three-d.js', '/explore/vendor/maplibre/maplibre-gl.mjs', '/explore/vendor/maplibre/maplibre-gl.css', '/explore/milsymbol.js'];
const exe = process.env.CHROME_PATH || ['/usr/local/bin/google-chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
const flow = fileURLToPath(new URL('../demo/flow.json', import.meta.url));

let app, dir;
const get = (path, headers = {}) => new Promise((resolve, reject) => {
  const req = request({ hostname: '127.0.0.1', port: app.port, path, headers }, res => {
    const chunks = [];
    res.on('data', c => chunks.push(c));
    res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks) }));
  });
  req.on('error', reject);
  req.end();
});

before(async () => {
  dir = mkdtempSync(join(tmpdir(), 'sg-explore-load-'));
  app = await startCombined({ port: 0, dataDir: dir, flowPath: flow, log: () => {}, config: loadConfig(join(dir, 'none.json')) });
});
after(async () => {
  await app?.close();
  try { app?.sg?.app?.graph?.close?.(); } catch { /* already closed */ }
  if (!dir) return;
  // Windows denies rmdir while a handle is still open. Retry, then leave the temp dir rather than fail the suite.
  for (let i = 0; i < 20; i++) {
    try { rmSync(dir, { recursive: true, force: true }); return; }
    catch (err) {
      if (!['EPERM', 'EBUSY', 'ENOTEMPTY'].includes(err?.code)) throw err;
      await new Promise(r => setTimeout(r, 250));
    }
  }
});

test('static explore assets are gzip-compressed with Vary and ETag', async () => {
  for (const path of ['/explore/explore.js', '/explore/explore.css']) {
    const plain = await get(path, { 'accept-encoding': 'identity' });
    const gz = await get(path, { 'accept-encoding': 'gzip' });
    assert.equal(plain.status, 200, path);
    assert.equal(gz.status, 200, path);
    assert.equal(gz.headers['content-encoding'], 'gzip', path);
    assert.equal(gz.headers.vary, 'Accept-Encoding', path);
    assert.ok(gz.headers.etag, path);
    assert.match(gz.headers['cache-control'], /must-revalidate/, path);
    assert.deepEqual(gunzipSync(gz.body), plain.body, path);
    assert.ok(gz.body.length < plain.body.length, `${path} gzip ${gz.body.length} vs ${plain.body.length}`);
  }
});

test('static explore assets answer 304 Not Modified', async () => {
  const first = await get('/explore/explore.js', { 'accept-encoding': 'gzip' });
  assert.equal(first.status, 200);
  const etag = first.headers.etag;
  assert.ok(etag);
  const again = await get('/explore/explore.js', { 'accept-encoding': 'gzip', 'if-none-match': etag });
  assert.equal(again.status, 304);
  assert.equal(again.body.length, 0);
  assert.equal(again.headers.etag, etag);
  assert.equal(again.headers.vary, 'Accept-Encoding');
  const css = await get('/explore/explore.css', { 'accept-encoding': 'gzip' });
  const cssAgain = await get('/explore/explore.css', { 'accept-encoding': 'gzip', 'if-none-match': css.headers.etag });
  assert.equal(cssAgain.status, 304);
  assert.equal(cssAgain.body.length, 0);
});

test('explore JSON is compressed after access filtering', async () => {
  const plain = await get('/api/explore/core/config');
  const gz = await get('/api/explore/core/config', { 'accept-encoding': 'gzip' });
  assert.equal(plain.status, 200);
  assert.ok(plain.body.length > 1024, `core config is ${plain.body.length} bytes`);
  assert.equal(gz.status, 200);
  assert.equal(gz.headers['content-encoding'], 'gzip');
  assert.equal(gz.headers.vary, 'Accept-Encoding');
  const raw = JSON.parse(plain.body.toString());
  const decoded = JSON.parse(gunzipSync(gz.body).toString());
  assert.deepEqual(decoded, raw);
  assert.equal(typeof decoded.counts.nodes, 'number');
  assert.equal(gz.headers['content-length'], String(gz.body.length));
});

test('initial /explore document and eager scripts stay within the size budget', async () => {
  const page = await get('/explore', { 'accept-encoding': 'identity' });
  const html = page.body.toString();
  const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map(m => m[1]);
  // shell.js holds the narrow-window drawers and landmarks; it is part of the startup shell.
  assert.deepEqual(scripts, ['/explore/shell.js', '/explore/boot.js', '/auth-bar.js']);
  assert.match(html, /rel="modulepreload" href="\/explore\/explore\.js"/);
  assert.doesNotMatch(html, /maplibre|three-d\.js|\/explore\/map\.js|milsymbol\.js/);
  let raw = page.body.length;
  let gzip = (await get('/explore', { 'accept-encoding': 'gzip' })).body.length;
  for (const src of scripts) {
    const asset = await get(src, { 'accept-encoding': 'identity' });
    const packed = await get(src, { 'accept-encoding': 'gzip' });
    assert.equal(asset.status, 200, src);
    raw += asset.body.length;
    gzip += packed.body.length;
    assert.doesNotMatch(asset.body.toString(), /maplibre-gl\.mjs|three-d\.js/);
  }
  assert.ok(raw <= EAGER_RAW_BUDGET, `eager raw ${raw} exceeds ${EAGER_RAW_BUDGET}`);
  assert.ok(gzip <= EAGER_GZIP_BUDGET, `eager gzip ${gzip} exceeds ${EAGER_GZIP_BUDGET}`);
});

test('graph runtime keeps external source maps and short lines', () => {
  const file = fileURLToPath(new URL('../explore/public/explore.js', import.meta.url));
  const text = readFileSync(file, 'utf8');
  const max = text.split('\n').reduce((m, line) => Math.max(m, line.length), 0);
  assert.ok(max <= LINE_BUDGET, `longest explore.js line is ${max}`);
  assert.match(text, /sourceMappingURL=explore\.js\.map/);
  assert.doesNotMatch(text, /sourceMappingURL=data:/);
  assert.ok(existsSync(file + '.map'));
});

test('graph and map explore pages render without console errors', { skip: exe ? false : 'no Chrome found (set CHROME_PATH)', timeout: 180000 }, async () => {
  const { chromium } = await import('playwright-core');
  const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
  try {
    const base = `http://127.0.0.1:${app.port}`;
    const open = async (path, ready) => {
      const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
      const errors = [];
      const urls = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
      page.on('request', req => urls.push(new URL(req.url()).pathname));
      await page.goto(base + path, { waitUntil: 'load' });
      try { await page.waitForSelector(ready, { timeout: 90000, state: 'attached' }); }
      catch (err) { throw new Error(`${err.message}\nconsole: ${errors.join(' | ') || '(none)'}`); }
      return { page, errors, urls };
    };
    const graph = await open('/explore', 'body[data-ready="1"]');
    // WebGL draws through one sigma canvas. The WebGPU renderer adds its own pair: the GPU canvas plus a label/picking overlay.
    const canvases = await graph.page.locator('#canvas canvas').evaluateAll(els => els.map(e => ({ cls: String(e.className), w: e.width, h: e.height })));
    const gpu = canvases.filter(c => /(^|\s)gpu-canvas(\s|$)/.test(c.cls)).length;
    assert.equal(canvases.length, gpu ? 2 : 1, `#canvas holds only the active renderer's canvases: ${JSON.stringify(canvases)}`);
    assert.ok(canvases.every(c => c.w > 0 && c.h > 0), `renderer canvases are sized: ${JSON.stringify(canvases)}`);
    assert.equal(await graph.page.locator('#boot-status').isHidden(), true);
    for (const heavy of HEAVY) assert.equal(graph.urls.includes(heavy), false, heavy);
    assert.equal(graph.urls.includes('/explore/layout.worker.js'), false);
    assert.deepEqual(graph.errors, []);
    await graph.page.close();

    const map = await open('/explore?style=/explore/geo-style.json&mode=map', 'body[data-map-init="1"]');
    await map.page.waitForSelector('.maplibregl-canvas', { timeout: 90000 });
    assert.equal(map.urls.includes('/explore/map.js'), true);
    assert.equal(map.urls.includes('/explore/vendor/maplibre/maplibre-gl.mjs'), true);
    assert.equal(map.urls.includes('/explore/vendor/maplibre/maplibre-gl.css'), true);
    assert.equal(map.urls.includes('/explore/three-d.js'), false);
    assert.deepEqual(map.errors, []);
    await map.page.close();
  } finally {
    await browser.close();
  }
});
