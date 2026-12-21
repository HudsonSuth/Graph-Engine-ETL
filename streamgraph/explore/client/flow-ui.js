// Flow linked view and diffusion playback. The drawing keeps its layout;
// this panel draws Sankey-style columns and runs the cascade on the visible graph.
import {
  FLOW_GROUPINGS, buildFlowModel, flowClickTarget, flowHit, flowShowsAllLabels,
  layoutFlow, markFlowSelection, nodePropertyNames, numericLinkProperties,
} from '../shared/flow.js';
import {
  DEFAULT_DIFFUSION_SEED, DIFFUSION_DOC, DIFFUSION_SPEEDS, clampDiffusionSpeed,
  diffusionColorsAt, diffusionIntervalMs, diffusionSummary, runDiffusion, stepDiffusion,
} from '../shared/diffusion.js';
import { matrixCommunities } from '../shared/matrix.js';

const $ = s => document.querySelector(s);

function visibleNodes(api) {
  const rows = [];
  api.graph.forEachNode((id, attr) => {
    if (api.renderer?.getNodeState(id)?.isHidden) return;
    const item = attr.item || {};
    rows.push({
      id,
      label: attr.label || item.label || id,
      type: attr.nodeType || item.type || '',
      color: attr.color || '#1F5FD1',
      properties: item.properties || {},
    });
  });
  return rows;
}

function visibleLinks(api) {
  const links = [];
  api.graph.forEachEdge((id, attr, source, target) => {
    if (api.renderer?.getEdgeState(id)?.isHidden || api.renderer?.getNodeState(source)?.isHidden || api.renderer?.getNodeState(target)?.isHidden) return;
    const item = attr.item || {};
    links.push({
      id,
      source,
      target,
      type: item.type || attr.edgeType || '',
      directed: item.directed !== false,
      properties: item.properties || {},
    });
  });
  return links;
}

