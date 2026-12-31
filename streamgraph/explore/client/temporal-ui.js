// Play controls, time-aligned event plot, history compare, and window before/after on the Explore page.
import {
  DEFAULT_WINDOW_FRAC, PLAYBACK_SPEEDS, SLIDER_MAX, buildEventPlot, clampSpeed, clampTimeMode,
  clampWindowFrac, compareWindow, diffRoles, diffUnionIds, formatHistorySummary, formatWindowDiff,
  historyBars, nextPlaybackValue, playbackFinished, playbackIntervalMs, plotHit, prevPlaybackValue,
  restoreHeldPositions, snapshotPositions, toLocalInput, windowStartCut,
} from '../shared/playback.js';

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmtTime = t => new Date(t).toLocaleString();

async function getJson(path) {
  const r = await fetch(path);
  const ct = r.headers.get('content-type') || '';
  const out = ct.includes('json') ? await r.json() : await r.text();
  if (!r.ok) throw new Error(out?.error || out || r.statusText);
  return out;
}

function graphItems(api) {
  const items = [];
  for (const it of api.store.items.values()) items.push(it);
  return items;
}

function graphNodes(api) {
  const nodes = [];
  api.graph.forEachNode((id, a) => nodes.push({ id, x: a.x, y: a.y }));
  return nodes;
}

function playbackFilters(api) {
  const allowedIds = new Set(api.store.items.keys());
  return {
    hiddenTypes: api.S.hiddenTypes || null,
    hiddenEdgeTypes: api.S.hiddenEdgeTypes || null,
    hiddenIds: api.S.manualHidden || null,
    allowedIds,
  };
}

export function holdGraphPositions(api) {
  const held = snapshotPositions(graphNodes(api));
  api.S.heldPositions = held;
  return held;
}

export function restoreGraphPositions(api) {
  const held = api.S.heldPositions || {};
  const restored = restoreHeldPositions(held, graphNodes(api));
  for (const node of restored) {
    if (!api.graph.hasNode(node.id)) continue;
    if (!Number.isFinite(node.x) || !Number.isFinite(node.y)) continue;
    api.graph.mergeNodeAttributes(node.id, { x: node.x, y: node.y, placed: true });
  }
}

export function applyTimeStep(api) {
  holdGraphPositions(api);
  api.applyVisibility();
  restoreGraphPositions(api);
  if (api.S.timeDiff) api.restyleAll?.();
  api.renderer?.()?.refresh?.();
  if (api.S.eventsOpen) renderEventPlot(api);
}

function setPlayLabel(playing) {
  const btn = $('#time-play');
  if (!btn) return;
  btn.textContent = playing ? 'Pause' : 'Play';
  btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
}

export function stopPlayback(api) {
  if (api.S.playbackTimer) {
    clearTimeout(api.S.playbackTimer);
    api.S.playbackTimer = null;
  }
  api.S.playbackPlaying = false;
  setPlayLabel(false);
}

function currentSpeed(api) {
  return clampSpeed($('#time-speed')?.value || api.S.playbackSpeed || 1);
}

export function stepPlayback(api) {
  const slider = $('#time');
  if (!slider) return Number(SLIDER_MAX);
  const next = nextPlaybackValue(slider.value, { speed: currentSpeed(api) });
  slider.value = String(Math.round(next));
  api.onTime();
  if (playbackFinished(slider.value)) stopPlayback(api);
  return Number(slider.value);
}

export function stepPlaybackBack(api) {
  stopPlayback(api);
  const slider = $('#time');
  if (!slider) return 0;
  const next = prevPlaybackValue(slider.value, { speed: currentSpeed(api) });
  slider.value = String(Math.round(next));
  api.onTime();
  return Number(slider.value);
}

export function stepPlaybackForward(api) {
  stopPlayback(api);
  return stepPlayback(api);
}

function scheduleTick(api) {
  if (!api.S.playbackPlaying) return;
  api.S.playbackTimer = setTimeout(() => {
    api.S.playbackTimer = null;
    if (!api.S.playbackPlaying) return;
    stepPlayback(api);
    if (api.S.playbackPlaying) scheduleTick(api);
  }, playbackIntervalMs(currentSpeed(api)));
}

export function startPlayback(api) {
  const slider = $('#time');
  if (!slider) return;
  if (playbackFinished(slider.value) || api.S.live) {
    slider.value = '0';
    api.onTime();
  }
  api.S.playbackPlaying = true;
  api.S.playbackSpeed = currentSpeed(api);
  setPlayLabel(true);
  scheduleTick(api);
}

