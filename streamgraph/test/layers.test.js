// PR A: layer catalog, opt-in globe, saved-view and URL persistence. Offline node:test.
// STREAMGRAPH_LAYERS=broken (see explore/shared/layers.js) is proved by test/wrong-layers.test.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { normalizeViewState } from '../explore/shared/saved-views.js';
import { MapView } from '../explore/client/map.js';
import {
  GROUP_LABEL, GROUP_ORDER, LAYER_CATALOG, CATALOG_BY_ID, GLOBE_LOSS_NOTICE,
  panelModel, defaultLayerState, layerTooltip, decorateRow, countBadge, drawnCount, freshnessBadge,
  applyVisibilityToggle, captureMapBlock, resolveMapPersistence, writeLayerUrl, urlLayerInput, isLayerOn,
  globeSwitch, contextLossNotice, loadDisabledExternalLayers, resetOutboundLog, outboundLogSnapshot,
  projectionTypeAfterStyleLoad, groupOnCount,
} from '../explore/shared/layers.js';

const html = readFileSync(fileURLToPath(new URL('../explore/public/index.html', import.meta.url)), 'utf8');
const mapSection = html.slice(html.indexOf('id="map-section"'), html.indexOf('id="er-section"'));
const rowHtml = id => {
  const marker = `data-layer="${id}"`;
  const start = mapSection.indexOf(marker);
  assert.ok(start >= 0, id);
  return mapSection.slice(start, mapSection.indexOf('data-layer=', start + marker.length));
};

function stubMap() {
  const sources = new Map();
  const layers = new Set();
  const paint = [];
  const on = {}; const once = {};
  let projection = { type: 'mercator' };
  const cam = { center: [12.5, -3.25], zoom: 4.5, bearing: 10, pitch: 20 };
  const canvas = { listeners: {}, addEventListener(type, fn) { (this.listeners[type] ||= []).push(fn); } };
  const map = {
    canvas, paint,
    getSource(id) { return sources.get(id) || null; },
    addSource(id) { sources.set(id, { data: null, setData(d) { this.data = d; } }); },
    getLayer(id) { return layers.has(id) ? { id } : undefined; },
    addLayer(layer) { layers.add(layer.id); },
    setLayoutProperty() {},
    setPaintProperty(layer, prop, value) { paint.push([layer, prop, value]); },
    removeFeatureState() {},
    setFeatureState() {},
    setProjection(p) { projection = { type: p.type }; },
    getProjection() { return { type: projection.type }; },
    getCenter() { return { lng: cam.center[0], lat: cam.center[1] }; },
    getZoom() { return cam.zoom; },
    getBearing() { return cam.bearing; },
    getPitch() { return cam.pitch; },
    jumpTo(o) { if (o.center) cam.center = o.center.slice(); if (o.zoom != null) cam.zoom = o.zoom; if (o.bearing != null) cam.bearing = o.bearing; if (o.pitch != null) cam.pitch = o.pitch; },
    easeTo() {}, fitBounds() {}, resize() {},
    once(ev, fn) { (once[ev] ||= []).push(fn); },
    on(ev, fn) { (on[ev] ||= []).push(fn); },
    getCanvas() { return canvas; },
    boxZoom: { enable() {}, disable() {} },
    hasImage() { return false; },
    setStyle() {
      projection = { type: 'mercator' };
      const fns = [...(on['style.load'] || []), ...(once['style.load'] || [])];
      once['style.load'] = [];
      for (const fn of fns) fn();
    },
  };
  for (const id of ['sg-nodes', 'sg-links', 'sg-grid', 'sg-cl']) map.addSource(id);
  for (const id of ['sg-nodes', 'sg-nodes-sym', 'sg-nodes-halo', 'sg-links', 'sg-links-dashed', 'sg-grid-fill', 'sg-grid-line']) map.addLayer({ id });
  return map;
}

