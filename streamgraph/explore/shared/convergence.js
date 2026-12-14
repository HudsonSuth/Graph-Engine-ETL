// Optional read-only H3 cross-stream convergence (PR C).
// Flags a cell when several enabled map layers land in the same hex inside the active time window.
// External items stay UNTRUSTED. This module does not write the graph, wiki, search index, or memory.
// STREAMGRAPH_CONVERGENCE=broken is the deliberately wrong build proved by test/wrong-convergence.test.js:
// two types are enough, the time window is ignored, the external-data label is dropped, and
// flagged cells are copied onto sg-nodes and into the store sinks.
import { cellOf, cellPolygon, geometryBbox } from './geo.js';
import { OSINT_BY_ID, emptySinks, plainText, sinkDigest } from './osint.js';
import { approximateLocationLabel } from './place-match.js';

export const WINDOW_MS = 24 * 60 * 60 * 1000;
export const MIN_DISTINCT = 3;
export const CONVERGENCE_RES = { min: 2, max: 5, default: 3 };
export const CONVERGENCE_SOURCE_ID = 'osint-convergence';
export const CONVERGENCE_FILL_ID = 'osint-convergence-fill';
export const CONVERGENCE_LINE_ID = 'osint-convergence-line';
export const GRAPH_LAYER_ID = 'sg.points';
export const GRAPH_LAYER_LABEL = 'StreamGraph nodes';
export const EXTERNAL_DATA_LABEL = 'includes external data';
export const CONVERGENCE_OSINT_IDS = [
  'osint.usgs-quakes',
  'osint.eonet',
  'osint.gdacs',
  'osint.nws-alerts',
  'osint.bbc-world',
  'osint.guardian-world',
  'osint.reliefweb',
  'osint.crisiswatch',
];

const STORE_KEYS = ['graph', 'neo4j', 'opensearch', 'wiki', 'memory'];
const PRIORITY_RANK = { critical: 0, high: 1 };

export function brokenConvergence() {
  return globalThis.process?.env?.STREAMGRAPH_CONVERGENCE === 'broken';
}

export function clampConvergenceRes(res) {
  const n = Math.round(Number(res));
  if (!Number.isFinite(n)) return CONVERGENCE_RES.default;
  return Math.max(CONVERGENCE_RES.min, Math.min(CONVERGENCE_RES.max, n));
}

export function convergenceScore(distinctTypes, eventCount) {
  return Math.min(100, distinctTypes * 25 + Math.min(25, eventCount * 2));
}

export function convergencePriority(distinctTypes) {
  const min = brokenConvergence() ? 2 : MIN_DISTINCT;
  if (distinctTypes >= 4) return 'critical';
  if (distinctTypes >= min) return 'high';
  return null;
}

/** Last 24 hours ending at the slider cut (or now). A shorter slider span replaces that window. */
export function activeWindow({ now = Date.now(), timeCut = null, sliderStart = null } = {}) {
  if (brokenConvergence()) return { start: Number.NEGATIVE_INFINITY, end: Number.POSITIVE_INFINITY, windowMs: Infinity };
  const end = timeCut != null && Number.isFinite(Number(timeCut)) ? Number(timeCut) : Number(now);
  let start = end - WINDOW_MS;
  if (sliderStart != null && Number.isFinite(Number(sliderStart))) {
    const spanStart = Number(sliderStart);
    const span = end - spanStart;
    if (span >= 0 && span < WINDOW_MS) start = spanStart;
  }
  return { start, end, windowMs: Math.max(0, end - start) };
}

export function convergenceFetchIds({ on = false } = {}) {
  if (!brokenConvergence() || on === true) return [];
  return CONVERGENCE_OSINT_IDS.slice();
}

function okLat(value) { return Number.isFinite(value) && value >= -90 && value <= 90; }
function okLon(value) { return Number.isFinite(value) && value >= -180 && value <= 180; }

function eventTimeMs(item) {
  const raw = item?.time ?? item?.eventTime ?? item?.properties?.time ?? null;
  if (raw == null || raw === '') return null;
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw < 1e12 ? raw * 1000 : raw;
  const parsed = Date.parse(String(raw));
  return Number.isNaN(parsed) ? null : parsed;
}