export function togglePlayback(api) {
  if (api.S.playbackPlaying) stopPlayback(api);
  else startPlayback(api);
}

function closeOtherViews(api, keep) {
  if (keep !== 'events' && api.S.eventsOpen) setEventsOpen(api, false);
  if (keep !== 'history' && api.S.historyOpen) setHistoryOpen(api, false);
  if (keep !== 'windowCompare' && api.S.windowCompareOpen) setWindowCompareOpen(api, false);
  if (keep !== 'matrix' && api.S.matrixOpen) api.setMatrixOpen?.(false);
  if (keep !== 'projection' && api.S.projectionOpen) api.setProjectionOpen?.(false);
  if (keep !== 'flow' && api.S.flowOpen) api.setFlowOpen?.(false);
}

export function setEventsOpen(api, open) {
  api.S.eventsOpen = !!open;
  const panel = $('#events-view');
  if (panel) panel.hidden = !api.S.eventsOpen;
  document.body.classList.toggle('events-open', api.S.eventsOpen);
  if (api.S.eventsOpen) {
    closeOtherViews(api, 'events');
    renderEventPlot(api);
  }
  api.renderer?.()?.resize?.();
  api.renderer?.()?.refresh?.();
}

export function renderEventPlot(api) {
  const canvas = $('#events-canvas');
  const note = $('#events-note');
  if (!canvas) return null;
  const host = $('#events-plot');
  const width = Math.max(280, host?.clientWidth || 520);
  const height = Math.max(180, host?.clientHeight || 280);
  canvas.width = width;
  canvas.height = height;
  const plot = buildEventPlot(graphItems(api), {
    width, height, tMin: api.timeMin?.() ?? null, tMax: api.timeMax?.() ?? null, timeCut: api.S.timeCut,
  });
  api.S.eventPlot = plot;
  const ctx = canvas.getContext('2d');
  const dark = document.documentElement.dataset.theme === 'dark';
  ctx.fillStyle = dark ? '#111827' : '#F7F8FB';
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = dark ? '#374151' : '#E3E7EE';
  ctx.fillStyle = dark ? '#D1D5DB' : '#5B6475';
  ctx.font = '11px system-ui, sans-serif';
  const laneH = plot.lanes.length ? (height - plot.pad * 2) / plot.lanes.length : height;
  for (let i = 0; i < plot.lanes.length; i++) {
    const y = plot.pad + (i + 0.5) * laneH;
    ctx.beginPath(); ctx.moveTo(plot.pad, y); ctx.lineTo(width - plot.pad, y); ctx.stroke();
    if (laneH >= 14) ctx.fillText(`${plot.lanes[i].kind} ${plot.lanes[i].type}`, 4, y - 4);
  }
  ctx.fillStyle = dark ? '#9CA3AF' : '#5B6475';
  if (plot.tMin != null) {
    ctx.fillText(new Date(plot.tMin).toLocaleString(), plot.pad, height - 8);
    const end = new Date(plot.tMax).toLocaleString();
    ctx.fillText(end, Math.max(plot.pad, width - plot.pad - ctx.measureText(end).width), height - 8);
  }
  const bands = api.S.bursts?.found ? (api.burstBands?.(plot, api.S.bursts) || []) : [];
  for (const band of bands) {
    ctx.fillStyle = dark ? 'rgba(217, 119, 6, 0.28)' : 'rgba(217, 119, 6, 0.22)';
    ctx.fillRect(band.x, plot.pad - 4, band.w, height - plot.pad * 2 + 8);
  }
  for (const mark of plot.marks) {
    ctx.globalAlpha = mark.afterCut ? 0.28 : 1;
    ctx.fillStyle = mark.kind === 'link' ? '#C2410C' : '#1F5FD1';
    if (mark.kind === 'link') ctx.fillRect(mark.x - 1.5, mark.y - 7, 3, 14);
    else { ctx.beginPath(); ctx.arc(mark.x, mark.y, 4, 0, Math.PI * 2); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
  if (plot.playheadX != null) {
    ctx.strokeStyle = '#D97706';
    ctx.beginPath(); ctx.moveTo(plot.playheadX, plot.pad - 6); ctx.lineTo(plot.playheadX, height - plot.pad + 6); ctx.stroke();
  }
  if (note) {
    note.textContent = plot.marks.length
      ? `${plot.marks.length} timed items · lanes by kind and type · time from eventTime, else updatedAt, else date/time/ts`
      : 'No items have eventTime, updatedAt, or a date/time/ts property.';
  }
  return plot;
}

export function setHistoryOpen(api, open) {
  api.S.historyOpen = !!open;
  const panel = $('#history-view');
  if (panel) panel.hidden = !api.S.historyOpen;
  document.body.classList.toggle('history-open', api.S.historyOpen);
  if (api.S.historyOpen) {
    closeOtherViews(api, 'history');
    renderHistory(api);
  }
  api.renderer?.()?.resize?.();
  api.renderer?.()?.refresh?.();
}

async function renderHistory(api) {
  const body = $('#history-body');
  if (!body) return;
  body.innerHTML = '<p class="muted">Loading history…</p>';
  let tl;
  try { tl = await getJson('/api/explore/x/history/timeline'); }
  catch (e) { body.innerHTML = `<p class="muted">${esc(e.message)}</p>`; return; }
  if (!tl.events) { body.innerHTML = '<p class="muted">No history yet. Changes are recorded from now on.</p>'; return; }
  const W = 600;
  const bars = historyBars(tl, W, 36);
  body.innerHTML = `<div class="drow"><svg width="${W}" height="36" aria-label="Changes over time">${bars.map(b => `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="#93b4f5"><title>${esc(fmtTime(b.at))}: ${b.count} changes</title></rect>`).join('')}</svg><span class="muted small">${tl.events} changes recorded, ${esc(fmtTime(tl.from))} – ${esc(fmtTime(tl.to))}</span></div>
   <div class="drow"><label class="small">From <input type="datetime-local" step="1" id="h-from" value="${toLocalInput(Math.round((tl.from + tl.to) / 2))}"></label><label class="small">To <input type="datetime-local" step="1" id="h-to" value="${toLocalInput(Date.now())}"></label>
   <button class="primary" id="h-go">Compare</button><button id="h-show" disabled title="Select the added and changed things that are on the graph">Select on graph</button><span id="h-sum" class="muted small" role="status"></span></div><div id="h-out"></div>`;
  let last = null;
  $('#h-go').onclick = async () => {
    const a = new Date($('#h-from').value).getTime(), b = new Date($('#h-to').value).getTime();
    try { last = await getJson(`/api/explore/x/history/compare?from=${a}&to=${b}`); }
    catch (e) { $('#h-sum').textContent = e.message; return; }
    const text = formatHistorySummary(last.summary);
    $('#h-sum').textContent = text;
    api.toast?.(text);
    const li = (it, cls) => `<li class="${cls}" data-id="${esc(it.id)}">${esc(it.type)} <b>${esc(it.label)}</b></li>`;
    $('#h-out').innerHTML = `<div class="dcols"><div><h2>Added (${last.summary.added})</h2><ul>${last.added.slice(0, 300).map(i => li(i, 'diff-add')).join('')}</ul></div>
      <div><h2>Removed (${last.summary.removed})</h2><ul>${last.removed.slice(0, 300).map(i => li(i, 'diff-del')).join('')}</ul></div>
      <div><h2>Changed (${last.summary.changed})</h2><ul>${last.changed.slice(0, 300).map(c => `<li class="diff-chg" data-id="${esc(c.after.id)}">${esc(c.after.type)} <b>${esc(c.after.label)}</b><br><span class="small">${c.fields.map(f => `${esc(f)}: <span class="diff-del">${esc(c.before.properties?.[f] ?? '—')}</span> → <span class="diff-add">${esc(c.after.properties?.[f] ?? '—')}</span>`).join('<br>')}</span></li>`).join('')}</ul></div></div>`;
    for (const row of $('#h-out').querySelectorAll('li[data-id]')) row.onclick = () => {
      if (api.graph.hasNode(row.dataset.id)) { api.select(row.dataset.id); api.fitCamera?.([row.dataset.id]); }
      else api.toast?.('Not on the graph right now (removed, or not loaded).');
    };
    $('#h-show').disabled = false;
    api.S.historyCompare = last;
  };
  $('#h-show').onclick = () => {
    if (!last) return;
    const ids = [...last.added.map(i => i.id), ...last.changed.map(c => c.after.id)].filter(id => api.graph.hasNode(id));
    api.selectNodes?.(ids);
    api.toast?.(`${ids.length} added or changed things selected.`);
  };
}

function defaultCompareBounds(api) {
  const tMin = api.timeMin?.();
  const tMax = api.timeMax?.();
  if (tMin == null || tMax == null) return { from: Date.now() - 3600e3, to: Date.now() };
  const mode = clampTimeMode($('#time-mode')?.value || api.S.timeMode);
  const end = api.S.timeCut != null ? api.S.timeCut : tMax;
  if (mode === 'window') {
    const start = api.S.timeStart != null ? api.S.timeStart : windowStartCut(end, { tMin, tMax, windowFrac: api.S.timeWindowFrac });
    return { from: start ?? tMin, to: end };
  }
  const span = Math.max(1, tMax - tMin);
  const from = api.S.timeCut != null ? Math.max(tMin, api.S.timeCut - span * clampWindowFrac(api.S.timeWindowFrac || DEFAULT_WINDOW_FRAC)) : tMin;
  return { from, to: end };
}

function fillCompareInputs(api) {
  const { from, to } = defaultCompareBounds(api);
  if ($('#wc-from') && !$('#wc-from').value) $('#wc-from').value = toLocalInput(from);
  if ($('#wc-to') && !$('#wc-to').value) $('#wc-to').value = toLocalInput(to);
}

export function setWindowCompareOpen(api, open) {
  api.S.windowCompareOpen = !!open;
  const panel = $('#window-compare-view');
  if (panel) panel.hidden = !api.S.windowCompareOpen;
  document.body.classList.toggle('window-compare-open', api.S.windowCompareOpen);
  if (api.S.windowCompareOpen) {
    closeOtherViews(api, 'windowCompare');
    fillCompareInputs(api);
  } else {
    clearWindowCompare(api);
  }
  api.renderer?.()?.resize?.();
  api.renderer?.()?.refresh?.();
}

export function clearWindowCompare(api) {
  api.S.timeDiff = null;
  api.S.windowCompare = null;
  api.restyleAll?.();
  applyTimeStep(api);
}

export function runWindowCompare(api) {
  const tMin = api.timeMin?.();
  const tMax = api.timeMax?.();
  const from = new Date($('#wc-from')?.value).getTime();
  const to = new Date($('#wc-to')?.value).getTime();
  if (!Number.isFinite(from) || !Number.isFinite(to)) {
    const sum = $('#window-compare-sum');
    if (sum) sum.textContent = 'Choose a start and end time for the window.';
    return null;
  }
  const startCut = Math.min(from, to);
  const endCut = Math.max(from, to);
  const mode = clampTimeMode($('#time-mode')?.value || api.S.timeMode);
  const frac = clampWindowFrac($('#time-window')?.value != null ? Number($('#time-window').value) / 100 : api.S.timeWindowFrac);
  const startWindowStart = mode === 'window' ? windowStartCut(startCut, { tMin, tMax, windowFrac: frac }) : null;
  const endWindowStart = mode === 'window' ? windowStartCut(endCut, { tMin, tMax, windowFrac: frac }) : null;
  const diff = compareWindow({
    items: graphItems(api),
    mode, startCut, endCut, startWindowStart, endWindowStart,
    ...playbackFilters(api),
  });
  const roles = diffRoles(diff);
  const union = diffUnionIds(diff);
  api.S.windowCompare = diff;
  api.S.timeDiff = { roles, union };
  holdGraphPositions(api);
  api.applyVisibility();
  restoreGraphPositions(api);
  api.restyleAll?.();
  api.renderer?.()?.refresh?.();
  const text = formatWindowDiff(diff.summary);
  const sum = $('#window-compare-sum');
  if (sum) sum.textContent = text;
  api.toast?.(text);
  const body = $('#window-compare-body');
  if (body) {
    const li = (it, cls) => `<li class="${cls}" data-id="${esc(it.id)}">${esc(it.kind === 'link' ? 'link' : 'node')} ${esc(it.type)} <b>${esc(it.label || it.id)}</b></li>`;
    body.innerHTML = `<p class="muted small">Overlay on the graph: green added, red removed, amber changed. Positions stay put. Markings and filters still apply.</p>
      <div class="dcols"><div><h2>Added (${diff.summary.added})</h2><ul>${diff.added.slice(0, 300).map(i => li(i, 'diff-add')).join('')}</ul></div>
      <div><h2>Removed (${diff.summary.removed})</h2><ul>${diff.removed.slice(0, 300).map(i => li(i, 'diff-del')).join('')}</ul></div>
      <div><h2>Changed (${diff.summary.changed})</h2><ul>${diff.changed.slice(0, 300).map(c => `<li class="diff-chg" data-id="${esc(c.after.id)}">${esc(c.after.type)} <b>${esc(c.after.label || c.after.id)}</b></li>`).join('')}</ul></div></div>`;
    for (const row of body.querySelectorAll('li[data-id]')) row.onclick = () => {
      if (api.graph.hasNode(row.dataset.id)) { api.select(row.dataset.id); api.fitCamera?.([row.dataset.id]); }
      else if (api.graph.hasEdge?.(row.dataset.id)) api.selectLink?.(row.dataset.id);
      else api.toast?.('Not on the graph right now.');
    };
  }
  return diff;
}

function syncModeControls(api) {
  const mode = clampTimeMode($('#time-mode')?.value || api.S.timeMode);
  api.S.timeMode = mode;
  const wrap = $('#time-window-wrap');
  if (wrap) wrap.hidden = mode !== 'window';
  const frac = clampWindowFrac($('#time-window')?.value != null ? Number($('#time-window').value) / 100 : api.S.timeWindowFrac);
  api.S.timeWindowFrac = frac;
  const label = $('#time-window-label');
  if (label) label.textContent = `${Math.round(frac * 100)}%`;
}

function typingTarget(target) {
  return target && (target.matches?.('input, textarea, select') || target.isContentEditable);
}

export function bindTemporal(api) {
  api.S.playbackPlaying = false;
  api.S.playbackSpeed = 1;
  api.S.eventsOpen = false;
  api.S.historyOpen = false;
  api.S.windowCompareOpen = false;
  api.S.heldPositions = {};
  api.S.timeMode = clampTimeMode(api.S.timeMode);
  api.S.timeWindowFrac = clampWindowFrac(api.S.timeWindowFrac || DEFAULT_WINDOW_FRAC);
  api.S.timeStart = null;
  api.S.timeDiff = null;
  const play = $('#time-play');
  if (play) play.onclick = () => togglePlayback(api);
  const back = $('#time-step-back');
  if (back) back.onclick = () => stepPlaybackBack(api);
  const fwd = $('#time-step-fwd');
  if (fwd) fwd.onclick = () => stepPlaybackForward(api);
  const speed = $('#time-speed');
  if (speed) {
    if (![...speed.options].length) speed.innerHTML = PLAYBACK_SPEEDS.map(v => `<option value="${v}" ${v === 1 ? 'selected' : ''}>${v}×</option>`).join('');
    speed.onchange = () => { api.S.playbackSpeed = clampSpeed(speed.value); };
  }
  const mode = $('#time-mode');
  if (mode) mode.onchange = () => { syncModeControls(api); api.onTime(); };
  const width = $('#time-window');
  if (width) width.oninput = () => { syncModeControls(api); api.onTime(); };
  syncModeControls(api);
  const slider = $('#time');
  if (slider) slider.addEventListener('pointerdown', () => stopPlayback(api));
  const live = $('#live');
  if (live) live.addEventListener('change', () => { if (live.checked) stopPlayback(api); });
  if ($('#view-events')) $('#view-events').onclick = () => setEventsOpen(api, !api.S.eventsOpen);
  if ($('#view-history')) $('#view-history').onclick = () => setHistoryOpen(api, !api.S.historyOpen);
  if ($('#view-window-compare')) $('#view-window-compare').onclick = () => setWindowCompareOpen(api, !api.S.windowCompareOpen);
  if ($('#time-compare')) $('#time-compare').onclick = () => {
    setWindowCompareOpen(api, true);
    if ($('#wc-from')) $('#wc-from').value = '';
    if ($('#wc-to')) $('#wc-to').value = '';
    fillCompareInputs(api);
    runWindowCompare(api);
  };
  if ($('#wc-go')) $('#wc-go').onclick = () => runWindowCompare(api);
  if ($('#window-compare-close')) $('#window-compare-close').onclick = () => setWindowCompareOpen(api, false);
  const canvas = $('#events-canvas');
  if (canvas) canvas.addEventListener('click', event => {
    const rect = canvas.getBoundingClientRect();
    const hit = plotHit(api.S.eventPlot, event.clientX - rect.left, event.clientY - rect.top);
    if (!hit) return;
    if (hit.kind === 'link' && api.graph.hasEdge(hit.id)) api.selectLink?.(hit.id);
    else if (api.graph.hasNode(hit.id)) { api.select(hit.id); api.fitCamera?.([hit.id]); }
    const readout = $('#events-readout');
    if (readout) readout.textContent = `${hit.kind} ${hit.label} · ${fmtTime(hit.t)}`;
  });
  document.addEventListener('keydown', event => {
    if (api.S.presenting || typingTarget(event.target) || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === ' ' || event.code === 'Space') {
      event.preventDefault();
      togglePlayback(api);
    } else if (event.key === '[') {
      event.preventDefault();
      stepPlaybackBack(api);
    } else if (event.key === ']') {
      event.preventDefault();
      stepPlaybackForward(api);
    }
  });
}

export function temporalApi(base) {
  return base;
}