function view(opts = {}) {
  const notices = [];
  const mv = new MapView({}, {
    container: {}, config: { offlineData: { type: 'FeatureCollection', features: [] }, offlineAttribution: 'Natural Earth', styleUrl: { version: 8, sources: {}, layers: [] } },
    colors: { ocean: '#000', land: '#111', border: '#222', grid0: '#333', grid1: '#444', grid2: '#555', select: '#fff' },
    onNotice: message => notices.push(message), ...opts,
  });
  mv.map = stubMap();
  mv.addOverlays = () => { mv.overlayCalls = (mv.overlayCalls || 0) + 1; };
  mv.notices = notices;
  return mv;
}

const point = { id: 'n1', lon: 10, lat: 20, color: '#fff', size: 4, label: 'n1' };
const link = { id: 'e1', a: { lon: 10, lat: 20 }, b: { lon: 12, lat: 22 }, color: '#fff', width: 1 };

test('A-L1 layers panel renders three groups in order', () => {
  const at = id => mapSection.indexOf(`data-group="${id}"`);
  assert.deepEqual(GROUP_ORDER, ['streamgraph', 'public-osint', 'reference']);
  assert.ok(at('streamgraph') < at('public-osint') && at('public-osint') < at('reference'));
  assert.match(mapSection, />StreamGraph</);
  assert.match(mapSection, />Public OSINT</);
  assert.match(mapSection, />Reference</);
  assert.doesNotMatch(mapSection, /External public layers arrive in a later update/);
  assert.equal(CATALOG_BY_ID.has('osint.placeholder'), false);
  const model = panelModel();
  assert.deepEqual(model.groups.map(g => g.label), ['StreamGraph', 'Public OSINT', 'Reference']);
  assert.deepEqual(model.groups[1].rows.map(row => row.id), ['osint.usgs-quakes', 'osint.eonet', 'osint.gdacs', 'osint.nws-alerts', 'osint.bbc-world', 'osint.guardian-world', 'osint.cisa-kev', 'osint.cisa-advisories', 'osint.swpc', 'osint.celestrak', 'osint.ofac-sdn', 'osint.reliefweb', 'osint.crisiswatch']);
  for (const id of model.groups[1].rows.map(row => row.id)) {
    assert.match(rowHtml(id), /<input type="checkbox"/);
    assert.doesNotMatch(rowHtml(id), /checked/);
    assert.match(rowHtml(id), /class="layer-tag">external</);
    assert.match(rowHtml(id), />off</);
    assert.equal(model.groups[1].rows.find(row => row.id === id).defaultOn, false);
  }
  assert.equal(model.groups[0].onCount, 2);
  assert.equal(model.groups[1].onCount, 0);
  assert.equal(model.groups[2].onCount, 1);
});

test('A-L2 toggling Links hides link layers without changing graph data, selection, or filters', () => {
  const graph = { nodes: ['n1'], links: ['e1'] };
  const selection = new Set(['n1']);
  const filters = { hiddenTypes: ['Place'] };
  const next = applyVisibilityToggle({ state: defaultLayerState(), graph, selection, filters }, 'sg.links', false);
  assert.equal(next.state.links, false);
  assert.equal(next.state.points, true);
  assert.equal(next.graph, graph);
  assert.equal(next.selection, selection);
  assert.equal(next.filters, filters);
  const mv = view();
  mv.showLinks = true;
  mv.setData([point], [link]);
  assert.equal(mv.map.getSource('sg-nodes').data.features.length, 1);
  assert.equal(mv.map.getSource('sg-links').data.features.length, 1);
  mv.showLinks = false;
  mv.setData([point], [link]);
  assert.equal(mv.map.getSource('sg-links').data.features.length, 0, 'links layer draws nothing while off');
  assert.equal(mv.map.getSource('sg-nodes').data.features.length, 1, 'points stay in the source');
  assert.deepEqual(graph, { nodes: ['n1'], links: ['e1'] });
  mv.setPoints(false);
  const opacity = mv.map.paint.filter(([layer, prop]) => layer === 'sg-nodes' && prop === 'circle-opacity').at(-1);
  assert.ok(opacity && opacity[2] !== 1, 'points off uses opacity, the features stay');
});

