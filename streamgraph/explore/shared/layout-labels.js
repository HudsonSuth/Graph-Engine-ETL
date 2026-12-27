// Shared labelled-region geometry and extensible layout labeling for Explore
// grouped drawings: pools, swim lanes, nested containers, and future bands.
// Pure functions run in Node tests and in the browser overlay.
// Written in this repo. No third-party labeling or swim-lane code is copied.
//
// Extension API
// -------------
// registerLayoutLabeler(kind, spec) adds or replaces a labeler. Built-in kinds:
//   pool, lane, container, collapsedPool, collapsedLane, collapsedContainer.
// spec fields:
//   format(data, options) -> string     custom caption
//   template                            '{mark} {name} · {count}' placeholders
//   truncate, wrap                      caption length / line wrapping
//   colors.light / colors.dark          theme-aware text, fill, stroke, panel
//   headerPlacement, headerSize, pad    geometry defaults for the kind
// applyLayoutLabelOverrides(styleJson) reads style.layoutLabels (or the object
// itself) and merges templates, formatters, and colors without changing canvas
// drawing code. regionGeometry() is the shared inset contract: headerRect and
// contentRect stay disjoint, and labelAnchor sits inside the header band.

const WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_LABELS_IMPL === 'wrong';

export const HEADER_PLACEMENTS = ['left-rail', 'top-bar', 'top-left-chip', 'none'];
export const LAYOUT_LABEL_KINDS = [
  'pool', 'lane', 'container',
  'collapsedPool', 'collapsedLane', 'collapsedContainer',
];

export const DEFAULT_REGION_METRICS = {
  pool: { headerPlacement: { horizontal: 'left-rail', vertical: 'top-bar' }, leftRail: 40, topBar: 28, pad: 16 },
  lane: { headerPlacement: 'top-bar', topBar: 28, pad: 20 },
  container: { headerPlacement: 'top-left-chip', chip: 18, pad: 12 },
  collapsedPool: { headerPlacement: 'top-bar', topBar: 56, pad: 8 },
  collapsedLane: { headerPlacement: 'top-bar', topBar: 56, pad: 8 },
  collapsedContainer: { headerPlacement: 'top-left-chip', chip: 18, pad: 8 },
};

const THEME_COLORS = {
  light: { text: '#111827', muted: '#5B6475', panel: '#FFFFFF', fill: 'rgba(30,64,110,0.08)', stroke: '#1E406E' },
  dark: { text: '#E6EBF5', muted: '#8A95AB', panel: '#161D2C', fill: 'rgba(91,155,255,0.12)', stroke: '#5B9BFF' },
};

const labelers = new Map();
let styleOverrides = {};

export function isWrongLayoutLabelsImpl(wrong = WRONG) {
  return !!wrong;
}

export function rectsOverlap(a, b, slack = 0) {
  if (!a || !b) return false;
  return a.x < b.x + b.w - slack
    && a.x + a.w > b.x + slack
    && a.y < b.y + b.h - slack
    && a.y + a.h > b.y + slack;
}

export function rectContains(outer, inner, slack = 0.5) {
  if (!outer || !inner) return false;
  return inner.x >= outer.x - slack
    && inner.y >= outer.y - slack
    && inner.x + inner.w <= outer.x + outer.w + slack
    && inner.y + inner.h <= outer.y + outer.h + slack;
}

export function unionRects(rects = []) {
  const live = rects.filter(rect => rect && Number.isFinite(rect.x));
  if (!live.length) return { x: 0, y: 0, w: 0, h: 0 };
  const x = Math.min(...live.map(rect => rect.x));
  const y = Math.min(...live.map(rect => rect.y));
  const right = Math.max(...live.map(rect => rect.x + rect.w));
  const top = Math.max(...live.map(rect => rect.y + rect.h));
  return { x, y, w: right - x, h: top - y };
}

