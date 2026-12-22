// POST /api/explore/layout-recommend. Read-only layout and grouping advice
// for the graph currently shown. Access rules filter nodes before any signal
// is measured, so hidden nodes cannot change the recommendation.
import { recommendLayout } from '../shared/layout-recommend.js';

async function visibleGraph(ex, { ids = null } = {}) {
  const principal = ex.config.principal;
  const actAs = ex.config.uiActAs || null;
  const scope = ids?.length ? { kind: 'ids', ids } : { kind: 'all' };
  const input = await ex.algo.buildInput(scope, { principal, actAs });
  const nodes = [];
  for (const id of input.nodes) {
    const live = ex.service.live(id);
    const view = live && ex.service.view(live, principal);
    const guarded = view ? (await ex.guard([view], actAs))[0] : null;
    if (!guarded) continue;
    nodes.push({
      id: guarded.id,
      type: guarded.type,
      label: guarded.label,
      properties: guarded.properties || {},
      eventTime: guarded.eventTime,
      updatedAt: guarded.updatedAt,
      geometry: guarded.geometry,
    });
  }
  const allowed = new Set(nodes.map(n => n.id));
  const links = input.links.filter(l => allowed.has(l.s) && allowed.has(l.t));
  return { nodes, links };
}

export async function handleLayoutRecommend(ex, body = {}) {
  const visibleIds = Array.isArray(body?.ids) ? body.ids.map(String).slice(0, 20000).map(id => {
    const resolved = ex.service.resolveId(id);
    if (ex.service.live(resolved)) return resolved;
    const prefixed = ex.service.resolveId(id.startsWith('sg:node:') ? id : `sg:node:${id}`);
    return ex.service.live(prefixed) ? prefixed : resolved;
  }) : null;
  if (visibleIds && !visibleIds.length) {
    return { status: 200, body: { ...recommendLayout({ nodes: [], links: [] }), readOnly: true } };
  }
  const graph = await visibleGraph(ex, { ids: visibleIds });
  const recommendation = recommendLayout(graph);
  return {
    status: 200,
    body: {
      ...recommendation,
      visibleNodes: graph.nodes.length,
      visibleLinks: graph.links.length,
      readOnly: true,
    },
  };
}