test('A-L3 existing map controls are preserved', () => {
  for (const id of ['map-basemap', 'map-grid', 'map-res', 'map-points', 'map-links', 'map-cluster', 'map-fit', 'map-heat', 'map-heat-row', 'map-heat-status']) {
    assert.match(mapSection, new RegExp(`id="${id}"`), id);
  }
  assert.match(mapSection, /value="auto"/); assert.match(mapSection, /value="online"/); assert.match(mapSection, /value="offline"/);
  assert.match(mapSection, /value="none"/); assert.match(mapSection, /value="h3"/); assert.match(mapSection, /value="mgrs"/);
  assert.match(mapSection, /id="map-points"[^>]*checked/);
  assert.match(mapSection, /id="map-links"[^>]*checked/);
  const heat = rowHtml('sg.heat');
  assert.match(heat, /hidden/);
  assert.match(heat, /data-available="0"/);
});

test('A-L4 search filter narrows rows and clearing restores collapse', () => {
  const collapsed = { streamgraph: true };
  const narrowed = panelModel({ query: 'link', collapsed });
  assert.deepEqual(narrowed.groups.map(g => g.id), ['streamgraph']);
  assert.deepEqual(narrowed.groups[0].rows.map(r => r.id), ['sg.links']);
  assert.equal(narrowed.groups[0].expanded, false);
  assert.equal(narrowed.collapsed.streamgraph, true);
  const cleared = panelModel({ query: '   ', collapsed });
  assert.deepEqual(cleared.groups.map(g => g.id), ['streamgraph', 'public-osint', 'reference']);
  assert.equal(cleared.groups[0].expanded, false, 'collapse state is the one from before the filter');
  assert.ok(cleared.groups[0].rows.length > 1);
  const osint = panelModel({ query: 'osint' });
  assert.deepEqual(osint.groups.map(g => g.id), ['public-osint']);
});

test('A-L5 count badge equals drawn feature count', () => {
  const points = CATALOG_BY_ID.get('sg.points');
  const links = CATALOG_BY_ID.get('sg.links');
  const drawn = [{ t: 1 }, { t: 5 }, { t: 9 }].filter(n => n.t <= 5);
  assert.equal(countBadge({ entry: points, on: true, count: drawn.length }), '2');
  assert.equal(countBadge({ entry: points, on: false, count: drawn.length }), null);
  assert.equal(countBadge({ entry: links, on: true, count: null }), null);
  const stats = { points: drawn.length, links: 4, cells: 7, grid: { kind: 'h3' }, clusters: 3, heatCells: 5 };
  assert.equal(drawnCount(points, stats), 2);
  assert.equal(drawnCount(links, stats), 4);
  assert.equal(drawnCount(CATALOG_BY_ID.get('sg.grid'), stats), 7);
  assert.equal(countBadge({ entry: CATALOG_BY_ID.get('sg.grid'), on: true, count: drawnCount(CATALOG_BY_ID.get('sg.grid'), stats) }), '7');
  assert.equal(drawnCount(CATALOG_BY_ID.get('sg.grid'), { ...stats, grid: { kind: 'none' } }), null);
});

test('A-L6 row tooltip shows source and license', () => {
  for (const id of ['sg.points', 'sg.links', 'sg.grid', 'ref.basemap', 'osint.usgs-quakes', 'osint.swpc', 'osint.celestrak', 'osint.ofac-sdn', 'osint.reliefweb', 'osint.crisiswatch']) {
    const tip = layerTooltip(CATALOG_BY_ID.get(id));
    assert.match(tip, /^Source: /);
    assert.match(tip, /License: /);
    assert.match(rowHtml(id), new RegExp(`title="${tip.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`));
    assert.equal(decorateRow(CATALOG_BY_ID.get(id)).title, tip);
  }
  assert.match(layerTooltip(CATALOG_BY_ID.get('ref.basemap')), /Natural Earth, public domain/);
});

