// Explore model picker: loopback Ollama discovery, hosted and paid connections, no literal keys,
// Ask first backups, and a remote export opt-in. Offline: mocked loopback responses, fake chat model.
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHarness, createProviderModel, xaiAsOpenAI, HOSTED_PRESETS } from '../src/llm/index.js';
import { defaultModels } from '../src/llm/config.js';
import { discoverOllama, planFallback, presentModels, CONNECT_PRESETS } from '../src/llm/model-picker.js';
import { handleExploreModels } from '../explore/server/models-api.js';
import { createExplore, loadConfig } from '../explore/server/app.js';
import { extractArticles } from '../src/article-extract/extract.js';
import { GraphStore } from '../src/graph.js';
import { PolicyStore } from '../src/abac/policy.js';
import { AbacEngine } from '../src/abac/engine.js';
import { GOOD_KEY } from './fixtures/fake-chat-model.js';

const SECRET = 'sk-test-MODELPICKER-LEAK-0123456789abcd';
const realFetch = globalThis.fetch;
const fetched = [];
globalThis.fetch = (input, init) => { fetched.push(String(input?.url || input)); return realFetch(input, init); };
const isLoop = url => /^https?:\/\/(127\.0\.0\.1|localhost|\[::1\])(:|\/)/.test(url);
const closers = [];
after(async () => {
  globalThis.fetch = realFetch;
  for (const close of closers.splice(0)) await close();
  const outside = fetched.filter(url => !isLoop(url));
  assert.deepEqual(outside, [], `model picker called the network: ${outside.join(', ')}`);
});

const tmp = () => mkdtempSync(join(tmpdir(), 'sg-picker-'));
const cue = payload => `<!-- extract: ${JSON.stringify(payload)} -->`;

function tagsFetch(models, calls) {
  return async (url, init) => {
    const href = String(url?.href || url?.url || url);
    calls.push(href);
    if (!isLoop(href)) throw new Error(`refused non-loopback ${href}`);
    if (init?.signal?.aborted) throw Object.assign(new Error('aborted'), { name: 'AbortError' });
    return { ok: true, status: 200, url: href, json: async () => ({ models: models.map(name => ({ name })) }) };
  };
}

function boot({ env = {}, tags = ['qwen3:8b', 'llama3.2:3b'], engine = null } = {}) {
  const dataDir = tmp();
  const harness = createHarness({ dataDir, env, engine });
  closers.push(() => harness.close());
  const calls = [];
  const ex = { config: { dataDir }, studio: { llm: harness }, modelEnv: env, modelFetch: tagsFetch(tags, calls) };
  return { dataDir, harness, ex, calls };
}

function listen(ex) {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://127.0.0.1');
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    const raw = Buffer.concat(chunks).toString('utf8');
    const posted = raw ? JSON.parse(raw) : null;
    const out = await handleExploreModels(ex, req, url, posted);
    res.writeHead(out.status, { 'content-type': 'application/json' });
    res.end(JSON.stringify(out.body));
  });
  return new Promise(resolve => {
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port;
      closers.push(() => new Promise(done => server.close(done)));
      const call = async (method, path, body) => {
        const res = await fetch(`http://127.0.0.1:${port}${path}`, {
          method,
          headers: body == null ? {} : { 'content-type': 'application/json' },
          body: body == null ? undefined : JSON.stringify(body),
        });
        const text = await res.text();
        return { status: res.status, text, body: text ? JSON.parse(text) : {} };
      };
      resolve(call);
    });
  });
}

