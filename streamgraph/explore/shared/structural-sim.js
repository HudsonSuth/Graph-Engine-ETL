// Role-based structural similarity from neighbourhood degree profiles.
// Two nodes score as similar when the degrees of their neighbours look alike,
// even if they share no neighbours. Jaccard (shared-neighbour overlap) is unchanged
// and lives in algorithms.js.
//
// Written from published descriptions, no third-party code:
// - Neighbourhood degree sequences as a structural-identity feature:
//   Ribeiro, Saverese and Figueiredo, "struc2vec: Learning Node Representations
//   from Structural Identity", KDD 2017.
// - Degree features and neighbour aggregates for role discovery:
//   Henderson et al., "It's Who You Know: Graph Mining Using Recursive Structural
//   Features", KDD 2011; Rossi and Ahmed, "Role Discovery in Networks",
//   IEEE Transactions on Knowledge and Data Engineering, 2015.
//
// Score for nodes u and v:
//   1. Treat the graph as undirected and simple (same convention as Jaccard).
//   2. Profile of a node: a histogram of its neighbours' degrees.
//      Isolated nodes have an empty histogram.
//   3. Histogram cosine: 1 when both histograms are empty, 0 when only one is.
//   4. Degree ratio: min(deg u, deg v) / max(deg u, deg v), or 1 when both are 0.
//   5. Similarity = histogram cosine × degree ratio, in [0, 1].
// The degree ratio keeps a small star centre from matching a large hub that
// also happens to sit among leaves.

const nbrSets = input => {
  const s = new Map(input.nodes.map(id => [id, new Set()]));
  for (const l of input.links) {
    if (l.s === l.t || !s.has(l.s) || !s.has(l.t)) continue;
    s.get(l.s).add(l.t); s.get(l.t).add(l.s);
  }
  return s;
};

/** Neighbourhood degree profile of every node: own degree plus a histogram of neighbour degrees. */
export function degreeProfiles(input) {
  const N = nbrSets(input);
  const deg = new Map(input.nodes.map(id => [id, N.get(id).size]));
  const profiles = new Map();
  for (const id of input.nodes) {
    const hist = new Map();
    for (const v of N.get(id)) {
      const d = deg.get(v) || 0;
      hist.set(d, (hist.get(d) || 0) + 1);
    }
    profiles.set(id, { degree: deg.get(id), hist });
  }
  return profiles;
}

function cosine(A, B) {
  if (!A.size && !B.size) return 1;
  if (!A.size || !B.size) return 0;
  let dot = 0, na = 0, nb = 0;
  for (const [k, va] of A) { na += va * va; const vb = B.get(k); if (vb) dot += va * vb; }
  for (const vb of B.values()) nb += vb * vb;
  return na && nb ? dot / Math.sqrt(na * nb) : 0;
}

/** Role similarity of two neighbourhood degree profiles, in [0, 1]. */
export function profileSimilarity(pu, pv) {
  if (!pu || !pv) return 0;
  const hist = cosine(pu.hist, pv.hist);
  const deg = pu.degree === 0 && pv.degree === 0 ? 1 : Math.min(pu.degree, pv.degree) / Math.max(pu.degree, pv.degree, 1);
  return hist * deg;
}

/**
 * Role-based structural similarity.
 * Default: one value per link (the two ends). With `node`: the k most similar
 * nodes in the whole scope, not only the two-hop neighbourhood Jaccard uses.
 */
export function structuralSim(input, { node = null, k = 20 } = {}) {
  const P = degreeProfiles(input);
  if (node != null) {
    if (!P.has(node)) throw Object.assign(new Error(`node ${node} is not in the scope`), { code: 'bad_request' });
    const A = P.get(node), values = {};
    for (const v of input.nodes) if (v !== node) values[v] = profileSimilarity(A, P.get(v));
    const top = Object.entries(values).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, Math.max(0, Number(k) || 0));
    return { level: 'node', values: Object.fromEntries(top), node, candidates: Math.max(0, input.nodes.length - 1) };
  }
  const values = {};
  for (const l of input.links) if (P.has(l.s) && P.has(l.t)) values[l.id] = l.s === l.t ? 1 : profileSimilarity(P.get(l.s), P.get(l.t));
  return { level: 'link', values };
}