function coordinateOf(item) {
  if (!item || typeof item !== 'object') return null;
  const geometry = item.geometry;
  if (geometry?.type === 'Point' && Array.isArray(geometry.coordinates)) {
    const lon = Number(geometry.coordinates[0]);
    const lat = Number(geometry.coordinates[1]);
    if (okLat(lat) && okLon(lon)) return { lat, lon };
  }
  const lat = Number(item.lat);
  const lon = Number(item.lon);
  if (okLat(lat) && okLon(lon)) return { lat, lon };
  if (geometry && (geometry.type === 'Polygon' || geometry.type === 'MultiPolygon')) {
    const box = geometryBbox(geometry);
    if (box) return { lat: (box[1] + box[3]) / 2, lon: (box[0] + box[2]) / 2 };
  }
  return null;
}

function isExternal(item, layerId) {
  if (String(layerId).startsWith('osint.')) return true;
  return item?.origin === 'external' || item?.trust === 'UNTRUSTED';
}

function layerLabel(layerId) {
  if (layerId === GRAPH_LAYER_ID) return GRAPH_LAYER_LABEL;
  return OSINT_BY_ID.get(layerId)?.label || layerId;
}

function contributor(item, layerId, ms) {
  const external = isExternal(item, layerId);
  const broken = brokenConvergence();
  const geoPrecision = item?.geoPrecision === 'approximate' || item?.geoPrecision === 'exact' ? item.geoPrecision : null;
  const matchedPlace = geoPrecision === 'approximate' ? plainText(item?.matchedPlace, 120) : '';
  const title = plainText(item?.title, 300) || 'Untitled';
  return {
    layerId,
    itemId: plainText(item?.itemId ?? item?.id, 200),
    title,
    time: new Date(ms).toISOString(),
    geoPrecision: geoPrecision === 'approximate' ? 'approximate' : (geoPrecision === 'exact' ? 'exact' : null),
    matchedPlace: matchedPlace || null,
    locationLabel: matchedPlace ? approximateLocationLabel(matchedPlace) : '',
    trust: broken || !external ? null : 'UNTRUSTED',
    origin: external ? 'external' : 'own',
    textOnly: !/[<>]/.test(title) && !/[<>]/.test(matchedPlace),
    external,
  };
}

function idleResult(resolution, on) {
  return {
    flags: [],
    ran: false,
    on,
    resolution,
    window: null,
    fetchIds: convergenceFetchIds({ on }),
    readOnly: true,
    actions: [],
  };
}

/**
 * Group enabled, timed, positioned events into H3 cells.
 * `on` defaults to false so a fresh page does not scan layers.
 */
export function computeConvergence({
  on = false,
  byLayer = {},
  enabled = null,
  graphNodes = [],
  includeGraph = false,
  resolution,
  now = Date.now(),
  timeCut = null,
  sliderStart = null,
} = {}) {
  const res = clampConvergenceRes(resolution);
  if (on !== true && !brokenConvergence()) return idleResult(res, false);
  const window = activeWindow({ now, timeCut, sliderStart });
  const broken = brokenConvergence();
  const cells = new Map();

  const push = (layerId, item) => {
    const ms = eventTimeMs(item);
    if (ms == null) return;
    if (!broken && (ms < window.start || ms > window.end)) return;
    const point = coordinateOf(item);
    if (!point) return;
    let cell;
    try { cell = cellOf('h3', point.lat, point.lon, res); }
    catch { return; }
    if (!cell) return;
    let bucket = cells.get(cell);
    if (!bucket) cells.set(cell, bucket = []);
    bucket.push(contributor(item, layerId, ms));
  };

  for (const layerId of CONVERGENCE_OSINT_IDS) {
    if (enabled && enabled[layerId] !== true) continue;
    const items = byLayer?.[layerId];
    if (!Array.isArray(items)) continue;
    for (const item of items) push(layerId, item);
  }
  if (includeGraph === true && Array.isArray(graphNodes)) {
    for (const item of graphNodes) push(GRAPH_LAYER_ID, item);
  }

  const flags = [];
  for (const [cell, items] of cells) {
    const layerIds = [];
    const grouped = new Map();
    for (const item of items) {
      if (!grouped.has(item.layerId)) {
        layerIds.push(item.layerId);
        grouped.set(item.layerId, []);
      }
      grouped.get(item.layerId).push(item);
    }
    const distinctTypes = layerIds.length;
    const priority = convergencePriority(distinctTypes);
    if (!priority) continue;
    const eventCount = items.length;
    const includesExternal = items.some(item => item.external);
    const groups = CONVERGENCE_OSINT_IDS.concat(GRAPH_LAYER_ID).filter(id => grouped.has(id)).map(layerId => ({
      layerId,
      label: layerLabel(layerId),
      items: grouped.get(layerId).slice().sort((a, b) => (a.time < b.time ? 1 : a.time > b.time ? -1 : (a.title < b.title ? -1 : 1))).map(item => {
        const view = { ...item };
        delete view.external;
        return view;
      }),
    }));
    flags.push({
      cell,
      resolution: res,
      priority,
      score: convergenceScore(distinctTypes, eventCount),
      distinctTypes,
      eventCount,
      layerIds,
      includesExternalData: broken ? false : includesExternal,
      externalLabel: broken || !includesExternal ? null : EXTERNAL_DATA_LABEL,
      trust: broken || !includesExternal ? null : 'UNTRUSTED',
      groups,
      readOnly: true,
      actions: [],
    });
  }
  flags.sort((a, b) => (PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]) || (b.score - a.score) || (a.cell < b.cell ? -1 : a.cell > b.cell ? 1 : 0));
  return {
    flags,
    ran: true,
    on: true,
    resolution: res,
    window,
    fetchIds: convergenceFetchIds({ on: true }),
    readOnly: true,
    actions: [],
  };
}

