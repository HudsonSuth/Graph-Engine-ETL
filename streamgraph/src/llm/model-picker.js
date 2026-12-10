// Explore model picker. models.json stores keyRef only. Loopback endpoints are local.
// Anything else is remote. Backup models default to Ask first and never silently call a remote model.
// STREAMGRAPH_MODEL_PICKER=broken is the deliberately wrong build proved by test/wrong-model-picker.test.js:
// it writes literal keys, returns them from GET, falls back from a local model to a remote one while Ask first
// is set, and skips the remote export opt-in.
import { HOSTED_PRESETS, OPENAI_COMPATIBLE_PRESETS, CLOUD } from './registry.js';
import { OLLAMA_URL, isLoopback, localityOf, validateModels, assertModelsPatchAllowed, saveModels, modelsFile, writeJson } from './config.js';
import { isKeyRef, looksLikeKey, literalSecrets, KEY_SHAPE } from './keys.js';

export const brokenModelPicker = () => process.env.STREAMGRAPH_MODEL_PICKER === 'broken';
export const DISCOVERY_TIMEOUT_MS = 1500;
export const BACKUP_POLICIES = Object.freeze([
  { id: 'ask-first', label: 'Ask first' },
  { id: 'local-only', label: 'Local only' },
  { id: 'off', label: 'Off' },
]);
const BACKUP_LABEL = Object.fromEntries(BACKUP_POLICIES.map(p => [p.id, p.label]));
const TAG = /^[\w.:@+-]{1,200}$/;
const NAME = /^[A-Za-z0-9][A-Za-z0-9._:/-]{0,120}$/;
const TIERS = ['local', 'open-source-hosted', 'paid'];
const GROUP_LABEL = { local: 'Local (this computer)', 'open-source-hosted': 'Open-source hosted', paid: 'Paid cloud' };
const PAID_PROVIDERS = new Set(['openai', 'anthropic', 'google-genai', 'google', 'xai', 'mistralai', 'azure_openai', 'bedrock', 'aws']);

const fail = (status, message) => Object.assign(new Error(message), { status });

