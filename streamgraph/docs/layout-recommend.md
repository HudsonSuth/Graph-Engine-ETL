# Layout and grouping recommendations on Explore

`/explore` suggests a layout and optional grouping from the graph currently shown. Built-in rules measure size, density, hierarchy, time fields, coordinates, and communities. No paid or external model is required.

`POST /api/explore/layout-recommend` with `{ ids? }` returns `{ layout, grouping, reason, signals, readOnly: true }`. When `ids` is sent, only those nodes are measured, after access filtering.

The suggestion never changes the drawing on its own. **Apply** sets the layout (and grouping when recommended). **Ignore** hides it until the visible set changes. Existing Layout and grouping controls keep working.

`LAYOUT_RECO_IMPL=wrong` picks the opposite layout and drops the measured values from the reason. `test/wrong-layout-recommend.test.js` runs the suite in that mode and passes only when those checks fail.

## Signals

- Node and link counts, undirected density, average degree
- Directed share, DAG / cycle share, roots, levels, tree-like in-degree
- Share of nodes with a usable clock (`eventTime`, `updatedAt`, `date`, `time`, `ts`, `timestamp`, `signup`) and the time span
- Share of nodes with latitude and longitude
- Type groups, and Leiden communities (seed 1) with modularity when the graph is at most 2,500 nodes

## Rules, in order

1. Geographic layout when at least half the nodes, and at least 4, have coordinates
2. Hierarchy when the graph is a directed layered DAG or near-DAG with at least 2–3 levels
3. Timeline when most nodes have times spanning at least one second
4. Community layout when Leiden modularity is at least 0.30
5. Circular (small) or bundle (larger) when the graph is dense
6. Force for small sparse graphs, and as the default otherwise

Grouping uses community hulls when modularity is high, group-by type when a few types cover the drawing, and supernodes only on large graphs with several communities.
