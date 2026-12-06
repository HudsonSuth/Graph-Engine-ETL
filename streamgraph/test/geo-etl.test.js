// Geo ETL: spatial_bin (H3 cell per record) and rollup (running totals per cell) plus source provenance.
// Reference cells were computed once with h3-js and hard-coded here (res 4/5, US points), the same way SPEC 22.3 pins
// the map's H3 cells; GEO1 also cross-checks the map/ETL agreement through explore/shared/geo.js cellOf().
// The wrong-build proof is test/wrong-geo-etl.test.js (SG_GEO_IMPL=wrong).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { validateFlow, Pipeline } from '../src/flow.js';
import { GraphStore } from '../src/graph.js';
import { applyTransform, ROLLUP_OPS } from '../src/transforms.js';
import { cellOf } from '../explore/shared/geo.js';
import { GRID_RES } from '../explore/shared/geo-core.js';
import { run, sink } from './helpers.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-geo-'));
const ev = (data, topic = 'raw', op = 'c') => ({ op, topic, data });
const step = (type, config) => ({ id: 't', type, config });
const once = async (config, data, state = new Map()) => applyTransform(step('spatial_bin', config), ev(data), { stepId: 't', state });
const roll = async (config, events, state = new Map()) => { const out = []; for (const e of events) out.push(await applyTransform(step('rollup', config), e, { stepId: 'roll', state })); return out; };
const CSV = 'name,lat,lon,pop\nA,40.7128,-74.0060,10\nB,40.7150,-74.0100,5\nC,37.3382,-121.8863,7\n';
const SQUARE = { type: 'Feature', properties: { name: 'Square', code: 'SQ' }, geometry: { type: 'Polygon', coordinates: [[[0, 0], [10, 0], [10, 10], [0, 10], [0, 0]]] } };
const REGIONS = { type: 'FeatureCollection', features: [
  SQUARE,
  { type: 'Feature', properties: { name: 'Holey' }, geometry: { type: 'Polygon', coordinates: [
    [[20, 0], [30, 0], [30, 10], [20, 10], [20, 0]],
    [[23, 3], [27, 3], [27, 7], [23, 7], [23, 3]],
  ] } },
  { type: 'Feature', properties: { name: 'Two' }, geometry: { type: 'MultiPolygon', coordinates: [
    [[[40, 0], [45, 0], [45, 5], [40, 5], [40, 0]]],
    [[[50, 0], [55, 0], [55, 5], [50, 5], [50, 0]]],
  ] } },
  { type: 'Feature', properties: { name: 'L' }, geometry: { type: 'Polygon', coordinates: [[[60, 0], [70, 0], [70, 4], [64, 4], [64, 10], [60, 10], [60, 0]]] } },
] };
const spatial = (config, data, state = new Map(), stats = {}) => applyTransform(step('spatial_join', config), ev(data), { stepId: 'j', state, stats, flow: { baseDir: dir } });

test('GEO1 spatial_bin puts a point in the same H3 cell the map draws', async () => {
  const out = await once({ resolution: 4 }, { lat: 40.7128, lon: -74.006 });
  assert.equal(out.data.h3, '842a107ffffffff', 'NYC at res 4 matches the hard-coded reference');
  assert.equal(out.data.h3, cellOf('h3', 40.7128, -74.006, 4), 'ETL cell equals explore/shared/geo.js cellOf, the map grid');
  assert.equal(out.data.h3_res, 4);
  const r5 = await once({ resolution: 5 }, { lat: 37.3382, lon: -121.8863 });
  assert.equal(r5.data.h3, '85283473fffffff', 'San Jose at res 5');
  const r3 = await once({ resolution: 3 }, { lat: 0, lon: 179.9 });
  assert.equal(r3.data.h3, '837eb5fffffffff', 'a point at the antimeridian');
});

test('GEO2 spatial_bin reads latitude/longitude, string coords, explicit expressions and a GeoJSON point', async () => {
  const res = GRID_RES.h3.default;
  assert.equal((await once({}, { latitude: '37.3382', longitude: '-121.8863' })).data.h3, cellOf('h3', 37.3382, -121.8863, res), 'long names + strings');
  assert.equal((await once({ lat: 'y', lon: 'x' }, { x: -74.006, y: 40.7128 })).data.h3, cellOf('h3', 40.7128, -74.006, res), 'config expressions');
  const gj = { geometry: { type: 'Point', coordinates: [-74.006, 40.7128] } };
  assert.equal((await once({}, gj)).data.h3, cellOf('h3', 40.7128, -74.006, res), 'GeoJSON point');
});

