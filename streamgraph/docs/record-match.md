# Record matching across sources

Plan item 27. Off unless matching is enabled. Existing Shop, FIBO, Geo, document, and ER flows stay unchanged.

This builds on the entity-resolution stage (`explore/er/`, Splink by default), the human-review queue (Splink candidates stay pending until a reviewer accepts them), audited actions, lineage run ids, markings, and ABAC. Source records are never destroyed.

## What it does

1. Each source maps into a shared schema for `organization`, `person`, `place`, and `account`. Names, legal suffixes, LEI, CIK, RSSD, FDIC certificate, addresses, and coordinates are normalized.
2. Blocking rules and match weights are per entity type. An exact LEI, CIK, or RSSD agreement is strong evidence. The in-process scorer always runs, so `npm test` does not need Python. When the Splink sidecar is installed it can be preferred; the JS path still supplies identifier evidence and explanations.
3. Each match cluster gets a golden record. Survivorship is configurable per field: source priority, recency, or completeness. Every source record stays linked with source, run id, and timestamp.
4. Pending matches appear in the review queue with agreed and disagreed fields, per-field scores, the total score, and the sources. Accept, reject, and split are audited actions. Accept writes a reviewed `SAME_AS` link. A rejection is remembered so the same pair is not proposed again.
5. New records are matched incrementally. Kafka-style batching uses the same linger rule as ER (`matchMaxRecords`, `matchLingerMs`).
6. Explore at `/explore/record-match` shows clusters, a golden record with linked sources, and the explanation.
7. Markings and ABAC hide source records, field values, and counts the viewer cannot see.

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

`RECORD_MATCH=1` turns matching on. `RECORD_MATCH_IMPL=wrong` ignores exact identifier evidence and makes survivorship pick the lowest-priority source. `test/wrong-record-match.test.js` requires the suite to fail in that mode.

## Demo

```
npm run demo:record-match
```

Then open `http://127.0.0.1:8080/explore/record-match`. The fixture matches Citigroup and Citibank across GLEIF, EDGAR, FDIC, and FFIEC, plus a person, a place, and an account.
