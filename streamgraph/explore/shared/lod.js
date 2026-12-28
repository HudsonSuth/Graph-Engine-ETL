// Larger-graph level of detail for the Explore overlay (tree-row blocks, orthogonal connectors, line jumps).
// Pure: the same planner runs in the browser and in Node tests. A DELIBERATELY WRONG twin lives in lod-wrong.js.
// Default drawing is unchanged on small graphs at the fitted camera. On a larger graph the planner
// drops off-screen work, skips obstacle checks and line jumps when zoomed out, and honours the style
// lod fields that were previously unused (labelZoomThreshold, hideEdgesOnMoveAbove).

export const LARGE_GRAPH_NODES = 800;
export const LARGE_GRAPH_EDGES = 1200;

const num = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? v : d);

/**
 * @param {{ nodeCount?: number, edgeCount?: number, cameraRatio?: number, moving?: boolean, settings?: object }} input
 * cameraRatio follows sigma: 1 is the fitted view, larger is zoomed out.
 */
export function planDrawLod({ nodeCount = 0, edgeCount = 0, cameraRatio = 1, moving = false, settings = {} } = {}) {
  const labelZoomThreshold = num(settings.labelZoomThreshold, 6);
  const hideEdgesOnMoveAbove = num(settings.hideEdgesOnMoveAbove, 5000);
  const autoClusterAbove = num(settings.autoClusterAbove, 15000);
  const n = Math.max(0, nodeCount | 0), e = Math.max(0, edgeCount | 0);
  const ratio = Number.isFinite(cameraRatio) && cameraRatio > 0 ? cameraRatio : 1;
  const large = n >= LARGE_GRAPH_NODES || e >= LARGE_GRAPH_EDGES;
  // Explore fitCamera often lands near ratio 1.35, so treat that as the default view.
  const zoomedOut = ratio > 1.5;
  // Style default 6: hide automatic labels once the camera is farther out than threshold/4 (1.5).
  const hideLabels = large && ratio >= Math.max(1.2, labelZoomThreshold / 4);
  const hideConnectors = !!moving && e > hideEdgesOnMoveAbove;
  // Large graphs skip obstacle checks (each edge would test every node block). Line jumps stay
  // at the fitted camera unless the edge set is huge or the camera is zoomed out / moving.
  const simplify = large && settings.layoutKind !== 'hierarchy';
  const skipJumps = hideConnectors || (large && (zoomedOut || e > 2500));
  return {
    large,
    viewportCull: large,
    drawLabels: !hideLabels,
    drawConnectors: !hideConnectors,
    obstacleRouting: !simplify,
    drawJumps: !skipJumps,
    simpleBlocks: false, // tree-row blocks stay the default look; LOD reduces work, it does not restyle
    hideEdgesOnMoveAbove,
    labelZoomThreshold,
    autoClusterAbove,
  };
}

/** Work the overlay would do for this plan. Tests fail when LOD stops reducing a large graph. */
export function lodWork(plan, { nodeCount = 0, edgeCount = 0, visibleNodes = nodeCount, visibleEdges = edgeCount, forcedLabels = 0 } = {}) {
  const nodes = plan.viewportCull ? Math.max(0, visibleNodes) : Math.max(0, nodeCount);
  const edges = !plan.drawConnectors ? 0 : plan.viewportCull ? Math.max(0, visibleEdges) : Math.max(0, edgeCount);
  const obstacles = plan.obstacleRouting ? nodes : 0;
  return {
    nodesConsidered: nodes,
    edgesRouted: edges,
    obstacleChecks: edges * obstacles,
    labelsPlanned: plan.drawLabels ? nodes : Math.min(nodes, Math.max(0, forcedLabels)),
    jumps: plan.drawJumps && plan.drawConnectors ? edges : 0,
  };
}

/** True when a viewport point is inside the canvas plus a margin (used by the overlay cull). */
export function inViewport(p, width, height, margin = 80) {
  return p && p.x >= -margin && p.y >= -margin && p.x <= width + margin && p.y <= height + margin;
}
