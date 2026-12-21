// Flow layers, weighted Sankey bands, linked selection, and diffusion spread.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  buildFlowModel, detectWeightProperty, flowClickTarget, flowHit, layoutFlow,
  markFlowSelection, rankFlowLayers,
} from '../explore/shared/flow.js';
import {
  diffusionColorsAt, diffusionSummary, runDiffusion, stepDiffusion,
} from '../explore/shared/diffusion.js';

const html = readFileSync(new URL('../explore/public/index.html', import.meta.url), 'utf8');
const ui = readFileSync(new URL('../explore/client/flow-ui.js', import.meta.url), 'utf8');

const nodes = [
  { id: 'c1', label: 'Ada Park', type: 'Customer', properties: { tier: 'gold' } },
  { id: 'c2', label: 'Ben Ortiz', type: 'Customer', properties: { tier: 'silver' } },
  { id: 'o1', label: 'O1', type: 'Order', properties: { tier: 'gold' } },
  { id: 'p1', label: 'Trail Shoe', type: 'Product', properties: { tier: 'gold' } },
  { id: 'p2', label: 'Wool Hat', type: 'Product', properties: { tier: 'silver' } },
];
const links = [
  { id: 'e1', source: 'c1', target: 'o1', type: 'placed', directed: true, properties: { qty: 4 } },
  { id: 'e2', source: 'c2', target: 'o1', type: 'placed', directed: true, properties: { qty: 1 } },
  { id: 'e3', source: 'o1', target: 'p1', type: 'contains', directed: true, properties: { qty: 3 } },
  { id: 'e4', source: 'p1', target: 'p2', type: 'related', directed: true, properties: { qty: 2 } },
  { id: 'e5', source: 'p2', target: 'o1', type: 'returns', directed: true, properties: { qty: 1 } },
];

test('Explore header and Flow panel expose the linked flow view and diffusion controls', () => {
  assert.match(html, /id="view-flow"/);
  assert.match(html, /id="flow-view"/);
  assert.match(html, /id="flow-grouping"/);
  assert.match(html, /id="diffusion-play"/);
  assert.match(html, /id="diffusion-reset"/);
  assert.match(ui, /independent cascade|Independent cascade|DIFFUSION_DOC/);
});

test('type grouping puts nodes in columns and ranks Customer before Order before Product', () => {
  const dag = links.filter(link => link.id !== 'e5');
  const model = buildFlowModel(nodes, dag, { grouping: 'type' });
  assert.ok(model.columns.length >= 3, `expected at least 3 type layers, got ${model.columns.length}`);
  const rank = Object.fromEntries(model.columns.map(column => [column.id, column.index]));
  assert.ok(rank.Customer < rank.Order, 'Customer should sit left of Order');
  assert.ok(rank.Order < rank.Product, 'Order should sit left of Product');
  assert.deepEqual(new Set(model.columns.find(column => column.id === 'Customer').nodeIds), new Set(['c1', 'c2']));
});

test('flow weight uses a link property when present and link count otherwise', () => {
  assert.equal(detectWeightProperty(links, 'auto'), 'qty');
  const weighted = buildFlowModel(nodes, links, { grouping: 'type', weightProperty: 'auto' });
  const counted = buildFlowModel(nodes, links.map(link => ({ ...link, properties: {} })), { grouping: 'type', weightProperty: 'auto' });
  assert.equal(weighted.weightProperty, 'qty');
  assert.equal(counted.weightProperty, null);
  assert.equal(weighted.bands.find(band => band.id === 'e1').weight, 4);
  assert.equal(counted.bands.find(band => band.id === 'e1').weight, 1);
  const layout = layoutFlow(weighted, { viewW: 520, viewH: 320 });
  const heavy = layout.bands.find(band => band.id === 'e1');
  const light = layout.bands.find(band => band.id === 'e2');
  assert.ok(heavy.thickness > light.thickness, 'heavier qty should draw a thicker band');
});

test('cycles and same-layer links stay in the view', () => {
  const model = buildFlowModel(nodes, links, { grouping: 'type' });
  assert.ok(model.stats.reverse >= 1, 'the Product → Order return should be a reverse cycle band');
  assert.ok(model.stats.sameLayer >= 1, 'Product → Product should be a same-layer band');
  assert.equal(model.bands.length, links.length);
  assert.match(model.note, /cycle|same-layer|strongly connected/i);
  const ranks = rankFlowLayers(['A', 'B'], [{ from: 'A', to: 'B' }, { from: 'B', to: 'A' }]);
  assert.equal(ranks.A, ranks.B);
});

