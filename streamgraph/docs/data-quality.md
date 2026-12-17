# Data quality: expectations and flow health

An independent implementation of two ideas described in Palantir Foundry's public documentation: named data-quality
checks that can warn or stop a build, and health checks for errors, freshness and duration. No Palantir code or assets
are used. The implementation uses the existing JSONata sandbox and pipeline counters.

## The `expect` transform

`expect` runs named checks on every record. A check passes when its JSONata expression returns a truthy value. False,
null and undefined fail the check. Every check runs, then the strongest failure action wins: `stop` > `drop` > `warn`.

```jsonc
{ "id": "quality", "type": "expect", "config": {
  "onFail": "drop", // default for checks that do not override it
  "checks": [
    { "name": "order id", "expr": "order_id != null and order_id != ''" },
    { "name": "positive total", "expr": "$number(total) > 0", "onFail": "drop" },
    { "name": "known currency", "expr": "currency in ['USD', 'EUR', 'GBP']", "onFail": "warn" }
  ]
} }
```

| Action | Result |
|---|---|
| `warn` (per-check override) | The record continues unchanged. Failure counts and health still show it. |
| `drop` (the default) | The record is dropped and counted in the step's `dropped`. |
| `stop` | The record is dropped, routing closes immediately, live sources stop, and later records are not processed. |

- Step `onFail` supplies the default; a check's own `onFail` overrides it. If several checks fail, the strongest one
  decides what happens to that record.
- **Stop is not a rollback.** Nodes and edges written before the failure remain in the graph. It prevents subsequent
  writes; it does not restore a previous snapshot. The dataset-lineage run is closed as `failed`, for both batch and
  continuous runs. When batch `expectations` have deferred sink writes, those staged writes are discarded too.
- An expression that throws is a step **error**, not a data-quality warning. The existing router drops that record,
  increments `errors`, and records the error. Syntax is checked by `validateFlow` before a run.
- `topics: [...]` scopes the step like every other transform.
- Configuration requires a non-empty `checks` array, unique non-empty names, valid expressions, and actions from
  `warn`, `drop`, `stop`.

### Quality stats

An expect step adds `expect` to its entry in `/api/state.steps`:

```jsonc
"expect": {
  "passedRecords": 10,
  "failedRecords": 2,
  "failedChecks": 3,
  "checks": { "positive total": 2, "known currency": 1 },
  "actions": { "warn": 1, "drop": 2, "stop": 0 },
  "last": [{ "check": "positive total", "action": "drop", "at": 1796592000000 }]
}
```

`last` keeps the ten most recent failures with check name, action and timestamp. **Record values are never copied into
it**, so a quality failure does not create another copy of sensitive data. The advanced editor shows failed record and
check counts when the step is selected.

## Flow health

Health is evaluated when `/api/state` is requested or broadcast; there is no second scheduler. Before the first run its
status is `unknown`. Afterwards it is `error`, `warn` or `ok`, with errors taking precedence over warnings.

```jsonc
{
  "name": "orders",
  "health": {
    "freshnessSeconds": 300, // optional; stale data check
    "maxErrors": 0,          // optional; defaults to 0
    "maxRunSeconds": 120     // optional; slow run check
  },
  "steps": [],
  "links": []
}
```

| Check | Default | Failure behaviour |
|---|---|---|
| `errors` | Always present, `maxErrors: 0` | `error` when step errors exceed the limit. |
| `expectations` | Present when the flow has an expect step | `warn` when any record failed a check. |
| `quality gate` | Present after an expect `stop` | `error`, with the stop reason. |
| `freshness` | Only when `freshnessSeconds` is set | `error` when the latest successful source poll is older than the limit. |
| `duration` | Only when `maxRunSeconds` is set | `error` when the current or completed run exceeded the limit. |

Freshness uses `lastPollAt` (a successful poll, even one with no new records), falling back to the last emitted record.
While a run has never reported source activity, the run start is the reference time. For a completed batch, freshness
and duration are measured at completion, so an idle app does not make an old successful run unhealthy later.

Example response fragment:

```jsonc
"health": {
  "status": "warn",
  "running": false,
  "startedAt": "2026-12-06T12:00:00.000Z",
  "endedAt": "2026-12-06T12:00:01.000Z",
  "stopReason": null,
  "checks": [
    { "name": "errors", "status": "ok", "actual": 0, "max": 0 },
    { "name": "expectations", "status": "warn", "failedRecords": 1 },
    { "name": "freshness", "status": "ok", "ageSeconds": 0.4, "maxAgeSeconds": 300 },
    { "name": "duration", "status": "ok", "seconds": 1, "maxSeconds": 120 }
  ]
}
```

The advanced editor includes non-unknown health in its status line. The full machine-readable report is in
`GET /api/state` and the `state` SSE event.

## Limits and next work

- The `expect` transform checks **per record**. Batch-level rules such as uniqueness, row counts, null rates and
  comparisons with the previous run use the separate flow-level `expectations` feature documented in
  [quality-incremental.md](quality-incremental.md).
- There is no dataset snapshot or transaction rollback. A stopped run can leave earlier writes in place.
- Run and transform state remain in memory for one `Pipeline`; resumable incremental state is separate work.
- Health alerts, cooldown, and optional webhooks are documented in [alerts.md](alerts.md). This page does not schedule runs
  or trigger downstream flows.
- Freshness is based on pipeline activity, not on the semantic event time inside the data.

## Tests

`test/expect.test.js` (EXP1-EXP12) covers warn/drop/stop, strongest-action precedence, failure metadata without record
values, expression errors, validation, freshness, completed batches, duration, error limits, `/api/run` health,
closing a continuous dataset-lineage run after an expect stop, and discarding writes staged by batch expectations.
`test/wrong-expect.test.js` reruns the suite with `SG_EXPECT_IMPL=wrong` (all checks pass and health is always `ok`)
and passes only if the suite fails. Its output is written to `test-output/wrong-expect-run.txt`.

Public background: [Foundry data expectations](https://palantir.com/docs/foundry/maintaining-pipelines/define-data-expectations/)
and [health checks](https://palantir.com/docs/foundry/data-integration/health-checks/). Behaviour here is defined by
this document and the tests, not by copying Foundry internals.
