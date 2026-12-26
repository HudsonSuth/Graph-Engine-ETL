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

async function nodeScreen(page, id) {
  return page.evaluate(nodeId => {
    const X = window.__explore;
    const d = X.renderer.getNodeDisplayData(nodeId);
    const p = X.renderer.framedGraphToViewport({ x: d.x, y: d.y });
    return { x: p.x, y: p.y };
  }, id);
}

async function dragNode(page, id, dx, dy) {
  const from = await nodeScreen(page, id);
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  await page.mouse.move(from.x + dx, from.y + dy, { steps: 10 });
  await page.mouse.up();
}

async function setRatio(page, ratio) {
  await page.evaluate(r => {
    const cam = window.__explore.renderer.getCamera();
    cam.setState({ ...cam.getState(), ratio: r });
  }, ratio);
}

async function settle(page) {
  // Camera moves mark LOD as moving for 220ms and the label plan re-runs 40ms debounced.
  await page.waitForTimeout(900);
}

function blockCenter(block) {
  return block ? { x: block.x + block.w / 2, y: block.y + block.h / 2 } : null;
}

const collect = page => page.evaluate(() => {
  const X = window.__explore;
  const blocks = {};
  const detail = X.S.labelPlanDetail;
  if (detail?.nodes?.forEach) detail.nodes.forEach((rec, id) => { blocks[id] = rec?.block || rec?.box || null; });
  return {
    plan: X.S.connectorPlan.map(e => ({ id: e.id, source: e.source, target: e.target, points: e.points.map(p => ({ x: p.x, y: p.y })) })),
    blocks,
  };
});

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

  await runKind(page, 'bundle');
  const bundleData = await collect(page);

  await runKind(page, 'hyperbolic');
  const hyperbolicData = await collect(page);

  await page.close();
  assert.deepEqual(errors, []);
  assert.equal(bundleData.plan.length, 5);
  assert.equal(hyperbolicData.plan.length, 5);
  assert.deepEqual(laneCheck(bundleData.plan, bundleData.blocks), [], 'bundle layout');
  assert.deepEqual(laneCheck(hyperbolicData.plan, hyperbolicData.blocks), [], 'hyperbolic layout');
});

test('lanes and loops survive dragging and zooming in the live view', { skip, timeout: 240000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  await page.goto(`http://127.0.0.1:${app.port}/explore`);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 60000 });
  await page.waitForFunction(() => window.__explore?.graph?.order === 4 && window.__explore?.graph?.size === 5, null, { timeout: 30000 });

  await runKind(page, 'bundle');
  await settle(page);
  const baseline = await collect(page);
  assert.deepEqual(laneCheck(baseline.plan, baseline.blocks), [], 'bundle baseline');

  // Drag n1: every connector must follow the block, lanes and loops included.
  await dragNode(page, 'n1', 140, -90);
  await settle(page);
  const dragged = await collect(page);
  const before = blockCenter(baseline.blocks.n1), after = blockCenter(dragged.blocks.n1);
  assert.ok(before && after && Math.hypot(after.x - before.x, after.y - before.y) > 60, `the drag moved n1: ${JSON.stringify({ before, after })}`);
  const dragFailures = laneCheck(dragged.plan, dragged.blocks);
  const l1 = dragged.plan.find(e => e.id === 'l1');
  const n1Block = dragged.blocks.n1;
  if (l1 && n1Block) {
    const start = l1.points[0];
    const onMovedBlock = start.x >= n1Block.x - 3 && start.x <= n1Block.x + n1Block.w + 3 && start.y >= n1Block.y - 3 && start.y <= n1Block.y + n1Block.h + 3;
    if (!onMovedBlock) dragFailures.push('l1 does not start on the moved n1 block');
  } else dragFailures.push('missing l1 or the moved n1 block');
  assert.deepEqual(dragFailures, [], 'bundle after drag');

  // Zooming out and back in keeps every lane and loop on screen.
  await setRatio(page, 3);
  await settle(page);
  const zoomedOut = await collect(page);
  assert.deepEqual(laneCheck(zoomedOut.plan, zoomedOut.blocks), [], 'bundle zoomed out');
  await setRatio(page, 0.6);
  await settle(page);
  const zoomedIn = await collect(page);
  assert.deepEqual(laneCheck(zoomedIn.plan, zoomedIn.blocks), [], 'bundle zoomed in');

  await runKind(page, 'hyperbolic');
  await settle(page);
  const hypBase = await collect(page);
  assert.deepEqual(laneCheck(hypBase.plan, hypBase.blocks), [], 'hyperbolic baseline');
  await dragNode(page, 'n1', -120, 70);
  await settle(page);
  const hypDrag = await collect(page);
  assert.deepEqual(laneCheck(hypDrag.plan, hypDrag.blocks), [], 'hyperbolic after drag');
  await setRatio(page, 2.5);
  await settle(page);
  const hypOut = await collect(page);
  assert.deepEqual(laneCheck(hypOut.plan, hypOut.blocks), [], 'hyperbolic zoomed out');

  await page.close();
  assert.deepEqual(errors, []);
});
