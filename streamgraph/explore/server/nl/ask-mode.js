// Ask mode: rules (default), local Ollama, or auto (local then rules).
// The UI may override ASK_MODE per request. Unknown values fall back to rules.

export const ASK_MODES = Object.freeze(['rules', 'local', 'auto']);

export function resolveAskMode(requested, env = process.env) {
  const raw = String(requested || env.ASK_MODE || 'rules').trim().toLowerCase();
  return ASK_MODES.includes(raw) ? raw : 'rules';
}

export function ollamaConfig(env = process.env) {
  const timeoutMs = Number(env.ASK_LOCAL_TIMEOUT_MS);
  const minConfidence = Number(env.ASK_LOCAL_MIN_CONFIDENCE);
  return {
    url: String(env.OLLAMA_URL || 'http://127.0.0.1:11434').replace(/\/+$/, ''),
    model: String(env.OLLAMA_MODEL || env.ASK_OLLAMA_MODEL || 'llama3.2:3b'),
    timeoutMs: Number.isFinite(timeoutMs) && timeoutMs >= 200 ? timeoutMs : 8000,
    minConfidence: Number.isFinite(minConfidence) && minConfidence >= 0 && minConfidence <= 1 ? minConfidence : 0.55,
  };
}

export function askLocalWrong(env = process.env) {
  return env.ASK_LOCAL_IMPL === 'wrong';
}

/** Local Ask talks only to the configured Ollama HTTP URL. Cloud model hosts are refused. */
export function assertLocalOllamaUrl(url) {
  let parsed;
  try { parsed = new URL(url); } catch {
    throw Object.assign(new Error('OLLAMA_URL is not a valid URL.'), { status: 400, code: 'bad_ollama_url' });
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw Object.assign(new Error('OLLAMA_URL must be http or https.'), { status: 400, code: 'bad_ollama_url' });
  }
  const host = parsed.hostname.toLowerCase();
  const cloud = ['api.openai.com', 'api.anthropic.com', 'generativelanguage.googleapis.com', 'api.groq.com', 'api.mistral.ai', 'openrouter.ai'];
  if (cloud.includes(host) || host.endsWith('.openai.azure.com')) {
    throw Object.assign(new Error('Local Ask talks to Ollama only. Cloud model APIs are not used.'), { status: 400, code: 'cloud_refused' });
  }
  return parsed;
}