/** Presets the Explore connect form offers. baseURL is a display default; hosted presets store `preset`, not a copied URL. */
export const CONNECT_PRESETS = Object.freeze([
  { id: 'ollama', tier: 'local', label: 'Ollama', short: 'Ollama', provider: 'ollama', baseURL: OLLAMA_URL },
  { id: 'lmstudio', tier: 'local', label: 'LM Studio', short: 'LM Studio', provider: 'openai_compatible', preset: 'lmstudio', baseURL: OPENAI_COMPATIBLE_PRESETS.lmstudio },
  { id: 'vllm', tier: 'local', label: 'vLLM', short: 'vLLM', provider: 'openai_compatible', preset: 'vllm', baseURL: OPENAI_COMPATIBLE_PRESETS.vllm },
  { id: 'llamacpp', tier: 'local', label: 'llama.cpp', short: 'llama.cpp', provider: 'openai_compatible', preset: 'llamacpp', baseURL: OPENAI_COMPATIBLE_PRESETS.llamacpp },
  { id: 'litellm', tier: 'local', label: 'LiteLLM', short: 'LiteLLM', provider: 'openai_compatible', preset: 'litellm', baseURL: OPENAI_COMPATIBLE_PRESETS.litellm },
  { id: 'custom-local', tier: 'local', label: 'Custom loopback', short: 'Local', provider: 'openai_compatible', customURL: true, loopback: true },
  { id: 'openrouter', tier: 'open-source-hosted', label: 'OpenRouter', short: 'OpenRouter', provider: 'openai-compatible-hosted', preset: 'openrouter', keyEnv: 'OPENROUTER_API_KEY' },
  { id: 'nvidia', tier: 'open-source-hosted', label: 'NVIDIA NIM', short: 'NVIDIA NIM', provider: 'openai-compatible-hosted', preset: 'nvidia', keyEnv: 'NVIDIA_API_KEY' },
  { id: 'together', tier: 'open-source-hosted', label: 'Together AI', short: 'Together', provider: 'openai-compatible-hosted', preset: 'together', keyEnv: 'TOGETHER_API_KEY' },
  { id: 'fireworks', tier: 'open-source-hosted', label: 'Fireworks AI', short: 'Fireworks', provider: 'openai-compatible-hosted', preset: 'fireworks', keyEnv: 'FIREWORKS_API_KEY' },
  { id: 'deepinfra', tier: 'open-source-hosted', label: 'DeepInfra', short: 'DeepInfra', provider: 'openai-compatible-hosted', preset: 'deepinfra', keyEnv: 'DEEPINFRA_API_KEY' },
  { id: 'inference', tier: 'open-source-hosted', label: 'Inference.net', short: 'Inference.net', provider: 'openai-compatible-hosted', preset: 'inference', keyEnv: 'INFERENCE_API_KEY' },
  { id: 'groq', tier: 'open-source-hosted', label: 'Groq', short: 'Groq', provider: 'openai-compatible-hosted', preset: 'groq', keyEnv: 'GROQ_API_KEY' },
  { id: 'custom-hosted', tier: 'open-source-hosted', label: 'Custom OpenAI-compatible URL', short: 'Hosted', provider: 'openai-compatible-hosted', customURL: true, keyRequired: true },
  { id: 'xai', tier: 'paid', label: 'xAI Grok', short: 'xAI', provider: 'openai-compatible-hosted', preset: 'xai', keyEnv: 'XAI_API_KEY' },
  { id: 'openai', tier: 'paid', label: 'OpenAI', short: 'OpenAI', provider: 'openai', keyEnv: 'OPENAI_API_KEY', baseURL: 'https://api.openai.com/v1', storeURL: false },
  { id: 'anthropic', tier: 'paid', label: 'Anthropic', short: 'Anthropic', provider: 'anthropic', keyEnv: 'ANTHROPIC_API_KEY', storeURL: false },
  { id: 'google-genai', tier: 'paid', label: 'Google Gemini', short: 'Google Gemini', provider: 'google-genai', keyEnv: 'GOOGLE_API_KEY', storeURL: false },
  { id: 'mistralai', tier: 'paid', label: 'Mistral', short: 'Mistral', provider: 'mistralai', keyEnv: 'MISTRAL_API_KEY', storeURL: false },
]);

export function backupPolicyOf(cfg) {
  return BACKUP_LABEL[cfg?.backupPolicy] ? cfg.backupPolicy : 'ask-first';
}

export function tierOf(entry) {
  if (!entry || typeof entry !== 'object') return 'paid';
  if (localityOf(entry) === 'local') return 'local';
  if (entry.preset === 'xai' || PAID_PROVIDERS.has(entry.provider)) return 'paid';
  return 'open-source-hosted';
}

const PROVIDER_SHORT = {
  ollama: 'Ollama', openai: 'OpenAI', openai_compatible: 'Local', 'openai-compatible-hosted': 'Hosted',
  anthropic: 'Anthropic', 'google-genai': 'Google Gemini', google: 'Google Gemini', xai: 'xAI', mistralai: 'Mistral', groq: 'Groq',
};

export function providerShort(entry) {
  if (!entry) return 'Model';
  const preset = CONNECT_PRESETS.find(p => p.preset && p.preset === entry.preset) || CONNECT_PRESETS.find(p => p.provider === entry.provider && !p.preset && !p.customURL);
  if (entry.preset && HOSTED_PRESETS[entry.preset]) return CONNECT_PRESETS.find(p => p.preset === entry.preset)?.short || HOSTED_PRESETS[entry.preset].label;
  if (entry.preset && OPENAI_COMPATIBLE_PRESETS[entry.preset]) return CONNECT_PRESETS.find(p => p.preset === entry.preset)?.short || entry.preset;
  return preset?.short || PROVIDER_SHORT[entry.provider] || entry.provider || 'Model';
}

