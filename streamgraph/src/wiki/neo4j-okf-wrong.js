// WIKI_NEO4J_IMPL=wrong is the deliberately bad wiki Neo4j sync:
// it skips read, sync-out and export checks and sends raw note text.
// test/wrong-wiki-neo4j.test.js proves the real suite fails when this is on.
export const brokenNeo4j = () => process.env.WIKI_NEO4J_IMPL === 'wrong';
