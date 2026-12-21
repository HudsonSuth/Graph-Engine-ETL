// The live projection sits beside the drawing, keeps the current layout, and links selection both ways.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadConfig } from '../explore/server/app.js';
import { startCombined } from '../explore/combined.js';

const exe = process.env.CHROME_PATH || ['/usr/local/bin/google-chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
const skip = exe ? false : 'no Chrome/Chromium found (set CHROME_PATH)';
const flow = fileURLToPath(new URL('../demo/flow.json', import.meta.url));

let app, dir, browser;

before(async () => {
  if (skip) return;
  dir = mkdtempSync(join(tmpdir(), 'sg-projection-view-'));
  app = await startCombined({ port: 0, dataDir: dir, flowPath: flow, demo: true, runAtBoot: true, log: () => {}, config: loadConfig(join(dir, 'none.json')) });
  const { chromium } = await import('playwright-core');
  browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--disable-dev-shm-usage', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
});

after(async () => {
  await browser?.close();
  await app?.close();
  if (!dir) return;
  for (let i = 0; i < 8; i++) {
    try { rmSync(dir, { recursive: true, force: true }); return; }
    catch { await new Promise(r => setTimeout(r, 250)); }
  }
});

async function openExplore(page) {
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  await page.goto(`http://127.0.0.1:${app.port}/explore`, { waitUntil: 'load' });
  try { await page.waitForSelector('body[data-ready="1"]', { timeout: 90000, state: 'attached' }); }
  catch (err) { throw new Error(`${err.message}\nconsole: ${errors.join(' | ') || '(none)'}`); }
  await page.waitForFunction(() => window.__explore?.graph?.order >= 39 && window.__explore?.S?.metrics?.layoutDone, null, { timeout: 60000 });
  await page.waitForFunction(() => {
    const key = `${window.__explore.graph.order}:${window.__explore.graph.size}`;
    if (window.__graphSettle === key) return true;
    window.__graphSettle = key;
    return false;
  }, null, { timeout: 20000, polling: 500 });
}

test('projection opens beside the drawing without changing the layout, and selection links both ways', { skip, timeout: 180000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  try {
    await openExplore(page);
    const before = await page.evaluate(() => window.__explore.S.layout.kind);
    await page.click('#view-projection');
    await page.waitForSelector('#projection-view:not([hidden])', { timeout: 15000 });
    await page.waitForFunction(() => window.__explore.S.projectionOpen && window.__explore.S.projectionModel?.points?.length >= 39, null, { timeout: 15000 });
    const opened = await page.evaluate(() => ({
      layout: window.__explore.S.layout.kind,
      points: window.__explore.S.projectionModel.points.length,
      drawingRight: document.querySelector('#canvas').getBoundingClientRect().right,
      projectionLeft: document.querySelector('#projection-view').getBoundingClientRect().left,
    }));
    assert.equal(opened.layout, before, 'opening the projection changed the drawing layout');
    assert.ok(opened.points >= 39, `projection drew ${opened.points} points`);
    assert.ok(opened.drawingRight <= opened.projectionLeft + 2, 'projection is not beside the drawing');

    const fromDrawing = await page.evaluate(() => {
      const id = window.__explore.S.projectionModel.points[0].id;
      window.__explore.select(id);
      const point = window.__explore.S.projectionModel.points.find(item => item.id === id);
      return { id, selected: !!point?.selected, drawing: window.__explore.S.selected.has(id) };
    });
    assert.equal(fromDrawing.drawing, true);
    assert.equal(fromDrawing.selected, true, 'drawing selection did not highlight the projection point');

    const fromProjection = await page.evaluate(() => {
      const point = window.__explore.S.projectionModel.points.find(item => !window.__explore.S.selected.has(item.id));
      const canvas = document.querySelector('#projection-canvas');
      const rect = canvas.getBoundingClientRect();
      canvas.dispatchEvent(new PointerEvent('pointerdown', { clientX: rect.left + point.sx, clientY: rect.top + point.sy, bubbles: true }));
      canvas.dispatchEvent(new PointerEvent('pointerup', { clientX: rect.left + point.sx, clientY: rect.top + point.sy, bubbles: true }));
      return { id: point.id, selected: [...window.__explore.S.selected], drawingSelected: window.__explore.renderer.getNodeState(point.id).isSelected };
    });
    assert.deepEqual(fromProjection.selected, [fromProjection.id]);
    assert.equal(fromProjection.drawingSelected, true, 'projection click did not select the node on the drawing');
  } finally {
    await page.close();
  }
});
