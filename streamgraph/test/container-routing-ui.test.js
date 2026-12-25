// Live Explore view: batched nested routes keep clean container and node ports, including
// links that stay inside one container.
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
  dir = mkdtempSync(join(tmpdir(), 'sg-container-routing-'));
  app = await startCombined({ port: 0, dataDir: dir, log: null, config: loadConfig(join(dir, 'none.json')) });
  const producer = app.ex.producer('external');
  for (const id of ['A', 'B', 'C']) producer.push('node.upsert', { id, type: 'Group', label: `Group ${id}`, properties: {} });
  for (const g of ['A', 'B', 'C']) for (const n of [1, 2, 3]) {
    producer.push('node.upsert', { id: `${g.toLowerCase()}${n}`, type: 'Item', label: `${g}${n}`, properties: { parent: g } });
  }
  const links = [
    ['e1', 'a1', 'c1'], ['e2', 'a2', 'c1'], ['e3', 'a3', 'c2'],
    ['e4', 'b1', 'a1'], ['e5', 'b2', 'a3'], ['e6', 'c2', 'b1'],
    ['e7', 'a1', 'a2'], ['e8', 'a1', 'a3'],
    ['e9', 'a1', 'c2'], ['e10', 'a1', 'c3'], ['e11', 'a2', 'c2'],
    ['e12', 'b1', 'b1'], ['e13', 'a2', 'c1'], ['e14', 'a2', 'c1'],
    ['e15', 'b2', 'b2'], ['e16', 'b2', 'b2'],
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

test('nested links spread node and container ports in the live view', { skip, timeout: 120000 }, async () => {
  const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  await page.goto(`http://127.0.0.1:${app.port}/explore?nested=1`);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 60000 });
  await page.waitForFunction(() => window.__explore?.graph?.order === 12 && window.__explore?.graph?.size === 16, null, { timeout: 30000 });
  const before = await page.evaluate(() => window.__explore.S.metrics.layoutRuns);
  await page.evaluate(() => {
    const X = window.__explore;
    X.S.layout.nested = true;
    X.S.layout.nestedChild = 'grid';
    X.S.layout.nestedContainer = 'grid';
    X.runLayout({ full: true });
  });
  await page.waitForFunction(b => window.__explore.S.metrics.layoutRuns > b, before, { timeout: 30000 });
  await page.waitForFunction(() => (window.__explore.S.connectorPlan?.length || 0) === 16 && (window.__explore.S.containerBoxes?.length || 0) >= 3, null, { timeout: 20000 });
  await page.waitForTimeout(3000);

  const report = await page.evaluate(() => {
    const X = window.__explore;
    const boxes = X.S.containerBoxes.map(b => ({ id: b.id, x: b.x, y: b.y, w: b.w, h: b.h }));
    const plan = X.S.connectorPlan;
    const detail = X.S.labelPlanDetail;
    const blockOf = id => {
      const rec = detail?.nodes?.get?.(id);
      return rec?.block || rec?.box || null;
    };
    const groupOf = id => (/^[abc]\d$/.test(id) ? id[0].toUpperCase() : id);
    const EPS = 0.01;
    const onBoundary = (p, b, slack = 1.0) => {
      if (!b) return false;
      const inX = p.x >= b.x - slack && p.x <= b.x + b.w + slack;
      const inY = p.y >= b.y - slack && p.y <= b.y + b.h + slack;
      const d = Math.min(Math.abs(p.x - b.x), Math.abs(p.x - (b.x + b.w)), Math.abs(p.y - b.y), Math.abs(p.y - (b.y + b.h)));
      return inX && inY && d <= slack;
    };
    const sideOf = (p, b, slack = 1.0) => {
      const sides = [
        ['n', Math.abs(p.y - b.y)], ['s', Math.abs(p.y - (b.y + b.h))],
        ['w', Math.abs(p.x - b.x)], ['e', Math.abs(p.x - (b.x + b.w))],
      ].sort((a, c) => a[1] - c[1]);
      return sides[0][1] <= slack ? sides[0][0] : null;
    };
    const segHits = (p, q, b) => {
      const left = b.x, right = b.x + b.w, top = b.y, bottom = b.y + b.h;
      if (Math.abs(p.y - q.y) < 1e-6) {
        if (!(p.y > top + EPS && p.y < bottom - EPS)) return false;
        return Math.max(p.x, q.x) > left + EPS && Math.min(p.x, q.x) < right - EPS;
      }
      if (!(p.x > left + EPS && p.x < right - EPS)) return false;
      return Math.max(p.y, q.y) > top + EPS && Math.min(p.y, q.y) < bottom - EPS;
    };
    const failures = [];
    for (const edge of plan) {
      const pts = edge.points;
      const srcGroup = groupOf(edge.source), tgtGroup = groupOf(edge.target);
      const srcBlock = blockOf(edge.source), tgtBlock = blockOf(edge.target);
      if (!srcBlock || !tgtBlock) { failures.push(`${edge.id} missing node blocks`); continue; }
      if (!onBoundary(pts[0], srcBlock)) failures.push(`${edge.id} first point not on ${edge.source} block`);
      if (!onBoundary(pts[pts.length - 1], tgtBlock)) failures.push(`${edge.id} last point not on ${edge.target} block`);
      for (let i = 1; i < pts.length; i++) {
        const dx = Math.abs(pts[i].x - pts[i - 1].x), dy = Math.abs(pts[i].y - pts[i - 1].y);
        if (dx > 0.75 && dy > 0.75) failures.push(`${edge.id} not orthogonal segment ${i}: ${dx.toFixed(2)} x ${dy.toFixed(2)}`);
      }
      for (const box of boxes) {
        if (box.id === srcGroup || box.id === tgtGroup) continue;
        for (let i = 1; i < pts.length; i++) if (segHits(pts[i - 1], pts[i], box)) failures.push(`${edge.id} crosses unrelated box ${box.id} at segment ${i}`);
      }
    }
    // Every link leaving a1, same-container ones included, starts at its own point on the block.
    const a1Block = blockOf('a1');
    const a1Edges = plan.filter(e => e.source === 'a1');
    const bySide = new Map();
    for (const edge of a1Edges) {
      const p = edge.points[0];
      if (!onBoundary(p, a1Block)) failures.push(`${edge.id} start is off the a1 block`);
      const side = sideOf(p, a1Block);
      if (!side) continue;
      const along = side === 'n' || side === 's' ? p.x : p.y;
      if (!bySide.has(side)) bySide.set(side, []);
      bySide.get(side).push({ id: edge.id, along });
    }
    let sharedSide = 0;
    for (const [side, items] of bySide) {
      if (items.length < 2) continue;
      sharedSide = Math.max(sharedSide, items.length);
      const coords = items.map(item => item.along).sort((a, b) => a - b);
      for (let i = 1; i < coords.length; i++) if (coords[i] - coords[i - 1] < 4.5) failures.push(`a1 ${side} ports too close: ${JSON.stringify(coords)}`);
    }
    // Same-container links stay inside their own container box.
    const boxA = boxes.find(b => b.id === 'A');
    for (const edge of plan.filter(e => e.id === 'e7' || e.id === 'e8')) {
      for (const p of edge.points) {
        if (p.x < boxA.x - 1.5 || p.x > boxA.x + boxA.w + 1.5 || p.y < boxA.y - 1.5 || p.y > boxA.y + boxA.h + 1.5) failures.push(`${edge.id} leaves container A`);
      }
    }
    // A self-link loops off its block side, stays in its container and never cuts across the block.
    const loopEdge = plan.find(e => e.id === 'e12');
    const b1Block = blockOf('b1');
    const boxB = boxes.find(b => b.id === 'B');
    if (!loopEdge || !b1Block || !boxB) failures.push('self-loop fixture is missing');
    else {
      const pts = loopEdge.points;
      if (pts.length < 4) failures.push(`self-loop has too few points: ${pts.length}`);
      if (!onBoundary(pts[0], b1Block) || !onBoundary(pts[pts.length - 1], b1Block)) failures.push('self-loop endpoints are off the b1 block');
      if (sideOf(pts[0], b1Block) !== sideOf(pts[pts.length - 1], b1Block)) failures.push('self-loop endpoints use different block sides');
      for (let i = 1; i < pts.length; i++) if (segHits(pts[i - 1], pts[i], b1Block)) failures.push(`self-loop cuts through its own block at segment ${i}`);
      for (const p of pts) {
        if (p.x < boxB.x - 1.5 || p.x > boxB.x + boxB.w + 1.5 || p.y < boxB.y - 1.5 || p.y > boxB.y + boxB.h + 1.5) failures.push('self-loop leaves container B');
      }
    }
    // Parallel links between the same two blocks draw on separate lanes.
    const sharedLength = (a, b) => {
      let total = 0;
      const segs = pts => pts.slice(1).map((q, i) => [pts[i], q]);
      for (const [p, q] of segs(a)) for (const [u, v] of segs(b)) {
        const aH = Math.abs(p.y - q.y) < 1e-4, bH = Math.abs(u.y - v.y) < 1e-4;
        if (aH !== bH) continue;
        if (aH && Math.abs(p.y - u.y) <= 0.5) {
          const overlap = Math.min(Math.max(p.x, q.x), Math.max(u.x, v.x)) - Math.max(Math.min(p.x, q.x), Math.min(u.x, v.x));
          if (overlap > 0.5) total += overlap;
        } else if (!aH && Math.abs(p.x - u.x) <= 0.5) {
          const overlap = Math.min(Math.max(p.y, q.y), Math.max(u.y, v.y)) - Math.max(Math.min(p.y, q.y), Math.min(u.y, v.y));
          if (overlap > 0.5) total += overlap;
        }
      }
      return total;
    };
    const parallel = plan.filter(e => (e.source === 'a2' && e.target === 'c1') || (e.source === 'c1' && e.target === 'a2'));
    for (let i = 0; i < parallel.length; i++) for (let j = i + 1; j < parallel.length; j++) {
      const overlap = sharedLength(parallel[i].points, parallel[j].points);
      if (overlap > 0.5) failures.push(`${parallel[i].id} and ${parallel[j].id} share ${overlap.toFixed(1)}px of drawn line`);
    }
    // Two self-links on b2 each get their own loop inside container B.
    const b2Block = blockOf('b2');
    const twinLoops = plan.filter(e => e.id === 'e15' || e.id === 'e16');
    if (twinLoops.length !== 2 || !b2Block || !boxB) failures.push('twin self-loop fixture is missing');
    else {
      for (const edge of twinLoops) {
        const pts = edge.points;
        if (pts.length < 4) failures.push(`${edge.id} twin loop has too few points: ${pts.length}`);
        if (!onBoundary(pts[0], b2Block) || !onBoundary(pts[pts.length - 1], b2Block)) failures.push(`${edge.id} endpoints are off the b2 block`);
        else if (sideOf(pts[0], b2Block) !== sideOf(pts[pts.length - 1], b2Block)) failures.push(`${edge.id} endpoints use different block sides`);
        for (let i = 1; i < pts.length; i++) if (segHits(pts[i - 1], pts[i], b2Block)) failures.push(`${edge.id} cuts through its own block at segment ${i}`);
        for (const p of pts) {
          if (p.x < boxB.x - 1.5 || p.x > boxB.x + boxB.w + 1.5 || p.y < boxB.y - 1.5 || p.y > boxB.y + boxB.h + 1.5) failures.push(`${edge.id} leaves container B`);
        }
      }
      const twinOverlap = sharedLength(twinLoops[0].points, twinLoops[1].points);
      if (twinOverlap > 0.5) failures.push(`twin self loops share ${twinOverlap.toFixed(1)}px of drawn line`);
    }
    return { failures, a1Edges: a1Edges.length, a1Sides: [...bySide.entries()].map(([side, items]) => ({ side, count: items.length })), sharedSide, parallel: parallel.length, twinLoops: twinLoops.length, routes: plan.length };
  });
  // With nested layout off the ordinary router still draws a clean self loop.
  const plainRuns = await page.evaluate(() => window.__explore.S.metrics.layoutRuns);
  await page.evaluate(() => {
    const X = window.__explore;
    X.S.layout.nested = false;
    X.runLayout({ full: true });
  });
  await page.waitForFunction(b => window.__explore.S.metrics.layoutRuns > b, plainRuns, { timeout: 30000 });
  await page.waitForFunction(() => (window.__explore.S.connectorPlan?.length || 0) === 16, null, { timeout: 20000 });
  await page.waitForTimeout(2000);
  const plainLoop = await page.evaluate(() => {
    const X = window.__explore;
    const edge = X.S.connectorPlan.find(e => e.id === 'e12');
    const rec = X.S.labelPlanDetail?.nodes?.get?.('b1');
    const block = rec?.block || rec?.box;
    const failures = [];
    if (!edge || !block) return { failures: ['missing self-loop edge or block'] };
    const pts = edge.points;
    if (pts.length < 4) failures.push(`ordinary self-loop has too few points: ${pts.length}`);
    const onBoundary = p => p.x >= block.x - 1.5 && p.x <= block.x + block.w + 1.5 && p.y >= block.y - 1.5 && p.y <= block.y + block.h + 1.5
      && Math.min(Math.abs(p.x - block.x), Math.abs(p.x - (block.x + block.w)), Math.abs(p.y - block.y), Math.abs(p.y - (block.y + block.h))) <= 1.5;
    const sideOf = p => [['n', Math.abs(p.y - block.y)], ['s', Math.abs(p.y - (block.y + block.h))], ['w', Math.abs(p.x - block.x)], ['e', Math.abs(p.x - (block.x + block.w))]].sort((a, b) => a[1] - b[1])[0][0];
    if (!onBoundary(pts[0]) || !onBoundary(pts[pts.length - 1])) failures.push('ordinary self-loop endpoints are off the block');
    else if (sideOf(pts[0]) !== sideOf(pts[pts.length - 1])) failures.push('ordinary self-loop endpoints use different sides');
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1], q = pts[i];
      if (Math.abs(p.y - q.y) < 1e-6) {
        if (p.y > block.y + 0.01 && p.y < block.y + block.h - 0.01 && Math.max(p.x, q.x) > block.x + 0.01 && Math.min(p.x, q.x) < block.x + block.w - 0.01) failures.push(`ordinary self-loop cuts its block on segment ${i}`);
      } else if (p.x > block.x + 0.01 && p.x < block.x + block.w - 0.01 && Math.max(p.y, q.y) > block.y + 0.01 && Math.min(p.y, q.y) < block.y + block.h - 0.01) failures.push(`ordinary self-loop cuts its block on segment ${i}`);
    }
    const twins = X.S.connectorPlan.filter(e => e.id === 'e15' || e.id === 'e16');
    if (twins.length !== 2) failures.push('missing ordinary twin self loops');
    else {
      const overlapPiece = (a, b, c, d) => {
        const aH = Math.abs(a.y - b.y) < 1e-4, bH = Math.abs(c.y - d.y) < 1e-4;
        if (aH !== bH) return 0;
        if (aH) return Math.abs(a.y - c.y) > 0.5 ? 0 : Math.max(0, Math.min(Math.max(a.x, b.x), Math.max(c.x, d.x)) - Math.max(Math.min(a.x, b.x), Math.min(c.x, d.x)));
        return Math.abs(a.x - c.x) > 0.5 ? 0 : Math.max(0, Math.min(Math.max(a.y, b.y), Math.max(c.y, d.y)) - Math.max(Math.min(a.y, b.y), Math.min(c.y, d.y)));
      };
      let overlap = 0;
      const A = twins[0].points, B = twins[1].points;
      for (let i = 1; i < A.length; i++) for (let j = 1; j < B.length; j++) overlap += overlapPiece(A[i - 1], A[i], B[j - 1], B[j]);
      if (overlap > 0.5) failures.push(`ordinary twin loops share ${overlap.toFixed(1)}px of drawn line`);
      const rec2 = X.S.labelPlanDetail?.nodes?.get?.('b2');
      const b2 = rec2?.block || rec2?.box;
      if (!b2) failures.push('missing b2 block for ordinary twin loops');
      else for (const e of twins) {
        const P = e.points;
        const onB2 = p => p.x >= b2.x - 1.5 && p.x <= b2.x + b2.w + 1.5 && p.y >= b2.y - 1.5 && p.y <= b2.y + b2.h + 1.5;
        if (P.length < 4 || !onB2(P[0]) || !onB2(P[P.length - 1])) failures.push(`${e.id} ordinary loop endpoints are off b2`);
      }
    }
    return { failures };
  });
  await page.close();
  assert.deepEqual(errors, []);
  assert.deepEqual(report.failures, []);
  assert.deepEqual(plainLoop.failures, []);
  assert.equal(report.routes, 16);
  assert.equal(report.parallel, 3);
  assert.equal(report.twinLoops, 2);
  assert.equal(report.a1Edges, 5);
  assert.ok(report.sharedSide >= 3, `a1 links share a side and spread: ${JSON.stringify(report.a1Sides)}`);
});
