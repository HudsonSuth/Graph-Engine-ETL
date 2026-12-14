# Reviewed links

Splink is the default matcher. A match candidate is a pending proposal in the working graph. It is not an edge. The proposal stores the match probability, the compared fields, the source records, and the run id.

Accept, reject, and defer are actions, so each one has an audit row. Accept writes a typed link. The link props name the proposal, the reviewer, the probability, and the match run, and the usual `source_run` stamp names the action's pipeline run. Reject remembers the pair and the hash of the compared values. A later run does not propose that pair again unless those values change. Defer leaves the proposal in the queue.

Auto-accept is off. Set `autoAccept` to a probability, on the call or on `graph.review`, to accept at or above that score as the actor `auto`. The threshold is not the Duke E1 check. That check is unchanged, and Splink stays the default engine.

The queue uses the same clearance as markings. A compared value above the clearance is `[redacted]` on both sides of the pair. A proposal whose endpoint the clearance cannot open is left out of the queue.

## Commands

The CLI does not listen. The HTTP routes are on the existing server, bound to `127.0.0.1`, behind the same admin check as the other `/api/` routes.

```
node src/review-cli.js --graph graph.db queue [--clearance PUBLIC]
node src/review-cli.js --graph graph.db --tbox shop propose --json '{"linkType":"PLACED","runId":"splink-1","results":[{"id":"Customer:ada","matches":[{"id":"Order:o1","score":0.42,"why":[{"property":"name","a":"Ada","b":"Ada"}]}]}],"records":[]}'
node src/review-cli.js --graph graph.db --tbox shop accept <proposalId> --actor owner
node src/review-cli.js --graph graph.db --tbox shop reject <proposalId> --actor owner
node src/review-cli.js --graph graph.db --tbox shop defer <proposalId> --actor owner
```

| Method | Path | Body |
| --- | --- | --- |
| GET | `/api/review/queue` | |
| POST | `/api/review/propose` | Splink `results`, `records`, `linkType`, `runId` |
| POST | `/api/review/accept` | `{ "proposalId", "actor" }` |
| POST | `/api/review/reject` | `{ "proposalId", "actor" }` |
| POST | `/api/review/defer` | `{ "proposalId", "actor" }` |

In strict SHACL the link type has to be one the TBox allows. `PLACED` from a customer to an order is that kind of link. A denied actor does not write the edge, and the audit row has `allow: false`.

`STREAMGRAPH_REVIEW=wrong` writes Splink candidates as edges and skips the audit. `test/wrong-review.test.js` requires the review suite to fail in that mode.
