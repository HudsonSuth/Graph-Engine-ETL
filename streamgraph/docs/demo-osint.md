# Highlander Ridge OSINT demo

A five-minute sales walkthrough. Everything is synthetic. Highlander Ridge LLC is a fictional veteran-owned IT consultancy. Northglass Maritime Holdings is a fictional sanctioned-style shipping company. No real people are in the graph.

## Start

From `streamgraph/`:

```
npm run demo:osint
```

Open [http://127.0.0.1:8080/explore?view=osint-opening&style=/explore/osint-style.json](http://127.0.0.1:8080/explore?view=osint-opening&style=/explore/osint-style.json).

You can also start the studio on this computer, then click **Load OSINT demo** on Home or on `/explore`. After the security hardening, that start needs the same loopback opt-in the other demos use:

```
node explore/combined.js --local-owner
```

The load is offline: bundled files, no network, no API keys, no sidecars. `demo:osint` calls `enableDemoLocal()`, which sets `STREAMGRAPH_INSECURE_LOCAL_OWNER=1` and the shared demo secrets key when `OIDC_ISSUER` is unset. Keep the process on loopback. The graph is dataset `osint-demo`. The local Owner can see it; the demo also grants that dataset to `owner` and `analyst`.

## Talk track (about 5 minutes)

1. **Open the investigation (30s).** Highlander Ridge looks like a normal consultancy: staff, vendors, a Norfolk office. Say the graph loaded from one click, with types coloured by the OSINT style.
2. **Find the broker (45s).** Click step 2, or run Analyze → betweenness. Mara Ellison sits between the consultancy and Northglass. She is the broker worth finding.
3. **Follow the money (60s).** Click step 3 and open Paths. The route runs Highlander Ridge → operating account → shell clearing → Ellison clearing → Northglass treasury. PII fields such as email and phone show as masked at INTERNAL clearance.
4. **Resolve duplicates (45s).** Payroll has “M. Ellison”, the manifest has “Mara Elison”, the registry has “Highlander Ridge Consulting”. The review queue is already populated. Show one pending pair.
5. **Play the timeline (45s).** Click step 5 or press Play on the time slider. Invoices, vessel calls, and news notes land across several weeks in October and November 2026.
6. **See it on the map (45s).** Click step 6. Offices, the Baltimore freight desk, Kestrel Yard, Chesapeake positions, and Rotterdam sit on the offline basemap.

Dismiss the storyline panel when the room wants to click around.

## What is in the graph

People, companies, vessels, aircraft, addresses, phone/email/domain indicators, accounts, transfers, shipments, news reports, extracted documents, and watch events. Cross-source duplicates feed record matching. Some fields are marked PII or INTERNAL.

`OSINT_DEMO_IMPL=wrong` drops the broker bridge links. The storyline path then finds nothing, and the demo tests fail.