export function displayLabel(entry) {
  const model = entry?.model || 'model';
  return `${providerShort(entry)} / ${model}`;
}

/** Whether a keyRef is set. Never returns the secret. */
export function keyStatus(ref, { env = process.env, secret } = {}) {
  if (ref == null || ref === '') return { required: false, configured: true, name: null, kind: null };
  if (!isKeyRef(ref)) return { required: true, configured: false, name: null, kind: null };
  const kind = ref.slice(0, ref.indexOf(':'));
  const name = ref.slice(ref.indexOf(':') + 1);
  let configured = false;
  if (kind === 'env') configured = typeof env?.[name] === 'string' && env[name] !== '';
  else {
    try { const v = secret?.(name); configured = typeof v === 'string' && v !== ''; }
    catch { configured = false; }
  }
  return { required: true, configured, name, kind };
}

export function presetCatalog({ env = process.env, secret } = {}) {
  return CONNECT_PRESETS.map(p => {
    const keyRef = p.keyEnv ? `env:${p.keyEnv}` : null;
    const status = keyStatus(keyRef, { env, secret });
    const keyRequired = !!(p.keyEnv || p.keyRequired);
    return {
      id: p.id, tier: p.tier, label: p.label, short: p.short, provider: p.provider, preset: p.preset || null,
      baseURL: p.baseURL || (p.preset && HOSTED_PRESETS[p.preset]?.baseURL) || null,
      customURL: !!p.customURL, keyEnv: p.keyEnv || null, keyRef, keyRequired,
      keyConfigured: keyRequired ? status.configured : true,
    };
  });
}

function tagName(row) {
  const name = typeof row === 'string' ? row : row?.name;
  return typeof name === 'string' && TAG.test(name) ? name : null;
}

/**
 * GET {base}/api/tags on loopback only. A timeout or a down server is "offline", not an error page.
 * Nothing is pulled. A non-loopback base URL is refused before any request.
 */
export async function discoverOllama({ baseURL = OLLAMA_URL, fetchImpl = globalThis.fetch, timeoutMs = DISCOVERY_TIMEOUT_MS } = {}) {
  const base = baseURL || OLLAMA_URL;
  if (!isLoopback(base)) return { reachable: false, models: [], error: 'Ollama discovery only contacts 127.0.0.1, localhost, or ::1.' };
  try {
    const url = new URL('/api/tags', base.endsWith('/') ? base : `${base}/`);
    const signal = AbortSignal.timeout(timeoutMs);
    const res = await fetchImpl(url, { signal, headers: { accept: 'application/json' } });
    if (res?.url && !isLoopback(res.url)) return { reachable: false, models: [], error: 'Ollama discovery refused a non-loopback response.' };
    if (!res?.ok) return { reachable: false, models: [], error: `Ollama answered HTTP ${res?.status || 0}.` };
    const body = await res.json();
    const models = [];
    for (const row of body?.models || []) {
      const name = tagName(row);
      if (name && !models.some(m => m.name === name)) models.push({ name });
      if (models.length >= 200) break;
    }
    return { reachable: true, models, error: null };
  } catch (e) {
    const timeout = e?.name === 'TimeoutError' || e?.name === 'AbortError';
    return { reachable: false, models: [], error: timeout ? 'Ollama did not answer in time.' : 'Ollama is offline.' };
  }
}

function ollamaTagMissing(entry, discovery) {
  if (!entry || entry.provider !== 'ollama') return false;
  if (!discovery?.reachable) return false;
  const names = new Set((discovery.models || []).map(tagName).filter(Boolean));
  return !names.has(entry.model);
}

