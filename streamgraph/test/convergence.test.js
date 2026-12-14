// PR C: optional read-only H3 convergence. STREAMGRAPH_CONVERGENCE=broken is proved by test/wrong-convergence.test.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MapView } from '../explore/client/map.js';
import { cellOf } from '../explore/shared/geo.js';
import { OSINT_BY_ID, emptySinks, normalizeLayer, sinkDigest } from '../explore/shared/osint.js';
import {
  CONVERGENCE_FILL_ID, CONVERGENCE_LINE_ID, CONVERGENCE_OSINT_IDS, CONVERGENCE_SOURCE_ID, EXTERNAL_DATA_LABEL,
  GRAPH_LAYER_ID, WINDOW_MS, assignConvergenceSources, commitConvergence, computeConvergence, convergenceCard,
  convergenceFetchIds, convergenceScore, runConvergence,
} from '../explore/shared/convergence.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const NOW = Date.parse('2026-12-10T12:00:00.000Z');
const HOUR = 60 * 60 * 1000;
const LAT = 37.7692;
const LON = -122.41717;
const at = ms => new Date(ms).toISOString();
const recent = at(NOW - HOUR);

function pointItem(layerId, opts = {}) {
  const { time = recent, lat = LAT, lon = LON, title = layerId, itemId, geometry, ...rest } = opts;
  const item = { layerId, itemId: itemId || `${layerId}:${title}`, title, time, trust: 'UNTRUSTED', origin: 'external', ...rest };
  if (geometry !== undefined) item.geometry = geometry;
  else if (lat != null && lon != null) item.geometry = { type: 'Point', coordinates: [lon, lat] };
  return item;
}

function square(lon, lat, d = 0.3) {
  return { type: 'Polygon', coordinates: [[[lon - d, lat - d], [lon + d, lat - d], [lon + d, lat + d], [lon - d, lat + d], [lon - d, lat - d]]] };
}

function run(byLayer, extra = {}) {
  return computeConvergence({
    on: true,
    enabled: Object.fromEntries(Object.keys(byLayer).map(id => [id, true])),
    now: NOW,
    ...extra,
    byLayer,
  });
}

function inputTag(html, id) {
  const tag = html.match(new RegExp(`<input\\b[^>]*id="${id}"[^>]*>`))?.[0] || '';
  assert.ok(tag, id);
  assert.doesNotMatch(tag, /\bchecked\b/);
  return tag;
}

test('B-C1 three distinct types in one H3 cell within 24 h are flagged high with the exact score', () => {
  const byLayer = {
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes', { title: '<img src=x onerror=alert(1)>Quake' })],
    'osint.eonet': [pointItem('osint.eonet', { title: 'Fire' })],
    'osint.gdacs': [pointItem('osint.gdacs', { title: 'Alert', time: at(NOW - WINDOW_MS) })],
  };
  const result = run(byLayer);
  assert.equal(result.flags.length, 1);
  const flag = result.flags[0];
  assert.equal(flag.cell, cellOf('h3', LAT, LON, 3));
  assert.equal(flag.resolution, 3);
  assert.equal(flag.distinctTypes, 3);
  assert.equal(flag.eventCount, 3);
  assert.equal(flag.priority, 'high');
  assert.equal(flag.score, 81);
  assert.equal(flag.score, convergenceScore(3, 3));
  assert.equal(flag.score, Math.min(100, 3 * 25 + Math.min(25, 3 * 2)));
  const quake = flag.groups.find(group => group.layerId === 'osint.usgs-quakes').items[0];
  assert.equal(quake.title.includes('<'), false);
  assert.match(quake.title, /Quake/);
  assert.equal(quake.textOnly, true);
  const busy = run({
    ...byLayer,
    'osint.usgs-quakes': byLayer['osint.usgs-quakes'].concat(Array.from({ length: 10 }, (_, i) => pointItem('osint.usgs-quakes', { title: `Quake ${i}`, itemId: `q${i}` }))),
  });
  assert.equal(busy.flags[0].distinctTypes, 3);
  assert.equal(busy.flags[0].eventCount, 13);
  assert.equal(busy.flags[0].priority, 'high');
  assert.equal(busy.flags[0].score, 100);
  assert.equal(busy.flags[0].score, convergenceScore(3, 13));
  const coarse = run(byLayer, { resolution: 9 });
  assert.equal(coarse.resolution, 5);
  assert.equal(coarse.flags[0].cell, cellOf('h3', LAT, LON, 5));
  const wide = run(byLayer, { resolution: 0 });
  assert.equal(wide.resolution, 2);
  assert.equal(wide.flags[0].cell, cellOf('h3', LAT, LON, 2));
});

