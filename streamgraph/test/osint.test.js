// PR B: loopback OSINT proxy, in-repo RSS/XML reader, and untrusted map/list layers (batch 1 and batch 2).
// Upstream calls stay on a local fake server. STREAMGRAPH_OSINT=broken is proved by test/wrong-osint.test.js.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MapView } from '../explore/client/map.js';
import { CATALOG_BY_ID, layerTooltip } from '../explore/shared/layers.js';
import { parseFeed, xmlRecords } from '../explore/shared/rss.js';
import {
  LIMITS, OSINT_USER_AGENT, assertPublicAllowlist, createOsintProxy, externalLayersEnabled,
  handleOsintRequest, isPrivateHost, productionLayers,
} from '../explore/server/osint-proxy.js';
import {
  BATCH2_IDS, DISABLED_MESSAGE, OSINT_BY_ID, OSINT_LAYERS, TEXT_CAP, UNTRUSTED_LABEL, assignOsintSources, batch2Catalogued, commitExternalRead, emptySinks,
  filterOsintByTime, freshnessLabel, itemsToFeatures, listViewModel, normalizeLayer, openExternalCard, plainText, requestWriteFromOsint,
  runPageLoad, safeLink, sinkDigest,
} from '../explore/shared/osint.js';

const root = fileURLToPath(new URL('../', import.meta.url));
const html = readFileSync(fileURLToPath(new URL('../explore/public/index.html', import.meta.url)), 'utf8');
const quake = {
  type: 'FeatureCollection',
  metadata: { generated: 1700000000000 },
  features: [{ type: 'Feature', id: 'us100', geometry: { type: 'Point', coordinates: [-122.4, 37.8, 10] }, properties: { mag: 4.6, place: 'near test', title: 'M 4.6 - near test', time: 1700000000000, url: 'https://earthquake.usgs.gov/earthquakes/eventpage/us100' } }],
};

function featureCollection(count, title = 'Event') {
  const features = [];
  for (let i = 0; i < count; i++) features.push({ type: 'Feature', id: `id-${i}`, geometry: { type: 'Point', coordinates: [i % 180, (i % 80) - 40] }, properties: { title: `${title} ${i}`, time: 1700000000000 + i, url: `https://example.com/e/${i}` } });
  return JSON.stringify({ type: 'FeatureCollection', features });
}

function listen(handler) {
  const sockets = new Set();
  const server = createServer(handler);
  server.on('connection', socket => { sockets.add(socket); socket.on('close', () => sockets.delete(socket)); });
  return new Promise(resolve => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({
        port,
        close: () => { for (const socket of sockets) socket.destroy(); return new Promise(done => server.close(done)); },
      });
    });
  });
}

function isolationBody(layer) {
  if (layer.format === 'rss') return '<rss><channel><item><title>One</title><link>https://example.com/a</link><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item></channel></rss>';
  if (layer.format === 'swpc') return JSON.stringify([{ time_tag: '2026-12-09T00:00:00', Kp: 3, a_running: 15, station_count: 8 }]);
  if (layer.format === 'celestrak') return JSON.stringify([{ OBJECT_NAME: 'ISS (ZARYA)', OBJECT_ID: '1998-067A', EPOCH: '2026-12-09T21:44:06.443232', NORAD_CAT_ID: 25544 }]);
  if (layer.format === 'ofac') return '<sdnList><publshInformation><Publish_Date>12/09/2026</Publish_Date></publshInformation><sdnEntry><uid>36</uid><lastName>EXAMPLE</lastName><sdnType>Entity</sdnType></sdnEntry></sdnList>';
  return JSON.stringify(quake);
}

function testProxy(port, extra = {}) {
  const layers = OSINT_LAYERS.map(layer => ({ ...layer, upstream: `http://127.0.0.1:${port}/${layer.id}`, hosts: new Set(['127.0.0.1']) }));
  return createOsintProxy({ layers, allowPrivate: true, now: extra.now || (() => Date.parse('2026-12-10T00:00:00Z')), ...extra });
}

test('B-P1 allowlist rejects unknown layer ids and client URLs', async () => {
  const hits = [];
  const server = await listen((req, res) => { hits.push(req.url); res.end('{}'); });
  try {
    const proxy = testProxy(server.port);
    const unknown = await handleOsintRequest('/api/explore/osint/osint.not-real', new URLSearchParams(), proxy);
    assert.equal(unknown.status, 404);
    assert.equal(unknown.body.error, 'unknown_layer');
    const sneaky = await handleOsintRequest('/api/explore/osint/osint.usgs-quakes', new URLSearchParams(`url=http://127.0.0.1:${server.port}/secret`), proxy);
    assert.equal(sneaky.body.error, 'url_rejected');
    assert.equal(sneaky.body.trust, 'UNTRUSTED');
    assert.deepEqual(hits, []);
    const direct = await proxy.get('osint.usgs-quakes', { clientUrl: 'https://evil.example/feed' });
    assert.equal(direct.body.error, 'url_rejected');
    assert.deepEqual(hits, []);
  } finally { await server.close(); }
});

test('B-P2 redirect to a non-allowlisted host is blocked and nothing is cached', async () => {
  let hits = 0;
  const server = await listen((req, res) => {
    hits++;
    res.writeHead(302, { Location: 'http://evil.example/secret' });
    res.end();
  });
  try {
    const proxy = testProxy(server.port);
    const first = await proxy.get('osint.usgs-quakes');
    assert.equal(first.body.error, 'blocked_redirect');
    assert.equal(first.body.freshness, 'error');
    assert.deepEqual(first.body.items, []);
    const second = await proxy.get('osint.usgs-quakes');
    assert.equal(second.body.error, 'blocked_redirect');
    assert.equal(hits, 2);
    assert.equal(proxy.cache.has('osint.usgs-quakes'), false);
  } finally { await server.close(); }
});

test('B-P3 two requests inside the TTL share one upstream fetch', async () => {
  let hits = 0;
  let ua = '';
  const server = await listen(async (req, res) => {
    hits++;
    ua = req.headers['user-agent'];
    await new Promise(resolve => setTimeout(resolve, 30));
    res.setHeader('content-type', 'application/geo+json');
    res.end(JSON.stringify(quake));
  });
  try {
    let clock = Date.parse('2026-12-10T00:00:00Z');
    const proxy = testProxy(server.port, { now: () => clock });
    const [a, b] = await Promise.all([proxy.get('osint.usgs-quakes'), proxy.get('osint.usgs-quakes')]);
    assert.equal(hits, 1);
    assert.equal(a.body.count, 1);
    assert.equal(b.body.count, 1);
    assert.equal(a.body.trust, 'UNTRUSTED');
    assert.equal(a.body.items[0].trust, 'UNTRUSTED');
    assert.equal(a.body.items[0].origin, 'external');
    assert.equal(ua, OSINT_USER_AGENT);
    clock += 1000;
    await proxy.get('osint.usgs-quakes');
    assert.equal(hits, 1);
    clock += OSINT_LAYERS[0].refreshMs;
    await proxy.get('osint.usgs-quakes');
    assert.equal(hits, 2);
  } finally { await server.close(); }
});