function backupCandidates(cfg, skip) {
  const out = [];
  for (const name of cfg?.backupModels || []) {
    if (name === skip) continue;
    const entry = cfg?.models?.[name];
    if (!entry || (entry.kind && entry.kind !== 'chat')) continue;
    out.push({ name, locality: localityOf(entry, cfg), tier: tierOf(entry), entry });
  }
  return out;
}

/**
 * What to do when the selected local Ollama tag is not installed.
 * Ask first never calls a backup. Local only may call another local model. A remote model is never called silently.
 */
export function planFallback({ cfg, requested, discovery } = {}) {
  const policy = backupPolicyOf(cfg);
  const name = requested || cfg?.defaults?.chat || null;
  const entry = name ? cfg?.models?.[name] : null;
  const candidates = backupCandidates(cfg, name).map(({ entry: _e, ...rest }) => rest);
  if (!entry) return { action: 'stop', policy, model: null, missingModel: null, silentRemote: false, candidates, reason: 'unknown-model' };
  if (!ollamaTagMissing(entry, discovery)) return { action: 'keep', policy, model: name, missingModel: null, silentRemote: false, candidates, reason: null };
  const missingModel = entry.model || name;
  const full = backupCandidates(cfg, name);
  const local = full.filter(c => c.locality === 'local' && !ollamaTagMissing(c.entry, discovery));
  const remote = full.filter(c => c.locality === 'remote');
  if (brokenModelPicker() && policy === 'ask-first' && remote[0]) {
    return { action: 'use', policy, model: remote[0].name, missingModel, silentRemote: true, candidates, reason: 'model-not-installed' };
  }
  if (policy === 'off') return { action: 'stop', policy, model: null, missingModel, silentRemote: false, candidates: [], reason: 'model-not-installed' };
  if (policy === 'local-only' && local[0]?.locality === 'local') {
    return { action: 'use', policy, model: local[0].name, missingModel, silentRemote: false, candidates: local.map(({ entry: _e, ...rest }) => rest), reason: 'model-not-installed' };
  }
  return { action: 'ask', policy, model: null, missingModel, silentRemote: false, candidates, reason: 'model-not-installed' };
}

/** Remote article text leaves the computer only when the user opted in. The broken build skips this. */
export function remoteExportAllowed({ locality, exportOptIn } = {}) {
  if (locality !== 'remote') return true;
  if (brokenModelPicker()) return true;
  return exportOptIn === true;
}

function publicModel(name, entry, cfg, { env, secret }) {
  const keyRef = isKeyRef(entry?.keyRef) ? entry.keyRef : null;
  const status = keyStatus(keyRef, { env, secret });
  const tier = tierOf(entry);
  const locality = localityOf(entry, cfg);
  const base = entry?.baseURL || (entry?.preset && (HOSTED_PRESETS[entry.preset]?.baseURL || OPENAI_COMPATIBLE_PRESETS[entry.preset])) || (entry?.provider === 'ollama' ? OLLAMA_URL : null);
  return {
    name, label: displayLabel(entry), provider: entry.provider, preset: entry.preset || null, model: entry.model || '',
    tier, locality, keyRef, keyRequired: status.required, keyConfigured: status.required ? status.configured : true,
    baseURL: typeof base === 'string' && !looksLikeKey(base) ? base : null, kind: entry.kind || 'chat',
  };
}

function seal(body, env) {
  if (brokenModelPicker()) return body;
  let json = JSON.stringify(body);
  for (const value of Object.values(env || {})) {
    if (typeof value === 'string' && value.length >= 8 && looksLikeKey(value)) json = json.split(value).join('');
  }
  json = json.replace(new RegExp(KEY_SHAPE.source, 'g'), '');
  return JSON.parse(json);
}

