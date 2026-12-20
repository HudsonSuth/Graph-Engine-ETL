// Structural embedding layout: similar neighbourhoods land together, and a seed is stable.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeLayout, LAYOUT_KINDS } from '../explore/shared/layouts.js';
import { embedGraph } from '../explore/shared/embedding.js';
import { nodeBlockBox } from '../explore/shared/labels.js';

function twoCliques() {
  const nodes = [], links = [];
  for (const prefix of ['a', 'b']) for (let i = 0; i < 5; i++) nodes.push({ id: prefix + i, type: prefix });
  for (const prefix of ['a', 'b']) for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) links.push({ source: prefix + i, target: prefix + j });
  links.push({ source: 'a0', target: 'b0' });
  return { nodes, links };
}

function meanDistance(pos, idsA, idsB, same) {
  let sum = 0, n = 0;
  for (let i = 0; i < idsA.length; i++) for (let j = same ? i + 1 : 0; j < idsB.length; j++) {
    const a = pos.get(idsA[i]), b = pos.get(idsB[j]);
    sum += Math.hypot(a.x - b.x, a.y - b.y);
    n++;
  }
  return sum / n;
}

test('embedding is a layout kind and keeps each clique closer than the other clique', () => {
  assert.ok(LAYOUT_KINDS.includes('embedding'));
  const { nodes, links } = twoCliques();
  const pos = computeLayout({ nodes, links, options: { kind: 'embedding', incremental: false, seed: 7 } });
  const left = ['a0', 'a1', 'a2', 'a3', 'a4'], right = ['b0', 'b1', 'b2', 'b3', 'b4'];
  const within = (meanDistance(pos, left, left, true) + meanDistance(pos, right, right, true)) / 2;
  const between = meanDistance(pos, left, right, false);
  assert.ok(within < between * 0.75, `within ${within} was not clearly smaller than between ${between}`);
});

test('the same seed gives the same embedding positions', () => {
  const { nodes, links } = twoCliques();
  const a = embedGraph(nodes, links, { seed: 11 });
  const b = embedGraph(nodes, links, { seed: 11 });
  for (const node of nodes) assert.deepEqual(a.get(node.id), b.get(node.id));
});

test('embedding layout separates boxes for nodes with identical neighbourhoods', () => {
  const nodes = [{ id: 'hub', type: 'Hub', label: 'Shared hub' }];
  const links = [];
  for (let i = 0; i < 6; i++) {
    nodes.push({ id: 'twin' + i, type: 'Twin', label: 'Identical neighbour ' + i });
    links.push({ source: 'twin' + i, target: 'hub' });
  }
  const pos = computeLayout({ nodes, links, options: { kind: 'embedding', incremental: false, seed: 5 } });
  const again = computeLayout({ nodes, links, options: { kind: 'embedding', incremental: false, seed: 5 } });
  for (const node of nodes) assert.deepEqual(pos.get(node.id), again.get(node.id));
  const boxes = nodes.map(node => {
    const p = pos.get(node.id);
    return nodeBlockBox({ x: p.x, y: p.y, label: node.label, name: node.label, type: node.type, fontSize: 13 }, 13);
  });
  for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
    const a = boxes[i], b = boxes[j];
    const overlap = a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
    assert.equal(overlap, false, `${nodes[i].id} overlaps ${nodes[j].id}`);
  }
});

test('hierarchy layout still places a parent on the midline of its children', () => {
  const nodes = ['r', 'a', 'b', 'a1', 'a2'].map(id => ({ id, type: 'T' }));
  const links = [['r', 'a'], ['r', 'b'], ['a', 'a1'], ['a', 'a2']].map(([source, target]) => ({ source, target }));
  const pos = computeLayout({ nodes, links, options: { kind: 'hierarchy', orientation: 'down', incremental: false } });
  const mid = (pos.get('a1').x + pos.get('a2').x) / 2;
  assert.ok(Math.abs(pos.get('a').x - mid) < 1e-6);
});
