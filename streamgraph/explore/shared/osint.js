// Keyless public OSINT (PR B batch 1, plus batch 2 list layers). Shared by the browser catalog and the loopback proxy.
// External items are UNTRUSTED. This module has no graph, wiki, search, or memory write.
// STREAMGRAPH_OSINT=broken is the deliberately wrong build proved by test/wrong-osint.test.js:
// items are copied into graph stores, a write runs without approval, a disabled layer is
// fetched on load, an arbitrary client URL is accepted, and features are mixed into sg-nodes.
import { approximateLocationLabel, matchPlace } from './place-match.js';
import { childText, childTexts, parseFeed, xmlRecords } from './rss.js';

export const TEXT_CAP = 300;
export const MAX_ITEMS = 2000;
export const DISABLED_MESSAGE = 'External layers are disabled in settings';
export const UNTRUSTED_LABEL = 'UNTRUSTED external data';

export const OSINT_LAYERS = [
  { id: 'osint.usgs-quakes', label: 'USGS earthquakes', control: 'osint-usgs-quakes', provider: 'USGS Earthquake Hazards', license: 'U.S. public domain', attribution: 'USGS Earthquake Hazards Program', geometry: 'point', refreshMs: 5 * 60 * 1000, format: 'geojson', keywords: ['osint', 'external', 'earthquake', 'quake', 'seismic', 'usgs'], marking: 'PUBLIC' },
  { id: 'osint.eonet', label: 'NASA EONET', control: 'osint-eonet', provider: 'NASA EONET', license: 'NASA open data', attribution: 'NASA Earth Observatory Natural Event Tracker', geometry: 'point', refreshMs: 15 * 60 * 1000, format: 'eonet', keywords: ['osint', 'external', 'nasa', 'eonet', 'wildfire', 'volcano', 'storm'], marking: 'PUBLIC' },
  { id: 'osint.gdacs', label: 'GDACS', control: 'osint-gdacs', provider: 'GDACS', license: 'GDACS terms; credit GDACS (United Nations and European Commission)', attribution: 'GDACS', geometry: 'point', refreshMs: 15 * 60 * 1000, format: 'gdacs', keywords: ['osint', 'external', 'gdacs', 'disaster', 'alert'], marking: 'PUBLIC' },
  { id: 'osint.nws-alerts', label: 'US National Weather Service alerts', control: 'osint-nws-alerts', provider: 'U.S. National Weather Service', license: 'U.S. public domain', attribution: 'U.S. National Weather Service', geometry: 'polygon', refreshMs: 5 * 60 * 1000, format: 'nws', keywords: ['osint', 'external', 'nws', 'weather', 'warning'], marking: 'PUBLIC' },
  { id: 'osint.bbc-world', label: 'BBC World', control: 'osint-bbc-world', provider: 'BBC World', license: 'BBC terms; headlines shown with publisher credit', attribution: 'BBC', geometry: 'point', refreshMs: 15 * 60 * 1000, format: 'rss', headlinesOnly: true, placeMatch: true, keywords: ['osint', 'external', 'bbc', 'news', 'headline', 'world'], marking: 'PUBLIC' },
  { id: 'osint.guardian-world', label: 'The Guardian World', control: 'osint-guardian-world', provider: 'The Guardian', license: 'Guardian terms; headlines shown with publisher credit', attribution: 'The Guardian', geometry: 'point', refreshMs: 15 * 60 * 1000, format: 'rss', headlinesOnly: true, placeMatch: true, keywords: ['osint', 'external', 'guardian', 'news', 'headline', 'world'], marking: 'PUBLIC' },
  { id: 'osint.cisa-kev', label: 'CISA Known Exploited Vulnerabilities', control: 'osint-cisa-kev', provider: 'CISA', license: 'U.S. government public data', attribution: 'CISA Known Exploited Vulnerabilities Catalog', geometry: 'none', refreshMs: 6 * 60 * 60 * 1000, format: 'kev', keywords: ['osint', 'external', 'cisa', 'kev', 'cve', 'vulnerability'], marking: 'PUBLIC' },
  { id: 'osint.cisa-advisories', label: 'CISA advisories', control: 'osint-cisa-advisories', provider: 'CISA', license: 'U.S. government public data', attribution: 'CISA cybersecurity advisories', geometry: 'none', refreshMs: 60 * 60 * 1000, format: 'rss', keywords: ['osint', 'external', 'cisa', 'advisory', 'cyber'], marking: 'PUBLIC' },
  { id: 'osint.swpc', label: 'NOAA Space Weather', control: 'osint-swpc', provider: 'NOAA Space Weather Prediction Center', license: 'U.S. public domain', attribution: 'NOAA Space Weather Prediction Center', geometry: 'none', refreshMs: 15 * 60 * 1000, format: 'swpc', keywords: ['osint', 'external', 'noaa', 'swpc', 'space weather', 'kp', 'geomagnetic', 'alert', 'condition'], marking: 'PUBLIC' },
  { id: 'osint.celestrak', label: 'CelesTrak', control: 'osint-celestrak', provider: 'CelesTrak', license: 'CelesTrak terms; cite CelesTrak', attribution: 'CelesTrak', geometry: 'none', refreshMs: 2 * 60 * 60 * 1000, format: 'celestrak', keywords: ['osint', 'external', 'celestrak', 'satellite', 'tle', 'norad', 'gp', 'station'], marking: 'PUBLIC' },
  { id: 'osint.ofac-sdn', label: 'OFAC sanctions', control: 'osint-ofac-sdn', provider: 'U.S. Treasury OFAC', license: 'U.S. government public domain', attribution: 'OFAC Specially Designated Nationals list', geometry: 'none', refreshMs: 24 * 60 * 60 * 1000, format: 'ofac', keywords: ['osint', 'external', 'ofac', 'sdn', 'sanctions', 'treasury'], marking: 'PUBLIC' },
  { id: 'osint.reliefweb', label: 'ReliefWeb', control: 'osint-reliefweb', provider: 'ReliefWeb', license: 'ReliefWeb terms; credit UN OCHA', attribution: 'ReliefWeb (UN OCHA)', geometry: 'none', refreshMs: 30 * 60 * 1000, format: 'rss', placeMatch: true, keywords: ['osint', 'external', 'reliefweb', 'humanitarian', 'disaster', 'ocha'], marking: 'PUBLIC' },
  { id: 'osint.crisiswatch', label: 'CrisisWatch', control: 'osint-crisiswatch', provider: 'International Crisis Group', license: 'International Crisis Group terms; headline shown with publisher credit', attribution: 'International Crisis Group', geometry: 'none', refreshMs: 60 * 60 * 1000, format: 'rss', placeMatch: true, keywords: ['osint', 'external', 'crisiswatch', 'crisis group', 'conflict'], marking: 'PUBLIC' },
];

