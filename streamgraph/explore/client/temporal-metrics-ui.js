// Temporal metrics on the visible Explore graph: time-respecting paths,
// temporal closeness, evolving Leiden communities, and burst highlighting.
import {
  detectBursts, evolvingCommunities, metricTime, temporalCloseness, timeRespectingPath, timeSpread,
} from '../shared/temporal-metrics.js';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmtTime = t => (t == null || !Number.isFinite(t) ? '—' : new Date(t).toLocaleString());

export function collectVisibleMetricGraph(api) {
  const { graph, S } = api;
  const renderer = api.renderer?.();
  const hidden = new Set(S.supernodeHidden || []);
  const nodes = [];
  const consider = id => {
    if (hidden.has(id)) return;
    if (S.manualHidden?.has(id)) return;
    const item = api.store?.items?.get(id) || graph.getNodeAttribute(id, 'item') || { id };
    nodes.push({ ...item, id, kind: 'node' });
  };
  graph.forEachNode(id => {
    if (renderer?.getNodeState(id)?.isHidden) return;
    consider(id);
  });
  // Cluster bubbles can hide every node while the loaded graph is still the analysis subject.
  if (!nodes.length) graph.forEachNode(id => consider(id));
  const visible = new Set(nodes.map(n => n.id));
  const links = [];
  graph.forEachEdge((id, attr, s, t) => {
    if (!visible.has(s) || !visible.has(t)) return;
    if (renderer?.getEdgeState(id)?.isHidden) return;
    const item = api.store?.items?.get(id) || attr.item || graph.getEdgeAttribute(id, 'item') || { id, fromId: s, toId: t };
    links.push({ ...item, id, fromId: item.fromId || s, toId: item.toId || t, kind: 'link' });
  });
  return { nodes, links };
}

function visibleSpread(api) {
  const g = collectVisibleMetricGraph(api);
  const spread = timeSpread([...g.nodes, ...g.links]);
  return { graph: g, spread };
}

function setNote(id, text) {
  const el = $(id);
  if (el) el.textContent = text || '';
}

export function findTemporalPath(api, from, to, opts = {}) {
  const { graph, spread } = visibleSpread(api);
  if (!spread.usable) {
    api.S.core.paths = null;
    api.S.pathIds = null;
    api.applyHighlight?.();
    api.toast?.(spread.message);
    setNote('#paths-temporal-note', spread.message);
    return { found: false, message: spread.message, paths: [], shortest: null, items: [] };
  }
  const result = timeRespectingPath(graph, {
    from, to,
    maxHops: opts.maxHops,
    directed: opts.directed,
    linkTypes: opts.linkTypes,
    blockedLinkTypes: opts.blockedLinkTypes,
    mustPass: opts.mustPass,
    avoid: opts.avoid,
  });
  if (!result.found) {
    api.S.core.paths = null;
    api.S.pathIds = null;
    api.applyHighlight?.();
    api.toast?.(result.message);
    setNote('#paths-temporal-note', result.message);
    return { found: false, message: result.message, paths: [], shortest: null, items: [] };
  }
  const path = {
    nodeIds: result.path.nodeIds,
    linkIds: result.path.linkIds,
    hops: result.path.hops,
    cost: result.path.hops,
    hopTimes: result.path.hopTimes,
    arrival: result.path.arrival,
    departure: result.path.departure,
  };
  const hops = (path.hopTimes || []).map((h, i) => `${i + 1}. ${fmtTime(h.time)}`).join(' · ');
  setNote('#paths-temporal-note', hops ? `Hop times: ${hops}` : 'Time-respecting path');
  return {
    found: true,
    temporal: true,
    shortest: path,
    paths: [path],
    truncated: false,
    items: [],
    message: null,
  };
}