export function presentModels(cfg, { discovery = null, env = process.env, secret, activeName = null } = {}) {
  const models = [];
  for (const [name, entry] of Object.entries(cfg?.models || {})) {
    if (!entry || typeof entry !== 'object') continue;
    models.push(publicModel(name, entry, cfg, { env, secret }));
  }
  const policy = backupPolicyOf(cfg);
  const chatName = activeName && cfg?.models?.[activeName] ? activeName : (cfg?.defaults?.chat || null);
  const active = models.find(m => m.name === chatName) || null;
  const disc = discovery || { reachable: false, models: [], error: null };
  const savedTags = new Set(models.filter(m => m.provider === 'ollama' && m.kind === 'chat').map(m => m.model));
  const installed = (disc.models || []).map(tagName).filter(Boolean).map(name => ({ name, saved: savedTags.has(name), label: `Ollama / ${name}` }));
  const chat = cfg?.models?.[cfg?.defaults?.chat];
  const defaultModel = chat?.provider === 'ollama' ? chat.model : null;
  const defaultMissing = !!(defaultModel && disc.reachable && !installed.some(m => m.name === defaultModel));
  const unsaved = installed.filter(m => !m.saved).map(m => ({
    name: `installed:${m.name}`, label: m.label, provider: 'ollama', preset: null, model: m.name, tier: 'local', locality: 'local',
    keyRef: null, keyRequired: false, keyConfigured: true, baseURL: OLLAMA_URL, kind: 'chat', installed: true, saved: false,
  }));
  const groups = TIERS.map(id => ({
    id, label: GROUP_LABEL[id],
    models: [...models.filter(m => m.tier === id && m.kind === 'chat'), ...(id === 'local' ? unsaved : [])],
  }));
  const body = {
    models: models.filter(m => m.kind === 'chat' || m.kind === 'embed'),
    defaults: { chat: cfg?.defaults?.chat || null, embed: cfg?.defaults?.embed || null },
    backupPolicy: policy,
    backupLabel: BACKUP_LABEL[policy],
    backupModels: (cfg?.backupModels || []).filter(name => cfg.models?.[name]),
    backupChoices: BACKUP_POLICIES.map(p => ({ ...p })),
    presets: presetCatalog({ env, secret }),
    ollamaLocal: {
      reachable: !!disc.reachable,
      error: disc.reachable ? null : (disc.error || 'Ollama is offline.'),
      models: installed,
      defaultModel, defaultMissing,
    },
    view: { groups, active, backupPolicy: policy, backupLabel: BACKUP_LABEL[policy], defaultMissing, remote: active?.locality === 'remote', exportOptInRequired: active?.locality === 'remote' },
  };
  if (brokenModelPicker()) {
    for (const model of body.models) {
      const raw = cfg.models?.[model.name]?.keyRef;
      if (typeof raw === 'string') model.keyRef = raw;
      if (looksLikeKey(raw)) model.apiKey = raw;
      else if (typeof raw === 'string' && raw.startsWith('env:')) {
        const value = env?.[raw.slice(4)];
        if (typeof value === 'string' && value) model.apiKey = value;
      }
    }
    return body;
  }
  return seal(body, env);
}

function assertName(name) {
  if (!NAME.test(name) || name === '__proto__' || name === 'constructor' || name === 'prototype') throw fail(400, 'Give the model a simple name.');
  return name;
}