test('GET lists saved models, Ask first backups, presets, and installed Ollama tags', async () => {
  const { dataDir, ex, calls } = boot();
  const before = readFileSync(join(dataDir, 'models.json'), 'utf8');
  const call = await listen(ex);
  const res = await call('GET', '/api/explore/models');
  assert.equal(res.status, 200);
  assert.equal(res.body.backupPolicy, 'ask-first');
  assert.equal(res.body.backupLabel, 'Ask first');
  assert.deepEqual(res.body.backupModels, []);
  assert.equal(res.body.defaults.chat, 'local-llama');
  assert.equal(res.body.ollamaLocal.reachable, true);
  assert.equal(res.body.ollamaLocal.defaultMissing, true);
  assert.equal(res.body.ollamaLocal.defaultModel, 'llama3.1:8b');
  assert.deepEqual(res.body.ollamaLocal.models.map(model => model.name), ['qwen3:8b', 'llama3.2:3b']);
  const local = res.body.view.groups.find(group => group.id === 'local');
  assert.equal(local.label, 'Local (this computer)');
  assert.ok(local.models.some(model => model.name === 'installed:qwen3:8b' && model.label === 'Ollama / qwen3:8b'));
  assert.equal(res.body.view.active.label, 'Ollama / llama3.1:8b');
  assert.equal(res.body.view.active.locality, 'local');
  for (const id of ['ollama', 'lmstudio', 'vllm', 'llamacpp', 'litellm', 'custom-local', 'openrouter', 'nvidia', 'together', 'fireworks', 'deepinfra', 'inference', 'groq', 'custom-hosted', 'xai', 'openai', 'anthropic', 'google-genai', 'mistralai']) {
    assert.ok(res.body.presets.some(preset => preset.id === id), id);
  }
  assert.equal(calls.every(url => url.includes('/api/tags') && isLoop(url)), true);
  assert.equal(readFileSync(join(dataDir, 'models.json'), 'utf8'), before);
  assert.equal(JSON.stringify(res.body).includes('apiKey'), false);
});

test('a local connection cannot use a public host', async () => {
  const { ex } = boot();
  const call = await listen(ex);
  const res = await call('POST', '/api/explore/models', { action: 'upsert', preset: 'custom-local', model: 'x', baseURL: 'https://example.com/v1', name: 'nope' });
  assert.equal(res.status, 400);
  assert.match(res.body.error, /127\.0\.0\.1|localhost|::1/);
});

test('a click on an installed Ollama tag saves it and can make it the default', async () => {
  const { ex } = boot();
  const call = await listen(ex);
  const res = await call('POST', '/api/explore/models', { action: 'use-installed', model: 'qwen3:8b', saveDefault: true });
  assert.equal(res.status, 200);
  const saved = res.body.models.find(model => model.model === 'qwen3:8b');
  assert.equal(saved.provider, 'ollama');
  assert.equal(saved.locality, 'local');
  assert.equal(saved.tier, 'local');
  assert.equal(res.body.defaults.chat, saved.name);
  assert.equal(res.body.ollamaLocal.models.find(model => model.name === 'qwen3:8b').saved, true);
});

test('POST adds a local server, NVIDIA NIM, OpenRouter, and xAI Grok without storing a key', async () => {
  const env = { XAI_API_KEY: 'configured-for-status', NVIDIA_API_KEY: 'configured-for-status', OPENROUTER_API_KEY: '' };
  const { dataDir, ex } = boot({ env });
  const call = await listen(ex);
  const local = await call('POST', '/api/explore/models', { action: 'upsert', preset: 'lmstudio', model: 'local-model', name: 'lm-studio' });
  assert.equal(local.status, 200);
  const lm = local.body.models.find(model => model.name === 'lm-studio');
  assert.equal(lm.locality, 'local');
  assert.equal(lm.tier, 'local');
  assert.equal(lm.baseURL, 'http://127.0.0.1:1234/v1');
  const nim = await call('POST', '/api/explore/models', { action: 'upsert', preset: 'nvidia', model: 'meta/llama-3.1-8b-instruct', name: 'nvidia-llama' });
  assert.equal(nim.status, 200);
  const nvidia = nim.body.models.find(model => model.name === 'nvidia-llama');
  assert.equal(nvidia.provider, 'openai-compatible-hosted');
  assert.equal(nvidia.preset, 'nvidia');
  assert.equal(nvidia.tier, 'open-source-hosted');
  assert.equal(nvidia.locality, 'remote');
  assert.equal(nvidia.keyRef, 'env:NVIDIA_API_KEY');
  assert.equal(nvidia.keyConfigured, true);
  const router = await call('POST', '/api/explore/models', { action: 'upsert', preset: 'openrouter', model: 'openai/gpt-oss-20b', name: 'openrouter-oss', keyRef: 'env:OPENROUTER_API_KEY' });
  assert.equal(router.status, 200);
  const hosted = router.body.models.find(model => model.name === 'openrouter-oss');
  assert.equal(hosted.tier, 'open-source-hosted');
  assert.equal(hosted.locality, 'remote');
  assert.equal(hosted.keyConfigured, false);
  const grok = await call('POST', '/api/explore/models', { action: 'upsert', preset: 'xai', model: 'grok-4', name: 'grok', saveDefault: true });
  assert.equal(grok.status, 200);
  const paid = grok.body.models.find(model => model.name === 'grok');
  assert.equal(paid.tier, 'paid');
  assert.equal(paid.locality, 'remote');
  assert.equal(paid.keyRef, 'env:XAI_API_KEY');
  assert.equal(paid.keyConfigured, true);
  assert.equal(paid.label, 'xAI / grok-4');
  assert.equal(grok.body.view.remote, true);
  assert.equal(grok.body.view.exportOptInRequired, true);
  const file = readFileSync(join(dataDir, 'models.json'), 'utf8');
  assert.equal(file.includes('configured-for-status'), false);
  assert.equal(file.includes(SECRET), false);
  assert.equal(JSON.stringify(grok.body).includes('configured-for-status'), false);
});

