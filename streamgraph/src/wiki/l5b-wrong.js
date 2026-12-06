// STREAMGRAPH_L5B=broken turns the plan-L5b checks into the wrong behaviour on purpose, so test/wrong-l5b.test.js
// can prove a bad build fails: candidates are written into the rules slice (not <slug>#llm) and into the markdown
// files, a human: accept is not required, and off-vocabulary / unevidenced / human: claims are kept.
export const brokenL5b = () => process.env.STREAMGRAPH_L5B === 'broken';
export const EXTRACTOR = 'grokbot/wiki-extractor';
