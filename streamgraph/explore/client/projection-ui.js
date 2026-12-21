// Side-by-side embedding projection. The drawing keeps its layout; this panel
// scatters the same visible nodes with the embedding coordinates and linked selection.
import {
  buildProjection, projectionBrush, projectionHit,
} from '../shared/projection.js';

const $ = s => document.querySelector(s);

export function bindProjectionView(api) {
  const button = $('#view-projection');
  const canvas = $('#projection-canvas');
  if (button) button.onclick = () => api.setProjectionOpen(!api.S.projectionOpen);
  if (!canvas) return;
  let drag = null;
  const local = event => {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };
  canvas.addEventListener('pointerdown', event => {
    try { canvas.setPointerCapture(event.pointerId); } catch { /* synthetic test events have no pointer capture */ }
    const p = local(event);
    drag = { x0: p.x, y0: p.y, x1: p.x, y1: p.y, additive: event.shiftKey || event.metaKey || event.ctrlKey, moved: false };
  });
  canvas.addEventListener('pointermove', event => {
    const p = local(event);
    if (drag) {
      drag.x1 = p.x; drag.y1 = p.y;
      if (Math.hypot(drag.x1 - drag.x0, drag.y1 - drag.y0) > 4) drag.moved = true;
      api.S.projectionBrush = drag.moved ? { ...drag } : null;
      api.renderProjectionView();
      return;
    }
    const hit = projectionHit(api.S.projectionModel?.points || [], p.x, p.y);
    const next = hit?.id || null;
    if (next !== api.S.projectionHover) {
      api.S.projectionHover = next;
      api.renderProjectionView();
    } else {
      projectionReadout(api, hit);
    }
  });
  canvas.addEventListener('pointerup', event => {
    if (!drag) return;
    const brush = drag;
    drag = null;
    api.S.projectionBrush = null;
    if (brush.moved) {
      const ids = projectionBrush(api.S.projectionModel?.points || [], brush);
      api.selectNodes(ids, brush.additive);
    } else {
      const hit = projectionHit(api.S.projectionModel?.points || [], brush.x0, brush.y0);
      if (hit) api.select(hit.id, brush.additive);
      else if (!brush.additive) api.clearSelection();
    }
    api.renderProjectionView();
  });
  canvas.addEventListener('pointerleave', () => {
    if (drag) return;
    if (api.S.projectionHover) {
      api.S.projectionHover = null;
      api.renderProjectionView();
    }
  });
  window.addEventListener('resize', () => { if (api.S.projectionOpen) api.renderProjectionView(); });
}

export function setProjectionOpen(api, open) {
  api.S.projectionOpen = !!open;
  const panel = $('#projection-view');
  if (panel) panel.hidden = !api.S.projectionOpen;
  document.body.classList.toggle('projection-open', api.S.projectionOpen);
  api.renderer?.resize?.();
  api.renderer?.refresh?.();
  if (api.S.projectionOpen) renderProjectionView(api);
}

function projectionReadout(api, hit) {
  const readout = $('#projection-readout');
  if (!readout) return;
  if (hit) { readout.textContent = `${hit.label} · ${hit.type}`; return; }
  const selectedId = [...api.S.selected][0];
  const selected = selectedId ? api.S.projectionModel?.points.find(point => point.id === selectedId) : null;
  if (selected) { readout.textContent = `${selected.label} · ${selected.type}`; return; }
  readout.textContent = api.S.projectionModel?.showAllLabels ? 'Click or brush points' : 'Hover or select to read a label';
}

export function renderProjectionView(api) {
  const panel = $('#projection-view'), canvas = $('#projection-canvas'), note = $('#projection-note');
  if (!panel || !canvas || !api.S.projectionOpen) return;
  const host = $('#projection-plot') || canvas.parentElement;
  const viewW = Math.max(160, host?.clientWidth || 320);
  const viewH = Math.max(160, host?.clientHeight || 280);
  const nodes = api.visibleProjectionNodes();
  const links = api.visibleProjectionLinks();
  const model = buildProjection(nodes, links, { viewW, viewH }, {
    seed: api.S.layout.seed ?? 1234,
    selectedIds: [...api.S.selected],
    hoveredId: api.S.projectionHover,
  });
  api.S.projectionModel = model;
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
  ctx.strokeStyle = colors.dim || '#E3E7EE';
  ctx.strokeRect(0.5, 0.5, viewW - 1, viewH - 1);
  for (const point of model.points) {
    ctx.beginPath();
    ctx.arc(point.sx, point.sy, point.selected ? point.r + 1.5 : point.r, 0, Math.PI * 2);
    ctx.fillStyle = point.color;
    ctx.fill();
    ctx.lineWidth = point.selected ? 2.5 : 1;
    ctx.strokeStyle = point.selected ? (colors.select || '#D97706') : (colors.panel || '#FFFFFF');
    ctx.stroke();
  }
  ctx.font = '11px system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  for (const label of model.labels) {
    ctx.fillStyle = label.selected || label.hovered ? (colors.select || '#92400E') : (colors.text || '#111827');
    ctx.fillText(label.text, label.x, label.y + label.h / 2);
  }
  const brush = api.S.projectionBrush;
  if (brush) {
    const x = Math.min(brush.x0, brush.x1), y = Math.min(brush.y0, brush.y1);
    ctx.strokeStyle = colors.select || '#D97706';
    ctx.fillStyle = 'rgba(217, 119, 6, 0.12)';
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(x, y, Math.abs(brush.x1 - brush.x0), Math.abs(brush.y1 - brush.y0));
    ctx.fillRect(x, y, Math.abs(brush.x1 - brush.x0), Math.abs(brush.y1 - brush.y0));
    ctx.setLineDash([]);
  }
  if (note) {
    const labelText = model.showAllLabels ? '' : ' · labels on hover or selection';
    note.textContent = `${model.points.length} nodes · embedding scatter${labelText}`;
  }
  const hovered = api.S.projectionHover ? model.points.find(point => point.id === api.S.projectionHover) : null;
  projectionReadout(api, hovered);
}