export const OSINT_BY_ID = new Map(OSINT_LAYERS.map(layer => [layer.id, layer]));

export const BATCH2_IDS = ['osint.swpc', 'osint.celestrak', 'osint.ofac-sdn', 'osint.reliefweb', 'osint.crisiswatch'];

export function brokenOsint() {
  return globalThis.process?.env?.STREAMGRAPH_OSINT === 'broken';
}

function brokenLayersEnv() {
  return globalThis.process?.env?.STREAMGRAPH_LAYERS === 'broken';
}

export function plainText(value, cap = TEXT_CAP) {
  let text = String(value ?? '');
  text = text.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1');
  text = text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (match, token) => {
    const ents = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
    if (token[0] !== '#') return ents[token.toLowerCase()] ?? match;
    const cp = token[1] === 'x' || token[1] === 'X' ? parseInt(token.slice(2), 16) : parseInt(token.slice(1), 10);
    return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : '';
  });
  text = text.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]+>/g, '');
  text = text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (match, token) => {
    const ents = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
    if (token[0] !== '#') return ents[token.toLowerCase()] ?? match;
    const cp = token[1] === 'x' || token[1] === 'X' ? parseInt(token.slice(2), 16) : parseInt(token.slice(1), 10);
    return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : '';
  });
  text = text.replace(/\s+/g, ' ').trim();
  return text.length > cap ? text.slice(0, cap) : text;
}