test('B-P4 an oversized upstream is aborted and the previous good cache is kept', async () => {
  assert.equal(LIMITS.maxBytes, 5 * 1024 * 1024);
  let n = 0;
  const server = await listen((req, res) => {
    n++;
    if (n === 1) { res.end(JSON.stringify(quake)); return; }
    res.end('{"features":[' + 'x'.repeat(4000) + ']}');
  });
  try {
    let clock = 0;
    const proxy = testProxy(server.port, { maxBytes: 800, now: () => clock });
    const good = await proxy.get('osint.usgs-quakes');
    assert.equal(good.body.items[0].title, 'M 4.6 - near test');
    clock = OSINT_LAYERS[0].refreshMs + 1;
    const stale = await proxy.get('osint.usgs-quakes');
    assert.equal(stale.body.error, 'too_large');
    assert.equal(stale.body.freshness, 'stale');
    assert.equal(stale.body.stale, true);
    assert.equal(stale.body.items[0].title, 'M 4.6 - near test');
    assert.equal(proxy.cache.get('osint.usgs-quakes').items[0].title, 'M 4.6 - near test');
  } finally { await server.close(); }
});

test('B-P5 items over the cap are dropped and marked truncated', async () => {
  assert.equal(LIMITS.maxItems, 2000);
  const server = await listen((req, res) => { res.end(featureCollection(2001)); });
  try {
    const proxy = testProxy(server.port);
    const result = await proxy.get('osint.usgs-quakes');
    assert.equal(result.body.truncated, true);
    assert.equal(result.body.dropped, 1);
    assert.equal(result.body.count, 2000);
    assert.equal(result.body.items.length, 2000);
  } finally { await server.close(); }
});

test('B-P6 a slow upstream times out and falls back to stale or an empty error', async () => {
  assert.equal(LIMITS.timeoutMs, 15000);
  let hang = false;
  const server = await listen((req, res) => { if (hang) return; res.end(JSON.stringify(quake)); });
  try {
    let clock = 0;
    const proxy = testProxy(server.port, { timeoutMs: 80, now: () => clock });
    const cold = createOsintProxy({
      layers: OSINT_LAYERS.map(layer => ({ ...layer, upstream: `http://127.0.0.1:${server.port}/hang`, hosts: new Set(['127.0.0.1']) })),
      allowPrivate: true, timeoutMs: 80, now: () => 0,
    });
    hang = true;
    const empty = await cold.get('osint.usgs-quakes');
    assert.equal(empty.body.error, 'timeout');
    assert.equal(empty.body.freshness, 'error');
    assert.deepEqual(empty.body.items, []);
    hang = false;
    const good = await proxy.get('osint.usgs-quakes');
    assert.equal(good.body.freshness, 'fresh');
    hang = true;
    clock = OSINT_LAYERS[0].refreshMs + 5;
    const stale = await proxy.get('osint.usgs-quakes');
    assert.equal(stale.body.error, 'timeout');
    assert.equal(stale.body.freshness, 'stale');
    assert.equal(stale.body.items[0].itemId, 'us100');
  } finally { await server.close(); }
});

test('B-P7 malformed JSON or XML keeps the previous cache and does not throw', async () => {
  let n = 0;
  const server = await listen((req, res) => {
    n++;
    res.setHeader('content-type', n === 1 ? 'application/geo+json' : 'application/xml');
    res.end(n === 1 ? JSON.stringify(quake) : '<rss><item><title>not closed');
  });
  try {
    let clock = 0;
    const proxy = testProxy(server.port, { now: () => clock });
    const good = await proxy.get('osint.usgs-quakes');
    assert.equal(good.body.items.length, 1);
    clock = OSINT_LAYERS[0].refreshMs + 1;
    const stale = await proxy.get('osint.usgs-quakes');
    assert.equal(stale.body.freshness, 'stale');
    assert.equal(stale.body.error, 'bad_json');
    assert.equal(stale.body.items[0].title, 'M 4.6 - near test');
    assert.equal(proxy.cache.get('osint.usgs-quakes').items.length, 1);
    assert.throws(() => normalizeLayer(OSINT_LAYERS.find(layer => layer.id === 'osint.bbc-world'), '<!DOCTYPE rss [<!ENTITY x "y">]><rss></rss>'), /bad_xml/);
  } finally { await server.close(); }
});

test('B-P8 disabled OSINT layer makes no outbound fetch on page load', async () => {
  const calls = [];
  const result = await runPageLoad({ fetchImpl: async url => { calls.push(String(url)); }, toggled: {} });
  assert.equal(result.fetched, false);
  assert.deepEqual(result.ids, []);
  assert.deepEqual(calls, []);
  for (const layer of OSINT_LAYERS) {
    assert.equal(CATALOG_BY_ID.get(layer.id).defaultOn, false);
    assert.match(html, new RegExp(`id="${layer.control}"`));
    assert.doesNotMatch(html.slice(html.indexOf(`id="${layer.control}"`), html.indexOf(`id="${layer.control}"`) + 80), /checked/);
  }
  const enabled = await runPageLoad({ fetchImpl: async url => { calls.push(String(url)); }, toggled: { 'osint.usgs-quakes': true } });
  assert.deepEqual(enabled.ids, ['osint.usgs-quakes']);
  assert.deepEqual(calls, ['/api/explore/osint/osint.usgs-quakes']);
});

test('B-P9 global switch off shows the disabled message and makes no request', async () => {
  assert.equal(externalLayersEnabled({}), true);
  assert.equal(externalLayersEnabled({ STREAMGRAPH_EXTERNAL_LAYERS: '0' }), false);
  const hits = [];
  const server = await listen((req, res) => { hits.push(req.url); res.end('{}'); });
  try {
    const proxy = testProxy(server.port, { enabled: false });
    const result = await proxy.get('osint.usgs-quakes');
    assert.equal(result.body.freshness, 'disabled');
    assert.equal(result.body.message, DISABLED_MESSAGE);
    assert.deepEqual(hits, []);
    assert.match(html, /External layers are disabled in settings/);
    const status = await handleOsintRequest('/api/explore/osint', new URLSearchParams(), proxy);
    assert.equal(status.body.enabled, false);
  } finally { await server.close(); }
});

