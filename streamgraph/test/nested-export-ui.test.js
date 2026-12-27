// Live Explore: save a nested shop drawing, reload it, and export SVG with
// pools, lane headers, and container boxes.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadConfig } from '../explore/server/app.js';
import { startCombined } from '../explore/combined.js';

const exe = process.env.CHROME_PATH || ['/usr/local/bin/google-chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync);
const skip = exe ? false : 'no Chrome/Chromium found (set CHROME_PATH)';

let app, dir, browser;

before(async () => {
  if (skip) return;
  dir = mkdtempSync(join(tmpdir(), 'sg-nested-export-'));
  app = await startCombined({ port: 0, dataDir: dir, log: null, config: loadConfig(join(dir, 'none.json')) });
  const producer = app.ex.producer('external');
  const rows = [
    ['c1', 'Customer', 'Ada Park'], ['o1', 'Order', 'O-100'],
    ['cat', 'Category', 'Footwear'], ['p1', 'Product', 'Trail Shoe'],
    ['w1', 'Warehouse', 'WH1'],
  ];
  for (const [id, type, label] of rows) producer.push('node.upsert', { id, type, label, properties: type === 'Product' ? { parent: 'cat' } : {} });
  const edges = [
    ['e1', 'c1', 'o1', 'PLACED'],
    ['e2', 'o1', 'p1', 'CONTAINS'],
    ['e3', 'p1', 'cat', 'IN_CATEGORY'],
    ['e4', 'p1', 'w1', 'STOCKED_AT'],
  ];
  for (const [id, fromId, toId, type] of edges) producer.push('link.upsert', { id, type, fromId, toId, properties: {} });
  await producer.flush();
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

async function open(page, query = '') {
  await page.goto(`http://127.0.0.1:${app.port}/explore${query}`);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 60000 });
  await page.waitForFunction(() => window.__explore?.graph?.order >= 5, null, { timeout: 30000 });
}

async function configureNested(page) {
  await page.evaluate(async () => {
    const X = window.__explore;
    X.setNestedLayout(true);
    X.setSwimLanes(true);
    X.setSwimPools(true);
    X.setSwimPoolBy('shop');
    const order = [...(X.S.swimLanes.order || [])];
    if (order.length >= 2) {
      X.S.swimLanes.order = [order[order.length - 1], ...order.slice(0, -1)];
    }
    X.S.swimLanes.sizes = { ...(X.S.swimLanes.sizes || {}), Product: 170 };
    X.collapseSwimLane('Warehouse');
    X.collapseSwimPool('Demand');
    X.collapseContainer('cat');
    X.applyLayoutLabelOverrides({ layoutLabels: { pool: { template: '{name} pool' } } });
    await new Promise(r => setTimeout(r, 400));
  });
  await page.waitForTimeout(500);
}

function snapshot(page) {
  return page.evaluate(() => {
    const X = window.__explore;
    return {
      containersOn: X.S.containers?.on !== false,
      collapsedContainers: [...(X.S.containers?.collapsed || [])].sort(),
      lanesOn: !!X.S.swimLanes?.on,
      poolsOn: !!X.S.swimLanes?.poolsOn,
      orientation: X.S.swimLanes?.orientation,
      groupBy: X.S.swimLanes?.groupBy,
      order: [...(X.S.swimLanes?.order || [])],
      sizes: { ...(X.S.swimLanes?.sizes || {}) },
      collapsedLanes: [...(X.S.swimLanes?.collapsed || [])],
      poolCollapsed: [...(X.S.swimLanes?.poolCollapsed || [])],
      membership: { ...(X.captureState({ positions: false }).nestedDrawing?.swimLanes?.membership || X.S.swimLanes?.assignment || {}) },
      pools: (X.S.swimLanes?.pools || []).map(pool => pool.id),
      poolOrder: [...(X.S.swimLanes?.poolOrder || [])],
    };
  });
}

test('saved nested drawing reloads membership, order, sizes, and collapse', { skip, timeout: 120000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await open(page, '?swimlanes=1&swimPools=1&swimPoolBy=shop&nested=1');
  await page.waitForFunction(() => (window.__explore.swimPoolBands?.() || []).length >= 1, null, { timeout: 20000 });
  await configureNested(page);
  const before = await snapshot(page);
  assert.equal(before.lanesOn, true);
  assert.equal(before.poolsOn, true);
  const view = await page.evaluate(async () => window.__explore.saveView('Nested shop', { positions: true }));
  await page.close();

  const fresh = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await open(fresh, `?view=${encodeURIComponent(view.id)}`);
  await fresh.waitForFunction(() => window.__explore?.S?.currentView?.id, null, { timeout: 20000 });
  await fresh.waitForTimeout(800);
  const after = await snapshot(fresh);
  assert.equal(after.lanesOn, true);
  assert.equal(after.poolsOn, true);
  assert.deepEqual(after.order, before.order);
  assert.equal(after.sizes.Product, before.sizes.Product);
  assert.deepEqual(after.collapsedLanes, before.collapsedLanes);
  assert.deepEqual(after.poolCollapsed, before.poolCollapsed);
  assert.deepEqual(after.collapsedContainers, before.collapsedContainers);
  assert.deepEqual(after.membership, before.membership);
  await fresh.close();
});

test('legacy saved view without nested fields loads with lanes and pools off', { skip, timeout: 120000 }, async () => {
  const created = await fetch(`http://127.0.0.1:${app.port}/api/explore/views`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'Legacy plain', state: { version: 1, layout: { kind: 'force' } } }),
  }).then(r => r.json());
  const page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  await open(page, '?swimlanes=1&swimPools=1');
  await page.evaluate(async id => { await window.__explore.loadView(id, { animate: false }); }, created.view.id);
  const state = await snapshot(page);
  assert.equal(state.lanesOn, false);
  assert.equal(state.poolsOn, false);
  assert.equal(state.containersOn, true);
  await page.close();
});

test('exported SVG contains pool rails, lane headers, and container boxes', { skip, timeout: 120000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await open(page, '?swimlanes=1&swimPools=1&swimPoolBy=shop&nested=1');
  await page.waitForFunction(() => (window.__explore.swimPoolBands?.() || []).length >= 1, null, { timeout: 20000 });
  await configureNested(page);
  const svg = await page.evaluate(async () => {
    const r = await window.__explore.downloadViewExport('svg');
    return r.text();
  });
  assert.match(svg, /nested-pool/);
  assert.match(svg, /nested-lane/);
  assert.match(svg, /nested-container/);
  const json = await page.evaluate(async () => {
    const r = await window.__explore.downloadViewExport('json');
    return r.json();
  });
  assert.ok(json.swimLanes?.enabled);
  assert.ok(json.pools?.enabled);
  assert.ok((json.containers || []).length);
  await page.close();
});