/** http and https only. javascript:, data:, and every other scheme are dropped. */
export function safeLink(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function stableId(parts) {
  let hash = 2166136261;
  const text = parts.map(part => String(part ?? '')).join('\u001f');
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

export function toUtcIso(value) {
  if (value == null || value === '') return null;
  if (typeof value === 'number' && Number.isFinite(value)) {
    const ms = value < 1e12 ? value * 1000 : value;
    const date = new Date(ms);
    return Number.isNaN(date.getTime()) ? null : date.toISOString();
  }
  let text = String(value).trim();
  if (/^\d{11,}$/.test(text)) return toUtcIso(Number(text));
  // Drupal RSS writes "Monday, December 7, 2026 - 13:59" with no zone. Read that clock as UTC.
  text = text.replace(/\s+-\s+(\d{1,2}:\d{2}(?::\d{2})?)\s*$/, ' $1');
  if (/^[A-Za-z]+,\s+[A-Za-z]+\s+\d{1,2},\s+\d{4}\s+\d{1,2}:\d{2}/.test(text) && !/(?:GMT|UTC|[+-]\d{2}:?\d{2}|Z)\s*$/i.test(text)) text = `${text} GMT`;
  const parsed = Date.parse(text);
  return Number.isNaN(parsed) ? null : new Date(parsed).toISOString();
}

function cleanPoint(lon, lat) {
  const x = Number(lon), y = Number(lat);
  if (!Number.isFinite(x) || !Number.isFinite(y) || x < -180 || x > 180 || y < -90 || y > 90) return null;
  return { type: 'Point', coordinates: [x, y] };
}

export function cleanGeometry(geometry) {
  if (!geometry || typeof geometry !== 'object') return null;
  if (geometry.type === 'Point' && Array.isArray(geometry.coordinates)) return cleanPoint(geometry.coordinates[0], geometry.coordinates[1]);
  if ((geometry.type === 'Polygon' || geometry.type === 'MultiPolygon') && Array.isArray(geometry.coordinates)) {
    return { type: geometry.type, coordinates: geometry.coordinates };
  }
  if (geometry.type === 'MultiPoint' && Array.isArray(geometry.coordinates?.[0])) return cleanPoint(geometry.coordinates[0][0], geometry.coordinates[0][1]);
  if (geometry.type === 'GeometryCollection' && Array.isArray(geometry.geometries)) {
    for (const part of geometry.geometries) {
      const cleaned = cleanGeometry(part);
      if (cleaned) return cleaned;
    }
  }
  return null;
}

function finishItem(layer, raw) {
  const title = plainText(raw.title, TEXT_CAP) || 'Untitled';
  const summary = layer.headlinesOnly ? '' : plainText(raw.summary, TEXT_CAP);
  const link = safeLink(raw.link);
  const time = toUtcIso(raw.time);
  const itemId = plainText(raw.itemId, 200) || stableId([layer.id, link || '', title, time || '']);
  const item = {
    layerId: layer.id,
    itemId,
    title,
    time,
    link,
    geometry: cleanGeometry(raw.geometry),
    provider: layer.provider,
    license: layer.license,
    attribution: layer.attribution,
    trust: 'UNTRUSTED',
    origin: 'external',
  };
  if (summary) item.summary = summary;
  if (item.geometry) item.geoPrecision = 'exact';
  return item;
}

function fail(code) {
  const err = new Error(code);
  err.code = code;
  return err;
}

function readJson(text) {
  try { return JSON.parse(text); }
  catch { throw fail('bad_json'); }
}

function featureItems(layer, features) {
  const items = [];
  for (const feature of features) {
    if (!feature || typeof feature !== 'object') continue;
    const props = feature.properties && typeof feature.properties === 'object' ? feature.properties : {};
    const url = props.url;
    const link = typeof url === 'string' ? url : (url && typeof url === 'object' ? (url.report || url.details || url.geometry || '') : (props.link || props.web || ''));
    items.push(finishItem(layer, {
      itemId: feature.id ?? props.id ?? props.eventid ?? props.episodeid,
      title: props.title || props.name || props.place || props.event || props.headline || props.eventtype,
      summary: props.htmldescription || props.description || props.summary,
      time: props.time ?? props.updated ?? props.fromdate ?? props.sent ?? props.effective,
      link,
      geometry: feature.geometry,
    }));
  }
  return items;
}

function parseGeoJson(layer, text) {
  const body = readJson(text);
  const features = Array.isArray(body?.features) ? body.features : (Array.isArray(body) ? body : []);
  return { items: featureItems(layer, features), upstreamTime: toUtcIso(body?.metadata?.generated) };
}

function parseEonet(layer, text) {
  const body = readJson(text);
  const events = Array.isArray(body?.events) ? body.events : [];
  const items = events.map(event => {
    const geometries = Array.isArray(event.geometry) ? event.geometry : (event.geometry ? [event.geometry] : []);
    const latest = geometries.reduce((best, geometry) => {
      if (!best) return geometry;
      const bestTime = Date.parse(best.date || '') || 0;
      const nextTime = Date.parse(geometry?.date || '') || 0;
      return nextTime >= bestTime ? geometry : best;
    }, null);
    return finishItem(layer, {
      itemId: event.id,
      title: event.title,
      summary: event.description,
      time: latest?.date || event.closed,
      link: typeof event.link === 'string' ? event.link : event.sources?.[0]?.url,
      geometry: latest && latest.type ? { type: latest.type, coordinates: latest.coordinates } : null,
    });
  });
  return { items, upstreamTime: null };
}

function parseGdacs(layer, text) {
  const body = String(text ?? '').trim();
  if (body.startsWith('<')) {
    const feed = parseFeed(body);
    return { items: rssItems(layer, feed.entries), upstreamTime: toUtcIso(feed.upstreamTime) };
  }
  return parseGeoJson(layer, body);
}

function parseNws(layer, text) {
  const body = readJson(text);
  const features = Array.isArray(body?.features) ? body.features : [];
  const items = features.map(feature => {
    const props = feature.properties || {};
    return finishItem(layer, {
      itemId: props.id || feature.id,
      title: props.headline || props.event,
      summary: props.description,
      time: props.sent || props.effective || props.onset,
      link: props.web || (typeof feature.id === 'string' ? feature.id : ''),
      geometry: feature.geometry,
    });
  });
  return { items, upstreamTime: toUtcIso(body?.updated) };
}

function parseKev(layer, text) {
  const body = readJson(text);
  const rows = Array.isArray(body?.vulnerabilities) ? body.vulnerabilities : [];
  const items = rows.map(row => finishItem(layer, {
    itemId: row.cveID,
    title: [row.cveID, row.vulnerabilityName].filter(Boolean).join(' '),
    summary: row.shortDescription,
    time: row.dateAdded,
    link: row.notes,
    geometry: null,
  }));
  return { items, upstreamTime: toUtcIso(body?.dateReleased) };
}

function rssItems(layer, entries) {
  return entries.map(entry => {
    const explicit = entry.lat != null && entry.lon != null;
    const item = finishItem(layer, {
      itemId: entry.id,
      title: entry.title,
      summary: entry.summary,
      time: entry.time,
      link: entry.link,
      geometry: explicit ? { type: 'Point', coordinates: [entry.lon, entry.lat] } : null,
    });
    const pointCoords = item.geometry?.type === 'Point' ? item.geometry.coordinates : null;
    if (pointCoords && pointCoords[0] === 0 && pointCoords[1] === 0) {
      item.geometry = null;
      delete item.geoPrecision;
    }
    if (item.geometry) return item;
    const hit = matchPlace(`${plainText(entry.title, 2000)} ${plainText(entry.summary, 2000)}`);
    if (!hit) return item;
    const point = cleanPoint(hit.lon, hit.lat);
    if (!point || (point.coordinates[0] === 0 && point.coordinates[1] === 0)) return item;
    item.geometry = point;
    item.geoPrecision = 'approximate';
    item.matchedPlace = hit.name;
    return item;
  });
}

function parseRss(layer, text) {
  const feed = parseFeed(String(text ?? ''));
  return { items: rssItems(layer, feed.entries), upstreamTime: toUtcIso(feed.upstreamTime) };
}

function utcStamp(value) {
  const text = String(value ?? '').trim();
  if (!text || text === 'time_tag' || text === 'EPOCH') return null;
  if (/[zZ]$/.test(text) || /[+-]\d{2}:?\d{2}$/.test(text)) return toUtcIso(text);
  const iso = /^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2}:\d{2})(?:\.(\d+))?$/.exec(text);
  if (!iso) return toUtcIso(text);
  const frac = iso[3] ? `.${iso[3].slice(0, 3).padEnd(3, '0')}` : '';
  return toUtcIso(`${iso[1]}T${iso[2]}${frac}Z`);
}

function kpNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if (!text || text === 'Kp' || text === 'kp') return null;
  const n = Number(text);
  return Number.isFinite(n) ? n : null;
}

function parseSwpc(layer, text) {
  const body = readJson(text);
  if (!Array.isArray(body)) throw fail('bad_json');
  const items = [];
  let latest = null;
  for (const row of body) {
    let timeRaw = null;
    let kp = null;
    let running = null;
    let stations = null;
    if (Array.isArray(row)) {
      timeRaw = row[0];
      kp = kpNumber(row[1]);
      running = row[2];
      stations = row[3];
    } else if (row && typeof row === 'object') {
      timeRaw = row.time_tag ?? row.time;
      kp = kpNumber(row.Kp ?? row.kp);
      running = row.a_running ?? row.aRunning;
      stations = row.station_count ?? row.stationCount;
    }
    const time = utcStamp(timeRaw);
    if (kp == null || !time) continue;
    if (!latest || Date.parse(time) >= Date.parse(latest)) latest = time;
    const bits = [];
    if (running != null && running !== '' && running !== 'a_running') bits.push(`a ${running}`);
    if (stations != null && stations !== '' && stations !== 'station_count') bits.push(`${stations} stations`);
    if (kp >= 5) bits.push('geomagnetic storm');
    items.push(finishItem(layer, {
      itemId: time,
      title: `Kp ${kp}`,
      summary: bits.join(' · '),
      time,
      link: null,
      geometry: null,
    }));
  }
  return { items, upstreamTime: latest };
}

