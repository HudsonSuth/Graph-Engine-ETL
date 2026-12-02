#!/usr/bin/env node
// Document Q&A (phase L4 demo, plan §10/§16): demo/wiki (app docs and the maritime knowledge base), the maritime pack
// README, and one restricted incident report -> loader bridge (src/agents/loaders.js) -> local vector store
// (node:sqlite, SgLocalVectorStore) -> an agent flow retrieve(hybrid, cite) -> model that answers with sources.
//
//   npm run demo:qa                                         local Ollama (D2): a chat model and nomic-embed-text
//   npm run demo:qa -- --fake                               deterministic fake models (CI, no network)
//   npm run demo:qa -- --as analyst                         the analyst cannot retrieve the IncidentReport
//   npm run demo:qa -- --question "Which ports are in the maritime demo pack?"
//   options: --data <dir>  --json <file>  --ollama-url <url>  --ollama-model <tag>  --embed-model <tag>  --quiet
//
// The store lives in <data>/qa-vectors.db and records the embedding model. When you run with a different embedding
// model, the stored chunks are re-embedded first (re-index, A4.3); vectors from two models are never mixed.
// Answers are model output: shown as generated and unverified (D4).
import { join, resolve, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { HumanMessage, SystemMessage } from '@langchain/core/messages';
import { PolicyStore } from '../../src/abac/policy.js';
import { AbacEngine } from '../../src/abac/engine.js';
import { createHarness, OLLAMA_URL } from '../../src/llm/index.js';
import { isLoopback } from '../../src/llm/config.js';
import { runAgentFlow, messageText } from '../../src/agents/compiler.js';
import { makeStoreRetrieve } from '../../src/agents/rag.js';
import { loadFolder } from '../../src/agents/loaders.js';
import { SgLocalVectorStore } from '../../src/search/vector-store.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, '..');
export const QA_FLOW = {
  name: 'doc-qa', kind: 'agent',
  nodes: [{ id: 'retrieve', type: 'retrieve', config: { mode: 'hybrid', cite: true } }, { id: 'model', type: 'model' }],
  edges: [{ from: 'retrieve', to: 'model' }],
};
export const QUESTIONS = [
  'Which ports are in the maritime demo pack?',
  'What happened in the Hampton Roads incident on 1 January 2018?',
];
export const SYSTEM = 'Answer the question using only the retrieved context. Cite every fact with its source in square brackets, '
  + 'for example [wiki/maritime-kb/README.md]. If the context does not answer the question, say you do not know.';
export const CORPUS = [
  { folder: join(ROOT, 'wiki'), prefix: 'wiki', label: 'WikiPage' },
  { folder: join(ROOT, 'maritime'), prefix: 'maritime', label: 'MaritimeDoc', include: /\.md$/i },
  { folder: join(HERE, 'restricted'), prefix: 'restricted', label: 'IncidentReport' },
];

function installedTag(tags, want) {
  if (!want) return null;
  if (tags.includes(want)) return want;
  if (tags.includes(`${want}:latest`)) return `${want}:latest`;
  return null;
}

/** Installed tags tried when the configured chat model is absent. qwen3:8b is the default; llama3.2:3b is the faster fallback. */
export const LOCAL_CHAT_PREFERENCE = ['qwen3:8b', 'llama3.2:3b'];

/**
 * Pick the Ollama chat tag. `--ollama-model` wins. Otherwise the configured default (models.json defaults.chat,
 * otherwise local-llama's tag) wins when it is installed. Then qwen3:8b, then llama3.2:3b, then the first other
 * chat tag. The caller logs that choice.
 */
export function chooseOllamaChat({ tags = [], requested, configured } = {}) {
  const chat = tags.filter(t => !/embed/i.test(t));
  if (requested) {
    const tag = installedTag(tags, requested);
    if (!tag) return { error: `Ollama has no chat model named ${requested}. Pull it first, for example: ollama pull ${requested}` };
    return { tag, reason: '--ollama-model' };
  }
  const preferred = installedTag(tags, configured);
  if (preferred) return { tag: preferred, reason: `configured default${configured ? ` (${configured})` : ''}` };
  for (const want of LOCAL_CHAT_PREFERENCE) {
    const tag = installedTag(tags, want);
    if (!tag) continue;
    const warning = configured
      ? `configured chat model "${configured}" is not installed; using "${tag}". Pass --ollama-model or pull ${configured}.`
      : `no configured chat model; using "${tag}". Pass --ollama-model to choose one.`;
    const reason = want === 'qwen3:8b' ? 'default local model qwen3:8b' : 'faster fallback llama3.2:3b';
    return { tag, reason, warning };
  }
  if (!chat.length) return { error: 'Ollama has no chat model. Pull one first, for example: ollama pull qwen3:8b (llama3.2:3b is the faster fallback)' };
  const warning = configured
    ? `configured chat model "${configured}" is not installed; using "${chat[0]}". Pass --ollama-model or pull ${configured}.`
    : `no configured chat model; using "${chat[0]}". Pass --ollama-model to choose one.`;
  return { tag: chat[0], reason: 'first installed chat model', warning };
}

async function ollamaTags(url) {
  try {
    const r = await fetch(new URL('/api/tags', url), { signal: AbortSignal.timeout(5000) });
    return (await r.json()).models?.map(m => m.name) || [];
  } catch {
    throw Object.assign(new Error(`default model unreachable: Ollama did not answer at ${url}. Start it (ollama serve), pass --ollama-url, or use --fake. No other model was tried.`), { code: 'unreachable' });
  }
}

async function pickEmbed(url, tags, want) {
  const list = tags.filter(t => /embed/i.test(t));
  const tag = want ? installedTag(tags, want) : list[0];
  if (!tag) throw new Error(`Ollama at ${url} has no embedding model${want ? ` named ${want}` : ''}. Pull one first, for example: ollama pull nomic-embed-text`);
  return tag;
}

export async function runQa(o = {}) {
  const log = o.quiet ? () => {} : (o.log || console.log);
  const dataDir = resolve(o.data || join(tmpdir(), 'streamgraph-qa'));
  mkdirSync(dataDir, { recursive: true });
  const policy = new PolicyStore(), engine = new AbacEngine(policy);
  const as = o.as || 'owner', subject = engine.subject(as);
  if (!subject) throw new Error(`There is no user "${as}" (try owner or analyst).`);
  for (const c of CORPUS) {
    policy.register({ nodeTypes: [{ label: c.label, props: ['text', 'source'] }], edgeTypes: [] });
    for (const f of ['text', 'source']) policy.setField(c.label, f, 'low');
  }
  policy.setEntity('IncidentReport', { tags: ['pii'], classification: 2 }); // owner (clearance 3) yes, analyst (1) no
  engine.reload?.();

  const env = { ...process.env }, llmLog = [];
  const h = createHarness({ dataDir, engine, env, ollamaURL: o.ollamaUrl, log: l => llmLog.push(l) });
  const cfg = h.models();
  let chatName, embedName, note, ollamaChat = null, chatReason = null;
  if (o.fake) {
    const fx = await import('../../test/fixtures/fake-chat-model.js');
    env.SG_FAKE_KEY = fx.GOOD_KEY;
    cfg.models['fake-local'] = { provider: 'fake', model: 'fake-1', keyRef: 'env:SG_FAKE_KEY', transport: 'inproc', locality: 'local', label: 'Deterministic fake model (tests)' };
    const dims = Number(o.fakeDims) || 8;
    embedName = dims === 8 ? 'fake-embed' : `fake-embed-${dims}`;
    cfg.models[embedName] = { provider: 'fake', kind: 'embed', model: `fake-embed-${dims}`, dims, keyRef: 'env:SG_FAKE_KEY', transport: 'inproc', locality: 'local' };
    chatName = 'fake-local'; note = 'fake models (deterministic, no network)';
  } else {
    const url = o.ollamaUrl || cfg.models['local-llama']?.baseURL || OLLAMA_URL;
    const tags = await ollamaTags(url);
    const configured = cfg.models?.[cfg.defaults?.chat]?.model || cfg.models?.['local-llama']?.model || null;
    const choice = chooseOllamaChat({ tags, requested: o.ollamaModel, configured });
    if (choice.error) throw new Error(`Ollama at ${url}: ${choice.error}`);
    if (choice.warning) console.warn(`Document Q&A: ${choice.warning}`);
    const chat = choice.tag;
    const emb = await pickEmbed(url, tags, o.embedModel);
    const loc = isLoopback(url) ? { locality: 'local' } : {};
    const prev = cfg.models['local-llama'] || {};
    const think = typeof prev.think === 'boolean' ? prev.think : (typeof prev.options?.think === 'boolean' ? prev.options.think : false);
    cfg.models['local-llama'] = { ...prev, provider: 'ollama', model: chat, baseURL: url, transport: 'inproc', ...loc, options: { ...(prev.options || {}), think } };
    if (!isLoopback(url)) delete cfg.models['local-llama'].locality;
    embedName = `ollama-${emb.replace(/[^\w.-]/g, '-')}`;
    cfg.models[embedName] = { provider: 'ollama', kind: 'embed', model: emb, baseURL: url, transport: 'inproc', ...loc };
    chatName = 'local-llama'; ollamaChat = chat; chatReason = choice.reason;
    note = `Ollama chat model ${chat} (${choice.reason}) + embedding ${emb} at ${url}`;
    log(`Chat model: ${chat} (${choice.reason})`);
  }
  h.saveModels(cfg, { isAdmin: true }); // this CLI is the admin's own workspace
  log(`Document Q&A · ${note} · as ${as}`);

  // 1. load + split (loader bridge)
  const docs = [], skipped = [], failed = [];
  for (const c of CORPUS) {
    const r = await loadFolder(c.folder, { label: c.label, prefix: c.prefix, include: c.include || null });
    docs.push(...r.docs); skipped.push(...r.skipped); failed.push(...r.failed);
  }
  const corpus = createHash('sha256').update(docs.map(d => `${d.metadata.key}:${d.metadata.sha256}`).join('\n')).digest('hex');
  log(`Loaded ${docs.length} chunks from ${new Set(docs.map(d => d.metadata.source)).size} files${failed.length ? ` (${failed.length} unreadable)` : ''}.`);

  // 2. index (embedding as the owner: the indexer reads every type; each chunk keeps its type for the ACL filter)
  const indexer = await h.getEmbeddings(embedName, { subject: 'owner', contextTypes: CORPUS.map(c => c.label), actor: 'grokbot/doc-qa/index' });
  const store = new SgLocalVectorStore(indexer, { file: join(dataDir, 'qa-vectors.db') });
  const t0 = Date.now();
  let reindexed = null, indexed = 0;
  try {
    const have = store.meta();
    if (store.count() && store.note('corpus') === corpus && have.embedModel !== embedName) {
      log(`Embedding model changed (${have.embedModel} -> ${embedName}): re-indexing ${store.count()} chunks…`);
      reindexed = await store.reindex(indexer, { embedModel: embedName });
    } else if (!store.count() || store.note('corpus') !== corpus) {
      store.clear();
      indexed = (await store.addDocuments(docs, { embedModel: embedName })).length;
      store.note('corpus', corpus);
    }
    log(`Index: ${store.count()} chunks, model ${store.meta().embedModel}, ${store.meta().dims} dims${reindexed ? ' (re-indexed)' : indexed ? ' (built)' : ' (reused)'}.`);

    // 3. ask (an agent flow: retrieve -> model), as the chosen user
    const embedder = await h.getEmbeddings(embedName, { subject: as, actor: 'grokbot/doc-qa/query' });
    const warnings = [];
    const retrieve = makeStoreRetrieve({ store, embed: t => embedder.embedQuery(t), engine, subject, embedModel: embedName, k: 6, onMismatch: e => warnings.push(e.message) });
    const readable = [];
    for (const c of CORPUS) if ((await engine.decide({ subject, action: 'read', entity: c.label, env: { via: 'llm' } })).allow) readable.push(c.label);
    const model = await h.getChatModel(chatName, { subject: as, contextTypes: readable, actor: 'grokbot/doc-qa/answer' });
    const answers = [];
    for (const q of (o.questions?.length ? o.questions : QUESTIONS)) {
      const hits = [];
      const guard = h.runGuard({ maxWallSeconds: Number(o.maxWallSeconds) || 600, maxSteps: 4 }, { isAdmin: true });
      const r = await runAgentFlow({
        flow: QA_FLOW, threadId: `qa-${Date.now()}-${answers.length}`,
        ctx: { model, guard, retrieve: async (qq, cfg2) => { const x = await retrieve(qq, cfg2); hits.push(...x); return x; } },
        input: [new SystemMessage(SYSTEM), new HumanMessage(q)],
      });
      const answer = r.status === 'stopped' ? `run stopped: ${r.reason || r.stop || 'hard stop'}` : messageText(r.messages?.at(-1));
      const sources = [...new Set(hits.map(x => x.source).filter(Boolean))];
      const cited = sources.filter(s => answer.includes(s));
      answers.push({ question: q, answer, sources, cited, types: [...new Set(hits.map(x => x.entity))], status: r.status, generated: true, verified: false });
      log(`\nQ: ${q}\nA (generated, unverified): ${answer.slice(0, 600)}${answer.length > 600 ? '…' : ''}\nSources: ${sources.join(', ') || '(none readable)'}`);
    }
    const out = { as, note, chat: chatName, ...(ollamaChat ? { ollamaChat, chatReason } : {}), embed: embedName, chunks: docs.length, index: { ...store.meta(), count: store.count(), built: indexed, reindexed }, skipped, failed, answers, warnings, seconds: (Date.now() - t0) / 1000, harnessLog: llmLog };
    if (o.json) writeFileSync(o.json, JSON.stringify(out, null, 2));
    return out;
  } finally { store.close(); await h.close(); }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: {
    fake: { type: 'boolean' }, as: { type: 'string' }, question: { type: 'string', multiple: true }, data: { type: 'string' }, json: { type: 'string' },
    'ollama-url': { type: 'string' }, 'ollama-model': { type: 'string' }, 'embed-model': { type: 'string' }, quiet: { type: 'boolean' },
    'fake-dims': { type: 'string' }, 'max-wall-seconds': { type: 'string' },
  } });
  runQa({ fake: values.fake, as: values.as, questions: values.question, data: values.data, json: values.json, ollamaUrl: values['ollama-url'], ollamaModel: values['ollama-model'], embedModel: values['embed-model'], quiet: values.quiet, fakeDims: values['fake-dims'], maxWallSeconds: values['max-wall-seconds'] })
    .then(() => process.exit(0), e => { console.error(e.message); process.exit(e.code === 'unreachable' ? 3 : 1); });
}
