// Insights panel: bridges, outliers, and dense clusters on the visible drawing.
import { surfaceInsights } from '../shared/insights.js';

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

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
  graph.forEachEdge((id, _attr, s, t) => {
    if (!visible.has(s) || !visible.has(t)) return;
    if (renderer?.getEdgeState(id)?.isHidden) return;
    links.push({ id, s, t });
  });
  return { nodes, links };
}

function findingByKey(result, key) {
  if (!result) return null;
  const [kind, id] = key.split('|');
  if (kind === 'bridge-node') return result.bridges.nodes.find(item => item.id === id) || null;
  if (kind === 'bridge-link') return result.bridges.links.find(item => item.id === id) || null;
  if (kind === 'outlier') return result.outliers.find(item => item.id === id) || null;
  if (kind === 'cluster') return result.clusters.find(item => item.id === id) || null;
  return null;
}

function renderList(title, items, keyOf, labelOf) {
  if (!items.length) return `<p class="muted small">${esc(title)}: none on the visible graph.</p>`;
  return `<div class="insight-h">${esc(title)}</div>` + items.map(item => {
    const key = keyOf(item);
    return `<div class="insight-item" data-insight="${esc(key)}"><b>${esc(labelOf(item))}</b><div class="muted">${esc(item.explanation)}</div></div>`;
  }).join('');
}

export function renderInsights(api) {
  const host = $('#insights-list');
  if (!host) return;
  const result = api.S.insights;
  if (!result) {
    host.innerHTML = '<p class="muted small">Find bridges, outliers, and dense clusters on the visible graph.</p>';
    return;
  }
  const lab = id => api.label?.(id) || id;
  host.innerHTML =
    `<p class="muted small">${result.graph.nodes.length} visible nodes · undirected connectivity · supernodes count as one node</p>` +
    renderList('Bridge nodes', result.bridges.nodes, item => `bridge-node|${item.id}`, item => lab(item.id)) +
    renderList('Bridge links', result.bridges.links, item => `bridge-link|${item.id}`, item => `${lab(item.nodeIds[0])} — ${lab(item.nodeIds[1])}`) +
    renderList('Outliers', result.outliers, item => `outlier|${item.id}`, item => lab(item.id)) +
    renderList('Dense clusters', result.clusters, item => `cluster|${item.id}`, item => `${item.size} nodes`);
  const active = api.S.insightKey;
  if (active) host.querySelector(`[data-insight="${CSS.escape(active)}"]`)?.classList.add('on');
}

export function findInsights(api) {
  const input = collectVisible(api);
  const result = surfaceInsights(input, { labels: id => api.label?.(id) || id });
  api.S.insights = result;
  api.S.insightKey = null;
  api.S.insightIds = null;
  renderInsights(api);
  api.toast?.(`${result.bridges.nodes.length + result.bridges.links.length} bridges, ${result.outliers.length} outliers, ${result.clusters.length} dense clusters`);
  return result;
}

export function selectInsight(api, key) {
  const finding = findingByKey(api.S.insights, key);
  if (!finding) return null;
  api.S.insightKey = key;
  api.S.insightIds = { nodeIds: finding.nodeIds.filter(id => api.graph.hasNode(id)), linkIds: finding.linkIds.filter(id => api.graph.hasEdge(id)) };
  api.S.pathIds = null;
  api.S.motifIds = null;
  api.S.motifKey = null;
  api.S.selected = new Set(api.S.insightIds.nodeIds);
  api.S.selectedLinks = new Set(api.S.insightIds.linkIds);
  api.applyHighlight();
  const focus = api.S.insightIds.nodeIds;
  if (focus.length === 1 && api.graph.hasNode(focus[0])) {
    api.fitCamera?.([focus[0], ...api.graph.neighbors(focus[0])]);
  } else if (focus.length > 1) {
    api.fitCamera?.(focus);
  }
  renderInsights(api);
  const detail = $('#insights-detail');
  if (detail) detail.textContent = finding.explanation;
  return finding;
}

export function clearInsights(api) {
  api.S.insights = null;
  api.S.insightKey = null;
  api.S.insightIds = null;
  const detail = $('#insights-detail');
  if (detail) detail.textContent = '';
  renderInsights(api);
  api.applyHighlight();
}

export function bindInsights(api) {
  const run = $('#insights-run');
  if (run) run.onclick = () => findInsights(api);
  const clear = $('#insights-clear');
  if (clear) clear.onclick = () => clearInsights(api);
  const list = $('#insights-list');
  if (list) list.onclick = e => {
    const row = e.target.closest('[data-insight]');
    if (row) selectInsight(api, row.dataset.insight);
  };
  renderInsights(api);
}
