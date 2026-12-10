// Layer catalog, search, badges, and saved-view / URL resolution (PR A) plus batch 1 and batch 2 OSINT rows (PR B).
// External rows start off. The browser asks the loopback proxy by layer id; this file has no upstream URL.
// STREAMGRAPH_LAYERS=broken is the deliberately wrong build used by test/wrong-layers.test.js:
// globe is dropped after a style change, a disabled external row contacts the network on load,
// and the projection choice is dropped from saved views and the URL.
import { OSINT_LAYERS, blankOsintState, freshnessLabel, runPageLoad } from './osint.js';

export const GROUP_ORDER = ['streamgraph', 'public-osint', 'reference'];
export const GROUP_LABEL = { streamgraph: 'StreamGraph', 'public-osint': 'Public OSINT', reference: 'Reference' };
export const GLOBE_LOSS_NOTICE = '3D globe was turned off because the graphics context was lost. Using the flat map.';
export const NO_WEBGL_TIP = '3D globe needs WebGL, which this browser did not provide. The flat map stays available.';

export function brokenLayers() {
  return globalThis.process?.env?.STREAMGRAPH_LAYERS === 'broken';
}

export const LAYER_CATALOG = [
  { id: 'sg.points', group: 'streamgraph', label: 'Points', keywords: ['node', 'circle', 'symbol', 'halo'], kind: 'toggle', control: 'map-points', mapLayers: ['sg-nodes', 'sg-nodes-sym', 'sg-nodes-halo'], defaultOn: true, source: 'StreamGraph graph', license: 'StreamGraph graph data', attribution: '', origin: 'own', stateKey: 'points' },
  { id: 'sg.links', group: 'streamgraph', label: 'Links (arcs)', keywords: ['link', 'arc', 'line', 'dashed'], kind: 'toggle', control: 'map-links', mapLayers: ['sg-links', 'sg-links-dashed'], defaultOn: true, source: 'StreamGraph graph', license: 'StreamGraph graph data', attribution: '', origin: 'own', stateKey: 'links' },
  { id: 'sg.cluster', group: 'streamgraph', label: 'Cluster', keywords: ['cluster', 'group', 'nearby'], kind: 'toggle', control: 'map-cluster', mapLayers: ['sg-cl-circle', 'sg-cl-count', 'sg-cl-point'], defaultOn: false, source: 'StreamGraph graph', license: 'StreamGraph graph data', attribution: '', origin: 'own', stateKey: 'cluster' },
  { id: 'sg.grid', group: 'streamgraph', label: 'Grid', keywords: ['h3', 'mgrs', 'hex', 'cell', 'resolution'], kind: 'choice', control: 'map-grid', choices: [{ value: 'none', label: 'none' }, { value: 'h3', label: 'H3 hexagons' }, { value: 'mgrs', label: 'MGRS squares' }], mapLayers: ['sg-grid-fill', 'sg-grid-line'], defaultOn: 'none', source: 'StreamGraph graph', license: 'H3 (Apache-2.0); MGRS (MIT)', attribution: '', origin: 'own', stateKey: 'grid' },
  { id: 'sg.heat', group: 'streamgraph', label: 'Stream heat (Flink, H3)', keywords: ['heat', 'flink', 'stream'], kind: 'toggle', control: 'map-heat', mapLayers: ['sg-grid-fill', 'sg-grid-line'], defaultOn: false, source: 'Flink stream geo', license: 'StreamGraph stream', attribution: '', origin: 'own', stateKey: 'heat', requires: 'streamGeo' },
  { id: 'sg.fit', group: 'streamgraph', label: 'Fit', keywords: ['fit', 'zoom', 'bounds'], kind: 'action', control: 'map-fit', mapLayers: [], defaultOn: false, source: 'StreamGraph graph', license: 'StreamGraph graph data', attribution: '', origin: 'own' },
  ...OSINT_LAYERS.map(layer => ({
    id: layer.id, group: 'public-osint', label: layer.label, keywords: layer.keywords, kind: 'toggle', control: layer.control,
    mapLayers: layer.geometry === 'polygon' ? [`osint-${layer.id.slice(6)}-fill`, `osint-${layer.id.slice(6)}-line`] : (layer.geometry === 'point' ? [`osint-${layer.id.slice(6)}-point`] : []),
    defaultOn: false, source: layer.provider, license: layer.license, attribution: layer.attribution, origin: 'external', geometry: layer.geometry, refreshMs: layer.refreshMs, marking: layer.marking,
  })),
  { id: 'ref.basemap', group: 'reference', label: 'Basemap', keywords: ['basemap', 'style', 'offline', 'online', 'natural earth', 'osm'], kind: 'choice', control: 'map-basemap', choices: [{ value: 'auto', label: 'auto (online, offline fallback)' }, { value: 'online', label: 'online (OpenFreeMap / OSM)' }, { value: 'offline', label: 'offline (Natural Earth)' }], mapLayers: [], defaultOn: 'auto', source: 'OpenFreeMap / OpenStreetMap, or Natural Earth', license: 'Online: OpenStreetMap contributors. Offline: Natural Earth, public domain.', attribution: 'Natural Earth; OpenStreetMap', origin: 'own', stateKey: 'basemap' },
  { id: 'ref.ports', group: 'reference', label: 'Ports (NGA World Port Index)', keywords: ['port', 'nga', 'harbor', 'harbour'], kind: 'toggle', control: 'map-ports', mapLayers: [], defaultOn: false, source: 'NGA World Port Index', license: 'U.S. government public data', attribution: 'NGA World Port Index', origin: 'own', stateKey: 'ports', requires: 'portsDataset' },
];

