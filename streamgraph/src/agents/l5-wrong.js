// STREAMGRAPH_L5=broken turns the plan-L5 checks into the wrong behaviour on purpose, so test/wrong-l5.test.js can prove
// a bad build fails: any resume (MCP, test-as, any subject) stamps human:whsutherland; human: actors in model output
// are written as-is; an untrusted read wired to a write step passes validation; a tool outside the node's allowlist
// is run; and an MCP elicitation is answered "accept" without asking anyone.
export const brokenL5 = () => process.env.STREAMGRAPH_L5 === 'broken';