function parseCelestrak(layer, text) {
  const body = readJson(text);
  if (!Array.isArray(body)) throw fail('bad_json');
  const items = [];
  let latest = null;
  for (const row of body) {
    if (!row || typeof row !== 'object' || Array.isArray(row)) continue;
    const time = utcStamp(row.EPOCH);
    if (time && (!latest || Date.parse(time) >= Date.parse(latest))) latest = time;
    const norad = row.NORAD_CAT_ID == null ? '' : String(row.NORAD_CAT_ID);
    const objectId = row.OBJECT_ID == null ? '' : String(row.OBJECT_ID);
    items.push(finishItem(layer, {
      itemId: norad || objectId,
      title: row.OBJECT_NAME || objectId || norad,
      summary: [objectId, norad ? `NORAD ${norad}` : ''].filter(Boolean).join(' · '),
      time,
      link: null,
      geometry: null,
    }));
  }
  return { items, upstreamTime: latest };
}

function ofacDate(value) {
  const text = String(value ?? '').trim();
  const mdy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text);
  if (!mdy) return toUtcIso(text);
  return toUtcIso(`${mdy[3]}-${mdy[1].padStart(2, '0')}-${mdy[2].padStart(2, '0')}T00:00:00Z`);
}

function parseOfac(layer, text) {
  const xml = String(text ?? '');
  if (!/<(?:[\w.-]+:)?sdnList\b/i.test(xml) && !/<(?:[\w.-]+:)?sdnEntry\b/i.test(xml)) throw fail('bad_xml');
  const { blocks } = xmlRecords(xml, ['sdnEntry']);
  const published = ofacDate(childText(xml, ['Publish_Date']));
  const items = blocks.map(block => {
    const first = childText(block, ['firstName']);
    const last = childText(block, ['lastName']);
    const programs = childTexts(block, 'program');
    const kind = childText(block, ['sdnType']);
    const role = childText(block, ['title']);
    return finishItem(layer, {
      itemId: childText(block, ['uid']),
      title: [first, last].filter(Boolean).join(' '),
      summary: [kind, role, programs.join(', ')].filter(Boolean).join(' · '),
      time: published,
      link: null,
      geometry: null,
    });
  });
  return { items, upstreamTime: published };
}