test('literal keys are rejected and never returned by the models API', async () => {
  const { dataDir, ex } = boot({ env: { XAI_API_KEY: SECRET } });
  const call = await listen(ex);
  const before = readFileSync(join(dataDir, 'models.json'), 'utf8');
  const refused = await call('POST', '/api/explore/models', { action: 'upsert', preset: 'xai', model: 'grok-4', name: 'grok', keyRef: SECRET });
  assert.equal(refused.status, 400);
  assert.match(refused.body.error, /keyRef|Literal API keys/);
  assert.equal(refused.text.includes(SECRET), false);
  const pasted = await call('POST', '/api/explore/models', { action: 'upsert', preset: 'xai', model: 'grok-4', name: 'grok', key: SECRET });
  assert.equal(pasted.status, 400);
  assert.equal(pasted.text.includes(SECRET), false);
  assert.equal(readFileSync(join(dataDir, 'models.json'), 'utf8'), before);
  const listed = await call('GET', '/api/explore/models');
  assert.equal(listed.text.includes(SECRET), false);
  const poisoned = JSON.parse(before);
  poisoned.models.grok = { provider: 'openai-compatible-hosted', preset: 'xai', model: 'grok-4', keyRef: SECRET };
  writeFileSync(join(dataDir, 'models.json'), JSON.stringify(poisoned));
  const again = await call('GET', '/api/explore/models');
  assert.equal(again.text.includes(SECRET), false);
  assert.equal(JSON.stringify(again.body).includes('apiKey'), false);
});

test('Ask first refuses a silent local to remote fallback', async () => {
  const { harness } = boot({ env: { SG_FAKE_KEY: GOOD_KEY } });
  const cfg = harness.models();
  cfg.models['qwen'] = { provider: 'ollama', model: 'qwen3:8b', baseURL: 'http://127.0.0.1:11434', transport: 'inproc', locality: 'local' };
  cfg.models['far'] = { provider: 'fake', model: 'fake-1', keyRef: 'env:SG_FAKE_KEY', baseURL: 'http://10.1.1.1:11434', transport: 'inproc' };
  cfg.backupPolicy = 'ask-first';
  cfg.backupModels = ['far', 'qwen'];
  harness.saveModels(cfg, { isAdmin: true });
  const discovery = { reachable: true, models: [{ name: 'qwen3:8b' }, { name: 'llama3.2:3b' }] };
  const plan = planFallback({ cfg: harness.models(), requested: 'local-llama', discovery });
  assert.equal(plan.policy, 'ask-first');
  assert.equal(plan.action, 'ask');
  assert.equal(plan.model, null);
  assert.equal(plan.silentRemote, false);
  const graph = new GraphStore();
  const title = `Ada Lovelace spoke. ${cue({ entities: [{ type: 'Person', name: 'Ada Lovelace', itemId: 'far', evidence: { quote: 'Ada Lovelace' } }], relations: [], crossRelations: [] })}`;
  await assert.rejects(() => extractArticles({
    request: { items: [{ layerId: 'osint.bbc-world', itemId: 'far' }] },
    cache: { cache: new Map([['osint.bbc-world', { items: [{ layerId: 'osint.bbc-world', itemId: 'far', title, provider: 'BBC' }] }]]) },
    dataDir: harness.dataDir, harness, graph, engine: new AbacEngine(new PolicyStore()), model: 'local-llama', subject: 'owner', ollamaDiscovery: discovery,
  }), e => e.reason === 'model_not_found' && /Ask first/.test(e.message) && /qwen3:8b/.test(e.message));
  const localOnly = planFallback({ cfg: { ...harness.models(), backupPolicy: 'local-only' }, requested: 'local-llama', discovery });
  assert.equal(localOnly.action, 'use');
  assert.equal(localOnly.model, 'qwen');
  assert.equal(localOnly.silentRemote, false);
});

