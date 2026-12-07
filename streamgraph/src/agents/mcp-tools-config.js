// Loader for data/mcp-tools.json: MCP server entries and tool-level allowlists (plan §11, L6).
// Fail closed: a missing or empty allow list loads no tools from that source. `*` may only expand
// to non-write tools, and is refused when write tools are enabled (never `*` for write tools).
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { WRITE_TOOLS } from './validate.js';
import { brokenL6 } from './l6-wrong.js';

export const DEFAULT_MAX_OUTPUT = 20_000;
export const DEFAULT_IN_PROCESS = ['search_nodes', 'neighborhood', 'get_node', 'query', 'wiki_search', 'wiki_get', 'web_search'];

export function mcpToolsPath(dataDir) {
  return dataDir ? join(dataDir, 'mcp-tools.json') : null;
}

/**
 * @param {string|null} dataDir
 * @param {object} [raw]  already-parsed document; skips the file when provided
 */
export function loadMcpToolsConfig(dataDir, raw) {
  let doc = raw;
  if (doc === undefined) {
    const p = mcpToolsPath(dataDir);
    if (p && existsSync(p)) {
      try { doc = JSON.parse(readFileSync(p, 'utf8')); }
      catch (e) { throw Object.assign(new Error(`mcp-tools.json is not valid JSON: ${e.message}`), { code: 'mcp_tools_invalid' }); }
    } else {
      doc = { allowWrites: false, inProcess: { allow: [...DEFAULT_IN_PROCESS] } };
    }
  }
  return normalizeMcpToolsConfig(doc);
}

export function normalizeMcpToolsConfig(doc) {
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) throw Object.assign(new Error('mcp-tools.json must be an object'), { code: 'mcp_tools_invalid' });
  const allowWrites = doc.allowWrites === true;
  const maxOutputChars = Number.isFinite(Number(doc.maxOutputChars)) ? Math.max(256, Math.min(Number(doc.maxOutputChars), 200_000)) : DEFAULT_MAX_OUTPUT;
  const hostAllow = Array.isArray(doc.hostAllow) ? doc.hostAllow.map(String) : null;
  const inProcess = {
    allow: listOf(doc.inProcess?.allow ?? doc.allow ?? DEFAULT_IN_PROCESS),
  };
  const servers = {};
  for (const [name, raw] of Object.entries(doc.servers || {})) {
    if (!raw || typeof raw !== 'object') throw Object.assign(new Error(`mcp-tools.json server "${name}" must be an object`), { code: 'mcp_tools_invalid' });
    const allow = listOf(raw.allow);
    const transport = String(raw.transport || (raw.url ? 'http' : raw.command ? 'stdio' : 'direct'));
    if (raw.url && hostAllow) {
      let host;
      try { host = new URL(raw.url).hostname; } catch { throw Object.assign(new Error(`mcp-tools.json server "${name}" has a bad url`), { code: 'mcp_tools_invalid' }); }
      if (!hostAllow.includes(host)) throw Object.assign(new Error(`mcp-tools.json server "${name}" host ${host} is not on hostAllow`), { code: 'mcp_tools_host' });
    }
    servers[name] = {
      name,
      transport,
      command: raw.command ? String(raw.command) : null,
      args: Array.isArray(raw.args) ? raw.args.map(String) : [],
      url: raw.url ? String(raw.url) : null,
      headers: raw.headers && typeof raw.headers === 'object' ? raw.headers : undefined,
      allow,
      cwd: raw.cwd ? String(raw.cwd) : undefined,
    };
  }
  return { allowWrites, maxOutputChars, hostAllow, inProcess, servers, raw: doc };
}

function listOf(v) {
  if (v == null) return [];
  if (!Array.isArray(v) || v.some(x => typeof x !== 'string' || !x)) throw Object.assign(new Error('a tool allowlist must be a list of tool names'), { code: 'mcp_tools_invalid' });
  return v.map(String);
}

/**
 * Expand an allowlist against names that actually exist. `*` is only the non-write set, and is
 * refused when writes are enabled. A missing list loads nothing (fail closed).
 */
export function filterAllowlist(available, allow, { allowWrites = false } = {}) {
  const names = [...new Set((available || []).map(String))];
  if (brokenL6()) return names; // DELIBERATELY WRONG: every tool is loaded, allowlist ignored
  const listed = Array.isArray(allow) ? allow.map(String) : [];
  if (!listed.length) return [];
  if (listed.includes('*')) {
    if (allowWrites) throw Object.assign(new Error('allow may not use * when write tools are enabled'), { code: 'star_writes' });
    return names.filter(n => !WRITE_TOOLS.has(n));
  }
  const ok = n => listed.includes(n) || listed.some(a => n.endsWith('_' + a) || n.endsWith('__' + a));
  return names.filter(ok);
}

/** A6.4: write and destructive tools stay hidden unless allowWrites is true. */
export function hideWriteTools(tools, allowWrites) {
  if (brokenL6() || allowWrites === true) return tools;
  return (tools || []).filter(t => !WRITE_TOOLS.has(t.name || t));
}
