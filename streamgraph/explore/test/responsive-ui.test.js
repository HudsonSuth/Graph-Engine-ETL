// Responsive shell test: the Explore toolbar wraps instead of hiding controls on narrower windows,
// and the Tools / Inspector side panels become off-canvas drawers below 1100px.
// Skips when no Chrome/Chromium is installed (set CHROME_PATH to point at one).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { loadConfig } from '../server/app.js';
import { fSmall } from './fixtures.js';

const exe = process.env.CHROME_PATH || ['/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync);
const built = existsSync(new URL('../public/explore.js', import.meta.url));
const skip = !exe ? 'no Chrome found (set CHROME_PATH)' : !built ? 'UI not built (npm run build:explore)' : false;
let app, browser, page, dir; const errors = [];

before(async () => {
  if (skip) return;
  const { chromium } = await import('playwright-core');
  const { startCombined } = await import('../combined.js');
  dir = mkdtempSync(join(tmpdir(), 'sgx-responsive-'));
  app = await startCombined({ port: 0, dataDir: dir, log: null, config: loadConfig(join(dir, 'none.json')) });
  const p = app.ex.producer('external'), { nodes, links } = fSmall();
  for (const n of nodes) p.push('node.upsert', { ...n, sources: undefined, label: n.properties.name });
  for (const l of links) p.push('link.upsert', { ...l, sources: undefined });
  await p.flush();
  browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
  page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.setDefaultTimeout(20000);
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(`http://127.0.0.1:${app.port}/explore`);
  await page.waitForSelector('body[data-ready="1"]', { timeout: 120000, state: 'attached' });
});
after(async () => {
  await browser?.close(); await app?.close();
  if (dir) { try { rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* Windows can hold the data dir briefly; the OS temp cleaner removes it */ } }
});
const ev = (fn, arg) => page.evaluate(fn, arg);

async function resize(w, h) {
  await page.setViewportSize({ width: w, height: h });
  await page.waitForFunction(() => {
    const header = document.querySelector('header');
    const h = Math.round(header.getBoundingClientRect().height) + 'px';
    return getComputedStyle(document.documentElement).getPropertyValue('--header-h').trim() === h;
  });
  // Let the new viewport metrics settle before measuring overflow.
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30)))));
}
async function waitDrawer(id) {
  await page.waitForFunction(panelId => {
    const el = document.getElementById(panelId), b = el.getBoundingClientRect();
    return getComputedStyle(el).visibility === 'visible' && b.left >= -1 && b.right <= innerWidth + 1;
  }, id);
}
const shellState = () => ev(() => {
  const header = document.querySelector('header');
  const rect = el => { const b = el.getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height, right: b.right, bottom: b.bottom }; };
  const controls = [...header.querySelectorAll('a[href], button, input, select')].filter(el => {
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && !el.closest('[hidden]');
  });
  const outside = controls.filter(el => { const b = el.getBoundingClientRect(); return b.width === 0 || b.left < -1 || b.right > innerWidth + 1; }).map(el => el.id || el.textContent.trim().slice(0, 16));
  const panel = id => { const el = document.getElementById(id), cs = getComputedStyle(el); return { ...rect(el), visibility: cs.visibility, inert: el.inert, open: el.classList.contains('drawer-open') }; };
  return {
    innerWidth, docWidth: document.documentElement.scrollWidth, docHeight: document.documentElement.scrollHeight,
    header: { ...rect(header), scrollWidth: header.scrollWidth, clientWidth: header.clientWidth }, headerH: getComputedStyle(document.documentElement).getPropertyValue('--header-h').trim(),
    controls: controls.length, outside,
    left: panel('left'), right: panel('right'),
    toggleLeft: getComputedStyle(document.getElementById('toggle-left')).display,
    toggleRight: getComputedStyle(document.getElementById('toggle-right')).display,
    mainInert: document.querySelector('main').inert, footerInert: document.querySelector('footer').inert,
    backdrop: (() => { const el = document.getElementById('drawer-backdrop'); return el ? { hidden: el.hidden, display: getComputedStyle(el).display } : null; })(),
    bodyClass: document.body.className,
    expandedLeft: document.getElementById('toggle-left').getAttribute('aria-expanded'),
    expandedRight: document.getElementById('toggle-right').getAttribute('aria-expanded'),
    focusIn: (() => { const a = document.activeElement; return a ? (a.closest('#left') ? 'left' : a.closest('#right') ? 'right' : a.id || a.tagName) : null; })(),
    canvas: rect(document.getElementById('canvas')),
  };
});

