// Adjacency matrix for the Explore linked view.
// Rows and columns are the visible nodes. A mark is drawn where a link exists.
// Links follow the same direction rule as the rest of Explore: a link is directed
// unless it is stored with directed === false. A directed link from A to B marks
// row A, column B. An undirected link marks both cells.
// Written for this view; no third-party matrix code is copied here.

import Graph from 'graphology';
import louvain from 'graphology-communities-louvain';

const ENV_WRONG = typeof process !== 'undefined' && process.env?.MATRIX_IMPL === 'wrong';

function rng(seed = 1) {
  let a = (Number(seed) >>> 0) || 1;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export const MATRIX_ORDERS = ['default', 'community', 'degree', 'type'];

const byLabelId = (a, b) => String(a.label || a.id).localeCompare(String(b.label || b.id)) || String(a.id).localeCompare(String(b.id));

/** True when any visible link is directed, matching Explore's stored link.directed rule. */
export function matrixIsDirected(links = []) {
  return links.some(link => link && link.directed !== false);
}

/** Incident visible links per node. A self-loop counts once, matching a single diagonal mark. */
export function matrixDegrees(nodes = [], links = []) {
  const degrees = Object.fromEntries(nodes.map(node => [node.id, 0]));
  for (const link of links) {
    if (!(link.source in degrees) || !(link.target in degrees)) continue;
    degrees[link.source] += 1;
    if (link.target !== link.source) degrees[link.target] += 1;
  }
  return degrees;
}

/** Seeded Louvain communities of the visible graph, the same grouping the community layout uses. */
export function matrixCommunities(nodes = [], links = [], seed = 1) {
  const g = new Graph({ type: 'undirected' });
  for (const node of nodes) g.addNode(node.id);
  for (const link of links) {
    if (link.source === link.target || !g.hasNode(link.source) || !g.hasNode(link.target) || g.hasEdge(link.source, link.target)) continue;
    g.addEdge(link.source, link.target);
  }
  return g.size ? louvain(g, { rng: rng(seed) }) : Object.fromEntries(nodes.map(node => [node.id, 0]));
}

/**
 * Order visible nodes for the matrix.
 * default keeps the incoming order. community, degree and type group or rank the same nodes.
 * A wrong build ignores the requested order and leaves the incoming sequence unchanged.
 */
export function orderMatrixNodes(nodes = [], links = [], order = 'default', { communities = null, seed = 1 } = {}) {
  const list = nodes.map(node => ({ ...node }));
  if (ENV_WRONG || !MATRIX_ORDERS.includes(order) || order === 'default') return list;
  const degrees = matrixDegrees(list, links);
  if (order === 'degree') {
    return list.sort((a, b) => (degrees[b.id] - degrees[a.id]) || byLabelId(a, b));
  }
  if (order === 'type') {
    return list.sort((a, b) => String(a.type || '').localeCompare(String(b.type || '')) || byLabelId(a, b));
  }
  const membership = communities || matrixCommunities(list, links, seed);
  return list.sort((a, b) => {
    const ca = membership[a.id] ?? Number.POSITIVE_INFINITY;
    const cb = membership[b.id] ?? Number.POSITIVE_INFINITY;
    return (ca - cb) || (degrees[b.id] - degrees[a.id]) || byLabelId(a, b);
  });
}

function emptyCell() {
  return { links: [], directedOut: false, directedIn: false, undirected: false, loop: false };
}

function markKind(cell) {
  if (!cell.links.length) return '';
  if (cell.loop) return 'loop';
  if (cell.undirected || (cell.directedOut && cell.directedIn)) return 'both';
  if (cell.directedOut) return 'out';
  if (cell.directedIn) return 'in';
  return 'both';
}

/**
 * Build the adjacency matrix for the ordered nodes.
 * cells[i][j] is the link set from row i to column j.
 * On a directed graph, A→B marks [A][B]. On an undirected link, both [A][B] and [B][A] are marked.
 */
export function buildAdjacencyMatrix(nodes = [], links = [], { directed = matrixIsDirected(links) } = {}) {
  const order = nodes.map(node => node.id);
  const index = new Map(order.map((id, i) => [id, i]));
  const n = order.length;
  const cells = Array.from({ length: n }, () => Array.from({ length: n }, emptyCell));
  for (const link of links) {
    const i = index.get(link.source), j = index.get(link.target);
    if (i == null || j == null) continue;
    const directedLink = directed && link.directed !== false;
    const record = { id: link.id, source: link.source, target: link.target, type: link.type || '', directed: directedLink };
    if (i === j) {
      cells[i][j].links.push(record);
      cells[i][j].loop = true;
      if (directedLink) cells[i][j].directedOut = true;
      else cells[i][j].undirected = true;
      continue;
    }
    cells[i][j].links.push(record);
    if (directedLink) cells[i][j].directedOut = true;
    else {
      cells[i][j].undirected = true;
      cells[j][i].links.push(record);
      cells[j][i].undirected = true;
    }
  }
  if (directed) {
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      if (i === j) continue;
      if (cells[j][i].directedOut) cells[i][j].directedIn = true;
    }
  }
  return {
    directed,
    order,
    nodes,
    index,
    cells,
    markAt(row, col) { return markKind(cells[row][col]); },
  };
}

