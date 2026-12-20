// Local clustering, transitivity, and density on small graphs with known values.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { algorithms as A } from '../explore/shared/algorithms-impl.js';

const triangle = {
  nodes: ['a', 'b', 'c'],
  links: [{ id: '1', s: 'a', t: 'b' }, { id: '2', s: 'b', t: 'c' }, { id: '3', s: 'c', t: 'a' }],
};
const path = {
  nodes: ['a', 'b', 'c'],
  links: [{ id: '1', s: 'a', t: 'b' }, { id: '2', s: 'b', t: 'c' }],
};
const complete = {
  nodes: ['a', 'b', 'c', 'd'],
  links: [
    { id: '1', s: 'a', t: 'b' }, { id: '2', s: 'a', t: 'c' }, { id: '3', s: 'a', t: 'd' },
    { id: '4', s: 'b', t: 'c' }, { id: '5', s: 'b', t: 'd' }, { id: '6', s: 'c', t: 'd' },
  ],
};

test('a triangle has local clustering coefficient 1', () => {
  const result = A.runAlgorithm('clustering', triangle);
  assert.equal(result.values.a, 1);
  assert.equal(result.values.b, 1);
  assert.equal(result.values.c, 1);
  assert.equal(result.average, 1);
  assert.equal(result.transitivity, 1);
});

test('the middle of a path of three has local clustering coefficient 0', () => {
  const result = A.runAlgorithm('clustering', path);
  assert.equal(result.values.b, 0);
  assert.equal(result.values.a, 0);
  assert.equal(result.values.c, 0);
});

test('a complete graph has density 1', () => {
  const result = A.runAlgorithm('clustering', complete);
  assert.equal(result.density, 1);
  assert.equal(result.values.a, 1);
});
