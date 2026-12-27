// Live Explore view: grouped layout labels stay readable and mathematically
// clear of pool rails, lane headers, container chips, and collapsed summaries.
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
  dir = mkdtempSync(join(tmpdir(), 'sg-layout-labels-'));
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

function overlaps(a, b) {
  return a && b && a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function inside(outer, inner, slack = 2) {
  return inner.x >= outer.x - slack
    && inner.y >= outer.y - slack
    && inner.x + inner.w <= outer.x + outer.w + slack
    && inner.y + inner.h <= outer.y + outer.h + slack;
}

async function openView(page, query) {
  await page.goto(`http://127.0.0.1:${app.port}/explore?${query}`);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 60000 });
  await page.waitForFunction(() => window.__explore?.graph?.order >= 5, null, { timeout: 30000 });
  await page.waitForFunction(() => (window.__explore.swimLaneBands?.() || []).length >= 1, null, { timeout: 20000 });
  await page.waitForTimeout(900);
}

async function geometryReport(page) {
  return page.evaluate(() => {
    const X = window.__explore;
    const geom = X.layoutLabelGeometry?.() || { lanes: X.swimLaneBands(), pools: X.swimPoolBands(), containers: X.containerBoxes() };
    const cards = [];
    X.graph.forEachNode(id => {
      if (X.renderer.getNodeState(id).isHidden) return;
      const item = X.graph.getNodeAttribute(id, 'item') || {};
      if (item.laneSummary || item.poolSummary) return;
      const rec = X.S.labelPlanDetail?.nodes?.get?.(id);
      const box = rec?.block || rec?.box;
      if (box) cards.push({ id, ...box });
    });
    const edgeLabels = [];
    for (const [id, rec] of X.S.labelPlanDetail?.edges || []) {
      if (rec?.show && rec.box) edgeLabels.push({ id, ...rec.box });
    }
    return { ...geom, cards, edgeLabels, orientation: X.S.swimLanes.orientation };
  });
}

function assertZeroOverlap(report) {
  for (const pool of report.pools || []) {
    assert.ok(pool.headerRect && pool.contentRect, `pool ${pool.key} missing geometry`);
    assert.equal(overlaps(pool.headerRect, pool.contentRect), false, `pool ${pool.key} header overlaps content`);
    for (const lane of (report.lanes || []).filter(item => pool.lanes?.includes(item.key))) {
      assert.equal(overlaps(pool.headerRect, lane.headerRect), false, `pool rail/header overlaps lane ${lane.key} header`);
    }
    for (const card of report.cards) {
      assert.equal(overlaps(pool.headerRect, card), false, `${card.id} overlaps pool ${pool.key} header`);
    }
    for (const box of report.containers || []) {
      assert.equal(overlaps(pool.headerRect, box), false, `container ${box.id} overlaps pool ${pool.key} header`);
    }
  }
  for (const lane of report.lanes || []) {
    if (lane.collapsed) continue;
    assert.ok(lane.headerRect && lane.contentRect, `lane ${lane.key} missing geometry`);
    assert.equal(overlaps(lane.headerRect, lane.contentRect), false);
    for (const card of report.cards) {
      const inLane = card.x + card.w / 2 >= lane.x && card.x + card.w / 2 <= lane.x + lane.w
        && card.y + card.h / 2 >= lane.y && card.y + card.h / 2 <= lane.y + lane.h;
      if (!inLane) continue;
      assert.equal(overlaps(lane.headerRect, card), false, `${card.id} overlaps lane ${lane.key} header`);
      assert.equal(inside(lane.contentRect, card, 8), true, `${card.id} left lane ${lane.key} contentRect`);
    }
    for (const box of report.containers || []) {
      const inLane = box.x + box.w / 2 >= lane.x && box.x + box.w / 2 <= lane.x + lane.w
        && box.y + box.h / 2 >= lane.y && box.y + box.h / 2 <= lane.y + lane.h;
      if (!inLane) continue;
      assert.equal(overlaps(lane.headerRect, box), false, `container ${box.id} overlaps lane ${lane.key} header`);
      assert.equal(inside(lane.contentRect, box, 18), true, `container ${box.id} left lane ${lane.key} contentRect`);
    }
  }
  for (const label of report.edgeLabels || []) {
    for (const pool of report.pools || []) assert.equal(overlaps(label, pool.headerRect), false, `edge label ${label.id} sits on pool header`);
    for (const lane of report.lanes || []) assert.equal(overlaps(label, lane.headerRect), false, `edge label ${label.id} sits on lane header`);
  }
}

test('horizontal pools keep rails, lane headers, containers, and cards disjoint', { skip, timeout: 120000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await openView(page, 'swimlanes=1&swimPools=1&nested=1&swimPoolBy=shop');
  await page.evaluate(() => window.__explore.setNestedLayout(true));
  await page.waitForTimeout(700);
  assertZeroOverlap(await geometryReport(page));
  await page.close();
});

test('vertical pools keep top bars clear and columns free of spillover', { skip, timeout: 120000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await openView(page, 'swimlanes=vertical&swimPools=1&nested=1&swimPoolBy=shop');
  await page.evaluate(() => window.__explore.setNestedLayout(true));
  await page.waitForTimeout(700);
  const report = await geometryReport(page);
  assert.equal(report.orientation, 'vertical');
  assertZeroOverlap(report);
  await page.close();
});

test('collapsed pool summary caption stays readable and clear of its anchor', { skip, timeout: 120000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  await openView(page, 'swimlanes=1&swimPools=1&swimPoolBy=shop');
  await page.evaluate(() => window.__explore.collapseSwimPool('Catalog & Fulfillment'));
  await page.waitForTimeout(700);
  const report = await page.evaluate(() => {
    const X = window.__explore;
    const pool = (X.swimPoolBands() || []).find(item => item.key === 'Catalog & Fulfillment');
    const summaryId = X.graph.nodes().find(id => String(id).startsWith('sp:'));
    const display = summaryId ? X.renderer.getNodeDisplayData(summaryId) : null;
    const point = display ? X.renderer.framedGraphToViewport({ x: display.x, y: display.y }) : null;
    return { pool, point, summaryId };
  });
  assert.ok(report.pool?.collapsed);
  assert.ok(report.pool.headerRect);
  if (report.point) {
    const summaryBox = { x: report.point.x - 4, y: report.point.y - 4, w: 8, h: 8 };
    const labelBox = { x: report.pool.labelAnchor.x, y: report.pool.labelAnchor.y - 8, w: Math.min(120, Math.max(40, (report.pool.summaryAnchor?.x || report.point.x) - report.pool.labelAnchor.x - 12)), h: 16 };
    assert.equal(overlaps(summaryBox, labelBox), false, 'collapsed pool summary overlaps its header label');
  }
  await page.close();
});
