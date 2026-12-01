// STREAMGRAPH_L3=broken turns the plan-L3 additions into the wrong behaviour on purpose, so test/wrong-l3.test.js can
// prove a bad build fails: maxVisits is ignored, JSONata `when` edges never match, a send_map fan-out sends only its
// first item, state updates skip the JSON Schema, an invalid agent.runs event is published instead of going to the
// DLQ, continuing a crashed thread starts it again from the input (so its tools run twice), and the web-search tool
// skips the export check.
export const brokenL3 = () => process.env.STREAMGRAPH_L3 === 'broken';