test('R1 wide and laptop windows keep every toolbar control on screen without horizontal scrolling', { skip }, async () => {
  for (const [w, h] of [[1600, 950], [1440, 900], [1366, 768], [1280, 800]]) {
    await resize(w, h);
    await page.waitForFunction(() => document.getElementById('drawer-backdrop') && document.getElementById('drawer-backdrop').hidden);
    let s = await shellState();
    assert.equal(s.outside.length, 0, `${w}px: offscreen toolbar controls ${s.outside.join(', ')}`);
    assert.ok(s.header.scrollWidth <= s.header.clientWidth + 1, `${w}px: header scrolls horizontally (${s.header.scrollWidth} > ${s.header.clientWidth})`);
    assert.ok(s.docWidth <= w, `${w}px: page scrolls horizontally (${s.docWidth} > ${w})`);
    assert.equal(s.headerH, Math.round(s.header.h) + 'px');
    assert.equal(s.toggleLeft, 'none', `${w}px: Tools is a panel toggle only on narrow windows`);
    assert.equal(s.toggleRight, 'none');
    assert.notEqual(s.left.visibility, 'hidden', `${w}px: Tools panel visible in the grid`);
    assert.notEqual(s.right.visibility, 'hidden', `${w}px: Inspector panel visible in the grid`);
    assert.ok(s.left.w >= 220 && s.right.w >= 240, `${w}px: side panels keep their widths`);
    assert.ok(s.canvas.w >= 600, `${w}px: canvas remains usable (${s.canvas.w}px)`);
    assert.equal(errors.length, 0, errors.join('; '));
  }
});

test('R2 below 1100px the toolbar wraps and side panels collapse into drawers', { skip }, async () => {
  for (const [w, h] of [[1024, 768], [768, 900], [390, 844]]) {
    await resize(w, h);
    await page.waitForFunction(() => getComputedStyle(document.getElementById('left')).visibility === 'hidden' && getComputedStyle(document.getElementById('right')).visibility === 'hidden');
    await ev(() => document.activeElement?.blur?.());
    const s = await shellState();
    assert.equal(s.outside.length, 0, `${w}px: offscreen toolbar controls ${s.outside.join(', ')}`);
    assert.ok(s.header.scrollWidth <= s.header.clientWidth + 1, `${w}px: header scrolls horizontally`);
    assert.ok(s.docWidth <= w, `${w}px: page scrolls horizontally (${s.docWidth} > ${w})`);
    assert.equal(s.headerH, Math.round(s.header.h) + 'px');
    assert.notEqual(s.toggleLeft, 'none', `${w}px: Tools toggle shown`);
    assert.notEqual(s.toggleRight, 'none', `${w}px: Inspector toggle shown`);
    assert.equal(s.left.visibility, 'hidden', `${w}px: Tools drawer closed`);
    assert.equal(s.right.visibility, 'hidden', `${w}px: Inspector drawer closed`);
    assert.equal(s.backdrop.hidden, true);
    assert.equal(s.mainInert, false);
    assert.ok(s.canvas.w >= 260, `${w}px: canvas keeps a workable width (${s.canvas.w}px)`);
    if (w === 390) assert.ok(s.canvas.w >= 360, `canvas keeps a phone-width drawing area (${s.canvas.w}px)`);
  }
  await resize(1280, 800);
});

test('R3 Tools drawer opens over the graph, traps background interaction and returns focus on Escape without clearing selection', { skip }, async () => {
  await resize(1024, 768);
  await ev(() => { __explore.select('s0'); __explore.setTheme('light'); });
  await page.click('#toggle-left');
  await page.waitForFunction(() => document.body.classList.contains('drawer-left-open'));
  await waitDrawer('left');
  await page.waitForFunction(() => document.activeElement?.closest('#left'));
  let s = await shellState();
  assert.equal(s.expandedLeft, 'true');
  assert.equal(s.left.visibility, 'visible');
  assert.ok(s.left.x >= -1 && s.left.right <= 1024 + 1, 'Tools drawer stays inside the viewport');
  assert.ok(Math.abs(s.left.y - s.header.bottom) <= 1, `drawer starts below the wrapped toolbar (${s.left.y} vs ${s.header.bottom})`);
  assert.ok(s.left.bottom <= 768 + 1, 'drawer reaches the bottom of the window');
  assert.equal(s.right.visibility, 'hidden');
  assert.equal(s.backdrop.hidden, false);
  assert.equal(s.backdrop.display, 'block');
  assert.equal(s.mainInert, true, 'graph and main area are inert while the drawer is open');
  assert.equal(s.footerInert, true);
  assert.equal(s.focusIn, 'left', 'focus moves into the opened drawer');
  // Typing into the Ask field inside the drawer still works.
  await page.fill('#ask', 'what connects s0?');
  assert.equal(await page.inputValue('#ask'), 'what connects s0?');
  await page.locator('#ask').evaluate(el => el.blur());
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.body.classList.contains('drawer-left-open') && getComputedStyle(document.getElementById('left')).visibility === 'hidden');
  s = await shellState();
  assert.equal(s.expandedLeft, 'false');
  assert.equal(s.left.visibility, 'hidden');
  assert.equal(s.backdrop.hidden, true);
  assert.equal(s.mainInert, false);
  assert.equal(s.footerInert, false);
  assert.equal(s.focusIn, 'toggle-left', 'focus returns to the Tools toggle');
  assert.equal(await ev(() => __explore.S.selected.has('s0')), true, 'Escape closing the drawer leaves the graph selection alone');
  assert.equal(await ev(() => document.documentElement.dataset.theme), 'light');
});

