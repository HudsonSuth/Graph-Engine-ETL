// Explore shell behaviour for narrow windows. Loaded as a plain deferred script so the page becomes
// usable before the graph runtime arrives, and without touching the graph bundle.
// - keeps --header-h equal to the (possibly wrapped) toolbar height, so drawers start below it
// - turns the Tools and Inspector side panels into off-canvas drawers below 1100px
// - mirrors the active view-mode button into aria-pressed for assistive technology
(function () {
  'use strict';
  const doc = document, root = doc.documentElement, body = doc.body;
  const header = doc.querySelector('header');
  if (!header) return;
  const narrow = window.matchMedia('(max-width: 1100px)');

  // Toolbar height changes when its groups wrap; drawers are positioned right below it.
  const syncHeader = () => root.style.setProperty('--header-h', Math.round(header.getBoundingClientRect().height) + 'px');
  if (typeof ResizeObserver === 'function') new ResizeObserver(syncHeader).observe(header);
  window.addEventListener('resize', syncHeader, { passive: true });
  syncHeader();

  const backdrop = doc.createElement('div');
  backdrop.id = 'drawer-backdrop';
  backdrop.hidden = true;
  body.appendChild(backdrop);

  const main = doc.querySelector('main'), footer = doc.querySelector('footer');
  const panels = {
    left: { panel: doc.getElementById('left'), toggle: doc.getElementById('toggle-left'), cls: 'drawer-left-open' },
    right: { panel: doc.getElementById('right'), toggle: doc.getElementById('toggle-right'), cls: 'drawer-right-open' },
  };
  const usable = {};
  for (const name of Object.keys(panels)) {
    const p = panels[name], other = panels[name === 'left' ? 'right' : 'left'];
    if (p.panel && p.toggle) usable[name] = { ...p, inert: [main, footer, other.panel].filter(Boolean) };
  }
  let open = null;

  const focusables = panel => [...panel.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])')]
    .filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');

  function setInert(name, on) {
    for (const el of usable[name].inert) el.inert = on;
  }

  function closeDrawer(refocus) {
    if (!open) return;
    const p = usable[open];
    body.classList.remove(p.cls);
    p.toggle.setAttribute('aria-expanded', 'false');
    setInert(open, false);
    open = null;
    backdrop.hidden = true;
    if (refocus) p.toggle.focus();
  }

  function openDrawer(name, moveFocus = true) {
    const p = usable[name];
    if (!narrow.matches || !p || open === name) return;
    if (open) closeDrawer(false);
    open = name;
    syncHeader();
    body.classList.add(p.cls);
    p.toggle.setAttribute('aria-expanded', 'true');
    setInert(name, true);
    backdrop.hidden = false;
    if (moveFocus) {
      // The panel is visible as soon as the class is applied; wait a frame so the focus ring lands cleanly.
      requestAnimationFrame(() => {
        if (open !== name) return;
        const first = focusables(p.panel)[0];
        (first || p.panel).focus({ preventScroll: false });
      });
    }
  }

  for (const name of Object.keys(usable)) {
    usable[name].toggle.addEventListener('click', () => {
      if (open === name) closeDrawer(false);
      else openDrawer(name);
    });
  }
  backdrop.addEventListener('click', () => closeDrawer(true));

  // Any other toolbar control dismisses an open drawer so its result is visible, not hidden behind the backdrop.
  header.addEventListener('click', e => {
    if (!open) return;
    const target = e.target.closest('button, a, select, input');
    if (!target || target === usable[open].toggle) return;
    closeDrawer(false);
  });

  // Escape closes the drawer first and does not also clear the graph selection. Leave open dialogs to the browser.
  doc.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !open) return;
    if (doc.querySelector('dialog[open]')) return;
    e.preventDefault();
    e.stopPropagation();
    closeDrawer(true);
  }, true);

  const onBreakpoint = () => { if (!narrow.matches) closeDrawer(false); syncHeader(); };
  if (narrow.addEventListener) narrow.addEventListener('change', onBreakpoint);
  else narrow.addListener(onBreakpoint);

  // The active view-mode button already carries class "on"; mirror it to aria-pressed whenever it changes.
  const viewMode = doc.getElementById('view-mode');
  if (viewMode) {
    const syncPressed = () => { for (const b of viewMode.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.classList.contains('on'))); };
    new MutationObserver(syncPressed).observe(viewMode, { subtree: true, attributes: true, attributeFilter: ['class'] });
    syncPressed();
  }

  body.dataset.shell = '1';
})();
