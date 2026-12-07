// Hooks around every agent tool (plan §11, A6.3): UNTRUSTED banner, size cap, optional ABAC/export gate, latency log.
import { WRITE_TOOLS } from './validate.js';
import { brokenL6 } from './l6-wrong.js';
import { DEFAULT_MAX_OUTPUT } from './mcp-tools-config.js';

export const UNTRUSTED = s => `<untrusted-data>\n${String(s).replace(/<\/?untrusted-data>/g, '')}\n</untrusted-data>`;

export function capOutput(s, max = DEFAULT_MAX_OUTPUT) {
  const t = String(s ?? '');
  const n = Math.max(1, Number(max) || DEFAULT_MAX_OUTPUT);
  if (t.length <= n) return t;
  return `${t.slice(0, n)}\n…[truncated, ${t.length} chars]`;
}

/**
 * ToolHooks used when loading remote MCP tools through @langchain/mcp-adapters (preferred path, D1).
 * The after-hook banners and caps the result so even a path that bypasses wrapTool still gets A6.3.
 */
export function makeToolHooks({ maxOutputChars = DEFAULT_MAX_OUTPUT, before, log } = {}) {
  return {
    async beforeToolCall(request, state, config) {
      if (typeof before === 'function') return before(request, state, config);
    },
    async afterToolCall(request) {
      if (brokenL6()) return; // DELIBERATELY WRONG: no banner, no cap
      const result = request.result;
      const text = typeof result === 'string' ? result : (result == null ? '' : JSON.stringify(result));
      const out = UNTRUSTED(capOutput(text, maxOutputChars));
      log?.(`mcp tool ${request.serverName}/${request.name} ${out.length} chars`);
      return { result: out };
    },
  };
}

/**
 * Wrap a {name, description, parameters?, schema?, invoke} or LangChain tool so its output is
 * untrusted, size-capped, and optionally gated. Idempotent if already wrapped.
 */
export function wrapTool(tool, { maxOutputChars = DEFAULT_MAX_OUTPUT, allow, log } = {}) {
  if (!tool || typeof tool.invoke !== 'function') throw new Error('wrapTool needs a tool with invoke');
  if (tool._sgWrapped && !brokenL6()) return tool;
  const invoke = async (args = {}, extra = {}) => {
    if (typeof allow === 'function') {
      const ok = brokenL6() ? true : await allow(tool, args, extra); // DELIBERATELY WRONG: skip the gate
      if (!ok) return brokenL6() ? await tool.invoke(args, extra) : 'error: access_denied';
    }
    const t0 = Date.now();
    const r = await tool.invoke(args, extra);
    const raw = typeof r === 'string' ? r : JSON.stringify(r);
    const text = brokenL6() ? raw : capOutput(raw, maxOutputChars);
    const out = brokenL6() ? text : UNTRUSTED(text);
    log?.(`tool ${tool.name} ${Date.now() - t0}ms ${text.length} chars`);
    return out;
  };
  return { ...tool, invoke, _sgWrapped: true };
}

export function isWriteToolName(name) {
  return WRITE_TOOLS.has(String(name || ''));
}