test('GEO3 spatial_bin drops a record with no usable position', async () => {
  assert.equal(await once({}, { lat: 91, lon: 0 }), null, 'out-of-range latitude is dropped');
  assert.equal(await once({}, { name: 'no coords' }), null, 'no coords at all is dropped');
  assert.equal(await once({}, { lat: 'north', lon: 'west' }), null, 'non-numeric coords are dropped');
});

test('GEO4 spatial_bin honours resolution, out, centroid and topic scoping', async () => {
  const cell = await once({ resolution: 4, out: 'hex' }, { lat: 40.7128, lon: -74.006 });
  assert.equal(cell.data.hex, '842a107ffffffff');
  assert.equal(cell.data.hex_res, 4);
  assert.ok(Math.abs(cell.data.hex_lat - 40.58835064803683) < 1e-12 && Math.abs(cell.data.hex_lon - -74.19058989119799) < 1e-12, 'centroid of the cell');
  const noCentroid = await once({ centroid: false }, { lat: 40.7128, lon: -74.006 });
  assert.equal(noCentroid.data.h3_lat, undefined);
  assert.equal((await once({ resolution: 99 }, { lat: 40.7128, lon: -74.006 })).data.h3_res, 10, 'resolution clamps to 10');
  const other = ev({ lat: 40.7128, lon: -74.006 }, 'other');
  assert.equal(await applyTransform(step('spatial_bin', { topics: ['raw'] }), other, { stepId: 't' }), other, 'topics option passes other topics through');
});

test('GEO5 rollup accumulates sums, counts, min/max/avg and first per key', async () => {
  const cfg = { key: 'h3', agg: { pop: { op: 'sum', of: 'pop' }, jobs_max: { op: 'max', of: 'jobs' }, avg_jobs: { op: 'avg', of: 'jobs' }, rows: { op: 'count' }, first_name: { op: 'first', of: 'name' } } };
  const outs = await roll(cfg, [ev({ h3: 'A', pop: 10, jobs: 5, name: 'first' }), ev({ h3: 'A', pop: 5, jobs: 9, name: 'second' }), ev({ h3: 'A', pop: '7', jobs: 1, name: 'third' })]);
  const last = outs.at(-1);
  assert.deepEqual({ ...last.data }, { h3: 'A', count: 3, pop: 22, jobs_max: 9, avg_jobs: 5, rows: 3, first_name: 'first' });
  assert.equal(last.op, 'u', 'every aggregate is an upsert, so a late record updates the same node');
  assert.equal(outs[0].data.pop, 10, 'the running total is emitted on each record');
  assert.equal(ROLLUP_OPS.length, 7);
});

test('GEO6 rollup keeps keys apart and updates totals on a late record', async () => {
  const outs = await roll({ key: 'h3', agg: { pop: { op: 'sum' } } }, [ev({ h3: 'A', pop: 1 }), ev({ h3: 'B', pop: 100 }), ev({ h3: 'A', pop: 2 }), ev({ h3: 'B', pop: 200 })]);
  assert.deepEqual(outs.map(o => [o.data.h3, o.data.pop]), [['A', 1], ['B', 100], ['A', 3], ['B', 300]]);
});

test('GEO7 rollup caps distinct keys and still aggregates the keys it has', async () => {
  const state = new Map();
  const outs = await roll({ key: 'h3', maxKeys: 2, agg: { pop: { op: 'sum' } } }, [ev({ h3: 'A', pop: 1 }), ev({ h3: 'B', pop: 1 }), ev({ h3: 'C', pop: 1 }), ev({ h3: 'A', pop: 1 })], state);
  assert.equal(outs[2], null, 'the third key is dropped when the cap is reached');
  assert.equal(outs[3].data.pop, 2, 'existing keys keep aggregating');
});

