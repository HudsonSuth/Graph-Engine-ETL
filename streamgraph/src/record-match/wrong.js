// RECORD_MATCH_IMPL=wrong ignores exact identifier matches and makes
// survivorship keep the lowest-priority source.
// RECORD_MATCH_SCORE_IMPL=wrong builds the total from agreeing fields only,
// so missing and disagreeing fields do not change the score.
export const RECORD_MATCH_WRONG = () => process.env.RECORD_MATCH_IMPL === 'wrong';
export const RECORD_MATCH_SCORE_WRONG = () => process.env.RECORD_MATCH_SCORE_IMPL === 'wrong' || RECORD_MATCH_WRONG();
