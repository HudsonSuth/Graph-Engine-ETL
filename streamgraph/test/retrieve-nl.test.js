// Natural-language graph retrieval: keyword terms, ranked seeds, masked values, caps, ABAC and message order.
import test from 'node:test';
import assert from 'node:assert/strict';
import { HumanMessage, SystemMessage } from '@langchain/core/messages';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { graphNeighbourhood } from '../src/agents/rag.js';
import { extractTerms, labelMatches, rankCandidates, scoreNode, stemWord } from '../src/agents/retrieve-query.js';
import { nodeKey, pickLabel } from '../src/agents/neo4j-read.js';
import { runAgentFlow, messageText } from '../src/agents/compiler.js';
import { validateFlow } from '../src/flow.js';
import { stripThink, thinkForCall } from '../src/llm/fallbacks.js';
import { buildOptions } from '../src/llm/registry.js';
import { McpChatModel } from '../src/llm/mcp-chat-model.js';
import { QA_FLOW, SYSTEM, chooseOllamaChat } from '../demo/qa/run.mjs';

const textOf = hits => (hits || []).map(h => (typeof h === 'string' ? h : h.text)).join('\n');
const roleOf = m => (typeof m._getType === 'function' ? m._getType() : m.type);

function access() {
  const graph = new GraphStore(), policy = new PolicyStore(), engine = new AbacEngine(policy);
  return { graph, policy, engine, owner: engine.subject('owner'), analyst: engine.subject('analyst') };
}

test('extractTerms lowercases, drops stopwords and punctuation, and keeps phrases and identifiers', () => {
  assert.deepEqual(extractTerms('Which component notes mention StreamGraph?'), ['component', 'notes', 'mention', 'streamgraph']);
  assert.deepEqual(extractTerms('What is "Hampton Roads"?'), ['hampton roads']);
  assert.ok(extractTerms('show me anon-abc123 now').includes('anon-abc123'));
  assert.deepEqual(extractTerms('the a of'), []);
  assert.equal(stemWord('notes'), 'note');
  assert.deepEqual(extractTerms('the notes', { stem: true }), ['note']);
});

test('rankCandidates prefers name and text over metadata and breaks ties by key', () => {
  const bundle = { id: 'Note:bundle', label: 'Note', key: 'bundle', props: { name: 'Bundle', iri: 'http://streamgraph.local/Bundle' } };
  const comp = { id: 'Note:comp', label: 'Note', key: 'comp', props: { name: 'StreamGraph', text: 'component notes' } };
  const ranked = rankCandidates([bundle, comp], ['streamgraph']);
  assert.deepEqual(ranked.map(r => r.node.key), ['comp']);
  const a = { id: 'Note:a', label: 'Note', key: 'a', props: { name: 'alpha' } };
  const b = { id: 'Note:b', label: 'Note', key: 'b', props: { name: 'alpha' } };
  assert.equal(rankCandidates([b, a], ['alpha'])[0].node.key, 'a');
  const boosted = rankCandidates([a, b], ['alpha'], { bonus: new Map([['Note:b', 1]]) });
  assert.equal(boosted[0].node.key, 'b');
  assert.equal(boosted.find(r => r.node.key === 'a').score < boosted[0].score, true);
});

test('natural-language graph query finds keyword hits', async () => {
  const graph = new GraphStore();
  graph.upsertNode('Note:bundle', 'Note', 'bundle', { name: 'Bundle', iri: 'http://streamgraph.local/Bundle' });
  graph.upsertNode('Note:comp', 'Note', 'comp', { name: 'StreamGraph', text: 'component notes' });
  graph.upsertNode('Source:readme', 'Source', 'readme', { name: 'Readme', text: 'cited source' });
  graph.upsertEdge('DERIVED_FROM', 'Note:comp', 'Source:readme', { source: 'wiki/readme.md' });
  const r = await graphNeighbourhood({ graph, q: 'Which component notes mention StreamGraph?' });
  assert.ok(r.nodes >= 1);
  const body = textOf(r.hits);
  assert.match(body, /StreamGraph/);
  assert.match(body, /type: Note/);
  assert.match(body, /key: comp/);
  assert.match(body, /DERIVED_FROM/);
  assert.match(body, /wiki\/readme\.md/);
  // "notes" stems to the Note label, so the bundle note is a hit too. Its iri is metadata and is not why it ranked.
  assert.match(body, /key: comp/);
});

