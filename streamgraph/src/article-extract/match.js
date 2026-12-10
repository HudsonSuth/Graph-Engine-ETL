// Read-only name lookup, plus pending SAME_AS candidates. Neither function writes.
import { ARTICLE_TYPE, ENTITY_TYPES, nameKey } from './vocabulary.js';

const TYPES = new Set(ENTITY_TYPES);
const THRESHOLD = 0.8;

export function nodeName(node) {
  if (!node) return '';
  const props = node.props || {};
  return String(props.name ?? props.title ?? node.key ?? '');
}

export function nameScore(left, right) {
  const a = nameKey(left);
  const b = nameKey(right);
  if (!a || !b) return 0;
  if (a === b) return 0.96;
  const ta = new Set(a.split(' ').filter(Boolean));
  const tb = new Set(b.split(' ').filter(Boolean));
  if (!ta.size || !tb.size) return 0;
  let shared = 0;
  for (const token of ta) if (tb.has(token)) shared++;
  const dice = (2 * shared) / (ta.size + tb.size);
  if (a.length >= 4 && b.length >= 4 && (a.includes(b) || b.includes(a))) return Math.max(dice, 0.85);
  return dice;
}

/** Display-only matches. Does not write the graph. */
export function lookupMatches(graph, { type, name, excludeId = null } = {}, { limit = 5 } = {}) {
  if (!graph?.nodes || !TYPES.has(type) || !nameKey(name)) return [];
  const hits = [];
  for (const node of graph.nodes(type)) {
    if (!node || node.id === excludeId || node.label !== type) continue;
    const score = nameScore(name, nodeName(node));
    if (score < THRESHOLD) continue;
    hits.push({ id: node.id, label: node.label, name: nodeName(node), score: Math.round(score * 1000) / 1000 });
  }
  hits.sort((a, b) => b.score - a.score || (a.id < b.id ? -1 : 1));
  return hits.slice(0, limit);
}

/** Candidates for src/review.js. Pending only: the caller must pass autoAccept null. */
export function resolutionCandidates(graph, nodes) {
  const out = [];
  const fresh = new Set((nodes || []).map(node => node.id));
  for (const node of nodes || []) {
    if (!TYPES.has(node.label)) continue;
    const name = nodeName(node);
    for (const other of graph.nodes(node.label)) {
      if (!other || fresh.has(other.id) || other.label === ARTICLE_TYPE) continue;
      const score = nameScore(name, nodeName(other));
      if (score < THRESHOLD) continue;
      out.push({
        leftId: node.id,
        rightId: other.id,
        leftType: node.label,
        rightType: other.label,
        probability: score,
        compared: [{ property: 'name', left: name, right: nodeName(other), weight: score }],
        left: { id: node.id, values: { name } },
        right: { id: other.id, values: { name: nodeName(other) } },
      });
    }
  }
  return out;
}