test('GEO8 pipeline: hex-binned rollup writes one positioned node per cell with source provenance', async () => {
  writeFileSync(join(dir, 'cities.csv'), CSV);
  const { g, p } = await run({ baseDir: dir, steps: [
    { id: 'src', type: 'file', config: { path: 'cities.csv', topic: 'raw', vintage: '2026-01-01' } },
    { id: 'bin', type: 'spatial_bin', config: { resolution: 4, out: 'h3' } },
    { id: 'agg', type: 'rollup', config: { key: 'h3', carry: ['h3_lat', 'h3_lon'], agg: { pop: { op: 'sum' }, count: { op: 'count' } } } },
    sink({ raw: { nodes: [{ label: 'Cell', key: 'h3', props: { pop: 'pop', count: 'count', lat: 'h3_lat', lon: 'h3_lon' } }] } })],
    links: [{ from: 'src', to: 'bin' }, { from: 'bin', to: 'agg' }, { from: 'agg', to: 'sink' }] });
  assert.equal(g.counts().nodes, 2, 'NYC rows share a cell, San Jose is its own');
  const nyc = g.getNode('Cell:842a107ffffffff').props;
  assert.equal(nyc.pop, 15); assert.equal(nyc.count, 2);
  assert.ok(Math.abs(nyc.lat - 40.58835064803683) < 1e-12 && Math.abs(nyc.lon - -74.19058989119799) < 1e-12, 'cell is placed at its centroid');
  assert.equal(nyc.source_step, 'src'); assert.equal(nyc.source_type, 'file');
  assert.equal(nyc.source_ref, 'cities.csv'); assert.equal(nyc.source_vintage, '2026-01-01');
  assert.match(nyc.ingested_at, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/, 'ingest time is a UTC ISO stamp');
  assert.match(nyc.last_ingested_at, /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/, 'last ingest time is a UTC ISO stamp');
  assert.equal(g.getNode('Cell:8428347ffffffff').props.pop, 7);
  assert.equal(p.stats.agg.out, 3, 'one aggregate event per input record');
});

test('GEO9 validateFlow: rollup needs a key, an unknown op is rejected, spatial_bin config is optional', () => {
  const base = (steps, links) => ({ steps: [{ id: 'src', type: 'file', config: { path: 'x.csv', topic: 'raw' } }, ...steps, sink({ raw: { nodes: [{ label: 'X', key: 'k' }] } })], links });
  const ok = validateFlow(base([{ id: 'bin', type: 'spatial_bin', config: {} }, { id: 'agg', type: 'rollup', config: { key: 'h3', agg: { pop: { op: 'sum' } } } }],
    [{ from: 'src', to: 'bin' }, { from: 'bin', to: 'agg' }, { from: 'agg', to: 'sink' }]));
  assert.deepEqual(ok, [], 'a valid geo flow passes');
  assert.match(validateFlow(base([{ id: 'agg', type: 'rollup', config: { agg: { pop: { op: 'sum' } } } }], [{ from: 'src', to: 'agg' }, { from: 'agg', to: 'sink' }])).join('\n'), /missing config\.key/);
  assert.match(validateFlow(base([{ id: 'agg', type: 'rollup', config: { key: 'h3', agg: { pop: { op: 'median' } } } }], [{ from: 'src', to: 'agg' }, { from: 'agg', to: 'sink' }])).join('\n'), /rollup pop needs op sum\|min\|max\|avg\|count\|first\|last/);
});

test('GEO10 spatial_join matches polygons, holes, multipolygons and concave shapes', async () => {
  const cfg = { layer: REGIONS, props: { region: 'name', code: 'code', nested: 'meta.iso' } };
  const state = new Map();
  const at = async (lat, lon) => (await spatial(cfg, { lat, lon }, state)).data;
  const square = await at(5, 5);
  assert.equal(square.region, 'Square', 'a point inside the outer ring matches');
  assert.equal(square.code, 'SQ', 'props read a feature property');
  assert.equal(square.nested, undefined, 'a missing property is omitted, not null');
  assert.equal((await at(5, 25)).region, undefined, 'a point in a hole is not in the polygon');
  assert.equal((await at(2, 25)).region, 'Holey', 'the same polygon still matches outside its hole');
  assert.equal((await at(2, 53)).region, 'Two', 'the second polygon of a MultiPolygon');
  assert.equal((await at(8, 62)).region, 'L', 'inside the concave shape');
  assert.equal((await at(8, 68)).region, undefined, 'inside the bbox but outside the concave shape');
  assert.equal((await at(50, 5)).region, undefined, 'outside every feature');
});

test('GEO11 spatial_join unwraps the dateline for polygons and their holes', async () => {
  const fiji = { type: 'Feature', properties: { name: 'Fiji' }, geometry: { type: 'Polygon', coordinates: [
    [[179, -20], [-179, -20], [-179, -16], [179, -16], [179, -20]],
    [[179.8, -19], [-179.8, -19], [-179.8, -17], [179.8, -17], [179.8, -19]],
  ] } };
  const cfg = { layer: fiji, props: { region: 'name' } };
  assert.equal((await spatial(cfg, { lat: -18, lon: 179.2 })).data.region, 'Fiji', 'east side of the antimeridian');
  assert.equal((await spatial(cfg, { lat: -18, lon: -179.2 })).data.region, 'Fiji', 'west side of the antimeridian');
  assert.equal((await spatial(cfg, { lat: -18, lon: 179.9 })).data.region, undefined, 'hole on the east side');
  assert.equal((await spatial(cfg, { lat: -18, lon: -179.9 })).data.region, undefined, 'hole on the west side');
  assert.equal((await spatial(cfg, { lat: -18, lon: 178 })).data.region, undefined, 'outside the polygon');
});

