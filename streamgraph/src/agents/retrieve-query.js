// Natural-language graph retrieval: turn a question into terms and rank seed nodes.
// The old behaviour (one substring over the whole question, first rows in store order) stays available
// as config.match 'substring'. STREAMGRAPH_RETRIEVE=broken forces that old search so the proof suite fails.
export const brokenRetrieve = () => process.env.STREAMGRAPH_RETRIEVE === 'broken';

export const DEFAULT_META_PROPS = Object.freeze([
  'iri', 'source', 'vault', 'namespace', 'ns', 'uid', 'uuid', 'id',
  'sg_wiki', 'sg_wiki_run', 'generated_by', 'generated_at', 'verified_by', 'verified_at',
  'trust_tier', 'status', 'llm_model', 'llm_fields', 'embedding', 'created_at', 'updated_at',
  'provenance', 'base', 'prefix', 'context',
]);

const HIGH = new Set(['key', 'name', 'label', 'title', 'text', 'body', 'summary', 'description']);

const STOPWORDS = new Set(`a an the and or of to in on for with from by at as is are was were be been being it this that these those
what which who whom whose how why when where do does did can could should would will just about into over under than then there here
not no yes if but so we you they i me my our your their have has had having please tell show list find give any some all also only
using use used am`.split(/\s+/));

const norm = v => String(v ?? '').toLowerCase();

/** Light English suffix trim (plurals, and a short -ing/-ed). Retrieval stems unless config.stem is false.
 * Identifiers and quoted phrases are not stemmed. extractTerms itself stems only when asked. */
export function stemWord(word) {
  const w = String(word || '');
  if (w.length > 5 && w.endsWith('ing')) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith('ed')) return w.slice(0, -2);
  if (w.length > 4 && w.endsWith('es') && /[sxz]es$|[cs]hes$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}

function pushUnique(out, seen, term) {
  const t = String(term || '').trim();
  if (!t || seen.has(t)) return;
  seen.add(t);
  out.push(t);
}

/**
 * Question -> search terms. Lower case, punctuation stripped, stopwords dropped.
 * Quoted phrases stay whole. Identifiers such as anon-xxxx, well-known and a.b stay whole.
 */
export function extractTerms(question, { stem = false } = {}) {
  const src = String(question ?? '');
  const phrases = [];
  let rest = src.replace(/"([^"]+)"|'([^']+)'/g, (_, a, b) => {
    const p = norm(a ?? b).replace(/[^\p{L}\p{N}\s-]+/gu, ' ').replace(/\s+/g, ' ').trim();
    if (p) phrases.push(p);
    return ' ';
  });
  const idents = [];
  rest = rest.replace(/\b[A-Za-z0-9]+(?:[-_.:/][A-Za-z0-9]+)+\b/g, m => {
    idents.push(m.toLowerCase());
    return ' ';
  });
  const words = [];
  for (const raw of rest.toLowerCase().split(/[^\p{L}\p{N}]+/u)) {
    if (!raw || raw.length < 2 || STOPWORDS.has(raw)) continue;
    words.push(stem ? stemWord(raw) : raw);
  }
  const out = [], seen = new Set();
  for (const t of [...phrases, ...idents, ...words]) pushUnique(out, seen, t);
  return out;
}

export function metaList(config = {}) {
  const list = Array.isArray(config.metaProps) && config.metaProps.length ? config.metaProps : DEFAULT_META_PROPS;
  return list.map(s => String(s).toLowerCase());
}

export function metaWeightOf(config = {}) {
  const n = config.metaWeight;
  return typeof n === 'number' && Number.isFinite(n) && n >= 0 ? n : 0;
}

function fieldMatches(hay, term, stem) {
  if (!term || !hay) return false;
  if (hay.includes(term)) return true;
  if (!stem) return false;
  const s = stemWord(term);
  return s !== term && hay.includes(s);
}

/** A label matches as a whole name. "vessels" matches Vessel; it does not match a longer label that merely contains the stem. */
export function labelMatches(label, term, stem = false) {
  const hay = norm(label);
  const t = norm(term);
  if (!hay || !t) return false;
  if (hay === t) return true;
  if (!stem) return false;
  const s = stemWord(t);
  if (hay === s || stemWord(hay) === s || stemWord(hay) === t) return true;
  return hay === s + 's' || hay === s + 'es' || hay === t + 's' || hay === t + 'es';
}

/** Best field weight per term, summed. Metadata props contribute metaWeight (default 0, so they cannot win). */
export function scoreNode(node, terms, { metaProps = DEFAULT_META_PROPS, metaWeight = 0, stem = false } = {}) {
  const meta = new Set((metaProps || []).map(s => String(s).toLowerCase()));
  const fields = [];
  if (node?.key != null) fields.push([norm(node.key), 6]);
  for (const [k, v] of Object.entries(node?.props || {})) {
    if (!k || k.startsWith('_') || v == null || typeof v === 'object') continue;
    const w = meta.has(k.toLowerCase()) ? metaWeight : (HIGH.has(k.toLowerCase()) ? 5 : 1);
    if (w <= 0) continue;
    fields.push([norm(v), w]);
  }
  let score = 0;
  for (const term of terms || []) {
    let best = 0;
    if (node?.label != null && labelMatches(node.label, term, stem)) best = 3;
    for (const [hay, w] of fields) if (fieldMatches(hay, term, stem)) best = Math.max(best, w);
    score += best;
  }
  return score;
}

/**
 * Highest score first. Equal scores break by label, then key, then id, so the order does not depend on row order.
 * `view`, when set, is what gets scored (masked fields are already [hidden]); the raw node is what is returned.
 * A vector bonus applies only to a node that already matched a term.
 */
export function rankCandidates(nodes, terms, opts = {}) {
  const view = typeof opts.view === 'function' ? opts.view : n => n;
  const weight = typeof opts.vectorWeight === 'number' ? opts.vectorWeight : 0.25;
  const bonus = opts.bonus instanceof Map ? opts.bonus : null;
  const out = [];
  for (const node of nodes || []) {
    if (!node) continue;
    let score = scoreNode(view(node), terms, opts);
    if (score > 0 && bonus?.has(node.id)) score += weight * (Number(bonus.get(node.id)) || 0);
    if (score > 0) out.push({ node, score });
  }
  out.sort((a, b) => b.score - a.score
    || String(a.node.label).localeCompare(String(b.node.label))
    || String(a.node.key).localeCompare(String(b.node.key))
    || String(a.node.id).localeCompare(String(b.node.id)));
  return out;
}

export function substringMode(config = {}) {
  return brokenRetrieve() || config.match === 'substring';
}
