// Suggested layout on /explore. The server measures the visible graph and
// returns a layout and grouping with a reason. Nothing is applied until the
// user clicks Apply. Ignore hides the suggestion until the visible set changes.

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

let ignoredKey = null;
let lastKey = null;
let pending = null;
let current = null;

function collectVisibleIds(api) {
  const { graph, S } = api;
  const renderer = api.renderer?.();
  const hidden = new Set(S.supernodeHidden || []);
  const ids = [];
  graph.forEachNode(id => {
    if (hidden.has(id)) return;
    // Cluster bubbles hide member nodes on the canvas; they are still part of the shown graph.
    if (S.scale?.hidden?.has(id)) { ids.push(id); return; }
    if (renderer?.getNodeState(id)?.isHidden) return;
    ids.push(id);
  });
  ids.sort();
  return ids;
}

function fingerprint(ids) {
  return ids.join('\0');
}

function render(api, rec, { hidden = false } = {}) {
  const host = $('#layout-reco');
  if (!host) return;
  if (hidden || !rec) {
    host.hidden = true;
    host.innerHTML = '';
    return;
  }
  host.hidden = false;
  host.innerHTML = `<p class="small"><b>Suggested layout: ${esc(rec.layout)}</b></p>
    <p class="small" id="layout-reco-reason">${esc(rec.reason)}</p>
    <div class="row"><button type="button" id="layout-reco-apply">Apply</button><button type="button" id="layout-reco-ignore">Ignore</button></div>`;
  $('#layout-reco-apply').onclick = () => applyRecommendation(api, rec).catch(err => api.toast?.(err.message));
  $('#layout-reco-ignore').onclick = () => ignoreRecommendation();
}

export function ignoreRecommendation() {
  ignoredKey = lastKey;
  const host = $('#layout-reco');
  if (host) {
    host.hidden = true;
    host.innerHTML = '';
  }
}

export async function applyRecommendation(api, rec = current) {
  if (!rec?.layout) return null;
  await api.applyRecommendation(rec);
  const host = $('#layout-reco');
  if (host && !host.hidden) {
    const note = host.querySelector('.layout-reco-applied');
    if (!note) host.insertAdjacentHTML('beforeend', '<p class="muted small layout-reco-applied">Applied. Layout controls stay available.</p>');
  }
  return rec;
}

export async function refreshLayoutRecommend(api) {
  const ids = collectVisibleIds(api);
  const key = fingerprint(ids);
  lastKey = key;
  if (ignoredKey && ignoredKey === key) {
    render(api, null, { hidden: true });
    return null;
  }
  if (pending === key) return current;
  pending = key;
  try {
    const rec = await api.send('/api/explore/layout-recommend', { ids });
    if (fingerprint(collectVisibleIds(api)) !== key) return rec;
    current = rec;
    render(api, rec);
    return rec;
  } catch (err) {
    const host = $('#layout-reco');
    if (host) {
      host.hidden = false;
      host.innerHTML = `<p class="small bad">${esc(err.message || 'Could not suggest a layout.')}</p>`;
    }
    return null;
  } finally {
    if (pending === key) pending = null;
  }
}

let timer = null;
export function scheduleLayoutRecommend(api) {
  if (timer) return;
  timer = setTimeout(() => {
    timer = null;
    refreshLayoutRecommend(api).catch(() => {});
  }, 350);
}

export function bindLayoutRecommend(api) {
  const host = $('#layout-reco');
  if (!host) return;
  refreshLayoutRecommend(api).catch(() => {});
}

export { collectVisibleIds };
