// Explore model registry. Responses list names, locality, and whether a key is configured.
// They never include the key. Writes go through validateModels and reject literal secrets.
import { als } from './access.js';
import { loadModels } from '../../src/llm/config.js';
import { KEY_SHAPE } from '../../src/llm/keys.js';
import { applyModelsChange, commitModels, discoverOllama, pingModel, presentModels } from '../../src/llm/model-picker.js';

const redact = message => String(message || 'request failed').replace(new RegExp(KEY_SHAPE.source, 'g'), '[redacted]');

function harnessOf(ex) {
  return ex.wiki?.llm?.harness || ex.app?.llmContext?.()?.harness || ex.studio?.llm || null;
}
function dataDirOf(ex, harness) {
  return ex.config?.dataDir || ex.app?.dataDir || harness?.dataDir || null;
}
function envOf(ex) { return ex.modelEnv || process.env; }
function secretOf(ex) { return ex.modelSecret || (id => ex.studio?.secrets?.()?.[id]); }

async function isAdmin(ex) {
  if (typeof ex.modelsAdmin === 'boolean') return ex.modelsAdmin;
  const engine = ex.studio?.engine;
  if (!engine?.decide) return true;
  const subject = als.getStore()?.who?.subject;
  if (!subject) return true;
  try { return !!(await engine.decide({ subject, action: 'admin', entity: 'Project', env: { via: 'ui' } })).allow; }
  catch { return false; }
}

function ollamaBase(cfg) {
  const chat = cfg?.models?.[cfg?.defaults?.chat];
  if (chat?.provider === 'ollama') return chat.baseURL;
  return Object.values(cfg?.models || {}).find(entry => entry?.provider === 'ollama')?.baseURL;
}

export async function handleExploreModels(ex, req, url, body) {
  try {
    const path = url.pathname;
    const harness = harnessOf(ex);
    const dataDir = dataDirOf(ex, harness);
    if (!dataDir) return { status: 503, body: { error: 'No model registry is configured.' } };
    const env = envOf(ex);
    const secret = secretOf(ex);
    const cfg = harness?.models?.() || loadModels(dataDir);
    const fetchImpl = ex.modelFetch || globalThis.fetch;
    const discovery = await discoverOllama({ baseURL: ollamaBase(cfg), fetchImpl });
    const present = next => presentModels(next, { discovery, env, secret });
    if (req.method === 'GET' && path === '/api/explore/models') return { status: 200, body: present(cfg) };
    if (req.method === 'PUT' && path === '/api/explore/models/default') {
      const next = applyModelsChange(cfg, { ...(body || {}), action: 'default' });
      commitModels(dataDir, cfg, next, { isAdmin: await isAdmin(ex) });
      return { status: 200, body: present(harness?.models?.() || next) };
    }
    const testing = path === '/api/explore/models/test' || body?.action === 'test';
    if (testing && (req.method === 'POST' || req.method === 'PATCH')) {
      const name = String(body?.name || cfg.defaults?.chat || '');
      const target = cfg.models?.[name];
      if (!target) return { status: 404, body: { error: `No model named "${name}".` } };
      const result = await pingModel(target, { fetchImpl, env, secret });
      return { status: result.ok ? 200 : 400, body: result };
    }
    if ((req.method === 'POST' || req.method === 'PATCH') && path === '/api/explore/models') {
      const next = applyModelsChange(cfg, body || {}, { discovery });
      commitModels(dataDir, cfg, next, { isAdmin: await isAdmin(ex) });
      return { status: 200, body: present(harness?.models?.() || next) };
    }
    return { status: 404, body: { error: 'not found' } };
  } catch (e) {
    return { status: e.status || 400, body: { error: redact(e.message) } };
  }
}