test('metadata properties do not outrank name and text', async () => {
  const graph = new GraphStore();
  graph.upsertNode('Note:bundle', 'Note', 'bundle', { name: 'Bundle', iri: 'http://streamgraph.local/Bundle', source: 'streamgraph.local', vault: 'streamgraph' });
  graph.upsertNode('Note:comp', 'Note', 'comp', { name: 'StreamGraph', text: 'component notes' });
  const r = await graphNeighbourhood({ graph, q: 'StreamGraph' });
  assert.equal(r.nodes, 1);
  assert.match(r.hits[0].text, /StreamGraph/);
  assert.doesNotMatch(textOf(r.hits), /streamgraph\.local/);
});

test('substring match is still available and keeps row order', async () => {
  const graph = new GraphStore();
  graph.upsertNode('Note:bundle', 'Note', 'bundle', { name: 'Bundle', iri: 'http://streamgraph.local/Bundle' });
  graph.upsertNode('Note:comp', 'Note', 'comp', { name: 'StreamGraph', text: 'component notes' });
  const r = await graphNeighbourhood({ graph, q: 'StreamGraph', config: { match: 'substring', seeds: 2 } });
  assert.ok(r.nodes >= 2);
  assert.match(r.hits[0].text, /streamgraph\.local/);
});

test('an unreadable seed or neighbour is never returned', async () => {
  const { graph, policy, engine, owner, analyst } = access();
  graph.upsertNode('Note:n', 'Note', 'n', { text: 'anchorword' });
  graph.upsertNode('Secret:s', 'Secret', 's', { text: 'secret-phrase-99' });
  graph.upsertNode('Note:beyond', 'Note', 'beyond', { text: 'beyond-secret-marker' });
  graph.upsertEdge('HAS', 'Note:n', 'Secret:s');
  graph.upsertEdge('HAS', 'Secret:s', 'Note:beyond');
  policy.register(graph.schema());
  policy.setField('Note', 'text', 'low');
  policy.setField('Secret', 'text', 'low');
  policy.setEntity('Secret', { tags: ['pii'], classification: 2 });
  const hiddenSeed = await graphNeighbourhood({ graph, engine, subject: analyst, q: 'secret-phrase-99', config: { hops: 2 } });
  assert.equal(hiddenSeed.nodes, 0);
  assert.equal(textOf(hiddenSeed.hits), '');
  const walked = await graphNeighbourhood({ graph, engine, subject: analyst, q: 'anchorword', config: { hops: 2, maxNodes: 25 } });
  const analystText = textOf(walked.hits);
  assert.match(analystText, /anchorword/);
  assert.doesNotMatch(analystText, /secret-phrase-99|beyond-secret-marker|Secret/);
  const ownerText = textOf((await graphNeighbourhood({ graph, engine, subject: owner, q: 'anchorword', config: { hops: 2, maxNodes: 25 } })).hits);
  assert.match(ownerText, /secret-phrase-99/);
  assert.match(ownerText, /beyond-secret-marker/);
});

test('masked values are shown as [hidden]', async () => {
  const { graph, policy, engine, analyst, owner } = access();
  graph.upsertNode('Note:a', 'Note', 'a', { text: 'visible-token', secret: 'real-secret-value' });
  policy.register(graph.schema());
  policy.setField('Note', 'text', 'low');
  policy.setField('Note', 'secret', 'high');
  const asAnalyst = textOf((await graphNeighbourhood({ graph, engine, subject: analyst, q: 'visible-token' })).hits);
  assert.match(asAnalyst, /\[hidden\]/);
  assert.match(asAnalyst, /visible-token/);
  assert.doesNotMatch(asAnalyst, /real-secret-value/);
  const asOwner = textOf((await graphNeighbourhood({ graph, engine, subject: owner, q: 'visible-token' })).hits);
  assert.match(asOwner, /real-secret-value/);
});

test('graph neighbourhood keeps the node cap and the hop cap', async () => {
  const { graph, policy, engine, owner } = access();
  graph.upsertNode('Hub:h', 'Hub', 'h', { text: 'hubword' });
  for (let i = 0; i < 30; i++) { graph.upsertNode(`Leaf:${i}`, 'Leaf', String(i), { text: `leaf ${i}` }); graph.upsertEdge('HAS', 'Hub:h', `Leaf:${i}`); }
  policy.register(graph.schema());
  policy.setField('Hub', 'text', 'low');
  policy.setField('Leaf', 'text', 'low');
  const r = await graphNeighbourhood({ graph, engine, subject: owner, q: 'hubword', config: { maxNodes: 5, hops: 9 } });
  assert.equal(r.nodes, 5);
  assert.equal(r.hops, 3);
  assert.equal(r.capped, true);
  const cut = await graphNeighbourhood({ graph, engine, subject: owner, q: 'hubword', config: { hops: 3, maxEstMs: 1e-9 } });
  assert.equal(cut.hops, 1);
  assert.equal(cut.capped, true);
  const big = await graphNeighbourhood({ graph, engine, subject: owner, q: 'hubword', config: { maxNodes: 100000, hops: 1 } });
  assert.ok(big.nodes <= 200);
});

