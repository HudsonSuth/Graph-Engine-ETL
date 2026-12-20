// Secondary encodings for Analyze results. Numeric scores map to opacity and border weight.
// Community membership from Louvain or Leiden becomes one box per group.
const ENV_WRONG = typeof process !== 'undefined' && process.env?.ENCODING_IMPL === 'wrong';

export function scoreT(value, min, max) {
  if (!Number.isFinite(value)) return 0;
  return max > min ? (value - min) / (max - min) : 0.5;
}

/** Higher scores are more opaque. A wrong build keeps every node fully opaque. */
export function opacityFor(value, min, max) {
  if (ENV_WRONG) return 1;
  if (value == null || !Number.isFinite(value)) return 0.35;
  return 0.28 + 0.72 * scoreT(value, min, max);
}

/** Higher scores get a thicker border. A wrong build keeps the default border. */
export function borderWeightFor(value, min, max) {
  if (ENV_WRONG) return 1.5;
  if (value == null || !Number.isFinite(value)) return 1.5;
  return 1.5 + 4 * scoreT(value, min, max);
}

/** One padded box per community. A wrong build draws no groups. */
export function communityBoxes(nodes = [], membership = {}, pad = 10) {
  if (ENV_WRONG) return [];
  const groups = new Map();
  for (const node of nodes) {
    const community = membership[node.id];
    if (community == null || !Number.isFinite(node.x) || !Number.isFinite(node.y)) continue;
    if (!groups.has(community)) groups.set(community, []);
    groups.get(community).push(node);
  }
  return [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([id, members]) => {
    const left = Math.min(...members.map(n => n.x - (n.w || 0) / 2)) - pad;
    const top = Math.min(...members.map(n => n.y - (n.h || 0) / 2)) - pad;
    const right = Math.max(...members.map(n => n.x + (n.w || 0) / 2)) + pad;
    const bottom = Math.max(...members.map(n => n.y + (n.h || 0) / 2)) + pad;
    return { id, label: `Group ${id}`, count: members.length, x: left, y: top, w: right - left, h: bottom - top };
  });
}