/**
 * Highlight rows, columns and cells that match the drawing selection.
 * A wrong build leaves every row, column and cell unmarked.
 */
export function markMatrixSelection(matrix, selectedNodeIds = [], selectedLinkIds = []) {
  const selectedNodes = new Set(selectedNodeIds);
  const selectedLinks = new Set(selectedLinkIds);
  const n = matrix.order.length;
  const rows = Array(n).fill(false), cols = Array(n).fill(false);
  const cells = Array.from({ length: n }, () => Array(n).fill(false));
  if (ENV_WRONG) return { rows, cols, cells };
  for (let i = 0; i < n; i++) {
    if (selectedNodes.has(matrix.order[i])) { rows[i] = true; cols[i] = true; }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const cell = matrix.cells[i][j];
    if (!cell.links.length) continue;
    const linkHit = cell.links.some(link => selectedLinks.has(link.id));
    const nodeHit = selectedNodes.has(matrix.order[i]) || selectedNodes.has(matrix.order[j]);
    if (linkHit || nodeHit) cells[i][j] = true;
  }
  return { rows, cols, cells };
}

/**
 * What a matrix click selects in the drawing.
 * A row or column selects that node. A marked cell selects its link or links.
 * An empty cell selects the two endpoint nodes. A wrong build selects nothing.
 */
export function matrixClickTarget(matrix, hit) {
  if (ENV_WRONG || !matrix || !hit) return { kind: 'none', nodeIds: [], linkIds: [] };
  if (hit.kind === 'row' || hit.kind === 'column') {
    const id = matrix.order[hit.kind === 'row' ? hit.row : hit.col];
    return id ? { kind: 'node', nodeIds: [id], linkIds: [] } : { kind: 'none', nodeIds: [], linkIds: [] };
  }
  if (hit.kind === 'cell') {
    const cell = matrix.cells[hit.row]?.[hit.col];
    if (!cell) return { kind: 'none', nodeIds: [], linkIds: [] };
    if (cell.links.length) return { kind: 'link', nodeIds: [], linkIds: cell.links.map(link => link.id) };
    const a = matrix.order[hit.row], b = matrix.order[hit.col];
    const nodeIds = a === b ? [a] : [a, b].filter(Boolean);
    return { kind: 'node', nodeIds, linkIds: [] };
  }
  return { kind: 'none', nodeIds: [], linkIds: [] };
}

/** Show every axis label when the matrix is small enough to read; otherwise labels appear on hover or selection. */
export function matrixShowsAllLabels(count) {
  return count > 0 && count <= 48;
}