export function runTemporalCloseness(api) {
  const { graph, spread } = visibleSpread(api);
  const scopeKind = 'visible';
  if (!spread.usable) {
    api.toast?.(spread.message);
    const el = $('#algo-result');
    if (el) el.innerHTML = `<p class="small">${esc(spread.message)}</p>`;
    setNote('#temporal-metrics-note', spread.message);
    return null;
  }
  const t0 = performance.now();
  const r = temporalCloseness(graph, { directed: false, maxHops: 8 });
  const values = r.values || {};
  const vals = Object.values(values);
  let min = Infinity, max = -Infinity, sum = 0;
  for (const x of vals) { if (x < min) min = x; if (x > max) max = x; sum += x; }
  const top = Object.entries(values).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 20).map(([id, value]) => ({ id, value }));
  const out = {
    runId: `temporal-closeness-${Date.now()}`,
    algo: 'temporal_closeness',
    level: 'node',
    kind: 'numeric',
    params: { directed: false },
    scope: { kind: 'ids', nodes: graph.nodes.length, links: graph.links.length },
    values,
    stats: { count: vals.length, min: vals.length ? min : null, max: vals.length ? max : null, mean: vals.length ? sum / vals.length : null, ms: performance.now() - t0, nodes: graph.nodes.length, links: graph.links.length },
    top,
    scopeKind,
    request: { algo: 'temporal_closeness', params: {}, scopeKind },
    message: 'Temporal closeness from earliest-arrival time-respecting paths on the visible graph.',
  };
  api.S.core.result = out;
  api.S.core.runs++;
  const el = $('#algo-result');
  if (el) {
    const head = `<p class="small"><b>temporal closeness</b> on ${graph.nodes.length.toLocaleString()} visible nodes / ${graph.links.length.toLocaleString()} links · earliest-arrival time-respecting paths</p>`;
    const rows = top.slice(0, 8).map(t => `<div class="top-item" data-id="${esc(t.id)}"><span>${esc(api.label?.(t.id) || t.id)}</span><span class="muted">${Number(t.value).toExponential(2)}</span></div>`).join('');
    el.innerHTML = head + rows;
  }
  setNote('#temporal-metrics-note', out.message);
  return out;
}

function renderCommunities(api, result) {
  const host = $('#evolving-communities');
  if (!host) return;
  if (!result) { host.innerHTML = ''; return; }
  if (!result.found) {
    host.innerHTML = `<p class="muted small">${esc(result.message)}</p>`;
    return;
  }
  const rows = result.windows.map(w => `<tr><td>${w.index}</td><td>${esc(fmtTime(w.cut))}</td><td>${w.nodes}</td><td>${w.count}</td></tr>`).join('');
  const changeRows = result.events.flatMap(step => step.changes.map(ch => ({ step, ch })));
  const changes = changeRows.slice(0, 40).map(({ step, ch }) => `<tr><td>${step.from}→${step.to}</td><td>${esc(ch.kind)}</td><td>${esc((ch.from || []).join(','))} → ${esc((ch.to || []).join(','))}</td><td>${ch.members?.length ?? 0}</td></tr>`).join('');
  const more = changeRows.length > 40 ? `<p class="muted small">${changeRows.length - 40} more community changes not shown.</p>` : '';
  host.innerHTML = `<p class="muted small">Leiden seed ${result.seed} on ${result.windows.length} cumulative cuts of the visible graph.</p>
    <table class="small temporal-table"><thead><tr><th>Cut</th><th>Time</th><th>Nodes</th><th>Communities</th></tr></thead><tbody>${rows}</tbody></table>
    <table class="small temporal-table"><thead><tr><th>Step</th><th>Change</th><th>Ids</th><th>Size</th></tr></thead><tbody>${changes || '<tr><td colspan="4">No community changes.</td></tr>'}</tbody></table>${more}`;
}

