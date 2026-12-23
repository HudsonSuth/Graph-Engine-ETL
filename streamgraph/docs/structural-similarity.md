# Role-based structural similarity on Explore

Explore already ranks similar nodes with Jaccard: two nodes score highly when they share neighbours. Role-based structural similarity sits next to that result. It compares neighbourhood degree profiles, so nodes that play the same structural role (hubs, bridges, leaves) can rank as similar even when they share no neighbours.

The analysis is read-only. The algorithm runner builds its input from the permissioned read model, so results never include nodes the viewer may not see.

`STRUCTURAL_SIM_IMPL=wrong` repeats Jaccard instead of comparing degree profiles. `test/wrong-structural-sim.test.js` runs the suite in that mode and passes only when those checks fail.

## Score

The graph is treated as undirected and simple, matching Jaccard.

1. The profile of a node is a histogram of its neighbours' degrees. Isolated nodes have an empty histogram.
2. Histogram cosine is 1 when both histograms are empty, and 0 when only one is empty.
3. The degree ratio is `min(deg u, deg v) / max(deg u, deg v)`, or 1 when both degrees are 0.
4. Similarity is histogram cosine times the degree ratio, a number in `[0, 1]`.

With `node`, the result is the top-k most similar nodes in the whole visible scope. Jaccard with `node` still looks only two hops out, because a shared neighbour implies a two-hop connection.

## Where it appears

- Node context menu: **Similar nodes (Jaccard)** is unchanged. **Similar nodes (role)** and **Compare Jaccard and role** sit next to it.
- Compare runs both rankings and shows the two lists side by side in the Analyze result.
- Analyze lists **Role similarity** next to **Jaccard similarity**.
