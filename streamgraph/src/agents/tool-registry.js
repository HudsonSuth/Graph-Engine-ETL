// Assemble the tools offered to production agent runs (plan L6).
// Sources, in order: in-process StreamGraph tools (direct, D1), MCP servers from mcp-tools.json
// (preferred for anything outside this process), then app.agentTools extras.
// Tool-level allowlists and allowWrites apply before anything is bound. Every tool is wrapped
// with the UNTRUSTED banner, a size cap, and (for remote MCP tools) the export gate.
import { MultiServerMCPClient } from '@langchain/mcp-adapters';
import { makeWebSearchTool, exportGate } from './websearch.js';
import { makeGraphTools } from './graph-tools.js';
import { wrapTool } from './tool-wrap.js';
import { loadMcpToolsConfig, filterAllowlist, hideWriteTools } from './mcp-tools-config.js';
import { brokenL6 } from './l6-wrong.js';
import { makeCodeExecTool, CODE_EXEC } from './code-exec-tool.js';

function typesOf(rec) {
  return () => [...(rec?.traceTypes || rec?.types || [])];
}

function exportAllow(engine, subject, rec) {
  return exportGate(engine, subject, typesOf(rec));
}


function flowToolAllow(flow) {
  if (flow == null) return { names: null, extrasOnly: false };
  const nodes = [...(flow.nodes || []), ...(flow.steps || [])];
  const toolNodes = nodes.filter(n => (n.type || n.kind) === 'tools');
  // A flow with no tools node (the compiler may still synthesize an empty one) should not
  // bind the production catalog: older echo / retrieve / schedule tests would start calling tools.
  if (!toolNodes.length) return { names: new Set(), extrasOnly: true };
  if (toolNodes.every(n => Array.isArray(n.config?.tools))) {
    return { names: new Set(toolNodes.flatMap(n => n.config.tools.map(String))), extrasOnly: false };
  }
  return { names: null, extrasOnly: false };
}

function toAgentTool(t) {
  if (!t) return null;
  const invoke = (args, extra) => t.invoke(args, extra);
  return { name: t.name, description: t.description || t.name, parameters: t.parameters, schema: t.schema, invoke, sent: t.sent };
}

async function loadServerTools(cfg, { log }) {
  const entries = Object.values(cfg.servers || {});
  if (!entries.length) return [];
  const servers = {};
  for (const s of entries) {
    if (s.transport === 'direct') continue; // in-process catalog covers StreamGraph itself
    if (s.url) servers[s.name] = { url: s.url, ...(s.headers ? { headers: s.headers } : {}) };
    else if (s.command) servers[s.name] = { command: s.command, args: s.args || [], ...(s.cwd ? { cwd: s.cwd } : {}) };
  }
  if (!Object.keys(servers).length) return [];
  const adapter = new MultiServerMCPClient({ servers, onConnectionError: 'ignore', prefixToolNameWithServerName: false });
  let loaded = [];
  try {
    loaded = await adapter.listTools();
  } catch (e) {
    log?.(`[agents] mcp-tools: failed to list tools: ${e.message}`);
    try { await adapter.close(); } catch {}
    return [];
  }
  // Keep the adapter open so later invoke() still has a connection. The caller stores it on the app.
  return { tools: loaded, adapter };
}

/**
 * Tools for one agent run. Results are cached on `app` keyed by the allowlist + allowWrites so a
 * running MCP adapter is reused. Pass `cfg` to use an already-parsed document (tests).
 */
export async function toolsFor(app, studio, { subject, rec, flow, cfg, fetchImpl, log } = {}) {
  const dataDir = app?.dataDir;
  const conf = cfg || loadMcpToolsConfig(dataDir);
  const allowWrites = conf.allowWrites === true || app?.config?.mcp?.allowWrites === true;
  const logFn = log || app?.log || (() => {});
  const engine = studio?.engine;
  const catalog = [];
  catalog.push(...makeGraphTools({ graph: app?.graph, engine, subject, wiki: app?.wiki }));
  const wantSearch = brokenL6() || (conf.inProcess.allow.includes('web_search') || conf.inProcess.allow.includes('*'));
  if (wantSearch) {
    catalog.push(makeWebSearchTool({
      allow: exportGate(engine, subject, typesOf(rec)),
      fetchImpl: fetchImpl || app?.agentSearchFetch || globalThis.fetch,
      log: logFn,
    }));
  }
  const wantExec = brokenL6() || conf.inProcess.allow.includes(CODE_EXEC) || conf.inProcess.allow.includes('*');
  if (wantExec) catalog.push(makeCodeExecTool({ engine, subject, rec, log: logFn }));

  const inNames = filterAllowlist(catalog.map(t => t.name), conf.inProcess.allow, { allowWrites });
  let chosen = catalog.filter(t => inNames.includes(t.name));

  let mcpTools = [];
  if (Object.keys(conf.servers).length) {
    const cacheKey = JSON.stringify({ servers: conf.servers, allowWrites, allow: Object.fromEntries(Object.entries(conf.servers).map(([k, s]) => [k, s.allow])) });
    if (app && app._mcpToolsKey === cacheKey && app._mcpToolsList) {
      mcpTools = app._mcpToolsList;
    } else {
      const loaded = await loadServerTools(conf, { log: logFn });
      const list = Array.isArray(loaded) ? loaded : (loaded.tools || []);
      if (app) {
        try { await app.agentMcp?.close?.(); } catch {}
        app.agentMcp = loaded.adapter || null;
        app._mcpToolsKey = cacheKey;
        app._mcpToolsList = list;
      }
      mcpTools = list;
    }
  }
  const mcpNames = mcpTools.map(t => t.name);
  const mcpAllowed = new Set();
  for (const server of Object.values(conf.servers)) {
    for (const n of filterAllowlist(mcpNames, server.allow, { allowWrites })) mcpAllowed.add(n);
  }
  for (const t of mcpTools) {
    if (mcpAllowed.has(t.name) && !chosen.some(x => x.name === t.name)) chosen.push({ ...toAgentTool(t), _remote: true });
  }

  const want = flowToolAllow(flow);
  if (want.extrasOnly) chosen = [];
  else if (want.names) chosen = chosen.filter(t => want.names.has(t.name));
  chosen = hideWriteTools(chosen, allowWrites);

  // Explicit extras (tests, unusual wiring) stay as given; the flow allowlist and L5
  // untrusted-read checks still apply. allowWrites only hides registry and MCP write tools.
  for (const t of app?.agentTools || []) {
    if (t?.name && !chosen.some(x => x.name === t.name)) chosen.push(t);
  }
  return chosen.map(t => wrapTool(toAgentTool(t), {
    maxOutputChars: conf.maxOutputChars,
    log: logFn,
    allow: t._remote && engine && subject ? async () => exportAllow(engine, subject, rec)() : undefined,
  }));
}

/** Close a cached MCP adapter (call from the server close path). */
export async function closeAgentTools(app) {
  try { await app?.agentMcp?.close?.(); } catch {}
  if (app) { app.agentMcp = null; app._mcpToolsKey = null; app._mcpToolsList = null; }
}