function cloneRect(rect) {
  return { x: rect.x, y: rect.y, w: rect.w, h: rect.h };
}

function resolvePlacement(kind, orientation, headerPlacement, collapsed) {
  if (headerPlacement && HEADER_PLACEMENTS.includes(headerPlacement)) return headerPlacement;
  const metrics = DEFAULT_REGION_METRICS[collapsedKind(kind, collapsed)] || DEFAULT_REGION_METRICS.lane;
  const place = metrics.headerPlacement;
  if (place && typeof place === 'object') {
    return orientation === 'vertical' ? place.vertical : place.horizontal;
  }
  return place || 'top-bar';
}

function collapsedKind(kind, collapsed) {
  if (!collapsed) return kind;
  if (kind === 'pool') return 'collapsedPool';
  if (kind === 'lane') return 'collapsedLane';
  if (kind === 'container') return 'collapsedContainer';
  return kind;
}

function metricsFor(kind, collapsed) {
  const key = collapsedKind(kind, collapsed);
  const over = styleOverrides[key] || styleOverrides[kind] || {};
  return { ...(DEFAULT_REGION_METRICS[key] || DEFAULT_REGION_METRICS.lane), ...over };
}

/**
 * Shared geometry contract for a labelled region.
 * `outer` uses the min-corner convention { x, y, w, h }.
 * `yUp` is true in graph space (visual top is y+h) and false in viewport space.
 * Returns headerRect, contentRect (disjoint from headerRect), labelAnchor,
 * and summaryAnchor for collapsed bands.
 */