test('config.query replaces the question', async () => {
  let seen = null;
  const flow = { name: 't', nodes: [{ id: 'retrieve', type: 'retrieve', config: { query: "'anchorword'" } }, { id: 'model', type: 'model' }], edges: [{ from: 'retrieve', to: 'model' }] };
  const model = { bindTools() { return this; }, invoke: async () => ({ content: 'ok', tool_calls: [] }) };
  const r = await runAgentFlow({ flow, ctx: { model, retrieve: async q => { seen = q; return []; } }, input: 'totally unrelated question', threadId: 'q-override' });
  assert.equal(r.status, 'completed');
  assert.equal(seen, 'anchorword');
});

test('retrieved context is placed before the user message', async () => {
  const seen = [];
  const model = { bindTools() { return this; }, invoke: async msgs => { seen.push(msgs); return { content: 'answer', tool_calls: [] }; } };
  const graphFlow = { name: 't', nodes: [{ id: 'retrieve', type: 'retrieve', config: { mode: 'graph', cite: true } }, { id: 'model', type: 'model' }], edges: [{ from: 'retrieve', to: 'model' }] };
  await runAgentFlow({
    flow: graphFlow, threadId: 'order-graph', ctx: { model, retrieve: async () => [{ text: 'ctx-body', entity: 'Note', source: 'graph:Note:a' }] },
    input: [new SystemMessage('Be brief.'), new HumanMessage('What is streamgraph?')],
  });
  const qaSeen = [];
  const qaModel = { bindTools() { return this; }, invoke: async msgs => { qaSeen.push(msgs); return { content: 'answer', tool_calls: [] }; } };
  await runAgentFlow({
    flow: QA_FLOW, threadId: 'order-qa', ctx: { model: qaModel, retrieve: async () => [{ text: 'qa-ctx-token', entity: 'WikiPage', source: 'wiki/maritime-kb/README.md' }] },
    input: [new SystemMessage(SYSTEM), new HumanMessage('Which ports are in the maritime demo pack?')],
  });
  for (const [msgs, token] of [[seen[0], 'ctx-body'], [qaSeen[0], 'qa-ctx-token']]) {
    const roles = msgs.map(roleOf);
    const humanAt = roles.lastIndexOf('human');
    assert.ok(humanAt > 0, roles.join(','));
    assert.ok(roles.slice(humanAt + 1).every(r => r !== 'system'), roles.join(','));
    const ctxAt = msgs.findIndex(m => messageText(m).includes(token));
    assert.ok(ctxAt >= 0 && ctxAt < humanAt, `${token} at ${ctxAt}, human at ${humanAt}`);
    assert.equal(roles[0], 'system');
  }
  assert.match(messageText(seen[0][0]), /not in the retrieved graph/);
  assert.match(messageText(seen[0][0]), /\[graph:Note:a\]/);
  assert.match(qaSeen[0].map(messageText).join('\n'), /Cite every fact/);
});

test('a Neo4j password in a flow is rejected and not echoed', () => {
  const errs = validateFlow({ name: 'x', nodes: [{ id: 'r', type: 'retrieve', config: { source: 'neo4j', neo4j: { password: 'super-secret-value' } } }, { id: 'model', type: 'model' }], edges: [] });
  assert.ok(errs.some(e => /password/i.test(e)));
  assert.ok(!errs.some(e => /super-secret-value/.test(e)));
  assert.ok(validateFlow({ name: 'x', nodes: [{ id: 'r', type: 'retrieve', config: { mode: 'graph', maxNodes: 1000 } }, { id: 'model', type: 'model' }], edges: [] }).some(e => /maxNodes/.test(e)));
});

test('a stemmed term matches a whole label and not a longer label that contains it', () => {
  assert.equal(labelMatches('Vessel', 'vessel', true), true);
  assert.equal(labelMatches('Vessels', 'vessel', true), true);
  assert.equal(labelMatches('Note', 'notes', true), true);
  assert.equal(labelMatches('SgNlNote', 'note', true), false);
  assert.equal(labelMatches('SgNlNote', 'notes', true), false);
  assert.ok(scoreNode({ id: 'Vessel:eva', label: 'Vessel', key: 'eva', props: { name: 'ABML EVA' } }, ['vessel'], { stem: true }) > 0);
  assert.equal(scoreNode({ id: 'SgNlNote:beyond', label: 'SgNlNote', key: 'beyond', props: { name: 'Beyond', text: 'beyond-the-secret' } }, ['note', 'component', 'streamgraph'], { stem: true }), 0);
});

