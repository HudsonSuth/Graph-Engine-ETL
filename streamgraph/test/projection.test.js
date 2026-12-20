// Embedding projection coordinates and linked selection with the drawing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeLayout } from '../explore/shared/layouts.js';
import { embedGraph, scaleEmbedding, separateEmbeddingBoxes } from '../explore/shared/embedding.js';
import {
  buildProjection, markProjectionSelection, projectionBrush, projectionCoordinates,
  projectionHit, projectionScreenPoints,
} from '../explore/shared/projection.js';

function twoCliques() {
  const nodes = [], links = [];
  for (const prefix of ['a', 'b']) for (let i = 0; i < 5; i++) nodes.push({ id: prefix + i, type: prefix, label: prefix.toUpperCase() + i });
  for (const prefix of ['a', 'b']) for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) links.push({ source: prefix + i, target: prefix + j });
  links.push({ source: 'a0', target: 'b0' });
  return { nodes, links };
}

function stackedTwins() {
  const nodes = [{ id: 'hub', type: 'Hub', label: 'Shared hub' }];
  const links = [];
  for (let i = 0; i < 6; i++) {
    nodes.push({ id: 'twin' + i, type: 'Twin', label: 'Identical neighbour ' + i });
    links.push({ source: 'twin' + i, target: 'hub' });
  }
  return { nodes, links };
}

test('projection coordinates match embedGraph after the embedding layout scale and separation', () => {
  const { nodes, links } = twoCliques();
  const seed = 7;
  const expected = scaleEmbedding(embedGraph(nodes, links, { seed }), 24);
  separateEmbeddingBoxes(expected, nodes);
  const actual = projectionCoordinates(nodes, links, { seed });
  for (const node of nodes) assert.deepEqual(actual.get(node.id), expected.get(node.id));
});

test('projection coordinates match the embedding layout positions', () => {
  const { nodes, links } = stackedTwins();
  const layout = computeLayout({ nodes, links, options: { kind: 'embedding', incremental: false, seed: 5 } });
  const projection = projectionCoordinates(nodes, links, { seed: 5 });
  for (const node of nodes) assert.deepEqual(projection.get(node.id), layout.get(node.id));
  const twins = nodes.filter(node => node.id.startsWith('twin')).map(node => projection.get(node.id));
  const unique = new Set(twins.map(point => `${point.x.toFixed(4)},${point.y.toFixed(4)}`));
  assert.equal(unique.size, twins.length, 'stacked twins stayed on top of each other');
});

test('selecting nodes in the drawing highlights the same projection points', () => {
  const { nodes, links } = twoCliques();
  const model = buildProjection(nodes, links, { viewW: 400, viewH: 300 }, { seed: 7, selectedIds: ['a0', 'b1'] });
  const marked = model.points.filter(point => point.selected).map(point => point.id).sort();
  assert.deepEqual(marked, ['a0', 'b1']);
  assert.equal(model.points.find(point => point.id === 'a1').selected, false);
  const raw = markProjectionSelection(projectionScreenPoints(projectionCoordinates(nodes, links, { seed: 7 }), nodes, { viewW: 400, viewH: 300 }), ['a0']);
  assert.equal(raw.find(point => point.id === 'a0').selected, true);
  assert.equal(raw.find(point => point.id === 'b0').selected, false);
});

test('clicking a projection point selects that node, and a brush selects the points inside it', () => {
  const { nodes, links } = twoCliques();
  const model = buildProjection(nodes, links, { viewW: 400, viewH: 300 }, { seed: 7 });
  const target = model.points.find(point => point.id === 'a2');
  const hit = projectionHit(model.points, target.sx, target.sy);
  assert.equal(hit.id, 'a2');
  const brush = projectionBrush(model.points, { x0: target.sx - 2, y0: target.sy - 2, x1: target.sx + 2, y1: target.sy + 2 });
  assert.deepEqual(brush, ['a2']);
  const all = projectionBrush(model.points, { x0: 0, y0: 0, x1: 400, y1: 300 });
  assert.equal(all.length, nodes.length);
});

test('a dense scatter keeps labels for hover or selection', () => {
  const nodes = Array.from({ length: 60 }, (_, i) => ({ id: 'n' + i, label: 'Node ' + i, type: 'T' }));
  const links = nodes.slice(1).map((node, i) => ({ source: nodes[i].id, target: node.id }));
  const idle = buildProjection(nodes, links, { viewW: 480, viewH: 320 }, { seed: 3 });
  assert.equal(idle.showAllLabels, false);
  assert.equal(idle.labels.length, 0);
  const hovered = buildProjection(nodes, links, { viewW: 480, viewH: 320 }, { seed: 3, hoveredId: 'n4', selectedIds: ['n9'] });
  assert.deepEqual(hovered.labels.map(label => label.id).sort(), ['n4', 'n9']);
});