export const CATALOG_BY_ID = new Map(LAYER_CATALOG.map(entry => [entry.id, entry]));

export function entryAvailable(entry, { streamGeo = false, portsLoaded = false } = {}) {
  if (entry.requires === 'streamGeo') return !!streamGeo;
  if (entry.requires === 'portsDataset') return !!portsLoaded;
  return true;
}

export function controlKind(entry) {
  switch (entry.kind) {
    case 'toggle': return 'checkbox';
    case 'choice': return 'select';
    case 'action': return 'button';
    case 'note': return 'text';
    default: {
      const neverKind = entry.kind;
      throw new Error(`unknown layer kind ${String(neverKind)}`);
    }
  }
}

export function rowHaystack(entry) {
  return [entry.label, ...(entry.keywords || []), entry.source || '', GROUP_LABEL[entry.group] || ''].join(' ').toLowerCase();
}

export function rowMatches(entry, query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return true;
  return rowHaystack(entry).includes(q);
}

export function layerTooltip(entry) {
  const parts = [`Source: ${entry.source}`, `License: ${entry.license}`];
  if (entry.attribution) parts.push(`Attribution: ${entry.attribution}`);
  return `${parts.map(part => part.replace(/\.+$/, '')).join('. ')}.`;
}

export function decorateRow(entry) {
  return { title: layerTooltip(entry), search: rowHaystack(entry), external: entry.origin === 'external', controlType: controlKind(entry) };
}

export function isLayerOn(entry, state) {
  if (entry?.origin === 'external' && entry.kind === 'toggle') return state?.osint?.[entry.id] === true;
  switch (entry.kind) {
    case 'toggle': return !!state?.[entry.stateKey];
    case 'choice':
      if (entry.id === 'sg.grid') return (state?.grid?.kind || 'none') !== 'none';
      if (entry.id === 'ref.basemap') return true;
      return false;
    case 'action':
    case 'note':
      return false;
    default: {
      const neverKind = entry.kind;
      throw new Error(`unknown layer kind ${String(neverKind)}`);
    }
  }
}

export function groupOnCount(groupId, state, opts = {}) {
  return LAYER_CATALOG.filter(entry => entry.group === groupId && entryAvailable(entry, opts) && isLayerOn(entry, state)).length;
}

