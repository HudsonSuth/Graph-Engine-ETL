// STREAMGRAPH_SPARQL_IMPL=wrong turns the SPARQL read adapter into the wrong behaviour on purpose,
// so test/wrong-sparql.test.js proves a bad build fails: SPARQL updates are allowed through, and
// edge results swap from and to (direction is dropped).
export const brokenSparql = () => process.env.STREAMGRAPH_SPARQL_IMPL === 'wrong';