test('A-L7 toggles are labeled checkboxes and group headers expose expanded state', () => {
  for (const id of ['map-points', 'map-links', 'map-cluster', 'map-heat']) {
    assert.match(mapSection, new RegExp(`<label[\\s\\S]*?<input type="checkbox" id="${id}"`));
  }
  assert.equal((mapSection.match(/aria-expanded="true"/g) || []).length, 4);
  assert.match(mapSection, /aria-controls="layers-streamgraph"/);
  assert.match(mapSection, /aria-controls="layers-convergence"/);
  assert.match(mapSection, /<label[\s\S]*?<input type="checkbox" id="convergence-toggle">/);
  assert.match(mapSection, /<label[\s\S]*?<input type="checkbox" id="convergence-graph">/);
  assert.match(mapSection, /aria-label="Filter layers"/);
  assert.match(mapSection, /role="group" aria-label="Map projection"/);
  const model = panelModel();
  for (const row of model.rows.filter(r => r.kind === 'toggle')) {
    assert.equal(row.controlType, 'checkbox');
    assert.ok(row.label);
  }
  for (const group of model.groups) assert.equal(group.expanded, true);
  assert.equal(model.rows.find(r => r.id === 'osint.usgs-quakes').controlType, 'checkbox');
  assert.equal(groupOnCount('streamgraph', defaultLayerState()), 2);
});

test('A-G1 fresh load defaults to flat', () => {
  const resolved = resolveMapPersistence({ saved: null, url: {} });
  assert.equal(resolved.projection, 'flat');
  const mv = view();
  assert.equal(mv.projection, 'flat');
  assert.match(mapSection, /id="proj-flat"[^>]*aria-pressed="true"/);
  assert.match(mapSection, /id="proj-globe"[^>]*aria-pressed="false"/);
});

test('A-G2 globe toggle sets globe projection on the same map and keeps overlays', () => {
  const mv = view();
  const same = mv.map;
  mv.showLinks = true;
  mv.setData([point], [link]);
  const before = mv.map.getSource('sg-nodes').data.features.length;
  const cam = mv.getCamera();
  assert.equal(mv.setProjectionMode('globe'), true);
  assert.equal(mv.map, same);
  assert.equal(mv.map.getProjection().type, 'globe');
  assert.equal(mv.projection, 'globe');
  assert.equal(mv.map.getSource('sg-nodes').data.features.length, before);
  assert.equal(mv.map.getSource('sg-links').data.features.length, 1);
  assert.deepEqual(mv.getCamera().center, cam.center);
  assert.equal(mv.getCamera().zoom, cam.zoom);
});

test('A-G3 basemap switch keeps globe', async () => {
  const mv = view();
  mv.projection = 'globe';
  mv.applyChosenProjection();
  mv.setCamera({ center: [4, 5], zoom: 3, bearing: 6, pitch: 7 });
  await mv.setBasemap('offline');
  assert.equal(mv.map.getProjection().type, 'globe');
  assert.equal(projectionTypeAfterStyleLoad(mv.projection), 'globe');
  assert.deepEqual(mv.getCamera(), { center: [4, 5], zoom: 3, bearing: 6, pitch: 7 });
  await mv.setBasemap('online');
  assert.equal(mv.map.getProjection().type, 'globe');
  assert.ok(mv.overlayCalls >= 2, 'overlays are added again after each style load');
});

test('A-G4 context loss in globe falls back to flat with a non-blocking notice', () => {
  const mv = view();
  mv.bindContextLoss();
  mv.setProjectionMode('globe');
  mv.setCamera({ center: [-70, 40], zoom: 2.5, bearing: 1, pitch: 2 });
  const loss = { prevented: false, preventDefault() { this.prevented = true; } };
  const canvasHandlers = mv.map.getCanvas().listeners.webglcontextlost;
  assert.ok(canvasHandlers?.length >= 1, 'the canvas listens for webglcontextlost');
  for (const fn of canvasHandlers) fn(loss);
  assert.equal(loss.prevented, true);
  assert.equal(mv.projection, 'flat');
  assert.equal(mv.map.getProjection().type, 'mercator');
  assert.deepEqual(mv.getCamera().center, [-70, 40]);
  assert.equal(mv.getCamera().zoom, 2.5);
  assert.deepEqual(mv.notices, [GLOBE_LOSS_NOTICE]);
  const notice = contextLossNotice();
  assert.equal(notice.blocking, false);
  assert.equal(notice.dismissible, true);
  assert.match(mapSection, /id="layers-notice"[\s\S]*role="status"/);
  assert.match(mapSection, /id="layers-notice-dismiss"/);
  assert.doesNotMatch(mapSection, /<dialog[^>]*layers-notice/);
  const again = view();
  again.projection = 'flat';
  again.onContextLost();
  assert.deepEqual(again.notices, [], 'a loss while flat keeps the existing behavior');
  assert.equal(again.setProjectionMode('globe'), true, 'globe stays available and is not turned back on by itself');
  const blocked = globeSwitch({ webgl: false });
  assert.equal(blocked.disabled, true);
  assert.match(blocked.title, /WebGL/);
  assert.equal(resolveMapPersistence({ url: { proj: 'globe' }, webgl: false }).projection, 'flat');
});

