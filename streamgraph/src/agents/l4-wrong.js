// STREAMGRAPH_L4=broken turns the plan-L4 additions into the wrong behaviour on purpose, so test/wrong-l4.test.js can
// prove a bad build fails: vector hits are not checked for `read` (and the ACL filter is dropped), vectors from a
// different embedding model are mixed into the index instead of refused and re-indexed, the graph-neighbourhood
// retrieval ignores ABAC and its node cap, and the local store is not used when OpenSearch is unavailable.
export const brokenL4 = () => process.env.STREAMGRAPH_L4 === 'broken';