test('B-L1 each OSINT layer normalizes to untrusted items', () => {
  const longTitle = 'A'.repeat(400);
  const fixtures = {
    'osint.usgs-quakes': JSON.stringify(quake),
    'osint.eonet': JSON.stringify({ events: [{ id: 'EONET_1', title: 'Wildfire', link: 'https://eonet.gsfc.nasa.gov/api/v3/events/EONET_1', geometry: [{ date: '2026-12-01T00:00:00Z', type: 'Point', coordinates: [-120, 35] }, { date: '2026-12-08T00:00:00Z', type: 'Point', coordinates: [-121, 36] }] }] }),
    'osint.gdacs': JSON.stringify({ features: [{ type: 'Feature', geometry: { type: 'Point', coordinates: [12.5, 41.9] }, properties: { eventid: 9, name: `<b>${longTitle}</b>`, fromdate: '2026-12-09T00:00:00Z', htmldescription: '<p>body</p>', url: { report: 'https://www.gdacs.org/report.aspx?eventid=9' } } }] }),
    'osint.nws-alerts': JSON.stringify({ features: [
      { id: 'https://api.weather.gov/alerts/1', geometry: { type: 'Polygon', coordinates: [[[-100, 40], [-100, 41], [-99, 41], [-100, 40]]] }, properties: { id: 'urn:1', headline: 'Wind warning', sent: '2026-12-09T12:00:00Z', web: 'https://api.weather.gov/alerts/1' } },
      { id: 'https://api.weather.gov/alerts/2', geometry: null, properties: { id: 'urn:2', event: 'Zone alert', sent: '2026-12-09T12:05:00Z', web: 'https://api.weather.gov/alerts/2' } },
    ] }),
    'osint.bbc-world': `<?xml version="1.0"?><rss><channel><item><title>Quake &amp; <b>flood</b></title><link>https://www.bbc.co.uk/news/world-1</link><guid>bbc-1</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate><description><p>article body</p></description></item></channel></rss>`,
    'osint.guardian-world': `<?xml version="1.0"?><rss><channel><item><title>Guardian headline</title><link>https://www.theguardian.com/world/story</link><guid>g-1</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate><description>story body</description></item></channel></rss>`,
    'osint.cisa-kev': JSON.stringify({ dateReleased: '2026-12-09T00:00:00Z', vulnerabilities: [{ cveID: 'CVE-2026-0001', vulnerabilityName: 'Widget RCE', dateAdded: '2026-12-01', shortDescription: 'A bug', notes: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog' }, { cveID: 'CVE-2026-0002', vulnerabilityName: 'Other', dateAdded: '2026-12-02', notes: 'javascript:alert(1)' }] }),
    'osint.cisa-advisories': `<?xml version="1.0"?><rss><channel><item><title>Advisory title</title><link>https://www.cisa.gov/news-events/cybersecurity-advisories/aa00-000a</link><guid>aa00</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate><description>Apply the update.</description></item></channel></rss>`,
    'osint.swpc': JSON.stringify([
      { time_tag: '2026-12-09T18:00:00', Kp: 2.33, a_running: 9, station_count: 8 },
      { time_tag: '2026-12-09T21:00:00', Kp: 6.33, a_running: 80, station_count: 8 },
    ]),
    'osint.celestrak': JSON.stringify([{ OBJECT_NAME: 'ISS (ZARYA)', OBJECT_ID: '1998-067A', EPOCH: '2026-12-09T21:44:06.443232', NORAD_CAT_ID: 25544, MEAN_MOTION: 15.49 }]),
    'osint.ofac-sdn': '<?xml version="1.0"?><sdnList><publshInformation><Publish_Date>12/09/2026</Publish_Date><Record_Count>2</Record_Count></publshInformation><sdnEntry><uid>2674</uid><firstName>Abu</firstName><lastName><b>ABBAS</b></lastName><title>Director</title><sdnType>Individual</sdnType><programList><program>SDGT</program><program>IRAN</program></programList><akaList><aka><uid>1795</uid><lastName>ZAYDAN</lastName><firstName>Muhammad</firstName></aka></akaList></sdnEntry><sdnEntry><uid>36</uid><lastName>EXAMPLE AIR</lastName><sdnType>Entity</sdnType><programList><program>CUBA</program></programList></sdnEntry></sdnList>',
    'osint.reliefweb': `<?xml version="1.0"?><rss><channel><item><title>${'R'.repeat(400)}</title><link>javascript:alert(1)</link><guid>rw-bad</guid><pubDate>Thu, 10 Dec 2026 12:00:00 +0000</pubDate><description>&lt;p&gt;Flooding&lt;/p&gt;</description></item><item><title>Flood report</title><link>https://reliefweb.int/report/flood</link><guid>rw-1</guid><pubDate>Thu, 10 Dec 2026 12:00:00 +0000</pubDate><description>People displaced.</description></item></channel></rss>`,
    'osint.crisiswatch': '<?xml version="1.0"?><rss><channel><item><title>Decoding the political logic</title><link>https://www.crisisgroup.org/cmt/example</link><guid isPermaLink="false">28645</guid><pubDate>Monday, December 7, 2026 - 13:59</pubDate><description>&lt;p&gt;&lt;em&gt;Starvation&lt;/em&gt; continues.&lt;/p&gt;</description></item></channel></rss>',
  };
  for (const layer of OSINT_LAYERS) {
    const parsed = normalizeLayer(layer, fixtures[layer.id]);
    assert.ok(parsed.items.length >= 1, layer.id);
    for (const item of parsed.items) {
      assert.equal(item.layerId, layer.id);
      assert.ok(item.itemId);
      assert.equal(typeof item.title, 'string');
      assert.ok(item.title.length > 0 && item.title.length <= TEXT_CAP);
      assert.equal(item.provider, layer.provider);
      assert.equal(item.license, layer.license);
      assert.equal(item.trust, 'UNTRUSTED');
      assert.equal(item.origin, 'external');
      assert.equal(item.link == null || /^https?:\/\//.test(item.link), true);
    }
  }
  const eonet = normalizeLayer(OSINT_LAYERS[1], fixtures['osint.eonet']);
  assert.deepEqual(eonet.items[0].geometry.coordinates, [-121, 36]);
  const nws = normalizeLayer(OSINT_LAYERS[3], fixtures['osint.nws-alerts']);
  assert.equal(nws.items[0].geometry.type, 'Polygon');
  assert.equal(nws.items[1].geometry, null);
  const gdacs = normalizeLayer(OSINT_LAYERS[2], fixtures['osint.gdacs']);
  assert.equal(gdacs.items[0].title.length, TEXT_CAP);
  assert.doesNotMatch(gdacs.items[0].title, /[<>]/);
  const bbc = normalizeLayer(OSINT_LAYERS[4], fixtures['osint.bbc-world']);
  assert.equal(bbc.items[0].title, 'Quake & flood');
  assert.equal(bbc.items[0].summary, undefined);
  const kev = normalizeLayer(OSINT_LAYERS[6], fixtures['osint.cisa-kev']);
  assert.equal(kev.items[1].link, null);
  assert.match(kev.items[0].link, /^https:\/\/www\.cisa\.gov\//);
  const swpc = normalizeLayer(OSINT_BY_ID.get('osint.swpc'), fixtures['osint.swpc']);
  assert.equal(swpc.items[1].title, 'Kp 6.33');
  assert.match(swpc.items[1].summary, /geomagnetic storm/);
  assert.equal(swpc.items[1].geometry, null);
  assert.equal(swpc.upstreamTime, '2026-12-09T21:00:00.000Z');
  const legacy = normalizeLayer(OSINT_BY_ID.get('osint.swpc'), JSON.stringify([['time_tag', 'Kp', 'a_running', 'station_count'], ['2026-12-09 00:00:00.000', '2.33', '9', '8']]));
  assert.equal(legacy.items.length, 1);
  assert.equal(legacy.items[0].title, 'Kp 2.33');
  assert.equal(legacy.items[0].time, '2026-12-09T00:00:00.000Z');
  const sats = normalizeLayer(OSINT_BY_ID.get('osint.celestrak'), fixtures['osint.celestrak']);
  assert.equal(sats.items[0].itemId, '25544');
  assert.equal(sats.items[0].title, 'ISS (ZARYA)');
  assert.equal(sats.items[0].geometry, null);
  assert.equal(sats.items[0].time, '2026-12-09T21:44:06.443Z');
  assert.equal(JSON.stringify(sats.items[0]).includes('MEAN_MOTION'), false);
  const ofac = normalizeLayer(OSINT_BY_ID.get('osint.ofac-sdn'), fixtures['osint.ofac-sdn']);
  assert.equal(ofac.items[0].itemId, '2674');
  assert.equal(ofac.items[0].title, 'Abu ABBAS');
  assert.doesNotMatch(ofac.items[0].title, /[<>]/);
  assert.equal(ofac.items[0].summary, 'Individual · Director · SDGT, IRAN');
  assert.equal(ofac.items[0].link, null);
  assert.equal(ofac.items[0].geometry, null);
  assert.equal(ofac.items[1].title, 'EXAMPLE AIR');
  assert.equal(ofac.upstreamTime, '2026-12-09T00:00:00.000Z');
  const relief = normalizeLayer(OSINT_BY_ID.get('osint.reliefweb'), fixtures['osint.reliefweb']);
  assert.equal(relief.items[0].title.length, TEXT_CAP);
  assert.equal(relief.items[0].link, null);
  assert.equal(relief.items[0].summary, 'Flooding');
  assert.equal(relief.items[1].link, 'https://reliefweb.int/report/flood');
  const watch = normalizeLayer(OSINT_BY_ID.get('osint.crisiswatch'), fixtures['osint.crisiswatch']);
  assert.equal(watch.items[0].itemId, '28645');
  assert.equal(watch.items[0].time, '2026-12-07T13:59:00.000Z');
  assert.equal(watch.items[0].summary, 'Starvation continues.');
  assert.doesNotMatch(watch.items[0].summary, /[<>]/);
  assert.throws(() => normalizeLayer(OSINT_BY_ID.get('osint.swpc'), '{"Kp":1}'), /bad_json/);
  assert.throws(() => normalizeLayer(OSINT_BY_ID.get('osint.celestrak'), '{"member":[]}'), /bad_json/);
  assert.throws(() => normalizeLayer(OSINT_BY_ID.get('osint.ofac-sdn'), '<html><body>nope</body></html>'), /bad_xml/);
  assert.throws(() => normalizeLayer(OSINT_BY_ID.get('osint.ofac-sdn'), '<sdnList><sdnEntry><uid>1</uid>'), /bad_xml/);
});

test('B-L2 external features stay on osint sources', () => {
  const item = normalizeLayer(OSINT_LAYERS[0], JSON.stringify(quake)).items[0];
  const before = { 'sg-nodes': { type: 'FeatureCollection', features: [{ type: 'Feature', id: 'graph', geometry: { type: 'Point', coordinates: [1, 2] }, properties: { id: 'n1' } }] }, 'sg-links': { type: 'FeatureCollection', features: [{ type: 'Feature', id: 'e1' }] } };
  const after = assignOsintSources(before, { 'osint.usgs-quakes': [item] });
  assert.deepEqual(after['sg-nodes'].features, before['sg-nodes'].features);
  assert.deepEqual(after['sg-links'].features, before['sg-links'].features);
  assert.equal(after['osint-usgs-quakes'].features.length, 1);
  assert.equal(after['osint-usgs-quakes'].features[0].properties.trust, 'UNTRUSTED');
  assert.equal(after['osint-usgs-quakes'].features[0].properties.origin, 'external');
  const mv = new MapView({}, { container: {}, config: {}, colors: {}, onOsint() {} });
  mv.map = stubMap();
  mv.showLinks = true;
  mv.setData([{ id: 'n1', lon: 1, lat: 2, color: '#fff', size: 4, label: 'n1' }], []);
  const graphCount = mv.map.getSource('sg-nodes').data.features.length;
  mv.setOsint('osint.usgs-quakes', [item]);
  assert.equal(mv.map.getSource('sg-nodes').data.features.length, graphCount);
  assert.equal(mv.map.getSource('osint-usgs-quakes').data.features[0].properties.trust, 'UNTRUSTED');
  assert.equal(mv.map.getLayer('osint-usgs-quakes-point').id, 'osint-usgs-quakes-point');
  assert.equal(mv.map.getSource('sg-links').data.features.length, 0);
});

test('B-L3 feed titles that contain HTML are plain text', () => {
  assert.equal(plainText('<b>Hi</b>'), 'Hi');
  assert.equal(plainText('<script>alert(1)</script>Quake'), 'Quake');
  assert.equal(plainText('Quake &amp; <i>flood</i>'), 'Quake & flood');
  assert.doesNotMatch(plainText('<img src=x onerror=alert(1)>'), /[<>]/);
  const items = normalizeLayer(OSINT_LAYERS[4], '<rss><channel><item><title><b>Headline</b></title><link>https://www.bbc.co.uk/news/1</link><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item></channel></rss>').items;
  const view = listViewModel({ 'osint.bbc-world': { items } }, { toggled: { 'osint.bbc-world': true } });
  assert.equal(view.sections[0].items[0].title, 'Headline');
  assert.equal(view.sections[0].items[0].textOnly, true);
  assert.deepEqual(view.actions, []);
});

test('B-L4 javascript and data links are dropped', () => {
  assert.equal(safeLink('javascript:alert(1)'), null);
  assert.equal(safeLink('data:text/html,hi'), null);
  assert.equal(safeLink('https://example.com/a'), 'https://example.com/a');
  assert.equal(safeLink('http://example.com/a'), 'http://example.com/a');
  const items = normalizeLayer(OSINT_LAYERS[4], '<rss><channel><item><title>Bad</title><link>javascript:alert(1)</link><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item><item><title>Data</title><link>data:text/html,hi</link></item><item><title>Ok</title><link>https://www.bbc.co.uk/news/ok</link><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item></channel></rss>').items;
  assert.equal(items[0].link, null);
  assert.equal(items[1].link, null);
  assert.equal(items[2].link, 'https://www.bbc.co.uk/news/ok');
});

test('B-F1 freshness badges are fresh, stale, error, disabled, and off', () => {
  const now = Date.parse('2026-12-10T00:00:00Z');
  const ttlMs = 5 * 60 * 1000;
  assert.equal(freshnessLabel({ enabled: false, on: true, now, ttlMs }), 'disabled');
  assert.equal(freshnessLabel({ enabled: true, on: false, now, ttlMs }), 'off');
  assert.equal(freshnessLabel({ enabled: true, on: true, error: 'timeout', now, ttlMs }), 'error');
  assert.equal(freshnessLabel({ enabled: true, on: true, fetchedAt: now - 4 * 60 * 1000, ttlMs, now }), 'fresh 4 min');
  assert.equal(freshnessLabel({ enabled: true, on: true, fetchedAt: now - 2 * 60 * 60 * 1000, ttlMs, now }), 'stale 2 h');
  assert.equal(freshnessLabel({ enabled: true, on: true, fetchedAt: now - 60 * 1000, stale: true, error: 'too_large', ttlMs, now }), 'stale 1 min');
});

test('B-T1 external OSINT is not written to graph stores', () => {
  const sinks = emptySinks();
  const before = sinkDigest(sinks);
  for (const layer of OSINT_LAYERS) {
    const parsed = normalizeLayer(layer, isolationBody(layer));
    if (BATCH2_IDS.includes(layer.id)) assert.ok(parsed.items.length >= 1 && parsed.items.every(item => item.trust === 'UNTRUSTED' && item.geometry == null), layer.id);
    const committed = commitExternalRead({ layerId: layer.id, items: parsed.items }, sinks);
    assert.equal(committed.wrote, false);
    assert.equal(committed.after, before);
  }
  assert.equal(sinkDigest(sinks), before);
  assert.equal(sinks.graph.rows.length, 0);
  assert.equal(sinks.neo4j.rows.length, 0);
  assert.equal(sinks.opensearch.rows.length, 0);
  assert.equal(sinks.wiki.rows.length, 0);
  assert.equal(sinks.memory.rows.length, 0);
  assert.equal(sinks.writes.length, 0);
  const graph = { nodes: ['n1'] };
  const kept = filterOsintByTime([{ title: 'old', time: '2020-01-01T00:00:00Z' }, { title: 'new', time: '2030-01-01T00:00:00Z' }], Date.parse('2026-01-01T00:00:00Z'));
  assert.deepEqual(kept.map(item => item.title), ['old']);
  assert.deepEqual(graph, { nodes: ['n1'] });
});

test('B-T1b untrusted OSINT cannot write without approval', () => {
  let writes = 0;
  const result = requestWriteFromOsint({ itemId: 'us100', trust: 'UNTRUSTED' }, { approved: false, perform() { writes++; } });
  assert.equal(result.performed, false);
  assert.equal(result.reason, 'no_write_path');
  assert.equal(writes, 0);
  const card = openExternalCard({ title: 'M 4.6', link: 'https://earthquake.usgs.gov/x', provider: 'USGS', license: 'U.S. public domain', trust: 'UNTRUSTED' }, new Set(['n1']));
  assert.deepEqual(card.card.actions, []);
});

test('B-T2 a read-only card labels external data and leaves selection alone', () => {
  const selection = new Set(['n1']);
  const item = normalizeLayer(OSINT_LAYERS[0], JSON.stringify(quake)).items[0];
  const opened = openExternalCard(item, selection);
  assert.equal(opened.selection, selection);
  assert.equal(opened.card.label, UNTRUSTED_LABEL);
  assert.equal(opened.card.trust, 'UNTRUSTED');
  assert.equal(opened.card.title, 'M 4.6 - near test');
  assert.match(opened.card.link, /^https:\/\/earthquake\.usgs\.gov\//);
  assert.deepEqual(opened.actions, []);
  assert.deepEqual([...selection], ['n1']);
  assert.match(html, /id="osint-card"/);
  assert.match(html, /id="osint-list"/);
});

test('B-D1 OSINT adds no dependency and keeps the public allowlist', () => {
  const pkg = JSON.parse(readFileSync(root + 'package.json', 'utf8'));
  const lock = readFileSync(root + 'package-lock.json', 'utf8');
  assert.equal(pkg.dependencies['fast-xml-parser'], undefined);
  assert.equal(pkg.devDependencies?.['fast-xml-parser'], undefined);
  assert.equal(lock.includes('fast-xml-parser'), false);
  assert.equal(batch2Catalogued(), true);
  const layers = productionLayers();
  assert.equal(layers.length, OSINT_LAYERS.length);
  assert.equal(layers.length, 13);
  assert.doesNotThrow(() => assertPublicAllowlist(layers));
  const urls = new Set(layers.map(layer => layer.upstream));
  assert.equal(urls.has('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_day.geojson'), true);
  assert.equal(urls.has('https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json'), true);
  assert.equal(urls.has('https://celestrak.org/NORAD/elements/gp.php?GROUP=stations&FORMAT=json'), true);
  assert.equal(urls.has('https://sanctionslistservice.ofac.treas.gov/api/PublicationPreview/exports/SDN.XML'), true);
  assert.equal(urls.has('https://reliefweb.int/updates/rss.xml'), true);
  assert.equal(urls.has('https://www.crisisgroup.org/rss'), true);
  for (const layer of layers) {
    const url = new URL(layer.upstream);
    assert.equal(url.protocol, 'https:');
    assert.equal(isPrivateHost(url.hostname), false);
    assert.equal(layerTooltip(CATALOG_BY_ID.get(layer.id)).includes(layer.provider) || layerTooltip(CATALOG_BY_ID.get(layer.id)).includes('Source:'), true);
  }
});

test('B-N1 the server still binds loopback only', () => {
  const app = readFileSync(root + 'src/app.js', 'utf8');
  const combined = readFileSync(root + 'explore/combined.js', 'utf8');
  const explore = readFileSync(root + 'explore/server/app.js', 'utf8');
  assert.match(app, /host = process\.env\.HOST \|\| '127\.0\.0\.1'/);
  assert.match(combined, /127\.0\.0\.1/);
  assert.match(explore, /\/api\/explore\/osint/);
  assert.doesNotMatch(explore.slice(explore.indexOf('/api/explore/osint')), /server\.listen\(/);
});

function batch2Good(id) {
  if (id === 'osint.swpc') return JSON.stringify([{ time_tag: '2026-12-09T21:00:00', Kp: 4, a_running: 27, station_count: 8 }]);
  if (id === 'osint.celestrak') return JSON.stringify([{ OBJECT_NAME: 'ISS (ZARYA)', OBJECT_ID: '1998-067A', EPOCH: '2026-12-09T21:44:06.443232', NORAD_CAT_ID: 25544 }]);
  if (id === 'osint.ofac-sdn') return '<sdnList><publshInformation><Publish_Date>12/09/2026</Publish_Date></publshInformation><sdnEntry><uid>36</uid><lastName>EXAMPLE</lastName><sdnType>Entity</sdnType></sdnEntry></sdnList>';
  if (id === 'osint.reliefweb') return '<rss><channel><item><title>Flood report</title><link>https://reliefweb.int/report/flood</link><pubDate>Thu, 10 Dec 2026 12:00:00 +0000</pubDate></item></channel></rss>';
  return '<rss><channel><item><title>Crisis headline</title><link>https://www.crisisgroup.org/cmt/example</link><pubDate>Monday, December 7, 2026 - 13:59</pubDate></item></channel></rss>';
}

test('batch 2 allowlist rejects a client URL and stays disabled until a layer is on', async () => {
  const hits = [];
  const server = await listen((req, res) => { hits.push(req.url); res.end('{}'); });
  try {
    const proxy = testProxy(server.port);
    for (const id of BATCH2_IDS) {
      const sneaky = await handleOsintRequest(`/api/explore/osint/${id}`, new URLSearchParams('url=https://evil.example/feed'), proxy);
      assert.equal(sneaky.status, 400);
      assert.equal(sneaky.body.error, 'url_rejected');
      assert.equal(sneaky.body.trust, 'UNTRUSTED');
    }
    const off = testProxy(server.port, { enabled: false });
    const blocked = await off.get('osint.reliefweb');
    assert.equal(blocked.body.freshness, 'disabled');
    assert.equal(blocked.body.message, DISABLED_MESSAGE);
    assert.deepEqual(hits, []);
    const calls = [];
    const loaded = await runPageLoad({ fetchImpl: async url => { calls.push(String(url)); }, toggled: {} });
    assert.equal(loaded.fetched, false);
    assert.deepEqual(calls, []);
    for (const id of BATCH2_IDS) {
      const entry = CATALOG_BY_ID.get(id);
      assert.equal(entry.defaultOn, false);
      assert.equal(entry.group, 'public-osint');
      assert.equal(entry.origin, 'external');
      assert.match(html, new RegExp(`id="${entry.control}"`));
      assert.doesNotMatch(html.slice(html.indexOf(`id="${entry.control}"`), html.indexOf(`id="${entry.control}"`) + 80), /checked/);
      assert.match(layerTooltip(entry), new RegExp(`Source: ${entry.source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
    }
  } finally { await server.close(); }
});

test('batch 2 item cap and stale-while-error cover every new layer', async () => {
  const many = {
    'osint.swpc': JSON.stringify(Array.from({ length: 2001 }, (_, i) => ({ time_tag: new Date(Date.UTC(2026, 0, 1, 0, 0, i)).toISOString().replace('.000Z', 'Z'), Kp: 1, a_running: 4, station_count: 8 }))),
    'osint.celestrak': JSON.stringify(Array.from({ length: 2001 }, (_, i) => ({ OBJECT_NAME: `SAT ${i}`, OBJECT_ID: `1998-${i}`, EPOCH: '2026-12-09T00:00:00.000000', NORAD_CAT_ID: 10000 + i }))),
    'osint.ofac-sdn': `<sdnList><publshInformation><Publish_Date>12/09/2026</Publish_Date></publshInformation>${Array.from({ length: 2001 }, (_, i) => `<sdnEntry><uid>${i}</uid><lastName>NAME ${i}</lastName><sdnType>Entity</sdnType></sdnEntry>`).join('')}</sdnList>`,
    'osint.reliefweb': `<rss><channel>${Array.from({ length: 2001 }, (_, i) => `<item><title>Report ${i}</title><link>https://reliefweb.int/report/${i}</link><pubDate>Thu, 10 Dec 2026 12:00:00 +0000</pubDate></item>`).join('')}</channel></rss>`,
    'osint.crisiswatch': `<rss><channel>${Array.from({ length: 2001 }, (_, i) => `<item><title>Note ${i}</title><link>https://www.crisisgroup.org/note/${i}</link><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item>`).join('')}</channel></rss>`,
  };
  for (const id of BATCH2_IDS) {
    const capped = normalizeLayer(OSINT_BY_ID.get(id), many[id]);
    assert.equal(capped.truncated, true, id);
    assert.equal(capped.dropped, 1, id);
    assert.equal(capped.items.length, 2000, id);
    assert.equal(capped.items[0].trust, 'UNTRUSTED', id);
    assert.equal(capped.items[0].geometry, null, id);
  }
  let mode = 'good';
  const server = await listen((req, res) => {
    if (req.url === '/huge' || mode === 'huge') { res.end('x'.repeat(800)); return; }
    const id = req.url.slice(1);
    res.end(mode === 'good' ? batch2Good(id) : '{');
  });
  try {
    let clock = 0;
    const proxy = testProxy(server.port, { maxBytes: 500, now: () => clock });
    for (const id of BATCH2_IDS) {
      const fresh = await proxy.get(id);
      assert.equal(fresh.body.freshness, 'fresh', id);
      assert.equal(fresh.body.trust, 'UNTRUSTED', id);
      assert.equal(fresh.body.items[0].trust, 'UNTRUSTED', id);
      assert.equal(fresh.body.items[0].origin, 'external', id);
      assert.ok(fresh.body.count >= 1, id);
    }
    mode = 'bad';
    clock = 24 * 60 * 60 * 1000 + 5;
    for (const id of BATCH2_IDS) {
      const stale = await proxy.get(id);
      assert.equal(stale.body.freshness, 'stale', id);
      assert.equal(stale.body.stale, true, id);
      assert.equal(stale.body.items[0].title, proxy.cache.get(id).items[0].title, id);
      assert.equal(stale.body.items[0].trust, 'UNTRUSTED', id);
    }
    mode = 'huge';
    const kept = await proxy.get('osint.swpc');
    assert.equal(kept.body.error, 'too_large');
    assert.equal(kept.body.freshness, 'stale');
    assert.equal(kept.body.items[0].title, 'Kp 4');
    assert.equal(proxy.cache.get('osint.swpc').items[0].title, 'Kp 4');
    const cold = createOsintProxy({
      layers: [{ ...OSINT_BY_ID.get('osint.swpc'), upstream: `http://127.0.0.1:${server.port}/huge`, hosts: new Set(['127.0.0.1']) }],
      allowPrivate: true,
      maxBytes: 40,
      now: () => 0,
    });
    const empty = await cold.get('osint.swpc');
    assert.equal(empty.body.error, 'too_large');
    assert.equal(empty.body.freshness, 'error');
    assert.deepEqual(empty.body.items, []);
    assert.equal(cold.cache.has('osint.swpc'), false);
  } finally { await server.close(); }
});

test('batch 2 list rows are not written into graph sources', () => {
  const item = normalizeLayer(OSINT_BY_ID.get('osint.celestrak'), batch2Good('osint.celestrak')).items[0];
  const before = { 'sg-nodes': { type: 'FeatureCollection', features: [{ type: 'Feature', id: 'graph' }] }, 'sg-links': { type: 'FeatureCollection', features: [] } };
  const after = assignOsintSources(before, Object.fromEntries(BATCH2_IDS.map(id => [id, [item]])));
  assert.deepEqual(after['sg-nodes'].features, before['sg-nodes'].features);
  assert.deepEqual(after['sg-links'].features, before['sg-links'].features);
  for (const id of BATCH2_IDS) assert.equal(after[`osint-${id.slice(6)}`].features.length, 0, id);
  const sinks = emptySinks();
  const digest = sinkDigest(sinks);
  for (const id of BATCH2_IDS) {
    const committed = commitExternalRead({ layerId: id, items: [item] }, sinks);
    assert.equal(committed.wrote, false);
  }
  assert.equal(sinkDigest(sinks), digest);
  const card = openExternalCard(item, new Set(['n1']));
  assert.equal(card.card.label, UNTRUSTED_LABEL);
  assert.deepEqual(card.card.actions, []);
  assert.equal(card.selection.size, 1);
  const view = listViewModel({ 'osint.ofac-sdn': { items: normalizeLayer(OSINT_BY_ID.get('osint.ofac-sdn'), batch2Good('osint.ofac-sdn')).items } }, { toggled: { 'osint.ofac-sdn': true } });
  assert.equal(view.readOnly, true);
  assert.equal(view.sections[0].items[0].textOnly, true);
  assert.deepEqual(view.actions, []);
});

test('in-repo RSS and Atom reader stays bounded', () => {
  const rss = parseFeed('<rss><channel><lastBuildDate>Wed, 09 Dec 2026 12:00:00 GMT</lastBuildDate><item><title>One</title><link>https://example.com/1</link><guid>g1</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate><georss:point>14.2 40.1</georss:point></item><item><title>No place</title><link>https://example.com/2</link><guid>g2</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item></channel></rss>');
  assert.equal(rss.entries[0].title, 'One');
  assert.equal(rss.entries[0].lat, 14.2);
  assert.equal(rss.entries[0].lon, 40.1);
  assert.equal(rss.entries[1].lat, null);
  assert.equal(rss.entries[1].lon, null);
  const atom = parseFeed('<feed><entry><title>Atom title</title><link rel="alternate" href="https://example.com/a"/><id>tag:a</id><updated>2026-12-09T12:00:00Z</updated><summary>Short</summary></entry></feed>');
  assert.equal(atom.entries[0].title, 'Atom title');
  assert.equal(atom.entries[0].link, 'https://example.com/a');
  assert.equal(atom.entries[0].id, 'tag:a');
  const gdacs = normalizeLayer(OSINT_LAYERS[2], '<rss><channel><item><title>Green alert</title><link>https://www.gdacs.org/report.aspx?eventid=1</link><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate><georss:point>14.2 40.1</georss:point></item></channel></rss>');
  assert.equal(gdacs.items[0].title, 'Green alert');
  assert.deepEqual(gdacs.items[0].geometry.coordinates, [40.1, 14.2]);
  assert.equal(gdacs.items[0].trust, 'UNTRUSTED');
  assert.throws(() => parseFeed('<!DOCTYPE foo [<!ENTITY a "b">]><rss></rss>'), /bad_xml/);
  const records = xmlRecords('<sdnList><sdnEntry><uid>1</uid></sdnEntry><!-- <sdnEntry>hidden</sdnEntry> --></sdnList>', ['sdnEntry']);
  assert.equal(records.blocks.length, 1);
  assert.match(records.blocks[0], /<uid>1<\/uid>/);
  assert.throws(() => xmlRecords('<!DOCTYPE x [<!ENTITY a "b">]><sdnList></sdnList>', ['sdnEntry']), /bad_xml/);
});

test('a marked layer stays hidden from a viewer who cannot open it', async () => {
  const hits = [];
  const server = await listen((req, res) => { hits.push(req.url); res.end(JSON.stringify(quake)); });
  try {
    const proxy = testProxy(server.port, { markings: { 'osint.bbc-world': 'INTERNAL' }, clearance: 'PUBLIC' });
    const hidden = await proxy.get('osint.bbc-world');
    assert.equal(hidden.status, 403);
    assert.equal(hidden.body.error, 'marked');
    assert.deepEqual(hits, []);
    const open = await proxy.get('osint.usgs-quakes');
    assert.equal(open.status, 200);
    assert.equal(hits.length, 1);
  } finally { await server.close(); }
});

test('local place match plots coordinate-less RSS and leaves explicit GeoRSS exact', () => {
  const bbcLayer = OSINT_LAYERS.find(layer => layer.id === 'osint.bbc-world');
  const feed = `<?xml version="1.0"?><rss><channel>
    <item><title>Floods in Paris, France</title><link>https://www.bbc.co.uk/news/paris</link><guid>p1</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate><description>The Seine rose.</description></item>
    <item><title>They may tell us about reading the turkey briefing</title><link>https://www.bbc.co.uk/news/none</link><guid>n1</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate><description>No dateline.</description></item>
    <item><title>Markets rally on earnings</title><link>https://www.bbc.co.uk/news/earn</link><guid>e1</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item>
    <item><title>Ceasefire talks in Turkey</title><link>https://www.bbc.co.uk/news/tr</link><guid>t1</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item>
    <item><title>A turkey escaped the yard</title><link>https://www.bbc.co.uk/news/bird</link><guid>b1</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item>
    <item><title>Floods in Reading</title><link>https://www.bbc.co.uk/news/rd</link><guid>r1</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item>
    <item><title>Aid reaches Gaza after talks</title><link>https://www.bbc.co.uk/news/gz</link><guid>gaza</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item>
    <item><title>US envoy meets officials in Paris</title><link>https://www.bbc.co.uk/news/envoy</link><guid>env</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item>
    <item><title>Election in France</title><link>https://www.bbc.co.uk/news/fr1</link><guid>f1</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item>
    <item><title>Protests in France</title><link>https://www.bbc.co.uk/news/fr2</link><guid>f2</guid><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item>
  </channel></rss>`;
  const items = normalizeLayer(bbcLayer, feed).items;
  const byTitle = Object.fromEntries(items.map(item => [item.title, item]));
  assert.equal(byTitle['Floods in Paris, France'].matchedPlace, 'Paris');
  assert.equal(byTitle['Floods in Paris, France'].geoPrecision, 'approximate');
  assert.equal(byTitle['Floods in Paris, France'].summary, undefined);
  assert.equal(byTitle['Floods in Paris, France'].trust, 'UNTRUSTED');
  assert.ok(byTitle['Floods in Paris, France'].geometry.coordinates[1] > 48);
  assert.equal(byTitle['They may tell us about reading the turkey briefing'].geometry, null);
  assert.equal(byTitle['They may tell us about reading the turkey briefing'].matchedPlace, undefined);
  assert.equal(byTitle['Markets rally on earnings'].geometry, null);
  assert.equal(byTitle['A turkey escaped the yard'].geometry, null);
  assert.equal(byTitle['Ceasefire talks in Turkey'].matchedPlace, 'Turkey');
  assert.equal(byTitle['Ceasefire talks in Turkey'].geoPrecision, 'approximate');
  assert.equal(byTitle['Floods in Reading'].matchedPlace, 'Reading');
  assert.equal(byTitle['Aid reaches Gaza after talks'].matchedPlace, 'Gaza City');
  assert.equal(byTitle['US envoy meets officials in Paris'].matchedPlace, 'Paris');
  assert.equal(byTitle['Election in France'].matchedPlace, 'France');
  assert.equal(byTitle['Protests in France'].matchedPlace, 'France');
  assert.deepEqual(byTitle['Election in France'].geometry.coordinates, byTitle['Protests in France'].geometry.coordinates);

  const features = itemsToFeatures(items);
  assert.equal(features.some(feature => feature.geometry.type === 'Point' && feature.geometry.coordinates[0] === 0 && feature.geometry.coordinates[1] === 0), false);
  assert.equal(features.length, items.filter(item => item.geometry).length);
  const france = features.filter(feature => feature.properties.matchedPlace === 'France');
  assert.equal(france.length, 2);
  assert.notDeepEqual(france[0].geometry.coordinates, france[1].geometry.coordinates);
  assert.equal(france[0].properties.geoPrecision, 'approximate');
  assert.equal(france[0].properties.locationLabel, 'Approximate location: France');
  assert.equal(france[0].properties.trust, 'UNTRUSTED');
  assert.equal(france[0].properties.origin, 'external');

  const view = listViewModel({ 'osint.bbc-world': { items } }, { toggled: { 'osint.bbc-world': true } });
  assert.equal(view.readOnly, true);
  assert.equal(view.sections[0].items.length, items.length);
  assert.equal(view.sections[0].items.find(row => row.title === 'Markets rally on earnings').locationLabel, undefined);
  assert.equal(view.sections[0].items.find(row => row.title === 'Floods in Paris, France').locationLabel, 'Approximate location: Paris');
  const card = openExternalCard(byTitle['Floods in Paris, France'], new Set()).card;
  assert.equal(card.locationLabel, 'Approximate location: Paris');
  assert.equal(card.matchedPlace, 'Paris');
  assert.equal(card.trust, 'UNTRUSTED');
  assert.deepEqual(card.actions, []);

  const before = { 'sg-nodes': { type: 'FeatureCollection', features: [{ type: 'Feature', id: 'graph', geometry: { type: 'Point', coordinates: [1, 2] }, properties: { id: 'n1' } }] }, 'sg-links': { type: 'FeatureCollection', features: [] } };
  const sources = assignOsintSources(before, { 'osint.bbc-world': items, 'osint.reliefweb': [byTitle['Aid reaches Gaza after talks']] });
  assert.deepEqual(sources['sg-nodes'].features, before['sg-nodes'].features);
  assert.equal(sources['osint-bbc-world'].features.length, features.length);
  assert.equal(sources['osint-reliefweb'].features.length, 1);
  assert.equal(sources['osint-reliefweb'].features[0].properties.trust, 'UNTRUSTED');
  assert.equal(sources['osint-reliefweb'].features[0].properties.locationLabel, 'Approximate location: Gaza City');
  const sinks = emptySinks();
  const committed = commitExternalRead({ layerId: 'osint.bbc-world', items }, sinks);
  assert.equal(committed.wrote, false);
  assert.equal(sinks.graph.rows.length, 0);
  assert.equal(sinks.neo4j.rows.length, 0);
  assert.equal(sinks.opensearch.rows.length, 0);
  assert.equal(sinks.wiki.rows.length, 0);
  assert.equal(sinks.memory.rows.length, 0);

  const relief = normalizeLayer(OSINT_LAYERS.find(layer => layer.id === 'osint.reliefweb'), '<rss><channel><item><title>Clinic opens in Khartoum</title><description>Staff returned to Khartoum.</description><link>https://reliefweb.int/updates/k</link><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item><item><title>Supply note</title><link>https://reliefweb.int/updates/s</link><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item></channel></rss>');
  assert.equal(relief.items[0].matchedPlace, 'Khartoum');
  assert.equal(relief.items[0].geoPrecision, 'approximate');
  assert.equal(relief.items[0].trust, 'UNTRUSTED');
  assert.equal(relief.items[1].geometry, null);
  const crisis = normalizeLayer(OSINT_LAYERS.find(layer => layer.id === 'osint.crisiswatch'), '<rss><channel><item><title>Clashes near Donbas</title><link>https://www.crisisgroup.org/crisiswatch/d</link><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item></channel></rss>');
  assert.equal(crisis.items[0].matchedPlace, 'Donbas');
  assert.equal(crisis.items[0].geoPrecision, 'approximate');
  const guardian = normalizeLayer(OSINT_LAYERS.find(layer => layer.id === 'osint.guardian-world'), '<rss><channel><item><title>Storm hits London</title><link>https://www.theguardian.com/world/london</link><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate><description>body</description></item></channel></rss>');
  assert.equal(guardian.items[0].matchedPlace, 'London');
  assert.equal(guardian.items[0].summary, undefined);

  const pinned = normalizeLayer(OSINT_LAYERS.find(layer => layer.id === 'osint.gdacs'), '<rss><channel><item><title>Reported from France</title><link>https://www.gdacs.org/report.aspx?eventid=3</link><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate><georss:point>14.2 40.1</georss:point><description>France sent a team.</description></item></channel></rss>');
  assert.equal(pinned.items[0].geoPrecision, 'exact');
  assert.equal(pinned.items[0].matchedPlace, undefined);
  assert.deepEqual(pinned.items[0].geometry.coordinates, [40.1, 14.2]);
  assert.equal(pinned.items[0].trust, 'UNTRUSTED');
  const nullIsland = normalizeLayer(bbcLayer, '<rss><channel><item><title>Floods in Paris</title><link>https://www.bbc.co.uk/news/zero</link><georss:point>0 0</georss:point><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item><item><title>Markets rally on earnings</title><link>https://www.bbc.co.uk/news/zero2</link><georss:point>0 0</georss:point><pubDate>Wed, 09 Dec 2026 12:00:00 GMT</pubDate></item></channel></rss>');
  assert.equal(nullIsland.items[0].matchedPlace, 'Paris');
  assert.equal(nullIsland.items[0].geoPrecision, 'approximate');
  assert.notDeepEqual(nullIsland.items[0].geometry.coordinates, [0, 0]);
  assert.equal(nullIsland.items[1].geometry, null);
  assert.equal(itemsToFeatures(nullIsland.items).some(feature => feature.geometry.coordinates[0] === 0 && feature.geometry.coordinates[1] === 0), false);
  const pinnedFeatures = itemsToFeatures(pinned.items);
  assert.deepEqual(pinnedFeatures[0].geometry.coordinates, [40.1, 14.2]);
  assert.equal(pinnedFeatures[0].properties.geoPrecision, 'exact');
  assert.equal(pinnedFeatures[0].properties.locationLabel, '');

  const mv = new MapView({}, { container: {}, config: {}, colors: {}, onOsint() {} });
  mv.map = stubMap();
  mv.showLinks = true;
  mv.setData([{ id: 'n1', lon: 1, lat: 2, color: '#fff', size: 4, label: 'n1' }], []);
  const graphCount = mv.map.getSource('sg-nodes').data.features.length;
  mv.setOsint('osint.bbc-world', items);
  mv.setOsint('osint.reliefweb', relief.items);
  assert.equal(mv.map.getSource('sg-nodes').data.features.length, graphCount);
  assert.equal(mv.map.getSource('osint-bbc-world').data.features[0].properties.origin, 'external');
  assert.equal(mv.map.getLayer('osint-bbc-world-point').id, 'osint-bbc-world-point');
  assert.equal(mv.map.getSource('osint-reliefweb').data.features.length, 1);
  assert.equal(mv.map.getSource('osint-reliefweb').data.features[0].properties.matchedPlace, 'Khartoum');
  assert.equal(mv.map.getLayer('osint-reliefweb-point').paint['circle-color'][2], '#c4b5fd');
});

function stubMap() {
  const sources = new Map();
  const layers = new Map();
  const map = {
    getSource(id) { return sources.get(id) || null; },
    addSource(id) { sources.set(id, { data: null, setData(data) { this.data = data; } }); },
    getLayer(id) { return layers.get(id); },
    addLayer(layer) { layers.set(layer.id, layer); },
    setLayoutProperty() {},
    setPaintProperty() {},
    removeFeatureState() {},
    setFeatureState() {},
  };
  map.addSource('sg-nodes');
  map.addSource('sg-links');
  map.addLayer({ id: 'sg-nodes' });
  map.addLayer({ id: 'sg-links' });
  return map;
}
