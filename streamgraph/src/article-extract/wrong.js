// STREAMGRAPH_ARTICLE_EXTRACT=broken is the deliberately wrong build proved by
// test/wrong-article-extract.test.js. It promotes before Accept, drops the untrusted
// stamps, lets a non-human accept, calls a remote model without an export opt-in,
// trusts client-supplied text, auto-accepts ER proposals, and keeps off-vocabulary types.
export const brokenArticleExtract = () => process.env.STREAMGRAPH_ARTICLE_EXTRACT === 'broken';