function fillSelect(select, values, current, emptyLabel) {
  if (!select) return;
  const opts = emptyLabel ? [`<option value="">${emptyLabel}</option>`] : [];
  for (const value of values) opts.push(`<option value="${esc(value)}">${esc(value)}</option>`);
  select.innerHTML = opts.join('');
  if ([...select.options].some(option => option.value === current)) select.value = current;
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function closeOthers(api) {
  if (api.S.matrixOpen) api.setMatrixOpen?.(false);
  if (api.S.projectionOpen) api.setProjectionOpen?.(false);
  if (api.S.eventsOpen) api.setEventsOpen?.(false);
  if (api.S.historyOpen) api.setHistoryOpen?.(false);
}

export function setFlowOpen(api, open) {
  api.S.flowOpen = !!open;
  const panel = $('#flow-view');
  if (panel) panel.hidden = !api.S.flowOpen;
  document.body.classList.toggle('flow-open', api.S.flowOpen);
  if (api.S.flowOpen) closeOthers(api);
  api.renderer?.resize?.();
  api.renderer?.refresh?.();
  if (api.S.flowOpen) renderFlowView(api);
}

function drawBand(ctx, band, selected) {
  ctx.beginPath();
  if (band.sameLayer) {
    const cx = band.x0 + (band.arc || 18);
    const cy = (band.y0 + band.y1) / 2;
    const ry = Math.max(6, Math.abs(band.y1 - band.y0) / 2 + band.thickness / 2);
    ctx.ellipse(cx, cy, Math.max(8, (band.arc || 18) * 0.7), ry, 0, -Math.PI / 2, Math.PI / 2);
  } else {
    const mx = (band.x0 + band.x1) / 2;
    ctx.moveTo(band.x0, band.y0);
    ctx.bezierCurveTo(mx, band.y0, mx, band.y1, band.x1, band.y1);
  }
  ctx.strokeStyle = selected ? '#D97706' : (band.reverse ? 'rgba(124, 58, 237, 0.45)' : 'rgba(31, 95, 209, 0.38)');
  ctx.lineWidth = band.thickness;
  ctx.lineCap = 'butt';
  if (band.reverse) ctx.setLineDash([5, 4]);
  ctx.stroke();
  ctx.setLineDash([]);
}

export function renderFlowView(api) {
  const panel = $('#flow-view'), canvas = $('#flow-canvas'), note = $('#flow-note'), readout = $('#flow-readout');
  if (!panel || !canvas || !api.S.flowOpen) return;
  const host = $('#flow-plot') || canvas.parentElement;
  const viewW = Math.max(240, host?.clientWidth || 520);
  const viewH = Math.max(180, host?.clientHeight || 280);
  const nodes = visibleNodes(api);
  const links = visibleLinks(api);
  const grouping = FLOW_GROUPINGS.includes(api.S.flowGrouping) ? api.S.flowGrouping : 'type';
  const communities = grouping === 'community' ? matrixCommunities(nodes, links, api.S.layout?.seed ?? 1) : null;
  const model = buildFlowModel(nodes, links, {
    grouping,
    property: api.S.flowProperty || '',
    weightProperty: api.S.flowWeight || 'auto',
    communities,
    seed: api.S.layout?.seed ?? 1,
  });
  const layout = layoutFlow(model, { viewW, viewH });
  const marks = markFlowSelection(layout, [...api.S.selected], [...(api.S.selectedLinks || [])]);
  api.S.flowModel = model;
  api.S.flowLayout = { ...layout, blocks: marks.blocks, bands: marks.bands, columns: marks.columns };

  const groupSelect = $('#flow-grouping');
  if (groupSelect && groupSelect.value !== grouping) groupSelect.value = grouping;
  fillSelect($('#flow-property'), nodePropertyNames(nodes), api.S.flowProperty || '', 'property');
  fillSelect($('#flow-weight'), ['auto', 'count', ...numericLinkProperties(links)], api.S.flowWeight || 'auto');
  const propWrap = $('#flow-property-wrap');
  if (propWrap) propWrap.hidden = grouping !== 'property';

  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = Math.round(viewW * dpr);
  canvas.height = Math.round(viewH * dpr);
  canvas.style.width = `${viewW}px`;
  canvas.style.height = `${viewH}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const colors = api.S.style?.colors || {};
  ctx.fillStyle = colors.background || '#F7F8FB';
  ctx.fillRect(0, 0, viewW, viewH);

  for (const band of marks.bands) drawBand(ctx, band, band.selected);
  for (const block of marks.blocks) {
    ctx.fillStyle = block.selected ? '#D97706' : block.color;
    ctx.fillRect(block.x, block.y, block.w, block.h);
    ctx.strokeStyle = block.selected ? '#92400E' : (colors.panel || '#FFFFFF');
    ctx.strokeRect(block.x + 0.5, block.y + 0.5, block.w - 1, block.h - 1);
  }
  ctx.font = '11px system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  const showLabels = flowShowsAllLabels(nodes.length);
  const lastCol = Math.max(0, marks.columns.length - 1);
  for (const column of marks.columns) {
    ctx.fillStyle = column.selected ? '#92400E' : (colors.text || '#111827');
    const label = column.label.length > 11 ? `${column.label.slice(0, 10)}…` : column.label;
    ctx.fillText(label, Math.max(4, column.x - 2), 14);
  }
  for (const block of marks.blocks) {
    if (block.h < 11) continue;
    const selected = block.selected;
    const edgeColumn = block.column === 0 || block.column === lastCol;
    if (!selected && !edgeColumn && !showLabels) continue;
    if (!selected && !edgeColumn) continue;
    ctx.fillStyle = selected ? '#92400E' : (colors.text || '#111827');
    const text = block.label.length > 12 ? `${block.label.slice(0, 11)}…` : block.label;
    if (block.column === 0) {
      ctx.textAlign = 'right';
      ctx.fillText(text, block.x - 4, block.y + block.h / 2);
      ctx.textAlign = 'left';
    } else {
      ctx.fillText(text, block.x + block.w + 4, block.y + block.h / 2);
    }
  }

  if (note) {
    const labelText = showLabels ? '' : ' · labels on hover or selection';
    note.textContent = `${model.stats.nodes} nodes · ${model.stats.links} links · ${model.stats.columns} layers by ${grouping} · weight ${model.weightLabel}${labelText}. ${model.note}`;
  }
  if (readout && !readout.dataset.hold) {
    readout.textContent = showLabels ? 'Click a block, band or layer name' : 'Hover or select to read a label';
  }
  renderDiffusionPanel(api);
}

function flowReadout(api, hit) {
  const readout = $('#flow-readout');
  const layout = api.S.flowLayout;
  if (!readout || !layout) return;
  if (!hit) {
    readout.textContent = flowShowsAllLabels(layout.blocks.length) ? 'Click a block, band or layer name' : 'Hover or select to read a label';
    return;
  }
  if (hit.kind === 'block') {
    const block = layout.blocks.find(item => item.id === hit.id);
    readout.textContent = block ? `${block.label} · ${block.type} · flow ${block.value}` : '';
    return;
  }
  if (hit.kind === 'column') {
    const column = layout.columns.find(item => item.id === hit.id);
    readout.textContent = column ? `${column.label} · ${column.nodeIds.length} nodes` : '';
    return;
  }
  const band = layout.bands.find(item => item.id === hit.id);
  if (band) readout.textContent = `${band.source} → ${band.target} · ${band.type || 'link'} · weight ${band.weight}${band.reverse ? ' · reverse' : ''}${band.sameLayer ? ' · same layer' : ''}`;
}

function holdPositions(api) {
  const held = {};
  api.graph.forEachNode((id, attr) => { held[id] = { x: attr.x, y: attr.y }; });
  api.S.diffusionHeld = held;
}

function restorePositions(api) {
  const held = api.S.diffusionHeld || {};
  for (const [id, pos] of Object.entries(held)) {
    if (!api.graph.hasNode(id)) continue;
    if (!Number.isFinite(pos.x) || !Number.isFinite(pos.y)) continue;
    api.graph.mergeNodeAttributes(id, { x: pos.x, y: pos.y });
  }
}

function applyDiffusionColors(api) {
  const result = api.S.diffusion;
  const step = api.S.diffusionStep ?? 0;
  api.S.diffusionColors = result ? diffusionColorsAt(result, step) : null;
  holdPositions(api);
  api.restyleAll?.();
  restorePositions(api);
  api.renderer?.refresh?.();
}

function stopDiffusionPlay(api) {
  if (api.S.diffusionTimer) {
    clearTimeout(api.S.diffusionTimer);
    api.S.diffusionTimer = null;
  }
  api.S.diffusionPlaying = false;
  const play = $('#diffusion-play');
  if (play) { play.textContent = 'Play'; play.setAttribute('aria-pressed', 'false'); }
}

function scheduleDiffusionTick(api) {
  stopDiffusionPlay(api);
  api.S.diffusionPlaying = true;
  const play = $('#diffusion-play');
  if (play) { play.textContent = 'Pause'; play.setAttribute('aria-pressed', 'true'); }
  const tick = () => {
    if (!api.S.diffusionPlaying || !api.S.diffusion) return;
    const max = api.S.diffusion.steps;
    if (api.S.diffusionStep >= max) { stopDiffusionPlay(api); return; }
    api.S.diffusionStep = stepDiffusion(api.S.diffusionStep, 1, max);
    applyDiffusionColors(api);
    renderDiffusionPanel(api);
    if (api.S.diffusionStep >= max) { stopDiffusionPlay(api); return; }
    api.S.diffusionTimer = setTimeout(tick, diffusionIntervalMs(api.S.diffusionSpeed));
  };
  api.S.diffusionTimer = setTimeout(tick, diffusionIntervalMs(api.S.diffusionSpeed));
}

export function startDiffusion(api) {
  const nodes = visibleNodes(api);
  const links = visibleLinks(api);
  const seeds = [...api.S.selected];
  const seed = Number($('#diffusion-seed')?.value || api.S.diffusionSeed || DEFAULT_DIFFUSION_SEED) || DEFAULT_DIFFUSION_SEED;
  api.S.diffusionSeed = seed;
  const result = runDiffusion(nodes, links, {
    seeds,
    seed,
    weightProperty: api.S.flowWeight || 'auto',
  });
  api.S.diffusion = result;
  api.S.diffusionStep = 0;
  stopDiffusionPlay(api);
  applyDiffusionColors(api);
  renderDiffusionPanel(api);
  if (result.message) api.toast?.(result.message);
  return result;
}

export function resetDiffusion(api) {
  stopDiffusionPlay(api);
  api.S.diffusion = null;
  api.S.diffusionStep = 0;
  api.S.diffusionColors = null;
  holdPositions(api);
  api.restyleAll?.();
  restorePositions(api);
  api.renderer?.refresh?.();
  renderDiffusionPanel(api);
}

export function setDiffusionStep(api, step) {
  if (!api.S.diffusion) return;
  api.S.diffusionStep = stepDiffusion(0, step, api.S.diffusion.steps);
  applyDiffusionColors(api);
  renderDiffusionPanel(api);
}

function renderDiffusionPanel(api) {
  const summary = $('#diffusion-summary');
  const doc = $('#diffusion-doc');
  if (doc) doc.textContent = DIFFUSION_DOC;
  if (!summary) return;
  if (!api.S.diffusion) {
    summary.textContent = 'Select nodes, then Start. Play steps the cascade. Positions stay put.';
    return;
  }
  summary.textContent = diffusionSummary(api.S.diffusion, api.S.diffusionStep ?? 0).text;
}

export function bindFlowView(api) {
  if ($('#view-flow')) $('#view-flow').onclick = () => setFlowOpen(api, !api.S.flowOpen);
  const grouping = $('#flow-grouping');
  if (grouping) grouping.onchange = e => { api.S.flowGrouping = FLOW_GROUPINGS.includes(e.target.value) ? e.target.value : 'type'; renderFlowView(api); };
  const property = $('#flow-property');
  if (property) property.onchange = e => { api.S.flowProperty = e.target.value; renderFlowView(api); };
  const weight = $('#flow-weight');
  if (weight) weight.onchange = e => { api.S.flowWeight = e.target.value || 'auto'; renderFlowView(api); };
  const canvas = $('#flow-canvas');
  if (canvas) {
    canvas.addEventListener('mousemove', event => {
      const rect = canvas.getBoundingClientRect();
      flowReadout(api, flowHit(api.S.flowLayout, event.clientX - rect.left, event.clientY - rect.top));
    });
    canvas.addEventListener('mouseleave', () => flowReadout(api, null));
    canvas.addEventListener('click', event => {
      const rect = canvas.getBoundingClientRect();
      const hit = flowHit(api.S.flowLayout, event.clientX - rect.left, event.clientY - rect.top);
      const target = flowClickTarget(api.S.flowModel, hit);
      const additive = event.shiftKey || event.metaKey || event.ctrlKey;
      if (target.kind === 'link') api.selectLink(target.linkIds, additive);
      else if (target.nodeIds.length === 1) api.select(target.nodeIds[0], additive);
      else if (target.nodeIds.length) api.selectNodes(target.nodeIds, additive);
      flowReadout(api, hit);
    });
  }
  if ($('#diffusion-start')) $('#diffusion-start').onclick = () => startDiffusion(api);
  if ($('#diffusion-reset')) $('#diffusion-reset').onclick = () => resetDiffusion(api);
  if ($('#diffusion-play')) $('#diffusion-play').onclick = () => {
    if (!api.S.diffusion) startDiffusion(api);
    if (!api.S.diffusion || api.S.diffusion.message) return;
    if (api.S.diffusionPlaying) stopDiffusionPlay(api);
    else scheduleDiffusionTick(api);
  };
  if ($('#diffusion-next')) $('#diffusion-next').onclick = () => {
    if (!api.S.diffusion) return;
    stopDiffusionPlay(api);
    api.S.diffusionStep = stepDiffusion(api.S.diffusionStep ?? 0, 1, api.S.diffusion.steps);
    applyDiffusionColors(api);
    renderDiffusionPanel(api);
  };
  if ($('#diffusion-prev')) $('#diffusion-prev').onclick = () => {
    if (!api.S.diffusion) return;
    stopDiffusionPlay(api);
    api.S.diffusionStep = stepDiffusion(api.S.diffusionStep ?? 0, -1, api.S.diffusion.steps);
    applyDiffusionColors(api);
    renderDiffusionPanel(api);
  };
  const speed = $('#diffusion-speed');
  if (speed) {
    speed.innerHTML = DIFFUSION_SPEEDS.map(v => `<option value="${v}" ${v === 1 ? 'selected' : ''}>${v}×</option>`).join('');
    speed.onchange = () => { api.S.diffusionSpeed = clampDiffusionSpeed(speed.value); };
  }
  window.addEventListener('resize', () => { if (api.S.flowOpen) renderFlowView(api); });
}

export function flowApiFrom(base) {
  return base;
}
