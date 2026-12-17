# Alerting and scheduling

Alert rules watch two things that already exist in StreamGraph:

- **H3 convergence** from the read-only map overlap in Explore (the same cells described in the convergence notes: 3 or more distinct layers in one hex is `high`, 4 or more is `critical`).
- **Flow health** from the checks in [data-quality.md](data-quality.md): expectation warnings, an `expect` stop, a breached `freshnessSeconds`, and `maxRunSeconds` / `maxErrors` violations.

Rules are stored in `data/alert-rules.json`. Each fired alert is appended to `data/alert-history.jsonl`. Both files hold metadata only: rule name, type, severity, an H3 cell and its center, or a flow name and check name, plus a timestamp. Record values, OSINT titles, and payloads are not written.

The in-process scheduler is **off** until a rule exists or alerts are explicitly enabled (`POST /api/alerts/scheduler` with `{ "enabled": true }`). Its interval is at least 30 seconds, the same floor as agent schedules. `close()` on the server clears the timer.

`SG_ALERTS_IMPL=wrong` is a deliberately broken build used only by `test/wrong-alerts.test.js`. It ignores cooldown, allows private webhook URLs, skips health transitions, and copies record values into history.

## Rule types

### `h3-convergence`

```jsonc
{
  "name": "Coastal overlap",
  "type": "h3-convergence",
  "minSeverity": "high",          // high (default) or critical
  "minDistinctTypes": 3,          // default 3
  "layers": ["osint.usgs-quakes", "osint.eonet", "osint.gdacs"], // optional; empty means every layer
  "bbox": [-130, 20, -60, 50],    // optional [west, south, east, north]
  "cooldownSeconds": 300,         // per rule and H3 cell; default 300
  "webhookUrl": null              // optional, strictly opt-in
}
```

A cell fires when its severity is at least `minSeverity`, its distinct layer count is at least `minDistinctTypes`, every listed layer filter still leaves enough types, and the cell center sits inside `bbox` when one is set. The same cell and rule stay quiet until `cooldownSeconds` has passed.

OSINT layers are marked `includes external data` and `UNTRUSTED` on the alert. That label is the same pair the convergence card already shows.

### `flow-health`

```jsonc
{
  "name": "Orders health",
  "type": "flow-health",
  "flowName": "orders",           // optional; omit to watch the running flow
  "on": ["degraded", "error", "stopped", "expect-stop", "staleness", "maxRunSeconds", "maxErrors"],
  "cooldownSeconds": 120,
  "webhookUrl": null
}
```

| Condition | When it fires |
|---|---|
| `degraded` | Health is `warn` because an `expect` check failed. |
| `error` | Health status is `error`. |
| `stopped` | The run has a stop reason (an `expect` stop closed routing). |
| `expect-stop` | The `quality gate` check is an error. |
| `staleness` | `freshnessSeconds` was breached. |
| `maxRunSeconds` | The duration check failed. |
| `maxErrors` | Step errors exceeded the limit. |

A clean batch that finishes `ok` does not alert. Cooldown is per rule, flow, condition, and check.

## API

| Method | Path | What it does |
|---|---|---|
| `GET` | `/api/alerts` | Recent alerts and the unread count. |
| `GET` | `/api/alerts/rules` | Rules and whether the scheduler is running. Admin. |
| `POST` | `/api/alerts/rules` | Create a rule. Admin. A bad webhook URL is rejected and nothing is saved. |
| `POST` | `/api/alerts/rules/:id` | Update a rule (`enabled`, filters, webhook, cooldown). Admin. |
| `DELETE` | `/api/alerts/rules/:id` | Delete a rule. Admin. The scheduler stops when none remain and alerts were not explicitly enabled. |
| `POST` | `/api/alerts/:id/ack` | Acknowledge one alert. |
| `POST` | `/api/alerts/evaluate` | Run one pass against a posted health report and cell list. Admin. Used by tests and operators. |
| `POST` | `/api/alerts/ingest` | Store convergence cells (metadata only) and run one pass against the live flow health. |
| `POST` | `/api/alerts/scheduler` | `{ "enabled": true }` turns the scheduler on even with no rules. Admin. |
| `GET` | `/api/alerts/events` | SSE stream of alert summaries. |
| `GET` | `/api/events` | Existing SSE stream. New alerts are also sent as `event: alert`. |
| `GET` | `/api/state` | Includes `alerts: { unread, recent }` next to the flow `health` report. |

## Webhooks

`webhookUrl` is optional. Nothing is sent until a rule sets one.

The URL is checked before it is saved and again before each delivery:

- `http` and `https` only. **`https` is required when `NODE_ENV=production`** (or `SG_ALERTS_PRODUCTION=1`), including for an allowlisted host.
- Loopback, localhost, link-local (including `169.254.169.254`), private (RFC 1918), unique-local IPv6, and unspecified addresses are blocked.
- A hostname is resolved and refused if any address is in that set.
- Redirects are refused. The request times out (5 seconds by default, at most 15).
- An allowlist overrides the address block for tests and for an admin who must reach a chosen host. Set `SG_ALERT_WEBHOOK_ALLOW` to a comma-separated list of hosts (`127.0.0.1` or `127.0.0.1:9`) or pass the same list into the server. It does not turn off the production HTTPS rule.

The JSON body is metadata: `ruleName`, `type`, `severity`, `timestamp`, and either `cell` / `lat` / `lon` or `flowName` / `check`.

## UI

Explore (and the graph explorer inside the studio) shows an **Alerts** badge. The drawer lists unread alerts with a severity pill, the `includes external data` and `UNTRUSTED` labels on OSINT convergence alerts, **Show on map** (pans to the cell), and **Acknowledge**. The same drawer creates, enables, disables, and deletes rules. Server text is written with `textContent`.

The advanced flow editor shows a **flow health** summary in the header: unread health alerts, severity, flow and check name, and Acknowledge. It follows the `state` and `alert` SSE events.

## Tests

`test/alerts.test.js` covers convergence firing, bbox and severity and layer filters, cooldown, expectation warnings, an `expect` stop, staleness, duration, error limits, metadata-only history, SSRF refusals, delivery to an allowlisted local receiver, HTTPS in production, REST create/update/delete/ack, SSE, and a scheduler that stays off until a rule exists and stops when the server closes.

`test/wrong-alerts.test.js` reruns that file with `SG_ALERTS_IMPL=wrong` and passes only if the suite fails. Output is written to `test-output/wrong-alerts-run.txt`.
