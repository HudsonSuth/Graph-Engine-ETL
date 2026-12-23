// GPU-side layout experiment: CPU twin of the compute step. Connected nodes move closer, unconnected
// nodes keep a gap, pinned nodes stay put. GPU_LAYOUT_IMPL=wrong makes springs repel: G1 MUST fail.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_LAYOUT } from '../shared/layouts.js';

const LAY = await import(process.env.GPU_LAYOUT_IMPL === 'wrong' ? '../shared/gpu-layout-wrong.js' : '../shared/gpu-layout.js');

test('G1 a connected pair moves closer; an unconnected pair keeps a gap; pins stay put', () => {
  const linked = LAY.packLayoutGraph(
    [{ id: 'a', x: 0, y: 0 }, { id: 'b', x: 80, y: 0 }],
    [{ source: 'a', target: 'b' }],
  );
  const before = LAY.meanEdgeLength(linked);
  LAY.runForceCpu(linked, { iterations: 30 });
  assert.ok(LAY.meanEdgeLength(linked) < before * 0.85, `edge ${before} -> ${LAY.meanEdgeLength(linked)}`);

  const apart = LAY.packLayoutGraph(
    [{ id: 'a', x: 0, y: 0 }, { id: 'b', x: 4, y: 0 }],
    [],
  );
  const gap0 = LAY.minNodeGap(apart);
  LAY.runForceCpu(apart, { iterations: 20 });
  assert.ok(LAY.minNodeGap(apart) > gap0, 'repulsion separates overlapping nodes');

  const pinned = LAY.packLayoutGraph(
    [{ id: 'a', x: 1, y: 2, pinned: true }, { id: 'b', x: 40, y: 2 }],
    [{ source: 'a', target: 'b' }],
  );
  LAY.runForceCpu(pinned, { iterations: 15 });
  assert.equal(pinned.x[0], 1); assert.equal(pinned.y[0], 2);
  assert.equal(DEFAULT_LAYOUT.kind, 'force', 'experiment must not change the default layout');
});

test('G2 packing drops links whose ends are not in the visible node list (no hidden ids leak in)', () => {
  const packed = LAY.packLayoutGraph(
    [{ id: 'visible', x: 0, y: 0 }],
    [{ source: 'visible', target: 'hidden-secret' }, { source: 'hidden-secret', target: 'visible' }],
  );
  assert.equal(packed.n, 1);
  assert.equal(packed.e, 0);
  assert.deepEqual(packed.ids, ['visible']);
});

test('G3 the deliberately wrong layout (springs repel) fails G1', { skip: process.env.GPU_LAYOUT_IMPL === 'wrong' }, async () => {
  const { spawnSync } = await import('node:child_process');
  const env = { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT')), GPU_LAYOUT_IMPL: 'wrong' };
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', '--test-name-pattern=^G1 ', new URL(import.meta.url).pathname], { env, encoding: 'utf8' });
  assert.notEqual(r.status, 0, 'the wrong implementation must fail the suite');
  assert.match(r.stdout, /✖ G1 /);
});