test('GEO12 spatial_join passes unmatched records through, or drops them, and counts them', async () => {
  const cfg = { layer: SQUARE, props: { region: 'name' } };
  const stats = {};
  const miss = await spatial(cfg, { name: 'x', lat: 50, lon: 50 }, new Map(), stats);
  assert.deepEqual(miss.data, { name: 'x', lat: 50, lon: 50 }, 'unmatched data is unchanged by default');
  await spatial(cfg, { name: 'no coords' }, new Map(), stats);
  await spatial(cfg, { name: 'bad', lat: 91, lon: 0 }, new Map(), stats);
  assert.equal(stats.unmatched, 3, 'no position and out-of-range count as unmatched');
  assert.equal(await spatial({ ...cfg, dropUnmatched: true }, { name: 'x', lat: 50, lon: 50 }), null, 'dropUnmatched drops');
  assert.equal((await spatial(cfg, { name: 'in', lat: 5, lon: 5 })).data.region, 'Square');
});

test('GEO13 spatial_join reads the layer from a path once per run, or from a URL', async () => {
  writeFileSync(join(dir, 'regions.geojson'), JSON.stringify(REGIONS));
  const state = new Map();
  assert.equal((await spatial({ path: 'regions.geojson', props: { region: 'name' } }, { lat: 5, lon: 5 }, state)).data.region, 'Square');
  writeFileSync(join(dir, 'regions.geojson'), JSON.stringify({ type: 'Feature', properties: { name: 'Other' }, geometry: { type: 'Polygon', coordinates: [[[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]]] } }));
  assert.equal((await spatial({ path: 'regions.geojson', props: { region: 'name' } }, { lat: 5, lon: 5 }, state)).data.region, 'Square', 'the run keeps the layer it loaded');
  assert.equal((await spatial({ path: 'regions.geojson', props: { region: 'name' } }, { lat: 0.5, lon: 0.5 }, new Map())).data.region, 'Other', 'a new run re-reads the file');
  const url = `data:application/json,${encodeURIComponent(JSON.stringify(SQUARE))}`;
  assert.equal((await spatial({ url, props: { region: 'name' } }, { lat: 5, lon: 5 })).data.region, 'Square', 'a URL layer is fetched');
});

test('GEO14 pipeline: spatial join feeds a rollup, and provenance survives both steps', async () => {
  writeFileSync(join(dir, 'regions.geojson'), JSON.stringify(REGIONS));
  writeFileSync(join(dir, 'joined.csv'), 'name,lat,lon,pop\nA,5,5,10\nB,6,6,5\nC,2,25,7\nD,2,53,3\nE,8,68,4\n');
  const { g, p } = await run({ baseDir: dir, steps: [
    { id: 'src', type: 'file', config: { path: 'joined.csv', topic: 'raw', vintage: '2026-02-02' } },
    { id: 'join', type: 'spatial_join', config: { path: 'regions.geojson', props: { region: 'name' } } },
    { id: 'agg', type: 'rollup', config: { key: 'region', carry: ['lat', 'lon'], agg: { pop: { op: 'sum' } } } },
    sink({ raw: { nodes: [{ label: 'Region', key: 'region', props: { pop: 'pop', lat: 'lat', lon: 'lon' } }] } })], 
    links: [{ from: 'src', to: 'join' }, { from: 'join', to: 'agg' }, { from: 'agg', to: 'sink' }] });
  assert.equal(g.counts().nodes, 3, 'Square, Holey and Two; E matched nothing and the rollup dropped it');
  assert.equal(g.getNode('Region:Square').props.pop, 15);
  assert.equal(g.getNode('Region:Holey').props.pop, 7);
  assert.equal(g.getNode('Region:Two').props.pop, 3);
  const sq = g.getNode('Region:Square').props;
  assert.equal(sq.source_step, 'src');
  assert.equal(sq.source_ref, 'joined.csv');
  assert.equal(sq.source_vintage, '2026-02-02');
  assert.equal(p.stats.join.unmatched, 1, 'the point in the concave notch is counted as unmatched');
  assert.equal(p.stats.agg.dropped, 1, 'the unmatched record has no key, so the rollup drops it');
});

