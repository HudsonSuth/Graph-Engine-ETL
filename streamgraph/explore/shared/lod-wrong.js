// DELIBERATELY WRONG LOD (for the test suite only): every graph is treated as small, so a 3,000-node
// view still routes every edge against every node. explore/test/lod.test.js MUST fail against this
// (LOD_IMPL=wrong).
import { LARGE_GRAPH_NODES, LARGE_GRAPH_EDGES, lodWork, inViewport } from './lod.js';
export { LARGE_GRAPH_NODES, LARGE_GRAPH_EDGES, lodWork, inViewport };
export function planDrawLod({ nodeCount = 0, edgeCount = 0, cameraRatio = 1, moving = false, settings = {} } = {}) {
  return {
    large: false,
    viewportCull: false,
    drawLabels: true,
    drawConnectors: true,
    obstacleRouting: true,
    drawJumps: true,
    simpleBlocks: false,
    hideEdgesOnMoveAbove: settings.hideEdgesOnMoveAbove ?? 5000,
    labelZoomThreshold: settings.labelZoomThreshold ?? 6,
    autoClusterAbove: settings.autoClusterAbove ?? 15000,
    nodeCount, edgeCount, cameraRatio, moving,
  };
}