export function freshnessBadge(entry, opts = {}) {
  if (!entry || entry.kind === 'note' || entry.kind === 'action') return null;
  if (entry.origin === 'own') return opts.live ? 'live' : null;
  if (entry.origin !== 'external') return null;
  return freshnessLabel({
    on: opts.on === true,
    enabled: opts.enabled !== false,
    fetchedAt: opts.fetchedAt ?? null,
    ttlMs: opts.ttlMs ?? entry.refreshMs ?? 0,
    stale: !!opts.stale,
    error: opts.error || null,
    now: opts.now ?? Date.now(),
  });
}

/** Count text for a row. Hidden (null) when the layer is off or the count is unknown. */
export function countBadge({ entry, on, count, truncated = false }) {
  if (!entry || entry.kind === 'note' || entry.kind === 'action') return null;
  if (!on) return null;
  if (count == null || !Number.isFinite(Number(count))) return null;
  return truncated ? `${count} truncated` : String(count);
}

export function drawnCount(entry, stats) {
  if (!entry || !stats) return null;
  if (entry.id === 'sg.points') return stats.points;
  if (entry.id === 'sg.links') return stats.links;
  if (entry.id === 'sg.grid') return stats.grid?.kind && stats.grid.kind !== 'none' ? stats.cells : null;
  if (entry.id === 'sg.heat') return stats.heatCells ?? null;
  if (entry.id === 'sg.cluster') return stats.clusters ?? null;
  return null;
}

export function defaultLayerState() {
  return { points: true, links: true, cluster: false, heat: false, ports: false, grid: { kind: 'none', resolution: 3 }, basemap: 'auto', projection: 'flat', live: false, externalEnabled: true, osint: blankOsintState() };
}

/** Panel model used by the Layers block. Search hides rows; it does not change collapse. */
export function panelModel({ query = '', collapsed = {}, state = defaultLayerState(), streamGeo = false, portsLoaded = false } = {}) {
  const opts = { streamGeo, portsLoaded };
  const rows = LAYER_CATALOG.filter(entry => entryAvailable(entry, opts)).map(entry => {
    const on = isLayerOn(entry, state);
    const externalStatus = entry.origin === 'external' ? state.osintStatus?.[entry.id] : null;
    const ownCount = entry.id === 'sg.points' ? state.drawnPoints : entry.id === 'sg.links' ? state.drawnLinks : entry.id === 'sg.grid' ? state.drawnCells : entry.id === 'sg.cluster' ? state.drawnClusters : entry.id === 'sg.heat' ? state.drawnHeat : null;
    return { ...entry, hidden: !rowMatches(entry, query), on, tooltip: layerTooltip(entry), controlType: controlKind(entry), external: entry.origin === 'external', freshness: freshnessBadge(entry, { live: !!state.live, on, enabled: state.externalEnabled !== false, fetchedAt: externalStatus?.fetchedAt ?? null, ttlMs: entry.refreshMs, stale: !!externalStatus?.stale, error: externalStatus?.error || null, now: state.now }), countText: countBadge({ entry, on, count: entry.origin === 'external' ? externalStatus?.count : ownCount, truncated: !!externalStatus?.truncated }) };
  });
  const filtering = String(query || '').trim() !== '';
  const groups = GROUP_ORDER.map(id => {
    const mine = rows.filter(row => row.group === id);
    const visible = mine.filter(row => !row.hidden);
    return { id, label: GROUP_LABEL[id], hidden: visible.length === 0, expanded: collapsed[id] !== true, onCount: mine.filter(row => row.on).length, rows: filtering ? visible : mine };
  }).filter(group => !group.hidden);
  return { groups, rows, query, collapsed: { ...collapsed } };
}

export function toggleLayer(state, id, on) {
  const entry = CATALOG_BY_ID.get(id);
  if (!entry || entry.kind !== 'toggle') return { ...state };
  if (entry.origin === 'external') return { ...state, osint: { ...blankOsintState(), ...state.osint, [entry.id]: !!on } };
  return { ...state, [entry.stateKey]: !!on };
}

/** Toggling visibility returns the same graph, selection, and filters objects. */
export function applyVisibilityToggle(snapshot, id, on) {
  return { state: toggleLayer(snapshot.state, id, on), graph: snapshot.graph, selection: snapshot.selection, filters: snapshot.filters };
}