test('GEO15 validateFlow: spatial_join needs one layer source and props, and lat/lon together', () => {
  const flow = (cfg) => ({ steps: [
    { id: 'src', type: 'file', config: { path: 'x.csv', topic: 'raw' } },
    { id: 'j', type: 'spatial_join', config: cfg },
    sink({ raw: { nodes: [{ label: 'X', key: 'k' }] } })],
  links: [{ from: 'src', to: 'j' }, { from: 'j', to: 'sink' }] });
  assert.deepEqual(validateFlow(flow({ layer: SQUARE, props: { region: 'name' } })), []);
  assert.match(validateFlow(flow({ props: { region: 'name' } })).join('\n'), /needs exactly one of config\.layer, config\.path or config\.url/);
  assert.match(validateFlow(flow({ layer: SQUARE, path: 'x.geojson', props: { region: 'name' } })).join('\n'), /needs exactly one/);
  assert.match(validateFlow(flow({ layer: SQUARE })).join('\n'), /missing config\.props/);
  assert.match(validateFlow(flow({ layer: SQUARE, props: {} })).join('\n'), /config\.props is empty/);
  assert.match(validateFlow(flow({ layer: SQUARE, props: { region: 5 } })).join('\n'), /props\.region must be a feature property path/);
  assert.match(validateFlow(flow({ layer: SQUARE, props: { region: 'name' }, lat: 'y' })).join('\n'), /both config\.lat and config\.lon/);
});

test('GEO16 a flow omitting resolution bins at the map default', async () => {
  const res = GRID_RES.h3.default;
  const points = [[40.7128, -74.006], [37.3382, -121.8863]];
  for (const [lat, lon] of points) assert.notEqual(cellOf('h3', lat, lon, res), cellOf('h3', lat, lon, 4), 'these points differ between the map default and the old hardcoded resolution 4');
  writeFileSync(join(dir, 'omit-res.csv'), 'name,lat,lon\nNYC,40.7128,-74.0060\nSJ,37.3382,-121.8863\n');
  const { g } = await run({ baseDir: dir, steps: [
    { id: 'src', type: 'file', config: { path: 'omit-res.csv', topic: 'raw' } },
    { id: 'bin', type: 'spatial_bin', config: {} },
    sink({ raw: { nodes: [{ label: 'Cell', key: 'h3', props: { res: 'h3_res' } }] } })],
    links: [{ from: 'src', to: 'bin' }, { from: 'bin', to: 'sink' }] });
  for (const [lat, lon] of points) {
    const cell = cellOf('h3', lat, lon, res);
    const node = g.getNode(`Cell:${cell}`);
    assert.ok(node, `the flow cell equals cellOf at GRID_RES.h3.default (${res})`);
    assert.equal(node.props.res, res);
  }
  assert.equal(g.counts().nodes, points.length);
});

const ISO = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/;

test('GEO17 rollup keeps a carried centroid when a later record omits it', async () => {
  // Old behaviour: carry copied fields from the latest record only, so a late record missing h3_lat/h3_lon emitted an
  // upsert without them and a sink that replaces props could wipe the node's position.
  const cfg = { key: 'h3', carry: ['h3_lat', 'h3_lon'], agg: { pop: { op: 'sum' } } };
  const outs = await roll(cfg, [
    ev({ h3: 'A', pop: 1, h3_lat: 40.5, h3_lon: -74.1 }),
    ev({ h3: 'A', pop: 2 }),
    ev({ h3: 'A', pop: 3, h3_lat: null, h3_lon: null }),
  ]);
  assert.equal(outs[1].data.h3_lat, 40.5, 'a missing field keeps the previous centroid');
  assert.equal(outs[1].data.h3_lon, -74.1);
  assert.equal(outs[2].data.h3_lat, 40.5, 'an explicit null does not wipe the centroid');
  assert.equal(outs[2].data.h3_lon, -74.1);
  assert.equal(outs[2].data.pop, 6);
  const zero = await roll(cfg, [ev({ h3: 'Z', pop: 1, h3_lat: 0, h3_lon: 0 }), ev({ h3: 'Z', pop: 1 })]);
  assert.equal(zero[1].data.h3_lat, 0, 'a carried 0 is a value, not a missing one');
  assert.equal(zero[1].data.h3_lon, 0);
  const moved = await roll(cfg, [ev({ h3: 'A', pop: 1, h3_lat: 1, h3_lon: 2 }), ev({ h3: 'A', pop: 1, h3_lat: 3, h3_lon: 4 })]);
  assert.equal(moved[1].data.h3_lat, 3, 'a new non-null value replaces the carried one');
  assert.equal(moved[1].data.h3_lon, 4);
});

