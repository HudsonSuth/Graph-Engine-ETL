// Secondary encodings for Analyze results. Numeric scores map to opacity and border weight.
// Community membership from Louvain or Leiden becomes one coloured hull per group.
const ENV_WRONG = typeof process !== 'undefined' && process.env?.ENCODING_IMPL === 'wrong';

/** Lowest opacity that still keeps a node and its label readable in light and dark themes. */
export const OPACITY_FLOOR = 0.62;

export const COMMUNITY_COLOURS = ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f', '#edc948', '#b07aa1', '#ff9da7', '#9c755f', '#bab0ac', '#86bcb6', '#d37295'];

export function scoreT(value, min, max) {
  if (!Number.isFinite(value)) return 0;
  return max > min ? (value - min) / (max - min) : 0.5;
}

/** Higher scores are more opaque. Every score stays at or above the readable floor. */
export function opacityFor(value, min, max) {
  if (ENV_WRONG) return 0.2;
  if (value == null || !Number.isFinite(value)) return OPACITY_FLOOR;
  return OPACITY_FLOOR + (1 - OPACITY_FLOOR) * scoreT(value, min, max);
}

/** Higher scores get a thicker border. A wrong build keeps the default border. */
export function borderWeightFor(value, min, max) {
  if (ENV_WRONG) return 1.5;
  if (value == null || !Number.isFinite(value)) return 1.5;
  return 1.5 + 4 * scoreT(value, min, max);
}

export function communityColour(id) {
  if (ENV_WRONG) return COMMUNITY_COLOURS[0];
  return COMMUNITY_COLOURS[Math.abs(Number(id) || 0) % COMMUNITY_COLOURS.length];
}

function convexHull(points) {
  const pts = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
  if (pts.length <= 2) return pts;
  const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower = [];
  for (const point of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], point) <= 0) lower.pop();
    lower.push(point);
  }
  const upper = [];
  for (let i = pts.length - 1; i >= 0; i--) {
    const point = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], point) <= 0) upper.pop();
    upper.push(point);
  }
  lower.pop();
  upper.pop();
  return lower.concat(upper);
}

/** One tight hull per community, with its own colour and label. A wrong build draws no groups. */
export function communityBoxes(nodes = [], membership = {}, pad = 8) {
  if (ENV_WRONG) return [];
  const groups = new Map();
  for (const node of nodes) {
    const community = membership[node.id];
    if (community == null || !Number.isFinite(node.x) || !Number.isFinite(node.y)) continue;
    if (!groups.has(community)) groups.set(community, []);
    groups.get(community).push(node);
  }
  return [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([id, members]) => {
    const corners = members.flatMap(node => {
      const hw = (node.w || 0) / 2 + pad, hh = (node.h || 0) / 2 + pad;
      return [
        { x: node.x - hw, y: node.y - hh },
        { x: node.x + hw, y: node.y - hh },
        { x: node.x + hw, y: node.y + hh },
        { x: node.x - hw, y: node.y + hh },
      ];
    });
    const hull = convexHull(corners);
    const left = Math.min(...corners.map(point => point.x));
    const top = Math.min(...corners.map(point => point.y));
    const right = Math.max(...corners.map(point => point.x));
    const bottom = Math.max(...corners.map(point => point.y));
    return {
      id,
      label: `Community ${Number(id) + 1}`,
      count: members.length,
      colour: communityColour(id),
      hull,
      x: left,
      y: top,
      w: right - left,
      h: bottom - top,
    };
  });
}