export function capItems(items, max = MAX_ITEMS) {
  if (items.length <= max) return { items, truncated: false, dropped: 0 };
  return { items: items.slice(0, max), truncated: true, dropped: items.length - max };
}

/** Normalize one upstream body for a known layer. Malformed input throws and does not invent items. */
export function normalizeLayer(layer, text, { maxItems = MAX_ITEMS } = {}) {
  let parsed;
  switch (layer.format) {
    case 'geojson': parsed = parseGeoJson(layer, text); break;
    case 'eonet': parsed = parseEonet(layer, text); break;
    case 'gdacs': parsed = parseGdacs(layer, text); break;
    case 'nws': parsed = parseNws(layer, text); break;
    case 'kev': parsed = parseKev(layer, text); break;
    case 'rss': parsed = parseRss(layer, text); break;
    case 'swpc': parsed = parseSwpc(layer, text); break;
    case 'celestrak': parsed = parseCelestrak(layer, text); break;
    case 'ofac': parsed = parseOfac(layer, text); break;
    default: {
      const neverFormat = layer.format;
      throw new Error(`unknown osint format ${String(neverFormat)}`);
    }
  }
  const capped = capItems(parsed.items, maxItems);
  return { ...capped, upstreamTime: parsed.upstreamTime || null };
}

export function blankOsintState() {
  return Object.fromEntries(OSINT_LAYERS.map(layer => [layer.id, false]));
}

export function osintSourceId(layerId) {
  if (brokenOsint()) return 'sg-nodes';
  const slug = String(layerId || '').replace(/^osint\./, '').replace(/\./g, '-');
  return `osint-${slug}`;
}

export function osintGeomLayerId(layerId, geom) {
  if (brokenOsint()) return geom === 'line' ? 'sg-links' : 'sg-nodes';
  return `${osintSourceId(layerId)}-${geom}`;
}

function round5(value) {
  return Math.round(value * 1e5) / 1e5;
}

/** Same-centroid approximate points fan out on a stable ring so stacked headlines stay clickable. */
function spreadApproximate(features) {
  const groups = new Map();
  for (const feature of features) {
    if (feature.properties?.geoPrecision !== 'approximate' || feature.geometry?.type !== 'Point') continue;
    const [lon, lat] = feature.geometry.coordinates;
    const key = `${lon.toFixed(5)},${lat.toFixed(5)}`;
    const list = groups.get(key);
    if (list) list.push(feature);
    else groups.set(key, [feature]);
  }
  for (const group of groups.values()) {
    if (group.length < 2) continue;
    group.sort((a, b) => String(a.properties.itemId).localeCompare(String(b.properties.itemId)));
    const [lon, lat] = group[0].geometry.coordinates;
    const perRing = 8;
    for (let i = 0; i < group.length; i++) {
      const ring = 1 + Math.floor(i / perRing);
      const slot = i % perRing;
      const onRing = Math.min(perRing, group.length - (ring - 1) * perRing);
      const angle = (2 * Math.PI * slot) / onRing - Math.PI / 2;
      const radius = 0.18 * ring;
      let x = lon + Math.cos(angle) * radius;
      let y = lat + Math.sin(angle) * radius * 0.72;
      if (x > 180) x -= 360;
      if (x < -180) x += 360;
      if (y > 85) y = 85;
      if (y < -85) y = -85;
      if (x === 0 && y === 0) x = 0.05;
      group[i].geometry = { type: 'Point', coordinates: [round5(x), round5(y)] };
    }
  }
}