test('GEO18 validateFlow rejects a carry field that collides with a rollup output', () => {
  // Old behaviour: carry: ["count"] (or an agg output name) was accepted, and the carried value overwrote that output.
  const flow = (carry, agg = { pop: { op: 'sum' } }) => ({ steps: [
    { id: 'src', type: 'file', config: { path: 'x.csv', topic: 'raw' } },
    { id: 'agg', type: 'rollup', config: { key: 'h3', carry, agg } },
    sink({ raw: { nodes: [{ label: 'X', key: 'h3' }] } })],
  links: [{ from: 'src', to: 'agg' }, { from: 'agg', to: 'sink' }] });
  assert.deepEqual(validateFlow(flow(['h3_lat', 'h3_lon'])), [], 'a centroid carry does not collide');
  assert.match(validateFlow(flow(['count'])).join('\n'), /carry field "count" collides with rollup output "count"/);
  assert.match(validateFlow(flow(['pop'])).join('\n'), /carry field "pop" collides with rollup output "pop"/);
  assert.match(validateFlow(flow(['h3'])).join('\n'), /carry field "h3" collides with rollup output "h3"/);
});

test('GEO19 ingested_at stays at first seen while last_ingested_at moves', async () => {
  // Old behaviour: every upsert rewrote ingested_at, so a second run of the same record changed it.
  writeFileSync(join(dir, 'once.csv'), 'name,pop,region\nA,3,East\n');
  const flow = { baseDir: dir, steps: [
    { id: 'src', type: 'file', config: { path: 'once.csv', topic: 'raw', vintage: '2026-03-03' } },
    sink({ raw: { nodes: [
      { label: 'City', key: 'name', props: { pop: 'pop' } },
      { label: 'Region', key: 'region', props: { label: 'region' } },
    ], edges: [{ type: 'IN', from: { label: 'City', key: 'name' }, to: { label: 'Region', key: 'region' } }] } })],
  links: [{ from: 'src', to: 'sink' }] };
  const g = new GraphStore();
  await new Pipeline(flow, { graph: g }).runOnce();
  const city1 = g.getNode('City:A').props, edge1 = g.edges()[0].props;
  assert.match(city1.ingested_at, ISO);
  assert.equal(city1.last_ingested_at, city1.ingested_at, 'the first write sets both times from the same instant');
  assert.equal(city1.source_vintage, '2026-03-03');
  assert.equal(edge1.ingested_at, city1.ingested_at);
  await new Promise(r => setTimeout(r, 50));
  await new Pipeline(flow, { graph: g }).runOnce();
  const city2 = g.getNode('City:A').props, edge2 = g.edges()[0].props;
  assert.equal(city2.ingested_at, city1.ingested_at, 'a second run does not move ingested_at');
  assert.notEqual(city2.last_ingested_at, city1.last_ingested_at, 'last_ingested_at records the second run');
  assert.match(city2.last_ingested_at, ISO);
  assert.equal(edge2.ingested_at, edge1.ingested_at, 'an edge keeps the time it was created');
  assert.notEqual(edge2.last_ingested_at, edge1.last_ingested_at);
  assert.equal(g.getNode('Region:East').props.ingested_at, city1.ingested_at);
});

test('GEO20 provenance:false writes no source stamp', async () => {
  // Old behaviour: there was no switch, so every pipeline wrote source_* and ingested_at.
  writeFileSync(join(dir, 'off.csv'), 'name,pop\nA,1\n');
  const flow = { baseDir: dir, provenance: false, steps: [
    { id: 'src', type: 'file', config: { path: 'off.csv', topic: 'raw', vintage: '2026-04-04' } },
    sink({ raw: { nodes: [{ label: 'City', key: 'name', props: { pop: 'pop' } }] } })],
  links: [{ from: 'src', to: 'sink' }] };
  assert.deepEqual(validateFlow(flow), []);
  const g = new GraphStore();
  await new Pipeline(flow, { graph: g }).runOnce();
  const props = g.getNode('City:A').props;
  for (const k of ['source_step', 'source_type', 'source_ref', 'source_vintage', 'source_run', 'source_runs', 'ingested_at', 'last_ingested_at']) {
    assert.equal(props[k], undefined, `${k} is not written when provenance is off`);
  }
  assert.equal(props.pop, '1');
  const bad = validateFlow({ ...flow, provenance: 'no' });
  assert.deepEqual(bad, ['Flow provenance must be true or false']);
});