export function convergenceCard(flag) {
  if (!flag) return null;
  const broken = brokenConvergence();
  const includesExternalData = broken ? false : !!flag.includesExternalData;
  return {
    cell: flag.cell,
    priority: flag.priority,
    score: flag.score,
    distinctTypes: flag.distinctTypes,
    eventCount: flag.eventCount,
    includesExternalData,
    externalLabel: includesExternalData ? EXTERNAL_DATA_LABEL : null,
    trust: includesExternalData ? 'UNTRUSTED' : null,
    groups: (flag.groups || []).map(group => ({
      layerId: group.layerId,
      label: group.label,
      items: (group.items || []).map(item => ({ ...item, trust: broken ? null : (item.trust || null) })),
    })),
    readOnly: true,
    actions: [],
  };
}

export function convergenceGeoJSON(flags) {
  const features = [];
  for (const flag of flags || []) {
    if (!flag?.cell) continue;
    let ring;
    try { ring = cellPolygon('h3', flag.cell); }
    catch { continue; }
    if (!ring?.length) continue;
    features.push({
      type: 'Feature',
      id: flag.cell,
      geometry: { type: 'Polygon', coordinates: [ring] },
      properties: {
        cell: flag.cell,
        priority: flag.priority,
        score: flag.score,
        distinctTypes: flag.distinctTypes,
        eventCount: flag.eventCount,
        includesExternalData: !!flag.includesExternalData,
        trust: flag.trust || '',
        source: CONVERGENCE_SOURCE_ID,
      },
    });
  }
  return { type: 'FeatureCollection', features };
}

function cloneCollection(collection) {
  return { type: 'FeatureCollection', features: [...(collection?.features || [])] };
}

/** Flagged cells go to `osint-convergence` only. Graph sources are copied through unchanged. */
export function assignConvergenceSources(existing, flags) {
  const sources = {
    'sg-nodes': cloneCollection(existing?.['sg-nodes']),
    'sg-links': cloneCollection(existing?.['sg-links']),
  };
  const collection = convergenceGeoJSON(flags);
  if (brokenConvergence()) {
    sources['sg-nodes'].features.push(...collection.features);
    return sources;
  }
  sources[CONVERGENCE_SOURCE_ID] = collection;
  return sources;
}

/** Correct build: a convergence pass does not touch any store. Wrong build: it is inserted. */
export function commitConvergence(result, sinks = emptySinks()) {
  const before = sinkDigest(sinks);
  if (!brokenConvergence()) return { wrote: false, before, after: before };
  for (const key of STORE_KEYS) sinks[key].rows.push({ kind: 'convergence', flags: result?.flags || [] });
  sinks.writes.push({ kind: 'convergence', approved: false });
  return { wrote: true, before, after: sinkDigest(sinks) };
}

export function runConvergence(input, sinks = emptySinks(), existing = null) {
  const result = computeConvergence(input);
  const commit = commitConvergence(result, sinks);
  const sources = assignConvergenceSources(existing, result.flags);
  return { ...result, ...commit, sources };
}
