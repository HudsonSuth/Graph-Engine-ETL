// Highlander Ridge OSINT demo: bundled synthetic graph, storyline, review queue, load time.
// OSINT_DEMO_IMPL=wrong drops the broker bridge so the path step finds nothing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { GraphStore } from '../src/graph.js';
import { listQueue } from '../src/review.js';
import { buildOsintGraph, findPath, integrityReport, loadOsintFixture } from '../explore/demos/osint/graph.js';
import { loadOsintDemo } from '../explore/demos/osint/load.js';
import { startOsintDemo } from '../explore/demos/osint/run.js';

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/usr/local/bin/google-chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
].filter(Boolean);

function findChrome() {
  return CHROME_CANDIDATES.find(p => existsSync(p)) || null;
}

function withTimeout(promise, ms, label) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms} ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function closeQuietly(fn, ms = 8000) {
  try { await withTimeout(Promise.resolve().then(fn), ms, 'close'); }
  catch { /* Windows can leave a handle open; cleanup still retries the temp dir */ }
}

async function removeDir(dir) {
  for (let i = 0; i < 10; i++) {
    try { rmSync(dir, { recursive: true, force: true }); return; }
    catch { await new Promise(r => setTimeout(r, 200)); }
  }
}

test('OSINT fixture is synthetic, licensed, and sized for a sales demo', () => {
  const fixture = loadOsintFixture();
  assert.equal(fixture.meta.synthetic, true);
  assert.equal(fixture.meta.license, 'MIT');
  assert.ok(fixture.nodes.length >= 300 && fixture.nodes.length <= 800, `nodes ${fixture.nodes.length}`);
  assert.ok(fixture.nodes.some(n => n.id === 'Organization:highlander-ridge'));
  assert.ok(fixture.nodes.some(n => n.label === 'Vessel'));
  assert.ok(fixture.nodes.some(n => n.label === 'Aircraft'));
  assert.ok(fixture.nodes.some(n => n.label === 'Transfer'));
  assert.ok(fixture.nodes.some(n => n.label === 'NewsReport'));
  assert.ok(fixture.nodes.some(n => n.label === 'Document'));
  assert.ok(fixture.nodes.some(n => n.props.lat != null && n.props.lon != null));
  const times = fixture.nodes.map(n => Date.parse(n.props.ts)).filter(n => !Number.isNaN(n));
  assert.ok(Math.max(...times) - Math.min(...times) >= 14 * 86400000, 'timestamps span several weeks');
});

test('dataset integrity: no dangling links, valid timestamps, storyline nodes exist', () => {
  const report = integrityReport(buildOsintGraph());
  assert.equal(report.dangling.length, 0, JSON.stringify(report.dangling.slice(0, 3)));
  assert.equal(report.badTimes.length, 0, report.badTimes.slice(0, 5).join(', '));
  assert.equal(report.missingSteps.length, 0, report.missingSteps.join(', '));
  assert.ok(report.path && report.path.length >= 2, 'storyline path from Highlander Ridge to Northglass');
  assert.ok(report.path.includes('Person:mara-ellison'), 'path goes through the broker');
});

test('storyline has 5 to 7 steps and each step names a saved view', () => {
  const story = buildOsintGraph().storyline;
  assert.ok(story.steps.length >= 5 && story.steps.length <= 7);
  for (const step of story.steps) assert.ok(step.view && step.title && step.body, step.id);
});

test('loading the demo writes the graph, markings, and a populated review queue', async () => {
  const graph = new GraphStore(':memory:');
  const app = {};
  const loaded = await loadOsintDemo({ graph, app, log: null });
  assert.ok(loaded.counts.nodes >= 300);
  assert.ok(graph.getNode('Organization:highlander-ridge'));
  assert.ok(graph.getNode('Person:mara-ellison'));
  const mara = graph.getNode('Person:mara-ellison');
  const marks = typeof mara.props.property_markings === 'string' ? JSON.parse(mara.props.property_markings) : mara.props.property_markings;
  assert.equal(marks.email, 'PII');
  assert.equal(graph.markings.clearance, 'INTERNAL');
  const queue = listQueue(graph);
  assert.ok(queue.length >= 1, `review queue should be populated, got ${queue.length}`);
  assert.equal(graph.getNode('Organization:highlander-ridge').props.dataset, 'osint-demo');
  graph.close();
});

