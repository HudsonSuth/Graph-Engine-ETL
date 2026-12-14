// DELIBERATELY WRONG L8 implementation switch (plan §16, A8.1–A8.5).
// When STREAMGRAPH_L8=broken the sandbox runs on the host, leaves network on,
// and skips the exec approval interrupt. The suite must fail in that mode.
export const brokenL8 = () => process.env.STREAMGRAPH_L8 === 'broken';
