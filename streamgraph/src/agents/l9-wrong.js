// Wrong L9 build (STREAMGRAPH_L9=broken): the code-review client posts without a
// human:whsutherland approval and exposes merge / approve-PR methods that must not exist (D8/D11).
export function brokenL9() {
  return process.env.STREAMGRAPH_L9 === 'broken';
}