test('R4 Inspector drawer, backdrop click and switching drawers', { skip }, async () => {
  await resize(1024, 768);
  await page.click('#toggle-right');
  await page.waitForFunction(() => document.body.classList.contains('drawer-right-open'));
  await waitDrawer('right');
  await page.waitForFunction(() => document.activeElement?.closest('#right'));
  let s = await shellState();
  assert.equal(s.expandedRight, 'true');
  assert.equal(s.right.visibility, 'visible');
  assert.ok(s.right.x >= -1 && s.right.right <= 1024 + 1, 'Inspector drawer stays inside the viewport');
  assert.ok(Math.abs(s.right.y - s.header.bottom) <= 1);
  assert.equal(s.mainInert, true);
  assert.equal(s.focusIn, 'right');
  // Opening the other drawer switches drawers and keeps only the active panel interactive.
  await page.click('#toggle-left');
  await page.waitForFunction(() => document.body.classList.contains('drawer-left-open'));
  await waitDrawer('left');
  s = await shellState();
  assert.equal(s.expandedLeft, 'true');
  assert.equal(s.expandedRight, 'false');
  assert.equal(s.left.visibility, 'visible');
  assert.equal(s.right.visibility, 'hidden');
  // Clicking the dimmed graph area closes the drawer and refocuses its toggle.
  await page.mouse.click(700, 400);
  await page.waitForFunction(() => !document.body.classList.contains('drawer-left-open'));
  s = await shellState();
  assert.equal(s.backdrop.hidden, true);
  assert.equal(s.mainInert, false);
  assert.equal(s.focusIn, 'toggle-left');
  assert.equal(await ev(() => __explore.S.selected.has('s0')), true);
});

test('R5 toolbar actions dismiss an open drawer before showing their result', { skip }, async () => {
  await resize(1024, 768);
  await page.click('#toggle-left');
  await page.waitForFunction(() => document.body.classList.contains('drawer-left-open'));
  await waitDrawer('left');
  await page.click('#view-matrix');
  await page.waitForFunction(() => document.body.classList.contains('matrix-open') && !document.body.classList.contains('drawer-left-open'));
  const view = await ev(() => { const b = document.getElementById('matrix-view').getBoundingClientRect(); return { x: b.x, w: b.width, hidden: document.getElementById('matrix-view').hidden, backdrop: document.getElementById('drawer-backdrop').hidden, inert: document.querySelector('main').inert }; });
  assert.equal(view.hidden, false);
  assert.equal(view.backdrop, true);
  assert.equal(view.inert, false);
  assert.ok(view.x <= 8 + 1 && view.w >= 1024 - 16 - 1, `matrix view fills the narrow main area (${view.x}, ${view.w})`);
  await page.click('#view-matrix');
  await page.waitForFunction(() => !document.body.classList.contains('matrix-open'));
});

test('R6 resizing back to a wide window restores the grid and closes an open drawer', { skip }, async () => {
  await resize(1024, 768);
  await page.click('#toggle-left');
  await page.waitForFunction(() => document.body.classList.contains('drawer-left-open'));
  await resize(1280, 800);
  await page.waitForFunction(() => !document.body.classList.contains('drawer-left-open') && !document.querySelector('main').inert);
  const s = await shellState();
  assert.equal(s.toggleLeft, 'none');
  assert.notEqual(s.left.visibility, 'hidden');
  assert.ok(s.left.x <= 1, 'Tools panel is back in its grid column');
  assert.equal(s.backdrop.hidden, true);
  assert.equal(s.expandedLeft, 'false');
  assert.equal(s.mainInert, false);
});

