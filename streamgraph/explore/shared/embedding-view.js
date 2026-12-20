// Camera fit and label scale for the embedding drawing.
// Boxes and text are sized in layout units, then multiplied by the current pixels-per-unit
// so a zoomed-out fit keeps separated nodes apart and a zoom-in grows them with the drawing.

const WRONG = typeof process !== 'undefined' && process.env?.EMBEDDING_VIEW_IMPL === 'wrong';

/** Scale that frames every node box. The wrong view stays at one pixel per layout unit. */
export function embeddingFitScale({ x0, x1, y0, y1, maxW, maxH, viewW, viewH, wrong = WRONG } = {}) {
  if (wrong) return 1;
  const spanX = Math.max(1, x1 - x0 + maxW + 24);
  const spanY = Math.max(1, y1 - y0 + maxH + 24);
  return Math.min(1, (viewW - 16) / spanX, (viewH - 16) / spanY);
}

/** Font and box size at the current zoom. The wrong view keeps a fixed screen size. */
export function embeddingLabelMetrics(fontSize, box, viewScale, wrong = WRONG) {
  const scale = wrong ? 1 : viewScale;
  return {
    fontSize: Math.max(1, fontSize * scale),
    w: box.w * scale,
    h: box.h * scale,
  };
}

/** Place each node box in viewport pixels after the camera uses `scale` pixels per layout unit. */
export function embeddingScreenBoxes(nodes, scale) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const node of nodes) {
    x0 = Math.min(x0, node.x); x1 = Math.max(x1, node.x);
    y0 = Math.min(y0, node.y); y1 = Math.max(y1, node.y);
  }
  const midX = (x0 + x1) / 2, midY = (y0 + y1) / 2;
  return nodes.map(node => {
    const metrics = embeddingLabelMetrics(node.fontSize || 13, node.box, scale, false);
    const cx = node.viewW / 2 + (node.x - midX) * scale;
    const cy = node.viewH / 2 + (node.y - midY) * scale;
    return { id: node.id, x: cx - metrics.w / 2, y: cy - metrics.h / 2, w: metrics.w, h: metrics.h, fontSize: metrics.fontSize };
  });
}

export function embeddingBoxesFit(boxes, viewW, viewH, pad = 1) {
  return boxes.every(box => box.x >= -pad && box.y >= -pad && box.x + box.w <= viewW + pad && box.y + box.h <= viewH + pad);
}
