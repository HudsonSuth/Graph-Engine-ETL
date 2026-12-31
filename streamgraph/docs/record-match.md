# Record matching across sources

Plan item 27. Off unless matching is enabled. Existing Shop, FIBO, Geo, document, and ER flows stay unchanged.

This builds on the entity-resolution stage (`explore/er/`, Splink by default), the human-review queue (Splink candidates stay pending until a reviewer accepts them), audited actions, lineage run ids, markings, and ABAC. Source records are never destroyed.

## What it does

1. Each source maps into a shared schema for `organization`, `person`, `place`, and `account`. Names, legal suffixes, LEI, CIK, RSSD, FDIC certificate, addresses, and coordinates are normalized.
2. Blocking rules are per entity type. Pair scores use Fellegi-Sunter log-likelihood weights. The in-process scorer always runs, so `npm test` does not need Python. When the Splink sidecar is installed it can be preferred; the JS path still supplies identifier evidence and explanations.
3. Each match cluster gets a golden record. Survivorship is configurable per field: source priority, recency, or completeness. Every source record stays linked with source, run id, and timestamp.
4. Pending matches appear in the review queue with each field's weight, the total weight, the match probability, the threshold band, and the sources. Accept, reject, and split are audited actions. Accept writes a reviewed `SAME_AS` link. A rejection is remembered so the same pair is not proposed again.
5. New records are matched incrementally. Kafka-style batching uses the same linger rule as ER (`matchMaxRecords`, `matchLingerMs`).
6. Explore at `/explore/record-match` shows clusters, a golden record with linked sources, and the explanation.
7. Markings and ABAC hide source records, field values, and counts the viewer cannot see.

## Scoring

For each compared field:

- agree: `log2(m / u)`
- disagree: `log2((1 - m) / (1 - u))`
- missing: `0`

The total weight is the type prior plus those field weights. The match probability is `1 / (1 + 2^-weight)`.

An exact LEI, CIK, RSSD, or FDIC certificate agreement is a large positive weight in the breakdown. It is not a hidden cap at probability 1. An exact normalized legal name can also support a match when identifiers are missing and no compared field disagrees. A city, place, or identifier disagreement subtracts weight and can keep the pair out of the match band. Headquarters region and state of incorporation are not compared, because those source fields are not the same fact.

Default probability bands, used for clustering and review:

| Band | Organization / person | Place | Account |
| --- | --- | --- | --- |
| match | probability ≥ 0.92 | ≥ 0.90 | ≥ 0.93 |
| review | 0.70 ≤ probability < match | 0.68 ≤ probability < match | 0.70 ≤ probability < match |
| non-match | below the review cut | below the review cut | below the review cut |

Auto-accept is off. `autoAcceptThreshold` stays `null` unless a caller sets it. A pair in the match band is clustered. A pair in the review band is queued and not clustered. A disagreement on LEI, CIK, RSSD, or FDIC certificate cannot enter the match band, even if the name and address agree.

## Enable

```js
import { createEngine } from './src/record-match/index.js';

const engine = createEngine({
  enabled: true,
  survivorship: {
    name: { strategy: 'priority', sources: ['gleif', 'ffiec', 'fdic', 'edgar'] },
    email: { strategy: 'recency' },
    address: { strategy: 'completeness' },
  },
});
engine.ingest(records);
```

`RECORD_MATCH=1` turns matching on. `RECORD_MATCH_IMPL=wrong` ignores exact identifier evidence and makes survivorship pick the lowest-priority source. `RECORD_MATCH_SCORE_IMPL=wrong` builds the total from agreeing fields only, so missing and disagreeing fields do not change the score. The wrong-implementation tests require those modes to fail.

## Demo

```
npm run demo:record-match
```

Then open `http://127.0.0.1:8080/explore/record-match`. The fixture includes the public-domain Citigroup and Citibank slices plus synthetic Shop, finance, Geo/OSINT, and document rows. Evaluation reports a development split and a holdout split.