export function regionGeometry({
  outer,
  orientation = 'horizontal',
  headerPlacement,
  collapsed = false,
  kind = 'lane',
  yUp = false,
  headerSize,
  pad,
  wrong = WRONG,
} = {}) {
  if (!outer || !Number.isFinite(outer.x)) {
    return {
      outer: { x: 0, y: 0, w: 0, h: 0 },
      headerRect: { x: 0, y: 0, w: 0, h: 0 },
      contentRect: { x: 0, y: 0, w: 0, h: 0 },
      labelAnchor: { x: 0, y: 0 },
      summaryAnchor: { x: 0, y: 0 },
      headerPlacement: 'none',
      collapsed: !!collapsed,
      kind,
    };
  }
  const box = cloneRect(outer);
  const metrics = metricsFor(kind, collapsed);
  const placement = resolvePlacement(kind, orientation, headerPlacement, collapsed);
  const inset = Number.isFinite(pad) ? pad : (metrics.pad || 0);

  if (wrong) {
    // Wrong build: header covers the whole region so content and labels collide.
    return {
      outer: box,
      headerRect: cloneRect(box),
      contentRect: cloneRect(box),
      labelAnchor: { x: box.x + box.w / 2, y: box.y + box.h / 2 },
      summaryAnchor: { x: box.x + box.w / 2, y: box.y + box.h / 2 },
      headerPlacement: placement,
      collapsed: !!collapsed,
      kind,
      orientation,
      yUp: !!yUp,
    };
  }

  if (collapsed) {
    const headerH = Math.min(box.h, Math.max(22, headerSize || metrics.topBar || 36));
    const headerRect = yUp
      ? { x: box.x, y: box.y + box.h - headerH, w: box.w, h: headerH }
      : { x: box.x, y: box.y, w: box.w, h: headerH };
    // Unified collapsed pill: the caption owns the band. The summary anchor sits
    // at the trailing edge so rewired links attach without covering the label.
    const contentRect = orientation === 'vertical'
      ? { x: box.x + inset, y: box.y + inset, w: Math.max(8, box.w - inset * 2), h: Math.max(8, box.h - headerH - inset * 2) }
      : { x: box.x + Math.min(box.w * 0.55, box.w - 48), y: box.y + inset, w: Math.max(8, box.w * 0.4), h: Math.max(8, box.h - inset * 2) };
    const labelAnchor = {
      x: box.x + 10,
      y: yUp ? box.y + box.h - headerH / 2 : box.y + headerH / 2,
    };
    const summaryAnchor = orientation === 'vertical'
      ? { x: box.x + box.w / 2, y: yUp ? box.y + Math.max(inset, (box.h - headerH) / 2) : box.y + headerH + Math.max(inset, (box.h - headerH) / 2) }
      : { x: box.x + box.w - 28, y: box.y + box.h / 2 };
    return {
      outer: box,
      headerRect,
      contentRect,
      labelAnchor,
      summaryAnchor,
      headerPlacement: 'top-bar',
      collapsed: true,
      kind,
      orientation,
      yUp: !!yUp,
    };
  }

  let headerRect;
  let contentRect;
  if (placement === 'left-rail') {
    const rail = Math.min(box.w, Math.max(28, headerSize || metrics.leftRail || 56));
    headerRect = { x: box.x, y: box.y, w: rail, h: box.h };
    contentRect = {
      x: box.x + rail + inset,
      y: box.y + inset,
      w: Math.max(8, box.w - rail - inset * 2),
      h: Math.max(8, box.h - inset * 2),
    };
  } else if (placement === 'top-left-chip') {
    const chip = Math.min(box.h, Math.max(14, headerSize || metrics.chip || 18));
    headerRect = yUp
      ? { x: box.x, y: box.y + box.h - chip, w: box.w, h: chip }
      : { x: box.x, y: box.y, w: box.w, h: chip };
    contentRect = yUp
      ? { x: box.x + inset, y: box.y + inset, w: Math.max(8, box.w - inset * 2), h: Math.max(8, box.h - chip - inset) }
      : { x: box.x + inset, y: box.y + chip, w: Math.max(8, box.w - inset * 2), h: Math.max(8, box.h - chip - inset) };
  } else if (placement === 'none') {
    headerRect = { x: box.x, y: box.y, w: 0, h: 0 };
    contentRect = {
      x: box.x + inset,
      y: box.y + inset,
      w: Math.max(8, box.w - inset * 2),
      h: Math.max(8, box.h - inset * 2),
    };
  } else {
    const bar = Math.min(box.h, Math.max(18, headerSize || metrics.topBar || 28));
    headerRect = yUp
      ? { x: box.x, y: box.y + box.h - bar, w: box.w, h: bar }
      : { x: box.x, y: box.y, w: box.w, h: bar };
    contentRect = yUp
      ? { x: box.x + inset, y: box.y + inset, w: Math.max(8, box.w - inset * 2), h: Math.max(8, box.h - bar - inset) }
      : { x: box.x + inset, y: box.y + bar, w: Math.max(8, box.w - inset * 2), h: Math.max(8, box.h - bar - inset) };
  }

  const labelAnchor = placement === 'left-rail'
    ? { x: headerRect.x + headerRect.w / 2, y: headerRect.y + headerRect.h / 2 }
    : { x: headerRect.x + 8, y: headerRect.y + headerRect.h / 2 };

  return {
    outer: box,
    headerRect,
    contentRect,
    labelAnchor,
    summaryAnchor: { x: contentRect.x + contentRect.w / 2, y: contentRect.y + contentRect.h / 2 },
    headerPlacement: placement,
    collapsed: false,
    kind,
    orientation,
    yUp: !!yUp,
  };
}

export function attachRegionGeometry(region, options = {}) {
  const geometry = regionGeometry({
    outer: { x: region.x, y: region.y, w: region.w, h: region.h },
    orientation: options.orientation || region.orientation || 'horizontal',
    headerPlacement: options.headerPlacement || region.headerPlacement,
    collapsed: options.collapsed ?? region.collapsed,
    kind: options.kind || region.kind || 'lane',
    yUp: options.yUp ?? region.yUp ?? false,
    headerSize: options.headerSize,
    pad: options.pad,
    wrong: options.wrong,
  });
  return { ...region, ...geometry, geometry };
}

