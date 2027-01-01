# Drafts and approval

Analysts edit a named draft of the live graph. A supervisor reviews the change set and approves it before anything goes live.

This reuses the SQLite working graph, the change log, typed objects, the Splink and record-match review queues, markings, bitemporal history, and the current ABAC roles. A draft is not a second copy of the graph. It is a copy-on-write overlay: only the edits are stored, and a read inside the draft is live data plus those edits.

## Before

The graph change log in `src/graph.js` already records every live write. Dataset versions can diff two snapshots, and as-of reads a past transaction. Splink proposals stay pending until a reviewer accepts them (`src/review.js`, studio **Explore → Review**, PR #48). Record matching uses that same queue for accept, reject, and split. Those paths write live as soon as the reviewer acts. There was no named draft, no supervisor approval of a batch of object edits, and no conflict rebase.

## Workflow

1. An editor creates a named draft on a dataset. The draft records the change-log sequence and epoch at that moment.
2. Adds, updates, and deletes of nodes, links, and properties, plus record-match merges and splits, append to the draft change set. Live rows stay as they are.
3. Explore, Objects, and the graph view can show the draft overlay. Changed objects carry a **Draft** badge and a tint. A toggle switches between the draft view and the live view.
4. The analyst submits the draft. Submit and approve both compare each touched object and property with live. If live moved since the draft first touched that value, the conflict is listed.
5. An approver sees added, removed, and changed rows, with property-level before and after. They can approve all, approve some, reject with a comment, or send the draft back.
6. Approval applies the selected changes in one transaction and writes provenance on the change log: who drafted, who approved, when, and the comment. Rejection leaves live untouched.
7. Unresolved conflicts block approval. Rebase is keep mine or keep live, per conflict.

## Permissions

Only editors and above can create or edit a draft. Only approvers and admins can approve, reject, or send back.

Per-dataset roles on `main` decide this. The built-in owner is a superuser.

| Dataset role | Draft | Approve |
| --- | --- | --- |
| `editor` | yes | no |
| `admin` | yes | yes |
| `owner` | yes | yes |
| `viewer` (including the built-in `analyst`) | no | no |

A user with no role on the dataset is denied. When dataset roles are not attached, ABAC `analyst` or `editor` may draft and `admin` may approve.

A drafter cannot approve their own draft. Single-user local mode (OIDC off) allows self-approval by default. Set `STREAMGRAPH_DRAFT_SELF_APPROVE=0` to keep the separation of duties on this computer, or `=1` to allow it when OIDC is on.

Markings still apply. A draft read or a diff leaves out an object the clearance cannot open, and a hidden property is `[redacted]`.

## HTTP

The same loopback server. Studio routes are under `/api/studio/drafts`.

| Method | Path | |
| --- | --- | --- |
| GET | `/api/drafts` | List drafts |
| POST | `/api/drafts` | `{ "name", "dataset" }` |
| GET | `/api/drafts/one?id=` | Draft and change set |
| POST | `/api/drafts/edit` | Node, link, property, merge, or split |
| POST | `/api/drafts/submit` | Submit for review |
| GET | `/api/drafts/review?id=` | Diff, conflicts, audit |
| POST | `/api/drafts/approve` | `{ "id", "comment", "changeIds"? }` |
| POST | `/api/drafts/reject` | `{ "id", "comment" }` |
| POST | `/api/drafts/send-back` | `{ "id", "comment" }` |
| POST | `/api/drafts/resolve` | `{ "id", "conflictId", "choice": "mine" or "live" }` |
| GET | `/api/drafts/graph?draft=&view=` | Overlay or live graph |
| GET | `/api/drafts/audit?id=` | Audit trail |

`GET /api/studio/apps/object?draft=` reads the overlay. `GET /api/graph?draft=` does the same for the raw graph.

Ask and pattern queries inside a draft read live plus the overlay when the request carries `draft` (and `view` is not `live`):

- Studio Ask (`POST /api/studio/ask`) and `/api/query`
- Explore Ask (`POST /api/explore/nl-ask`) in rules and local-model modes, for classic questions and the Cypher subset
- Explore Query (`POST /api/explore/x/query`)

`view=live` reads live data only. Two Ask paths stay live-only: analytics intents (degree, betweenness, and the other Analyze metrics) run on the live Explore service, and the optional Kùzu mirror tracks live writes.

## Wrong implementation

`DRAFT_MERGE_IMPL=wrong` writes draft edits straight to live and skips conflict checks. `test/wrong-drafts.test.js` requires `test/drafts.test.js` to fail in that mode.
