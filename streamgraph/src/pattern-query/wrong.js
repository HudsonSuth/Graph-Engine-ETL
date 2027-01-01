// PATTERN_QUERY_IMPL=wrong treats OR as AND and ignores a variable-length upper bound
// (it walks to the hop cap). The pattern-query suite must fail in that mode.
export const PATTERN_QUERY_WRONG = () => process.env.PATTERN_QUERY_IMPL === 'wrong';
