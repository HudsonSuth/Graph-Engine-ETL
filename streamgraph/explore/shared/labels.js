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
export const EDGE_LABEL_ALONG = [0.5, 0.38, 0.62, 0.26, 0.74, 0.18, 0.82, 0.12, 0.88];
export const EDGE_LABEL_OFFSETS = [0, 12, -12, 20, -20, 28, -28, 36, -36, 46, -46, 56, -56, 68, -68, 80, -80];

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
  if (position === 'over') return nodeBlockBox(node, fontSize);
  return { x: node.x + r + gap, y: node.y - h / 2, w, h };
}

/** Display name used inside a rectangular block: the node name, plus its type when the data has one. */
export function nodeBlockName(node) {
  return String(node.name || node.label || '');
}

export function nodeBlockType(node) {
  return node.type ? String(node.type) : '';
}

/** True when the type line fits inside a block already wide enough for the name. */
export function nodeBlockShowsType(node, fontSize = node.fontSize || 13) {
  const type = nodeBlockType(node);
  if (!type) return false;
  const nameW = estimateTextWidth(nodeBlockName(node), fontSize);
  const typeW = estimateTextWidth(type, Math.max(MIN_LABEL_PX, fontSize - 1));
  return typeW <= Math.max(nameW, 52);
}

/** Rectangular block around a node, sized for the name and, when it fits, the type. */
export function nodeBlockBox(node, fontSize = node.fontSize || 13) {
  const name = nodeBlockName(node);
  const type = nodeBlockType(node);
  const typeSize = Math.max(MIN_LABEL_PX, fontSize - 1);
  const showType = nodeBlockShowsType(node, fontSize);
  const w = Math.max(34, estimateTextWidth(name, fontSize), showType ? estimateTextWidth(type, typeSize) : 0) + 12;
  const h = showType ? fontSize + typeSize + 12 : Math.max(24, fontSize + 12);
  return { x: node.x - w / 2, y: node.y - h / 2, w, h };
}

function polylinePoints(edge) {
  if (Array.isArray(edge.points) && edge.points.length >= 2) return edge.points;
  return [{ x: edge.x1, y: edge.y1 }, { x: edge.x2, y: edge.y2 }];
}

function pointAlong(points, t) {
  const segs = [];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const len = Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    segs.push(len);
    total += len;
  }
  let dist = Math.max(0, Math.min(1, t)) * (total || 1);
  for (let i = 0; i < segs.length; i++) {
    if (dist <= segs[i] || i === segs.length - 1) {
      const a = points[i], b = points[i + 1];
      const u = segs[i] ? dist / segs[i] : 0;
      const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
      return { x: a.x + dx * u, y: a.y + dy * u, tx: dx / L, ty: dy / L };
    }
    dist -= segs[i];
  }
  const last = points[points.length - 1];
  return { x: last.x, y: last.y, tx: 1, ty: 0 };
}

/** Horizontal edge-label box. Default is the connector midpoint; `at` moves it along or beside the line. */
export function edgeLabelBox(edge, fontSize = edge.fontSize || 11, at = null) {
  const w = estimateTextWidth(edge.label, fontSize);
  const h = fontSize + 2;
  const mx = at ? at.x : (edge.x1 + edge.x2) / 2, my = at ? at.y : (edge.y1 + edge.y2) / 2;
  return { x: mx - w / 2, y: my - h / 2, w, h };
}

function polylineSegments(points) {
  const segs = [];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    if (len < 1e-6) continue;
    segs.push({ a, b, len, horizontal: Math.abs(a.y - b.y) < 1e-6 });
  }
  return segs;
}

function boxAt(p, nx, ny, o, w, h) {
  return { x: p.x + nx * o - w / 2, y: p.y + ny * o - h / 2, w, h };
}

