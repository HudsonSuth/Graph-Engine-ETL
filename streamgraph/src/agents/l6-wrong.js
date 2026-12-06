// STREAMGRAPH_L6=broken is the deliberately wrong L6 build (plan A6.1–A6.4).
// It loads tools that are not on the allowlist, skips the UNTRUSTED banner and size cap,
// still offers write tools when allowWrites is false, and hides the outbound agent_run MCP tool.
export const brokenL6 = () => process.env.STREAMGRAPH_L6 === 'broken';
