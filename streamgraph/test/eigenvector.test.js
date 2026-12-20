// Eigenvector and closeness centrality, checked against the published definitions.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { algorithms as A } from '../explore/shared/algorithms-impl.js';

const star = {
  nodes: ['hub', 'a', 'b', 'c'],
  links: [
    { id: '1', s: 'hub', t: 'a' },
    { id: '2', s: 'hub', t: 'b' },
    { id: '3', s: 'hub', t: 'c' },
  ],
};
const path = {
  nodes: ['a', 'b', 'c'],
  links: [{ id: '1', s: 'a', t: 'b' }, { id: '2', s: 'b', t: 'c' }],
};

function neighbourSum(input, values, id) {
  let sum = 0;
  for (const link of input.links) {
    if (link.s === id) sum += values[link.t];
    else if (link.t === id) sum += values[link.s];
  }
  return sum;
}

test('eigenvector centrality ranks the star hub above the leaves and satisfies the eigen equation', () => {
  const result = A.runAlgorithm('eigenvector', star);
  assert.ok(result.values.hub > result.values.a, 'star hub did not outrank a leaf');
  assert.ok(Math.abs(result.values.a - result.values.b) < 1e-9);
  assert.ok(Math.abs(result.values.hub - 1) < 1e-9, 'scores were not scaled so the largest is 1');
  const ratio = neighbourSum(star, result.values, 'hub') / result.values.hub;
  for (const id of star.nodes) {
    const expected = neighbourSum(star, result.values, id) / ratio;
    assert.ok(Math.abs(result.values[id] - expected) < 1e-6, `${id} is not proportional to its neighbours' scores`);
  }
});

test('eigenvector centrality ranks the middle of a path above the ends', () => {
  const result = A.runAlgorithm('eigenvector', path);
  assert.ok(result.values.b > result.values.a);
  assert.ok(Math.abs(result.values.a - result.values.c) < 1e-9);
});

test('closeness centrality matches Freeman scores on a path', () => {
  const result = A.runAlgorithm('closeness', path);
  assert.ok(Math.abs(result.values.b - 1) < 1e-12, `middle closeness ${result.values.b}`);
  assert.ok(Math.abs(result.values.a - 2 / 3) < 1e-12, `end closeness ${result.values.a}`);
  assert.ok(Math.abs(result.values.c - 2 / 3) < 1e-12);
});
