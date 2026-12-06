// Source provenance (one of the two ideas taken from the 31-dataset hex-map demo): every record carries where it came
// from, and the graph sink stamps it on the nodes it writes, so a number on the map can be traced back to a source.
// LLM provenance is separate: the LLM steps put `_llm` inside the record data and provenanceProps() (src/llm/etl.js)
// stamps generated_by / trust_tier from it. Both can be present on one node.
//
// The stamp is the last writer: when two sources write the same node, the props show the record that arrived last.
// Extending that to a union of sources needs the sink to merge arrays; not done here.

/** SG_GEO_IMPL=wrong: DELIBERATELY WRONG (no provenance stamp, spatial_bin makes a rounded key instead of an H3 cell,
 *  rollup overwrites instead of accumulating) so test/wrong-geo-etl.test.js proves the geo suite catches a broken build. */
export const GEO_WRONG = () => process.env.SG_GEO_IMPL === 'wrong';

/** What one source record remembers about its origin. `at` is ingest time (UTC ISO). */
export function ingestOf(stepId, step, cfg = {}, now = new Date()) {
  const list = (v, sep = ', ') => (Array.isArray(v) ? v.join(sep) : v);
  const ref = cfg.url ?? cfg.path ?? cfg.table ?? list(cfg.topics) ?? cfg.folder ?? null;
  return {
    step: stepId,
    type: step?.type ?? null,
    ref: ref === null ? null : String(ref),
    vintage: cfg.vintage ?? null,
    at: now.toISOString(),
  };
}

/** ingest -> node/edge props the sink writes. Empty when the record has no origin (e.g. a preview event). */
export function ingestProps(ingest) {
  if (GEO_WRONG() || !ingest || !ingest.step) return {};
  const out = { source_step: ingest.step, source_type: ingest.type ?? null, ingested_at: ingest.at };
  if (ingest.ref != null) out.source_ref = ingest.ref;
  if (ingest.vintage != null) out.source_vintage = ingest.vintage;
  return out;
}