function defaultFormat(kind, data = {}, options = {}) {
  const spec = getLayoutLabeler(kind) || {};
  const mark = data.collapsed ? '+' : '−';
  const name = data.name || data.label || data.key || '';
  const count = data.count ?? data.childCount ?? 0;
  const hidden = data.hiddenCount ?? data.hidden ?? count;
  const subtitle = data.subtitle || data.property || '';
  const badge = data.badge || data.prefix || '';
  const template = options.template || spec.template || (
    kind.startsWith('collapsed')
      ? '{mark} {name} · {hidden} hidden'
      : '{mark} {name} · {count}'
  );
  let text = String(template)
    .replaceAll('{mark}', mark)
    .replaceAll('{name}', name)
    .replaceAll('{count}', String(count))
    .replaceAll('{hidden}', String(hidden))
    .replaceAll('{subtitle}', subtitle)
    .replaceAll('{badge}', badge)
    .replaceAll('{prefix}', badge);
  if (subtitle && !String(template).includes('{subtitle}')) text = `${text} · ${subtitle}`;
  if (badge && !String(template).includes('{badge}') && !String(template).includes('{prefix}')) {
    text = `${badge} ${text}`;
  }
  const truncate = options.truncate ?? spec.truncate ?? 48;
  if (truncate > 0 && text.length > truncate) text = `${text.slice(0, Math.max(1, truncate - 1))}…`;
  return text;
}

function builtinSpec(kind) {
  return {
    kind,
    template: kind.startsWith('collapsed') ? '{mark} {name} · {hidden} hidden' : '{mark} {name} · {count}',
    truncate: 48,
    wrap: false,
    colors: {
      light: { ...THEME_COLORS.light },
      dark: { ...THEME_COLORS.dark },
    },
    format: (data, options) => defaultFormat(kind, data, options),
  };
}

function installDefaults() {
  if (labelers.size) return;
  for (const kind of LAYOUT_LABEL_KINDS) labelers.set(kind, builtinSpec(kind));
}

installDefaults();

/**
 * Register or replace a layout labeler. `kind` may be a built-in name or a
 * custom grouped-layout kind. Returns the stored spec.
 */
export function registerLayoutLabeler(kind, spec = {}) {
  installDefaults();
  const key = String(kind || '').trim();
  if (!key) throw new Error('layout labeler kind is required');
  const prev = labelers.get(key) || builtinSpec(key);
  const next = {
    ...prev,
    ...spec,
    kind: key,
    colors: {
      light: { ...(prev.colors?.light || THEME_COLORS.light), ...(spec.colors?.light || {}) },
      dark: { ...(prev.colors?.dark || THEME_COLORS.dark), ...(spec.colors?.dark || {}) },
    },
    format: typeof spec.format === 'function' ? spec.format : (spec.format === null ? prev.format : prev.format),
  };
  if (typeof spec.format === 'function') next.format = spec.format;
  labelers.set(key, next);
  return next;
}

export function getLayoutLabeler(kind) {
  installDefaults();
  return labelers.get(kind) || null;
}

export function listLayoutLabelers() {
  installDefaults();
  return [...labelers.keys()];
}

export function resetLayoutLabelers() {
  labelers.clear();
  styleOverrides = {};
  installDefaults();
}

/**
 * Apply style JSON or a programmatic hook. Accepts `{ layoutLabels: { pool: {...} } }`
 * or a bare map of kind -> spec. Custom kinds are registered automatically.
 */
export function applyLayoutLabelOverrides(styleOrConfig = {}) {
  const block = styleOrConfig?.layoutLabels && typeof styleOrConfig.layoutLabels === 'object'
    ? styleOrConfig.layoutLabels
    : styleOrConfig;
  if (!block || typeof block !== 'object' || Array.isArray(block)) return listLayoutLabelers();
  styleOverrides = {};
  for (const [kind, spec] of Object.entries(block)) {
    if (!spec || typeof spec !== 'object') continue;
    registerLayoutLabeler(kind, spec);
    styleOverrides[kind] = spec;
  }
  return listLayoutLabelers();
}