test('A-P1 saved view round trip keeps layers and globe', () => {
  const live = { points: true, links: false, cluster: true, heat: false, ports: false, grid: { kind: 'h3', resolution: 2 }, basemap: 'offline', projection: 'globe' };
  const block = captureMapBlock(live, { mode: 'map', camera: { center: [1, 2], zoom: 3, bearing: 0, pitch: 0 } });
  const warnings = [];
  const normalized = normalizeViewState({ version: 1, map: block }, warnings);
  assert.equal(normalized.map.projection, 'globe');
  assert.equal(normalized.map.links, false);
  assert.equal(normalized.map.cluster, true);
  assert.deepEqual(normalized.map.grid, { kind: 'h3', resolution: 2 });
  const again = resolveMapPersistence({ saved: normalized.map, url: {}, warnings });
  assert.equal(again.projection, 'globe');
  assert.equal(again.links, false);
  assert.equal(again.points, true);
  assert.equal(again.cluster, true);
  assert.equal(again.grid.kind, 'h3');
  assert.equal(again.grid.resolution, 2);
  assert.equal(again.basemap, 'offline');
  const url = writeLayerUrl('http://127.0.0.1/explore?view=bay', live);
  assert.equal(url.searchParams.get('proj'), 'globe');
  const fromUrl = resolveMapPersistence({ saved: null, url: urlLayerInput(url.searchParams) });
  assert.equal(fromUrl.projection, 'globe');
  assert.equal(fromUrl.links, false);
  assert.equal(fromUrl.cluster, true);
});

test('A-P2 old saved views load with flat projection and today defaults', () => {
  const warnings = [];
  const normalized = normalizeViewState({ map: { mode: 'map', camera: { center: [0, 0], zoom: 2 } } }, warnings);
  assert.equal(normalized.map.projection, undefined);
  assert.equal(normalized.map.layers, undefined);
  assert.equal(normalized.map.points, true);
  assert.equal(normalized.map.links, true);
  assert.equal(normalized.map.cluster, false);
  assert.equal(normalized.map.heat, false);
  assert.deepEqual(normalized.map.grid, { kind: 'none', resolution: 3 });
  const resolved = resolveMapPersistence({ saved: normalized.map, url: {} });
  assert.equal(resolved.projection, 'flat');
  assert.equal(resolved.points, true);
  assert.equal(resolved.links, true);
  assert.equal(resolved.cluster, false);
  assert.equal(resolved.grid.kind, 'none');
  assert.equal(resolved.basemap, 'auto');
  assert.equal(warnings.length, 0);
});

