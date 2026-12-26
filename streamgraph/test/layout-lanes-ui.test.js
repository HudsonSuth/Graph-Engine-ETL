// Live Explore view: bundle and hyperbolic layouts draw parallel links on separate lanes and
// self-links as loops off the block, matching the other connector styles.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadConfig } from '../explore/server/app.js';
import { startCombined } from '../explore/combined.js';

const exe = process.env.CHROME_PATH || ['/usr/local/bin/google-chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
const skip = exe ? false : 'no Chrome/Chromium found (set CHROME_PATH)';

let app, dir, browser;

before(async () => {
  if (skip) return;
  dir = mkdtempSync(join(tmpdir(), 'sg-layout-lanes-'));
  app = await startCombined({ port: 0, dataDir: dir, log: null, config: loadConfig(join(dir, 'none.json')) });
  const producer = app.ex.producer('external');
  for (const id of ['n1', 'n2', 'n3', 'n4']) producer.push('node.upsert', { id, type: 'Item', label: id, properties: {} });
  const links = [
    ['l1', 'n1', 'n2'], ['l2', 'n1', 'n2'],
    ['s1', 'n3', 'n3'], ['s2', 'n3', 'n3'],
    ['l3', 'n1', 'n4'],
  ];
  for (const [id, fromId, toId] of links) producer.push('link.upsert', { id, type: 'REF', fromId, toId, properties: {} });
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

async function runKind(page, kind) {
  const before = await page.evaluate(() => window.__explore.S.metrics.layoutRuns);
  await page.evaluate(k => {
    const X = window.__explore;
    X.S.layout.kind = k;
    X.runLayout({ full: true });
  }, kind);
  await page.waitForFunction(b => window.__explore.S.metrics.layoutRuns > b, before, { timeout: 30000 });
  await page.waitForFunction(() => (window.__explore.S.connectorPlan?.length || 0) === 5, null, { timeout: 20000 });
  await page.waitForTimeout(2500);
}

function laneCheck(plan, blocks) {
  const failures = [];
  const blockOf = id => blocks[id] || null;
  const segmentDistance = (p, q, u, v) => {
    const cross = (a, b, c) => (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    const d1 = cross(p, q, u), d2 = cross(p, q, v), d3 = cross(u, v, p), d4 = cross(u, v, q);
    if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) return 0;
    const pointDist = (a, b, c) => {
      const dx = c.x - b.x, dy = c.y - b.y, len = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((a.x - b.x) * dx + (a.y - b.y) * dy) / len));
      return Math.hypot(a.x - (b.x + dx * t), a.y - (b.y + dy * t));
    };
    return Math.min(pointDist(p, u, v), pointDist(q, u, v), pointDist(u, p, q), pointDist(v, p, q));
  };
  const polylineDistance = (a, b) => {
    let min = Infinity;
    for (let i = 1; i < a.length; i++) for (let j = 1; j < b.length; j++) {
      min = Math.min(min, segmentDistance(a[i - 1], a[i], b[j - 1], b[j]));
    }
    return min;
  };
  // Parallel links between the same two blocks draw on separate lines.
  const parallel = plan.filter(e => e.id === 'l1' || e.id === 'l2');
  if (parallel.length !== 2) failures.push(`parallel fixture has ${parallel.length} links`);
  else {
    const gap = polylineDistance(parallel[0].points, parallel[1].points);
    if (!(gap > 1.5)) failures.push(`parallel lanes are only ${gap.toFixed(2)}px apart: ${JSON.stringify(parallel.map(e => e.points))}`);
  }
  // Self-links loop off the block instead of collapsing into a point.
  const block = blockOf('n3');
  if (!block) failures.push('missing n3 block');
  for (const id of ['s1', 's2']) {
    const edge = plan.find(e => e.id === id);
    if (!edge) { failures.push(`${id} missing from the plan`); continue; }
    const pts = edge.points;
    if (pts.length < 4) failures.push(`${id} has too few points: ${pts.length}`);
    const spots = new Set(pts.map(p => `${Math.round(p.x)},${Math.round(p.y)}`));
    if (spots.size < 3) failures.push(`${id} collapsed into ${spots.size} spots`);
    if (block) {
      const onBlock = p => p.x >= block.x - 2 && p.x <= block.x + block.w + 2 && p.y >= block.y - 2 && p.y <= block.y + block.h + 2;
      if (!onBlock(pts[0]) || !onBlock(pts[pts.length - 1])) failures.push(`${id} endpoints are off the n3 block`);
      const outside = pts.some(p => p.x < block.x - 1 || p.x > block.x + block.w + 1 || p.y < block.y - 1 || p.y > block.y + block.h + 1);
      if (!outside) failures.push(`${id} never leaves the block`);
    }
  }
  // The two self-links do not draw on top of each other.
  const s1 = plan.find(e => e.id === 's1'), s2 = plan.find(e => e.id === 's2');
  if (s1 && s2) {
    const gap = polylineDistance(s1.points, s2.points);
    if (!(gap > 1.5)) failures.push(`self loops are only ${gap.toFixed(2)}px apart`);
  }
  return failures;
}

test('bundle and hyperbolic layouts keep lanes and loops in the live view', { skip, timeout: 180000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  await page.goto(`http://127.0.0.1:${app.port}/explore`);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 60000 });
  await page.waitForFunction(() => window.__explore?.graph?.order === 4 && window.__explore?.graph?.size === 5, null, { timeout: 30000 });

  const collect = () => page.evaluate(() => {
    const X = window.__explore;
    const blocks = {};
    const detail = X.S.labelPlanDetail;
    if (detail?.nodes?.forEach) detail.nodes.forEach((rec, id) => { blocks[id] = rec?.block || rec?.box || null; });
    return {
      plan: X.S.connectorPlan.map(e => ({ id: e.id, source: e.source, target: e.target, points: e.points.map(p => ({ x: p.x, y: p.y })) })),
      blocks,
    };
  });

  await runKind(page, 'bundle');
  const bundleData = await collect();

  await runKind(page, 'hyperbolic');
  const hyperbolicData = await collect();

  await page.close();
  assert.deepEqual(errors, []);
  assert.equal(bundleData.plan.length, 5);
  assert.equal(hyperbolicData.plan.length, 5);
  assert.deepEqual(laneCheck(bundleData.plan, bundleData.blocks), [], 'bundle layout');
  assert.deepEqual(laneCheck(hyperbolicData.plan, hyperbolicData.blocks), [], 'hyperbolic layout');
});