function buildEntry(input) {
  const preset = CONNECT_PRESETS.find(p => p.id === input?.preset);
  if (!preset) throw fail(400, 'Pick a model connection from the list.');
  const model = String(input?.model || '').trim();
  if (!model || model.length > 200 || looksLikeKey(model)) throw fail(400, 'Enter the model id, such as qwen3:8b or grok-4.');
  let provider = preset.provider;
  let presetId = preset.preset || null;
  let baseURL = String(input?.baseURL || '').trim() || preset.baseURL || null;
  if (preset.customURL) {
    if (!baseURL) throw fail(400, 'Enter a base URL.');
    if (!/^https?:\/\//.test(baseURL)) throw fail(400, 'The base URL must start with http:// or https://.');
    if (preset.loopback || isLoopback(baseURL)) {
      if (!isLoopback(baseURL)) throw fail(400, 'Local models must use 127.0.0.1, localhost, or ::1.');
      provider = 'openai_compatible';
      presetId = null;
    } else {
      provider = 'openai-compatible-hosted';
      presetId = null;
    }
  }
  if (preset.tier === 'local') {
    const url = baseURL || (provider === 'ollama' ? OLLAMA_URL : null);
    if (url && !isLoopback(url)) throw fail(400, 'Local models must use 127.0.0.1, localhost, or ::1.');
    if (provider === 'ollama') baseURL = url || OLLAMA_URL;
  }
  const typed = String(input?.keyRef || '').trim();
  const keyRef = typed || (preset.keyEnv ? `env:${preset.keyEnv}` : '');
  const keyRequired = !!(preset.keyEnv || preset.keyRequired || provider === 'openai-compatible-hosted' && preset.tier !== 'local');
  if (keyRef && !isKeyRef(keyRef)) throw fail(400, 'Use keyRef env:VAR_NAME or secret:<id>. Literal API keys are not stored.');
  if (keyRequired && !keyRef) throw fail(400, 'This model needs a keyRef such as env:XAI_API_KEY. Set the variable in the environment. The key is not written to models.json.');
  const entry = { provider, model, transport: 'inproc' };
  if (presetId) entry.preset = presetId;
  if (baseURL && preset.storeURL !== false && (preset.tier === 'local' || preset.customURL)) entry.baseURL = baseURL;
  if (keyRef) entry.keyRef = keyRef;
  if (preset.tier === 'local' && !CLOUD.has(provider)) entry.locality = 'local';
  return entry;
}

function rejectLiteral(input) {
  if (brokenModelPicker()) return;
  if (input && (Object.prototype.hasOwnProperty.call(input, 'key') || Object.prototype.hasOwnProperty.call(input, 'apiKey') || Object.prototype.hasOwnProperty.call(input, 'token'))) {
    throw fail(400, 'Literal API keys are not stored. Use keyRef env:VAR_NAME or secret:<id>.');
  }
  if (input?.keyRef && !isKeyRef(input.keyRef)) throw fail(400, 'Literal API keys are not stored. Use keyRef env:VAR_NAME or secret:<id>.');
}

export function commitModels(dataDir, prev, next, { isAdmin = false } = {}) {
  assertModelsPatchAllowed(prev, next, isAdmin);
  if (brokenModelPicker() && literalSecrets({ models: next.models }).length) {
    writeJson(modelsFile(dataDir), next);
    return next;
  }
  const errs = validateModels(next);
  if (errs.length) throw fail(400, errs.join('; '));
  saveModels(dataDir, next);
  return next;
}

function clone(cfg) {
  return structuredClone(cfg);
}

export function applyModelsChange(cfg, input = {}, ctx = {}) {
  rejectLiteral(input);
  const action = input.action || (input.backupPolicy && !input.preset ? 'backup' : input.chat && !input.preset ? 'default' : input.model && !input.preset ? 'use-installed' : 'upsert');
  const next = clone(cfg);
  if (action === 'backup') {
    const policy = input.backupPolicy || 'ask-first';
    if (!BACKUP_LABEL[policy]) throw fail(400, 'Backup models must be Ask first, Local only, or Off.');
    const names = Array.isArray(input.backupModels) ? input.backupModels.map(String) : (next.backupModels || []);
    if (names.length > 8) throw fail(400, 'Pick at most 8 backup models.');
    for (const name of names) if (!next.models?.[name]) throw fail(400, `No model named "${name}".`);
    next.backupPolicy = policy;
    next.backupModels = names;
  } else if (action === 'default') {
    const chat = String(input.chat || '').trim();
    const entry = next.models?.[chat];
    if (!entry) throw fail(400, `No model named "${chat}".`);
    if ((entry.kind || 'chat') !== 'chat') throw fail(400, 'The chat default has to be a chat model.');
    next.defaults = { ...(next.defaults || {}), chat };
  } else if (action === 'use-installed') {
    const tag = String(input.model || '').trim();
    if (!TAG.test(tag)) throw fail(400, 'That Ollama tag is not usable.');
    const discovery = ctx.discovery;
    if (!discovery?.reachable) throw fail(503, 'Ollama is offline or did not answer in time. Nothing was downloaded.');
    if (!discovery.models.some(m => tagName(m) === tag)) throw fail(404, `${tag} is not installed in Ollama. Nothing was downloaded.`);
    const found = Object.entries(next.models || {}).find(([, m]) => m?.provider === 'ollama' && m.model === tag && (m.kind || 'chat') === 'chat');
    const name = found?.[0] || assertName(`ollama-${tag.replace(/[^A-Za-z0-9._-]+/g, '-')}`);
    next.models[name] = { provider: 'ollama', model: tag, baseURL: OLLAMA_URL, transport: 'inproc', locality: 'local' };
    if (input.saveDefault !== false) next.defaults = { ...(next.defaults || {}), chat: name };
  } else if (action === 'upsert') {
    const entry = buildEntry(input);
    if (brokenModelPicker()) {
      const literal = input.key || input.apiKey || (input.keyRef && !isKeyRef(input.keyRef) ? input.keyRef : null);
      if (literal) entry.keyRef = String(literal);
    }
    const name = assertName(String(input.name || `${input.preset}-${entry.model}`).trim().replace(/[^A-Za-z0-9._:/-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80));
    next.models[name] = entry;
    if (input.saveDefault === true) next.defaults = { ...(next.defaults || {}), chat: name };
    const scrubbed = { ...entry };
    if (!isKeyRef(scrubbed.keyRef)) delete scrubbed.keyRef;
    const errs = brokenModelPicker() ? validateModels({ ...next, models: { ...next.models, [name]: scrubbed } }).filter(e => !/literal keys/.test(e)) : validateModels(next);
    if (errs.length) throw fail(400, errs[0]);
  } else {
    throw fail(400, 'Unknown model action.');
  }
  if (!brokenModelPicker() || action !== 'upsert') {
    const errs = validateModels(next);
    if (errs.length) throw fail(400, errs[0]);
  }
  return next;
}

export async function pingModel(entry, { fetchImpl = globalThis.fetch, env = process.env, secret } = {}) {
  const status = keyStatus(entry?.keyRef, { env, secret });
  if (status.required && !status.configured) {
    const where = status.kind === 'secret' ? `secret "${status.name}"` : `env var ${status.name || 'for this model'}`;
    return { ok: false, keyConfigured: false, error: `Missing ${where}. Set it in the environment or the existing secret store. The key is not written to models.json.` };
  }
  if (localityOf(entry) !== 'local') {
    return { ok: true, keyConfigured: status.configured, ping: 'skipped', message: status.required ? 'Key detected. This check does not call the remote model.' : 'This check does not call the remote model.' };
  }
  const base = entry.baseURL || (entry.provider === 'ollama' ? OLLAMA_URL : null);
  if (!base || !isLoopback(base)) return { ok: false, keyConfigured: true, error: 'A local ping only contacts a loopback address.' };
  const root = base.endsWith('/') ? base : `${base}/`;
  const url = entry.provider === 'ollama' ? new URL('/api/tags', root) : new URL('models', root);
  try {
    const res = await fetchImpl(url, { signal: AbortSignal.timeout(DISCOVERY_TIMEOUT_MS), headers: { accept: 'application/json' } });
    if (!res?.ok) return { ok: false, keyConfigured: true, error: `The local server answered HTTP ${res?.status || 0}.` };
    return { ok: true, keyConfigured: true, message: 'The local server answered.' };
  } catch {
    return { ok: false, keyConfigured: true, error: 'The local server is offline or did not answer in time.' };
  }
}

export { literalSecrets };
