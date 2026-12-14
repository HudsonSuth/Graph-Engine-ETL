// StreamGraph tools for agents, in-process (plan §11 "our own graph as tools", D1 direct).
// Same names as the MCP server so a per-flow allowlist works for both. Every call is ABAC-filtered
// (read on the node's type; results go through viewNode so masked fields stay hidden) and then
// the marking clearance, so a marked property is not returned above it.
import { APPS_WRONG } from '../apps.js';
import { openRecord, policyFor } from '../markings.js';
const slim = n => {
  if (!n) return null;
  const props = {};
  for (const [k, v] of Object.entries(n.props || n.properties || {})) {
    if (k.startsWith('_')) continue;
    props[k] = v;
  }
  return { id: n.id, type: n.label || n.type, key: n.key, label: n.key || n.label, properties: props };
};

function who(subject) {
  if (!subject) return null;
  if (typeof subject === 'string') return { subjectId: subject };
  return subject;
}

async function canRead(engine, subject, entity) {
  if (!engine || !subject || !entity) return false;
  const sub = who(subject);
  const d = await engine.decide({ ...(sub.subjectId && !sub.id ? { subjectId: sub.subjectId } : { subject: sub.subject || sub }), action: 'read', entity, env: { via: 'agent-tool' } }).catch(() => ({ allow: false }));
  return !!d.allow;
}

function view(engine, subject, node) {
  if (!node) return null;
  const sub = typeof subject === 'string' ? engine?.subject?.(subject) : (subject?.subject || subject);
  if (engine && sub && typeof engine.viewNode === 'function') return engine.viewNode(sub, node) || null;
  return node;
}

function opened(graph, node) {
  if (!node) return null;
  if (APPS_WRONG()) return node;
  const record = { id: node.id, label: node.label || node.type, key: node.key, props: node.props || node.properties || {} };
  const seen = openRecord(record, policyFor(graph), { path: 'tools' });
  if (!seen) return null;
  if (seen.props === record.props) return node;
  return { ...node, props: seen.props, properties: seen.props };
}

function cite(node) {
  const base = slim(node);
  if (!base) return null;
  const props = node.props || node.properties || {};
  const run = typeof props.source_run === 'string' ? props.source_run : null;
  return { ...base, citation: { id: base.id, run } };
}

const cap = (n, max = 50) => Math.max(1, Math.min(Number(n) || 50, max));

/**
 * @param {object} o
 * @param {import('../graph.js').GraphStore} [o.graph]
 * @param {import('../abac/engine.js').AbacEngine} [o.engine]
 * @param {object} [o.subject]
 * @param {import('../wiki/service.js').WikiService} [o.wiki]
 */
