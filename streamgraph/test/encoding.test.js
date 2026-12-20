// Opacity, border weight, and community boxes follow the Analyze scores.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { borderWeightFor, communityBoxes, opacityFor } from '../explore/shared/encoding.js';

test('opacity rises with the score', () => {
  const low = opacityFor(1, 1, 5);
  const high = opacityFor(5, 1, 5);
  assert.ok(high > low, `opacity did not rise: ${low} then ${high}`);
  assert.ok(high <= 1 && low >= 0.2);
});

test('border weight rises with the score', () => {
  const low = borderWeightFor(1, 1, 5);
  const high = borderWeightFor(5, 1, 5);
  assert.ok(high > low, `border weight did not rise: ${low} then ${high}`);
});

test('Louvain communities are drawn as one group box each', () => {
  const boxes = communityBoxes([
    { id: 'a', x: 0, y: 0, w: 20, h: 10 },
    { id: 'b', x: 30, y: 0, w: 20, h: 10 },
    { id: 'c', x: 200, y: 40, w: 20, h: 10 },
  ], { a: 0, b: 0, c: 1 });
  assert.equal(boxes.length, 2);
  assert.equal(boxes[0].count, 2);
  assert.equal(boxes[1].count, 1);
  assert.ok(boxes[0].w > 30, 'the first community box did not cover both nodes');
});
