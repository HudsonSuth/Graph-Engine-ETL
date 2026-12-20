# FIBO financial demo

A small offline graph for StreamGraph. It loads FIBO example individuals and a four-record GLEIF slice, maps them onto FIBO classes and relationships, and opens the result in Explore.

Retrieved **2026-12-20**.

| Source | What is bundled | URL | License |
| --- | --- | --- | --- |
| FIBO EXMP | Dow Jones Industrial Average companies, financial institution examples, equities examples, module metadata, MIT license text | https://github.com/edmcouncil/fibo/tree/master/EXMP | MIT |
| GLEIF | Citigroup Inc., Citicorp LLC, Citibank, National Association, Citifinancial Management Corporation, and Level 2 `IS_DIRECTLY_CONSOLIDATED_BY` links | https://api.gleif.org/api/v1/lei-records | CC0 1.0 |

OpenFIGI is not bundled. FIGI values that appear here come from the MIT FIBO equities examples, not from the OpenFIGI API. SEC EDGAR and FDIC BankFind were not needed for this first slice: the FIBO examples already carry LEI, RSSD, RTN, and registration identifiers, including Citibank's FDIC certificate number.

The existing registry demo (`explore/demos/registry-sanctions/`) already holds a separate GLEIF excerpt used for sanctions matching. This demo is the FIBO-aligned financial graph.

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
| `LegalEntity` | `fibo-be-le-lp:LegalEntity` and subtypes such as `ForProfitCorporation` | FIBO EXMP legal persons; GLEIF records that are not already identified in FIBO |
| `FunctionalEntity` | holding companies, banks, share issuers | FIBO EXMP |
| `Identifier` | LEI, registration id, RSSD, RTN, FIGI, FISN | FIBO EXMP; GLEIF LEI |
| `Ownership` | `DirectConsolidation` | FIBO EXMP |
| `Security` | listed shares | FIBO equities examples |

Ownership and control show up as `owns`, `has_subsidiary`, `has_owning_entity`, and `has_owned_entity`. Identifiers use `identifies` / `identified_by`. When a GLEIF LEI matches a FIBO LEI, the GLEIF provenance is added to the same legal entity.

JSON-LD / Turtle export goes through `src/rdf/layer.js`. FIBO class and relationship IRIs are passed as `classIri` and `relIris`.
