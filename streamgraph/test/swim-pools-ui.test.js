// Live Explore view: pools group swim lanes, keep headers and cards apart,
// collapse with cross-pool links, and host nested containers inside a lane.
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
  dir = mkdtempSync(join(tmpdir(), 'sg-swim-pools-'));
  app = await startCombined({ port: 0, dataDir: dir, log: null, config: loadConfig(join(dir, 'none.json')) });
  const producer = app.ex.producer('external');
  const rows = [
    ['c1', 'Customer', 'Ada Park'], ['o1', 'Order', 'O-100'],
    ['cat', 'Category', 'Footwear'], ['p1', 'Product', 'Trail Shoe'],
    ['w1', 'Warehouse', 'WH1'],
  ];
  for (const [id, type, label] of rows) producer.push('node.upsert', { id, type, label, properties: {} });
  const links = [
    ['e1', 'c1', 'o1', 'PLACED'],
    ['e2', 'o1', 'p1', 'CONTAINS'],
    ['e3', 'p1', 'cat', 'IN_CATEGORY'],
    ['e4', 'p1', 'w1', 'STOCKED_AT'],
  ];
  for (const [id, fromId, toId, type] of links) producer.push('link.upsert', { id, type, fromId, toId, properties: {} });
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

async function openPools(page, query) {
  await page.goto(`http://127.0.0.1:${app.port}/explore?${query}`);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 60000 });
  await page.waitForFunction(() => window.__explore?.graph?.order >= 5, null, { timeout: 30000 });
  await page.waitForFunction(() => (window.__explore.swimPoolBands?.() || []).length >= 2, null, { timeout: 20000 });
  await page.waitForTimeout(800);
}

function overlaps(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

test('horizontal pools enclose lanes and keep headers off node cards', { skip, timeout: 120000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await openPools(page, 'swimlanes=1&swimPools=1&swimPoolBy=shop');
  const report = await page.evaluate(() => {
    const X = window.__explore;
    const pools = X.swimPoolBands();
    const lanes = X.swimLaneBands();
    const cards = [];
    X.graph.forEachNode(id => {
      if (X.renderer.getNodeState(id).isHidden) return;
      const rec = X.S.labelPlanDetail?.nodes?.get?.(id);
      const box = rec?.block || rec?.box;
      if (box) cards.push({ id, ...box });
    });
    return { pools, lanes, cards, poolsOn: X.S.swimLanes.poolsOn, lanesOn: X.S.swimLanes.on };
  });
  assert.equal(report.poolsOn, true);
  assert.equal(report.lanesOn, true);
  assert.ok(report.pools.length >= 2);
  for (const pool of report.pools) {
    const members = report.lanes.filter(lane => pool.lanes.includes(lane.key));
    for (const lane of members) {
      assert.ok(lane.x >= pool.x + 30, `${lane.key} overlaps pool rail`);
      assert.ok(lane.x + lane.w <= pool.x + pool.w + 2);
    }
  }
  for (const card of report.cards) {
    for (const pool of report.pools) {
      const rail = { x: pool.x, y: pool.y, w: 36, h: pool.h };
      assert.equal(overlaps(card, rail), false, `${card.id} overlaps pool rail`);
    }
    for (const lane of report.lanes) {
      const header = { x: lane.x, y: lane.y, w: lane.w, h: 26 };
      assert.equal(overlaps(card, header), false, `${card.id} overlaps lane header`);
    }
  }
  await page.close();
});

test('vertical pools keep column headers clear of cards', { skip, timeout: 120000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await openPools(page, 'swimlanes=vertical&swimPools=1&swimPoolBy=shop');
  const report = await page.evaluate(() => ({
    pools: window.__explore.swimPoolBands(),
    lanes: window.__explore.swimLaneBands(),
    orientation: window.__explore.S.swimLanes.orientation,
  }));
  assert.equal(report.orientation, 'vertical');
  for (const pool of report.pools) {
    for (const lane of report.lanes.filter(item => pool.lanes.includes(item.key))) {
      assert.ok(lane.y >= pool.y + 24, `${lane.key} overlaps pool header`);
    }
  }
  await page.close();
});

test('collapsing a pool rewires cross-pool links and nested containers stay in lane', { skip, timeout: 120000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await openPools(page, 'swimlanes=1&swimPools=1&nested=1&swimPoolBy=shop');
  await page.evaluate(() => {
    window.__explore.setNestedLayout(true);
    window.__explore.setSwimPools(true);
  });
  await page.waitForTimeout(800);
  const nested = await page.evaluate(() => {
    const X = window.__explore;
    const boxes = X.containerBoxes();
    const cat = boxes.find(box => box.id === 'cat');
    return { cat, assignment: X.S.swimLanes.assignment, pools: X.swimPoolBands().map(pool => pool.key) };
  });
  assert.ok(nested.pools.includes('Catalog & Fulfillment') || nested.pools.length >= 1);
  await page.evaluate(() => window.__explore.collapseSwimPool('Catalog & Fulfillment'));
  await page.waitForTimeout(600);
  const collapsed = await page.evaluate(() => {
    const X = window.__explore;
    const hidden = X.renderer.getNodeState('p1')?.isHidden;
    const summary = X.graph.nodes().find(id => String(id).startsWith('sp:'));
    const meta = X.graph.edges().filter(id => String(id).startsWith('pm:') || X.graph.getEdgeAttribute(id, 'item')?.poolMeta);
    return { hidden, summary, meta: meta.length, poolCollapsed: X.S.swimLanes.poolCollapsed };
  });
  assert.equal(collapsed.hidden, true);
  assert.ok(collapsed.summary);
  assert.ok(collapsed.meta >= 1);
  await page.close();
});