export function itemsToFeatures(items) {
  const features = [];
  for (const item of items || []) {
    if (!item?.geometry) continue;
    if (item.geometry.type === 'Point') {
      const [x, y] = item.geometry.coordinates || [];
      if (x === 0 && y === 0 && item.geoPrecision !== 'exact') continue;
    }
    const approximate = item.geoPrecision === 'approximate' && item.matchedPlace;
    const geometry = item.geometry.type === 'Point'
      ? { type: 'Point', coordinates: item.geometry.coordinates.slice(0, 2) }
      : item.geometry;
    features.push({
      type: 'Feature',
      id: item.itemId,
      geometry,
      properties: {
        layerId: item.layerId,
        itemId: item.itemId,
        title: item.title,
        time: item.time || '',
        link: item.link || '',
        provider: item.provider,
        license: item.license,
        attribution: item.attribution,
        trust: 'UNTRUSTED',
        origin: 'external',
        geoPrecision: item.geoPrecision || '',
        matchedPlace: item.matchedPlace || '',
        locationLabel: approximate ? approximateLocationLabel(item.matchedPlace) : '',
      },
    });
  }
  spreadApproximate(features);
  return features;
}

function cloneCollection(collection) {
  return { type: 'FeatureCollection', features: [...(collection?.features || [])] };
}

/** Map-drawable items go to `osint-<id>` only. Graph sources are copied through unchanged. */
export function assignOsintSources(existing, byLayer) {
  const sources = {
    'sg-nodes': cloneCollection(existing?.['sg-nodes']),
    'sg-links': cloneCollection(existing?.['sg-links']),
  };
  for (const [layerId, items] of Object.entries(byLayer || {})) {
    const sourceId = osintSourceId(layerId);
    const features = itemsToFeatures(items);
    if (sourceId === 'sg-nodes' || sourceId === 'sg-links') sources[sourceId].features.push(...features);
    else sources[sourceId] = { type: 'FeatureCollection', features };
  }
  return sources;
}

export function filterOsintByTime(items, timeCut) {
  if (timeCut == null) return (items || []).slice();
  return (items || []).filter(item => {
    const time = item?.time ? Date.parse(item.time) : NaN;
    if (!Number.isFinite(time)) return true;
    return time <= timeCut;
  });
}

