// Motifs panel: triangles and other small patterns on the visible drawing.
import { findMotifs, motifHighlight, participationValues } from '../shared/motifs.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const LIST_PREVIEW = 60;

function collectVisible(api) {
  const { graph, S } = api;
  const renderer = api.renderer?.();
  const hidden = new Set(S.supernodeHidden || []);
  const nodes = [];
  graph.forEachNode(id => {
    if (hidden.has(id)) return;
    if (renderer?.getNodeState(id)?.isHidden) return;
    nodes.push(id);
  });
  const visible = new Set(nodes);
  const links = [];
  graph.forEachEdge((id, attr, s, t) => {
    if (!visible.has(s) || !visible.has(t)) return;
    if (renderer?.getEdgeState(id)?.isHidden) return;
    const item = attr.item || {};
    links.push({ id, s, t, directed: item.directed !== false });
  });
  return { nodes, links };
}

function typeById(result, typeId) {
  return result?.types.find(type => type.id === typeId) || null;
}

function instanceById(result, instanceId) {
  if (!result) return null;
  for (const type of result.types) {
    const hit = type.instances.find(item => item.id === instanceId);
    if (hit) return hit;
  }
  return null;
}

function currentList(api) {
  const result = api.S.motifs;
  if (!result) return [];
  const typeId = api.S.motifType;
  if (typeId && result.byType[typeId]) return result.byType[typeId];
  return result.types.flatMap(type => type.instances);
}

function applyMotifHighlight(api, ids, { key = null, typeId = null, all = false } = {}) {
  api.S.motifKey = key;
  api.S.motifType = typeId;
  api.S.motifAll = all;
  api.S.motifIds = {
    nodeIds: ids.nodeIds.filter(id => api.graph.hasNode(id)),
    linkIds: ids.linkIds.filter(id => api.graph.hasEdge(id)),
  };
  api.S.pathIds = null;
  api.S.insightIds = null;
  api.S.insightKey = null;
  api.S.selected = new Set(api.S.motifIds.nodeIds);
  api.S.selectedLinks = new Set(api.S.motifIds.linkIds);
  api.applyHighlight();
  const focus = api.S.motifIds.nodeIds;
  if (focus.length === 1 && api.graph.hasNode(focus[0])) {
    api.fitCamera?.([focus[0], ...api.graph.neighbors(focus[0])]);
  } else if (focus.length > 1) {
    api.fitCamera?.(focus);
  }
}

export function renderMotifs(api) {
  const host = $('#motifs-list');
  if (!host) return;
  const result = api.S.motifs;
  if (!result) {
    host.innerHTML = '<p class="muted small">Find triangles and other small repeated patterns on the visible graph.</p>';
    const selected = $('#motifs-selected');
    if (selected) selected.textContent = '';
    return;
  }
  const lab = id => api.label?.(id) || id;
  const capNote = result.truncated
    ? ` · capped at ${result.caps.perType} per type or ${result.caps.timeBudgetMs} ms`
    : '';
  let html = `<p class="muted small">${result.graph.nodes.length} visible nodes · self-links ignored · parallel links collapsed${capNote}</p>`;
  for (const type of result.types) {
    const trunc = type.truncated ? '+' : '';
    html += `<div class="motif-h"><span>${esc(type.name)} · ${type.count}${trunc}</span>` +
      `<button type="button" class="motif-all" data-motif-all="${esc(type.id)}" title="Highlight every ${esc(type.name)} instance">All</button></div>`;
    html += `<p class="muted small">${esc(type.explanation)}</p>`;
    if (!type.instances.length) {
      html += `<p class="muted small">None on the visible graph.</p>`;
      continue;
    }
    const shown = type.instances.slice(0, LIST_PREVIEW);
    html += shown.map(item => {
      const label = item.nodeIds.map(id => lab(id)).join(' · ');
      return `<div class="motif-item" data-motif="${esc(item.id)}"><b>${esc(label)}</b></div>`;
    }).join('');
    if (type.instances.length > LIST_PREVIEW) {
      html += `<p class="muted small">Showing ${LIST_PREVIEW} of ${type.instances.length}. Prev/Next steps through every stored instance.</p>`;
    }
  }
  host.innerHTML = html;
  const active = api.S.motifKey;
  if (active) host.querySelector(`[data-motif="${CSS.escape(active)}"]`)?.classList.add('on');
  renderSelectedMotifs(api);
}