export function makeGraphTools({ graph, engine, subject, wiki, maxResults = 50 } = {}) {
  const tools = [];
  if (graph) {
    tools.push({
      name: 'search_nodes',
      description: 'Case-insensitive text search over node key and property values. Optional type filter. Only nodes you may read are returned.',
      parameters: { type: 'object', properties: { text: { type: 'string' }, types: { type: 'array', items: { type: 'string' } }, limit: { type: 'number' } } },
      async invoke(args = {}) {
        const q = String(args.text || args.q || '').slice(0, 300);
        const types = Array.isArray(args.types) ? args.types.map(String) : null;
        const hits = graph.search(q, cap(args.limit, maxResults) * 4);
        const items = [];
        for (const n of hits) {
          if (types?.length && !types.includes(n.label)) continue;
          if (!(await canRead(engine, subject, n.label))) continue;
          const v = view(engine, subject, opened(graph, n));
          if (v) items.push(cite(v));
          if (items.length >= cap(args.limit, maxResults)) break;
        }
        return { items, count: items.length };
      },
    });
    tools.push({
      name: 'get_node',
      description: 'A node by id plus neighbouring nodes you may read (one hop).',
      parameters: { type: 'object', properties: { id: { type: 'string' }, limit: { type: 'number' } }, required: ['id'] },
      async invoke(args = {}) {
        const id = String(args.id || '');
        const n = graph.getNode(id);
        if (!n || !(await canRead(engine, subject, n.label))) return 'error: not found or not visible';
        const seed = view(engine, subject, opened(graph, n));
        if (!seed) return 'error: not found or not visible';
        const neighbours = [];
        for (const e of graph.edges()) {
          if (e.from !== id && e.to !== id) continue;
          const other = graph.getNode(e.from === id ? e.to : e.from);
          if (!other || !(await canRead(engine, subject, other.label))) continue;
          const v = view(engine, subject, opened(graph, other));
          if (v) neighbours.push({ ...cite(v), via: e.type, direction: e.from === id ? 'out' : 'in' });
          if (neighbours.length >= cap(args.limit, maxResults)) break;
        }
        return { node: cite(seed), neighbours, count: neighbours.length };
      },
    });
    tools.push({
      name: 'neighborhood',
      description: 'Nodes within hops (0-6) of the seed ids, plus the links among them, breadth first, access-filtered, with a node cap.',
      parameters: { type: 'object', properties: { seeds: { type: 'array', items: { type: 'string' } }, hops: { type: 'number' }, maxNodes: { type: 'number' } }, required: ['seeds'] },
      async invoke(args = {}) {
        const seeds = (Array.isArray(args.seeds) ? args.seeds : [args.seeds]).map(String).filter(Boolean);
        const hops = Math.max(0, Math.min(Number(args.hops) || 1, 6));
        const maxNodes = cap(args.maxNodes, Math.min(maxResults, 200));
        const seen = new Map();
        const queue = [];
        for (const id of seeds) {
          const n = graph.getNode(id);
          if (!n || !(await canRead(engine, subject, n.label))) continue;
          const v = view(engine, subject, opened(graph, n));
          if (!v || seen.has(v.id)) continue;
          seen.set(v.id, { ...cite(v), hop: 0 });
          queue.push({ id: v.id, hop: 0 });
        }
        if (!seen.size) return { error: `None of the seed nodes exist or are visible: ${seeds.join(', ')}` };
        let truncated = false;
        for (let i = 0; i < queue.length; i++) {
          const cur = queue[i];
          if (cur.hop >= hops) continue;
          for (const e of graph.edges()) {
            if (e.from !== cur.id && e.to !== cur.id) continue;
            const oid = e.from === cur.id ? e.to : e.from;
            if (seen.has(oid)) continue;
            const n = graph.getNode(oid);
            if (!n || !(await canRead(engine, subject, n.label))) continue;
            const v = view(engine, subject, opened(graph, n));
            if (!v) continue;
            if (seen.size >= maxNodes) { truncated = true; break; }
            seen.set(v.id, { ...cite(v), hop: cur.hop + 1 });
            queue.push({ id: v.id, hop: cur.hop + 1 });
          }
          if (truncated) break;
        }
        const ids = new Set(seen.keys());
        const links = [];
        for (const e of graph.edges()) {
          if (ids.has(e.from) && ids.has(e.to)) links.push({ id: e.id, type: e.type, fromId: e.from, toId: e.to });
        }
        return { nodes: [...seen.values()], links, hops, truncated, count: seen.size };
      },
    });
    tools.push({
      name: 'query',
      description: 'A Cypher-like pattern query over the in-memory graph (same language as GraphStore.query). Only rows whose nodes you may read are returned.',
      parameters: { type: 'object', properties: { pattern: { type: 'string' }, limit: { type: 'number' } }, required: ['pattern'] },
      async invoke(args = {}) {
        const pattern = String(args.pattern || '').slice(0, 500);
        if (!pattern) return 'error: empty pattern';
        let rows;
        try { rows = graph.query(pattern, cap(args.limit, maxResults) * 4); }
        catch (e) { return `error: ${e.message}`; }
        const out = [];
        for (const row of rows) {
          const nodes = Object.values(row).filter(n => n && n.id && n.label);
          let ok = true;
          const viewed = {};
          for (const [k, n] of Object.entries(row)) {
            if (!n || !n.id || !n.label) { viewed[k] = n; continue; }
            if (!(await canRead(engine, subject, n.label))) { ok = false; break; }
            const v = view(engine, subject, opened(graph, n));
            if (!v) { ok = false; break; }
            viewed[k] = cite(v);
          }
          if (ok) out.push(viewed);
          if (out.length >= cap(args.limit, maxResults)) break;
        }
        return { rows: out, count: out.length };
      },
    });
  }
  if (wiki) {
    tools.push({
      name: 'wiki_search',
      description: 'Full-text search over wiki note titles, paths and bodies (only notes you may read).',
      parameters: { type: 'object', properties: { q: { type: 'string' }, vault: { type: 'string' }, limit: { type: 'number' } } },
      async invoke(args = {}) {
        const q = String(args.q || args.text || '').toLowerCase().slice(0, 300);
        const vault = args.vault ? String(args.vault) : null;
        const items = [];
        for (const x of wiki.notes(vault)) {
          const n = x.note;
          if (!(await canRead(engine, subject, n.label))) continue;
          const blob = `${n.path || ''} ${n.title || n.key || ''} ${n.body || ''}`.toLowerCase();
          if (q && !blob.includes(q)) continue;
          items.push({ vault: x.vault, path: n.path, id: wiki.nodeId(x), type: n.label, title: n.title || n.key, excerpt: String(n.body || '').replace(/\s+/g, ' ').slice(0, 240) });
          if (items.length >= cap(args.limit, maxResults)) break;
        }
        return { items, count: items.length };
      },
    });
    tools.push({
      name: 'wiki_get',
      description: 'One wiki note (frontmatter, body, trust). You must be allowed to read its type.',
      parameters: { type: 'object', properties: { id: { type: 'string' }, vault: { type: 'string' }, path: { type: 'string' } } },
      async invoke(args = {}) {
        const x = args.vault && args.path ? wiki.find({ vault: String(args.vault), path: String(args.path) }) : wiki.find(String(args.id || args.path || ''));
        if (!x) return 'error: note not found';
        if (!(await canRead(engine, subject, x.note.label))) return 'error: not found or not visible';
        const n = x.note, d = wiki.derived(n);
        return { vault: x.vault, path: n.path, id: wiki.nodeId(x), type: n.label, title: n.title || n.key, frontmatter: n.frontmatter || {}, body: n.body, trust_tier: d.trust_tier, status: d.status, sha256: n.sha256 };
      },
    });
  }
  return tools;
}