test('plural keywords match singular labels by default', async () => {
  const graph = new GraphStore();
  graph.upsertNode('Vessel:eva', 'Vessel', 'eva', { name: 'ABML EVA' });
  graph.upsertNode('Table:orders', 'Table', 'orders', { name: 'Orders' });
  graph.upsertNode('Customer:ada', 'Customer', 'ada', { name: 'Ada' });
  const vessels = textOf((await graphNeighbourhood({ graph, q: 'Which vessels are in the graph?' })).hits);
  assert.match(vessels, /type: Vessel/);
  assert.match(vessels, /ABML EVA/);
  assert.match(textOf((await graphNeighbourhood({ graph, q: 'tables' })).hits), /type: Table/);
  assert.match(textOf((await graphNeighbourhood({ graph, q: 'customers' })).hits), /type: Customer/);
});

test('config.stem false keeps a plural from matching the singular label', async () => {
  const graph = new GraphStore();
  graph.upsertNode('Vessel:eva', 'Vessel', 'eva', { name: 'ABML EVA' });
  const off = await graphNeighbourhood({ graph, q: 'vessels', config: { stem: false } });
  assert.equal(off.nodes, 0);
  const on = await graphNeighbourhood({ graph, q: 'vessels', config: { match: 'substring', seeds: 1 } });
  assert.equal(on.nodes, 0);
});

test('pickLabel prefers a domain label over Concept', () => {
  assert.equal(pickLabel(['Concept', 'Vessel']), 'Vessel');
  assert.equal(pickLabel(['Vessel', 'Concept']), 'Vessel');
  assert.equal(pickLabel(['Entity', 'Resource', 'Customer']), 'Customer');
  assert.equal(pickLabel(['StreamGraph', 'Resource', 'Vessel']), 'Vessel');
  assert.equal(pickLabel(['Concept']), 'Concept');
  assert.equal(pickLabel(['Entity', 'Node']), 'Entity');
  assert.equal(pickLabel([]), 'Node');
});

test('node keys fall back through title, resource and heading', () => {
  assert.equal(nodeKey({ _key: 'k', name: 'n', title: 't' }, 'id'), 'k');
  assert.equal(nodeKey({ key: 'k2', name: 'n' }, 'id'), 'k2');
  assert.equal(nodeKey({ name: 'Named', title: 'Title' }, 'id'), 'Named');
  assert.equal(nodeKey({ title: 'ABML EVA' }, 'id'), 'ABML EVA');
  assert.equal(nodeKey({ resource: 'demo/maritime/vessels.csv' }, 'id'), 'demo/maritime/vessels.csv');
  assert.equal(nodeKey({ heading: 'Fleet' }, 'id'), 'Fleet');
  assert.equal(nodeKey({}, 'element-1'), 'element-1');
});

test('provenance stays reachable at the default hop count', async () => {
  const graph = new GraphStore();
  graph.upsertNode('Index:v', 'Index', 'vessels', { name: 'Vessels' });
  graph.upsertNode('Vessel:eva', 'Vessel', 'eva', { name: 'ABML EVA' });
  graph.upsertNode('Source:vessels', 'Source', 'demo/maritime/vessels.csv', { resource: 'demo/maritime/vessels.csv' });
  graph.upsertNode('Source:positions', 'Source', 'demo/maritime/positions.csv', { resource: 'demo/maritime/positions.csv' });
  graph.upsertNode('Port:norfolk', 'Port', 'norfolk', { name: 'Norfolk' });
  graph.upsertEdge('LINKS_TO', 'Index:v', 'Vessel:eva');
  graph.upsertEdge('DERIVES_FROM', 'Vessel:eva', 'Source:vessels');
  graph.upsertEdge('DERIVED_FROM', 'Vessel:eva', 'Source:positions');
  graph.upsertEdge('LINKS_TO', 'Vessel:eva', 'Port:norfolk');
  const r = await graphNeighbourhood({ graph, q: 'vessels', config: { seeds: 1 } });
  assert.equal(r.hops, 1);
  const body = textOf(r.hits);
  assert.match(body, /ABML EVA/);
  assert.match(body, /demo\/maritime\/vessels\.csv/);
  assert.match(body, /demo\/maritime\/positions\.csv/);
  assert.match(body, /DERIVES_FROM/);
  assert.match(body, /DERIVED_FROM/);
  assert.doesNotMatch(body, /Norfolk/);
});

