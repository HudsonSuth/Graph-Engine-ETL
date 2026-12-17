// POST /api/explore/nl-cypher. The Explore ABAC boundary still filters the JSON afterwards.
import neo4j from 'neo4j-driver';
import { als } from './access.js';
import { answerNlCypher } from '../../src/nl-cypher.js';
import { scrubPassword, readNeo4jRetrieveConfig } from '../../src/agents/neo4j-read.js';
import { policyFor } from '../../src/markings.js';

function subjectOf(ex) {
  const engine = ex.studio?.engine || null;
  const store = als.getStore();
  if (store?.who?.subject) return store.who.subject;
  if (engine && store?.subjectId) return engine.subject(store.subjectId);
  return null;
}

async function neo4jDriver(ex) {
  if (ex.nlCypherDriver) return { driver: ex.nlCypherDriver, owned: false };
  const cfg = ex.config?.nlCypher?.neo4j;
  if (!cfg?.enabled) return { driver: null, owned: false };
  let password = '';
  try {
    const c = readNeo4jRetrieveConfig(cfg, process.env);
    password = c.password;
    const driver = neo4j.driver(c.uri, neo4j.auth.basic(c.user, c.password), { connectionTimeout: 5000, disableLosslessIntegers: true });
    return { driver, owned: true, database: c.database };
  } catch (e) {
    scrubPassword(e, password);
    return { driver: null, owned: false, warning: 'Neo4j is not available; the built-in graph was used.' };
  }
}

export async function handleNlCypher(ex, body = {}) {
  const graph = ex?.app?.graph;
  if (!graph?.nodes) return { status: 400, body: { error: 'Natural-language Cypher needs the graph store.', code: 'no_graph', validated: false } };
  const { driver, owned, database, warning } = await neo4jDriver(ex);
  try {
    const markings = policyFor(graph, ex.config?.markings ? { flow: { markings: ex.config.markings }, clearance: ex.config.markings.clearance } : null);
    const harness = ex.nlCypherModel ? null : (ex.wiki?.llm?.harness || ex.app?.llmContext?.()?.harness || ex.studio?.llm || null);
    const result = await answerNlCypher({
      question: body?.question,
      graph,
      model: ex.nlCypherModel || null,
      harness,
      modelName: typeof body?.model === 'string' ? body.model : null,
      subject: subjectOf(ex),
      engine: ex.studio?.engine || null,
      markings,
      neo4j: driver,
      database: database || 'neo4j',
      exportOptIn: body?.exportOptIn === true,
    });
    if (warning) result.warnings = [...(result.warnings || []), warning];
    return { status: 200, body: result };
  } catch (e) {
    return {
      status: e.status || 422,
      body: { error: e.message, code: e.code || 'rejected', cypher: e.cypher ?? null, params: e.params ?? null, validated: false },
    };
  } finally {
    if (owned) await driver.close?.().catch(() => {});
  }
}
