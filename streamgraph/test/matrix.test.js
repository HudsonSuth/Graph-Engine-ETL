// Adjacency matrix ordering and linked selection with the drawing.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAdjacencyMatrix, markMatrixSelection, matrixClickTarget, matrixIsDirected,
  orderMatrixNodes,
} from '../explore/shared/matrix.js';

const nodes = [
  { id: 'c1', label: 'Ada Park', type: 'Customer' },
  { id: 'o1', label: 'O1', type: 'Order' },
  { id: 'p1', label: 'Trail Shoe', type: 'Product' },
  { id: 'c2', label: 'Ben Ortiz', type: 'Customer' },
  { id: 'o2', label: 'O2', type: 'Order' },
];
const links = [
  { id: 'e1', source: 'c1', target: 'o1', type: 'placed', directed: true },
  { id: 'e2', source: 'c1', target: 'o2', type: 'placed', directed: true },
  { id: 'e3', source: 'o1', target: 'p1', type: 'contains', directed: true },
  { id: 'e4', source: 'c2', target: 'o2', type: 'placed', directed: true },
];
const communities = { c1: 1, o1: 1, p1: 1, c2: 0, o2: 0 };

test('community order keeps each community together', () => {
  const ordered = orderMatrixNodes(nodes, links, 'community', { communities });
  assert.deepEqual(ordered.map(node => communities[node.id]), [0, 0, 1, 1, 1]);
  assert.deepEqual(new Set(ordered.slice(0, 2).map(node => node.id)), new Set(['c2', 'o2']));
});

test('degree order ranks the busiest node first', () => {
  const ordered = orderMatrixNodes(nodes, links, 'degree');
  assert.equal(ordered[0].id, 'c1');
  const degrees = ordered.map(node => links.filter(link => link.source === node.id || link.target === node.id).length);
  for (let i = 1; i < degrees.length; i++) assert.ok(degrees[i - 1] >= degrees[i]);
});

test('type order groups nodes of the same type', () => {
  const ordered = orderMatrixNodes(nodes, links, 'type');
  assert.deepEqual(ordered.map(node => node.type), ['Customer', 'Customer', 'Order', 'Order', 'Product']);
});

test('default order keeps the incoming sequence and can be restored after a reorder', () => {
  const shuffled = orderMatrixNodes(nodes, links, 'degree');
  assert.notDeepEqual(shuffled.map(node => node.id), nodes.map(node => node.id));
  assert.deepEqual(orderMatrixNodes(nodes, links, 'default').map(node => node.id), nodes.map(node => node.id));
});

test('a directed link marks row to column and leaves the reverse cell empty', () => {
  assert.equal(matrixIsDirected(links), true);
  const matrix = buildAdjacencyMatrix(nodes, links, { directed: true });
  const c1 = matrix.index.get('c1'), o1 = matrix.index.get('o1');
  assert.equal(matrix.markAt(c1, o1), 'out');
  assert.equal(matrix.cells[c1][o1].links[0].id, 'e1');
  assert.equal(matrix.markAt(o1, c1), '');
});

test('an undirected link marks both cells', () => {
  const undirected = [{ id: 'u1', source: 'c1', target: 'c2', type: 'knows', directed: false }];
  assert.equal(matrixIsDirected(undirected), false);
  const matrix = buildAdjacencyMatrix(nodes, undirected, { directed: false });
  const a = matrix.index.get('c1'), b = matrix.index.get('c2');
  assert.equal(matrix.markAt(a, b), 'both');
  assert.equal(matrix.markAt(b, a), 'both');
});

test('selecting a node in the drawing highlights its matrix row, column and incident cells', () => {
  const matrix = buildAdjacencyMatrix(nodes, links, { directed: true });
  const marks = markMatrixSelection(matrix, ['c1'], []);
  const c1 = matrix.index.get('c1'), o1 = matrix.index.get('o1'), p1 = matrix.index.get('p1');
  assert.equal(marks.rows[c1], true);
  assert.equal(marks.cols[c1], true);
  assert.equal(marks.cells[c1][o1], true);
  assert.equal(marks.cells[o1][p1], false);
  assert.equal(marks.rows[p1], false);
});

test('clicking a matrix row or column selects that node, and a marked cell selects the link', () => {
  const matrix = buildAdjacencyMatrix(nodes, links, { directed: true });
  const c1 = matrix.index.get('c1'), o1 = matrix.index.get('o1');
  assert.deepEqual(matrixClickTarget(matrix, { kind: 'row', row: c1, col: -1 }), { kind: 'node', nodeIds: ['c1'], linkIds: [] });
  assert.deepEqual(matrixClickTarget(matrix, { kind: 'column', row: -1, col: o1 }), { kind: 'node', nodeIds: ['o1'], linkIds: [] });
  assert.deepEqual(matrixClickTarget(matrix, { kind: 'cell', row: c1, col: o1 }), { kind: 'link', nodeIds: [], linkIds: ['e1'] });
});

test('selecting a link highlights the matching matrix cell', () => {
  const matrix = buildAdjacencyMatrix(nodes, links, { directed: true });
  const marks = markMatrixSelection(matrix, [], ['e1']);
  const c1 = matrix.index.get('c1'), o1 = matrix.index.get('o1'), o2 = matrix.index.get('o2');
  assert.equal(marks.cells[c1][o1], true);
  assert.equal(marks.cells[c1][o2], false);
});
