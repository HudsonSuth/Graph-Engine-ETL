// Label placement for the Explore graph view. Pure functions: the same planner runs in the
// browser (viewport pixels) and in Node tests. Node labels win over edge labels; a label that
// cannot be placed without covering another stays hidden until hover/selection asks for it.

export const MIN_LABEL_PX = 11;
export const LABEL_PAD = 2;
export const NODE_LABEL_POSITIONS = ['right', 'above', 'below', 'left'];
// Second-tier slots sit one label-height further out. Dense hierarchy rows use them
// when a neighbour glyph blocks the four Sigma slots.
export const NODE_LABEL_FAR_POSITIONS = ['above2', 'below2'];
export const EDGE_LABEL_ANGLE = 0;

const ENV_WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong';

export function estimateTextWidth(text, fontSize) {
  return Math.max(fontSize, String(text || '').length * fontSize * 0.72);
}

export function boxesOverlap(a, b, pad = LABEL_PAD) {
  return a.x < b.x + b.w + pad && a.x + a.w + pad > b.x && a.y < b.y + b.h + pad && a.y + a.h + pad > b.y;
}

/** True when the planner parked a name one tier further above or below the node. */
export function isFarLabelPosition(position) {
  return position === 'above2' || position === 'below2';
}

/** Sigma only knows right/left/above/below/over. Far slots map back to the near side. */
export function sigmaLabelPosition(position) {
  if (position === 'above2') return 'above';
  if (position === 'below2') return 'below';
  return position || 'right';
}

function farLabelLift(h) {
  return h + LABEL_PAD + 4;
}

/** Axis-aligned box for a node label. Default placement is to the right of the node. */
export function nodeLabelBox(node, fontSize = node.fontSize || 13, position = node.labelPosition || 'right') {
  const w = estimateTextWidth(node.label, fontSize);
  const h = fontSize + 2;
  const r = node.r || 6;
  const gap = 3;
  if (position === 'left') return { x: node.x - r - gap - w, y: node.y - h / 2, w, h };
  if (position === 'above' || position === 'above2') {
    const y = node.y - r - gap - h - (position === 'above2' ? farLabelLift(h) : 0);
    return { x: node.x - w / 2, y, w, h };
  }
  if (position === 'below' || position === 'below2') {
    const y = node.y + r + gap + (position === 'below2' ? farLabelLift(h) : 0);
    return { x: node.x - w / 2, y, w, h };
  }
  if (position === 'over') return { x: node.x - w / 2, y: node.y - h / 2, w, h };
  return { x: node.x + r + gap, y: node.y - h / 2, w, h };
}

/** Horizontal edge-label box centred on the connector midpoint. */
export function edgeLabelBox(edge, fontSize = edge.fontSize || 11) {
  const w = estimateTextWidth(edge.label, fontSize);
  const h = fontSize + 2;
  const mx = (edge.x1 + edge.x2) / 2, my = (edge.y1 + edge.y2) / 2;
  return { x: mx - w / 2, y: my - h / 2, w, h };
}

/** Edge labels stay horizontal so they remain readable on diagonal connectors. */
export function edgeLabelAngle(edge, { wrong = ENV_WRONG } = {}) {
  if (wrong) return Math.atan2((edge?.y2 ?? 0) - (edge?.y1 ?? 0), (edge?.x2 ?? 1) - (edge?.x1 ?? 0));
  return EDGE_LABEL_ANGLE;
}

export function edgeLabelIsHorizontal(angle, eps = 1e-6) {
  if (!Number.isFinite(angle)) return false;
  const wrapped = Math.atan2(Math.sin(angle), Math.cos(angle));
  return Math.abs(wrapped) <= eps || Math.abs(Math.abs(wrapped) - Math.PI) <= eps;
}

function overlapsAny(box, placed, pad) {
  for (const p of placed) if (boxesOverlap(box, p, pad)) return true;
  return false;
}

function preferredPositions(node) {
  if (Array.isArray(node.positions) && node.positions.length) return node.positions;
  // Dense rows (hierarchy orders) read better with names above or below the glyph.
  // Far slots come last so a name that already fits stays on the near side.
  if (node.preferVertical) return ['above', 'below', 'right', 'left', ...NODE_LABEL_FAR_POSITIONS];
  return [...NODE_LABEL_POSITIONS, ...NODE_LABEL_FAR_POSITIONS];
}

/**
 * Decide which labels to draw.
 * nodes: [{ id, x, y, r, label, fontSize, priority, preferVertical, positions }]
 * edges: [{ id, x1, y1, x2, y2, label, fontSize }]
 * returns { nodes: Map id -> { show, fontSize, box, position }, edges: Map id -> { show, fontSize, box, angle } }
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
    const forced = forceN.has(n.id);
    const blockers = placed.filter(p => p.owner !== n.id);
    let chosen = null;
    for (const position of preferredPositions(n)) {
      const box = nodeLabelBox(n, fontSize, position);
      if (!overlapsAny(box, blockers, pad)) { chosen = { position, box }; break; }
    }
    if (!chosen) {
      const position = preferredPositions(n)[0] || 'right';
      chosen = { position, box: nodeLabelBox(n, fontSize, position) };
    }
    const show = !!n.label && (forced || !overlapsAny(chosen.box, blockers, pad));
    nodeOut.set(n.id, { show, fontSize, box: chosen.box, position: chosen.position });
    if (show) placed.push(chosen.box);
  }
  const rankedEdges = [...edges].sort((a, b) => Math.hypot(b.x2 - b.x1, b.y2 - b.y1) - Math.hypot(a.x2 - a.x1, a.y2 - a.y1) || String(a.id).localeCompare(String(b.id)));
  for (const e of rankedEdges) {
    const fontSize = Math.max(minFont, Number(e.fontSize) || 11);
    const box = edgeLabelBox(e, fontSize);
    const angle = edgeLabelAngle(e);
    const len = Math.hypot(e.x2 - e.x1, e.y2 - e.y1);
    const forced = forceE.has(e.id);
    const tooShort = len < box.w + 10;
    const show = !!e.label && (forced || (!tooShort && !overlapsAny(box, placed, pad)));
    edgeOut.set(e.id, { show, fontSize, box, angle });
    if (show) placed.push(box);
  }
  return { nodes: nodeOut, edges: edgeOut };
}

/** Deliberately unreadable: every label is shown at a tiny size, including collisions. */
export function wrongPlanGraphLabels({ nodes = [], edges = [] } = {}) {
  const nodeOut = new Map(), edgeOut = new Map();
  for (const n of nodes) nodeOut.set(n.id, { show: !!n.label, fontSize: 5, box: nodeLabelBox(n, 5, 'right'), position: 'right' });
  for (const e of edges) edgeOut.set(e.id, { show: !!e.label, fontSize: 5, box: edgeLabelBox(e, 5), angle: edgeLabelAngle(e, { wrong: true }) });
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

/** Count shown node labels. Used by the "labels hidden when there is room" check. */
export function countShownNodeLabels(plan) {
  let n = 0;
  for (const rec of plan.nodes.values()) if (rec.show) n++;
  return n;
}