test('a remote model is export_denied unless exportOptIn is true', async () => {
  const engine = new AbacEngine(new PolicyStore());
  const { harness } = boot({ env: { SG_FAKE_KEY: GOOD_KEY }, engine });
  const cfg = harness.models();
  cfg.models['fake-remote'] = { provider: 'fake', model: 'fake-1', keyRef: 'env:SG_FAKE_KEY', baseURL: 'http://10.1.1.1:11434', transport: 'inproc' };
  cfg.defaults.chat = 'fake-remote';
  harness.saveModels(cfg, { isAdmin: true });
  const graph = new GraphStore();
  const title = `Ada Lovelace spoke. ${cue({ entities: [{ type: 'Person', name: 'Ada Lovelace', itemId: 'far', evidence: { quote: 'Ada Lovelace' } }], relations: [], crossRelations: [] })}`;
  const cache = { cache: new Map([['osint.bbc-world', { items: [{ layerId: 'osint.bbc-world', itemId: 'far', title, provider: 'BBC' }] }]]) };
  const base = { request: { items: [{ layerId: 'osint.bbc-world', itemId: 'far' }] }, cache, dataDir: harness.dataDir, harness, graph, engine, model: 'fake-remote', subject: 'owner' };
  await assert.rejects(() => extractArticles(base), e => e.code === 'export_denied');
  const allowed = await extractArticles({ ...base, exportOptIn: true, request: { ...base.request, exportOptIn: true } });
  assert.equal(allowed.locality, 'remote');
  assert.equal(allowed.records.length, 1);
});

test('Ollama discovery stays on loopback, times out, and reports offline without downloading', async () => {
  let called = 0;
  const refused = await discoverOllama({ baseURL: 'http://10.0.0.8:11434', fetchImpl: () => { called += 1; } });
  assert.equal(called, 0);
  assert.equal(refused.reachable, false);
  assert.match(refused.error, /loopback|127\.0\.0\.1/);
  const offline = await discoverOllama({ fetchImpl: () => { throw new TypeError('connect ECONNREFUSED'); } });
  assert.equal(offline.reachable, false);
  assert.match(offline.error, /offline/);
  const slow = await discoverOllama({
    timeoutMs: 30,
    fetchImpl: (_url, init) => new Promise((_resolve, reject) => { init.signal.addEventListener('abort', () => reject(Object.assign(new Error('timeout'), { name: 'TimeoutError' }))); }),
  });
  assert.equal(slow.reachable, false);
  assert.match(slow.error, /did not answer/);
  assert.equal(defaultModels().models['local-llama'].model, 'llama3.1:8b');
  assert.equal(CONNECT_PRESETS.find(preset => preset.id === 'xai').keyEnv, 'XAI_API_KEY');
  assert.equal(HOSTED_PRESETS.nvidia.baseURL, 'https://integrate.api.nvidia.com/v1');
});