test('B-C1 four or more distinct types are critical', () => {
  const paris = { lat: 48.8566, lon: 2.3522 };
  const byLayer = {
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes', { title: 'Quake' }), pointItem('osint.usgs-quakes', { ...paris, title: 'Paris quake', itemId: 'pq' })],
    'osint.eonet': [pointItem('osint.eonet', { title: 'Fire' }), pointItem('osint.eonet', { ...paris, title: 'Paris fire', itemId: 'pf' })],
    'osint.gdacs': [pointItem('osint.gdacs', { title: 'Alert' }), pointItem('osint.gdacs', { ...paris, title: 'Paris alert', itemId: 'pa' })],
    'osint.nws-alerts': [pointItem('osint.nws-alerts', { title: 'Warning', geometry: square(LON, LAT), geoPrecision: 'exact' })],
  };
  const result = run(byLayer);
  assert.equal(result.flags.length, 2);
  assert.equal(result.flags[0].priority, 'critical');
  assert.equal(result.flags[0].distinctTypes, 4);
  assert.equal(result.flags[0].eventCount, 4);
  assert.equal(result.flags[0].score, 100);
  assert.equal(result.flags[0].score, convergenceScore(4, 4));
  assert.equal(result.flags[0].cell, cellOf('h3', LAT, LON, 3));
  assert.equal(result.flags[1].priority, 'high');
  assert.equal(result.flags[1].distinctTypes, 3);
  assert.notEqual(result.flags[1].cell, result.flags[0].cell);
  const nws = result.flags[0].groups.find(group => group.layerId === 'osint.nws-alerts').items[0];
  assert.equal(nws.locationLabel, '');
  assert.equal(nws.geoPrecision, 'exact');
  const dropped = run(byLayer, { enabled: { 'osint.usgs-quakes': true, 'osint.eonet': true, 'osint.gdacs': true, 'osint.nws-alerts': false } });
  const home = dropped.flags.find(flag => flag.cell === cellOf('h3', LAT, LON, 3));
  assert.equal(home.priority, 'high');
  assert.equal(home.distinctTypes, 3);
});

test('B-C1 two distinct types in one cell are not flagged', () => {
  const result = run({
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes', { title: 'Quake' })],
    'osint.eonet': [pointItem('osint.eonet', { title: 'Fire' })],
    'osint.cisa-kev': [pointItem('osint.cisa-kev', { title: 'CVE' })],
  });
  assert.equal(result.flags.length, 0);
  const off = computeConvergence({ on: false, byLayer: { 'osint.usgs-quakes': [pointItem('osint.usgs-quakes')], 'osint.eonet': [pointItem('osint.eonet')], 'osint.gdacs': [pointItem('osint.gdacs')] }, enabled: { 'osint.usgs-quakes': true, 'osint.eonet': true, 'osint.gdacs': true }, now: NOW });
  assert.equal(off.ran, false);
  assert.equal(off.flags.length, 0);
});

test('B-C1 events older than 24 h are ignored', () => {
  const fresh = {
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes', { title: 'Quake' })],
    'osint.eonet': [pointItem('osint.eonet', { title: 'Fire' })],
  };
  const stale = run({ ...fresh, 'osint.gdacs': [pointItem('osint.gdacs', { title: 'Old', time: at(NOW - WINDOW_MS - 1) })] });
  assert.equal(stale.flags.length, 0);
  const ancient = run({
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes', { time: at(NOW - 25 * HOUR) })],
    'osint.eonet': [pointItem('osint.eonet', { time: at(NOW - 30 * HOUR) })],
    'osint.gdacs': [pointItem('osint.gdacs', { time: at(NOW - 48 * HOUR) })],
  });
  assert.equal(ancient.flags.length, 0);
  const kept = run({ ...fresh, 'osint.gdacs': [pointItem('osint.gdacs', { title: 'Alert', time: at(NOW - WINDOW_MS) })] });
  assert.equal(kept.flags.length, 1);
  assert.equal(kept.flags[0].priority, 'high');
  assert.equal(kept.window.start, NOW - WINDOW_MS);
  assert.equal(kept.window.end, NOW);
});

