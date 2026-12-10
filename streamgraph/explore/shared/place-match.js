// Deterministic local place match for RSS text that has no coordinates.
// Word boundaries only. Ambiguous English words must keep a capital (or, for
// acronyms such as US and UK, the uppercase form). No network and no geocoder.
import { GAZETTEER } from './gazetteer.js';

const UPPER = new Set(['US', 'USA', 'U.S.', 'U.S.A.', 'UK', 'U.K.', 'UAE', 'U.A.E.', 'DRC', 'DPRK', 'PRC', 'CAR']);
const TITLE = new Set([
  'turkey', 'reading', 'georgia', 'jordan', 'chad', 'guinea', 'niger', 'mali', 'togo',
  'nice', 'mobile', 'bath', 'derby', 'split', 'may', 'male', 'mary',
  'french', 'polish', 'spanish', 'german', 'indian', 'chinese', 'turkish', 'russian',
]);
const KIND_RANK = { city: 3, region: 2, country: 1 };

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function capsMode(alias) {
  if (UPPER.has(alias)) return 'upper';
  if (!/[\s-]/.test(alias) && TITLE.has(alias.toLowerCase())) return 'title';
  return 'any';
}

function compile(alias, caps) {
  const body = escapeRegExp(alias).replace(/\s+/g, '\\s+');
  const pattern = `(?<![\\p{L}\\p{N}])${body}(?![\\p{L}\\p{N}]|-[\\p{L}])`;
  return new RegExp(pattern, caps === 'upper' ? 'gu' : 'giu');
}

function blocked(text, index, length, alias) {
  const before = text.slice(Math.max(0, index - 24), index);
  const after = text.slice(index + length, index + length + 24);
  if ((alias === 'Mexico' || alias === 'England' || alias === 'Jersey') && /New\s+$/i.test(before)) return true;
  if (alias === 'Guinea' && /(?:Equatorial|Papua New)\s+$/i.test(before)) return true;
  if (alias === 'Sudan' && /South\s+$/i.test(before)) return true;
  if (alias === 'Korea' && /(?:North|South)\s+$/i.test(before)) return true;
  if (alias === 'Africa' && /South\s+$/i.test(before)) return true;
  if (alias === 'Indian' && /^\s+Ocean\b/i.test(after)) return true;
  if (alias.toLowerCase() === 'reading' && /^\s*(?:,\s*)?(?:the|a|an|this|that|into|about|through|over|list|material)\b/i.test(after)) return true;
  return false;
}

let patterns;
function allPatterns() {
  if (patterns) return patterns;
  patterns = [];
  for (const place of GAZETTEER) {
    for (const alias of place.aliases) {
      const caps = capsMode(alias);
      patterns.push({ place, alias, caps, re: compile(alias, caps) });
    }
  }
  return patterns;
}

function covers(outer, inner) {
  return outer.length > inner.length && outer.index <= inner.index && outer.index + outer.length >= inner.index + inner.length;
}

function better(next, prev) {
  if (!prev) return true;
  if (covers(next, prev)) return true;
  if (covers(prev, next)) return false;
  const nextRank = KIND_RANK[next.place.kind] || 0;
  const prevRank = KIND_RANK[prev.place.kind] || 0;
  if (nextRank !== prevRank) return nextRank > prevRank;
  if (next.length !== prev.length) return next.length > prev.length;
  if (next.index !== prev.index) return next.index < prev.index;
  return next.place.name < prev.place.name;
}

export function approximateLocationLabel(place) {
  const name = String(place ?? '').replace(/\s+/g, ' ').trim();
  return name ? `Approximate location: ${name}` : '';
}

/** Best local place in a headline or summary, or null when nothing qualifies. */
export function matchPlace(text) {
  const source = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (!source) return null;
  let best = null;
  for (const pattern of allPatterns()) {
    pattern.re.lastIndex = 0;
    for (const found of source.matchAll(pattern.re)) {
      if (pattern.caps === 'title' && !/\p{Lu}/u.test(found[0])) continue;
      if (pattern.caps === 'upper' && found[0] !== pattern.alias) continue;
      if (blocked(source, found.index, found[0].length, pattern.alias)) continue;
      const candidate = { place: pattern.place, index: found.index, length: found[0].length };
      if (better(candidate, best)) best = candidate;
    }
  }
  if (!best) return null;
  const { name, kind, lat, lon } = best.place;
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || (lat === 0 && lon === 0)) return null;
  return { name, kind, lat, lon };
}
