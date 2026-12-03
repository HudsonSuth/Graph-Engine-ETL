// Scoring for the competency suite. recall@k is |expected ∩ first k retrieved| / |expected|.
// An empty expected set scores 1: the question's answer is not a node list (the wiki-link count).
// STREAMGRAPH_COMPETENCY=broken marks every question as passing. The competency tests must fail when that is set.

export function brokenScorer(env = process.env) {
  return env.STREAMGRAPH_COMPETENCY === 'broken';
}

/** Pure recall. Does not look at the broken-scorer switch. */
export function recallAtK(retrieved, expected, k) {
  const want = [];
  const seen = new Set();
  for (const id of expected || []) {
    const s = String(id);
    if (seen.has(s)) continue;
    seen.add(s);
    want.push(s);
  }
  if (!want.length) return 1;
  const list = retrieved || [];
  const limit = k == null || !Number.isFinite(Number(k)) ? list.length : Math.max(0, Number(k));
  const got = new Set(list.slice(0, limit).map(String));
  let hit = 0;
  for (const id of want) if (got.has(id)) hit++;
  return hit / want.length;
}

/** Fraction of expected names found in the answer text, case-insensitive. Null when there is nothing to look for. */
export function answerNameScore(text, names) {
  const need = [];
  const seen = new Set();
  for (const name of names || []) {
    const s = String(name).trim().toLowerCase();
    if (!s || seen.has(s)) continue;
    seen.add(s);
    need.push(s);
  }
  if (!need.length) return null;
  const hay = String(text ?? '').toLowerCase();
  let hit = 0;
  for (const name of need) if (hay.includes(name)) hit++;
  return hit / need.length;
}

export function expectIds(nodes) {
  return (nodes || []).map(n => (n && typeof n === 'object' ? n.id : n)).filter(id => id != null && id !== '');
}

/**
 * One question. `answer` null means answer scoring was not run.
 * The broken switch forces recall 1, answer 1 and pass true, including when the retrieved set misses the expected nodes.
 */
export function scoreQuestion({ retrieved = [], expected = [], k, answer = null, names = [] } = {}, env = process.env) {
  if (brokenScorer(env)) return { recall: 1, answer: 1, pass: true };
  const recall = recallAtK(retrieved, expectIds(expected), k);
  const namesScore = answer == null ? null : answerNameScore(answer, names);
  const pass = recall === 1 && (namesScore == null || namesScore === 1);
  return { recall, answer: namesScore, pass };
}

/** LLM answer scoring stays off in CI. --answer scores caller-supplied text; this process does not call a model. */
export function answerScoringMode(env = process.env, { answer = false } = {}) {
  if (env.CI) return { enabled: false, reason: 'skipped in CI (no model)' };
  if (!answer) return { enabled: false, reason: 'skipped unless --answer is set' };
  return { enabled: true, reason: 'scoring supplied answer text; no model is called' };
}
