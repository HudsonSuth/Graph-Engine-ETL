// Deliberately wrong structural similarity (STRUCTURAL_SIM_IMPL=wrong).
// Repeats Jaccard: shared neighbours only, two-hop candidates. Hubs that play
// the same role but share no neighbours then disappear from the ranking.
// Never the default.

const nbrSets = input => {
  const s = new Map(input.nodes.map(id => [id, new Set()]));
  for (const l of input.links) {
    if (l.s === l.t || !s.has(l.s) || !s.has(l.t)) continue;
    s.get(l.s).add(l.t); s.get(l.t).add(l.s);
  }
  return s;
};
const jaccardOf = (A, B) => {
  if (!A.size && !B.size) return 0;
  let i = 0; const [x, y] = A.size < B.size ? [A, B] : [B, A];
  for (const v of x) if (y.has(v)) i++;
  return i / (A.size + B.size - i);
};

export function degreeProfiles(input) {
  const N = nbrSets(input);
  return new Map(input.nodes.map(id => [id, { degree: N.get(id).size, hist: new Map() }]));
}
export function profileSimilarity() { return 0; }

export function structuralSim(input, { node = null, k = 20 } = {}) {
  const N = nbrSets(input);
  if (node != null) {
    if (!N.has(node)) throw Object.assign(new Error(`node ${node} is not in the scope`), { code: 'bad_request' });
    const A = N.get(node), cand = new Set();
    for (const u of A) for (const v of N.get(u)) if (v !== node) cand.add(v);
    const values = {}; for (const v of cand) values[v] = jaccardOf(A, N.get(v));
    const top = Object.entries(values).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, Math.max(0, Number(k) || 0));
    return { level: 'node', values: Object.fromEntries(top), node, candidates: cand.size };
  }
  const values = {};
  for (const l of input.links) if (N.has(l.s) && N.has(l.t)) values[l.id] = l.s === l.t ? 1 : jaccardOf(N.get(l.s), N.get(l.t));
  return { level: 'link', values };
}