export function renderSelectedMotifs(api) {
  const el = $('#motifs-selected');
  if (!el) return;
  const result = api.S.motifs;
  const ids = [...(api.S.selected || [])];
  if (!result || ids.length !== 1) {
    el.textContent = '';
    return;
  }
  const hits = result.membershipOf(ids[0]);
  const lab = api.label?.(ids[0]) || ids[0];
  if (!hits.length) {
    el.textContent = `${lab} is in none of the stored motifs.`;
    return;
  }
  el.textContent = `${lab}: ` + hits.map(hit => `${hit.count} ${hit.name}`).join(', ');
}

export function findVisibleMotifs(api) {
  const input = collectVisible(api);
  const result = findMotifs(input, { labels: id => api.label?.(id) || id });
  api.S.motifs = result;
  api.S.motifKey = null;
  api.S.motifType = null;
  api.S.motifAll = false;
  api.S.motifIds = null;
  renderMotifs(api);
  const summary = result.types.filter(type => type.count).map(type => `${type.count} ${type.name.toLowerCase()}`).join(', ');
  api.toast?.(summary || 'No motifs on the visible graph');
  return result;
}

export function selectMotif(api, instanceId) {
  const item = instanceById(api.S.motifs, instanceId);
  if (!item) return null;
  applyMotifHighlight(api, { nodeIds: item.nodeIds, linkIds: item.linkIds }, { key: item.id, typeId: item.kind, all: false });
  renderMotifs(api);
  const detail = $('#motifs-detail');
  if (detail) detail.textContent = item.explanation;
  return item;
}

export function highlightMotifType(api, typeId) {
  const type = typeById(api.S.motifs, typeId);
  if (!type) return null;
  const ids = motifHighlight(api.S.motifs, { typeId, allOfType: true });
  applyMotifHighlight(api, ids, { key: null, typeId, all: true });
  renderMotifs(api);
  const detail = $('#motifs-detail');
  if (detail) {
    detail.textContent = type.count
      ? `Highlighting all ${type.count} ${type.name.toLowerCase()} instance${type.count === 1 ? '' : 's'}.`
      : `No ${type.name.toLowerCase()} instances on the visible graph.`;
  }
  return type;
}

export function stepMotif(api, delta) {
  const list = currentList(api);
  if (!list.length) return null;
  const current = list.findIndex(item => item.id === api.S.motifKey);
  const next = current < 0 ? (delta > 0 ? 0 : list.length - 1) : (current + delta + list.length) % list.length;
  return selectMotif(api, list[next].id);
}

export function clearMotifs(api) {
  api.S.motifs = null;
  api.S.motifKey = null;
  api.S.motifType = null;
  api.S.motifAll = false;
  api.S.motifIds = null;
  const detail = $('#motifs-detail');
  if (detail) detail.textContent = '';
  const selected = $('#motifs-selected');
  if (selected) selected.textContent = '';
  renderMotifs(api);
  api.applyHighlight();
}

export function mapMotifParticipation(api, channel, typeId = 'triangle') {
  const result = api.S.motifs;
  if (!result) {
    api.toast?.('Find motifs first');
    return null;
  }
  const values = participationValues(result, typeId);
  const type = typeById(result, typeId);
  api.mapTo?.(channel, {
    algo: `${type?.name || typeId} count`,
    runId: `motifs:${typeId}`,
    kind: 'numeric',
    level: 'node',
    values,
    request: { algo: `motifs:${typeId}`, scopeKind: 'visible' },
  });
  return values;
}

export function bindMotifs(api) {
  const run = $('#motifs-run');
  if (run) run.onclick = () => findVisibleMotifs(api);
  const clear = $('#motifs-clear');
  if (clear) clear.onclick = () => clearMotifs(api);
  const prev = $('#motifs-prev');
  if (prev) prev.onclick = () => stepMotif(api, -1);
  const next = $('#motifs-next');
  if (next) next.onclick = () => stepMotif(api, 1);
  const mapSize = $('#motifs-map-size');
  if (mapSize) mapSize.onclick = () => mapMotifParticipation(api, 'size', $('#motifs-map-type')?.value || 'triangle');
  const mapColor = $('#motifs-map-color');
  if (mapColor) mapColor.onclick = () => mapMotifParticipation(api, 'color', $('#motifs-map-type')?.value || 'triangle');
  const list = $('#motifs-list');
  if (list) list.onclick = e => {
    const all = e.target.closest('[data-motif-all]');
    if (all) { highlightMotifType(api, all.dataset.motifAll); return; }
    const row = e.target.closest('[data-motif]');
    if (row) selectMotif(api, row.dataset.motif);
  };
  renderMotifs(api);
}