test('A-P3 URL params override saved view and invalid values are ignored', () => {
  const saved = normalizeViewState({ map: { mode: 'map', projection: 'flat', points: true, links: true, cluster: false, heat: false, basemap: 'auto', grid: { kind: 'none', resolution: 4 }, layers: ['sg.points', 'sg.links', 'sg.grid=none', 'ref.basemap=auto'] } }).map;
  const over = resolveMapPersistence({ saved, url: { hasLayers: true, layers: 'sg.links,sg.grid=mgrs', proj: 'globe' } });
  assert.equal(over.projection, 'globe');
  assert.equal(over.links, true);
  assert.equal(over.points, false);
  assert.equal(over.grid.kind, 'mgrs');
  assert.equal(over.grid.resolution, 4, 'resolution stays with the saved grid field');
  const warnings = [];
  const bad = resolveMapPersistence({ saved: { ...saved, projection: 'globe' }, url: { hasLayers: true, layers: 'not-a-layer,sg.points', proj: 'cube' }, warnings });
  assert.equal(bad.projection, 'globe');
  assert.equal(bad.points, true);
  assert.equal(bad.links, false);
  assert.ok(warnings.some(w => /unknown layer not-a-layer/.test(w)));
  assert.ok(warnings.some(w => /proj cube ignored/.test(w)));
  const normWarnings = [];
  const norm = normalizeViewState({ map: { mode: 'map', layers: ['sg.points', 'osint.nope'], projection: 'cube' } }, normWarnings);
  assert.deepEqual(norm.map.layers, ['sg.points']);
  assert.equal(norm.map.projection, undefined);
  assert.ok(normWarnings.some(w => /unknown layer osint.nope/.test(w)));
  assert.ok(normWarnings.some(w => /map.projection cube ignored/.test(w)));
});

test('saved view fields win when the layers list disagrees', () => {
  const resolved = resolveMapPersistence({ saved: { points: false, links: true, cluster: false, heat: false, grid: { kind: 'none', resolution: 3 }, basemap: 'online', layers: ['sg.points', 'sg.grid=h3', 'ref.basemap=offline'] }, url: {} });
  assert.equal(resolved.points, false);
  assert.equal(resolved.links, true);
  assert.equal(resolved.grid.kind, 'none');
  assert.equal(resolved.basemap, 'online');
});

test('B-P8 disabled external layer makes no outbound request on load', async () => {
  resetOutboundLog();
  const calls = [];
  const fetchImpl = async url => { calls.push(String(url)); return { ok: false, status: 0 }; };
  const result = await loadDisabledExternalLayers({ fetchImpl });
  assert.equal(result.fetched, false);
  assert.deepEqual(calls, []);
  assert.deepEqual(outboundLogSnapshot(), []);
  assert.equal(CATALOG_BY_ID.has('osint.placeholder'), false);
  for (const id of ['osint.usgs-quakes', 'osint.eonet', 'osint.gdacs', 'osint.nws-alerts', 'osint.bbc-world', 'osint.guardian-world', 'osint.cisa-kev', 'osint.cisa-advisories', 'osint.swpc', 'osint.celestrak', 'osint.ofac-sdn', 'osint.reliefweb', 'osint.crisiswatch']) {
    assert.equal(CATALOG_BY_ID.get(id).defaultOn, false);
    assert.equal(CATALOG_BY_ID.get(id).origin, 'external');
    assert.equal(isLayerOn(CATALOG_BY_ID.get(id), defaultLayerState()), false);
  }
  assert.equal(freshnessBadge(CATALOG_BY_ID.get('osint.usgs-quakes'), { live: true }), 'off');
  assert.equal(freshnessBadge(CATALOG_BY_ID.get('sg.points'), { live: true }), 'live');
  assert.equal(freshnessBadge(CATALOG_BY_ID.get('sg.points'), { live: false }), null);
});

test('A-D1 layer catalog adds no dependency', () => {
  const pkg = JSON.parse(readFileSync(fileURLToPath(new URL('../package.json', import.meta.url)), 'utf8'));
  assert.equal(pkg.dependencies['maplibre-gl'], '^6.18.0');
  assert.equal(pkg.dependencies['world-monitor'], undefined);
  for (const file of ['explore/shared/layers.js', 'explore/client/map.js']) {
    const src = readFileSync(fileURLToPath(new URL('../' + file, import.meta.url)), 'utf8');
    for (const spec of [...src.matchAll(/from ['"]([^'"]+)['"]/g)].map(m => m[1])) assert.ok(spec.startsWith('.'), `${file} imports ${spec}`);
  }
  assert.equal(LAYER_CATALOG.filter(entry => entry.origin === 'external' && entry.kind === 'toggle').length, 13);
  assert.equal(pkg.dependencies['fast-xml-parser'], undefined);
  assert.equal(pkg.devDependencies?.['fast-xml-parser'], undefined);
});