test('GEO21 an explicit mapping prop wins over the provenance stamp', async () => {
  // The create-only ingested_at must not replace a value the mapping set. Old behaviour already let the mapping win
  // by spread order; the create-only path has to keep doing that.
  writeFileSync(join(dir, 'pinned.csv'), 'name,pop,seen\nA,4,from-row\n');
  const flow = { baseDir: dir, steps: [
    { id: 'src', type: 'file', config: { path: 'pinned.csv', topic: 'raw' } },
    sink({ raw: { nodes: [{ label: 'City', key: 'name', props: { pop: 'pop', ingested_at: 'seen', source_step: "'manual'" } }] } })],
  links: [{ from: 'src', to: 'sink' }] };
  const g = new GraphStore();
  await new Pipeline(flow, { graph: g }).runOnce();
  await new Promise(r => setTimeout(r, 20));
  await new Pipeline(flow, { graph: g }).runOnce();
  const props = g.getNode('City:A').props;
  assert.equal(props.ingested_at, 'from-row', 'the mapped ingested_at is written on create and on update');
  assert.equal(props.source_step, 'manual');
  assert.match(props.last_ingested_at, ISO, 'fields the mapping does not set are still stamped');
});

test('GEO22 validateFlow rejects unsafe spatial_join URLs and paths', () => {
  // Old behaviour: any scheme, any host and any path (including .. and an absolute path outside the flow) passed.
  const flow = (cfg) => ({ baseDir: dir, steps: [
    { id: 'src', type: 'file', config: { path: 'x.csv', topic: 'raw' } },
    { id: 'j', type: 'spatial_join', config: cfg },
    sink({ raw: { nodes: [{ label: 'X', key: 'k' }] } })],
  links: [{ from: 'src', to: 'j' }, { from: 'j', to: 'sink' }] });
  const errs = cfg => validateFlow(flow(cfg)).join('\n');
  const props = { region: 'name' };
  assert.deepEqual(validateFlow(flow({ url: 'https://example.com/regions.geojson', props })), []);
  assert.deepEqual(validateFlow(flow({ url: 'http://8.8.8.8/regions.geojson', props })), []);
  assert.match(errs({ url: 'file:///etc/passwd', props }), /scheme "file" is not allowed/);
  assert.match(errs({ url: 'ftp://example.com/a.geojson', props }), /scheme "ftp" is not allowed/);
  assert.match(errs({ url: 'http://127.0.0.1/x', props }), /loopback/);
  assert.match(errs({ url: 'http://127.0.0.1/x', allowPrivate: true, props }), /^$/);
  assert.match(errs({ url: 'http://10.1.2.3/x', props }), /private/);
  assert.match(errs({ url: 'http://172.16.5.1/x', props }), /private/);
  assert.match(errs({ url: 'http://192.168.1.1/x', props }), /private/);
  assert.match(errs({ url: 'http://169.254.169.254/latest', props }), /link-local/);
  assert.match(errs({ url: 'http://[::1]/x', props }), /loopback/);
  assert.match(errs({ url: 'http://[fd00::1]/x', props }), /unique-local/);
  assert.match(errs({ url: 'http://[fe80::1]/x', props }), /link-local/);
  assert.match(errs({ url: 'http://0.0.0.0/x', props }), /unspecified/);
  assert.match(errs({ url: 'http://[::ffff:10.1.2.3]/x', props }), /private/);
  assert.match(errs({ url: 'http://localhost/x', props }), /loopback/);
  assert.match(errs({ url: 'http://127.0.0.1/x', allowPrivate: 'yes', props }), /allowPrivate must be true or false/);
  assert.match(errs({ path: '../secret.geojson', props }), /outside the flow directory/);
  assert.match(errs({ path: join(tmpdir(), 'secret.geojson'), props }), /outside the flow directory/);
  assert.deepEqual(validateFlow(flow({ path: 'regions.geojson', props })), []);
  assert.deepEqual(validateFlow(flow({ path: '../secret.geojson', allowOutside: true, props })), []);
  assert.match(errs({ layer: SQUARE, props, maxBytes: 0 }), /maxBytes/);
  assert.match(errs({ layer: SQUARE, props, timeoutMs: -5 }), /timeoutMs/);
});