test('B-C1 a shorter time-slider window ignores events outside it', () => {
  const slider = { timeCut: NOW, sliderStart: NOW - 2 * HOUR };
  const outside = run({
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes', { time: at(NOW - 30 * 60 * 1000) })],
    'osint.eonet': [pointItem('osint.eonet', { time: at(NOW - 20 * 60 * 1000) })],
    'osint.gdacs': [pointItem('osint.gdacs', { time: at(NOW - 5 * HOUR) })],
  }, slider);
  assert.equal(outside.flags.length, 0);
  assert.equal(outside.window.start, NOW - 2 * HOUR);
  assert.equal(outside.window.end, NOW);
  const inside = run({
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes', { time: at(NOW - 30 * 60 * 1000) })],
    'osint.eonet': [pointItem('osint.eonet', { time: at(NOW - 20 * 60 * 1000) })],
    'osint.gdacs': [pointItem('osint.gdacs', { time: at(NOW - 90 * 60 * 1000) })],
  }, slider);
  assert.equal(inside.flags.length, 1);
  assert.equal(inside.flags[0].eventCount, 3);
});

test('B-C1 items missing coordinates or timestamps are ignored', () => {
  const pair = {
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes', { title: 'Quake' })],
    'osint.eonet': [pointItem('osint.eonet', { title: 'Fire' })],
  };
  const cases = [
    pointItem('osint.gdacs', { title: 'No time', time: null }),
    pointItem('osint.gdacs', { title: 'Bad time', time: 'not-a-date' }),
    pointItem('osint.gdacs', { title: 'Blank', time: '' }),
    pointItem('osint.gdacs', { title: 'No geo', geometry: null, lat: null, lon: null }),
    pointItem('osint.gdacs', { title: 'Bad geo', geometry: { type: 'Point', coordinates: [0, 999] } }),
    pointItem('osint.bbc-world', { title: 'Headline only', geometry: null, lat: null, lon: null }),
  ];
  for (const item of cases) {
    const result = run({ ...pair, [item.layerId]: [item] });
    const contributed = result.flags.some(flag => flag.layerIds.includes(item.layerId));
    assert.equal(contributed, false, item.title);
  }
  const polygon = run({
    ...pair,
    'osint.nws-alerts': [pointItem('osint.nws-alerts', { title: 'Box', geometry: { type: 'MultiPolygon', coordinates: [[square(LON, LAT).coordinates[0]]] } })],
  });
  assert.equal(polygon.flags.length, 1);
  assert.equal(polygon.flags[0].cell, cellOf('h3', LAT, LON, 3));
});

test('graph nodes count only when included', () => {
  const byLayer = {
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes', { title: 'Quake' })],
    'osint.eonet': [pointItem('osint.eonet', { title: 'Fire' })],
  };
  const node = { itemId: 'n1', title: 'Graph node', time: recent, lat: LAT, lon: LON, origin: 'own' };
  const without = run(byLayer, { includeGraph: false, graphNodes: [node] });
  assert.equal(without.flags.length, 0);
  const withGraph = run(byLayer, { includeGraph: true, graphNodes: [node] });
  assert.equal(withGraph.flags.length, 1);
  const flag = withGraph.flags[0];
  assert.equal(flag.distinctTypes, 3);
  assert.equal(flag.priority, 'high');
  assert.equal(flag.score, convergenceScore(3, 3));
  assert.equal(flag.includesExternalData, true);
  assert.ok(flag.layerIds.includes(GRAPH_LAYER_ID));
  const graph = flag.groups.find(group => group.layerId === GRAPH_LAYER_ID);
  assert.equal(graph.label, 'StreamGraph nodes');
  assert.equal(graph.items[0].trust, null);
  assert.equal(graph.items[0].origin, 'own');
  const onlyGraph = run({}, { includeGraph: true, graphNodes: [node, { ...node, itemId: 'n2' }, { ...node, itemId: 'n3' }] });
  assert.equal(onlyGraph.flags.length, 0);
});

