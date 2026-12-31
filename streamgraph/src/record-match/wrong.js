// RECORD_MATCH_IMPL=wrong is the deliberately wrong matcher used by
// test/wrong-record-match.test.js. Exact identifier matches are ignored, and
// survivorship keeps the lowest-priority source instead of the configured winner.
export const RECORD_MATCH_WRONG = () => process.env.RECORD_MATCH_IMPL === 'wrong';