test('wrong implementation drops the bridge so the storyline path finds nothing', () => {
  if (process.env.OSINT_DEMO_IMPL !== 'wrong') return;
  const graph = buildOsintGraph();
  const path = findPath(graph, graph.storyline.path.from, graph.storyline.path.to);
  assert.equal(path, null, 'wrong build must not leave a Highlander Ridge → Northglass path');
});

const skipSlow = process.env.OSINT_DEMO_IMPL === 'wrong' ? 'wrong-impl child run skips the timed browser load' : false;

test('cold start reaches an interactive Explore render within 30 seconds', { timeout: 45000, skip: skipSlow }, async () => {
  const t0 = Date.now();
  const dir = mkdtempSync(join(tmpdir(), 'sg-osint-'));
  let app, browser;
  try {
    process.env.STREAMGRAPH_SESSION_PROFILE = '1';
    app = await startOsintDemo({ port: 0, dataDir: dir, log: null });
    console.log(`OSINT demo server ready: ${Date.now() - t0} ms`);
    const base = `http://127.0.0.1:${app.port}`;
    const tPage = Date.now();
    const page = await fetch(`${base}/explore?view=osint-opening&style=/explore/osint-style.json`);
    assert.equal(page.status, 200);
    await page.arrayBuffer();
    console.log(`OSINT demo page fetch: ${Date.now() - tPage} ms`);
    const tSession = Date.now();
    const session = await fetch(`${base}/api/explore/session`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
    assert.equal(session.status, 200);
    const body = await session.json();
    console.log(`OSINT demo session fetch: ${Date.now() - tSession} ms`);
    const items = body.snapshot?.items || [];
    assert.ok(items.some(it => it.kind === 'node'), 'Explore session has nodes');

    let renderMs = Date.now() - t0;
    console.log(`OSINT demo session ready: ${Date.now() - t0} ms`);
    const chrome = findChrome();
    assert.ok(chrome, 'Chrome is required to measure the first interactive Explore render');
    const { chromium } = await import('playwright-core');
    browser = await withTimeout(
      chromium.launch({
        executablePath: chrome,
        headless: true,
        timeout: 15000,
        args: ['--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage', '--no-first-run', '--disable-extensions'],
      }),
      20000,
      'Chrome launch',
    );
    console.log(`OSINT demo Chrome launched: ${Date.now() - t0} ms`);
    const tab = await browser.newPage({ viewport: { width: 1400, height: 860 } });
    tab.setDefaultTimeout(15000);
    await tab.goto(`${base}/explore?view=osint-opening&style=/explore/osint-style.json`, { waitUntil: 'domcontentloaded', timeout: 15000 });
    console.log(`OSINT demo page loaded: ${Date.now() - t0} ms`);
    // Poll on a timer. Headless Chrome can withhold animation frames, and raf polling then stalls.
    await tab.waitForFunction(() => window.__explore?.graph?.order > 0 && document.querySelector('#canvas'), null, { timeout: 15000, polling: 100 });
    renderMs = Date.now() - t0;
    console.log(`OSINT demo load time: ${renderMs} ms`);
    assert.ok(renderMs <= 30000, `load time ${renderMs} ms exceeds 30 seconds`);
  } finally {
    if (browser) await closeQuietly(() => browser.close());
    if (app) await closeQuietly(() => app.close());
    await removeDir(dir);
  }
});

test('Home and Explore expose a Load OSINT demo control', { timeout: 60000, skip: skipSlow }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'sg-osint-ui-'));
  let app;
  try {
    app = await startOsintDemo({ port: 0, dataDir: dir, log: null });
    const home = await (await fetch(`http://127.0.0.1:${app.port}/studio.js`)).text();
    assert.match(home, /Load OSINT demo/);
    const shell = await (await fetch(`http://127.0.0.1:${app.port}/explore/shell.js`)).text();
    assert.match(shell, /osint-story\.js/);
    const explore = await (await fetch(`http://127.0.0.1:${app.port}/explore`)).text();
    assert.match(explore, /boot\.js/);
    const status = await (await fetch(`http://127.0.0.1:${app.port}/api/osint-demo`)).json();
    assert.equal(status.loaded, true);
    assert.ok(status.storyline.steps.length >= 5);
  } finally {
    if (app) await closeQuietly(() => app.close());
    await removeDir(dir);
  }
});