test('trust label an external convergence flag includes external data and stays UNTRUSTED', () => {
  const layer = OSINT_BY_ID.get('osint.bbc-world');
  const parsed = normalizeLayer(layer, '<rss><channel><item><title>&lt;script&gt;alert(1)&lt;/script&gt; Quake near San Francisco</title><link>https://www.bbc.com/news/world-1</link><pubDate>Thu, 10 Dec 2026 11:00:00 GMT</pubDate></item></channel></rss>');
  const bbc = parsed.items[0];
  assert.equal(bbc.geoPrecision, 'approximate');
  assert.equal(bbc.matchedPlace, 'San Francisco');
  assert.equal(bbc.trust, 'UNTRUSTED');
  const [lon, lat] = bbc.geometry.coordinates;
  bbc.matchedPlace = 'San Francisco <b>bay</b>';
  const result = run({
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes', { title: 'Quake', lat, lon })],
    'osint.eonet': [pointItem('osint.eonet', { title: 'Fire', lat, lon })],
    'osint.bbc-world': [bbc],
  });
  assert.equal(result.flags.length, 1);
  const flag = result.flags[0];
  assert.equal(flag.cell, cellOf('h3', lat, lon, 3));
  assert.equal(flag.includesExternalData, true);
  assert.equal(flag.externalLabel, EXTERNAL_DATA_LABEL);
  assert.equal(flag.externalLabel, 'includes external data');
  assert.equal(flag.trust, 'UNTRUSTED');
  const card = convergenceCard(flag);
  assert.equal(card.includesExternalData, true);
  assert.equal(card.externalLabel, 'includes external data');
  assert.equal(card.trust, 'UNTRUSTED');
  assert.equal(card.readOnly, true);
  assert.deepEqual(card.actions, []);
  const row = card.groups.find(group => group.layerId === 'osint.bbc-world').items[0];
  assert.equal(row.geoPrecision, 'approximate');
  assert.equal(row.matchedPlace, 'San Francisco bay');
  assert.equal(row.locationLabel, 'Approximate location: San Francisco bay');
  assert.equal(row.locationLabel.includes('<'), false);
  assert.equal(row.title.includes('<'), false);
  assert.match(row.title, /Quake near San Francisco/);
  assert.equal(row.trust, 'UNTRUSTED');
  assert.equal(row.origin, 'external');
  assert.equal(row.textOnly, true);
  assert.ok(CONVERGENCE_OSINT_IDS.includes('osint.reliefweb'));
  assert.ok(CONVERGENCE_OSINT_IDS.includes('osint.crisiswatch'));
  assert.ok(CONVERGENCE_OSINT_IDS.includes('osint.guardian-world'));
});

test('B-C2 a fresh page leaves convergence off and makes no request', () => {
  const index = readFileSync(root + 'explore/public/index.html', 'utf8');
  const studio = readFileSync(root + 'explore/public/studio.html', 'utf8');
  for (const html of [index, studio]) {
    inputTag(html, 'convergence-toggle');
    inputTag(html, 'convergence-graph');
    assert.match(html, /id="convergence-list"/);
    assert.match(html, /id="convergence-card"/);
    assert.match(html, /id="convergence-res"[^>]*min="2"[^>]*max="5"[^>]*value="3"|id="convergence-res"[^>]*value="3"/);
  }
  const byLayer = {
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes')],
    'osint.eonet': [pointItem('osint.eonet')],
    'osint.gdacs': [pointItem('osint.gdacs')],
  };
  const enabled = { 'osint.usgs-quakes': true, 'osint.eonet': true, 'osint.gdacs': true };
  const result = computeConvergence({ on: false, byLayer, enabled, now: NOW });
  assert.equal(result.ran, false);
  assert.deepEqual(result.flags, []);
  assert.deepEqual(result.fetchIds, []);
  assert.deepEqual(convergenceFetchIds({ on: false }), []);
  assert.deepEqual(convergenceFetchIds({ on: true }), []);
  const sinks = emptySinks();
  const before = sinkDigest(sinks);
  const commit = commitConvergence(result, sinks);
  assert.equal(commit.wrote, false);
  assert.equal(sinkDigest(sinks), before);
  const app = readFileSync(root + 'src/app.js', 'utf8');
  const combined = readFileSync(root + 'explore/combined.js', 'utf8');
  assert.match(app, /host = process\.env\.HOST \|\| '127\.0\.0\.1'/);
  assert.match(combined, /127\.0\.0\.1/);
});