function warnUnknown(warnings, id) {
  warnings.push(`map.layers: unknown layer ${id}`);
}

/** Keep known layer tokens. Unknown ids are dropped and named in warnings. Absent input stays absent. */
export function sanitizeSavedLayers(layers, warnings = []) {
  if (layers == null) return null;
  const tokens = Array.isArray(layers) ? layers : (typeof layers === 'string' ? layers.split(',') : null);
  if (!tokens) { warnings.push('map.layers ignored'); return null; }
  const kept = [];
  for (const token of tokens) {
    if (typeof token !== 'string') { warnUnknown(warnings, String(token)); continue; }
    const part = token.trim();
    if (!part) continue;
    const eq = part.indexOf('=');
    const id = (eq === -1 ? part : part.slice(0, eq)).trim();
    const value = eq === -1 ? null : part.slice(eq + 1).trim();
    const entry = CATALOG_BY_ID.get(id);
    if (!entry || entry.kind === 'note' || entry.kind === 'action') { warnUnknown(warnings, id); continue; }
    if (entry.kind === 'choice') {
      if (!entry.choices.some(choice => choice.value === value)) { warnUnknown(warnings, id); continue; }
      kept.push(`${id}=${value}`);
    } else if (entry.kind === 'toggle') kept.push(id);
    else warnUnknown(warnings, id);
  }
  return kept;
}

function applyLayerTokens(state, tokens) {
  state.points = false; state.links = false; state.cluster = false; state.heat = false; state.ports = false;
  state.osint = blankOsintState();
  state.grid = { ...state.grid, kind: 'none' };
  state.basemap = 'auto';
  for (const token of tokens) {
    const eq = token.indexOf('=');
    const id = eq === -1 ? token : token.slice(0, eq);
    const value = eq === -1 ? null : token.slice(eq + 1);
    if (id === 'sg.points') state.points = true;
    else if (id === 'sg.links') state.links = true;
    else if (id === 'sg.cluster') state.cluster = true;
    else if (id === 'sg.heat') state.heat = true;
    else if (id === 'ref.ports') state.ports = true;
    else if (id === 'sg.grid' && value) state.grid = { ...state.grid, kind: value };
    else if (id === 'ref.basemap' && value) state.basemap = value;
    else if (Object.prototype.hasOwnProperty.call(state.osint, id)) state.osint[id] = true;
  }
  return state;
}

export function encodeLayers(state) {
  const parts = [];
  if (state.points) parts.push('sg.points');
  if (state.links) parts.push('sg.links');
  if (state.cluster) parts.push('sg.cluster');
  if (state.heat) parts.push('sg.heat');
  if (state.ports) parts.push('ref.ports');
  for (const layer of OSINT_LAYERS) if (state.osint?.[layer.id]) parts.push(layer.id);
  parts.push(`sg.grid=${state.grid?.kind || 'none'}`);
  parts.push(`ref.basemap=${state.basemap || 'auto'}`);
  return parts.join(',');
}

export function captureMapBlock(state, extra = {}) {
  const block = {
    mode: extra.mode || 'graph',
    camera: extra.camera || null,
    grid: { kind: state.grid?.kind || 'none', resolution: state.grid?.resolution ?? 3 },
    heat: !!state.heat,
    links: state.links !== false,
    points: state.points !== false,
    cluster: !!state.cluster,
    basemap: state.basemap || null,
    layers: encodeLayers(state).split(',').filter(Boolean),
  };
  if (!brokenLayers()) block.projection = state.projection === 'globe' ? 'globe' : 'flat';
  return block;
}

export function urlLayerInput(params) {
  const layers = params?.get ? params.get('layers') : params?.layers;
  const proj = params?.get ? params.get('proj') : params?.proj;
  return { hasLayers: layers != null, layers: layers == null ? undefined : String(layers), proj: proj == null || proj === '' ? undefined : String(proj) };
}

