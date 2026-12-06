// Proof the geo-ETL suite catches a deliberately wrong implementation (SG_GEO_IMPL=wrong, see src/provenance.js):
// spatial_bin makes a rounded lat:lon key instead of an H3 cell, rollup overwrites instead of accumulating, and the graph
// sink writes no source provenance. The wrong run's output is kept in test-output/wrong-geo-etl-run.txt.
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
    'GEO16 a flow omitting resolution bins at the map default'])
    assert.match(r.out, new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), name);
  const fails = Number(/\bfail (\d+)/.exec(r.out)?.[1] || 0);
  assert.ok(fails >= 9, `expected at least 9 failing tests, got ${fails}`);
});
