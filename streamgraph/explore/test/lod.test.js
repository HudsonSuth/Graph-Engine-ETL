// Larger-graph LOD: small graphs keep full overlay work; a geo-scale graph culls and skips obstacle
// checks when zoomed out. LOD_IMPL=wrong treats every graph as small: L2 and L3 MUST fail.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_STYLE } from '../shared/style.js';
import { DEFAULT_LAYOUT } from '../shared/layouts.js';

const LOD = await import(process.env.LOD_IMPL === 'wrong' ? '../shared/lod-wrong.js' : '../shared/lod.js');

test('L1 a small graph at the fitted camera keeps full overlay work (tree-row default)', () => {
  const plan = LOD.planDrawLod({ nodeCount: 40, edgeCount: 60, cameraRatio: 1, moving: false, settings: DEFAULT_STYLE.lod });
  assert.equal(plan.large, false);
  assert.equal(plan.viewportCull, false);
  assert.equal(plan.drawLabels, true);
  assert.equal(plan.drawConnectors, true);
  assert.equal(plan.obstacleRouting, true);
  assert.equal(plan.drawJumps, true);
  assert.equal(plan.simpleBlocks, false);
  const work = LOD.lodWork(plan, { nodeCount: 40, edgeCount: 60, visibleNodes: 12, visibleEdges: 18 });
  assert.equal(work.nodesConsidered, 40, 'small graphs are not culled');
  assert.equal(work.obstacleChecks, 60 * 40);
  assert.equal(DEFAULT_LAYOUT.kind, 'force');
  assert.equal(DEFAULT_LAYOUT.routing, 'auto');
});

test('L2 a 2,717-node graph culls off-screen work and, zoomed out, skips obstacle routing and jumps', () => {
  const settings = DEFAULT_STYLE.lod;
  const fit = LOD.planDrawLod({ nodeCount: 2717, edgeCount: 1719, cameraRatio: 1, moving: false, settings });
  assert.equal(fit.large, true);
  assert.equal(fit.viewportCull, true);
  assert.equal(fit.drawConnectors, true);
  assert.equal(fit.drawJumps, true, 'geo-scale graphs keep line jumps at the fitted camera');
  assert.equal(fit.obstacleRouting, false, 'geo-scale graphs skip per-edge obstacle checks');
  const fitWork = LOD.lodWork(fit, { nodeCount: 2717, edgeCount: 1719, visibleNodes: 180, visibleEdges: 210 });
  const full = LOD.lodWork({ ...fit, viewportCull: false, obstacleRouting: true, drawJumps: true, drawConnectors: true, drawLabels: true }, { nodeCount: 2717, edgeCount: 1719 });
  assert.ok(fitWork.nodesConsidered < 2717, 'viewport cull must drop off-screen nodes');
  assert.ok(fitWork.obstacleChecks < full.obstacleChecks, 'LOD must reduce overlay work on a large graph');
  const far = LOD.planDrawLod({ nodeCount: 2717, edgeCount: 1719, cameraRatio: 1.6, moving: false, settings });
  assert.equal(far.obstacleRouting, false);
  assert.equal(far.drawJumps, false);
  assert.equal(far.drawLabels, false, 'labelZoomThreshold hides labels when zoomed out on a large graph');
  const farWork = LOD.lodWork(far, { nodeCount: 2717, edgeCount: 1719, visibleNodes: 400, visibleEdges: 500, forcedLabels: 3 });
  assert.equal(farWork.obstacleChecks, 0);
  assert.equal(farWork.jumps, 0);
  assert.ok(farWork.nodesConsidered < full.nodesConsidered);
});

test('L3 hideEdgesOnMoveAbove skips connectors while the camera moves on a large edge set', () => {
  const settings = DEFAULT_STYLE.lod;
  const still = LOD.planDrawLod({ nodeCount: 6000, edgeCount: 8000, cameraRatio: 1, moving: false, settings });
  const moving = LOD.planDrawLod({ nodeCount: 6000, edgeCount: 8000, cameraRatio: 1, moving: true, settings });
  assert.equal(still.drawConnectors, true);
  assert.equal(moving.drawConnectors, false);
  assert.equal(LOD.lodWork(moving, { nodeCount: 6000, edgeCount: 8000, visibleNodes: 200, visibleEdges: 300 }).edgesRouted, 0);
  const smallMove = LOD.planDrawLod({ nodeCount: 40, edgeCount: 60, cameraRatio: 1, moving: true, settings });
  assert.equal(smallMove.drawConnectors, true, 'small graphs keep connectors while moving');
});

test('L4 inViewport keeps a margin around the canvas', () => {
  assert.equal(LOD.inViewport({ x: 10, y: 10 }, 100, 80), true);
  assert.equal(LOD.inViewport({ x: -200, y: 10 }, 100, 80), false);
  assert.equal(LOD.inViewport({ x: -40, y: 10 }, 100, 80, 80), true);
});

test('L5 the deliberately wrong LOD (never culls) fails L2-L3', { skip: process.env.LOD_IMPL === 'wrong' }, async () => {
  const { spawnSync } = await import('node:child_process');
  const env = { ...Object.fromEntries(Object.entries(process.env).filter(([k]) => k !== 'NODE_TEST_CONTEXT')), LOD_IMPL: 'wrong' };
  const r = spawnSync(process.execPath, ['--test', '--test-reporter=spec', '--test-name-pattern=^L[23] ', new URL(import.meta.url).pathname], { env, encoding: 'utf8' });
  assert.notEqual(r.status, 0, 'the wrong implementation must fail the suite');
  assert.match(r.stdout, /✖ L2 /); assert.match(r.stdout, /✖ L3 /);
});
