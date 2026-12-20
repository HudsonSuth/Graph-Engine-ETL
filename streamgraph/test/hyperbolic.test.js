// Poincaré-disk layout: nodes stay inside the unit disk, and a focus move is an isometry.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeLayout, LAYOUT_KINDS } from '../explore/shared/layouts.js';
import { focusToCentre, hyperbolicDistance, layoutHyperbolic } from '../explore/shared/hyperbolic.js';

function tree(n) {
  const nodes = [], links = [];
  for (let i = 0; i < n; i++) {
    nodes.push({ id: 'n' + i, type: 'T' });
    if (i) links.push({ source: 'n' + Math.floor((i - 1) / 2), target: 'n' + i });
  }
  return { nodes, links };
}

function radius(p) { return Math.hypot(p.x, p.y); }

test('hyperbolic is a layout kind and every node stays strictly inside the unit disk', () => {
  assert.ok(LAYOUT_KINDS.includes('hyperbolic'));
  const { nodes, links } = tree(40);
  nodes.push({ id: 'iso' });
  const pos = computeLayout({ nodes, links, options: { kind: 'hyperbolic', incremental: false, roots: ['n0'] } });
  assert.equal(pos.size, nodes.length);
  for (const p of pos.values()) {
    assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y));
    assert.ok(radius(p) < 1, `node left the unit disk at radius ${radius(p)}`);
  }
  const root = pos.get('n0');
  assert.ok(radius(root) < 0.05, 'the hierarchy root starts near the centre');
  const leaf = pos.get('n39');
  assert.ok(radius(leaf) > radius(pos.get('n1')), 'deeper nodes sit farther from the centre');
});

test('bringing a node to the centre puts it at the origin and keeps hyperbolic distances', () => {
  const { nodes, links } = tree(24);
  const pos = layoutHyperbolic(nodes, links, { roots: ['n0'] });
  const focus = 'n5';
  const before = hyperbolicDistance(pos.get('n5'), pos.get('n11'));
  const moved = focusToCentre(pos, focus);
  const at = moved.get(focus);
  assert.ok(Math.hypot(at.x, at.y) < 1e-9, 'focused node is at the origin');
  for (const p of moved.values()) assert.ok(radius(p) < 1);
  const after = hyperbolicDistance(moved.get('n5'), moved.get('n11'));
  assert.ok(Math.abs(after - before) < 1e-6, `hyperbolic distance changed from ${before} to ${after}`);
  const euclidBefore = Math.hypot(pos.get('n5').x - pos.get('n11').x, pos.get('n5').y - pos.get('n11').y);
  const shifted = new Map([...pos].map(([id, p]) => [id, { x: p.x - pos.get(focus).x, y: p.y - pos.get(focus).y }]));
  const euclidAfter = hyperbolicDistance(shifted.get('n5'), shifted.get('n11'));
  assert.ok(Math.abs(euclidAfter - before) > 1e-3, 'a Euclidean translation must not be treated as the focus move');
  assert.ok(euclidBefore > 0);
});

test('hierarchy layout still places a parent on the midline of its children', () => {
  const nodes = ['r', 'a', 'b', 'a1', 'a2'].map(id => ({ id, type: 'T' }));
  const links = [['r', 'a'], ['r', 'b'], ['a', 'a1'], ['a', 'a2']].map(([source, target]) => ({ source, target }));
  const pos = computeLayout({ nodes, links, options: { kind: 'hierarchy', orientation: 'down', incremental: false } });
  const mid = (pos.get('a1').x + pos.get('a2').x) / 2;
  assert.ok(Math.abs(pos.get('a').x - mid) < 1e-6);
  assert.ok(pos.get('r').y > pos.get('a').y);
});
