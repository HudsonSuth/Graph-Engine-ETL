# Ask and natural-language analytics on Explore

`/explore` has an **Ask** box that is always available. It uses built-in rules on this computer. No paid or external model is required. Optional local-model Ask (`ASK_MODE=local|auto`) is documented in [ask-local-model.md](ask-local-model.md).

`POST /api/explore/nl-ask` with `{ question, ids? }` returns `{ understood, answer, nodeIds, linkIds, values?, metric?, encode?, readOnly: true }`. When `ids` is sent, analytics runs on that visible set after access filtering. Classic questions look at everything the viewer may see.

Ask never writes, deletes, or changes data. Access rules and markings still apply: a question cannot name or rank a node the viewer may not see.

`NL_ANALYTICS_IMPL=wrong` reverses rankings and drops the numeric explanation. `test/wrong-nl-analytics.test.js` runs the suite in that mode and passes only when those checks fail.

## Supported questions

Classic shapes (same as studio Ask):

- `how many customers`
- `show customers where city is Boston`
- `path from Ada to Trail Shoe`
- `who is connected to Ada` / `neighbours of Ada`
- `top 10 most connected`

Analytics shapes:

- `highest betweenness nodes` / `top 5 nodes by closeness` / `top 3 customers by eigenvector`
- `top nodes by degree` / `clustering` / `pagerank`
- `bridges` / `articulation points` / `highest-betweenness bridges`
- `highest-betweenness bridges between community A and B` (A/B are Leiden community letters or numbers, or type names)
- `outliers`
- `dense clusters`
- `communities`
- `hubs` / `triangles` / `open triads` / `stars` / `squares` / `feed-forward loops` / `directed cycles` / `chains` / `motifs`
- `graph density` / `clustering coefficient`

If a type, node, or community is missing, or the sentence is not understood, Ask says so. Write verbs such as delete or create are refused.