/** Candidate boxes along the connector and beside it. Long horizontal runs stay first. */
export function edgeLabelCandidates(edge, fontSize = edge.fontSize || 11) {
  const w = estimateTextWidth(edge.label, fontSize);
  const h = fontSize + 2;
  const pts = polylinePoints(edge);
  const out = [];
  const segs = polylineSegments(pts).sort((a, b) => (b.horizontal - a.horizontal) || (b.len - a.len));
  for (const seg of segs) {
    const dx = seg.b.x - seg.a.x, dy = seg.b.y - seg.a.y, L = seg.len || 1;
    const tx = dx / L, ty = dy / L, nx = -ty, ny = tx;
    for (const t of EDGE_LABEL_ALONG) {
      const p = { x: seg.a.x + dx * t, y: seg.a.y + dy * t };
      for (const o of EDGE_LABEL_OFFSETS) out.push(boxAt(p, nx, ny, o, w, h));
    }
  }
  if (!out.length) {
    for (const t of EDGE_LABEL_ALONG) {
      const p = pointAlong(pts, t);
      const nx = -p.ty, ny = p.tx;
      for (const o of EDGE_LABEL_OFFSETS) out.push(boxAt(p, nx, ny, o, w, h));
    }
  }
  return out;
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

function occupyNode(n, blocks) {
  if (blocks) {
    // Hierarchy rows may already have fitted the block below the normal label floor.
    const box = n.block || nodeBlockBox(n, Math.max(6, Number(n.fontSize) || 13));
    return { ...box, owner: n.id };
  }
  const r = n.r || 6;
  return { x: n.x - r, y: n.y - r, w: r * 2, h: r * 2, owner: n.id };
}

/**
 * Decide which labels to draw.
 * nodes: [{ id, x, y, r, label, name, type, fontSize, priority, preferVertical, positions }]
 * edges: [{ id, x1, y1, x2, y2, points, label, fontSize }]
 * returns { nodes: Map id -> { show, fontSize, box, position }, edges: Map id -> { show, fontSize, box, angle } }
 */
export function planGraphLabels({ nodes = [], edges = [], minFont = MIN_LABEL_PX, pad = LABEL_PAD, forceNodes = [], forceEdges = [], blocks = false, avoid = [], wrong = ENV_WRONG } = {}) {
  if (wrong) return wrongPlanGraphLabels({ nodes, edges, blocks });
  const forceN = new Set(forceNodes), forceE = new Set(forceEdges);
  const placed = [];
  // Node bodies stay occupied so a label cannot sit on top of a neighbouring node.
  for (const n of nodes) placed.push(occupyNode(n, blocks));
  // Crossings and jumps stay clear so a relationship name cannot hide the intersection.
  for (const box of avoid) if (box && Number.isFinite(box.x)) placed.push(box);
  const nodeOut = new Map(), edgeOut = new Map();
  const ranked = [...nodes].sort((a, b) => (b.priority || 0) - (a.priority || 0) || String(a.id).localeCompare(String(b.id)));
  for (const n of ranked) {
    const fontSize = Math.max(minFont, Number(n.fontSize) || 13);
    const forced = forceN.has(n.id);
    if (blocks) {
      // Keep a fitted row block, including a font below MIN_LABEL_PX. Rebuilding it
      // at 11 px made crowded FIBO rows draw wider than the camera fit.
      const fitted = Math.max(6, Number(n.fontSize) || 13);
      const box = n.block || nodeBlockBox(n, fitted);
      const show = !!(n.label || n.name);
      nodeOut.set(n.id, { show, fontSize: fitted, box, position: 'over', block: box });
      continue;
    }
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
  if (blocks) {
    for (const rec of nodeOut.values()) if (rec.show) placed.push(rec.box);
  }
  // Shorter relationship names go first so a compact "placed" label can take a free slot
  // before a longer neighbour claims the same channel.
  const rankedEdges = [...edges].sort((a, b) => String(a.label || '').length - String(b.label || '').length || Math.hypot(b.x2 - b.x1, b.y2 - b.y1) - Math.hypot(a.x2 - a.x1, a.y2 - a.y1) || String(a.id).localeCompare(String(b.id)));
  for (const e of rankedEdges) {
    const fontSize = Math.max(minFont, Number(e.fontSize) || 11);
    const angle = edgeLabelAngle(e);
    const forced = forceE.has(e.id);
    const candidates = edgeLabelCandidates(e, fontSize);
    let box = candidates[0] || edgeLabelBox(e, fontSize);
    let fit = false;
    for (const cand of candidates) {
      if (!overlapsAny(cand, placed, pad)) { box = cand; fit = true; break; }
    }
    // A forced label may appear in a free slot, but it still stays off crossings and jumps.
    const clear = !overlapsAny(box, avoid, pad);
    const show = !!e.label && clear && (forced || fit);
    edgeOut.set(e.id, { show, fontSize, box, angle });
    if (show) placed.push(box);
  }
  return { nodes: nodeOut, edges: edgeOut };
}

/** Deliberately unreadable: node labels collide at a tiny size, and edge labels stay hidden even when there is room. */
export function wrongPlanGraphLabels({ nodes = [], edges = [], blocks = false } = {}) {
  const nodeOut = new Map(), edgeOut = new Map();
  for (const n of nodes) {
    const box = blocks ? nodeBlockBox(n, 5) : nodeLabelBox(n, 5, 'right');
    nodeOut.set(n.id, { show: !!n.label || !!n.name, fontSize: 5, box, position: blocks ? 'over' : 'right' });
  }
  for (const e of edges) edgeOut.set(e.id, { show: false, fontSize: 5, box: edgeLabelBox(e, 5), angle: edgeLabelAngle(e, { wrong: true }) });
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

/** Count shown edge labels. */
export function countShownEdgeLabels(plan) {
  let n = 0;
  for (const rec of plan.edges.values()) if (rec.show) n++;
  return n;
}

/** True when a shown edge label covers a shown node name. */
export function edgeLabelCoversNodeName(plan, pad = LABEL_PAD) {
  const names = [...plan.nodes.values()].filter(r => r.show).map(r => r.box);
  for (const rec of plan.edges.values()) {
    if (!rec.show) continue;
    if (overlapsAny(rec.box, names, pad)) return true;
  }
  return false;
}
