// Deterministic fixed-layout SVG export (Phase 3). Same items + same positions => byte-identical file (sorted output, fixed
// precision, no timestamps). Without positions, nodes go on a circle in id order. PNG is drawn from this SVG in the browser.
// Nested drawings (item 24) add pool rails, lane bands, and container boxes when that state is supplied.
import { formatLayoutLabel, regionGeometry } from '../shared/layout-labels.js';
import { isWrongNestedExportImpl } from '../shared/nested-drawing.js';

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const PAL = ['#2563eb', '#1f9d55', '#e8a317', '#9b51e0', '#d92d20', '#0e9aa7', '#c2410c', '#4b5563'];
const THEMES = { light: { bg: '#ffffff', text: '#1d2430', link: '#9aa5b5' }, dark: { bg: '#0f1420', text: '#e6ebf5', link: '#46516a' }, contrast: { bg: '#000000', text: '#ffffff', link: '#ffff00' } };
const f = n => (Math.round(n * 10) / 10).toFixed(1);

function pointOf(raw) {
  if (Array.isArray(raw) && Number.isFinite(Number(raw[0])) && Number.isFinite(Number(raw[1]))) return [Number(raw[0]), Number(raw[1])];
  if (raw && Number.isFinite(Number(raw.x)) && Number.isFinite(Number(raw.y))) return [Number(raw.x), Number(raw.y)];
  return null;
}

function regionBox(raw) {
  if (!raw) return null;
  const src = raw.bounds || raw;
  if (![src.x, src.y, src.w, src.h].every(n => Number.isFinite(Number(n)))) return null;
  return { x: Number(src.x), y: Number(src.y), w: Number(src.w), h: Number(src.h) };
}

function svgRect(box, X, Y) {
  const x1 = X(box.x), x2 = X(box.x + box.w), y1 = Y(box.y), y2 = Y(box.y + box.h);
  return { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) };
}

function drawRegion(out, box, X, Y, {
  kind, label, count, collapsed, orientation, fill, stroke, theme,
}) {
  const rect = svgRect(box, X, Y);
  if (rect.w < 1 || rect.h < 1) return;
  const geom = regionGeometry({
    outer: rect,
    orientation: orientation || 'horizontal',
    collapsed: !!collapsed,
    kind,
    yUp: false,
  });
  out.push(`<rect class="nested-${kind}${collapsed ? ' collapsed' : ''}" x="${f(rect.x)}" y="${f(rect.y)}" width="${f(rect.w)}" height="${f(rect.h)}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`);
  const header = geom.headerRect;
  if (header.w > 0 && header.h > 0) {
    out.push(`<rect class="nested-${kind}-header" x="${f(header.x)}" y="${f(header.y)}" width="${f(header.w)}" height="${f(header.h)}" fill="${theme === 'dark' ? '#161D2C' : '#FFFFFF'}" fill-opacity="0.86" stroke="${stroke}" stroke-width="1"/>`);
  }
  const caption = formatLayoutLabel(collapsed ? `collapsed${kind[0].toUpperCase()}${kind.slice(1)}` : kind, {
    name: label, label, count, hiddenCount: count, childCount: count, collapsed: !!collapsed,
  });
  const anchor = geom.labelAnchor;
  const rotate = geom.headerPlacement === 'left-rail' ? ` transform="rotate(-90 ${f(anchor.x)} ${f(anchor.y)})"` : '';
  out.push(`<text class="nested-${kind}-label" x="${f(anchor.x)}" y="${f(anchor.y)}" font-size="12" font-weight="bold" fill="${THEMES[theme]?.text || THEMES.light.text}"${rotate}>${esc(caption)}</text>`);
}

function nestedRegions(drawing) {
  if (!drawing || isWrongNestedExportImpl()) return { pools: [], lanes: [], containers: [] };
  const pools = drawing.pools?.enabled || drawing.pools?.on
    ? (drawing.poolList || drawing.pools?.pools || []).map(pool => ({ ...pool, box: regionBox(pool) })).filter(pool => pool.box)
    : [];
  const lanes = drawing.swimLanes?.enabled || drawing.swimLanes?.on
    ? (drawing.laneList || drawing.swimLanes?.lanes || []).map(lane => ({ ...lane, box: regionBox(lane) })).filter(lane => lane.box)
    : [];
  const containers = drawing.containers?.on === false
    ? []
    : (drawing.containerList || []).map(box => ({ ...box, box: regionBox(box) })).filter(box => box.box);
  return { pools, lanes, containers };
}