test('GEO23 spatial_join refuses blocked fetches, a redirect to one, an oversize body and a path escape', { timeout: 15000 }, async () => {
  // Old behaviour: config.url was an unrestricted fetch (redirects followed) and config.path was any path resolve()
  // could open, so 127.0.0.1, 10.x, 169.254.169.254 and a redirect onto them all loaded, and ../ escaped the flow.
  const hits = { n: 0 };
  const sockets = new Set();
  const srv = http.createServer((req, res) => {
    hits.n++;
    const path = req.url.split('?')[0];
    if (path === '/layer') return res.end(JSON.stringify(SQUARE));
    if (path === '/bounce') { res.writeHead(302, { Location: `http://127.0.0.1:${srv.address().port}/layer` }); return res.end(); }
    if (path === '/meta') { res.writeHead(302, { Location: 'http://169.254.169.254/latest/meta-data' }); return res.end(); }
    if (path === '/ten') { res.writeHead(302, { Location: 'http://10.1.2.3/secret' }); return res.end(); }
    if (path === '/big') return res.end(JSON.stringify(SQUARE) + 'x'.repeat(200));
    if (path === '/lie') { res.writeHead(200, { 'Content-Length': '1000000' }); return res.end('{}'); }
    if (path === '/hang') return; // never respond
    res.statusCode = 404; res.end('no');
  });
  srv.on('connection', s => { sockets.add(s); s.on('close', () => sockets.delete(s)); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  const port = srv.address().port;
  const base = `http://127.0.0.1:${port}`;
  const at = (config) => spatial(config, { lat: 5, lon: 5 });
  try {
    const before = hits.n;
    await assert.rejects(() => at({ url: `${base}/layer`, props: { region: 'name' } }), /loopback/);
    assert.equal(hits.n, before, 'a blocked host is refused before the request is sent');
    assert.equal((await at({ url: `${base}/layer`, allowPrivate: true, props: { region: 'name' } })).data.region, 'Square');
    await assert.rejects(() => at({ url: 'http://10.1.2.3/regions.geojson', props: { region: 'name' } }), /private address/);
    await assert.rejects(() => at({ url: 'http://169.254.169.254/latest/meta-data', props: { region: 'name' } }), /link-local/);
    await assert.rejects(() => at({ url: 'http://localhost/regions.geojson', props: { region: 'name' } }), /loopback/);
    const mid = hits.n;
    await assert.rejects(() => at({ url: `${base}/bounce`, props: { region: 'name' } }), /loopback/);
    assert.equal(hits.n, mid, 'a redirecting loopback URL is refused before the request');
    const followed = hits.n;
    assert.equal((await at({ url: `${base}/bounce`, allowPrivate: true, props: { region: 'name' } })).data.region, 'Square', 'allowPrivate follows a redirect that stays on that host and port');
    assert.equal(hits.n, followed + 2, 'the redirect and the layer were both requested');
    await assert.rejects(() => at({ url: `${base}/meta`, allowPrivate: true, props: { region: 'name' } }), /refused redirect to http:\/\/169\.254\.169\.254\/.*link-local/);
    await assert.rejects(() => at({ url: `${base}/ten`, allowPrivate: true, props: { region: 'name' } }), /refused redirect to http:\/\/10\.1\.2\.3\/.*private/);
    await assert.rejects(() => at({ url: `${base}/big`, allowPrivate: true, maxBytes: 32, props: { region: 'name' } }), /32 byte/);
    await assert.rejects(() => at({ url: `${base}/lie`, allowPrivate: true, maxBytes: 1000, props: { region: 'name' } }), /1000000 byte/);
    await assert.rejects(() => at({ url: `data:text/plain,${'x'.repeat(80)}`, maxBytes: 40, props: { region: 'name' } }), /40 byte/);
    await assert.rejects(() => at({ url: `${base}/hang`, allowPrivate: true, timeoutMs: 1000, props: { region: 'name' } }), /timed out after 1000ms/);
    const outside = mkdtempSync(join(tmpdir(), 'sg-geo-out-'));
    writeFileSync(join(outside, 'secret.geojson'), JSON.stringify(SQUARE));
    const escaped = relative(dir, join(outside, 'secret.geojson'));
    assert.match(escaped, /^\.\.[/\\]/);
    await assert.rejects(() => at({ path: escaped, props: { region: 'name' } }), /outside the flow directory/);
    assert.equal((await at({ path: escaped, allowOutside: true, props: { region: 'name' } })).data.region, 'Square');
    await assert.rejects(() => at({ path: join(outside, 'secret.geojson'), props: { region: 'name' } }), /outside the flow directory/);
    writeFileSync(join(dir, 'inside.geojson'), JSON.stringify(SQUARE));
    assert.equal((await at({ path: join(dir, 'inside.geojson'), props: { region: 'name' } })).data.region, 'Square', 'an absolute path inside the flow directory is allowed');
  } finally {
    for (const s of sockets) s.destroy();
    await new Promise(r => srv.close(r));
  }
});
