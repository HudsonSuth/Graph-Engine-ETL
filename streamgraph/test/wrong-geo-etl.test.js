// Proof the geo-ETL suite catches a deliberately wrong implementation (SG_GEO_IMPL=wrong, see src/provenance.js):
// spatial_bin makes a rounded lat:lon key instead of an H3 cell, rollup overwrites instead of accumulating (so a carried
// centroid is dropped with the previous record), and the graph sink writes no source provenance (so ingested_at is not
// stable across runs — it is missing). The wrong run's output is kept in test-output/wrong-geo-etl-run.txt.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { testOutput } from './test-output.js';
import { runSuiteChild } from './offline-child.js';
test('geo-ETL suite fails against the wrong implementation', () => {
  const file = fileURLToPath(new URL('./geo-etl.test.js', import.meta.url));
  const r = runSuiteChild(['--test-concurrency=1', file], { env: { SG_GEO_IMPL: 'wrong' }, logFile: testOutput('wrong-geo-etl-run.txt') });
  assert.notEqual(r.status, 0, 'suite must fail with the wrong implementation');
  for (const name of ['GEO1 spatial_bin puts a point in the same H3 cell', 'GEO5 rollup accumulates sums', 'GEO8 pipeline: hex-binned rollup',
    'GEO10 spatial_join matches polygons, holes, multipolygons and concave shapes', 'GEO11 spatial_join unwraps the dateline', 'GEO14 pipeline: spatial join feeds a rollup',
    'GEO16 a flow omitting resolution bins at the map default',
    'GEO17 rollup keeps a carried centroid when a later record omits it',
    'GEO19 ingested_at stays at first seen while last_ingested_at moves',
    'GEO21 an explicit mapping prop wins over the provenance stamp'])
    assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 14, `expected at least 14 failing tests, got ${fails}`);
});