test('R7 view-mode buttons mirror their pressed state for assistive technology and keep AA contrast', { skip }, async () => {
  const state = await ev(() => {
    const btns = [...document.querySelectorAll('#view-mode button')];
    btns.forEach(b => b.classList.toggle('on', b.dataset.m === 'map'));
    return true;
  });
  assert.equal(state, true);
  await page.waitForFunction(() => {
    const bs = [...document.querySelectorAll('#view-mode button')];
    return bs.find(b => b.dataset.m === 'map').getAttribute('aria-pressed') === 'true' && bs.find(b => b.dataset.m === 'graph').getAttribute('aria-pressed') === 'false';
  });
  const ratio = await ev(() => {
    const btn = document.querySelector('#view-mode button.on');
    const cs = getComputedStyle(btn);
    const parse = v => v.match(/[\d.]+/g).slice(0, 3).map(Number);
    const lum = rgb => { const c = rgb.map(x => x / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
    const a = lum(parse(cs.color)), b = lum(parse(cs.backgroundColor));
    return { ratio: (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), color: cs.color, bg: cs.backgroundColor };
  });
  assert.ok(ratio.ratio >= 4.5, `active view-mode contrast ${ratio.ratio.toFixed(2)} (${ratio.color} on ${ratio.bg}) should be at least 4.5`);
  // Restore the graph mode class and let the observer mirror it again.
  await ev(() => [...document.querySelectorAll('#view-mode button')].forEach(b => b.classList.toggle('on', b.dataset.m === 'graph')));
  await page.waitForFunction(() => document.querySelector('#view-mode button[data-m="graph"]').getAttribute('aria-pressed') === 'true');
});

test('R8 landmarks, headings and header control names are usable by screen readers', { skip }, async () => {
  const a11y = await ev(() => {
    const text = el => el.textContent.replace(/\s+/g, ' ').trim();
    const norm = s => s.replace(/\s+/g, ' ').trim().toLowerCase();
    const theme = document.getElementById('theme'), alerts = document.getElementById('alerts-badge');
    const style = document.getElementById('style-json');
    return {
      headings: [...document.querySelectorAll('h1')].filter(h => h.getClientRects().length > 0).map(h => text(h)),
      brandHref: document.querySelector('h1.brand a')?.getAttribute('href'),
      asides: [...document.querySelectorAll('body > aside')].map(a => a.getAttribute('aria-label')),
      themeText: text(theme), themeLabel: theme.getAttribute('aria-label'),
      alertsText: text(alerts), alertsLabel: alerts.getAttribute('aria-label'),
      styleLabel: style.getAttribute('aria-label'),
      toggleLabels: [document.getElementById('toggle-left').getAttribute('aria-label'), text(document.getElementById('toggle-left')), document.getElementById('toggle-right').getAttribute('aria-label'), text(document.getElementById('toggle-right'))],
    };
  });
  assert.deepEqual(a11y.headings, ['StreamGraph Explore']);
  assert.equal(a11y.brandHref, '/');
  assert.deepEqual(a11y.asides, ['Tools', 'Inspector']);
  assert.match(a11y.themeText, /(Dark|Light)$/);
  assert.equal(a11y.themeLabel, null, 'theme button name comes from its visible text');
  assert.ok(a11y.alertsLabel.toLowerCase().includes(a11y.alertsText.toLowerCase()), `alerts accessible name "${a11y.alertsLabel}" should include visible "${a11y.alertsText}"`);
  assert.equal(a11y.styleLabel, 'Style configuration (JSON)');
  assert.deepEqual(a11y.toggleLabels, [null, 'Tools', null, 'Inspector']);
  assert.equal(errors.length, 0, errors.join('; '));
});

test('R9 presenter mode still strips the toolbar to the brand and Present button on narrow windows', { skip }, async () => {
  await resize(1024, 768);
  const shown = await ev(() => {
    document.body.classList.add('presenting');
    const disp = sel => getComputedStyle(document.querySelector(sel)).display;
    const r = sel => { const b = document.querySelector(sel).getBoundingClientRect(); return { x: b.x, y: b.y, w: b.width, h: b.height, right: b.right }; };
    const out = {
      brand: disp('.brand'), present: disp('#present'), viewGroup: disp('.hgroup-view'), toggle: disp('#toggle-left'),
      left: disp('#left'), right: disp('#right'), footer: disp('footer'), canvas: r('#canvas'), presentRect: r('#present'), header: r('header'),
    };
    document.body.classList.remove('presenting');
    return out;
  });
  assert.notEqual(shown.brand, 'none');
  assert.notEqual(shown.present, 'none');
  assert.equal(shown.viewGroup, 'none');
  assert.equal(shown.toggle, 'none');
  assert.equal(shown.left, 'none');
  assert.equal(shown.right, 'none');
  assert.equal(shown.footer, 'none');
  assert.ok(shown.presentRect.right <= 1024 + 1 && shown.presentRect.x >= -1, 'Present stays on screen');
  assert.ok(shown.canvas.w >= 1024 - 16 - 1, `graph gets the full window width in presenter mode (${shown.canvas.w}px)`);
  await page.waitForFunction(() => !document.body.classList.contains('presenting'));
});
