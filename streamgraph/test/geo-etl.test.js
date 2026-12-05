// Geo ETL: spatial_bin (H3 cell per record) and rollup (running totals per cell) plus source provenance.
// Reference cells were computed once with h3-js and hard-coded here (res 4/5, US points), the same way SPEC 22.3 pins
// the map's H3 cells; GEO1 also cross-checks the map/ETL agreement through explore/shared/geo.js cellOf().
// The wrong-build proof is test/wrong-geo-etl.test.js (SG_GEO_IMPL=wrong).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { validateFlow } from '../src/flow.js';
import { applyTransform, ROLLUP_OPS } from '../src/transforms.js';
import { cellOf } from '../explore/shared/geo.js';
import { run, sink } from './helpers.js';

const dir = mkdtempSync(join(tmpdir(), 'sg-geo-'));
const ev = (data, topic = 'raw', op = 'c') => ({ op, topic, data });
const step = (type, config) => ({ id: 't', type, config });
const once = async (config, data, state = new Map()) => applyTransform(step('spatial_bin', config), ev(data), { stepId: 't', state });
const roll = async (config, events, state = new Map()) => { const out = []; for (const e of events) out.push(await applyTransform(step('rollup', config), e, { stepId: 'roll', state })); return out; };
const CSV = 'name,lat,lon,pop\nA,40.7128,-74.0060,10\nB,40.7150,-74.0100,5\nC,37.3382,-121.8863,7\n';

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
  assert.equal((await once({}, { latitude: '37.3382', longitude: '-121.8863' })).data.h3, '8428347ffffffff', 'long names + strings');
  assert.equal((await once({ lat: 'y', lon: 'x' }, { x: -74.006, y: 40.7128 })).data.h3, '842a107ffffffff', 'config expressions');
  const gj = { geometry: { type: 'Point', coordinates: [-74.006, 40.7128] } };
  assert.equal((await once({}, gj)).data.h3, '842a107ffffffff', 'GeoJSON point');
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
