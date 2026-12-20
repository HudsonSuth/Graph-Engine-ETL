// The live embedding view frames every node on open, and label boxes grow with the zoom.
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
  dir = mkdtempSync(join(tmpdir(), 'sg-embedding-view-'));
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

async function measure(page) {
  return page.evaluate(() => {
    const plan = window.__explore.S.labelPlanDetail;
    const canvas = document.querySelector('#canvas canvas') || [...document.querySelectorAll('canvas')].find(c => c.getBoundingClientRect().width > 400);
    const rect = canvas.getBoundingClientRect();
    const renderer = window.__explore.renderer;
    const a = renderer.graphToViewport({ x: 0, y: 0 });
    const b = renderer.graphToViewport({ x: 100, y: 0 });
    const boxes = [];
    for (const [, rec] of plan.nodes) {
      const box = rec.block || rec.box;
      if (box) boxes.push({ ...box, font: rec.fontSize });
    }
    let clipped = 0, hits = 0;
    for (const box of boxes) if (box.x < -1 || box.y < -1 || box.x + box.w > rect.width + 1 || box.y + box.h > rect.height + 1) clipped++;
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const p = boxes[i], q = boxes[j];
      const ox = Math.min(p.x + p.w, q.x + q.w) - Math.max(p.x, q.x);
      const oy = Math.min(p.y + p.h, q.y + q.h) - Math.max(p.y, q.y);
      if (ox > 1 && oy > 1) hits++;
    }
    const widths = boxes.map(box => box.w).sort((x, y) => x - y);
    return {
      n: boxes.length,
      clipped,
      hits,
      font: boxes[0]?.font || 0,
      medianW: widths[Math.floor(widths.length / 2)] || 0,
      pxPerUnit: (b.x - a.x) / 100,
    };
  });
}

test('embedding view fits every node on open and scales labels with zoom', { skip, timeout: 180000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  try {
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
    await page.selectOption('#layout-kind', 'embedding');
    await page.waitForFunction(() => window.__explore.S.layout.kind === 'embedding' && window.__explore.S.metrics.layoutDone, null, { timeout: 60000 });
    // layoutDone is set when the worker finishes. The camera fit runs after the layout animation.
    await page.waitForTimeout(900);
    await page.waitForFunction(() => {
      const plan = window.__explore.S.labelPlanDetail;
      if (!plan || plan.nodes.size < 39) return false;
      const cam = window.__explore.renderer.getCamera().getState();
      const key = `${cam.ratio.toFixed(4)}:${plan.nodes.size}`;
      if (window.__embedSettle === key) return true;
      window.__embedSettle = key;
      return false;
    }, null, { timeout: 15000, polling: 200 });
    const opened = await measure(page);
    assert.ok(opened.n > 0, 'embedding view drew no node boxes');
    assert.equal(opened.clipped, 0, `${opened.clipped} node boxes were outside the canvas`);
    assert.equal(opened.hits, 0, `${opened.hits} node boxes overlapped`);

    await page.evaluate(() => {
      const cam = window.__explore.renderer.getCamera();
      const st = cam.getState();
      cam.setState({ ...st, ratio: st.ratio * 0.5 });
    });
    await page.waitForTimeout(400);
    const zoomed = await measure(page);
    assert.ok(Math.abs(zoomed.pxPerUnit / opened.pxPerUnit - 2) < 0.05, `zoom changed pixels per unit from ${opened.pxPerUnit} to ${zoomed.pxPerUnit}`);
    assert.ok(Math.abs(zoomed.font / opened.font - 2) < 0.05, `font stayed ${zoomed.font} after zoom, from ${opened.font}`);
    assert.ok(Math.abs(zoomed.medianW / opened.medianW - 2) < 0.05, `box width stayed ${zoomed.medianW} after zoom, from ${opened.medianW}`);
    assert.equal(zoomed.hits, 0, `${zoomed.hits} node boxes overlapped after zoom`);
  } finally {
    await page.close();
  }
});
