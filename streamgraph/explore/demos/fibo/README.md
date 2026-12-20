# FIBO financial demo

A small offline graph for StreamGraph. It loads FIBO example individuals, a four-record GLEIF slice, and small public-domain slices from SEC EDGAR, FDIC BankFind, and FFIEC NIC, maps them onto FIBO classes and relationships, and opens the result in Explore.

Retrieved **2026-12-20**.

| Source | What is bundled | URL | License |
| --- | --- | --- | --- |
| FIBO EXMP | Dow Jones Industrial Average companies, financial institution examples, equities examples, module metadata, MIT license text | https://github.com/edmcouncil/fibo/tree/master/EXMP | MIT |
| GLEIF | Citigroup Inc., Citicorp LLC, Citibank, National Association, Citifinancial Management Corporation, and Level 2 `IS_DIRECTLY_CONSOLIDATED_BY` links | https://api.gleif.org/api/v1/lei-records | CC0 1.0 |
| SEC EDGAR | Citigroup Inc. submissions metadata and FY 2025 10-K XBRL facts (assets, liabilities, equity, revenues, net income) | https://data.sec.gov/api/xbrl/companyfacts/CIK0000831001.json | US government work, public domain |
| FDIC BankFind | Citibank, N.A. institution record, latest financials, main office, and two branches | https://api.fdic.gov/banks/institutions?filters=CERT:7213 | US government work, public domain |
| FFIEC NIC | Citigroup Inc. profile and a Down-tier hierarchy slice: Citicorp LLC, Citibank, N.A., and two unmatched subsidiaries | https://www.ffiec.gov/npw/Institution/Profile/1951350 | US government work, public domain |

OpenFIGI is not bundled. FIGI values that appear here come from the MIT FIBO equities examples, not from the OpenFIGI API.

The existing registry demo (`explore/demos/registry-sanctions/`) already holds a separate GLEIF excerpt used for sanctions matching. This demo is the FIBO-aligned financial graph.

The demo reads the committed fixtures. It does not fetch EDGAR, FDIC, or FFIEC at runtime. SEC asks automated requests to send a descriptive User-Agent with contact information; that contact value is not stored in this tree.

## Run

From `streamgraph/`:

```
npm run demo:fibo
```

Then open [http://127.0.0.1:8080/explore?style=/explore/fibo-style.json](http://127.0.0.1:8080/explore?style=/explore/fibo-style.json). The process binds to `127.0.0.1`. Access rules in `explore.config.json` limit reads to the `analyst` role.

`node src/shacl/report.js --demo fibo` prints a strict SHACL audit of the same loader against `ontology/fibo.schema.json`.

## Mapping

| StreamGraph label | FIBO / Commons type | Sources |
| --- | --- | --- |
| `LegalEntity` | `fibo-be-le-lp:LegalEntity` and subtypes such as `ForProfitCorporation` | FIBO EXMP legal persons; GLEIF records that are not already identified in FIBO; FFIEC NIC institutions whose RSSD is not already in FIBO |
| `FunctionalEntity` | holding companies, banks, share issuers | FIBO EXMP |
| `Identifier` | LEI, registration id, RSSD, RTN, FDIC certificate, CIK, FIGI, FISN | FIBO EXMP; GLEIF LEI; EDGAR CIK; FDIC CERT and RSSD; FFIEC RSSD |
| `Ownership` | `DirectConsolidation` | FIBO EXMP; FFIEC NIC parent-child rows |
| `Security` | listed shares | FIBO equities examples |
| `FinancialStatement` | financial-statement figures | SEC EDGAR XBRL; FDIC BankFind financials |
| `Branch` | bank office or branch | FDIC BankFind locations |

Ownership and control show up as `owns`, `has_subsidiary`, `has_owning_entity`, and `has_owned_entity`. Identifiers use `identifies` / `identified_by`. When a GLEIF LEI matches a FIBO LEI, the GLEIF provenance is added to the same legal entity.

Joins for the regulatory slices:

- EDGAR CIK `0000831001` joins to Citigroup Inc. through ticker `C`, which the FIBO equities examples already attach to Citigroup common stock.
- FDIC certificate `7213` and RSSD `476810` join to the FIBO Citibank, N.A. identifiers.
- FFIEC RSSD `1951350`, `3375370`, and `476810` join to Citigroup Inc., Citicorp LLC, and Citibank, N.A. NIC parent-child rows become FIBO `owns` / `has_subsidiary` / `DirectConsolidation` links.

JSON-LD / Turtle export goes through `src/rdf/layer.js`. FIBO class and relationship IRIs are passed as `classIri` and `relIris`.