export function layoutLabelColors(kind, theme = 'light') {
  const spec = getLayoutLabeler(kind) || builtinSpec(kind);
  const palette = theme === 'dark' ? spec.colors?.dark : spec.colors?.light;
  return { ...(theme === 'dark' ? THEME_COLORS.dark : THEME_COLORS.light), ...(palette || {}) };
}

export function formatLayoutLabel(kind, data = {}, options = {}) {
  const resolved = collapsedKind(kind, data.collapsed);
  const spec = getLayoutLabeler(resolved) || getLayoutLabeler(kind) || builtinSpec(resolved);
  const formatter = typeof options.format === 'function'
    ? options.format
    : (typeof spec.format === 'function' ? spec.format : (d, o) => defaultFormat(resolved, d, o));
  return formatter({ ...data, collapsed: data.collapsed || resolved.startsWith('collapsed') }, { ...spec, ...options });
}

export function headerAvoidBoxes(regions = []) {
  return regions
    .map(region => region?.headerRect || region?.geometry?.headerRect)
    .filter(rect => rect && rect.w > 0 && rect.h > 0);
}

/**
 * Spread overlapping captions. Each item is `{ id, box, priority }`.
 * Obstacles (headers, cards) stay fixed. Returns a map of id -> box.
 */
export function deoverlapLayoutLabels(items = [], obstacles = [], { pad = 3, step = 12, limit = 48, wrong = WRONG } = {}) {
  const placed = obstacles.filter(box => box && Number.isFinite(box.x)).map(cloneRect);
  const out = new Map();
  const ranked = [...items].sort((a, b) => (b.priority || 0) - (a.priority || 0) || String(a.id).localeCompare(String(b.id)));
  const hits = (candidate, others) => others.some(other => rectsOverlap(
    { x: candidate.x - pad, y: candidate.y - pad, w: candidate.w + pad * 2, h: candidate.h + pad * 2 },
    other,
  ));
  for (const item of ranked) {
    let box = cloneRect(item.box);
    if (!wrong && hits(box, placed)) {
      let found = null;
      for (let ring = 1; ring <= limit && !found; ring += 1) {
        const reach = ring * step;
        const candidates = [
          { ...box, y: box.y + reach },
          { ...box, y: box.y - reach },
          { ...box, x: box.x + reach },
          { ...box, x: box.x - reach },
          { ...box, x: box.x + reach, y: box.y + reach },
          { ...box, x: box.x - reach, y: box.y + reach },
          { ...box, x: box.x + reach, y: box.y - reach },
          { ...box, x: box.x - reach, y: box.y - reach },
        ];
        found = candidates.find(candidate => !hits(candidate, placed)) || null;
      }
      if (found) box = found;
    }
    out.set(item.id, box);
    placed.push(box);
  }
  return out;
}

/** Graph-space container inflate: header sits on the visual top (max y when yUp). */
export function inflateContainerBox(box, pad, header, { yUp = false } = {}) {
  if (!box) return null;
  if (WRONG) {
    return { x: box.x, y: box.y, w: box.w, h: box.h };
  }
  if (yUp) {
    return {
      x: box.x - pad,
      y: box.y - pad,
      w: box.w + pad * 2,
      h: box.h + pad * 2 + header,
    };
  }
  return {
    x: box.x - pad,
    y: box.y - pad - header,
    w: box.w + pad * 2,
    h: box.h + pad * 2 + header,
  };
}

export function contentFits(contentRect, boxes = [], slack = 0.5) {
  return boxes.every(box => rectContains(contentRect, box, slack));
}

export { WRONG as LAYOUT_LABELS_WRONG };