export function runEvolvingCommunities(api) {
  const { graph, spread } = visibleSpread(api);
  if (!spread.usable) {
    api.S.evolving = { found: false, message: spread.message };
    renderCommunities(api, api.S.evolving);
    api.toast?.(spread.message);
    return api.S.evolving;
  }
  const result = evolvingCommunities(graph, { seed: 1, windows: 6 });
  api.S.evolving = result;
  renderCommunities(api, result);
  const kinds = {};
  for (const step of result.events) for (const ch of step.changes) kinds[ch.kind] = (kinds[ch.kind] || 0) + 1;
  api.toast?.(`Communities across ${result.windows.length} cuts: ${kinds.persist || 0} persist, ${kinds.split || 0} split, ${kinds.merge || 0} merge, ${kinds.appear || 0} appear, ${kinds.disappear || 0} disappear`);
  return result;
}

export function runBursts(api) {
  const { graph, spread } = visibleSpread(api);
  if (!spread.usable) {
    api.S.bursts = { found: false, message: spread.message, bursts: [], items: [] };
    api.S.insightIds = null;
    api.S.motifIds = null;
    api.applyHighlight?.();
    setNote('#events-burst-note', spread.message);
    api.toast?.(spread.message);
    api.renderEventPlot?.();
    return api.S.bursts;
  }
  const result = detectBursts(graph);
  api.S.bursts = result;
  const nodeIds = result.items.filter(id => api.graph.hasNode(id));
  const linkIds = result.items.filter(id => api.graph.hasEdge(id));
  api.S.insightIds = result.bursts.length ? { nodeIds, linkIds } : null;
  api.S.motifIds = null;
  api.S.pathIds = null;
  api.applyHighlight?.();
  const note = result.bursts.length
    ? `${result.bursts.length} burst window${result.bursts.length > 1 ? 's' : ''} · ${result.rule.text}`
    : (result.message || result.rule.text);
  setNote('#events-burst-note', note);
  api.toast?.(result.bursts.length ? `${result.bursts.length} burst window${result.bursts.length > 1 ? 's' : ''} highlighted` : note);
  api.renderEventPlot?.();
  return result;
}

export function burstBands(plot, bursts) {
  if (!plot || !bursts?.bursts?.length) return [];
  const { tMin, tMax, pad, width } = plot;
  if (tMin == null || tMax == null || tMax <= tMin) return [];
  const innerW = Math.max(1, width - pad * 2);
  return bursts.bursts.map(w => ({
    x: pad + ((w.start - tMin) / (tMax - tMin)) * innerW,
    w: Math.max(2, ((w.end - w.start) / (tMax - tMin)) * innerW),
    start: w.start,
    end: w.end,
    count: w.count,
  }));
}

function ensureAlgoOption() {
  const sel = $('#algo');
  if (!sel) return;
  if (![...sel.options].some(o => o.value === 'temporal_closeness')) {
    const opt = document.createElement('option');
    opt.value = 'temporal_closeness';
    opt.dataset.kind = 'numeric';
    opt.dataset.level = 'node';
    opt.textContent = 'Temporal closeness';
    sel.appendChild(opt);
  }
}

export function bindTemporalMetrics(api) {
  api.S.evolving = null;
  api.S.bursts = null;
  ensureAlgoOption();
  const mode = $('#paths-mode');
  if (mode && ![...mode.options].some(o => o.value === 'temporal')) {
    const opt = document.createElement('option');
    opt.value = 'temporal';
    opt.textContent = 'time-respecting';
    mode.appendChild(opt);
  }
  const comm = $('#evolving-run');
  if (comm) comm.onclick = () => runEvolvingCommunities(api);
  const burst = $('#events-bursts');
  if (burst) burst.onclick = () => runBursts(api);
  const clear = $('#temporal-clear');
  if (clear) clear.onclick = () => {
    api.S.evolving = null;
    api.S.bursts = null;
    api.S.insightIds = null;
    renderCommunities(api, null);
    setNote('#temporal-metrics-note', '');
    setNote('#events-burst-note', '');
    setNote('#paths-temporal-note', '');
    api.applyHighlight?.();
    api.renderEventPlot?.();
  };
}

export function metricsApi(base) {
  return base;
}

export { metricTime };