test('a missing key is reported and a remote model is not called', async () => {
  const { ex } = boot({ env: {} });
  const call = await listen(ex);
  await call('POST', '/api/explore/models', { action: 'upsert', preset: 'xai', model: 'grok-4', name: 'grok' });
  let pings = 0;
  ex.modelFetch = async url => {
    const href = String(url?.href || url);
    if (!isLoop(href) || !href.includes('/api/tags')) { pings += 1; throw new Error('should not ping'); }
    return { ok: true, status: 200, url: href, json: async () => ({ models: [] }) };
  };
  const res = await call('POST', '/api/explore/models/test', { name: 'grok' });
  assert.equal(res.status, 400);
  assert.equal(res.body.keyConfigured, false);
  assert.match(res.body.error, /XAI_API_KEY/);
  assert.equal(pings, 0);
});

test('a non-admin cannot add a base URL or keyRef', async () => {
  const { dataDir, ex } = boot();
  ex.modelsAdmin = false;
  const before = readFileSync(join(dataDir, 'models.json'), 'utf8');
  const call = await listen(ex);
  const res = await call('POST', '/api/explore/models', { action: 'upsert', preset: 'xai', model: 'grok-4', name: 'grok' });
  assert.equal(res.status, 403);
  assert.equal(readFileSync(join(dataDir, 'models.json'), 'utf8'), before);
  const switched = await call('PUT', '/api/explore/models/default', { chat: 'local-llama' });
  assert.equal(switched.status, 200);
});

test('Explore mounts GET /api/explore/models', async () => {
  const { dataDir, harness, ex } = boot();
  const explore = await createExplore({ log: () => {}, config: { ...loadConfig(join(dataDir, 'missing.json')), dataDir } });
  closers.push(() => explore.close());
  explore.studio = { llm: harness };
  explore.modelFetch = ex.modelFetch;
  explore.modelEnv = {};
  const res = { status: 0, body: '', headersSent: false, req: { headers: {} }, setHeader() {}, writeHead(code, headers) { this.status = code; this.headers = headers; }, end(buf) { this.body = Buffer.isBuffer(buf) ? buf.toString('utf8') : String(buf || ''); } };
  const req = { method: 'GET', headers: {}, on(event, fn) { if (event === 'end') fn(); } };
  await explore.handle(req, res, new URL('http://127.0.0.1/api/explore/models'));
  assert.equal(res.status, 200);
  const body = JSON.parse(res.body);
  assert.equal(body.backupPolicy, 'ask-first');
  assert.equal(body.ollamaLocal.defaultMissing, true);
});

test('xAI Grok uses ChatOpenAI at api.x.ai and the xai provider stays ChatXAI when that package is installed', async () => {
  const hosted = await createProviderModel({ provider: 'openai-compatible-hosted', preset: 'xai', model: 'grok-4' }, { apiKey: 'test-key' });
  assert.equal(hosted.constructor.name, 'ChatOpenAI');
  assert.equal(hosted.clientConfig.baseURL, 'https://api.x.ai/v1');
  const nim = await createProviderModel({ provider: 'openai-compatible-hosted', preset: 'nvidia', model: 'meta/llama' }, { apiKey: 'test-key' });
  assert.equal(nim.constructor.name, 'ChatOpenAI');
  assert.equal(nim.clientConfig.baseURL, 'https://integrate.api.nvidia.com/v1');
  const native = await createProviderModel({ provider: 'xai', model: 'grok-4' }, { apiKey: 'test-key' });
  assert.equal(native.constructor.name, 'ChatXAI');
  assert.equal(xaiAsOpenAI({ provider: 'xai', model: 'grok-4', baseURL: undefined }).provider, 'openai-compatible-hosted');
  assert.equal(xaiAsOpenAI({ provider: 'xai', model: 'grok-4' }).baseURL, 'https://api.x.ai/v1');
  const shown = presentModels(defaultModels(), { discovery: { reachable: false, models: [], error: 'Ollama is offline.' }, env: { XAI_API_KEY: SECRET } });
  assert.equal(JSON.stringify(shown).includes(SECRET), false);
  assert.equal(shown.backupPolicy, 'ask-first');
});