test('agent answers drop thinking text unless think is on', async () => {
  assert.equal(stripThink('<think>hidden reasoning</think>the count is 2'), 'the count is 2');
  assert.equal(stripThink('Hmm, draft {"n": 1}\n</think>\n\nthe count is 2'), 'the count is 2');
  assert.equal(stripThink('<think>only thinking'), '');
  assert.equal(thinkForCall({ node: { type: 'model', config: {} }, agentAnswer: true }), false);
  assert.equal(thinkForCall({ node: { type: 'model', config: { think: true } }, agentAnswer: true }), true);
  assert.equal(thinkForCall({ entry: { think: true }, agentAnswer: true }), true);
  assert.equal(buildOptions({ provider: 'ollama', model: 'qwen3:8b', options: { think: false } }).options.think, false);

  const seen = [];
  const model = {
    bindTools() { return this; },
    invoke: async (_msgs, opts) => { seen.push(opts); return { content: '<think>hidden reasoning</think>the count is 2', tool_calls: [] }; },
  };
  const flow = { name: 't', nodes: [{ id: 'retrieve', type: 'retrieve', config: { mode: 'graph' } }, { id: 'model', type: 'model' }], edges: [{ from: 'retrieve', to: 'model' }] };
  const r = await runAgentFlow({ flow, threadId: 'think-off', ctx: { model, retrieve: async () => [] }, input: 'How many vessels?' });
  assert.equal(r.status, 'completed');
  const answer = r.messages.map(messageText).join('\n');
  assert.match(answer, /the count is 2/);
  assert.doesNotMatch(answer, /hidden reasoning|<think>/);
  assert.equal(seen.at(-1).think, false);

  const kept = [];
  const thinking = {
    bindTools() { return this; },
    invoke: async (_msgs, opts) => { kept.push(opts); return { content: '<think>keep me</think>answer', tool_calls: [] }; },
  };
  const on = {
    name: 't',
    nodes: [{ id: 'retrieve', type: 'retrieve', config: { mode: 'graph' } }, { id: 'model', type: 'model', config: { think: true } }],
    edges: [{ from: 'retrieve', to: 'model' }],
  };
  const r2 = await runAgentFlow({ flow: on, threadId: 'think-on', ctx: { model: thinking, retrieve: async () => [] }, input: 'hi' });
  assert.equal(kept.at(-1).think, true);
  assert.match(r2.messages.map(messageText).join('\n'), /<think>keep me<\/think>answer/);

  let sent = null;
  const client = {
    callTool: async ({ arguments: args }) => {
      sent = args;
      return { structuredContent: { message: { content: '<think>secret</think>ok' } } };
    },
  };
  const mcp = new McpChatModel({ client, model: 'qwen3:8b' });
  await mcp.invoke('hi', { think: false });
  assert.equal(sent.think, false);
  assert.equal(sent.model, 'qwen3:8b');
});

test('demo:qa prefers the configured chat model and logs a fallback', () => {
  const tags = ['tiny:latest', 'llama3.1:8b', 'nomic-embed-text'];
  assert.equal(chooseOllamaChat({ tags, requested: 'tiny:latest', configured: 'llama3.1:8b' }).tag, 'tiny:latest');
  assert.equal(chooseOllamaChat({ tags, configured: 'llama3.1:8b' }).tag, 'llama3.1:8b');
  assert.match(chooseOllamaChat({ tags, configured: 'llama3.1:8b' }).reason, /configured default/);
  const fallback = chooseOllamaChat({ tags: ['tiny:latest', 'nomic-embed-text'], configured: 'llama3.1:8b' });
  assert.equal(fallback.tag, 'tiny:latest');
  assert.match(fallback.warning, /llama3\.1:8b/);
  assert.match(fallback.warning, /tiny:latest/);
  const qwen = chooseOllamaChat({ tags: ['llama3.2:3b', 'qwen3:8b', 'tiny:latest'], configured: 'llama3.1:8b' });
  assert.equal(qwen.tag, 'qwen3:8b');
  assert.match(qwen.reason, /qwen3:8b/);
  const faster = chooseOllamaChat({ tags: ['tiny:latest', 'llama3.2:3b'], configured: 'llama3.1:8b' });
  assert.equal(faster.tag, 'llama3.2:3b');
  assert.match(faster.reason, /faster fallback/);
  assert.match(chooseOllamaChat({ tags, requested: 'missing:1' }).error, /missing:1/);
});