export function renderSvg(items, { positions = {}, title = '', theme = 'light', width = 1200, height = 800, drawing = null } = {}) {
  const T = THEMES[theme] || THEMES.light, W = Math.min(8000, Math.max(200, Number(width) || 1200)), H = Math.min(8000, Math.max(200, Number(height) || 800));
  const nodes = items.filter(i => i.kind === 'node').sort((a, b) => a.id.localeCompare(b.id)), links = items.filter(i => i.kind === 'link').sort((a, b) => a.id.localeCompare(b.id));
  const types = [...new Set(nodes.map(n => n.type))].sort(), color = t => PAL[types.indexOf(t) % PAL.length];
  let P = new Map(nodes.map(n => [n.id, pointOf(positions[n.id])]).filter(([, p]) => p));
  if (P.size < nodes.length) { const R = 0.4 * Math.min(W, H); nodes.forEach((n, i) => { if (!P.has(n.id)) P.set(n.id, [R * Math.cos((2 * Math.PI * i) / Math.max(1, nodes.length)), R * Math.sin((2 * Math.PI * i) / Math.max(1, nodes.length))]); }); }
  const regions = nestedRegions(drawing);
  const xs = [...P.values()].map(p => p[0]), ys = [...P.values()].map(p => p[1]);
  for (const group of [regions.pools, regions.lanes, regions.containers]) {
    for (const item of group) {
      xs.push(item.box.x, item.box.x + item.box.w);
      ys.push(item.box.y, item.box.y + item.box.h);
    }
  }
  const pad = 60, top = title ? 50 : 20;
  const [x0, x1, y0, y1] = xs.length ? [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)] : [0, 1, 0, 1];
  const s = Math.min((W - 2 * pad) / Math.max(1e-9, x1 - x0 || 1), (H - pad - top - 40) / Math.max(1e-9, y1 - y0 || 1));
  const X = x => pad + (x - x0) * s + ((W - 2 * pad) - (x1 - x0) * s) / 2;
  // Graph space is y-up. Keep the historical node mapping when no nested drawing is present so plain SVG stays byte-stable.
  const yUp = !!(regions.pools.length || regions.lanes.length || regions.containers.length);
  const Y = yUp
    ? y => top + 20 + (y1 - y) * s + ((H - pad - top - 40) - (y1 - y0) * s) / 2
    : y => top + 20 + (y - y0) * s + ((H - pad - top - 40) - (y1 - y0) * s) / 2;
  const out = [`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Arial, Helvetica, sans-serif" role="img" aria-label="${esc(title || 'StreamGraph view')}">`,
    `<rect width="${W}" height="${H}" fill="${T.bg}"/>`, title ? `<text x="${pad}" y="34" font-size="20" font-weight="bold" fill="${T.text}">${esc(title)}</text>` : ''];
  const orientation = drawing?.swimLanes?.orientation === 'vertical' ? 'vertical' : 'horizontal';
  for (const pool of regions.pools) {
    drawRegion(out, pool.box, X, Y, {
      kind: 'pool', label: pool.label || pool.id, count: pool.count ?? (pool.laneIds || pool.lanes || []).length,
      collapsed: !!pool.collapsed, orientation, fill: pool.fill || 'rgba(30,64,110,0.08)', stroke: pool.stroke || '#1E406E', theme,
    });
  }
  for (const lane of regions.lanes) {
    drawRegion(out, lane.box, X, Y, {
      kind: 'lane', label: lane.label || lane.id || lane.key, count: lane.count ?? (lane.memberIds || lane.members || []).length,
      collapsed: !!lane.collapsed, orientation, fill: lane.fill || 'rgba(47,95,138,0.10)', stroke: lane.stroke || '#2F5F8A', theme,
    });
  }
  for (const container of regions.containers) {
    drawRegion(out, container.box, X, Y, {
      kind: 'container', label: container.label || container.id, count: container.childCount ?? (container.memberIds || []).length,
      collapsed: !!container.collapsed, orientation, fill: container.fill || container.style?.fill || 'rgba(47,95,138,0.12)',
      stroke: container.stroke || container.style?.stroke || '#2F5F8A', theme,
    });
  }
  out.push('<g stroke-width="1.5" fill="none">');
  for (const l of links) { const a = P.get(l.fromId), b = P.get(l.toId); if (a && b) out.push(`<line x1="${f(X(a[0]))}" y1="${f(Y(a[1]))}" x2="${f(X(b[0]))}" y2="${f(Y(b[1]))}" stroke="${T.link}"><title>${esc(l.type)}</title></line>`); }
  out.push('</g><g font-size="11">');
  for (const n of nodes) { const [x, y] = P.get(n.id); out.push(`<circle cx="${f(X(x))}" cy="${f(Y(y))}" r="7" fill="${color(n.type)}" stroke="${T.bg}" stroke-width="1.5"><title>${esc(n.type)}: ${esc(n.label)}</title></circle><text x="${f(X(x) + 10)}" y="${f(Y(y) + 4)}" fill="${T.text}">${esc(String(n.label).slice(0, 40))}</text>`); }
  out.push('</g>');
  types.forEach((t, i) => out.push(`<circle cx="${pad + 8 + i * 140}" cy="${H - 22}" r="6" fill="${color(t)}"/><text x="${pad + 20 + i * 140}" y="${H - 18}" font-size="12" fill="${T.text}">${esc(t)} (${nodes.filter(n => n.type === t).length})</text>`));
  out.push('</svg>');
  return out.filter(Boolean).join('\n') + '\n';
}
