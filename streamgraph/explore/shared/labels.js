// Label placement for the Explore graph view. Pure functions: the same planner runs in the
// browser (viewport pixels) and in Node tests. Node labels win over edge labels; a label that
// cannot be placed without covering another stays hidden until hover/selection asks for it.

export const MIN_LABEL_PX = 11;
export const LABEL_PAD = 2;

const ENV_WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong';

export function estimateTextWidth(text, fontSize) {
  return Math.max(fontSize, String(text || '').length * fontSize * 0.72);
}

export function boxesOverlap(a, b, pad = LABEL_PAD) {
  return a.x < b.x + b.w + pad && a.x + a.w + pad > b.x && a.y < b.y + b.h + pad && a.y + a.h + pad > b.y;
}

export function nodeLabelBox(node, fontSize = node.fontSize || 13) {
  const w = estimateTextWidth(node.label, fontSize);
  const h = fontSize + 2;
  return { x: node.x + (node.r || 6) + 3, y: node.y - h / 2, w, h };
}

export function edgeLabelBox(edge, fontSize = edge.fontSize || 11) {
  const w = estimateTextWidth(edge.label, fontSize);
  const h = fontSize + 2;
  const mx = (edge.x1 + edge.x2) / 2, my = (edge.y1 + edge.y2) / 2;
  return { x: mx - w / 2, y: my - h / 2, w, h };
}

function overlapsAny(box, placed, pad) {
  for (const p of placed) if (boxesOverlap(box, p, pad)) return true;
  return false;
}

/**
 * Decide which labels to draw.
 * nodes: [{ id, x, y, r, label, fontSize, priority }]
 * edges: [{ id, x1, y1, x2, y2, label, fontSize }]
 * returns { nodes: Map id -> { show, fontSize, box }, edges: Map id -> { show, fontSize, box } }
 */
export function planGraphLabels({ nodes = [], edges = [], minFont = MIN_LABEL_PX, pad = LABEL_PAD, forceNodes = [], forceEdges = [], wrong = ENV_WRONG } = {}) {
  if (wrong) return wrongPlanGraphLabels({ nodes, edges });
  const forceN = new Set(forceNodes), forceE = new Set(forceEdges);
  const placed = [];
  // Node discs stay occupied so a label cannot sit on top of a neighbouring node.
  for (const n of nodes) {
    const r = n.r || 6;
    placed.push({ x: n.x - r, y: n.y - r, w: r * 2, h: r * 2, owner: n.id });
  }
  const nodeOut = new Map(), edgeOut = new Map();
  const ranked = [...nodes].sort((a, b) => (b.priority || 0) - (a.priority || 0) || String(a.id).localeCompare(String(b.id)));
  for (const n of ranked) {
    const fontSize = Math.max(minFont, Number(n.fontSize) || 13);
    const box = nodeLabelBox(n, fontSize);
    const forced = forceN.has(n.id);
    const blockers = placed.filter(p => p.owner !== n.id);
    const show = !!n.label && (forced || !overlapsAny(box, blockers, pad));
    nodeOut.set(n.id, { show, fontSize, box });
    if (show) placed.push(box);
  }
  const rankedEdges = [...edges].sort((a, b) => Math.hypot(b.x2 - b.x1, b.y2 - b.y1) - Math.hypot(a.x2 - a.x1, a.y2 - a.y1) || String(a.id).localeCompare(String(b.id)));
  for (const e of rankedEdges) {
    const fontSize = Math.max(minFont, Number(e.fontSize) || 11);
    const box = edgeLabelBox(e, fontSize);
    const len = Math.hypot(e.x2 - e.x1, e.y2 - e.y1);
    const forced = forceE.has(e.id);
    const tooShort = len < box.w + 10;
    const show = !!e.label && (forced || (!tooShort && !overlapsAny(box, placed, pad)));
    edgeOut.set(e.id, { show, fontSize, box });
    if (show) placed.push(box);
  }
  return { nodes: nodeOut, edges: edgeOut };
}

/** Deliberately unreadable: every label is shown at a tiny size, including collisions. */
export function wrongPlanGraphLabels({ nodes = [], edges = [] } = {}) {
  const nodeOut = new Map(), edgeOut = new Map();
  for (const n of nodes) nodeOut.set(n.id, { show: !!n.label, fontSize: 5, box: nodeLabelBox(n, 5) });
  for (const e of edges) edgeOut.set(e.id, { show: !!e.label, fontSize: 5, box: edgeLabelBox(e, 5) });
  return { nodes: nodeOut, edges: edgeOut };
}

/** True when every shown label is at least minFont px and no two shown boxes overlap. */
export function labelsAreReadable(plan, { minFont = MIN_LABEL_PX, pad = LABEL_PAD } = {}) {
  const shown = [];
  for (const rec of [...plan.nodes.values(), ...plan.edges.values()]) {
    if (!rec.show) continue;
    if (!(rec.fontSize >= minFont)) return false;
    shown.push(rec.box);
  }
  for (let i = 0; i < shown.length; i++) for (let j = i + 1; j < shown.length; j++) if (boxesOverlap(shown[i], shown[j], pad)) return false;
  return shown.length > 0;
}

/** Count overlapping pairs among shown labels. */
export function countLabelOverlaps(plan, pad = LABEL_PAD) {
  const shown = [...plan.nodes.values(), ...plan.edges.values()].filter(r => r.show).map(r => r.box);
  let n = 0;
  for (let i = 0; i < shown.length; i++) for (let j = i + 1; j < shown.length; j++) if (boxesOverlap(shown[i], shown[j], pad)) n++;
  return n;
}
