// Source provenance (one of the two ideas taken from the 31-dataset hex-map demo): every record carries where it came
// from, and the graph sink stamps it on the nodes it writes, so a number on the map can be traced back to a source.
// LLM provenance is separate: the LLM steps put `_llm` inside the record data and provenanceProps() (src/llm/etl.js)
// stamps generated_by / trust_tier from it. Both can be present on one node.
//
// source_step / source_type / source_ref / source_vintage and last_ingested_at are the last writer: when two sources
// write the same node, those props show the record that arrived last. ingested_at is the first writer. The graph sink
// puts it on the create-only path, so a later upsert does not move it. Extending the other fields to a union of
// sources needs the sink to merge arrays; not done here.
//
// source_run is the same last-writer stamp, holding the pipeline run id (src/lineage.js). source_runs is the one
// union: the mapper appends each run id that upserts the row. provenance:false leaves all of these off.

/** SG_GEO_IMPL=wrong: DELIBERATELY WRONG (no provenance stamp, spatial_bin makes a rounded key instead of an H3 cell,
 *  rollup overwrites instead of accumulating) so test/wrong-geo-etl.test.js proves the geo suite catches a broken build. */
export const GEO_WRONG = () => process.env.SG_GEO_IMPL === 'wrong';

/** STREAMGRAPH_LINEAGE=wrong: DELIBERATELY WRONG (nodes are stamped with a run id that is not the run that wrote
 *  them, and a failed run is dropped). test/wrong-lineage.test.js requires the lineage suite to fail. */
export const LINEAGE_WRONG = () => process.env.STREAMGRAPH_LINEAGE === 'wrong';
const WRONG_RUN = 'not-this-run';

/** What one source record remembers about its origin. `at` is ingest time (UTC ISO). */
export function ingestOf(stepId, step, cfg = {}, now = new Date(), run = null) {
  const list = (v, sep = ', ') => (Array.isArray(v) ? v.join(sep) : v);
  const ref = cfg.url ?? cfg.path ?? cfg.table ?? list(cfg.topics) ?? cfg.folder ?? null;
  const ingest = {
    step: stepId,
    type: step?.type ?? null,
    ref: ref === null ? null : String(ref),
    vintage: cfg.vintage ?? null,
    at: now.toISOString(),
  };
  if (run) ingest.run = run;
  return ingest;
}

/**
 * ingest -> props the sink writes on every upsert (`props`) and props written only when the row is created
 * (`onCreate`, which is `ingested_at`). Empty when the record has no origin (a preview event, `provenance: false`,
 * or SG_GEO_IMPL=wrong). Explicit mapping props are applied by the mapper on top of `props`, and win.
 */
export function ingestStamp(ingest) {
  if (GEO_WRONG() || !ingest || !ingest.step) return { props: {}, onCreate: {} };
  const props = { source_step: ingest.step, source_type: ingest.type ?? null, last_ingested_at: ingest.at };
  if (ingest.ref != null) props.source_ref = ingest.ref;
  if (ingest.vintage != null) props.source_vintage = ingest.vintage;
  if (ingest.run) props.source_run = LINEAGE_WRONG() ? WRONG_RUN : ingest.run;
  const onCreate = ingest.at != null ? { ingested_at: ingest.at } : {};
  return { props, onCreate };
}