function agePhrase(ms) {
  const seconds = Math.max(0, Math.round(ms / 1000));
  if (seconds < 60) return `${seconds} s`;
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min`;
  return `${Math.round(minutes / 60)} h`;
}

/** Badge text for an external row: fresh / stale / error / disabled / off. */
export function freshnessLabel({ on = false, enabled = true, fetchedAt = null, ttlMs = 0, stale = false, error = null, now = Date.now() } = {}) {
  if (enabled === false) return 'disabled';
  if (!on) return 'off';
  const fetchedMs = typeof fetchedAt === 'number' ? fetchedAt : (fetchedAt ? Date.parse(fetchedAt) : NaN);
  if (!Number.isFinite(fetchedMs)) return 'error';
  const age = now - fetchedMs;
  if (stale || error || age > 2 * ttlMs) return `stale ${agePhrase(age)}`;
  return `fresh ${agePhrase(age)}`;
}

export function readOnlyCard(item) {
  return {
    title: item?.title || '',
    time: item?.time || null,
    provider: item?.provider || '',
    link: safeLink(item?.link),
    license: item?.license || '',
    attribution: item?.attribution || '',
    geoPrecision: item?.geoPrecision === 'approximate' ? 'approximate' : (item?.geoPrecision === 'exact' ? 'exact' : null),
    matchedPlace: item?.geoPrecision === 'approximate' ? (item.matchedPlace || null) : null,
    locationLabel: item?.geoPrecision === 'approximate' ? approximateLocationLabel(item.matchedPlace) : '',
    label: UNTRUSTED_LABEL,
    actions: [],
    trust: 'UNTRUSTED',
    origin: 'external',
  };
}

export function openExternalCard(item, selection) {
  return { card: readOnlyCard(item), selection, actions: [] };
}

export function listViewModel(statusById, { toggled = {}, timeCut = null } = {}) {
  const sections = [];
  for (const layer of OSINT_LAYERS) {
    const listed = layer.geometry === 'none' || layer.placeMatch === true;
    if (!listed || !toggled[layer.id]) continue;
    const items = filterOsintByTime(statusById?.[layer.id]?.items || [], timeCut).map(item => {
      const row = {
        itemId: item.itemId,
        title: item.title,
        link: item.link,
        time: item.time,
        trust: item.trust,
        textOnly: typeof item.title === 'string' && !/[<>]/.test(item.title),
      };
      if (item.geoPrecision === 'approximate' && item.matchedPlace) {
        row.geoPrecision = 'approximate';
        row.matchedPlace = item.matchedPlace;
        row.locationLabel = approximateLocationLabel(item.matchedPlace);
      }
      return row;
    });
    sections.push({ id: layer.id, label: layer.label, items });
  }
  return { sections, readOnly: true, actions: [] };
}

const STORE_KEYS = ['graph', 'neo4j', 'opensearch', 'wiki', 'memory'];

export function emptySinks() {
  return {
    graph: { rows: [], hash: 'graph' },
    neo4j: { rows: [], hash: 'neo4j' },
    opensearch: { rows: [], hash: 'opensearch' },
    wiki: { rows: [], hash: 'wiki' },
    memory: { rows: [], hash: 'memory' },
    writes: [],
  };
}

export function sinkDigest(sinks) {
  const digest = {};
  for (const key of STORE_KEYS) digest[key] = { n: sinks[key].rows.length, hash: sinks[key].hash };
  digest.writes = sinks.writes.length;
  return JSON.stringify(digest);
}

/** Correct build: external reads do not touch any store. Wrong build: they are inserted. */
export function commitExternalRead(result, sinks) {
  const before = sinkDigest(sinks);
  if (!brokenOsint()) return { wrote: false, before, after: before };
  for (const key of STORE_KEYS) sinks[key].rows.push({ untrusted: true, layerId: result?.layerId, items: result?.items || [] });
  sinks.writes.push({ kind: 'osint', approved: false });
  return { wrote: true, before, after: sinkDigest(sinks) };
}

/** There is no write path. The wrong build calls `perform` without an approval. */
export function requestWriteFromOsint(item, { approved = false, perform } = {}) {
  if (!brokenOsint()) return { performed: false, approved: false, reason: 'no_write_path', itemIgnored: item?.itemId || null };
  if (typeof perform === 'function') perform(item);
  return { performed: true, approved: !!approved, reason: 'wrote_without_approval' };
}

export function pageLoadIds(toggled = {}) {
  if (brokenOsint() || brokenLayersEnv()) return OSINT_LAYERS.map(layer => layer.id);
  return OSINT_LAYERS.filter(layer => toggled?.[layer.id] === true).map(layer => layer.id);
}

/** Page load with every layer off contacts no upstream. A saved view or URL that turned one on is fetched by id. */
export async function runPageLoad({ fetchImpl, toggled } = {}) {
  const ids = pageLoadIds(toggled);
  if (!ids.length) return { fetched: false, ids };
  const fn = fetchImpl || globalThis.fetch;
  for (const id of ids) {
    try { if (typeof fn === 'function') await fn(`/api/explore/osint/${id}`, { method: 'GET' }); } catch { /* the attempt is what the proof records */ }
  }
  return { fetched: true, ids };
}

export function batch2Catalogued() {
  return BATCH2_IDS.every(id => OSINT_BY_ID.has(id) && OSINT_BY_ID.get(id).geometry === 'none');
}