test('B-C2 convergence is read-only and keeps a separate osint-convergence source', () => {
  const byLayer = {
    'osint.usgs-quakes': [pointItem('osint.usgs-quakes', { title: 'Quake' })],
    'osint.eonet': [pointItem('osint.eonet', { title: 'Fire' })],
    'osint.gdacs': [pointItem('osint.gdacs', { title: 'Alert' })],
  };
  const existing = {
    'sg-nodes': { type: 'FeatureCollection', features: [{ type: 'Feature', id: 'n1', properties: { id: 'n1' } }] },
    'sg-links': { type: 'FeatureCollection', features: [{ type: 'Feature', id: 'e1', properties: { id: 'e1' } }] },
  };
  const sinks = emptySinks();
  const before = sinkDigest(sinks);
  const ran = runConvergence({ on: true, byLayer, enabled: { 'osint.usgs-quakes': true, 'osint.eonet': true, 'osint.gdacs': true }, now: NOW }, sinks, existing);
  assert.equal(ran.wrote, false);
  assert.equal(ran.after, before);
  assert.equal(sinkDigest(sinks), before);
  assert.equal(sinks.graph.rows.length, 0);
  assert.equal(sinks.neo4j.rows.length, 0);
  assert.equal(sinks.opensearch.rows.length, 0);
  assert.equal(sinks.wiki.rows.length, 0);
  assert.equal(sinks.memory.rows.length, 0);
  assert.equal(sinks.writes.length, 0);
  assert.deepEqual(ran.fetchIds, []);
  assert.deepEqual(ran.actions, []);
  assert.equal(ran.readOnly, true);
  assert.deepEqual(ran.sources['sg-nodes'].features, existing['sg-nodes'].features);
  assert.deepEqual(ran.sources['sg-links'].features, existing['sg-links'].features);
  assert.equal(ran.sources[CONVERGENCE_SOURCE_ID].type, 'FeatureCollection');
  assert.equal(ran.sources[CONVERGENCE_SOURCE_ID].features.length, 1);
  assert.equal(ran.sources[CONVERGENCE_SOURCE_ID].features[0].geometry.type, 'Polygon');
  assert.ok(ran.sources[CONVERGENCE_SOURCE_ID].features[0].geometry.coordinates[0].length >= 5);
  assert.equal(ran.sources[CONVERGENCE_SOURCE_ID].features[0].properties.source, CONVERGENCE_SOURCE_ID);
  assert.equal(CONVERGENCE_SOURCE_ID, 'osint-convergence');
  assert.equal(ran.sources['sg-nodes'].features.some(feature => feature.properties?.source === CONVERGENCE_SOURCE_ID), false);
  const cleared = assignConvergenceSources(existing, []);
  assert.deepEqual(cleared['sg-nodes'].features, existing['sg-nodes'].features);
  assert.equal(cleared[CONVERGENCE_SOURCE_ID].features.length, 0);
  const view = new MapView(null, { config: {}, colors: {}, container: null });
  view.map = stubMap();
  view.setConvergence(ran.flags);
  assert.ok(view.map.getSource(CONVERGENCE_SOURCE_ID));
  assert.ok(view.map.getLayer(CONVERGENCE_FILL_ID));
  assert.ok(view.map.getLayer(CONVERGENCE_LINE_ID));
  assert.equal(CONVERGENCE_FILL_ID, 'osint-convergence-fill');
  assert.equal(CONVERGENCE_LINE_ID, 'osint-convergence-line');
  assert.equal(view.map.getSource('sg-nodes').data.features.length, 1);
  assert.equal(view.map.getSource('sg-nodes').data.features[0].id, 'n1');
  assert.equal(view.map.getSource(CONVERGENCE_SOURCE_ID).data.features.length, 1);
  const src = readFileSync(root + 'explore/shared/convergence.js', 'utf8');
  assert.doesNotMatch(src, /from ['"][^'"]*(?:sqlite|neo4j|opensearch|\/graph\.js|\/wiki)/);
  for (const spec of [...src.matchAll(/from ['"]([^'"]+)['"]/g)].map(match => match[1])) assert.ok(spec.startsWith('.'), spec);
  const pkg = JSON.parse(readFileSync(root + 'package.json', 'utf8'));
  assert.equal(pkg.dependencies['h3-js'], '^4.5.0');
});

function stubMap() {
  const sources = new Map();
  const layers = new Set();
  const map = {
    getSource(id) { return sources.get(id) || null; },
    addSource(id, spec) {
      sources.set(id, { data: spec?.data || { type: 'FeatureCollection', features: [] }, setData(data) { this.data = data; } });
    },
    getLayer(id) { return layers.has(id) ? { id } : undefined; },
    addLayer(layer) { layers.add(layer.id); },
  };
  map.addSource('sg-nodes', { data: { type: 'FeatureCollection', features: [{ type: 'Feature', id: 'n1' }] } });
  map.addSource('sg-links', { data: { type: 'FeatureCollection', features: [{ type: 'Feature', id: 'e1' }] } });
  map.addLayer({ id: 'sg-nodes' });
  map.addLayer({ id: 'sg-links' });
  return map;
}
