// Actor checks for agent writes (plan §9.1, A5.2). Agents act as grokbot/<flow>/<node>. A value that claims a human
// actor (human:...) in an actor field is refused in every agent write path: wiki drafts, graph upserts, sinks and
// (when L7 adds it) memory. Only the approval record, filled by the server from the UI subject, may carry human:.
import { brokenL5 } from './l5-wrong.js';

const HUMAN = /^\s*human:/i;
// keys whose value names who did something
export const ACTOR_KEYS = new Set(['by', 'actor', 'author', 'verified', 'verified_by', 'verifiedby', 'approved_by', 'approvedby', 'reviewed_by', 'reviewer', 'generated', 'generated_by', 'accepted_by', 'acceptedby', 'owner_actor']);

/** Paths (a.b[0].c) where `value` puts a human: actor in an actor field. Strings that parse as JSON are looked into. */
export function humanClaims(value, path = '', depth = 0, under = false) {
  if (depth > 12 || value == null) return [];
  if (typeof value === 'string') {
    if (under && HUMAN.test(value)) return [path || '(value)'];
    const t = value.trim();
    if ((t.startsWith('{') && t.endsWith('}')) || (t.startsWith('[') && t.endsWith(']'))) {
      try { return humanClaims(JSON.parse(t), path, depth + 1, under); } catch { /* not JSON */ }
    }
    // frontmatter-style "verified: human:x" / "by: human:x" inside text
    const hits = [...value.matchAll(/(?:^|\n)\s*-?\s*([A-Za-z_]+)\s*:\s*["']?human:/g)].map(m => m[1]).filter(k => ACTOR_KEYS.has(k.toLowerCase()));
    return hits.length ? [`${path || '(text)'}:${hits[0]}`] : [];
  }
  if (Array.isArray(value)) return value.flatMap((v, i) => humanClaims(v, `${path}[${i}]`, depth + 1, under));
  if (typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) => humanClaims(v, path ? `${path}.${k}` : k, depth + 1, under || ACTOR_KEYS.has(k.toLowerCase())));
  }
  return [];
}

/** Throw 403 human_actor_refused when `value` claims a human actor. `where` names the write path for the message. */
export function assertNoHumanActor(value, where = 'this write') {
  if (brokenL5()) return; // DELIBERATELY WRONG when broken: human: claims are written as-is
  const hits = humanClaims(value);
  if (hits.length) throw Object.assign(new Error(`${where} refused: agent output names a human: actor (${hits.slice(0, 3).join(', ')}). Only a recognised human, from the UI, can act as human:.`), { status: 403, code: 'human_actor_refused' });
}
