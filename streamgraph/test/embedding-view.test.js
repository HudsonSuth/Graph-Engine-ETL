// The embedding view must frame the whole drawing, and labels must scale with zoom.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { embeddingBoxesFit, embeddingFitScale, embeddingLabelMetrics, embeddingScreenBoxes } from '../explore/shared/embedding-view.js';
import { nodeBlockBox } from '../explore/shared/labels.js';

function wideDrawing() {
  const nodes = [];
  for (let i = 0; i < 8; i++) {
    const label = 'Boundary node ' + i;
    const box = nodeBlockBox({ x: 0, y: 0, label, name: label, type: 'Identifier', fontSize: 13 }, 13);
    nodes.push({ id: 'n' + i, x: i * 280, y: (i % 2) * 220, label, fontSize: 13, box, viewW: 900, viewH: 700 });
  }
  return nodes;
}

function frame(nodes) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, maxW = 0, maxH = 0;
  for (const node of nodes) {
    x0 = Math.min(x0, node.x); x1 = Math.max(x1, node.x);
    y0 = Math.min(y0, node.y); y1 = Math.max(y1, node.y);
    maxW = Math.max(maxW, node.box.w); maxH = Math.max(maxH, node.box.h);
  }
  return embeddingFitScale({ x0, x1, y0, y1, maxW, maxH, viewW: nodes[0].viewW, viewH: nodes[0].viewH });
}

test('opening the embedding view fits every node box inside the canvas', () => {
  const nodes = wideDrawing();
  const scale = frame(nodes);
  assert.ok(scale < 1, `fit scale ${scale} stayed at one pixel per layout unit`);
  const boxes = embeddingScreenBoxes(nodes, scale);
  assert.equal(embeddingBoxesFit(boxes, 900, 700), true, 'an edge node box fell outside the canvas');
});

test('embedding labels and boxes scale with the zoom level', () => {
  const box = nodeBlockBox({ x: 0, y: 0, label: 'State Street Corporation', name: 'State Street Corporation', type: 'LegalEntity', fontSize: 13 }, 13);
  const fitted = embeddingLabelMetrics(13, box, 0.34);
  const zoomed = embeddingLabelMetrics(13, box, 0.68);
  assert.ok(Math.abs(zoomed.fontSize / fitted.fontSize - 2) < 1e-9, 'font size did not double when the zoom doubled');
  assert.ok(Math.abs(zoomed.w / fitted.w - 2) < 1e-9, 'box width did not double when the zoom doubled');
  assert.ok(Math.abs(zoomed.h / fitted.h - 2) < 1e-9, 'box height did not double when the zoom doubled');
  assert.ok(fitted.fontSize < 13, 'a zoomed-out label stayed at the unscaled screen size');
});