/**
 * Precedence: URL param, then saved view, then defaults.
 * Inside a saved view the existing map fields (points, links, cluster, grid, heat, basemap) win over `layers`.
 * The broken build always returns flat, so a saved or URL globe choice is lost.
 */
export function resolveMapPersistence({ saved = null, url = {}, webgl = true, warnings = [] } = {}) {
  const state = defaultLayerState();
  let projection = 'flat';
  if (saved && typeof saved === 'object') {
    const fromList = sanitizeSavedLayers(saved.layers, warnings);
    if (fromList) applyLayerTokens(state, fromList);
    if ('points' in saved) state.points = saved.points !== false;
    if ('links' in saved) state.links = saved.links !== false;
    if ('cluster' in saved) state.cluster = saved.cluster === true;
    if ('heat' in saved) state.heat = saved.heat === true;
    if ('ports' in saved) state.ports = saved.ports === true;
    if (saved.grid && typeof saved.grid === 'object') {
      const kind = ['none', 'h3', 'mgrs'].includes(saved.grid.kind) ? saved.grid.kind : state.grid.kind;
      const resolution = Number.isFinite(saved.grid.resolution) ? saved.grid.resolution : state.grid.resolution;
      state.grid = { kind, resolution };
    }
    if (['auto', 'online', 'offline'].includes(saved.basemap)) state.basemap = saved.basemap;
    if (saved.projection === 'flat' || saved.projection === 'globe') projection = saved.projection;
    else if (saved.projection != null) warnings.push(`map.projection ${saved.projection} ignored`);
  }
  if (url.hasLayers) {
    const resolution = state.grid.resolution;
    const list = sanitizeSavedLayers(url.layers, warnings) || [];
    applyLayerTokens(state, list);
    state.grid = { ...state.grid, resolution };
  }
  if (url.proj != null && url.proj !== '') {
    if (url.proj === 'flat' || url.proj === 'globe') projection = url.proj;
    else warnings.push(`proj ${url.proj} ignored`);
  }
  if (projection === 'globe' && webgl === false) {
    projection = 'flat';
    warnings.push('proj=globe ignored because WebGL is unavailable');
  }
  if (brokenLayers()) projection = 'flat';
  state.projection = projection;
  return { ...state, projection, warnings };
}

export function writeLayerUrl(href, state) {
  const url = new URL(href, 'http://127.0.0.1');
  url.searchParams.set('layers', encodeLayers(state));
  if (brokenLayers()) url.searchParams.delete('proj');
  else url.searchParams.set('proj', state.projection === 'globe' ? 'globe' : 'flat');
  return url;
}

/** MapLibre projection name to put back after a style load. The broken build drops globe here. */
export function projectionTypeAfterStyleLoad(projection) {
  if (brokenLayers()) return 'mercator';
  return projection === 'globe' ? 'globe' : 'mercator';
}

export function globeSwitch({ webgl, projection = 'flat' } = {}) {
  if (!webgl) return { disabled: true, projection: 'flat', title: NO_WEBGL_TIP, pressed: false };
  const globe = projection === 'globe';
  return { disabled: false, projection: globe ? 'globe' : 'flat', title: globe ? 'Globe projection is on' : 'Show the map on a globe', pressed: globe };
}

export function contextLossNotice() {
  return { message: GLOBE_LOSS_NOTICE, blocking: false, dismissible: true };
}

export function detectWebGL(doc = globalThis.document) {
  try {
    const canvas = doc?.createElement?.('canvas');
    if (!canvas?.getContext) return false;
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
  } catch { return false; }
}

const outboundAttempts = [];
export function resetOutboundLog() { outboundAttempts.length = 0; }
export function outboundLogSnapshot() { return outboundAttempts.slice(); }

/**
 * Page-load hook for external rows. PR A has only a placeholder, which is off.
 * The correct build makes no request. The broken build fetches anyway.
 */
export async function loadDisabledExternalLayers({ fetchImpl, toggled } = {}) {
  const result = await runPageLoad({ fetchImpl, toggled });
  if (result.fetched) {
    for (const id of result.ids) outboundAttempts.push(`/api/explore/osint/${id}`);
  }
  return result;
}