test('community and property grouping are available', () => {
  const community = buildFlowModel(nodes, links, {
    grouping: 'community',
    communities: { c1: 0, o1: 0, p1: 0, c2: 1, p2: 1 },
  });
  assert.equal(community.columns.length, 2);
  const property = buildFlowModel(nodes, links, { grouping: 'property', property: 'tier' });
  assert.deepEqual(new Set(property.columns.map(column => column.id)), new Set(['gold', 'silver']));
});

test('clicking a block, band or column selects the matching drawing items', () => {
  const model = buildFlowModel(nodes, links, { grouping: 'type' });
  assert.deepEqual(flowClickTarget(model, { kind: 'block', id: 'c1' }), { kind: 'node', nodeIds: ['c1'], linkIds: [] });
  assert.deepEqual(flowClickTarget(model, { kind: 'band', id: 'e3' }), { kind: 'link', nodeIds: [], linkIds: ['e3'] });
  const customers = flowClickTarget(model, { kind: 'column', id: 'Customer' });
  assert.equal(customers.kind, 'node');
  assert.deepEqual(new Set(customers.nodeIds), new Set(['c1', 'c2']));
});

test('selecting in the drawing highlights the matching band and block', () => {
  const model = buildFlowModel(nodes, links, { grouping: 'type' });
  const layout = layoutFlow(model, { viewW: 520, viewH: 320 });
  const nodeMarks = markFlowSelection(layout, ['c1'], []);
  assert.equal(nodeMarks.blocks.find(block => block.id === 'c1').selected, true);
  assert.equal(nodeMarks.blocks.find(block => block.id === 'p2').selected, false);
  assert.equal(nodeMarks.bands.find(band => band.id === 'e1').selected, true);
  const linkMarks = markFlowSelection(layout, [], ['e3']);
  assert.equal(linkMarks.bands.find(band => band.id === 'e3').selected, true);
  assert.equal(linkMarks.bands.find(band => band.id === 'e2').selected, false);
});

test('a laid-out band and block can be hit', () => {
  const model = buildFlowModel(nodes, links, { grouping: 'type' });
  const layout = layoutFlow(model, { viewW: 520, viewH: 320 });
  const block = layout.blocks.find(item => item.id === 'c1');
  assert.deepEqual(flowHit(layout, block.x + 2, block.y + 2), { kind: 'block', id: 'c1' });
  const band = layout.bands.find(item => item.id === 'e1');
  const hit = flowHit(layout, (band.x0 + band.x1) / 2, (band.y0 + band.y1) / 2);
  assert.equal(hit?.kind, 'band');
});

test('diffusion spreads from the selected seeds and records steps', () => {
  const result = runDiffusion(nodes, links, { seeds: ['c1'], seed: 1, weightProperty: 'qty' });
  assert.equal(result.stepReached.c1, 0);
  assert.ok(result.totalReached > 1, 'cascade should reach beyond the seed');
  assert.ok(result.steps >= 1);
  assert.equal(result.reachedPerStep[0], 1);
  assert.equal(result.reachedPerStep.reduce((sum, n) => sum + n, 0), result.totalReached);
  const summary = diffusionSummary(result, result.steps);
  assert.equal(summary.totalReached, result.totalReached);
  assert.match(summary.text, /Step/);
});

test('the same diffusion seed repeats the reached set', () => {
  const a = runDiffusion(nodes, links, { seeds: ['c1', 'c2'], seed: 7, weightProperty: 'qty' });
  const b = runDiffusion(nodes, links, { seeds: ['c1', 'c2'], seed: 7, weightProperty: 'qty' });
  assert.deepEqual(a.stepReached, b.stepReached);
  assert.deepEqual(a.reachedPerStep, b.reachedPerStep);
});

test('diffusion colours follow the step and stepping stays in range', () => {
  const result = runDiffusion(nodes, links, { seeds: ['c1'], seed: 1, weightProperty: 'count' });
  const early = diffusionColorsAt(result, 0);
  const later = diffusionColorsAt(result, result.steps);
  assert.ok(early.c1);
  assert.equal(Object.keys(later).length, result.totalReached);
  assert.ok(Object.keys(later).length >= Object.keys(early).length);
  assert.equal(stepDiffusion(0, -1, result.steps), 0);
  assert.equal(stepDiffusion(result.steps, 1, result.steps), result.steps);
});

test('diffusion without a selection reports that seeds are required', () => {
  const result = runDiffusion(nodes, links, { seeds: [], seed: 1 });
  assert.equal(result.totalReached, 0);
  assert.match(result.message, /Select one or more nodes/);
});
