// STREAMGRAPH_L7=broken is the deliberately wrong L7 build (plan A7.1–A7.4).
// The supervisor ignores the handoff limit, memory is not scoped to the subject,
// a subgraph gets a fresh RunGuard so crew-wide hard stops do not apply, and
// memory_write also writes into the wiki / graph (D6 / A7.4 must catch it).
export const brokenL7 = () => process.env.STREAMGRAPH_L7 === 'broken';
