// StreamGraph Explore — WebGL exploration UI (SPEC §8-§11). Sigma.js v4 + graphology.
import Graph from 'graphology';
import Sigma from 'sigma';
import { sdfCircle, sdfSquare, sdfDiamond, sdfTriangle, layerFill, pathLine, pathLoop, pathCurved, pathStep, pathStepCurved, extremityArrow, layerDashed } from 'sigma/rendering';
import { layerBorder } from '@sigma/node-border';
import { layerImage } from '@sigma/node-image';
import { SymbolAtlas } from './symbols.js';
import { fieldLevel, fieldLabel, resolveSymbol } from '../shared/symbols.js';
import { compileStyle, THEMES } from '../shared/style.js';
import { ViewStore, neighborhood } from '../shared/view-store.js';
import { LAYOUT_KINDS, DEFAULT_LAYOUT } from '../shared/layouts.js';
import { NESTED_CHILD_LAYOUTS, NESTED_CONTAINER_LAYOUTS, routeNestedEdge, routeNestedEdges, routingObstacles } from '../shared/nested-layout.js';
import { planGraphLabels, MIN_LABEL_PX, edgeLabelAngle, sigmaLabelPosition, nodeBlockBox, nodeBlockName, nodeBlockType, nodeBlockShowsType } from '../shared/labels.js';
import { rowFitFont } from '../shared/layout-quality.js';
import { embeddingFitScale, embeddingLabelMetrics } from '../shared/embedding-view.js';
import { bindProjectionView, renderProjectionView, setProjectionOpen } from './projection-ui.js';
import { bindFlowView, renderFlowView, resetDiffusion, setDiffusionStep, setFlowOpen, startDiffusion } from './flow-ui.js';
import { bindSupernodes, clearSupernodes, collapseCommunity, expandSelectedSupernodes, expandSupernode, groupSelection, isSupernode, renderCommunityList, supernodeDetails } from './supernodes-ui.js';
import { bindContainerDetails, bindContainers, collapseContainer, containerDetails, containerMemberBoxes, drawContainerBoxes, expandContainer, hitContainer, isContainerSummary, moveContainerMembers, refreshContainers, syncContainerCollapseDrawing, toggleContainer } from './containers-ui.js';
import { applySwimLaneLayout, bindSwimLanes, clampDraggedNode, currentLaneBands, currentPoolBands, drawSwimLanes, drawSwimPools, expandLane, expandPool, isLaneSummary, isPoolSummary, syncSwimLaneControls, syncSwimLaneDrawing, toggleLane, togglePool } from './swim-lanes-ui.js';
import { emptySwimLaneState, swimLaneStateFromUrl } from '../shared/swim-lanes.js';
import { applyLayoutLabelOverrides, deoverlapLayoutLabels } from '../shared/layout-labels.js';
import { applyNestedDrawing, captureNestedDrawing, exportDrawingPayload } from '../shared/nested-drawing.js';
import { containerBoxes as graphContainerBoxes } from '../shared/container-nodes.js';
import { bindInsights, findInsights, selectInsight } from './insights-ui.js';
import { bindAsk, runAsk } from './ask-ui.js';
import { bindLayoutRecommend, refreshLayoutRecommend, scheduleLayoutRecommend, applyRecommendation } from './layout-recommend-ui.js';
import { listCommunities } from '../shared/supernodes.js';
import { bindMotifs, findVisibleMotifs, highlightMotifType, renderSelectedMotifs, selectMotif, stepMotif } from './motifs-ui.js';
import { applyTimeStep, bindTemporal, renderEventPlot, setEventsOpen, setHistoryOpen, startPlayback, stepPlayback, stopPlayback } from './temporal-ui.js';
import { clampTimeMode, clampWindowFrac, itemVisibleAt, windowStartCut } from '../shared/playback.js';
import { bindTemporalMetrics, burstBands, findTemporalPath, runBursts, runEvolvingCommunities, runTemporalCloseness } from './temporal-metrics-ui.js';
import { countCrossingJumps, countDrawnCrossings, crossingAvoidBoxes, insertCrossingHops, rectPort, portLaneSlide } from '../shared/routing.js';
import { edgePathName as slopePathName, routeEdge, overlayDrawsConnectors, resolveRouting } from '../shared/routing.js';
import { bundledViewportPaths } from '../shared/bundling.js';
import { initialLayoutPlan } from './load-plan.js';
import { displayLabel } from '../shared/model.js';
import { DEFAULT_DESIGNER, addTag, chartCounts, designerAllows, edgeTemplateFor, formatComputed, templateFor } from '../shared/designer.js';
import { branchChildren, graphTree, inspectorFields, linkedRows, markTreeSelection, treePlacement } from '../shared/selection.js';
import { MATRIX_ORDERS, buildAdjacencyMatrix, markMatrixSelection, matrixClickTarget, matrixCommunities, matrixIsDirected, matrixShowsAllLabels, orderMatrixNodes } from '../shared/matrix.js';
import { communityBoxes } from '../shared/encoding.js';
import { containmentBoxesOn, suggestedGroupingHullsOn } from '../shared/grouping-visibility.js';
import { bindRowSummaries, bindRowSummaryDetails, expandClickedSummary, exportIdsForRowSummaries, isRowSummary, refreshRowSummaries, revealSummaryMember, rowSummaryDetails, scheduleRowSummaryLod, syncRowSummaryDrawing } from './row-summary-ui.js';
import { isRowSummaryMetaEdgeId } from '../shared/row-summary.js';
import { focusToCentre, moveFocus } from '../shared/hyperbolic.js';
import { geoOf } from '../shared/geo-core.js';
import { LAYER_CATALOG, CATALOG_BY_ID, captureMapBlock, resolveMapPersistence, urlLayerInput, writeLayerUrl, decorateRow, freshnessBadge, countBadge, drawnCount, groupOnCount, isLayerOn, loadDisabledExternalLayers, detectWebGL, globeSwitch } from '../shared/layers.js';
import { DISABLED_MESSAGE, filterOsintByTime, listViewModel, openExternalCard } from '../shared/osint.js';
import { renderExtractDrawer, renderOsintRows, selectedOsintItems } from './article-extract-ui.js';
import { installAlerts, publishAlertCells } from './alerts-ui.js';
import { renderModelStrip, renderModelsPanel } from './models-ui.js';
import * as CL from './core-loop.js';
import * as SC from './scale.js';
import { whereOk as whereOkShared } from '../shared/core-filter.js';
import { WebGPURenderer } from './webgpu/gpu-renderer.js';
import { runForceGpu } from './webgpu/gpu-layout.js';
import { loadPref, savePref, resolveRenderer, fallbackAfterFailure, RENDERER_LABEL } from '../shared/renderer-select.js';
import { planDrawLod as planDrawLodRight, lodWork, inViewport } from '../shared/lod.js';
import { planDrawLod as planDrawLodWrong } from '../shared/lod-wrong.js';
import { packLayoutGraph, positionsFromState, GPU_LAYOUT_MAX_NODES, runForceCpu } from '../shared/gpu-layout.js';

const $ = s => document.querySelector(s);
const api = async (path, body) => { const r = await fetch(path, body === undefined ? {} : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || r.statusText); return r.json(); };
const sendJson = async (path, method, body) => {
  const init = method === 'GET' ? { method } : { method, headers: { 'content-type': 'application/json' }, body: JSON.stringify(body || {}) };
  const r = await fetch(path, init);
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.error || r.statusText);
  return data;
};
const params = new URLSearchParams(location.search);
const planDrawLod = params.get('lodWrong') === '1' ? planDrawLodWrong : planDrawLodRight;

// ---------------------------------------------------------------- state
const S = {
  sizeScale: 1,
  theme: localStorage.getItem('explore.theme') || params.get('theme') || 'light',
  styleConfig: null, style: null,
  designer: { ...DEFAULT_DESIGNER, ...(JSON.parse(localStorage.getItem('explore.designer') || 'null') || {}) },
  layout: { ...DEFAULT_LAYOUT, ...JSON.parse(localStorage.getItem('explore.layout') || '{}'), ...(params.get('nested') === '1' ? { nested: true } : {}) },
  pinned: new Set(), selected: new Set(), selectedLinks: new Set(), hovered: null, hoveredEdge: null,
  matrixOpen: false, matrixOrder: 'default', matrixModel: null, matrixMarks: null, matrixLayout: null,
  projectionOpen: false, projectionModel: null, projectionHover: null, projectionBrush: null,
  flowOpen: false, flowGrouping: 'type', flowProperty: '', flowWeight: 'auto', flowModel: null, flowLayout: null,
  diffusion: null, diffusionStep: 0, diffusionSeed: 1, diffusionSpeed: 1, diffusionPlaying: false, diffusionTimer: null, diffusionColors: null, diffusionHeld: null,
  hiddenTypes: new Set(), collapsed: new Map(), timeCut: null, timeStart: null, timeMode: 'cumulative', timeWindowFrac: 0.1, timeDiff: null, live: true,
  containers: { on: true, collapsed: new Set(), snapshots: {}, originalLabels: {}, wrong: params.get('containerWrong') === '1', collapseWrong: params.get('containerCollapseWrong') === '1' }, containerHidden: new Set(),
  rowSummaries: { enabled: params.get('rowSummaries') !== '0', collapsed: [], pinnedOpen: [], groups: [] }, rowSummaryHidden: new Set(),
  nestedWrong: params.get('nestedWrong') === '1',
  swimLanes: { ...emptySwimLaneState(), ...swimLaneStateFromUrl(params), wrong: params.get('swimWrong') === '1', poolWrong: params.get('swimPoolWrong') === '1' },
  swimLaneHidden: new Set(),
  playbackPlaying: false, playbackSpeed: 1, playbackTimer: null, heldPositions: {},
  eventsOpen: false, historyOpen: false, windowCompareOpen: false, eventPlot: null, historyCompare: null, windowCompare: null,
  sessionId: null, queue: [], newNodes: new Set(), pathIds: null,
  metrics: { fps: 0, frameMs: [], deltaApplyMs: [], lastLayoutMs: 0, layoutRuns: 0, layoutSkipped: 0, layoutDeferred: false, layoutDone: false, worker: true, degraded: false },
  undo: [], lag: {},
  // optional Flink processor overlay (SPEC §18): per-node metrics + alerts, polled from /api/explore/processor/metrics
  pm: { enabled: false, size: true, alerts: true, metrics: {}, alertIds: new Set(), polls: 0 },
  // saved views (SPEC §19): extra view-only filters a view can carry. All empty by default = unchanged behaviour.
  hiddenEdgeTypes: new Set(), where: [], neighborhood: null, hideIsolated: false, nbSet: null,
  styleUrl: null, currentView: null, presenting: false, present: null,
  // entity resolution (SPEC §21): 'all' | 'records' | 'entities'; recEntity = record id -> entity id (from RESOLVES_TO links)
  // map viewer (SPEC §22): mode graph | map | split; the MapLibre bundle loads on first use
  map: { mode: ['map', 'split'].includes(params.get('mode')) ? params.get('mode') : 'graph', view: null, loading: null, config: null, grid: { kind: 'none', resolution: 3 }, heat: false, links: true, points: true, cluster: params.get('mapcluster') === '1', projection: 'flat', ports: false, webgl: true, urlPending: false, dirty: true, hlDirty: true, geo: new Map(), heatData: null, timer: null, osintStatus: {}, externalEnabled: true, convergence: null, convergenceCell: null, convergenceDrawn: false },
  osintPick: new Set(),
  models: { catalog: null, activeName: null, exportOptIn: false, settingsOpen: false },
  er: { enabled: false, view: params.get('er') || 'all', possible: true, recEntity: new Map(), proj: new Set(), dirty: true, token: 0 },
};
const graph = new Graph({ type: 'directed', multi: true, allowSelfLoops: true });
const store = new ViewStore(graph, {
  onNodeAdded: it => { S.newNodes.add(it.id); },
  onItemChanged: it => { S.dirtyStyle.add(it.id); },
});
S.dirtyStyle = new Set();

// ---------------------------------------------------------------- style
async function loadStyle() {
  const stylePath = params.get('style');
  const saved = stylePath ? null : localStorage.getItem('explore.style');
  S.styleConfig = saved ? JSON.parse(saved) : await api(stylePath || '/explore/style-config.v1.json');
  S.styleUrl = saved ? null : stylePath || '/explore/style-config.v1.json';
  applyStyleConfig(S.styleConfig, false);
}
function applyStyleConfig(cfg, persist = true) {
  applyLayoutLabelOverrides(cfg || {});
  S.style = compileStyle(cfg, { theme: S.theme });
  if (S.style.symbols) atlas.configure({ size: S.style.symbols.size, defaultSet: S.style.symbols.defaultSet });
  // the symbol image layer exists only while the style has a "symbols" block (default renderer is unchanged)
  if (renderer && !!S.style.symbols !== rendererHasSymbols) { renderer.kill(); renderer = null; createRenderer(); S.fieldLevel = 0; applyVisibility(); applyHighlight(); }
  S.styleConfig = cfg;
  if (persist) { localStorage.setItem('explore.style', JSON.stringify(cfg)); S.styleUrl = null; }
  $('#style-warnings').textContent = S.style.warnings.length ? S.style.warnings.join('\n') : '';
  $('#style-version').textContent = `style v${cfg?.version ?? '?'}`;
  document.documentElement.dataset.theme = S.theme;
  const c = S.style.colors; for (const [k, v] of Object.entries(c)) document.documentElement.style.setProperty(`--${k}`, v);
  restyleAll();
  renderer?.setSetting?.('labelDensity', S.style.settings?.labelDensity ?? 0.85);
}
const trunc = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);
function restyleNode(id) {
  if (!graph.hasNode(id)) return;
  const it = graph.getNodeAttribute(id, 'item'), st = S.style.nodeStyle(it);
  const pinned = S.pinned.has(id);
  const pm = S.pm.enabled ? S.pm.metrics[id] : null, alert = pm?.alert && S.pm.alerts;
  const size = pm && S.pm.size ? st.size * Math.min(3, 1 + 0.35 * Math.log2(1 + pm.degree)) : st.size;
  const badges = [...(st.badges || []), ...(alert ? ['\u26a0'] : [])];
  if (it.type === 'Entity' && !st.symbol && it.properties?.recordCount > 1) badges.push(`\u00d7${it.properties.recordCount}`); // record-count badge (symbol styles use a count corner)
  const sym = st.symbol ? atlas.get(st.symbol) : null; // null until the symbol image is composed (falls back to the plain shape)
  const templated = formatComputed(S.designer?.labelTemplate || '{label}', it) || displayLabel(it);
  const base = trunc(templated, st.labelMaxLength || 28);
  const drawn = templateFor(S.designer, it.type);
  const blockLabel = (S.style.symbols ? fieldLabel(it, base, S.style.symbols, S.fieldLevel || 0) : base) + (badges.length ? ' ' + badges.join('') : '');
  const fontSize = drawn?.fontSize || st.fontSize || 13;
  const block = nodeBlockBox({ x: 0, y: 0, label: blockLabel, name: blockLabel, type: it.type, fontSize }, fontSize);
  const supernodeSize = it.supernode ? 12 + 3.2 * Math.sqrt(it.properties?.count || 1) : 0;
  const summarySize = it.containerSummary || it.rowSummary ? 12 + 3.2 * Math.sqrt(it.hiddenCount || it.count || it.properties?.count || 1) : 0;
  graph.mergeNodeAttributes(id, { size: Math.max(supernodeSize, summarySize, Math.max(sym ? size * 1.45 : size, Math.max(block.w, block.h) / 2)), color: it.supernode ? '#7C3AED' : (it.containerSummary && isContainerSummary(id) ? '#2F5F8A' : (drawn?.color || st.color)), shape: it.supernode ? 'circle' : (drawn?.shape || 'square'), image: null, imageDim: null, symbol: false, symKey: st.symbol && !sym ? st.symbol.key : null, symId: st.symbol ? st.symbol.key : null,
    label: blockLabel, nodeType: it.type || '',
    labelSize: fontSize,
    borderColor: pinned ? S.style.colors.hover : alert ? (pm.alert.severity === 'high' ? '#e5484d' : '#f5a524') : st.borderWidth > 0 && st.borderColor ? st.borderColor : st.color, opacity: 0, labelShow: st.labelVisible,
    streamDegree: pm ? pm.degree : null, streamAlert: alert ? pm.alert.alertId : null });
  if (!it.supernode && S.enc && (S.enc.size || S.enc.color || S.enc.opacity || S.enc.border)) CL.encodeNode(id); // algorithm results mapped to size / colour / opacity / border
  if (S.diffusionColors) {
    if (S.diffusionColors[id]) graph.mergeNodeAttributes(id, { color: S.diffusionColors[id], borderColor: S.diffusionColors[id] });
    else graph.mergeNodeAttributes(id, { color: '#C5CAD3', borderColor: '#C5CAD3' });
  }
  const diffRole = S.timeDiff?.roles?.[id];
  if (diffRole === 'added') graph.mergeNodeAttributes(id, { color: '#1f9d55', borderColor: '#1f9d55' });
  else if (diffRole === 'removed') graph.mergeNodeAttributes(id, { color: '#d92d20', borderColor: '#d92d20' });
  else if (diffRole === 'changed') graph.mergeNodeAttributes(id, { color: '#b7791f', borderColor: '#b7791f' });
}
// Connector routing (Tom Sawyer-style separation of layout and routing). Auto draws orthogonal
// routes: horizontal and vertical segments with right-angle turns. Slope stays in Connectors.
function edgePathName() {
  return slopePathName(S.layout.routing || 'auto', S.layout.kind, S.layout.orientation);
}
// Relationship text carried by the connector itself. Labels are drawn horizontally on an
// overlay so a diagonal connector stays readable; placement still follows the routed midpoint.
function edgeLabelText(it, st) {
  const base = st.label || it.label || String(it.type || 'link').replace(/_/g, ' ').toLowerCase();
  const q = Number(it.properties?.qty ?? it.properties?.quantity ?? it.properties?.count);
  return trunc(Number.isFinite(q) && q > 1 ? `${base} \u00d7${q}` : base, 22);
}
function restyleEdge(id) {
  if (!graph.hasEdge(id)) return;
  const it = graph.getEdgeAttribute(id, 'item'), st = S.style.linkStyle(it);
  const drawn = edgeTemplateFor(S.designer, it.type);
  graph.mergeEdgeAttributes(id, { size: st.width, color: drawn?.color || st.color, head: st.arrow === 'to' || st.arrow === 'both' ? 'arrow' : 'none', tail: st.arrow === 'both' ? 'arrow' : 'none',
    dashed: st.dash === 'dashed' || st.dash === 'dotted', label: edgeLabelText(it, st), path: edgePathName(),
    labelColor: S.style.colors.text, labelSize: 11, labelPosition: 'over', labelBackgroundColor: S.style.colors.labelBg, labelBackgroundPadding: 3 });
  if (S.enc?.edge) CL.encodeEdge(id);
  const diffRole = S.timeDiff?.roles?.[id];
  if (diffRole === 'added') graph.mergeEdgeAttributes(id, { color: '#1f9d55' });
  else if (diffRole === 'removed') graph.mergeEdgeAttributes(id, { color: '#d92d20' });
  else if (diffRole === 'changed') graph.mergeEdgeAttributes(id, { color: '#b7791f' });
}
function restyleAll() { if (!S.style) return; graph.forEachNode(restyleNode); graph.forEachEdge(restyleEdge); renderer?.refresh(); applyLabelPlan(); updateLegend(); S.map.dirty = true; }

// ---------------------------------------------------------------- renderer
// Sigma keys edge paths by name, and the GLSL entry points are generated from that name. Clone a
// built-in step path under a new name by renaming the generated identifiers too.
function pathVariant(base, name) {
  const old = base.name;
  const cap = name[0].toUpperCase() + name.slice(1);
  const pairs = old === 'step' ? [['path_step_', `path_${name}_`], ['STEP_', name === 'stepDown' ? 'STEPD_' : 'STEPU_'], ['getStepSegmentPoints', `get${cap}SegmentPoints`], ['step_', `${name}_`]]
    : [['path_stepCurved_', `path_${name}_`], ['STEPC_', name === 'stepCurvedDown' ? 'STEPCD_' : 'STEPCU_'], ['getStepCSegmentPoints', `get${cap}SegmentPoints`], ['stepC_', `${name}_`]];
  const remap = src => pairs.reduce((s, [a, b]) => s.split(a).join(b), src || '');
  return { ...base, name, glsl: remap(base.glsl), analyticalTangentGlsl: remap(base.analyticalTangentGlsl), cornerSkipGlsl: remap(base.cornerSkipGlsl) };
}
const STEP_DOWN = pathVariant(pathStep({ orientation: 'vertical' }), 'stepDown');
const STEP_SIDE = pathVariant(pathStep({ orientation: 'horizontal' }), 'stepSide');
const STEP_CURVED_DOWN = pathVariant(pathStepCurved({ orientation: 'vertical' }), 'stepCurvedDown');
const STEP_CURVED_SIDE = pathVariant(pathStepCurved({ orientation: 'horizontal' }), 'stepCurvedSide');
// Slope polyline: short stub along the layer axis, then a straight diagonal, then a stub into the target.
function pathSlope(name, vertical) {
  const axis = vertical ? 'y' : 'x';
  return {
    name, segments: 24, hasSharpCorners: false, linearParameterization: false, needsNodeSize: false,
    glsl: `
void get${name[0].toUpperCase() + name.slice(1)}SegmentPoints(vec2 source, vec2 target, out vec2 c1, out vec2 c2) {
  vec2 delta = target - source;
  float span = abs(delta.${axis});
  float stub = min(span * 0.18, span * 0.35);
  float dir = delta.${axis} >= 0.0 ? 1.0 : -1.0;
  c1 = source;
  c2 = target;
  c1.${axis} = source.${axis} + dir * stub;
  c2.${axis} = target.${axis} - dir * stub;
}
vec2 path_${name}_position(float t, vec2 source, vec2 target) {
  vec2 delta = target - source;
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) return mix(source, target, t);
  vec2 c1, c2;
  get${name[0].toUpperCase() + name.slice(1)}SegmentPoints(source, target, c1, c2);
  float L1 = length(c1 - source), L2 = length(c2 - c1), L3 = length(target - c2);
  float totalLen = max(L1 + L2 + L3, 0.0001);
  float dist = t * totalLen;
  if (dist <= L1) return mix(source, c1, dist / max(L1, 0.0001));
  if (dist <= L1 + L2) return mix(c1, c2, (dist - L1) / max(L2, 0.0001));
  return mix(c2, target, (dist - L1 - L2) / max(L3, 0.0001));
}
float path_${name}_length(vec2 source, vec2 target) {
  vec2 delta = target - source;
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) return length(delta);
  vec2 c1, c2;
  get${name[0].toUpperCase() + name.slice(1)}SegmentPoints(source, target, c1, c2);
  return length(c1 - source) + length(c2 - c1) + length(target - c2);
}
`,
    analyticalTangentGlsl: `
vec2 path_${name}_tangent(float t, vec2 source, vec2 target) {
  vec2 delta = target - source;
  if (abs(delta.x) < 0.0001 || abs(delta.y) < 0.0001) return length(delta) > 0.0001 ? normalize(delta) : vec2(1.0, 0.0);
  vec2 c1, c2;
  get${name[0].toUpperCase() + name.slice(1)}SegmentPoints(source, target, c1, c2);
  float L1 = length(c1 - source), L2 = length(c2 - c1), L3 = length(target - c2);
  float totalLen = max(L1 + L2 + L3, 0.0001);
  float t1 = L1 / totalLen, t2 = (L1 + L2) / totalLen;
  if (t < t1) return length(c1 - source) > 0.0001 ? normalize(c1 - source) : vec2(1.0, 0.0);
  if (t < t2) return length(c2 - c1) > 0.0001 ? normalize(c2 - c1) : vec2(1.0, 0.0);
  return length(target - c2) > 0.0001 ? normalize(target - c2) : vec2(1.0, 0.0);
}
vec2 path_${name}_normal(float t, vec2 source, vec2 target) {
  vec2 tangent = path_${name}_tangent(t, source, target);
  return vec2(-tangent.y, tangent.x);
}
`,
    uniforms: [], attributes: [],
  };
}
const SLOPE_DOWN = pathSlope('slopeDown', true);
const SLOPE_SIDE = pathSlope('slopeSide', false);
let renderer = null, rendererHasSymbols = false;
const CLEAR = 'rgba(0,0,0,0)';
// Renderer choice (toolbar: Auto / WebGPU / WebGL, persisted in localStorage 'explore.renderer'; ?renderer= overrides once).
// Overlay tree-row blocks and orthogonal connectors stay the default drawing on both renderers.
S.rnd = { pref: 'auto', active: 'webgl', note: null, device: null, adapter: null, drawMs: [], t0: 0 };
S.lodMoving = false;
const C0 = () => S.style.colors;
const dimmed = (s, g) => g.hasHighlighted && !s.isHighlighted && S.style.settings.highlight.dimOthers;
const overlayEdgesNow = () => overlayDrawsConnectors(S.layout.routing || 'auto', S.layout.kind);
const gpuStyles = {
  nodeSize: (a, s) => (a.size || 6) * S.sizeScale * (s.isHovered ? 1.35 : s.isSelected ? 1.2 : 1),
  nodeColor: (a, s, g) => (dimmed(s, g) ? C0().dim : a.color),
  nodeBorder: (a, s, g) => (s.isSelected ? C0().select : dimmed(s, g) ? C0().dim : a.borderColor || a.color),
  nodeShape: a => a.shape || 'circle',
  // Sigma nodes are opacity 0 so the tree-row overlay is the visible drawing; keep the same here.
  nodeOpacity: a => a.opacity ?? 1,
  label: a => a.label, labelSize: () => (S.presenting ? 20 : 14),
  labelColor: (a, s, g) => (g.hasHighlighted && !s.isHighlighted ? C0().muted : C0().text),
  labelVisibility: () => 'hidden', // names live on the tree-row overlay
  edgeSize: (a, s) => (a.size || 1) * (s.isHighlighted || s.isPath ? 2 : 1),
  edgeColor: (a, s, g) => (overlayEdgesNow() ? 'rgba(0,0,0,0)' : s.isPath ? C0().hover : g.hasHighlighted && !s.isHighlighted ? C0().dim : a.color),
  edgeDashed: (a, s) => !!a.dashed && !s.isPath,
  background: () => C0().background, backdrop: () => C0().panel,
};
async function chooseRenderer(pref = S.rnd.pref) {
  S.rnd.pref = pref;
  const r = await resolveRenderer(pref);
  S.rnd.note = r.note; S.rnd.active = r.renderer;
  if (r.renderer === 'webgpu') {
    try { S.rnd.device = await WebGPURenderer.prepare(r.adapter); }
    catch (e) { const f = fallbackAfterFailure(pref, e); S.rnd.active = f.renderer; S.rnd.note = f.note; S.rnd.device = null; }
  } else S.rnd.device = null;
  return S.rnd.active;
}
function rendererFailed(err) {
  if (S.rnd.active !== 'webgpu') return;
  const f = fallbackAfterFailure(S.rnd.pref, err); S.rnd.note = f.note; S.rnd.device = null;
  console.warn(f.note);
  setTimeout(() => rebuildRenderer('webgl'), 0);
}
function rebuildRenderer(active) {
  const cam = renderer?.getCamera().getState();
  if (renderer) { renderer.kill(); renderer = null; }
  S.rnd.active = active; createRenderer(); applyVisibility(); applyHighlight();
  if (cam) renderer.getCamera().setState(cam);
  renderer.refresh(); updateRendererStatus(true);
}
async function switchRenderer(pref) {
  pref = savePref(pref);
  const active = await chooseRenderer(pref);
  rebuildRenderer(active);
  return S.rnd;
}
function updateRendererStatus(noteToast = false) {
  const el = $('#renderer-status'); if (!el) return;
  const fps = S.metrics.fps, fm = S.metrics.frameMs.slice(-30), frameMs = fm.length ? fm.reduce((a, b) => a + b, 0) / fm.length : 0;
  const fb = S.rnd.note ? ' (fallback)' : '';
  el.textContent = `${RENDERER_LABEL[S.rnd.active] || S.rnd.active}${fb} · ${fps} fps · ${frameMs.toFixed(1)} ms`;
  el.title = (S.rnd.note ? S.rnd.note + '\n' : '') + (S.rnd.active === 'webgpu' && renderer?.info ? `Adapter: ${[renderer.info.vendor, renderer.info.architecture, renderer.info.description].filter(Boolean).join(' · ') || 'unknown'}` : 'sigma.js on WebGL');
  el.classList.toggle('warn', !!S.rnd.note);
  document.body.dataset.renderer = S.rnd.active;
  const sel = $('#renderer-kind'); if (sel && sel.value !== S.rnd.pref) sel.value = S.rnd.pref;
  if (noteToast && S.rnd.note) toast(S.rnd.note);
}
function bindRendererControl() {
  const sel = $('#renderer-kind'); if (!sel) return;
  sel.value = S.rnd.pref;
  sel.onchange = () => switchRenderer(sel.value).catch(e => toast('Renderer: ' + e.message));
}
function markCameraMoving() {
  S.lodMoving = true; clearTimeout(S.lodMoveTimer);
  S.lodMoveTimer = setTimeout(() => { S.lodMoving = false; scheduleLabelPlan(); }, 220);
}
let symTimer = null;
const readyKeys = new Set(); // symbol keys composed since the last frame: only nodes waiting on those are restyled
const atlas = new SymbolAtlas({ onReady: key => { readyKeys.add(key); if (symTimer) return; symTimer = requestAnimationFrame(() => { symTimer = null; const k = new Set(readyKeys); readyKeys.clear(); graph.forEachNode((id, a) => { if (a.symKey && k.has(a.symKey)) restyleNode(id); }); renderer?.refresh(); updateLegend(); if (S.presenting) renderPresenterOverlay(); S.map.dirty = true; S.map.view?.refreshSymbols(); }); } });
// dense views: shrink nodes so links and structure stay visible (1 up to 1,500 nodes, down to 0.35 at ~12k)
const sizeScaleFor = n => Math.max(0.35, Math.min(1, Math.sqrt(1500 / Math.max(1, n))));
function createRenderer() {
  const C = () => S.style.colors;
  const withSymbols = rendererHasSymbols = !!S.style?.symbols;
  const overlayEdges = () => overlayDrawsConnectors(S.layout.routing || 'auto', S.layout.kind);
  const edgeColor = (a, s, g) => (overlayEdges() ? 'rgba(0,0,0,0)' : s.isPath ? C().hover : g.hasHighlighted && !s.isHighlighted ? C().dim : a.color);
  if (S.rnd.active === 'webgpu' && S.rnd.device) {
    try {
      renderer = new WebGPURenderer(graph, $('#canvas'), { device: S.rnd.device, styles: gpuStyles, onFail: rendererFailed,
        settings: { readback: params.get('gpuReadback') === '1', enableNodeDrag: true, labelRenderedSizeThreshold: 6, labelDensity: 0, enableEdgeEvents: graph.size <= 300000 } });
    } catch (e) { const f = fallbackAfterFailure(S.rnd.pref, e); S.rnd.active = 'webgl'; S.rnd.note = f.note; S.rnd.device = null; renderer = null; console.warn(f.note); }
  } else if (S.rnd.active === 'webgpu') S.rnd.active = 'webgl';
  if (renderer) { wireRenderer(withSymbols); return; }
  renderer = new Sigma(graph, $('#canvas'), {
    primitives: {
      nodes: { shapes: [sdfCircle(), sdfSquare({ cornerRadius: 0.15 }), sdfDiamond(), sdfTriangle()],
        // NOTE: @sigma/node-border 4.0.0 drops instances when the border *size* is attribute-driven (verified headless),
        // so the ring is a fixed 2px and 'no border' is drawn in the fill colour.
        layers: [layerBorder({ borders: [{ size: 2, color: { attribute: 'borderColor', default: '#000' }, mode: 'pixels' }, { size: 0, color: { attribute: 'color' }, fill: true }] }),
          // symbols (SPEC §20): composed images in a texture atlas, drawn over a transparent square
          ...(withSymbols ? [layerImage({ drawingMode: 'image', imageAttribute: 'image', padding: 0, textureManagerOptions: { size: { mode: 'force', value: S.style.symbols.size }, objectFit: 'contain' } })] : [])] },
      edges: { paths: [pathLine(), pathLoop(), pathCurved(), pathStep(), // original step defines the shared STEP_* constants the edge-label shader references
        // Orthogonal connectors are the default. Slope, straight, and rounded stay in Connectors.
        STEP_DOWN, STEP_SIDE, STEP_CURVED_DOWN, STEP_CURVED_SIDE, SLOPE_DOWN, SLOPE_SIDE], extremities: [extremityArrow()], // Attribute-driven dash sizes drop instances in sigma 4.0.6 (verified headless), so dash geometry is constant
        // and solid links paint their gaps in the link colour via an attribute-driven gapColor.
        layers: [layerDashed({ dashSize: { value: 7, mode: 'pixels' }, gapSize: { value: 5, mode: 'pixels' }, gapColor: { attribute: 'gapColor' } })],
        // Sigma's built-in edge labels follow the path tangent. Explore draws horizontal
        // labels on #edge-label-layer instead, using the same planner boxes.
        label: { fontSizeMode: 'fixed', margin: 4, keepUpright: true, minVisibilityThreshold: 0.35, fullVisibilityThreshold: 0.55 } },
    },
    customNodeState: { isSelected: false, isPath: false },
    customEdgeState: { isPath: false },
    styles: {
      nodes: {
        x: { attribute: 'x' }, y: { attribute: 'y' },
        shape: { attribute: 'shape', defaultValue: 'circle' },
        size: (a, s) => (a.size || 6) * S.sizeScale * (S.map.mode === 'graph' ? 1 : s.isHovered ? 1.35 : s.isSelected ? 1.2 : 1),
        color: (a, s, g) => (a.symbol ? CLEAR : g.hasHighlighted && !s.isHighlighted && S.style.settings.highlight.dimOthers ? C().dim : a.color),
        borderColor: (a, s, g) => (s.isSelected ? C().select : a.symbol ? CLEAR : g.hasHighlighted && !s.isHighlighted && S.style.settings.highlight.dimOthers ? C().dim : a.borderColor || a.color),
        ...(withSymbols ? { image: (a, s, g) => (!a.symbol ? null : g.hasHighlighted && !s.isHighlighted && S.style.settings.highlight.dimOthers ? a.imageDim : a.image) } : {}),
        label: { attribute: 'label' },
        labelSize: a => (S.presenting ? 20 : Math.max(MIN_LABEL_PX, a.labelPlanSize || a.labelSize || 14)), // per-type size from the style; presenter mode enlarges labels
        labelColor: (a, s, g) => (g.hasHighlighted && !s.isHighlighted ? C().muted : C().text),
        labelPosition: a => sigmaLabelPosition(a.labelPlanPosition || 'right'),
        // Far-tier names are drawn on the overlay; Sigma still reveals them on hover or selection.
        // Box names are drawn on the overlay, including while the node is hovered or selected.
        labelVisibility: (a, s) => (s.isHidden ? 'hidden' : 'hidden'),
        visibility: { whenState: 'isHidden', then: 'hidden', else: 'visible' },
        depth: (a, s) => (s.isHovered || s.isSelected || s.isHighlighted ? 'topNodes' : 'nodes'),
        backdropVisibility: (a, s) => (s.isHovered ? 'visible' : 'hidden'),
        backdropColor: () => C().panel, backdropShadowColor: () => C().hover, backdropShadowBlur: 14, backdropPadding: 5,
        opacity: { attribute: 'opacity', defaultValue: 1 },
      },
      edges: {
        size: (a, s) => (a.size || 1) * (s.isHighlighted || s.isPath ? 2 : 1),
        color: edgeColor,
        gapColor: (a, s, g) => (a.dashed && !s.isPath ? 'rgba(0,0,0,0)' : edgeColor(a, s, g)),
        head: (a, s) => (overlayEdges() ? 'none' : a.head || 'none'), tail: (a, s) => (overlayEdges() ? 'none' : a.tail || 'none'),
        parallelPath: 'curved',
        label: { attribute: 'label' },
        labelColor: { attribute: 'labelColor', defaultValue: '#E6EBF5' },
        labelSize: a => Math.max(MIN_LABEL_PX, a.labelPlanSize || a.labelSize || 11),
        labelVisibility: (a, s) => (s.isHighlighted || s.isPath ? 'visible' : a.labelPlanShow === false ? 'hidden' : 'visible'),
        labelPosition: { attribute: 'labelPosition', defaultValue: 'over' },
        labelBackgroundColor: { attribute: 'labelBackgroundColor', defaultValue: 'transparent' },
        labelBackgroundPadding: { attribute: 'labelBackgroundPadding', defaultValue: 3 },
        visibility: { whenState: 'isHidden', then: 'hidden', else: 'visible' },
        depth: (a, s) => (s.isHighlighted || s.isPath ? 'topEdges' : 'edges'),
      },
      stage: { background: () => C().background },
    },
    settings: { enableNodeDrag: true, enableEdgeEvents: graph.size <= 50000, hideEdgesOnMove: false,
      labelRenderedSizeThreshold: S.style?.settings?.labelRenderedSizeThreshold ?? 6,
      labelDensity: S.style?.settings?.labelDensity ?? 0.85, labelPixelSnapping: true,
      renderEdgeLabels: false, edgeLabelAnchors: 'allNodes',
      antialiasEdges: true, antiAliasingFeather: 1, minEdgeThickness: 1.6,
      zoomToSizeRatioFunction: r => Math.sqrt(r), itemSizesReference: 'screen', autoRescale: true },
  });
  wireRenderer(withSymbols);
}
function wireRenderer(withSymbols) {
  if (withSymbols) renderer.getCamera().on('updated', st => { const l = fieldLevel(S.style.symbols, st.ratio); if (l !== (S.fieldLevel || 0)) { S.fieldLevel = l; graph.forEachNode(restyleNode); } });
  // link picking costs a second edge pass every frame; on big views switch it off while the camera moves and back on
  // when it rests (right-click / hover on links still works whenever the view is still) (SPEC §23.8)
  { let t = null; renderer.getCamera().on('updated', () => { if (graph.size <= 5000 || graph.size > 50000) return; if (renderer.getSetting?.('enableEdgeEvents')) renderer.setSetting('enableEdgeEvents', false); clearTimeout(t); t = setTimeout(() => renderer.setSetting?.('enableEdgeEvents', true), 250); }); }
  renderer.getCamera().on('updated', () => { markCameraMoving(); scheduleLabelPlan(); scheduleRowSummaryLod(rowSummaryApi()); });
  renderer.on('enterNode', ({ node }) => { S.hovered = node; showDesignerTip(node); scheduleLabelPlan(); });
  renderer.on('leaveNode', () => { S.hovered = null; hideDesignerTip(); scheduleLabelPlan(); });
  renderer.on('enterEdge', ({ edge }) => { S.hoveredEdge = edge; showDesignerTip(edge); scheduleLabelPlan(); });
  renderer.on('leaveEdge', () => { S.hoveredEdge = null; hideDesignerTip(); scheduleLabelPlan(); });
  renderer.on('clickNode', ({ node, event }) => { if (isRowSummary(node) && expandClickedSummary(rowSummaryApi(), node)) return; select(node, event?.original?.shiftKey || event?.original?.metaKey || event?.original?.ctrlKey); if (S.layout.kind === 'hyperbolic' && !S.hyperDragged) focusHyperbolicNode(node); S.hyperDragged = false; });
  renderer.on('doubleClickNode', ({ node, event }) => { event?.preventSigmaDefault?.(); if (isSupernode(node)) expandSupernode(supernodeApi(), node); else if (isPoolSummary(node)) { if (expandPool(swimLaneApi(), node)) toast('Expanded pool'); } else if (isLaneSummary(node)) { if (expandLane(swimLaneApi(), node)) toast('Expanded swim lane'); } else if (isContainerSummary(node) || S.containers?.collapsed?.has(node)) { if (expandContainer(containerUiApi(), node)) toast('Expanded container in place'); } else expand([node]); });
  renderer.on('clickStage', ({ event }) => { if (S.scale && SC.onStageClick(event)) return; if (onSwimLaneStageClick(event)) return; if (onContainerStageClick(event)) return; clearSelection(); }); // cluster bubbles / hull labels first (SPEC §24.1)
  // context menus (SPEC §23.7): right-click a node, a link or the canvas
  const menuAt = ev => { ev?.original?.preventDefault?.(); ev?.preventSigmaDefault?.(); const r = $('main').getBoundingClientRect(); return [ev.original.clientX - r.left, ev.original.clientY - r.top]; };
  renderer.on('rightClickNode', ({ node, event }) => { const [x, y] = menuAt(event); CL.nodeMenu(node, x, y); });
  renderer.on('rightClickEdge', ({ edge, event }) => { const [x, y] = menuAt(event); CL.edgeMenu(edge, x, y); });
  renderer.on('rightClickStage', ({ event }) => { const [x, y] = menuAt(event); CL.stageMenu(x, y); });
  renderer.on('nodeDragStart', ({ node }) => { stopAnimation(node); beginContainerDrag(node); if (S.layout.kind === 'hyperbolic') S.hyperDrag = { id: node, start: hyperbolicSnapshot() }; });
  renderer.on('nodeDrag', ({ node }) => { if (S.layout.kind === 'hyperbolic' && S.hyperDrag?.id === node) applyHyperbolicDrag(node); else followContainerDrag(node); if (S.swimLanes?.on) clampDraggedNode(swimLaneApi(), node); scheduleLabelPlan(); });
  renderer.on('nodeDragEnd', ({ node, allDraggedNodes }) => { if (S.layout.kind === 'hyperbolic') { if (S.hyperDrag) applyHyperbolicDrag(node); S.hyperDragged = true; S.hyperDrag = null; } else { const grouped = endContainerDrag(); const dragged = grouped.length ? grouped : allDraggedNodes; if (!grouped.length) separateDraggedNodes(allDraggedNodes); if ($('#pin-on-drag').checked) for (const n of dragged) pin(n, true); } if (S.scale) SC.onLayoutDone(); scheduleLabelPlan(); });
  renderer.on('beforeRender', () => { S.rnd.t0 = performance.now(); });
  renderer.on('afterRender', () => { S.rnd.drawMs.push(performance.now() - S.rnd.t0); if (S.rnd.drawMs.length > 120) S.rnd.drawMs.shift(); });
  if (S.scale) SC.api.rendererChanged();
  updateRendererStatus();
}

// ---------------------------------------------------------------- selection + highlight (§10.2)
function applyHighlight() {
  renderer.setNodesState(graph.nodes(), { isHighlighted: false, isSelected: false, isPath: false });
  renderer.setEdgesState(graph.edges(), { isHighlighted: false, isPath: false });
  const nodes = new Set(), edges = new Set();
  if (S.pathIds) { for (const n of S.pathIds.nodeIds) if (graph.hasNode(n)) nodes.add(n); for (const e of S.pathIds.linkIds) if (graph.hasEdge(e)) { edges.add(e); renderer.setEdgeState(e, { isPath: true }); } }
  if (S.motifIds) {
    for (const n of S.motifIds.nodeIds) if (graph.hasNode(n)) nodes.add(n);
    for (const e of S.motifIds.linkIds) if (graph.hasEdge(e)) { edges.add(e); renderer.setEdgeState(e, { isPath: true }); }
  } else if (S.insightIds) {
    for (const n of S.insightIds.nodeIds) if (graph.hasNode(n)) nodes.add(n);
    for (const e of S.insightIds.linkIds) if (graph.hasEdge(e)) { edges.add(e); renderer.setEdgeState(e, { isPath: true }); }
  } else {
    for (const id of S.selected) { if (!graph.hasNode(id)) continue; const nb = neighborhood(graph, id); nb.nodes.forEach(n => nodes.add(n)); nb.links.forEach(e => edges.add(e)); }
    if (S.selectedLinks) for (const id of S.selectedLinks) if (graph.hasEdge(id)) { edges.add(id); const [s, t] = graph.extremities(id); nodes.add(s); nodes.add(t); renderer.setEdgeState(id, { isPath: true }); }
  }
  if (nodes.size) renderer.setNodesState([...nodes], { isHighlighted: true });
  if (edges.size) renderer.setEdgesState([...edges], { isHighlighted: true });
  const sel = [...S.selected].filter(id => graph.hasNode(id)); if (sel.length) renderer.setNodesState(sel, { isSelected: true });
  S.hlSets = { nodes, edges }; S.map.hlDirty = true;
  showDetails(); syncLinkedSelection(); if (S.core) CL.updateBulkbar();
  renderSelectedMotifs(motifsApi());
  scheduleLabelPlan();
}
function clearInsightHighlight() { S.insightIds = null; S.insightKey = null; }
function clearMotifHighlight() { S.motifIds = null; S.motifKey = null; S.motifAll = false; }
function select(id, additive = false) { if (revealSummaryMember(rowSummaryApi(), id)) applyVisibility(); if (!additive) { S.selected.clear(); S.selectedLinks.clear(); } if (S.selected.has(id) && additive) S.selected.delete(id); else S.selected.add(id); S.pathIds = null; clearInsightHighlight(); clearMotifHighlight(); applyHighlight(); }
function selectLink(ids, additive = false) {
  const list = (Array.isArray(ids) ? ids : [ids]).filter(id => graph.hasEdge(id));
  if (!additive) { S.selected.clear(); S.selectedLinks.clear(); }
  for (const id of list) { if (S.selectedLinks.has(id) && additive) S.selectedLinks.delete(id); else S.selectedLinks.add(id); }
  S.pathIds = null; clearInsightHighlight(); clearMotifHighlight(); applyHighlight();
}
function selectNodes(ids, additive = false) {
  if (!additive) { S.selected.clear(); S.selectedLinks.clear(); }
  for (const id of ids) if (graph.hasNode(id)) S.selected.add(id);
  S.pathIds = null; clearInsightHighlight(); clearMotifHighlight(); applyHighlight();
}
function clearSelection() { S.selected.clear(); S.selectedLinks.clear(); S.pathIds = null; clearInsightHighlight(); clearMotifHighlight(); applyHighlight(); }
function selectAllVisible() { if (graph.order > 20000) return toast('Select all is capped at 20,000 visible nodes'); S.selected = new Set(graph.filterNodes(n => !renderer.getNodeState(n).isHidden)); S.selectedLinks.clear(); clearInsightHighlight(); clearMotifHighlight(); applyHighlight(); }

// ---------------------------------------------------------------- visibility: type filter, collapse, time window (§11.3, §11.6)
function itemTime(it) { const t = Date.parse(it.eventTime || it.updatedAt); return Number.isNaN(t) ? null : t; }
function timeHides(it, id) {
  if (S.timeDiff?.union) return !S.timeDiff.union.has(id);
  return !itemVisibleAt(it, { mode: S.timeMode, cut: S.timeCut, windowStart: S.timeStart });
}
function nodeHidden(id) {
  const it = graph.getNodeAttribute(id, 'item');
  if (S.supernodeHidden?.has(id)) return true; // member of an explicit supernode
  if (S.containerHidden?.has(id)) return true; // child of a collapsed container
  if (S.rowSummaryHidden?.has(id)) return true; // member of a hierarchy row summary
  if (isRowSummary(id) && S.rowSummaries?.enabled === false) return true;
  if (isContainerSummary(id) && S.containers?.on === false) return true;
  if (S.swimLaneHidden?.has(id)) return true; // member of a collapsed swim lane
  if (isLaneSummary(id) && !S.swimLanes?.on) return true;
  if (isPoolSummary(id) && (!S.swimLanes?.on || !S.swimLanes?.poolsOn)) return true;
  if (S.scale?.hidden.has(id)) return true; // inside a collapsed / zoomed-out cluster bubble (SPEC §24.1)
  if (S.hiddenTypes.has(it.type)) return true;
  if (S.manualHidden?.has(id) || (S.core?.isolate && !S.core.isolate.has(id))) return true; // bulk hide / path isolate (SPEC §23)
  if (S.er.view !== 'all') { const isEnt = it.type === 'Entity' && String(id).startsWith('er:'); if (S.er.view === 'records' ? isEnt : (!isEnt && S.er.recEntity.has(id))) return true; }
  if (S.where.length && !S.where.every(w => whereOk(w, it))) return true;
  if (!designerAllows(S.designer, it, id)) return true;
  if (S.nbSet && !S.nbSet.has(id)) return true;
  for (const set of S.collapsed.values()) if (set.has(id)) return true;
  if (timeHides(it, id)) return true;
  return false;
}
const whereOk = whereOkShared; // same semantics as the server-side scopes (shared/core-filter.js)
/** neighbourhood focus: the seed nodes plus everything within `depth` hops over non-hidden link types */
function computeNeighborhood() {
  const nb = S.neighborhood; if (!nb) { S.nbSet = null; return; }
  const ok = new Set(nb.ids.filter(id => graph.hasNode(id))); let frontier = [...ok];
  for (let d = 0; d < (nb.depth ?? 1); d++) { // depth 0 = exactly these nodes (selection set as filter)
    const next = [];
    for (const id of frontier) graph.forEachEdge(id, (e, a, src, tgt) => { const t = a.item.type; if (S.hiddenEdgeTypes.has(t) || (nb.linkTypes && !nb.linkTypes.includes(t))) return; const o = src === id ? tgt : src; if (!ok.has(o)) { ok.add(o); next.push(o); } });
    frontier = next;
  }
  S.nbSet = ok;
}
function applyVisibility() {
  refreshContainers(containerUiApi());
  syncContainerCollapseDrawing(containerUiApi());
  syncSwimLaneDrawing(swimLaneApi());
  syncRowSummaryDrawing(rowSummaryApi());
  computeNeighborhood();
  const hidden = [], shown = [];
  graph.forEachNode(n => (nodeHidden(n) ? hidden : shown).push(n));
  if (hidden.length) renderer.setNodesState(hidden, { isHidden: true });
  if (shown.length) renderer.setNodesState(shown, { isHidden: false });
  const he = [], se = [];
  graph.forEachEdge((e, a, s, t) => { const it = a.item; const tHide = timeHides(it, e); (tHide || renderer.getNodeState(s).isHidden || renderer.getNodeState(t).isHidden || S.hiddenEdgeTypes?.has(it.type) || (S.core?.isolateLinks && !S.core.isolateLinks.has(e)) || (!S.er.possible && it.type === 'POSSIBLY_SAME') ? he : se).push(e); });
  if (he.length) renderer.setEdgesState(he, { isHidden: true });
  if (se.length) renderer.setEdgesState(se, { isHidden: false });
  if (S.hideIsolated) { // nodes left without a visible link are hidden too (view option)
    const deg = new Map(); for (const e of se) { const [s, t] = graph.extremities(e); deg.set(s, 1); deg.set(t, 1); }
    const iso = graph.filterNodes(n => !renderer.getNodeState(n).isHidden && !deg.has(n) && !S.selected.has(n));
    if (iso.length) renderer.setNodesState(iso, { isHidden: true });
  }
  for (const id of S.selected) if (renderer.getNodeState(id)?.isHidden && !S.scale?.hidden.has(id)) S.selected.delete(id); // selection survives cluster aggregation
  if (S.scale) { S.scale.visCount = shown.length - (S.hideIsolated ? 0 : 0); if (SC.onVisibilityChanged(se)) renderer.setEdgesState(se, { isHidden: true }); } // bundling draws these links as curves
  updateLegend(); updateCounts(); S.map.dirty = true;
  if (S.core) { CL.onVisibilityChanged(); CL.updateScopeBadge(); }
  if (S.matrixOpen) renderMatrixView();
  if (S.projectionOpen) renderProjectionView(projectionApi());
  if (S.flowOpen) renderFlowView(flowApi());
  scheduleLayoutRecommend(layoutRecommendApi());
}
function toggleType(type) { S.undo.push({ kind: 'filter', hiddenTypes: new Set(S.hiddenTypes) }); if (S.hiddenTypes.has(type)) S.hiddenTypes.delete(type); else S.hiddenTypes.add(type); applyVisibility(); }

// ---------------------------------------------------------------- legend (§10.4)
let legendTimer = null;
function updateLegend() {
  if (legendTimer) return;
  legendTimer = requestAnimationFrame(() => {
    legendTimer = null;
    const counts = new Map(), all = new Set();
    graph.forEachNode((n, a) => { if (isRowSummary(n) || a.item?.rowSummary) return; const type = a.item?.type || a.type; all.add(type); counts.set(type, (counts.get(type) || 0) + 1); });
    for (const t of S.hiddenTypes) if (all.has(t)) counts.set(t, counts.get(t) || 0);
    const entries = S.style.legend(new Map([...counts].map(([t, c]) => [t, S.hiddenTypes.has(t) ? 1 : c])));
    $('#legend-title').textContent = S.styleConfig?.legend?.title || 'Types';
    $('#legend').innerHTML = entries.map(e => `<label class="legend-item ${S.hiddenTypes.has(e.type) ? 'off' : ''}" data-type="${esc(e.type)}"><input type="checkbox" ${S.hiddenTypes.has(e.type) ? '' : 'checked'}>${e.symbol && S.symbols.img(e.symbol) ? `<img class="lg-sym" src="${S.symbols.img(e.symbol)}" alt="">` : `<span class="glyph ${e.shape}" style="--c:${e.color}"></span>`}<span class="lt">${esc(e.type)}</span><span class="lc">${S.hiddenTypes.has(e.type) ? 'hidden' : counts.get(e.type)}</span></label>`).join('');
  });
}
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

// ---------------------------------------------------------------- layout (worker + animation) §9
// The worker pulls in graphology and force-atlas. Start it on the first layout, not during page boot
// (an empty graph and map mode never need it).
let worker = null;
function layoutWorker() {
  if (worker) return worker;
  worker = new Worker('/explore/layout.worker.js', { type: 'module' });
  worker.onmessage = onLayoutMessage;
  return worker;
}
let runId = 0, runNodes = null, layoutT0 = 0; const layoutWaiters = [];
function onLayoutMessage({ data: m }) {
  if (m.type === 'error') return toast('Layout error: ' + m.message);
  if (m.runId !== runId || !runNodes) return;
  // large graphs: show intermediate force frames at most every 750 ms (each frame re-uploads every position to the GPU)
  if (!m.done && runNodes.length > 3000) { const t = performance.now(); if (t - (S.lastStreamApply || 0) < 750) return; S.lastStreamApply = t; }
  const target = new Map();
  runNodes.forEach((id, i) => { const x = m.positions[2 * i], y = m.positions[2 * i + 1]; if (Number.isFinite(x) && Number.isFinite(y) && graph.hasNode(id) && !S.pinned.has(id)) target.set(id, { x, y }); });
  animateTo(target, m.done ? S.layout.durationMs : Math.min(S.layout.durationMs, 180));
  setStatus('layout', m.done ? `${S.layout.kind} ${Math.round(m.ms)} ms${m.watchdog ? ' (watchdog stop)' : ''}` : `${S.layout.kind} ${Math.round(m.progress * 100)}%`);
  if (S.scale) { SC.progress('layout', m.done ? false : m.progress, `Layout (${S.layout.kind})`); if (m.done) { S.scale.lastLayout = { kind: S.layout.kind, ms: m.ms, nodes: runNodes.length }; setTimeout(() => SC.onLayoutDone(), (S.layout.animate ? S.layout.durationMs : 0) + 30); } }
  if (m.done) {
    S.metrics.lastLayoutMs = m.ms; S.metrics.layoutRuns++; S.metrics.layoutDone = true; runNodes = null;
    const w = layoutWaiters.splice(0); w.forEach(f => f());
    const fit = S.lastLayoutFull && S.map.mode !== 'map';
    const wait = S.layout.animate ? (S.layout.durationMs || 400) + 40 : 20;
    setTimeout(() => { if (S.layout.kind === 'hierarchy') refreshRowSummaries(rowSummaryApi(), { fit: true }); applyVisibility(); if (fit && S.layout.kind === 'hyperbolic') fitHyperbolicDisk(); else if (fit && S.layout.kind === 'embedding') fitEmbeddingCamera(); else if (fit && S.layout.nested) fitNestedCamera(graph.filterNodes(n => !renderer.getNodeState(n).isHidden)); else if (fit && !(S.layout.kind === 'hierarchy' && S.rowSummaries?.groups?.length)) fitCamera(graph.filterNodes(n => !renderer.getNodeState(n).isHidden), false); S.routeScale = null; applyLabelPlan(); }, wait);
  }
}
function runLayout({ full = false } = {}) {
  // Map mode draws from lat/lon. Starting the force worker here only steals CPU from the first map paint.
  if (!initialLayoutPlan(S.map.mode).run) { S.metrics.layoutSkipped++; S.metrics.layoutDeferred = true; return; }
  if (S.swimLanes?.on) {
    applySwimLaneLayout(swimLaneApi(), { fit: !!full });
    syncSwimLaneControls(swimLaneApi());
    S.metrics.layoutDone = true;
    S.metrics.layoutRuns++;
    return;
  }
  S.metrics.layoutDeferred = false;
  S.metrics.layoutDone = false;
  const visible = graph.filterNodes(n => {
    if (isRowSummary(n)) return false;
    if (S.rowSummaryHidden?.has(n)) return true;
    return !renderer.getNodeState(n).isHidden;
  });
  if (!visible.length) return;
  const vis = new Set(visible);
  const incremental = !full && S.layout.incremental;
  const kindNow = incremental ? 'force' : S.layout.kind;
  const needProps = S.layout.nested || S.layout.levelProperty || (S.layout.orderBy && !['type', 'insertion'].includes(S.layout.orderBy)) || (kindNow === 'community' && S.layout.groupBy && S.layout.groupBy !== 'louvain' && S.layout.groupBy !== 'encoding');
  // Phase 2 layouts (SPEC §24.4): time for timeline, lat/lon for geo, group for group-in-a-box (current categorical colour, else Louvain in the worker)
  const encGroup = kindNow === 'community' && (S.layout.groupBy === 'encoding' || !S.layout.groupBy) && S.enc?.color?.kind === 'categorical' ? S.enc.color.values : null;
  const nodes = visible.map(id => { const a = graph.getNodeAttributes(id), it = a.item, n = { id, type: a.type, label: a.label, ...(needProps ? { properties: it.properties } : {}) };
    if (kindNow === 'timeline') { const raw = S.layout.timeProperty ? it.properties?.[S.layout.timeProperty] : it.eventTime ?? it.properties?.date ?? it.properties?.time ?? it.updatedAt; const t = typeof raw === 'number' ? (raw < 1e11 ? raw * 1000 : raw) : Date.parse(raw); if (Number.isFinite(t)) n.time = t; }
    else if (kindNow === 'geo') { const g = geoOf(it); if (g) n.geo = { lat: g.lat, lon: g.lon }; }
    else if (encGroup) { const v = encGroup.get(id); if (v != null) n.group = v; }
    return n; });
  if (!incremental && visible.length > 5000) { const e = SC.layoutEstimate(kindNow, visible.length, 0); setStatus('layout', `${kindNow} on ${visible.length.toLocaleString()} nodes, est. ${e.estMs < 1000 ? Math.round(e.estMs) + ' ms' : (e.estMs / 1000).toFixed(1) + ' s'}`); }
  const links = []; graph.forEachEdge((e, a, s, t) => { if (vis.has(s) && vis.has(t)) links.push([s, t, a.item?.type || a.edgeType || '']); });
  const prev = {}; for (const id of visible) { const a = graph.getNodeAttributes(id); if (Number.isFinite(a.x) && a.placed !== false) prev[id] = [a.x, a.y]; }
  const kind = incremental ? 'force' : S.layout.kind; // incremental placement always uses stable local relaxation
  S.lastLayoutFull = !incremental;
  runNodes = visible; runId++; layoutT0 = performance.now();
  layoutWorker().postMessage({ type: 'run', runId, nodes, links, options: { ...S.layout, kind, incremental: S.layout.nested ? false : incremental, nested: !!S.layout.nested, nestedChild: S.layout.nestedChild || 'hierarchy', nestedContainer: S.layout.nestedContainer || 'hierarchy', collapsed: [...(S.containers?.collapsed || [])], groupBy: S.layout.groupBy === 'encoding' ? (encGroup ? null : 'louvain') : S.layout.groupBy || (encGroup ? null : 'louvain'), wrong: !!S.core?.config?.scaleUiWrong }, prev: incremental || S.pinned.size ? prev : Object.fromEntries([...S.pinned].filter(id => prev[id]).map(id => [id, prev[id]])), pinned: [...S.pinned], newIds: [...S.newNodes] });
  S.newNodes.clear();
}
let incTimer = null;
function scheduleIncremental() {
  if (S.playbackPlaying) return; // playback hides and shows nodes; placed nodes keep their coordinates
  if (!initialLayoutPlan(S.map.mode).run) { S.metrics.layoutDeferred = true; return; }
  if (incTimer) return;
  incTimer = setTimeout(() => { incTimer = null; runLayout({ full: !!S.layout.nested || !!S.swimLanes?.on }); }, 120);
}

// animation: blend from current to latest target (§9.5)
let anim = null;
function animateTo(target, durationMs) {
  if (!S.layout.animate || S.metrics.degraded || durationMs <= 0) { for (const [id, p] of target) if (graph.hasNode(id)) graph.mergeNodeAttributes(id, { x: p.x, y: p.y, placed: true }); return; }
  const from = new Map(); for (const id of target.keys()) { const a = graph.getNodeAttributes(id); from.set(id, { x: Number.isFinite(a.x) ? a.x : target.get(id).x, y: Number.isFinite(a.y) ? a.y : target.get(id).y }); }
  anim = { from, target, t0: performance.now(), d: durationMs };
}
function stepAnimation(now) {
  if (!anim) return;
  const k = Math.min(1, (now - anim.t0) / anim.d), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  for (const [id, p] of anim.target) { if (!graph.hasNode(id) || S.pinned.has(id)) continue; const f = anim.from.get(id); graph.mergeNodeAttributes(id, { x: f.x + (p.x - f.x) * e, y: f.y + (p.y - f.y) * e, placed: true }); }
  if (k >= 1) anim = null;
  if (S.scale?.active) S.scale.geomDirty = true; // hulls / bubbles follow the animation
}
function stopAnimation(id) { if (anim) anim.target.delete(id); }

/** Immediate placement for streamed newcomers so they appear next to their neighbours before the worker refines them (§9.3). */
function placeNewcomers(ids) {
  // extents from the 2nd-98th percentile so earlier isolated newcomers (outliers) do not push later ones ever further out
  const xs = [], ys = []; graph.forEachNode((id, a) => { if (Number.isFinite(a.x) && a.placed !== false) { xs.push(a.x); ys.push(a.y); } });
  const n = xs.length; xs.sort((a, b) => a - b); ys.sort((a, b) => a - b);
  const q = (arr, f) => arr[Math.min(arr.length - 1, Math.floor(f * arr.length))];
  const x0 = q(xs, 0.02), x1 = q(xs, 0.98), y0 = q(ys, 0.02), y1 = q(ys, 0.98);
  const cx = n ? (x0 + x1) / 2 : 0, cy = n ? (y0 + y1) / 2 : 0, R = n ? Math.hypot(x1 - x0, y1 - y0) / 2 : 50, step = n ? Math.max(1, R / Math.sqrt(n + 1)) : 10;
  for (const id of ids) {
    if (!graph.hasNode(id)) continue;
    let sx = 0, sy = 0, k = 0;
    graph.forEachNeighbor(id, (v, a) => { if (Number.isFinite(a.x) && a.placed !== false) { sx += a.x; sy += a.y; k++; } });
    const ang = Math.random() * Math.PI * 2;
    if (k) graph.mergeNodeAttributes(id, { x: sx / k + Math.cos(ang) * step, y: sy / k + Math.sin(ang) * step, placed: true });
    else graph.mergeNodeAttributes(id, { x: cx + Math.cos(ang) * (R + step * 3), y: cy + Math.sin(ang) * (R + step * 3), placed: true });
  }
}

// ---------------------------------------------------------------- pins (§9.4)
function pin(id, on) { if (on) S.pinned.add(id); else S.pinned.delete(id); restyleNode(id); localStorage.setItem('explore.pins', JSON.stringify(Object.fromEntries([...S.pinned].filter(i => graph.hasNode(i)).map(i => [i, [graph.getNodeAttribute(i, 'x'), graph.getNodeAttribute(i, 'y')]])))); }

// ---------------------------------------------------------------- session + live deltas (§7)
let es = null;
async function openSession({ focus = S.core?.scope === 'focus' } = {}) {
  // focus scope (SPEC §23.2): no full snapshot; the working set grows only by what the user expands, plus live growth
  if (S.scale) SC.progress('snapshot', null, focus ? 'Opening focus session…' : 'Loading graph snapshot…');
  const tf = performance.now(); const draft = params.get('draft'), view = params.get('view') || 'draft';
  const { sessionId, snapshot } = await api('/api/explore/session', { ...(focus ? { follow: false, grow: true } : { follow: true }), ...(draft ? { draft, view } : {}) }).finally(() => S.scale && SC.progress('snapshot', false)); S.metrics.fetchMs = performance.now() - tf;
  S.draft = snapshot.draft || draft || null; S.draftView = snapshot.view || (draft ? view : 'live');
  S.sessionId = sessionId;
  loadSnapshot(snapshot);
  es?.close();
  es = new EventSource(`/api/explore/session/${sessionId}/events`);
  es.addEventListener('delta', ev => S.queue.push(JSON.parse(ev.data)));
  es.onopen = () => setStatus('live', 'live');
  es.onerror = () => setStatus('live', 'reconnecting…');
}
function loadSnapshot(snap) {
  const saved = JSON.parse(localStorage.getItem('explore.pins') || '{}');
  const pos = new Map(Object.entries(saved).map(([k, v]) => [k, { x: v[0], y: v[1] }]));
  // big snapshots load into a detached graph (no per-item renderer events), then one renderer is built on top
  const big = snap.items.length > 2000 && renderer;
  const ph = S.metrics.phases = { t0: performance.now() };
  if (big) { renderer.kill(); renderer = null; }
  store.loadSnapshot(snap, pos); ph.store = performance.now() - ph.t0;
  clearSupernodes(supernodeApi());
  S.sizeScale = sizeScaleFor(graph.order);
  if (big) createRenderer(); ph.renderer = performance.now() - ph.t0;
  for (const id of Object.keys(saved)) if (graph.hasNode(id)) S.pinned.add(id);
  const unplaced = graph.filterNodes((n, a) => !a.placed);
  S.newNodes = new Set(unplaced);
  // provisional positions so the first frame is useful immediately, then a full layout in the worker
  const cols = Math.ceil(Math.sqrt(unplaced.length || 1)); unplaced.forEach((id, i) => graph.mergeNodeAttributes(id, { x: (i % cols) * 10, y: Math.floor(i / cols) * 10, placed: false }));
  S.dirtyStyle.clear(); restyleAll(); ph.style = performance.now() - ph.t0; applyVisibility(); ph.visibility = performance.now() - ph.t0;
  const plan = initialLayoutPlan(S.map.mode, { view: params.get('view'), present: params.get('present') === '1' });
  if (plan.run) runLayout({ full: true });
  else { S.metrics.layoutSkipped++; S.metrics.layoutDeferred = true; }
  ph.layoutPosted = performance.now() - ph.t0;
  updateTimeRange(); // the time slider works on snapshot data too (it used to need a first delta)
}
async function resync() { const snap = await api(`/api/explore/session/${S.sessionId}/resync`, {}); loadSnapshot(snap); toast('Resynced after a delta gap'); }

function drainDeltas() {
  if (!S.queue.length) return;
  const batch = S.queue.splice(0); // coalesce every delta that arrived this frame (§8.2.7)
  const t0 = performance.now();
  for (const d of batch) {
    const r = store.applyDelta(d);
    if (r.resync) { S.queue.length = 0; resync(); return; }
    S.lag = d.lag || S.lag;
  }
  const fresh = [...S.newNodes].filter(id => graph.hasNode(id) && !graph.getNodeAttribute(id, 'placed'));
  placeNewcomers(fresh);
  for (const id of S.dirtyStyle) { if (graph.hasNode(id)) restyleNode(id); else if (graph.hasEdge(id)) restyleEdge(id); }
  for (const id of fresh) restyleNode(id);
  S.dirtyStyle.clear();
  if (S.er.enabled) erAfterDelta(batch);
  if (fresh.length) { applyVisibility(); if (S.swimLanes?.on) applySwimLaneLayout(swimLaneApi()); else scheduleIncremental(); } else updateCounts();
  if (S.selected.size) applyHighlight();
  scheduleLabelPlan();
  const ms = performance.now() - t0; S.metrics.deltaApplyMs.push(ms); if (S.metrics.deltaApplyMs.length > 200) S.metrics.deltaApplyMs.shift();
  updateTimeRange();
}

// ---------------------------------------------------------------- commands: search, expand, collapse, path (§11)
function searchView(text) {
  const q = text.trim().toLowerCase(); if (!q) return [];
  const hits = graph.filterNodes((n, a) => {
    if (isRowSummary(n)) return false;
    const hidden = renderer.getNodeState(n).isHidden && !S.rowSummaryHidden?.has(n);
    if (hidden) return false;
    return [n, displayLabel(a.item), ...Object.values(a.item.properties || {}).filter(v => typeof v !== 'object').map(String)].some(s => String(s).toLowerCase().includes(q));
  });
  for (const id of hits) revealSummaryMember(rowSummaryApi(), id);
  if (hits.length) applyVisibility();
  S.selected = new Set(hits); S.selectedLinks.clear(); S.pathIds = null; applyHighlight();
  if (hits.length) focusNode(hits[0]);
  $('#search-info').textContent = hits.length ? `${hits.length} in view` : 'no match in view — try "graph"';
  return hits;
}
function focusNode(id) { const d = renderer.getNodeDisplayData(id); if (d) renderer.getCamera().animate({ x: d.x, y: d.y, ratio: Math.min(renderer.getCamera().ratio, 0.35) }, { duration: 500 }); }
async function searchGraph(text) {
  const r = await api(`/api/explore/session/${S.sessionId}/search`, { text, limit: 200 });
  addItems(r.items); $('#search-info').textContent = `${r.items.length} from graph${r.truncated ? ' (more…)' : ''}`;
  setTimeout(() => searchView(text), 50);
}
function addItems(items) { store.addItems(items); const fresh = [...S.newNodes].filter(id => graph.hasNode(id) && !graph.getNodeAttribute(id, 'placed')); placeNewcomers(fresh); fresh.forEach(restyleNode); graph.forEachEdge((e, a) => { if (a.size == null) restyleEdge(e); }); applyVisibility(); if (fresh.length) { if (S.swimLanes?.on) applySwimLaneLayout(swimLaneApi()); else scheduleIncremental(); } scheduleLabelPlan(); }
let moreCursor = null;
async function expand(ids, cursor = 0) {
  if (!cursor) return CL.expandStream(ids, { hops: 1 }); // streamed k-hop neighbourhood (SPEC §23.2)
  for (const id of ids) if (S.collapsed.has(id)) { S.collapsed.delete(id); } // restore collapsed neighbours without a snapshot
  applyVisibility();
  try {
    const r = await api(`/api/explore/session/${S.sessionId}/expand`, { ids, limit: Number($('#expand-limit').value) || 50, cursor });
    addItems(r.items);
    moreCursor = r.truncated ? { ids, cursor: r.nextCursor } : null;
    $('#more').hidden = !moreCursor;
    toast(`Expanded: ${r.items.filter(i => i.kind === 'node').length - ids.length} neighbours${r.truncated ? ' (more available)' : ''}${r.warnings?.length ? ' — ' + r.warnings.map(w => w.message).join('; ') : ''}`);
  } catch (e) { toast('Expand failed: ' + e.message); }
}
function collapse(ids) {
  S.undo.push({ kind: 'collapse', collapsed: new Map([...S.collapsed].map(([k, v]) => [k, new Set(v)])) });
  for (const id of ids) {
    const hide = new Set();
    graph.forEachNeighbor(id, m => {
      if (S.pinned.has(m) || S.selected.has(m) || ids.includes(m)) return;
      let onlyVia = true; graph.forEachNeighbor(m, v => { if (v !== id && !renderer.getNodeState(v).isHidden && !hide.has(v)) onlyVia = false; });
      if (onlyVia) hide.add(m);
    });
    S.collapsed.set(id, hide);
  }
  applyVisibility();
}
async function findPath() {
  if (S.core) return CL.findPaths(); // shortest + all simple paths panel (SPEC §23.3)
  const sel = [...S.selected]; if (sel.length !== 2) return toast('Select exactly two nodes (shift-click) for a path');
  const r = await api(`/api/explore/session/${S.sessionId}/path`, { fromId: sel[0], toId: sel[1], directed: $('#path-directed').checked });
  if (!r.found) { S.pathIds = null; toast(r.message || 'No path'); return; }
  addItems(r.items); S.pathIds = { nodeIds: r.nodeIds, linkIds: r.linkIds }; S.selected.clear(); clearMotifHighlight(); applyHighlight();
  toast(`Path: ${r.linkIds.length} hops${r.incomplete ? ' (in-memory graph only; may be incomplete)' : ''}`);
}

// ---------------------------------------------------------------- time slider (§11.6)
let tMin = null, tMax = null;
function updateTimeRange() {
  let a = Infinity, b = -Infinity; for (const it of store.items.values()) { const t = itemTime(it); if (t != null) { if (t < a) a = t; if (t > b) b = t; } }
  if (a === Infinity) return; tMin = a; tMax = b;
  if (S.live) { $('#time').value = 1000; $('#time-label').textContent = 'live'; if (S.timeCut != null) { S.timeCut = null; applyTimeStep(temporalApi()); } }
}
function onTime() {
  const v = Number($('#time').value); S.live = v >= 1000; $('#live').checked = S.live;
  S.timeMode = clampTimeMode($('#time-mode')?.value || S.timeMode);
  S.timeWindowFrac = clampWindowFrac($('#time-window')?.value != null ? Number($('#time-window').value) / 100 : S.timeWindowFrac);
  S.timeCut = S.live || tMin == null ? null : tMin + (tMax - tMin) * (v / 1000);
  S.timeStart = S.timeMode === 'window' && S.timeCut != null ? windowStartCut(S.timeCut, { tMin, tMax, windowFrac: S.timeWindowFrac }) : null;
  if (S.timeCut == null) $('#time-label').textContent = 'live';
  else if (S.timeStart != null) $('#time-label').textContent = `${new Date(S.timeStart).toLocaleTimeString()} – ${new Date(S.timeCut).toLocaleTimeString()}`;
  else $('#time-label').textContent = new Date(S.timeCut).toLocaleTimeString();
  applyTimeStep(temporalApi());
  repaintOsint();
}
function temporalApi() {
  return {
    S, graph, store, renderer: () => renderer, applyVisibility, onTime, select, selectLink, selectNodes, fitCamera, toast,
    setMatrixOpen, setProjectionOpen: open => projectionApi().setProjectionOpen(open),
    setFlowOpen: open => setFlowOpen(flowApi(), open),
    timeMin: () => tMin, timeMax: () => tMax, restyleAll,
    applyHighlight, label: id => displayLabel(graph.getNodeAttribute(id, 'item')),
    burstBands, renderEventPlot: () => renderEventPlot(temporalApi()),
  };
}

// ---------------------------------------------------------------- details / status / perf
function visibleNodeRows() {
  const rows = [];
  graph.forEachNode((id, a) => {
    if (renderer.getNodeState(id).isHidden) return;
    rows.push({ id, label: a.label || id, type: a.nodeType || a.item?.type || '' });
  });
  return rows.sort((a, b) => a.type.localeCompare(b.type) || a.label.localeCompare(b.label) || a.id.localeCompare(b.id));
}
function renderLinkedView(kind) {
  S.linkedView = kind;
  const box = $('#linked-view');
  if (!box) return;
  if (!kind) { box.hidden = true; box.innerHTML = ''; return; }
  const rows = linkedRows(visibleNodeRows(), [...S.selected]);
  box.hidden = false;
  if (kind === 'table') {
    box.innerHTML = `<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${rows.map(row => `<tr class="${row.selected ? 'selected' : ''}" data-id="${esc(row.id)}"><td><button type="button" data-id="${esc(row.id)}">${esc(row.label)}</button></td><td>${esc(row.type)}</td></tr>`).join('')}</tbody></table>`;
  } else {
    box.innerHTML = dataTreeHtml();
    bindDataTree(box);
  }
  for (const button of box.querySelectorAll('button[data-id]')) button.onclick = () => select(button.dataset.id);
}
function visibleLinks() {
  const links = [];
  graph.forEachEdge((id, attr, source, target) => {
    if (renderer.getEdgeState(id).isHidden || renderer.getNodeState(source).isHidden || renderer.getNodeState(target).isHidden) return;
    links.push({ source, target, type: attr.item?.type || attr.edgeType || '' });
  });
  return links;
}
function treeIsOpen(key, fallback) {
  if (!S.treeOpen) S.treeOpen = new Map();
  return S.treeOpen.has(key) ? S.treeOpen.get(key) : fallback;
}
function neighbourMap() {
  const map = new Map(visibleNodeRows().map(row => [row.id, []]));
  const byId = new Map(visibleNodeRows().map(row => [row.id, row]));
  for (const link of visibleLinks()) {
    if (!map.has(link.source) || !map.has(link.target) || link.source === link.target) continue;
    map.get(link.source).push({ id: link.target, label: byId.get(link.target).label, type: byId.get(link.target).type, rel: link.type || '' });
    map.get(link.target).push({ id: link.source, label: byId.get(link.source).label, type: byId.get(link.source).type, rel: link.type || '' });
  }
  for (const list of map.values()) list.sort((a, b) => a.label.localeCompare(b.label) || a.id.localeCompare(b.id));
  return map;
}
function treeBranchHtml(node, path, neighbours, selected) {
  const branch = branchChildren(neighbours, node.id, path);
  const label = `${esc(node.label)}${node.rel ? ` <span class="muted">${esc(node.rel)}</span>` : ''}${branch.alreadyShown ? ' <span class="muted">already shown</span>' : ''}`;
  const rowClass = selected.has(node.id) ? 'selected' : '';
  if (branch.alreadyShown || !branch.children.length) {
    return `<li class="${rowClass}"><button type="button" data-id="${esc(node.id)}">${label}</button></li>`;
  }
  const key = `branch:${[...path, node.id].join('/')}`;
  const open = treeIsOpen(key, false) || selected.has(node.id);
  const kids = open ? branch.children.map(child => treeBranchHtml(child, [...path, node.id], neighbours, selected)).join('') : '';
  return `<li class="${rowClass}"><details data-tree="${esc(key)}"${open ? ' open' : ''}><summary><button type="button" data-id="${esc(node.id)}">${label}</button></summary>${kids ? `<ul>${kids}</ul>` : ''}</details></li>`;
}
function dataTreeHtml() {
  const groups = markTreeSelection(graphTree(visibleNodeRows(), visibleLinks()), [...S.selected]);
  const neighbours = neighbourMap();
  const selected = new Set(S.selected);
  return groups.map(group => {
    const typeKey = `type:${group.type}`;
    const open = treeIsOpen(typeKey, true) || group.nodes.some(node => selected.has(node.id) || node.children.some(child => selected.has(child.id)));
    return `<details data-tree="${esc(typeKey)}"${open ? ' open' : ''}><summary>${esc(group.type)} (${group.nodes.length})</summary><ul>${group.nodes.map(node => treeBranchHtml({ ...node, rel: '' }, [], neighbours, selected)).join('')}</ul></details>`;
  }).join('') || '<p class="muted small">Nothing visible.</p>';
}
function showDataTree() {
  const place = treePlacement({ linkedView: 'tree', designerTree: true });
  if (place.linked) renderLinkedView('tree');
  const side = $('#designer-side');
  if (!place.designer && side && !side.hidden && $('#designer-side-title')?.textContent === 'Tree') {
    side.hidden = true;
    document.body.classList.remove('designer-open');
  }
  $('#linked-view')?.scrollIntoView({ block: 'nearest' });
}
function bindDataTree(root) {
  for (const details of root.querySelectorAll('details[data-tree]')) {
    details.addEventListener('toggle', () => {
      if (!S.treeOpen) S.treeOpen = new Map();
      S.treeOpen.set(details.dataset.tree, details.open);
      if (details.open && details.dataset.tree.startsWith('branch:') && !details.querySelector(':scope > ul')) {
        const host = details.closest('#linked-view, #designer-side-body');
        if (S.linkedView === 'tree') renderLinkedView('tree');
        else if (host) { host.innerHTML = dataTreeHtml(); bindDataTree(host); for (const button of host.querySelectorAll('button[data-id]')) button.onclick = () => select(button.dataset.id); }
      }
    });
  }
  root.querySelector('.selected')?.scrollIntoView({ block: 'nearest' });
}
function visibleProjectionNodes() {
  const rows = [];
  graph.forEachNode((id, a) => {
    if (renderer.getNodeState(id).isHidden) return;
    rows.push({ id, label: a.label || id, type: a.nodeType || a.item?.type || '', color: a.color });
  });
  return rows;
}
function visibleProjectionLinks() {
  const links = [];
  graph.forEachEdge((id, attr, source, target) => {
    if (renderer.getEdgeState(id).isHidden || renderer.getNodeState(source).isHidden || renderer.getNodeState(target).isHidden) return;
    links.push({ source, target });
  });
  return links;
}
function supernodeApi() {
  return {
    S, graph, renderer: () => renderer,
    restyleNode, restyleEdge, applyVisibility, select, selectNodes, toast,
    scheduleLabelPlan, runAlgo: (...args) => CL.runAlgo(...args),
  };
}
function containerUiApi() {
  return {
    S, graph, renderer: () => renderer,
    applyVisibility, select, toast, scheduleLabelPlan, runLayout, restyleNode, restyleEdge, showDetails,
  };
}
function rowSummaryApi() {
  return {
    S, graph, renderer: () => renderer,
    applyVisibility, select, toast, scheduleLabelPlan, restyleNode, restyleEdge, showDetails, fitCamera,
  };
}
function swimLaneApi() {
  return {
    S, graph, renderer: () => renderer,
    applyVisibility, select, toast, scheduleLabelPlan, runLayout, restyleNode, restyleEdge, showDetails, fitCamera,
  };
}
function beginContainerDrag(node) {
  if (!S.containers?.on || S.layout.kind === 'hyperbolic') { S.containerDrag = null; return; }
  refreshContainers(containerUiApi());
  const forest = S.containers.forest;
  if (!forest?.childrenOf?.[node]?.length) { S.containerDrag = null; return; }
  S.containerDrag = {
    id: node,
    x: graph.getNodeAttribute(node, 'x'),
    y: graph.getNodeAttribute(node, 'y'),
    members: [node, ...(forest.childrenOf[node] ? descendantsForDrag(forest, node) : [])],
  };
}
function descendantsForDrag(forest, id) {
  const out = [];
  const walk = current => {
    for (const child of forest.childrenOf[current] || []) {
      out.push(child);
      walk(child);
    }
  };
  walk(id);
  return out;
}
function followContainerDrag(node) {
  const drag = S.containerDrag;
  if (!drag || drag.id !== node || !graph.hasNode(node)) return;
  const x = graph.getNodeAttribute(node, 'x'), y = graph.getNodeAttribute(node, 'y');
  const dx = x - drag.x, dy = y - drag.y;
  if (!dx && !dy) return;
  moveContainerMembers(containerUiApi(), node, dx, dy, { includeParent: false });
  graph.mergeNodeAttributes(node, { x, y });
  drag.x = x; drag.y = y;
}
function endContainerDrag() {
  const members = S.containerDrag?.members || [];
  S.containerDrag = null;
  return members;
}
function viewportPoint(event) {
  const original = event?.original || event;
  const host = document.querySelector('#canvas');
  if (!host || !original) return null;
  const rect = host.getBoundingClientRect();
  return { x: original.clientX - rect.left, y: original.clientY - rect.top };
}
function onSwimLaneStageClick(event) {
  if (!S.swimLanes?.on) return false;
  const point = viewportPoint(event);
  if (!point) return false;
  if (S.swimLanes.poolsOn && S.swimPoolBands?.length) {
    const pool = S.swimPoolBands.find(item => point.x >= item.x && point.x <= item.x + item.w && point.y >= item.y && point.y <= item.y + item.h);
    if (pool) {
      const headerBox = pool.headerRect || { x: pool.x, y: pool.y, w: S.swimLanes.orientation === 'vertical' ? pool.w : 36, h: S.swimLanes.orientation === 'vertical' ? 28 : pool.h };
      const header = point.x >= headerBox.x && point.x <= headerBox.x + headerBox.w && point.y >= headerBox.y && point.y <= headerBox.y + headerBox.h;
      if (header) togglePool(swimLaneApi(), pool.key);
      if (header) return true;
    }
  }
  if (!S.swimLaneBands?.length) return false;
  const band = S.swimLaneBands.find(item => point.x >= item.x && point.x <= item.x + item.w && point.y >= item.y && point.y <= item.y + item.h);
  if (!band) return false;
  const laneHeader = band.headerRect || { x: band.x, y: band.y, w: band.w, h: 26 };
  const header = point.x >= laneHeader.x && point.x <= laneHeader.x + laneHeader.w && point.y >= laneHeader.y && point.y <= laneHeader.y + laneHeader.h;
  if (header) toggleLane(swimLaneApi(), band.key);
  return header;
}
function onContainerStageClick(event) {
  if (!S.containers?.on || !S.containerBoxes?.length) return false;
  const point = viewportPoint(event);
  if (!point) return false;
  const hit = hitContainer(S.containerBoxes, point);
  if (!hit) return false;
  if (point.y <= hit.y + 18) toggleContainer(containerUiApi(), hit.id);
  if (graph.hasNode(hit.id)) select(hit.id);
  return true;
}
function insightsApi() {
  return {
    S, graph, renderer: () => renderer, applyHighlight, fitCamera, toast,
    label: id => displayLabel(graph.getNodeAttribute(id, 'item')),
  };
}
function motifsApi() {
  return {
    S, graph, renderer: () => renderer, applyHighlight, fitCamera, toast,
    label: id => displayLabel(graph.getNodeAttribute(id, 'item')),
    mapTo: (ch, r) => CL.mapTo(ch, r),
  };
}
function askApi() {
  return {
    S, graph, renderer: () => renderer, applyHighlight, fitCamera, toast, addItems, searchGraph,
    send: (path, body) => sendJson(path, 'POST', body),
    mapTo: (ch, r) => CL.mapTo(ch, r),
    clearEncodings: () => CL.clearEncodings(),
    label: id => displayLabel(graph.getNodeAttribute(id, 'item')),
  };
}
function layoutRecommendApi() {
  return {
    S, graph, renderer: () => renderer, toast,
    send: (path, body) => sendJson(path, 'POST', body),
    applyRecommendation: rec => applyLayoutRecommendation(rec),
  };
}
async function applyLayoutRecommendation(rec) {
  if (!rec?.layout) return;
  S.undo.push({ kind: 'layout', layout: { ...S.layout } });
  S.layout.kind = rec.layout;
  if (rec.timeProperty) S.layout.timeProperty = rec.timeProperty;
  if (rec.groupBy) S.layout.groupBy = rec.groupBy;
  if (rec.layout === 'hierarchy' && !S.layout.orientation) S.layout.orientation = 'down';
  saveLayout(); syncLayoutControls(); restyleAll();
  await runLayout({ full: true });
  const grouping = rec.grouping?.kind;
  if (grouping === 'supernodes' || rec.layout === 'community') {
    await CL.runAlgo('leiden', { params: { resolution: 1, seed: 1 }, scopeKind: 'visible', channels: ['color'] });
    S.communityGroups = true;
    const toggle = $('#algo-groups'); if (toggle) toggle.checked = true;
  } else if (rec.layout === 'hierarchy' && grouping !== 'hulls') {
    // Hierarchy stays a tree. Community hulls remain available from the Groups toggle or Apply.
    S.communityGroups = false;
    S.groupingApplied = false;
    const toggle = $('#algo-groups'); if (toggle) toggle.checked = false;
  } else if (rec.layout === 'hierarchy' && grouping === 'hulls') {
    await CL.runAlgo('leiden', { params: { resolution: 1, seed: 1 }, scopeKind: 'visible', channels: ['color'] });
    S.communityGroups = true;
    S.groupingApplied = true;
    const toggle = $('#algo-groups'); if (toggle) toggle.checked = true;
  }
  if (grouping === 'supernodes' && S.communityResult?.values) {
    const visible = graph.filterNodes(id => !renderer.getNodeState(id).isHidden);
    const listed = listCommunities(S.communityResult.values, visible);
    for (const community of listed) collapseCommunity(supernodeApi(), community.id);
  }
}
function projectionApi() {
  return {
    S, graph, get renderer() { return renderer; },
    select, selectNodes, clearSelection,
    visibleProjectionNodes, visibleProjectionLinks,
    renderProjectionView: () => renderProjectionView(projectionApi()),
    setProjectionOpen: open => {
      if (open && S.matrixOpen) setMatrixOpen(false);
      if (open && S.flowOpen) setFlowOpen(flowApi(), false);
      if (open && S.eventsOpen) setEventsOpen(temporalApi(), false);
      if (open && S.historyOpen) setHistoryOpen(temporalApi(), false);
      setProjectionOpen(projectionApi(), open);
    },
  };
}
function flowApi() {
  return {
    S, graph, get renderer() { return renderer; },
    select, selectLink, selectNodes, restyleAll, toast,
    setMatrixOpen, setProjectionOpen: open => projectionApi().setProjectionOpen(open),
    setEventsOpen: open => setEventsOpen(temporalApi(), open),
    setHistoryOpen: open => setHistoryOpen(temporalApi(), open),
  };
}
function syncLinkedSelection() {
  if (S.linkedView) renderLinkedView(S.linkedView);
  if (S.matrixOpen) renderMatrixView();
  if (S.projectionOpen) renderProjectionView(projectionApi());
  if (S.flowOpen) renderFlowView(flowApi());
  const side = $('#designer-side'), title = $('#designer-side-title')?.textContent;
  if (side && !side.hidden && title === 'Table') renderDesignerSide('table');
  if (side && !side.hidden && title === 'Tree') showDataTree();
}
function visibleMatrixLinks() {
  const links = [];
  graph.forEachEdge((id, attr, source, target) => {
    if (renderer.getEdgeState(id).isHidden || renderer.getNodeState(source).isHidden || renderer.getNodeState(target).isHidden) return;
    const item = attr.item || {};
    links.push({ id, source, target, type: item.type || attr.edgeType || '', directed: item.directed !== false });
  });
  return links;
}
function visibleMatrixNodes() {
  const rows = [];
  graph.forEachNode((id, a) => {
    if (renderer.getNodeState(id).isHidden) return;
    rows.push({ id, label: a.label || id, type: a.nodeType || a.item?.type || '' });
  });
  return rows;
}
function matrixCommunityMap(nodes, links) {
  if (S.communityResult?.values) {
    const values = S.communityResult.values;
    const membership = {};
    for (const node of nodes) {
      const value = values instanceof Map ? values.get(node.id) : values[node.id];
      if (value != null) membership[node.id] = value;
    }
    if (Object.keys(membership).length) return membership;
  }
  return matrixCommunities(nodes, links, S.layout.seed ?? 1);
}
function setMatrixOpen(open) {
  S.matrixOpen = !!open;
  if (S.matrixOpen && S.projectionOpen) {
    S.projectionOpen = false;
    const projection = $('#projection-view');
    if (projection) projection.hidden = true;
    document.body.classList.remove('projection-open');
  }
  if (S.matrixOpen && S.eventsOpen) setEventsOpen(temporalApi(), false);
  if (S.matrixOpen && S.historyOpen) setHistoryOpen(temporalApi(), false);
  if (S.matrixOpen && S.flowOpen) setFlowOpen(flowApi(), false);
  const panel = $('#matrix-view');
  if (panel) panel.hidden = !S.matrixOpen;
  document.body.classList.toggle('matrix-open', S.matrixOpen);
  renderer?.resize?.(); renderer?.refresh();
  if (S.matrixOpen) renderMatrixView();
}
function shortMatrixLabel(node) {
  const label = node.label || node.id;
  return label.length > 16 ? `${label.slice(0, 15)}…` : label;
}
function matrixGeometry(count, showLabels) {
  const labelBand = showLabels ? 118 : 18;
  const topBand = showLabels ? 118 : 18;
  const n = Math.max(1, count);
  const host = $('#matrix-scroll');
  const avail = Math.max(160, (host?.clientWidth || 320) - 4);
  const minCell = showLabels ? 10 : 4;
  const fitted = Math.floor((avail - labelBand) / n);
  const cell = Math.max(minCell, Math.min(16, fitted));
  return { labelBand, topBand, cell, n, size: labelBand + n * cell, height: topBand + n * cell, showLabels };
}
function drawMatrixAxes(ctx, ordered, marks, layout, colors) {
  const { labelBand, topBand, cell, n, size, height, showLabels } = layout;
  for (let i = 0; i < n; i++) {
    const y = topBand + i * cell;
    if (marks.rows[i]) {
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(0, y, size, cell);
    }
    if (showLabels) {
      ctx.fillStyle = marks.rows[i] ? '#92400E' : (colors.text || '#111827');
      ctx.fillText(shortMatrixLabel(ordered[i]), 4, y + cell / 2);
    } else if (marks.rows[i]) {
      ctx.fillStyle = '#D97706';
      ctx.fillRect(0, y, 4, cell);
    }
  }
  for (let j = 0; j < n; j++) {
    const x = labelBand + j * cell;
    if (marks.cols[j]) {
      ctx.fillStyle = 'rgba(254, 243, 199, 0.7)';
      ctx.fillRect(x, 0, cell, height);
    }
    if (showLabels) {
      ctx.save();
      ctx.translate(x + cell / 2, topBand - 4);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = marks.cols[j] ? '#92400E' : (colors.text || '#111827');
      ctx.fillText(shortMatrixLabel(ordered[j]), 0, 0);
      ctx.restore();
    } else if (marks.cols[j]) {
      ctx.fillStyle = '#D97706';
      ctx.fillRect(x, 0, cell, 4);
    }
  }
}
function drawMatrixMark(ctx, kind, directed, x, y, cell) {
  const pad = Math.max(1, Math.floor(cell * 0.18));
  if (kind === 'out' && directed) {
    ctx.beginPath();
    ctx.moveTo(x + pad, y + pad);
    ctx.lineTo(x + cell - pad, y + cell / 2);
    ctx.lineTo(x + pad, y + cell - pad);
    ctx.closePath();
    ctx.fill();
    return;
  }
  ctx.fillRect(x + pad, y + pad, cell - pad * 2, cell - pad * 2);
}
function drawMatrixCells(ctx, matrix, marks, layout, colors) {
  const { labelBand, topBand, cell, n } = layout;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const x = labelBand + j * cell, y = topBand + i * cell;
      ctx.strokeStyle = colors.dim || '#E3E7EE';
      ctx.strokeRect(x + 0.5, y + 0.5, cell - 1, cell - 1);
      const kind = matrix.markAt(i, j);
      if (!kind) continue;
      ctx.fillStyle = marks.cells[i][j] ? '#D97706' : (colors.select || '#1F5FD1');
      drawMatrixMark(ctx, kind, matrix.directed, x, y, cell);
    }
  }
}
function renderMatrixView() {
  const panel = $('#matrix-view'), canvas = $('#matrix-canvas'), note = $('#matrix-note'), readout = $('#matrix-readout');
  if (!panel || !canvas || !S.matrixOpen) return;
  const nodes = visibleMatrixNodes();
  const links = visibleMatrixLinks();
  const directed = matrixIsDirected(links);
  const communities = S.matrixOrder === 'community' ? matrixCommunityMap(nodes, links) : null;
  const ordered = orderMatrixNodes(nodes, links, S.matrixOrder, { communities, seed: S.layout.seed ?? 1 });
  const matrix = buildAdjacencyMatrix(ordered, links, { directed });
  const marks = markMatrixSelection(matrix, [...S.selected], [...(S.selectedLinks || [])]);
  S.matrixModel = matrix;
  S.matrixMarks = marks;
  const layout = matrixGeometry(ordered.length, matrixShowsAllLabels(ordered.length));
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = Math.round(layout.size * dpr);
  canvas.height = Math.round(layout.height * dpr);
  canvas.style.width = `${layout.size}px`;
  canvas.style.height = `${layout.height}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const colors = S.style?.colors || {};
  ctx.fillStyle = colors.background || '#F7F8FB';
  ctx.fillRect(0, 0, layout.size, layout.height);
  ctx.font = '11px system-ui, sans-serif';
  ctx.textBaseline = 'middle';
  drawMatrixAxes(ctx, ordered, marks, layout, colors);
  drawMatrixCells(ctx, matrix, marks, layout, colors);
  S.matrixLayout = layout;
  if (note) {
    const dirText = directed ? 'directed: row → column' : 'undirected';
    const labelText = layout.showLabels ? '' : ' · labels on hover or selection';
    note.textContent = `${ordered.length} nodes · ${links.length} links · ${dirText} · order ${S.matrixOrder}${labelText}`;
  }
  if (readout && !readout.dataset.hold) {
    const selectedId = [...S.selected][0];
    const selectedNode = selectedId ? ordered.find(node => node.id === selectedId) : null;
    if (selectedNode) readout.textContent = `${selectedNode.label} · ${selectedNode.type}`;
    else readout.textContent = layout.showLabels ? 'Click a row, column or cell' : 'Hover or select to read a label';
  }
  const selectedIndex = ordered.findIndex(node => S.selected.has(node.id));
  if (selectedIndex >= 0) {
    const host = $('#matrix-scroll');
    if (host) host.scrollTop = Math.max(0, layout.topBand + selectedIndex * layout.cell - host.clientHeight / 3);
  }
}
function matrixHit(event) {
  const canvas = $('#matrix-canvas'), layout = S.matrixLayout;
  if (!canvas || !layout) return null;
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left, y = event.clientY - rect.top;
  const { labelBand, topBand, cell, n } = layout;
  if (x < 0 || y < 0) return null;
  const col = Math.floor((x - labelBand) / cell), row = Math.floor((y - topBand) / cell);
  if (y < topBand && col >= 0 && col < n) return { kind: 'column', col, row: -1 };
  if (x < labelBand && row >= 0 && row < n) return { kind: 'row', row, col: -1 };
  if (row >= 0 && col >= 0 && row < n && col < n) return { kind: 'cell', row, col };
  return null;
}
function matrixReadout(hit) {
  const matrix = S.matrixModel, readout = $('#matrix-readout');
  if (!matrix || !readout) return;
  if (!hit) { readout.textContent = matrixShowsAllLabels(matrix.order.length) ? 'Click a row, column or cell' : 'Hover or select to read a label'; return; }
  const nodeAt = i => matrix.nodes[i];
  if (hit.kind === 'row' || hit.kind === 'column') {
    const node = nodeAt(hit.kind === 'row' ? hit.row : hit.col);
    readout.textContent = node ? `${node.label} · ${node.type}` : '';
    return;
  }
  const row = nodeAt(hit.row), col = nodeAt(hit.col), cell = matrix.cells[hit.row][hit.col];
  if (cell.links.length) readout.textContent = `${row.label} → ${col.label} · ${cell.links.map(link => link.type || 'link').join(', ')}`;
  else readout.textContent = `${row.label} · ${col.label}`;
}
function bindMatrixView() {
  const canvas = $('#matrix-canvas'), order = $('#matrix-order');
  if ($('#view-matrix')) $('#view-matrix').onclick = () => setMatrixOpen(!S.matrixOpen);
  if (order) order.onchange = e => { S.matrixOrder = MATRIX_ORDERS.includes(e.target.value) ? e.target.value : 'default'; renderMatrixView(); };
  if (!canvas) return;
  canvas.addEventListener('mousemove', event => matrixReadout(matrixHit(event)));
  canvas.addEventListener('mouseleave', () => matrixReadout(null));
  canvas.addEventListener('click', event => {
    const hit = matrixHit(event);
    const target = matrixClickTarget(S.matrixModel, hit);
    const additive = event.shiftKey || event.metaKey || event.ctrlKey;
    if (target.kind === 'link') selectLink(target.linkIds, additive);
    else if (target.nodeIds.length === 1) select(target.nodeIds[0], additive);
    else if (target.nodeIds.length) selectNodes(target.nodeIds, additive);
    matrixReadout(hit);
  });
}
function showDetails() {
  queueMicrotask(erDetails);
  if ((!S.selected.size || ![...S.selected][0] || !graph.hasNode([...S.selected][0])) && S.selectedLinks?.size) {
    const id = [...S.selectedLinks][0];
    if (graph.hasEdge(id)) {
      const it = graph.getEdgeAttribute(id, 'item') || {};
      const [s, t] = graph.extremities(id);
      $('#details').innerHTML = `<h3>${esc(it.label || it.type || 'Link')}</h3><p class="muted">${esc(it.type || '')} · ${esc(s)} → ${esc(t)}</p>
        <table>${inspectorFields({ id, type: it.type, label: it.label || it.type || '', properties: it.properties }).map(field => `<tr><th>${esc(field.name)}</th><td>${esc(field.value)}</td></tr>`).join('')}</table>`;
      return;
    }
  }
  const id = [...S.selected][0];
  if (!id || !graph.hasNode(id)) { $('#details').innerHTML = '<p class="muted">Click a node to see its properties. Double-click to expand. Shift-click to multi-select.</p>'; return; }
  if (supernodeDetails(supernodeApi(), id)) return;
  const it = graph.getNodeAttribute(id, 'item');
  const fields = inspectorFields({ id, type: it.type, label: displayLabel(it), properties: it.properties });
  $('#details').innerHTML = `<h3>${esc(displayLabel(it))}</h3><p class="muted">${esc(it.type)} · v${it.version}${S.pinned.has(id) ? ' · pinned' : ''}</p>
    <table>${fields.map(field => `<tr><th>${esc(field.name)}</th><td>${esc(field.value)}</td></tr>`).join('')}</table>
    <p class="muted small">sources: ${(it.sources || []).map(s => esc(s.sourceId)).join(', ')}<br>degree ${graph.degree(id)}</p>${containerDetails(containerUiApi(), id)}${rowSummaryDetails(rowSummaryApi(), id)}${S.core ? CL.detailsExtra(id) : ''}`;
  bindContainerDetails(containerUiApi(), id);
  bindRowSummaryDetails(rowSummaryApi(), id);
}
const status = {};
function setStatus(k, v) { status[k] = v; $('#status').textContent = Object.entries(status).map(([a, b]) => `${a}: ${b}`).join('  ·  '); }
function dataNodeTotal() {
  let n = 0;
  graph.forEachNode(id => { if (!isRowSummary(id)) n++; });
  return n;
}
function dataLinkTotal() {
  let n = 0;
  graph.forEachEdge(id => { if (!isRowSummaryMetaEdgeId(id)) n++; });
  return n;
}
function updateCounts() {
  const vis = graph.filterNodes(n => !renderer.getNodeState(n).isHidden && !isRowSummary(n)).length;
  const summaries = graph.filterNodes(n => isRowSummary(n) && !renderer.getNodeState(n).isHidden).length;
  $('#counts').textContent = `${vis.toLocaleString()} / ${dataNodeTotal().toLocaleString()} nodes · ${dataLinkTotal().toLocaleString()} links${summaries ? ` · ${summaries} summaries` : ''}`;
  const over = vis > (S.style?.settings.autoClusterAbove || 15000);
  $('#banner').hidden = !over; if (over) $('#banner').textContent = `${vis.toLocaleString()} visible nodes is over the ${S.style.settings.autoClusterAbove.toLocaleString()} budget: zoom out for the cluster overview (Scale → Clusters) or filter types in the legend to stay interactive.`;
  // NOTE: sigma 4.0.6's hideEdgesOnMove never re-shows edges while our rAF loop runs (verified headless), so it stays off.
}
let toastTimer; function toast(msg) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (el.hidden = true), 3500); }

let lastFrame = performance.now(), fpsAcc = 0, fpsN = 0, fpsT = performance.now(), slowUntil = 0;
function frame(now) {
  const dt = now - lastFrame; lastFrame = now;
  S.metrics.frameMs.push(dt); if (S.metrics.frameMs.length > 600) S.metrics.frameMs.shift();
  if (dt > 200) { S.metrics.degraded = true; slowUntil = now + 2000; } else if (now > slowUntil) S.metrics.degraded = false; // §8.4 watchdog
  fpsAcc += dt; fpsN++;
  if (now - fpsT > 500) { S.metrics.fps = Math.round(1000 / (fpsAcc / fpsN)); fpsAcc = 0; fpsN = 0; fpsT = now; const lagTxt = Object.entries(S.lag).map(([k, v]) => `${k} ${v.status}${v.lagMs > 1500 ? ` ${Math.round(v.lagMs / 1000)}s` : ''}`).join(', ');
    $('#perf').textContent = `${S.metrics.fps} fps${S.metrics.degraded ? ' (degraded)' : ''} · delta ${(S.metrics.deltaApplyMs.at(-1) ?? 0).toFixed(1)} ms${lagTxt ? ' · ' + lagTxt : ''}`; updateRendererStatus(); }
  drainDeltas(); stepAnimation(now);
  if (S.map.view && S.map.mode !== 'graph') { if (S.map.dirty) mapSync(); else if (S.map.hlDirty) mapHighlight(); }
  requestAnimationFrame(frame);
}

// ---------------------------------------------------------------- wiring
function setTheme(t) { if (S.map.view) { S.map.view.colors = MAP_COLORS[t] || MAP_COLORS.dark; if (S.map.view.basemap === 'offline') S.map.view.setBasemap('offline').then(() => { S.map.dirty = true; lastMapSync = 0; }); else S.map.view.recomputeGrid(); }
  S.theme = t; localStorage.setItem('explore.theme', t); applyStyleConfig(S.styleConfig, false); $('#theme').textContent = t === 'dark' ? '☀ Light' : '☾ Dark'; }
function saveDesigner() { localStorage.setItem('explore.designer', JSON.stringify(S.designer)); }
function designerTypes() {
  const nodes = new Set(), edges = new Set();
  graph.forEachNode((id, a) => { if (isRowSummary(id) || a.item?.rowSummary) return; if (a.item?.type) nodes.add(a.item.type); });
  graph.forEachEdge((e, a) => { if (a.item?.type) edges.add(a.item.type); });
  return { nodes: [...nodes].sort(), edges: [...edges].sort() };
}
function fillDesignerControls() {
  const types = designerTypes();
  const nodeSel = $('#dz-node-type'), edgeSel = $('#dz-edge-type'), filterSel = $('#dz-filter-type'), tagSel = $('#dz-tag-filter');
  if (!nodeSel) return;
  nodeSel.innerHTML = types.nodes.map(t => `<option>${t}</option>`).join('');
  edgeSel.innerHTML = types.edges.map(t => `<option>${t}</option>`).join('');
  filterSel.innerHTML = `<option value="">All types</option>` + types.nodes.map(t => `<option ${t === S.designer.filterType ? 'selected' : ''}>${t}</option>`).join('');
  const tags = [...new Set(Object.values(S.designer.tags || {}).flat())].sort();
  tagSel.innerHTML = `<option value="">All tags</option>` + tags.map(t => `<option ${t === S.designer.tagFilter ? 'selected' : ''}>${t}</option>`).join('');
  $('#dz-label').value = S.designer.labelTemplate || '{label}';
  $('#dz-tooltip').value = S.designer.tooltipTemplate || '{label} · {type}';
}
function showDesignerTip(id) {
  const tip = $('#designer-tip');
  if (!tip || !id) return;
  const item = graph.hasNode(id) ? graph.getNodeAttribute(id, 'item') : graph.hasEdge(id) ? graph.getEdgeAttribute(id, 'item') : null;
  const text = formatComputed(S.designer.tooltipTemplate || '{label} · {type}', item);
  if (!text) { tip.hidden = true; return; }
  tip.hidden = false;
  tip.textContent = text;
  const host = document.querySelector('main').getBoundingClientRect();
  const node = graph.hasNode(id) ? renderer.getNodeDisplayData(id) : null;
  const vp = node ? renderer.framedGraphToViewport({ x: node.x, y: node.y }) : { x: 24, y: 24 };
  tip.style.left = `${Math.max(8, vp.x + 12)}px`;
  tip.style.top = `${Math.max(8, vp.y + 12)}px`;
  void host;
}
function hideDesignerTip() { const tip = $('#designer-tip'); if (tip) tip.hidden = true; }
function renderDesignerSide(kind) {
  const side = $('#designer-side'), body = $('#designer-side-body');
  if (!side || !body) return;
  document.body.classList.add('designer-open');
  side.hidden = false;
  $('#designer-side-title').textContent = kind === 'tree' ? 'Tree' : kind === 'table' ? 'Table' : 'Chart';
  const visible = graph.filterNodes(id => !renderer.getNodeState(id).isHidden);
  if (kind === 'table') {
    body.innerHTML = `<table><thead><tr><th>Name</th><th>Type</th></tr></thead><tbody>${visible.map(id => `<tr class="${S.selected.has(id) ? 'selected' : ''}"><td><button type="button" data-id="${id}">${graph.getNodeAttribute(id, 'label')}</button></td><td>${graph.getNodeAttribute(id, 'nodeType') || ''}</td></tr>`).join('')}</tbody></table>`;
  } else if (kind === 'tree') {
    showDataTree();
    return;
  } else {
    const rows = chartCounts(visible.map(id => graph.getNodeAttribute(id, 'item')));
    const max = Math.max(1, ...rows.map(r => r[1]));
    body.innerHTML = rows.map(([type, n]) => `<div class="dz-bar"><span>${type}</span><i style="width:${Math.round(120 * n / max)}px"></i><b>${n}</b></div>`).join('') || '<p class="muted small">Nothing visible.</p>';
  }
  for (const b of body.querySelectorAll('button[data-id]')) b.onclick = () => select(b.dataset.id);
  renderer?.resize?.();
  scheduleLabelPlan();
}
function bindDesigner() {
  if (!$('#designer-section')) return;
  fillDesignerControls();
  $('#dz-apply-template').onclick = () => {
    const type = $('#dz-node-type').value;
    if (type) S.designer.templates[type] = { shape: $('#dz-shape').value, fontSize: Number($('#dz-font').value) || 13, color: $('#dz-color').value };
    const edgeType = $('#dz-edge-type').value;
    if (edgeType) S.designer.edgeTemplates[edgeType] = { color: $('#dz-edge-color').value };
    S.designer.labelTemplate = $('#dz-label').value || '{label}';
    S.designer.tooltipTemplate = $('#dz-tooltip').value || '{label} · {type}';
    saveDesigner(); restyleAll(); applyVisibility();
  };
  $('#dz-filter-type').onchange = e => { S.designer.filterType = e.target.value; saveDesigner(); applyVisibility(); };
  const applyProp = () => { S.designer.filterProperty = $('#dz-filter-prop').value.trim(); S.designer.filterValue = $('#dz-filter-value').value.trim(); saveDesigner(); applyVisibility(); };
  $('#dz-filter-prop').onchange = applyProp;
  $('#dz-filter-value').onchange = applyProp;
  $('#dz-search').oninput = e => {
    const q = e.target.value.trim().toLowerCase();
    S.designer.filterProperty = q ? 'label' : '';
    S.designer.filterValue = q;
    applyVisibility();
    if (q) searchView(q);
  };
  $('#dz-tag-add').onclick = () => {
    for (const id of S.selected) S.designer.tags = addTag(S.designer.tags, id, $('#dz-tag').value);
    saveDesigner(); fillDesignerControls(); applyVisibility();
  };
  $('#dz-tag-filter').onchange = e => { S.designer.tagFilter = e.target.value; saveDesigner(); applyVisibility(); };
  $('#dz-chart').onclick = () => renderDesignerSide('chart');
  $('#dz-tree').onclick = () => showDataTree();
  $('#dz-table').onclick = () => {
    const studioTable = document.querySelector('#x-drawer .dtabs button[data-d="table"]');
    if (studioTable) studioTable.click();
    else renderDesignerSide('table');
  };
}
function bind() {
  $('#layout-kind').innerHTML = LAYOUT_KINDS.map(k => `<option ${k === S.layout.kind ? 'selected' : ''}>${k}</option>`).join('');
  if ($('#nested-child')) $('#nested-child').innerHTML = NESTED_CHILD_LAYOUTS.map(k => `<option ${k === (S.layout.nestedChild || 'hierarchy') ? 'selected' : ''}>${k}</option>`).join('');
  if ($('#nested-container')) $('#nested-container').innerHTML = NESTED_CONTAINER_LAYOUTS.map(k => `<option ${k === (S.layout.nestedContainer || 'hierarchy') ? 'selected' : ''}>${k}</option>`).join('');
  $('#layout-kind').onchange = e => { S.undo.push({ kind: 'layout', layout: { ...S.layout } }); S.layout.kind = e.target.value; if (S.layout.kind === 'hierarchy') { S.communityGroups = false; S.groupingApplied = false; if (S.containers) S.containers.hierarchyOptIn = false; const groups = $('#algo-groups'); if (groups) groups.checked = false; const boxes = $('#containers-on'); if (boxes) boxes.checked = false; } saveLayout(); restyleAll(); runLayout({ full: true }); };
  $('#relayout').onclick = () => runLayout({ full: true });
  $('#view-tree').onclick = () => { if (S.linkedView === 'tree') renderLinkedView(''); else showDataTree(); };
  $('#view-table').onclick = () => renderLinkedView(S.linkedView === 'table' ? '' : 'table');
  bindMatrixView();
  bindProjectionView(projectionApi());
  bindFlowView(flowApi());
  bindSupernodes(supernodeApi());
  bindContainers(containerUiApi());
  bindSwimLanes(swimLaneApi());
  bindRowSummaries(rowSummaryApi());
  bindViewExports();
  bindTemporal(temporalApi());
  bindTemporalMetrics(temporalApi());
  for (const k of ['incremental', 'animate']) { $('#' + k).checked = !!S.layout[k]; $('#' + k).onchange = e => { S.layout[k] = e.target.checked; saveLayout(); }; }
  $('#layout-seed').value = S.layout.seed ?? 1234; $('#layout-seed').onchange = e => { S.layout.seed = Number(e.target.value) || 1; saveLayout(); runLayout({ full: true }); if (S.projectionOpen) renderProjectionView(projectionApi()); };
  $('#layout-time').value = S.layout.timeProperty || ''; $('#layout-time').onchange = e => { S.layout.timeProperty = e.target.value.trim() || null; saveLayout(); if (S.layout.kind === 'timeline') runLayout({ full: true }); };
  $('#layout-group').value = S.layout.groupBy || ''; $('#layout-group').onchange = e => { S.layout.groupBy = e.target.value.trim() || null; saveLayout(); if (S.layout.kind === 'community') runLayout({ full: true }); };
  $('#spacing').value = S.layout.spacing; $('#spacing').oninput = e => { S.layout.spacing = Number(e.target.value); saveLayout(); };
  $('#orientation').value = S.layout.orientation; $('#orientation').onchange = e => { S.layout.orientation = e.target.value; saveLayout(); restyleAll(); if (S.layout.kind === 'hierarchy') runLayout({ full: true }); };
  if ($('#edge-routing')) { $('#edge-routing').value = S.layout.routing || 'auto'; $('#edge-routing').onchange = e => { S.layout.routing = e.target.value; saveLayout(); restyleAll(); }; }
  if ($('#nested-layout')) {
    $('#nested-layout').checked = !!S.layout.nested;
    $('#nested-layout').onchange = e => { S.layout.nested = e.target.checked; saveLayout(); runLayout({ full: true }); };
  }
  if ($('#nested-child')) $('#nested-child').onchange = e => { S.layout.nestedChild = e.target.value; saveLayout(); if (S.layout.nested) runLayout({ full: true }); };
  if ($('#nested-container')) $('#nested-container').onchange = e => { S.layout.nestedContainer = e.target.value; saveLayout(); if (S.layout.nested) runLayout({ full: true }); };
  $('#roots-from-selection').onclick = () => { S.layout.roots = [...S.selected]; saveLayout(); toast(`Roots: ${S.layout.roots.length ? S.layout.roots.join(', ') : 'auto'}`); if (['hierarchy', 'radial'].includes(S.layout.kind)) runLayout({ full: true }); };
  $('#theme').onclick = () => setTheme(S.theme === 'dark' ? 'light' : 'dark');
  $('#search').onkeydown = e => { if (e.key === 'Enter') (e.shiftKey ? searchGraph : searchView)(e.target.value); if (e.key === 'Escape') { e.target.value = ''; clearSelection(); } };
  $('#search-graph').onclick = () => searchGraph($('#search').value);
  $('#pin').onclick = () => { for (const id of S.selected) pin(id, true); toast(`Pinned ${S.selected.size}`); };
  $('#unpin').onclick = () => { for (const id of S.selected) pin(id, false); };
  $('#expand').onclick = () => S.selected.size && expand([...S.selected]);
  $('#more').onclick = () => moreCursor && expand(moreCursor.ids, moreCursor.cursor);
  $('#collapse').onclick = () => S.selected.size && collapse([...S.selected]);
  $('#path').onclick = findPath;
  $('#undo').onclick = undo;
  $('#legend').onclick = e => { const el = e.target.closest('.legend-item'); if (el) { e.preventDefault(); toggleType(el.dataset.type); } };
  $('#time').oninput = onTime; $('#live').onchange = e => { S.live = e.target.checked; if (S.live) { $('#time').value = 1000; onTime(); } refreshLayerChrome(); };
  $('#style-edit').onclick = () => { $('#style-dialog').showModal(); $('#style-json').value = JSON.stringify(S.styleConfig, null, 2); };
  $('#style-apply').onclick = e => { e.preventDefault(); let cfg; try { cfg = JSON.parse($('#style-json').value); } catch (err) { $('#style-warnings').textContent = 'Not valid JSON: ' + err.message; return; } applyStyleConfig(cfg); };
  $('#style-reset').onclick = async e => { e.preventDefault(); localStorage.removeItem('explore.style'); await loadStyle(); $('#style-json').value = JSON.stringify(S.styleConfig, null, 2); };
  $('#style-download').onclick = e => { e.preventDefault(); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(S.styleConfig, null, 2)], { type: 'application/json' })); a.download = `style-config.v${S.styleConfig.version}.json`; a.click(); };
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea')) return;
    if (e.key === 'Escape') clearSelection();
    if ((e.ctrlKey || e.metaKey) && e.key === 'a') { e.preventDefault(); selectAllVisible(); }
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo(); }
    if (e.key === '/') { e.preventDefault(); $('#search').focus(); }
  });
}
function saveLayout() { localStorage.setItem('explore.layout', JSON.stringify(S.layout)); }
function undo() {
  const u = S.undo.pop(); if (!u) return toast('Nothing to undo');
  if (u.kind === 'layout') { S.layout = u.layout; syncLayoutControls(); saveLayout(); restyleAll(); runLayout({ full: true }); }
  if (u.kind === 'filter') { S.hiddenTypes = u.hiddenTypes; applyVisibility(); }
  if (u.kind === 'collapse') { S.collapsed = u.collapsed; applyVisibility(); }
  if (u.kind === 'hidden') { S.manualHidden = u.hidden; applyVisibility(); }
  if (u.kind === 'neighborhood') { S.neighborhood = u.neighborhood; applyVisibility(); }
}

// ---------------------------------------------------------------- saved views + presenter mode (SPEC §19)
function captureState({ positions = false } = {}) {
  const cam = renderer.getCamera().getState();
  const st = {
    version: 1, layout: { ...S.layout },
    positions: positions ? Object.fromEntries(graph.filterNodes((n, a) => Number.isFinite(a.x)).map(n => [n, [+graph.getNodeAttribute(n, 'x').toFixed(3), +graph.getNodeAttribute(n, 'y').toFixed(3)]])) : null,
    filters: { hiddenTypes: [...S.hiddenTypes], hiddenLinkTypes: [...S.hiddenEdgeTypes], where: S.where, neighborhood: S.neighborhood, hideIsolated: S.hideIsolated, hiddenIds: [...(S.manualHidden || [])] },
    analysis: S.enc ? Object.fromEntries(Object.entries(S.enc).filter(([, e]) => e).map(([ch, e]) => [ch, { algo: e.request.algo, params: e.request.params, scope: e.request.scopeKind }])) : null,
    style: S.styleUrl ? { url: S.styleUrl } : { inline: S.styleConfig }, theme: S.theme,
    camera: { x: cam.x, y: cam.y, ratio: cam.ratio, angle: cam.angle || 0 },
    selection: [...S.selected], pinned: [...S.pinned],
    time: { live: S.live, cut: S.live ? null : Number($('#time').value) },
    processor: { size: S.pm.size, alerts: S.pm.alerts },
    map: captureMapBlock(layerSnapshot(), { mode: S.map.mode, camera: S.map.view ? S.map.view.getCamera() : S.map.camera || null }),
    nestedDrawing: captureNestedDrawing({
      containers: S.containers,
      swimLanes: S.swimLanes,
      forest: S.containers?.forest,
      laneBands: S.swimLaneBands,
      layoutLabels: S.styleConfig?.layoutLabels || S.layoutLabels || null,
    }),
  };
  if (S.currentView?.state?.presenter) st.presenter = S.currentView.state.presenter;
  return st;
}
function graphSpaceContainerBoxes() {
  if (!S.containers?.on || !S.containers.forest) return [];
  const visible = new Set(visibleExportIds());
  const members = {};
  graph.forEachNode((id, attr) => {
    if (!visible.has(id) || !Number.isFinite(attr.x) || !Number.isFinite(attr.y)) return;
    const item = attr.item || {};
    const block = nodeBlockBox({ id, x: attr.x, y: attr.y, label: item.label || attr.label || id, name: item.label || attr.label || id, type: item.type || attr.nodeType || '', fontSize: 13 });
    members[id] = { x: attr.x - block.w / 2, y: attr.y - block.h / 2, w: block.w, h: block.h };
  });
  return graphContainerBoxes(S.containers.forest, members, { collapsed: S.containers.collapsed, yUp: true })
    .filter(box => visible.has(box.id) || (S.containers.forest.childrenOf?.[box.id] || []).some(id => visible.has(id) || S.containers.collapsed.has(box.id)));
}
function nestedExportDrawing() {
  return exportDrawingPayload({
    containers: S.containers,
    swimLanes: S.swimLanes,
    forest: S.containers?.forest,
    laneBands: S.swimLanes?.bands || [],
    poolBands: S.swimLanes?.poolBands || [],
    containerBoxes: graphSpaceContainerBoxes(),
    layoutLabels: S.styleConfig?.layoutLabels || S.layoutLabels || null,
  });
}
function visibleExportIds() {
  return graph.filterNodes(n => {
    if (S.swimLaneHidden?.has(n) || S.supernodeHidden?.has(n)) return false;
    if (S.rowSummaryHidden?.has(n)) return false;
    if (S.containerHidden?.has(n) && !S.containers?.collapsed?.has(n)) return false;
    try { return !renderer.getNodeState(n).isHidden; } catch { return true; }
  });
}
function exportPositions(ids) {
  return Object.fromEntries(ids.map(id => [id, { x: graph.getNodeAttribute(id, 'x'), y: graph.getNodeAttribute(id, 'y') }]));
}
async function downloadViewExport(kind) {
  const ids = (kind === 'svg' || kind === 'png') ? visibleExportIds() : exportIdsForRowSummaries(kind, rowSummaryApi());
  const theme = document.documentElement.classList.contains('hc') ? 'contrast' : S.theme;
  const body = { ids, positions: exportPositions(ids), theme, title: S.currentView?.name || 'StreamGraph view', drawing: nestedExportDrawing() };
  const r = await fetch(`/api/explore/x/export/${kind}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Export failed');
  return r;
}
function bindViewExports() {
  const save = (name, blob) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); };
  const svgBtn = $('#x-svg');
  if (svgBtn && !svgBtn.dataset.nestedExport) {
    svgBtn.dataset.nestedExport = '1';
    svgBtn.onclick = async () => { try { save('streamgraph-view.svg', new Blob([await (await downloadViewExport('svg')).text()], { type: 'image/svg+xml' })); } catch (e) { toast(e.message); } };
  }
  const pngBtn = $('#x-png');
  if (pngBtn && !pngBtn.dataset.nestedExport) {
    pngBtn.dataset.nestedExport = '1';
    pngBtn.onclick = async () => {
      try {
        const svg = await (await downloadViewExport('svg')).text(), img = new Image();
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
        const c = document.createElement('canvas'); c.width = img.naturalWidth * 2; c.height = img.naturalHeight * 2;
        const g = c.getContext('2d'); g.scale(2, 2); g.drawImage(img, 0, 0);
        c.toBlob(b => save('streamgraph-view.png', b), 'image/png');
      } catch (e) { toast(e.message); }
    };
  }
  for (const [sel, kind, name, type] of [['#x-json', 'json', 'streamgraph-view.json', 'application/json'], ['#x-graphml', 'graphml', 'streamgraph-view.graphml', 'application/graphml+xml'], ['#x-csv', 'csv', 'streamgraph-view.csv', 'text/csv']]) {
    const btn = $(sel); if (!btn || btn.dataset.nestedExport) continue;
    btn.dataset.nestedExport = '1';
    btn.onclick = async () => { try { save(name, new Blob([await (await downloadViewExport(kind)).text()], { type })); } catch (e) { toast(e.message); } };
  }
}
function waitLayout(ms = 15000) { return new Promise(r => { const t = setTimeout(r, ms); layoutWaiters.push(() => { clearTimeout(t); r(); }); }); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
/** camera frame for a set of nodes (camera coordinates are sigma's normalised framed graph space) */
function fitCamera(ids, animate = true) {
  renderer.refresh();
  const pts = ids.map(id => renderer.getNodeDisplayData(id)).filter(d => d && Number.isFinite(d.x));
  if (!pts.length) return (animate ? renderer.getCamera().reset({ duration: 400 }) : renderer.getCamera().setState({ x: 0.5, y: 0.5, ratio: 1, angle: 0 }));
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (const d of pts) { x0 = Math.min(x0, d.x); x1 = Math.max(x1, d.x); y0 = Math.min(y0, d.y); y1 = Math.max(y1, d.y); }
  const st = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, ratio: Math.max(0.08, Math.min(1.35, Math.max(x1 - x0, y1 - y0) * 1.4)), angle: 0 };
  return animate ? renderer.getCamera().animate(st, { duration: 450 }) : renderer.getCamera().setState(st);
}
function fitNestedCamera(ids) {
  fitCamera(ids, false);
  const cam = renderer.getCamera().getState();
  if (cam.ratio > 1) renderer.getCamera().setState({ ...cam, ratio: 1 });
}

/** Place node and edge labels in viewport pixels so text stays readable and does not pile up. */
let labelPlanTimer = null;
function displayScale() {
  const a = renderer.framedGraphToViewport({ x: 0, y: 0 });
  const b = renderer.framedGraphToViewport({ x: 1, y: 0 });
  const c = renderer.framedGraphToViewport({ x: 0, y: 1 });
  return { sx: b.x - a.x || 1, sy: c.y - a.y || 1 };
}
/** Side of a block a point already sits on, or null when it is off the boundary. */
function blockSide(block, point, slack = 1.5) {
  if (!block || !point) return null;
  const inX = point.x >= block.x - slack && point.x <= block.x + block.w + slack;
  const inY = point.y >= block.y - slack && point.y <= block.y + block.h + slack;
  if (!inX || !inY) return null;
  const dist = [['n', Math.abs(point.y - block.y)], ['s', Math.abs(point.y - (block.y + block.h))], ['w', Math.abs(point.x - block.x)], ['e', Math.abs(point.x - (block.x + block.w))]];
  const [side, gap] = dist.sort((a, b) => a[1] - b[1])[0];
  return gap <= slack ? side : null;
}
function projectRoute(points, sourceBlock, targetBlock, scale, keepEnds = false, lane = 0, screenSpace = false) {
  const projected = screenSpace ? points.map(p => ({ ...p })) : points.map(p => renderer.framedGraphToViewport({ x: p.x / scale.sx, y: p.y / scale.sy }));
  if (projected.length < 2) return projected;
  const first = projected[0], last = projected[projected.length - 1];
  // A parallel lane keeps its sideways offset where the connector meets the block: the snap
  // re-derives the facing port, so the lane offset is restored as a slide along that side.
  const cdx = last.x - first.x, cdy = last.y - first.y;
  const laneSlide = (block, port) => portLaneSlide(block, port, cdx, cdy, lane);
  const startSide = keepEnds ? blockSide(sourceBlock, first) : null;
  if (startSide) projected[0] = { ...first, side: startSide };
  else {
    const start = laneSlide(sourceBlock, rectPort(sourceBlock, projected[1] || projected[0]));
    projected[0] = { ...first, x: start.x, y: start.y, side: start.side };
  }
  const endSide = keepEnds ? blockSide(targetBlock, last) : null;
  if (endSide) projected[projected.length - 1] = { ...last, side: endSide };
  else {
    const end = laneSlide(targetBlock, rectPort(targetBlock, projected[projected.length - 2] || projected[projected.length - 1]));
    projected[projected.length - 1] = { ...last, x: end.x, y: end.y, side: end.side };
  }
  if (projected.length > 2 && S.layout.kind !== 'circular') {
    if (Math.abs(projected[1].x - projected[0].x) < Math.abs(projected[1].y - projected[0].y)) projected[1] = { ...projected[1], x: projected[0].x };
    else projected[1] = { ...projected[1], y: projected[0].y };
    const n = projected.length;
    if (Math.abs(projected[n - 2].x - projected[n - 1].x) < Math.abs(projected[n - 2].y - projected[n - 1].y)) projected[n - 2] = { ...projected[n - 2], x: projected[n - 1].x };
    else projected[n - 2] = { ...projected[n - 2], y: projected[n - 1].y };
  }
  return projected;
}
function applyLabelPlan() {
  if (!renderer || !S.style || S.map.mode === 'map') { const cv = document.querySelector('#edge-label-layer'); if (cv) cv.getContext('2d')?.clearRect(0, 0, cv.width, cv.height); return; }
  const nodes = [], edges = [], connectors = [], routeNodes = [];
  if (S.layout.kind === 'embedding' || !S.routeScale) S.routeScale = displayScale();
  const scale = S.routeScale;
  const embedScale = S.layout.kind === 'embedding' ? embeddingViewScale() : 1;
  const host = document.querySelector('#canvas'), viewW = host?.clientWidth || 1, viewH = host?.clientHeight || 1;
  const visibleIds = graph.filterNodes(id => !renderer.getNodeState(id).isHidden);
  let visibleEdges = 0; graph.forEachEdge((e, _a, s, t) => { if (!renderer.getEdgeState(e).isHidden && !renderer.getNodeState(s).isHidden && !renderer.getNodeState(t).isHidden) visibleEdges++; });
  // LOD follows the loaded graph size so cluster aggregation cannot hide the fact that the graph is large.
  const lod = planDrawLod({ nodeCount: Math.max(visibleIds.length, graph.order), edgeCount: Math.max(visibleEdges, graph.size), cameraRatio: renderer.getCamera().ratio, moving: !!S.lodMoving, settings: { ...(S.style.settings || {}), layoutKind: S.layout.kind } });
  S.lod = lod;
  graph.forEachNode((id, a) => {
    if (renderer.getNodeState(id).isHidden) return;
    const d = renderer.getNodeDisplayData(id); if (!d) return;
    const p = renderer.framedGraphToViewport({ x: d.x, y: d.y });
    if (lod.viewportCull && !inViewport(p, viewW, viewH) && !S.selected.has(id) && S.hovered !== id) return;
    let fontSize = a.labelSize || 13;
    if (S.swimLanes?.on || S.layout.kind === 'hierarchy') {
      const viewScale = Math.abs(displayScale().sx) || 1;
      if (viewScale < 0.98) fontSize = Math.max(7, Math.round(fontSize * Math.max(0.42, Math.min(1, viewScale * 1.6))));
    }
    const node = { id, x: p.x, y: p.y, r: d.size || a.size || 6, label: a.label, name: a.label, type: a.nodeType || a.item?.type || '', fontSize, priority: (S.selected.has(id) || S.insightIds?.nodeIds?.includes(id) || S.motifIds?.nodeIds?.includes(id) ? 1000 : 0) + (S.hovered === id ? 800 : 0) + (a.size || 6) };
    node.block = nodeBlockBox(node, node.fontSize);
    nodes.push(node);
  });
  if (S.layout.kind === 'hierarchy') {
    const rows = [];
    for (const node of [...nodes].sort((a, b) => a.y - b.y)) {
      const row = rows.find(group => Math.abs(group[0].y - node.y) <= 8);
      if (row) row.push(node); else rows.push([node]);
    }
    for (const row of rows) {
      const font = rowFitFont(row, row[0]?.fontSize || 13, viewW);
      let width = 0;
      for (const node of row) {
        node.fontSize = font;
        node.block = nodeBlockBox(node, font);
        width += node.block.w + 6;
      }
      if (width > viewW && row.length) {
        const scale = Math.max(0.45, viewW / width);
        for (const node of row) {
          node.block = { ...node.block, x: node.x - (node.block.w * scale) / 2, w: node.block.w * scale };
        }
      }
    }
  }
  for (const node of nodes) {
    if (S.layout.kind === 'embedding') {
      const metrics = embeddingLabelMetrics(node.fontSize, node.block, embedScale);
      node.fontSize = metrics.fontSize;
      node.block = { x: node.x - metrics.w / 2, y: node.y - metrics.h / 2, w: metrics.w, h: metrics.h };
    }
    const d = renderer.getNodeDisplayData(node.id);
    if (!d) continue;
    const rx = d.x * scale.sx, ry = d.y * scale.sy;
    routeNodes.push({ id: node.id, x: rx, y: ry, block: { x: rx - node.block.w / 2, y: ry - node.block.h / 2, w: node.block.w, h: node.block.h } });
  }
  const byId = new Map(nodes.map(n => [n.id, n]));
  const routeById = new Map(routeNodes.map(n => [n.id, n]));
  // Links between the same pair of blocks get separate parallel lanes so they do not overlap.
  const parallelLanes = new Map();
  {
    const pairs = new Map();
    graph.forEachEdge((e, _a, s, t) => {
      if (s === t || renderer.getEdgeState(e).isHidden) return;
      const key = s < t ? `${s}\u0000${t}` : `${t}\u0000${s}`;
      if (!pairs.has(key)) pairs.set(key, []);
      pairs.get(key).push(e);
    });
    for (const group of pairs.values()) {
      if (group.length < 2) continue;
      group.forEach((e, i) => parallelLanes.set(e, { lane: i - (group.length - 1) / 2, rank: i }));
    }
  }
  const bundleInput = [];
  if (S.layout.kind === 'bundle') {
    graph.forEachEdge((e, a, s, t) => {
      if (renderer.getEdgeState(e).isHidden) return;
      if (s === t) return; // self-links loop off their block through the normal router instead of collapsing into the bundle
      const A = byId.get(s), B = byId.get(t); if (!A || !B) return;
      bundleInput.push({ id: e, x1: A.x, y1: A.y, x2: B.x, y2: B.y, group: a.item?.type || a.edgeType || s, lane: parallelLanes.get(e)?.lane ?? 0 });
    });
  }
  const bundled = S.layout.kind === 'bundle' ? bundledViewportPaths(bundleInput) : null;
  const nestedOn = !!S.layout.nested && !!S.containers?.on && !S.nestedWrong;
  let nestedForest = null, nestedBoxes = [];
  if (nestedOn) {
    refreshContainers(containerUiApi());
    nestedForest = S.containers.forest;
    nestedBoxes = containerMemberBoxes(containerUiApi(), routeNodes);
  }
  const obstacleBoxes = routingObstacles(lod, nestedOn, routeNodes);
  // Several self-links on one node each get their own loop off the block.
  const selfLoops = new Map();
  {
    const byNode = new Map();
    graph.forEachEdge((e, _a, s, t) => {
      if (s !== t || renderer.getEdgeState(e).isHidden) return;
      if (!byNode.has(s)) byNode.set(s, []);
      byNode.get(s).push(e);
    });
    for (const group of byNode.values()) {
      if (group.length < 2) continue;
      group.forEach((e, i) => selfLoops.set(e, { index: i, count: group.length }));
    }
  }
  const routeOptsFor = (a, s, t, RA, RB, e) => {
    const parallel = parallelLanes.get(e);
    const loop = selfLoops.get(e);
    const routeOpts = { routing: S.layout.routing || 'auto', layoutKind: S.layout.kind, orientation: S.layout.orientation, sourceRadius: Math.max(RA.block.w, RA.block.h) / 2, targetRadius: Math.max(RB.block.w, RB.block.h) / 2, sourceBox: RA.block, targetBox: RB.block, obstacles: obstacleBoxes, sourceId: s, targetId: t, edgeType: a.item?.type || a.edgeType || '', lane: parallel?.lane ?? 0, laneRank: parallel?.rank ?? 0, selfLoopIndex: loop?.index ?? 0, selfLoopCount: loop?.count ?? 1, center: S.layout.kind === 'circular' ? { x: routeNodes.reduce((sum, n) => sum + n.x, 0) / Math.max(1, routeNodes.length), y: routeNodes.reduce((sum, n) => sum + n.y, 0) / Math.max(1, routeNodes.length) } : null };
    if (nestedOn) {
      routeOpts.forest = nestedForest;
      routeOpts.boxes = nestedBoxes;
    }
    return routeOpts;
  };
  // Nested routes are planned as one batch so sibling edges on a shared container side get separate ports.
  const nestedRoutes = new Map();
  if (nestedOn) {
    const nestedRequests = [];
    graph.forEachEdge((e, a, s, t) => {
      if (!lod.drawConnectors || renderer.getEdgeState(e).isHidden || bundled?.get(e)) return;
      const A = byId.get(s), B = byId.get(t), RA = routeById.get(s), RB = routeById.get(t);
      if (!A || !B || !RA || !RB) return;
      nestedRequests.push({ id: e, source: { x: RA.x, y: RA.y }, target: { x: RB.x, y: RB.y }, options: routeOptsFor(a, s, t, RA, RB, e) });
    });
    const routedList = routeNestedEdges(nestedRequests, { boxes: nestedBoxes });
    nestedRequests.forEach((request, i) => nestedRoutes.set(request.id, routedList[i]));
  }
  graph.forEachEdge((e, a, s, t) => {
    if (!lod.drawConnectors) return;
    if (renderer.getEdgeState(e).isHidden) return;
    if (renderer.getNodeState(s).isHidden || renderer.getNodeState(t).isHidden) return;
    if (S.rowSummaryHidden?.has(s) || S.rowSummaryHidden?.has(t)) return;
    const A = byId.get(s), B = byId.get(t), RA = routeById.get(s), RB = routeById.get(t); if (!A || !B || !RA || !RB) return;
    let points = bundled?.get(e);
    if (!points) {
      const routeOpts = routeOptsFor(a, s, t, RA, RB, e);
      const batchRoute = nestedOn ? nestedRoutes.get(e) : null;
      // A self-link is a small local shape, so it routes in current screen pixels off the
      // block as drawn right now: world-space routes shrink with zoom and hide in the label.
      const selfRoute = s === t && !batchRoute;
      const from = selfRoute ? A : RA, to = selfRoute ? B : RB;
      const shapeOpts = selfRoute ? { ...routeOpts, sourceBox: A.block, targetBox: B.block, sourceRadius: Math.max(A.block.w, A.block.h) / 2, targetRadius: Math.max(B.block.w, B.block.h) / 2 } : routeOpts;
      const routed = batchRoute
        || (nestedOn ? routeNestedEdge({ x: from.x, y: from.y }, { x: to.x, y: to.y }, routeOpts) : routeEdge({ x: from.x, y: from.y }, { x: to.x, y: to.y }, shapeOpts));
      points = projectRoute(routed, A.block, B.block, scale, !!batchRoute || s === t, S.layout.kind === 'circular' ? 0 : (parallelLanes.get(e)?.lane ?? 0), selfRoute);
    }
    const st = renderer.getEdgeState(e);
    connectors.push({ id: e, points, color: a.color, dashed: !!a.dashed, arrow: a.head === 'arrow' || a.head === 'both', width: (a.size || 1) * (st.isHighlighted || st.isPath ? 2 : 1), highlight: !!(st.isHighlighted || st.isPath) });
    if (!a.label) return;
    edges.push({ id: e, x1: A.x, y1: A.y, x2: B.x, y2: B.y, points, label: a.label, fontSize: a.labelSize || 11 });
  });
  const forceNodes = [...S.selected, ...(S.insightIds?.nodeIds || []), ...(S.motifIds?.nodeIds || []), ...(S.hovered ? [S.hovered] : [])];
  const forceEdges = graph.filterEdges((e, _a, s, t) => {
    const st = renderer.getEdgeState(e);
    if (st.isHighlighted || st.isPath || e === S.hoveredEdge) return true;
    return !!(S.hovered && (s === S.hovered || t === S.hovered));
  });
  const routed = connectors.map(edge => ({ ...edge, source: graph.source(edge.id), target: graph.target(edge.id) }));
  // Crossing scans are O(edges^2). On a large graph LOD skips them so the first paint is not blocked.
  const avoid = lod.drawJumps ? crossingAvoidBoxes(routed, 9) : [];
  if (S.swimLanes?.on) {
    S.swimLaneBands = currentLaneBands(swimLaneApi());
    if (S.swimLanes.poolsOn) S.swimPoolBands = currentPoolBands(swimLaneApi());
    for (const band of [...(S.swimPoolBands || []), ...(S.swimLaneBands || [])]) {
      if (band?.headerRect) avoid.push(band.headerRect);
    }
  }
  if (containmentBoxesOn({ layoutKind: S.layout.kind, containersOn: S.containers?.on !== false, containersOptIn: S.containers?.hierarchyOptIn === true })) {
    const containerApi = containerUiApi();
    refreshContainers(containerApi);
    S.containerBoxes = containerMemberBoxes(containerApi, nodes);
    for (const box of S.containerBoxes) {
      if (box.headerRect) avoid.push(box.headerRect);
      else avoid.push({ x: box.x, y: box.y, w: box.w, h: Math.min(18, box.h) });
    }
  }
  const planNodes = nodes.filter(node => {
    if (!graph.hasNode(node.id)) return true;
    const item = graph.getNodeAttribute(node.id, 'item') || {};
    return !(item.laneSummary || item.poolSummary || isLaneSummary(node.id) || isPoolSummary(node.id));
  });
  const plan = planGraphLabels({ nodes: planNodes, edges, forceNodes, forceEdges, blocks: true, avoid });
  if (S.swimLanes?.on) {
    const shown = [];
    for (const [id, rec] of plan.edges) {
      if (rec?.show && rec.box) shown.push({ id, box: rec.box, priority: 1 });
    }
    const placed = deoverlapLayoutLabels(shown, avoid, { pad: 4, step: 14, limit: 40 });
    for (const [id, box] of placed) {
      const rec = plan.edges.get(id);
      if (!rec) continue;
      rec.box = box;
      const hitsHeader = avoid.some(header => rec.box.x < header.x + header.w && rec.box.x + rec.box.w > header.x && rec.box.y < header.y + header.h && rec.box.y + rec.box.h > header.y);
      const hitsLabel = [...placed.entries()].some(([otherId, other]) => otherId !== id && rec.box.x < other.x + other.w && rec.box.x + rec.box.w > other.x && rec.box.y < other.y + other.h && rec.box.y + rec.box.h > other.y);
      const paddedHit = (a, b) => a.x < b.x + b.w + 3 && a.x + a.w > b.x - 3 && a.y < b.y + b.h + 3 && a.y + a.h > b.y - 3;
      if (hitsHeader || hitsLabel || avoid.some(header => paddedHit(rec.box, header))) rec.show = false;
    }
  }
  if (S.layout.kind === 'embedding') {
    const byNode = new Map(nodes.map(n => [n.id, n]));
    for (const [id, rec] of plan.nodes) {
      const n = byNode.get(id); if (!n?.block) continue;
      rec.block = n.block; rec.box = n.block; rec.fontSize = n.fontSize;
    }
  }
  if (!lod.drawLabels) {
    for (const [id, rec] of plan.nodes) { if (!(S.selected.has(id) || S.hovered === id)) rec.show = false; }
    for (const rec of plan.edges.values()) rec.show = false;
  }
  graph.forEachNode(id => { const rec = plan.nodes.get(id); if (graph.hasNode(id)) graph.mergeNodeAttributes(id, { labelPlanShow: rec ? rec.show : false, labelPlanSize: rec?.fontSize || MIN_LABEL_PX, labelPlanPosition: rec?.position || 'right' }); });
  graph.forEachEdge(id => { const rec = plan.edges.get(id); graph.mergeEdgeAttributes(id, { labelPlanShow: rec ? rec.show : false, labelPlanSize: rec?.fontSize || MIN_LABEL_PX, labelPlanAngle: rec?.angle ?? edgeLabelAngle({}) }); });
  S.labelPlan = { nodes: plan.nodes.size, edgesShown: [...plan.edges.values()].filter(r => r.show).length, edges: plan.edges.size, nodeShown: [...plan.nodes.values()].filter(r => r.show).length };
  S.labelPlanDetail = plan;
  S.connectorPlan = lod.drawJumps ? insertCrossingHops(routed) : routed.map(edge => ({ ...edge, jumps: [] }));
  if (lod.drawJumps) aimJumpsAwayFromBlocks(S.connectorPlan, nodes);
  S.lodWork = lodWork(lod, { nodeCount: visibleIds.length, edgeCount: visibleEdges, visibleNodes: nodes.length, visibleEdges: connectors.length, forcedLabels: S.selected.size + (S.hovered ? 1 : 0) });
  document.body.dataset.lod = lod.large ? (lod.viewportCull ? 'large' : 'full') : 'full';
  S.crossingCounts = lod.drawJumps
    ? { ...countDrawnCrossings(routed), jumps: countCrossingJumps(S.connectorPlan), labelsOnCrossings: countLabelsOnCrossings(plan, S.connectorPlan) }
    : { crossings: 0, shallow: 0, overlaps: 0, sharedBuses: 0, jumps: 0, labelsOnCrossings: 0, skipped: true };
  renderer.refresh();
  drawEdgeLabelOverlay(plan, edges, nodes, S.connectorPlan);
}
function edgeLabelLayer() {
  let cv = document.querySelector('#edge-label-layer');
  if (cv) return cv;
  const host = document.querySelector('main');
  if (!host) return null;
  cv = document.createElement('canvas');
  cv.id = 'edge-label-layer';
  host.appendChild(cv);
  return cv;
}
function drawArrowHead(ctx, points, color) {
  if (!points || points.length < 2) return;
  const b = points[points.length - 1], a = points[points.length - 2];
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
  const ux = dx / L, uy = dy / L, px = -uy, py = ux;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(b.x, b.y);
  ctx.lineTo(b.x - ux * 8 + px * 3.5, b.y - uy * 8 + py * 3.5);
  ctx.lineTo(b.x - ux * 8 - px * 3.5, b.y - uy * 8 - py * 3.5);
  ctx.closePath();
  ctx.fill();
}

function drawConnector(ctx, edge, rounded) {
  const points = edge.points; if (!points || points.length < 2) return;
  const color = edge.highlight ? (S.style?.colors?.hover || '#D97706') : (edge.color || S.style?.colors?.link || '#7A869B');
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.15, edge.width || 1.15);
  ctx.lineJoin = 'miter';
  ctx.lineCap = 'butt';
  if (edge.dashed) ctx.setLineDash([7, 5]);
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  const jumps = edge.jumps || [];
  if (S.layout.kind === 'bundle' && points.length > 2) {
    for (let i = 1; i < points.length - 1; i++) {
      const cur = points[i], next = points[i + 1];
      ctx.quadraticCurveTo(cur.x, cur.y, (cur.x + next.x) / 2, (cur.y + next.y) / 2);
    }
    const last = points[points.length - 1];
    ctx.lineTo(last.x, last.y);
  } else if (S.layout.kind === 'circular' && points.length === 3) {
    ctx.quadraticCurveTo(points[1].x, points[1].y, points[2].x, points[2].y);
  } else if (rounded && points.length > 2) {
    for (let i = 1; i < points.length - 1; i++) {
      const prev = points[i - 1], cur = points[i], next = points[i + 1];
      const d1 = Math.hypot(cur.x - prev.x, cur.y - prev.y) || 1, d2 = Math.hypot(next.x - cur.x, next.y - cur.y) || 1;
      const r = Math.min(8, d1 / 2, d2 / 2);
      const p1 = { x: cur.x - (cur.x - prev.x) / d1 * r, y: cur.y - (cur.y - prev.y) / d1 * r };
      const p2 = { x: cur.x + (next.x - cur.x) / d2 * r, y: cur.y + (next.y - cur.y) / d2 * r };
      ctx.lineTo(p1.x, p1.y);
      ctx.quadraticCurveTo(cur.x, cur.y, p2.x, p2.y);
    }
    const last = points[points.length - 1];
    ctx.lineTo(last.x, last.y);
  } else {
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i];
      const local = jumps.filter(j => j.seg === i).sort((p, q) => Math.abs(p.x - a.x) - Math.abs(q.x - a.x));
      if (!local.length || Math.abs(a.y - b.y) > 1e-6) { ctx.lineTo(b.x, b.y); continue; }
      const dir = b.x >= a.x ? 1 : -1;
      for (const jump of local) {
        ctx.lineTo(jump.x - dir * jump.radius, jump.y);
        // Canvas y grows downward, so the upper semicircle is the counterclockwise arc.
        const up = jump.up !== false;
        if (dir > 0) ctx.arc(jump.x, jump.y, jump.radius, Math.PI, 0, up);
        else ctx.arc(jump.x, jump.y, jump.radius, 0, Math.PI, !up);
      }
      ctx.lineTo(b.x, b.y);
    }
  }
  ctx.stroke();
  if (edge.arrow) drawArrowHead(ctx, points, color);
  ctx.restore();
}

function drawEdgeLabelOverlay(plan, edges, nodes = [], connectors = []) {
  const cv = edgeLabelLayer(); if (!cv || !renderer) return;
  const host = document.querySelector('#canvas') || cv.parentElement, w = host.clientWidth, h = host.clientHeight, dpr = window.devicePixelRatio || 1;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px'; }
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  if (S.map.mode === 'map') return;
  if (S.layout.kind === 'hyperbolic' && renderer) {
    const origin = renderer.graphToViewport({ x: 0, y: 0 });
    const rim = renderer.graphToViewport({ x: 1, y: 0 });
    ctx.save();
    ctx.beginPath();
    ctx.arc(origin.x, origin.y, Math.hypot(rim.x - origin.x, rim.y - origin.y), 0, Math.PI * 2);
    ctx.strokeStyle = S.style?.colors?.muted || '#94A3B8';
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.restore();
  }
  const byId = new Map(edges.map(e => [e.id, e]));
  const nodeById = new Map(nodes.map(n => [n.id, n]));
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fg = S.style?.colors?.text || '#111827';
  const panel = S.style?.colors?.panel || '#FFFFFF';
  if (S.swimLanes?.on) {
    const theme = S.style?.theme || S.styleConfig?.theme || 'light';
    S.swimLaneBands = currentLaneBands(swimLaneApi());
    const collapsedPools = new Set(S.swimLanes.poolCollapsed || []);
    const visibleLanes = S.swimLanes.poolsOn
      ? S.swimLaneBands.filter(band => !collapsedPools.has(S.swimLanes.lanePool?.[band.key]))
      : S.swimLaneBands;
    if (S.swimLanes.poolsOn) {
      S.swimPoolBands = currentPoolBands(swimLaneApi());
      drawSwimPools(ctx, S.swimPoolBands, {
        text: fg,
        panel,
        orientation: S.swimLanes.orientation || 'horizontal',
        theme,
      });
    } else {
      S.swimPoolBands = [];
    }
    drawSwimLanes(ctx, visibleLanes, {
      text: fg,
      panel,
      muted: S.style?.colors?.muted || '#5B6475',
      orientation: S.swimLanes.orientation || 'horizontal',
      theme,
    });
  } else {
    S.swimLaneBands = [];
    S.swimPoolBands = [];
  }
  if (containmentBoxesOn({ layoutKind: S.layout.kind, containersOn: S.containers?.on !== false, containersOptIn: S.containers?.hierarchyOptIn === true })) {
    const containerApi = containerUiApi();
    refreshContainers(containerApi);
    S.containerBoxes = containerMemberBoxes(containerApi, nodes);
    drawContainerBoxes(ctx, S.containerBoxes, { text: fg, panel });
  } else {
    S.containerBoxes = [];
  }
  if (suggestedGroupingHullsOn({ layoutKind: S.layout.kind, communityGroups: S.communityGroups === true, groupingApplied: S.groupingApplied === true }) && S.communityResult?.values) {
    const members = [];
    for (const [id, rec] of plan.nodes) {
      const box = rec.block || rec.box; if (!box) continue;
      members.push({ id, x: box.x + box.w / 2, y: box.y + box.h / 2, w: box.w, h: box.h });
    }
    for (const group of communityBoxes(members, S.communityResult.values)) {
      const hull = group.hull?.length ? group.hull : [{ x: group.x, y: group.y }, { x: group.x + group.w, y: group.y }, { x: group.x + group.w, y: group.y + group.h }, { x: group.x, y: group.y + group.h }];
      ctx.beginPath();
      ctx.moveTo(hull[0].x, hull[0].y);
      for (let i = 1; i < hull.length; i++) ctx.lineTo(hull[i].x, hull[i].y);
      ctx.closePath();
      ctx.fillStyle = group.colour + '33';
      ctx.strokeStyle = group.colour;
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();
    }
  }
  if (overlayDrawsConnectors(S.layout.routing || 'auto', S.layout.kind) && S.lod?.drawConnectors !== false) {
    const rounded = resolveRouting(S.layout.routing || 'auto', S.layout.kind) === 'rounded';
    for (const edge of connectors) drawConnector(ctx, edge, rounded);
  }
  if (S.enc?.size) {
    const enc = S.enc.size;
    for (const [id, rec] of plan.nodes) {
      const box = rec.block || rec.box; if (!box || !graph.hasNode(id)) continue;
      const value = graph.getNodeAttribute(id, 'encSize');
      if (value == null) continue;
      const t = enc.max > enc.min ? (value - enc.min) / (enc.max - enc.min) : 0.5;
      const pad = 3 + 11 * Math.max(0, Math.min(1, t));
      ctx.save();
      ctx.strokeStyle = graph.getNodeAttribute(id, 'color') || '#64748B';
      ctx.lineWidth = 1.25 + 1.75 * Math.max(0, Math.min(1, t));
      ctx.strokeRect(box.x - pad, box.y - pad, box.w + pad * 2, box.h + pad * 2);
      ctx.restore();
    }
  }
  for (const [id, rec] of plan.nodes) {
    const n = nodeById.get(id); if (!n) continue;
    const item = graph.hasNode(id) ? (graph.getNodeAttribute(id, 'item') || {}) : {};
    if (item.laneSummary || item.poolSummary || isLaneSummary(id) || isPoolSummary(id)) continue;
    const box = rec.block || rec.box;
    const color = graph.hasNode(id) ? (graph.getNodeAttribute(id, 'color') || '#64748B') : '#64748B';
    const selected = S.selected.has(id);
    const opacity = graph.hasNode(id) ? graph.getNodeAttribute(id, 'encOpacity') : null;
    const border = graph.hasNode(id) ? graph.getNodeAttribute(id, 'encBorder') : null;
    ctx.save();
    ctx.globalAlpha = Number.isFinite(opacity) ? opacity : 1;
    ctx.fillStyle = panel;
    ctx.strokeStyle = selected ? (S.style?.colors?.select || '#D97706') : color;
    ctx.lineWidth = selected ? Math.max(2.5, border || 1.5) : (border || 1.5);
    ctx.fillRect(box.x, box.y, box.w, box.h);
    ctx.strokeRect(box.x + 0.5, box.y + 0.5, box.w - 1, box.h - 1);
    ctx.restore();
    if (!rec.show) continue;
    const name = nodeBlockName(n), type = nodeBlockType(n);
    ctx.save();
    ctx.globalAlpha = Number.isFinite(opacity) ? opacity : 1;
    ctx.fillStyle = fg;
    ctx.font = `${rec.fontSize}px system-ui, sans-serif`;
    const typeScale = S.layout.kind === 'embedding' ? embeddingViewScale() : 1;
    if (nodeBlockShowsType(n, S.layout.kind === 'embedding' ? 13 : rec.fontSize)) {
      ctx.fillText(name, box.x + box.w / 2, box.y + box.h / 2 - 6 * typeScale);
      ctx.fillStyle = S.style?.colors?.muted || '#5B6475';
      ctx.font = `${S.layout.kind === 'embedding' ? Math.max(1, 11 * typeScale) : Math.max(6, rec.fontSize - 1)}px system-ui, sans-serif`;
      ctx.fillText(type, box.x + box.w / 2, box.y + box.h / 2 + 8 * typeScale);
    } else {
      ctx.fillText(name, box.x + box.w / 2, box.y + box.h / 2);
    }
    ctx.restore();
  }
  if (suggestedGroupingHullsOn({ layoutKind: S.layout.kind, communityGroups: S.communityGroups === true, groupingApplied: S.groupingApplied === true }) && S.communityResult?.values) {
    const members = [];
    for (const [id, rec] of plan.nodes) {
      const box = rec.block || rec.box; if (!box) continue;
      members.push({ id, x: box.x + box.w / 2, y: box.y + box.h / 2, w: box.w, h: box.h });
    }
    for (const group of communityBoxes(members, S.communityResult.values)) {
      const caption = `${group.label} · ${group.count}`;
      const cx = group.hull?.length ? group.hull.reduce((sum, point) => sum + point.x, 0) / group.hull.length : group.x + group.w / 2;
      const cy = group.hull?.length ? group.hull.reduce((sum, point) => sum + point.y, 0) / group.hull.length : group.y + group.h / 2;
      ctx.font = 'bold 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const width = ctx.measureText(caption).width;
      ctx.fillStyle = S.style?.colors?.panel || '#FFFFFF';
      ctx.fillRect(cx - width / 2 - 5, cy - 9, width + 10, 18);
      ctx.strokeStyle = group.colour;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(cx - width / 2 - 4.5, cy - 8.5, width + 9, 17);
      ctx.fillStyle = group.colour;
      ctx.fillText(caption, cx, cy);
    }
  }
  for (const [id, rec] of plan.edges) {
    if (!rec.show) continue;
    const e = byId.get(id); if (!e) continue;
    const angle = rec.angle ?? edgeLabelAngle(e);
    const bg = S.style?.colors?.labelBg || 'rgba(255,255,255,0.88)';
    ctx.save();
    ctx.translate(rec.box.x + rec.box.w / 2, rec.box.y + rec.box.h / 2);
    ctx.rotate(angle);
    ctx.font = `${rec.fontSize}px system-ui, sans-serif`;
    ctx.fillStyle = bg;
    ctx.fillRect(-rec.box.w / 2 - 3, -rec.box.h / 2 - 2, rec.box.w + 6, rec.box.h + 4);
    ctx.fillStyle = fg;
    ctx.fillText(e.label, 0, 0);
    ctx.restore();
  }
}
function hyperbolicSnapshot() {
  const pos = new Map();
  graph.forEachNode((id, a) => { if (Number.isFinite(a.x) && Number.isFinite(a.y)) pos.set(id, { x: a.x, y: a.y }); });
  return pos;
}
function applyHyperbolicPositions(pos) {
  for (const [id, p] of pos) if (graph.hasNode(id)) graph.mergeNodeAttributes(id, { x: p.x, y: p.y, placed: true });
  renderer?.refresh();
  fitHyperbolicDisk();
  scheduleLabelPlan();
}
/** Pixels per embedding layout unit at the current camera zoom. */
function embeddingViewScale() {
  if (!renderer) return 1;
  const origin = renderer.graphToViewport({ x: 0, y: 0 });
  const unit = renderer.graphToViewport({ x: 100, y: 0 });
  return Math.abs(unit.x - origin.x) / 100 || 1;
}
/** Frame the whole embedding, including edge labels. Boxes and text follow the camera zoom. */
function fitEmbeddingCamera() {
  if (!renderer) return;
  renderer.refresh();
  const ids = graph.filterNodes(n => !renderer.getNodeState(n).isHidden);
  if (!ids.length) return;
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity, maxW = 0, maxH = 0;
  for (const id of ids) {
    const x = graph.getNodeAttribute(id, 'x'), y = graph.getNodeAttribute(id, 'y');
    const box = nodeBlockBox({ x: 0, y: 0, label: graph.getNodeAttribute(id, 'label'), name: graph.getNodeAttribute(id, 'label'), type: graph.getNodeAttribute(id, 'nodeType') || '', fontSize: 13 }, 13);
    maxW = Math.max(maxW, box.w); maxH = Math.max(maxH, box.h);
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  const canvas = renderer.getContainer().querySelector('canvas') || renderer.getContainer();
  const viewW = Math.max(1, canvas.clientWidth || canvas.width || 900);
  const viewH = Math.max(1, canvas.clientHeight || canvas.height || 700);
  const fitScale = embeddingFitScale({ x0, x1, y0, y1, maxW, maxH, viewW, viewH });
  const scale = embeddingViewScale();
  const cam = renderer.getCamera().getState();
  const mid = renderer.graphToViewport({ x: (x0 + x1) / 2, y: (y0 + y1) / 2 });
  const framed = renderer.viewportToFramedGraph(mid);
  renderer.getCamera().setState({ x: framed.x, y: framed.y, ratio: Math.max(0.02, cam.ratio * scale / fitScale), angle: 0 });
}
/** Keep the Poincaré disk framed after layout or a focus move. Node bounds alone can hide the centre. */
function fitHyperbolicDisk() {
  if (!renderer) return;
  renderer.refresh();
  const rim = [[1.08, 0], [-1.08, 0], [0, 1.08], [0, -1.08]].map(([x, y]) => renderer.viewportToFramedGraph(renderer.graphToViewport({ x, y })));
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const d of rim) { x0 = Math.min(x0, d.x); x1 = Math.max(x1, d.x); y0 = Math.min(y0, d.y); y1 = Math.max(y1, d.y); }
  renderer.getCamera().setState({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, ratio: Math.max(0.08, Math.max(x1 - x0, y1 - y0) * 1.2), angle: 0 });
}
function focusHyperbolicNode(id) {
  if (!graph.hasNode(id)) return;
  applyHyperbolicPositions(focusToCentre(hyperbolicSnapshot(), id));
}
function applyHyperbolicDrag(id) {
  const start = S.hyperDrag?.start;
  if (!start?.has(id)) return;
  const target = { x: graph.getNodeAttribute(id, 'x'), y: graph.getNodeAttribute(id, 'y') };
  applyHyperbolicPositions(moveFocus(start, id, target));
}
/** Move a dragged block off any block it landed on, so names stay readable after the drag. */
function separateDraggedNodes(ids) {
  if (!renderer || !ids?.length) return;
  const origin = renderer.framedGraphToViewport({ x: 0, y: 0 });
  const unit = renderer.framedGraphToViewport({ x: 1, y: 1 });
  const sx = unit.x - origin.x || 1, sy = unit.y - origin.y || 1;
  for (let iter = 0; iter < 8; iter++) {
    let moved = false;
    for (const id of ids) {
      if (!graph.hasNode(id)) continue;
      const d = renderer.getNodeDisplayData(id); if (!d) continue;
      const p = renderer.framedGraphToViewport({ x: d.x, y: d.y });
      const box = nodeBlockBox({ id, x: p.x, y: p.y, label: graph.getNodeAttribute(id, 'label'), name: graph.getNodeAttribute(id, 'label'), type: graph.getNodeAttribute(id, 'nodeType') || '', fontSize: graph.getNodeAttribute(id, 'labelSize') || 13 }, graph.getNodeAttribute(id, 'labelSize') || 13);
      let dx = 0, dy = 0;
      graph.forEachNode(other => {
        if (other === id || renderer.getNodeState(other).isHidden) return;
        const od = renderer.getNodeDisplayData(other); if (!od) return;
        const op = renderer.framedGraphToViewport({ x: od.x, y: od.y });
        const ob = nodeBlockBox({ id: other, x: op.x, y: op.y, label: graph.getNodeAttribute(other, 'label'), name: graph.getNodeAttribute(other, 'label'), type: graph.getNodeAttribute(other, 'nodeType') || '', fontSize: graph.getNodeAttribute(other, 'labelSize') || 13 }, graph.getNodeAttribute(other, 'labelSize') || 13);
        const overlapX = Math.min(box.x + box.w, ob.x + ob.w) - Math.max(box.x, ob.x);
        const overlapY = Math.min(box.y + box.h, ob.y + ob.h) - Math.max(box.y, ob.y);
        if (overlapX <= 2 || overlapY <= 2) return;
        if (overlapX < overlapY) dx += (p.x < op.x ? -1 : 1) * (overlapX + 8);
        else dy += (p.y < op.y ? -1 : 1) * (overlapY + 8);
        moved = true;
      });
      if (dx || dy) graph.mergeNodeAttributes(id, { x: graph.getNodeAttribute(id, 'x') + dx / sx, y: graph.getNodeAttribute(id, 'y') + dy / sy });
    }
    if (!moved) break;
    renderer.refresh();
  }
}
function aimJumpsAwayFromBlocks(routes, nodes) {
  for (const route of routes) {
    for (const jump of route.jumps || []) {
      const hits = up => nodes.some(n => {
        const box = n.block; if (!box) return false;
        const y0 = up ? jump.y - jump.radius : jump.y;
        const y1 = up ? jump.y : jump.y + jump.radius;
        return jump.x + jump.radius > box.x && jump.x - jump.radius < box.x + box.w && y1 > box.y && y0 < box.y + box.h;
      });
      jump.up = !hits(true) || hits(false);
    }
  }
}
function countLabelsOnCrossings(plan, routes) {
  const jumps = routes.flatMap(route => route.jumps || []);
  let n = 0;
  for (const rec of plan.edges.values()) {
    if (!rec.show) continue;
    const box = rec.box;
    if (jumps.some(jump => box.x < jump.x + jump.radius && box.x + box.w > jump.x - jump.radius && box.y < jump.y + jump.radius && box.y + box.h > jump.y - jump.radius)) n++;
  }
  for (const rec of plan.nodes.values()) {
    if (!rec.show) continue;
    const box = rec.block || rec.box;
    // A jump whose center is inside the block covers the name. A jump just outside the block does not.
    if (jumps.some(jump => jump.x > box.x && jump.x < box.x + box.w && jump.y > box.y && jump.y < box.y + box.h)) n++;
  }
  return n;
}
function scheduleLabelPlan() {
  if (labelPlanTimer) return;
  labelPlanTimer = setTimeout(() => { labelPlanTimer = null; applyLabelPlan(); }, 40);
}
async function runGpuLayoutExperiment() {
  const visible = graph.filterNodes(id => !renderer.getNodeState(id).isHidden);
  if (!visible.length) return { backend: 'none', nodes: 0 };
  if (visible.length > GPU_LAYOUT_MAX_NODES) { toast(`GPU layout experiment is capped at ${GPU_LAYOUT_MAX_NODES.toLocaleString()} visible nodes`); return { backend: 'skipped', nodes: visible.length }; }
  const vis = new Set(visible);
  const nodes = visible.map(id => { const a = graph.getNodeAttributes(id); return { id, x: a.x, y: a.y, pinned: S.pinned.has(id) }; });
  const links = []; graph.forEachEdge((e, _a, s, t) => { if (vis.has(s) && vis.has(t)) links.push({ source: s, target: t }); });
  const state = packLayoutGraph(nodes, links, { seed: S.layout.seed ?? 1 });
  const t0 = performance.now();
  let result;
  if (S.rnd.device) result = await runForceGpu(S.rnd.device, state, { spacing: S.layout.spacing });
  else { runForceCpu(state, { spacing: S.layout.spacing }); result = { backend: 'cpu', iterations: 40, note: 'WebGPU is unavailable; the same experiment ran on the CPU.' }; }
  const pos = positionsFromState(state);
  for (const [id, p] of pos) if (graph.hasNode(id) && !S.pinned.has(id)) graph.mergeNodeAttributes(id, { x: p.x, y: p.y, placed: true });
  renderer.refresh(); S.routeScale = null; applyLabelPlan();
  S.gpuLayout = { ...result, nodes: state.n, edges: state.e, ms: performance.now() - t0 };
  const el = $('#gpu-layout-status'); if (el) el.textContent = `${S.gpuLayout.backend} · ${state.n} nodes · ${Math.round(S.gpuLayout.ms)} ms`;
  setStatus('gpu-layout', `${S.gpuLayout.backend} ${Math.round(S.gpuLayout.ms)} ms`);
  return S.gpuLayout;
}
function bindGpuLayoutExperiment() {
  const btn = $('#gpu-layout-run'); if (!btn) return;
  btn.onclick = () => runGpuLayoutExperiment().catch(e => toast('GPU layout: ' + e.message));
}
async function applyViewState(st, { animate = true } = {}) {
  st = st || {};
  const themeChanged = st.theme && st.theme !== S.theme; if (themeChanged) { S.theme = st.theme; $('#theme').textContent = S.theme === 'dark' ? '☀ Light' : '☾ Dark'; }
  if (st.style?.url) { const cfg = await api(st.style.url); applyStyleConfig(cfg, false); S.styleUrl = st.style.url; }
  else if (st.style?.inline) { applyStyleConfig(st.style.inline, false); S.styleUrl = null; }
  else if (themeChanged) applyStyleConfig(S.styleConfig, false);
  const f = st.filters || {};
  S.hiddenTypes = new Set(f.hiddenTypes || []); S.hiddenEdgeTypes = new Set(f.hiddenLinkTypes || []);
  S.where = f.where || []; S.neighborhood = f.neighborhood || null; S.hideIsolated = !!f.hideIsolated;
  S.collapsed.clear(); S.pathIds = null;
  if (S.manualHidden) S.manualHidden = new Set(f.hiddenIds || []);
  if (S.core) { S.core.isolate = null; S.core.isolateLinks = null; }
  if (st.processor) { S.pm.size = st.processor.size !== false; S.pm.alerts = st.processor.alerts !== false; $('#pm-size').checked = S.pm.size; $('#pm-alerts').checked = S.pm.alerts; if (S.pm.enabled) graph.forEachNode(restyleNode); }
  for (const id of [...S.pinned]) if (graph.hasNode(id)) { S.pinned.delete(id); restyleNode(id); }
  for (const id of st.pinned || []) if (graph.hasNode(id)) { S.pinned.add(id); restyleNode(id); }
  if (st.time) { $('#time').value = st.time.live !== false || st.time.cut == null ? 1000 : Math.min(999, st.time.cut); onTime(); }
  if (st.layout) { S.layout = { ...DEFAULT_LAYOUT, ...st.layout }; syncLayoutControls(); }
  const layoutLabels = applyNestedDrawing(S, st.nestedDrawing || null);
  if (layoutLabels) {
    S.layoutLabels = layoutLabels;
    S.styleConfig = { ...(S.styleConfig || {}), layoutLabels };
    applyLayoutLabelOverrides({ layoutLabels });
  } else if (!st.nestedDrawing) {
    S.layoutLabels = null;
  }
  if ($('#containers-on')) $('#containers-on').checked = S.containers?.on !== false;
  refreshContainers(containerUiApi());
  syncSwimLaneControls(swimLaneApi());
  S.selected = new Set((st.selection || []).filter(id => graph.hasNode(id))); S.selectedLinks.clear();
  applyVisibility(); applyHighlight();
  await applyMapState(st.map, { animate });
  const pos = st.positions && Object.keys(st.positions).length ? st.positions : null;
  if (pos) { for (const [id, p] of Object.entries(pos)) if (graph.hasNode(id)) graph.mergeNodeAttributes(id, { x: p[0], y: p[1], placed: true }); anim = null; S.metrics.layoutDeferred = false; S.metrics.layoutDone = true; }
  else { const w = waitLayout(); runLayout({ full: true }); await w; if (S.layout.animate) await sleep((S.layout.durationMs || 400) + 60); }
  // Restore the saved camera before swim-lane layout so viewScale matches the
  // drawing that was saved; otherwise nested containers can sit against headers.
  if (st.camera && S.swimLanes?.on) renderer.getCamera().setState(st.camera);
  if (S.swimLanes?.on) applySwimLaneLayout(swimLaneApi(), { fit: false });
  else refreshContainers(containerUiApi());
  renderer.refresh();
  if (st.camera) { if (animate) await renderer.getCamera().animate(st.camera, { duration: 450 }); else renderer.getCamera().setState(st.camera); }
  else await fitCamera(st.fit === 'selection' && S.selected.size ? [...S.selected] : graph.filterNodes(n => !renderer.getNodeState(n).isHidden), animate);
  restyleAll(); updateLegend(); updateCounts();
  if (S.core) await applyAnalysis(st.analysis);
}
/** re-run the analysis encodings a saved view carries (SPEC §23.5.4) */
async function applyAnalysis(a) {
  const had = S.enc.size || S.enc.color || S.enc.edge || S.enc.opacity || S.enc.border; S.enc = { size: null, color: null, edge: null, opacity: null, border: null };
  const groups = new Map(); for (const [ch, x] of Object.entries(a || {})) { if (!x?.algo) continue; const k = JSON.stringify([x.algo, x.params || {}, x.scope || 'all']); if (!groups.has(k)) groups.set(k, { x, chs: [] }); groups.get(k).chs.push(ch); }
  for (const { x, chs } of groups.values()) await CL.runAlgo(x.algo, { params: x.params || {}, scopeKind: x.scope || 'all', channels: chs });
  if (had && !groups.size) { restyleAll(); CL.renderEncLegend(); }
}
function syncLayoutControls() {
  $('#layout-kind').value = S.layout.kind; $('#spacing').value = S.layout.spacing; $('#orientation').value = S.layout.orientation; if ($('#edge-routing')) $('#edge-routing').value = S.layout.routing || 'auto';
  if ($('#nested-layout')) $('#nested-layout').checked = !!S.layout.nested;
  if ($('#nested-child')) $('#nested-child').value = S.layout.nestedChild || 'hierarchy';
  if ($('#nested-container')) $('#nested-container').value = S.layout.nestedContainer || 'hierarchy';
  $('#incremental').checked = !!S.layout.incremental; $('#animate').checked = !!S.layout.animate;
  $('#layout-seed').value = S.layout.seed ?? 1234; $('#layout-time').value = S.layout.timeProperty || ''; $('#layout-group').value = S.layout.groupBy || '';
}
const views = { list: [], presentations: [] };
async function refreshViews() {
  const r = await api('/api/explore/views'); views.list = r.views; views.presentations = r.presentations;
  const sel = $('#view-list'), cur = S.currentView?.id;
  sel.innerHTML = r.views.map(v => `<option value="${esc(v.id)}" ${v.id === cur ? 'selected' : ''} title="${esc(v.description || '')}">${esc(v.name)}</option>`).join('');
  $('#views-empty').hidden = r.views.length > 0;
  return r;
}
async function loadView(id, { animate = true, updateUrl = true } = {}) {
  const v = await api(`/api/explore/views/${encodeURIComponent(id)}`);
  await applyViewState(v.state, { animate });
  S.currentView = v; // only once the view is applied, so readers of currentView never see the previous view's filters
  if (updateUrl && !S.presenting) { const u = new URL(location.href); u.searchParams.set('view', v.id); history.replaceState(null, '', u); }
  $('#view-list').value = v.id; $('#view-current').textContent = v.name;
  document.body.dataset.view = v.id;
  return v;
}
async function saveView(name, { description = '', positions = $('#view-positions').checked, id } = {}) {
  const r = await api('/api/explore/views', { id, name, description, state: captureState({ positions }) });
  S.currentView = r.view; await refreshViews(); $('#view-current').textContent = r.view.name; toast(`Saved view "${r.view.name}"`);
  return r.view;
}
async function updateView(id = S.currentView?.id) {
  if (!id) return toast('Load or save a view first');
  const r = await req('PUT', `/api/explore/views/${encodeURIComponent(id)}`, { state: captureState({ positions: $('#view-positions').checked }) });
  S.currentView = r.view; toast(`Updated "${r.view.name}"`); return r.view;
}
async function renameView(id, name) { const r = await req('PUT', `/api/explore/views/${encodeURIComponent(id)}`, { name }); await refreshViews(); if (S.currentView?.id === id) { S.currentView = r.view; $('#view-current').textContent = name; } return r.view; }
async function deleteView(id) { await req('DELETE', `/api/explore/views/${encodeURIComponent(id)}`); if (S.currentView?.id === id) { S.currentView = null; $('#view-current').textContent = ''; } await refreshViews(); }
const viewUrl = id => `${location.origin}/explore?view=${encodeURIComponent(id)}`;
async function req(method, path, body) { const r = await fetch(path, { method, headers: { 'content-type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) }); const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error(j.error || r.statusText); return j; }
function bindViews() {
  const pick = () => $('#view-list').value || null;
  $('#view-list').ondblclick = () => pick() && loadView(pick()).catch(e => toast(e.message));
  $('#view-load').onclick = () => pick() ? loadView(pick()).catch(e => toast(e.message)) : toast('Pick a view');
  $('#view-save').onclick = async () => { const name = prompt('Name for this view', S.currentView ? `${S.currentView.name} (copy)` : ''); if (name) await saveView(name).catch(e => toast(e.message)); };
  $('#view-update').onclick = () => updateView().catch(e => toast(e.message));
  $('#view-rename').onclick = async () => { const id = pick(); if (!id) return; const name = prompt('New name', views.list.find(v => v.id === id)?.name || ''); if (name) await renameView(id, name).catch(e => toast(e.message)); };
  $('#view-delete').onclick = async () => { const id = pick(); if (id && confirm(`Delete view "${views.list.find(v => v.id === id)?.name}"?`)) await deleteView(id).catch(e => toast(e.message)); };
  $('#view-link').onclick = async () => { const id = pick() || S.currentView?.id; if (!id) return toast('Pick a view'); const u = viewUrl(id); try { await navigator.clipboard.writeText(u); toast('Link copied: ' + u); } catch { prompt('Link to this view', u); } };
  $('#view-export').onclick = async () => { const b = await api('/api/explore/views-export'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(b, null, 2)], { type: 'application/json' })); a.download = 'explore-views.json'; a.click(); };
  $('#view-import').onclick = () => $('#view-import-file').click();
  $('#view-import-file').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const r = await api('/api/explore/views-import', { bundle: JSON.parse(await f.text()), mode: 'merge' }); await refreshViews(); toast(`Imported ${r.added.length} new, ${r.updated.length} updated`); } catch (err) { toast('Import failed: ' + err.message); } e.target.value = ''; };
  $('#present').onclick = () => (S.presenting ? exitPresenter() : enterPresenter());
  // presenter keys run first (capture) so Esc leaves presenter mode instead of clearing the selection
  document.addEventListener('keydown', e => {
    if (!S.presenting || e.target.matches('input, textarea, select')) return;
    const k = e.key; let handled = true;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') stepSlide(1); else if (k === 'ArrowLeft' || k === 'PageUp') stepSlide(-1);
    else if (k === 'Home') goSlide(0); else if (k === 'End') goSlide((S.present?.viewIds.length || 1) - 1); else if (k === 'Escape') exitPresenter(); else handled = false;
    if (handled) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
}
async function enterPresenter(deckId = params.get('deck')) {
  const r = await refreshViews();
  const deck = (deckId && r.presentations.find(p => p.id === deckId)) || r.presentations[0] || { id: 'all', name: 'All views', viewIds: r.views.map(v => v.id) };
  S.presenting = true; document.body.classList.add('presenting'); $('#present').textContent = 'Exit presenter';
  S.present = { deck, viewIds: deck.viewIds, i: -1 };
  renderer.setSetting?.('labelDensity', 0.35);
  renderer.resize?.(); renderer.refresh();
  const cur = S.currentView ? deck.viewIds.indexOf(S.currentView.id) : -1;
  if (deck.viewIds.length) await goSlide(cur >= 0 ? cur : 0); else renderPresenterOverlay();
  document.body.dataset.presenting = '1';
}
function exitPresenter() {
  S.presenting = false; document.body.classList.remove('presenting'); delete document.body.dataset.presenting; $('#present').textContent = 'Present';
  S.present = null; renderer.setSetting?.('labelDensity', 0.85); renderer.resize?.(); renderer.refresh();
  if (S.currentView) { const u = new URL(location.href); u.searchParams.delete('present'); u.searchParams.set('view', S.currentView.id); history.replaceState(null, '', u); }
}
let slideBusy = Promise.resolve();
function stepSlide(d) { if (!S.present) return; const n = S.present.viewIds.length; return goSlide(Math.max(0, Math.min(n - 1, S.present.i + d))); }
function goSlide(i) {
  return (slideBusy = slideBusy.then(async () => {
    if (!S.present || i === S.present.i || !S.present.viewIds[i]) return;
    S.present.i = i; await loadView(S.present.viewIds[i], { updateUrl: false }).catch(e => toast(e.message)); renderPresenterOverlay();
    document.body.dataset.slide = String(i);
  }));
}
/** presenter overlay: title, caption, slide counter and a clean legend (node types + link colours + symbol modifiers) */
function renderPresenterOverlay() {
  const v = S.currentView, pr = v?.state?.presenter || {};
  $('#present-title').textContent = pr.title || v?.name || S.styleConfig?.legend?.title || 'Explore';
  $('#present-caption').textContent = pr.caption || v?.description || '';
  $('#present-count').textContent = S.present ? `${S.present.i + 1} / ${S.present.viewIds.length}  ·  ← → to step · Esc to exit` : '';
  $('#present-legend').innerHTML = presenterLegendHtml();
}
function presenterLegendHtml() {
  const counts = new Map(); graph.forEachNode((n, a) => { if (isRowSummary(n) || a.item?.rowSummary || renderer.getNodeState(n).isHidden) return; counts.set(a.item?.type || a.type, (counts.get(a.item?.type || a.type) || 0) + 1); });
  const nodes = S.style.legend(counts);
  const sym = S.symbols?.legend?.(counts) || null;
  const nodeHtml = (sym?.types || nodes).map(e => `<div class="pl-item">${e.img ? `<img class="pl-sym" src="${e.img}" alt="">` : `<span class="glyph ${e.shape}" style="--c:${e.color}"></span>`}<span>${esc(e.type)}</span><span class="pl-c">${counts.get(e.type) ?? ''}</span></div>`).join('');
  const linkCounts = new Map(); graph.forEachEdge((e, a) => { if (!renderer.getEdgeState(e).isHidden) linkCounts.set(a.item.type, (linkCounts.get(a.item.type) || 0) + 1); });
  const links = linkLegend().filter(l => linkCounts.has(l.type));
  const linkHtml = links.map(l => `<div class="pl-item"><span class="pl-line${l.dash ? ' dashed' : ''}" style="--c:${l.color}"></span><span>${esc(l.label)}</span><span class="pl-c">${linkCounts.get(l.type).toLocaleString()}</span></div>`).join('');
  const modHtml = (sym?.modifiers || []).map(m => `<div class="pl-item"><img class="pl-sym" src="${m.img}" alt=""><span>${esc(m.label)}</span></div>`).join('');
  const credits = S.symbols?.credits?.() || '';
  return `${nodeHtml ? `<h3>${esc(S.styleConfig?.legend?.title || 'Types')}</h3>${nodeHtml}` : ''}${linkHtml ? `<h3>${esc(S.styleConfig?.legend?.linksTitle || 'Links')}</h3>${linkHtml}` : ''}${modHtml ? `<h3>Modifiers</h3>${modHtml}` : ''}${credits ? `<p class="pl-credit">${esc(credits)}</p>` : ''}`;
}
/** link legend: style config legend.links if given, else every link rule keyed by a single type with a colour */
function linkLegend() {
  const cfg = S.styleConfig || {}, labels = cfg.legend?.linkLabels || {};
  if (Array.isArray(cfg.legend?.links)) return cfg.legend.links.map(l => ({ type: l.type, label: l.label || l.type, color: S.style.linkStyle({ kind: 'link', type: l.type, properties: {} }).color, dash: false }));
  const out = [], seen = new Set();
  for (const r of cfg.rules || []) { const t = r.when?.type; if (r.when?.kind !== 'link' || typeof t !== 'string' || seen.has(t) || !r.apply?.color) continue; seen.add(t); const st = S.style.linkStyle({ kind: 'link', type: t, properties: {} }); out.push({ type: t, label: labels[t] || t, color: st.color, dash: st.dash !== 'solid' }); }
  return out;
}
// symbol legend + icon credits for presenter mode and the side legend (SPEC §20.6)
S.symbols = {
  img: desc => atlas.get(desc)?.dataUrl || null,
  legend(counts) {
    const sym = S.style.symbols; if (!sym) return null;
    const types = S.style.legend(counts).map(e => ({ ...e, img: e.symbol ? S.symbols.img(e.symbol) : null }));
    const modifiers = (S.styleConfig.symbols?.legend?.modifiers || []).map(m => ({ label: m.label, img: S.symbols.img(resolveSymbol({ id: '', properties: {} }, m.apply || {}, sym, m.fill || '#7A8599')) })).filter(m => m.label);
    return { types, modifiers };
  },
  credits() {
    const sym = S.style.symbols; if (!sym) return '';
    const used = new Set([sym.defaultSet]); for (const r of S.styleConfig.rules || []) { const g = r.apply?.glyph; if (typeof g === 'string' && g.includes('/')) used.add(g.slice(0, g.lastIndexOf('/'))); }
    return 'Icons: ' + [...used].filter(k => sym.sets[k]).map(k => `${sym.sets[k].name} (${sym.sets[k].license})${sym.sets[k].attribution ? ' — ' + sym.sets[k].attribution : ''}`).join(', ');
  },
};
async function initViews() {
  bindViews();
  await refreshViews().catch(e => console.warn('views', e));
  const id = params.get('view');
  if (id) await loadView(id, { animate: false }).catch(e => { toast(`View "${id}": ${e.message}`); if (S.metrics.layoutDeferred && initialLayoutPlan(S.map.mode).run) runLayout({ full: true }); });
  await applyInitialUrlLayers();
  if (params.get('present') === '1') await enterPresenter();
}

// expose for automated checks (tests / screenshots / benchmarks)
window.__explore = { graph, store, S, get renderer() { return renderer; }, get rendererInfo() { return { pref: S.rnd.pref, active: S.rnd.active, note: S.rnd.note, adapter: renderer?.info || null }; }, switchRenderer, runGpuLayoutExperiment, core: CL, applyVisibility, applyHighlight, searchView, searchGraph, expand, collapse, toggleType, setTheme, runLayout, applyStyleConfig, select, selectLink, selectNodes, clearSelection, neighborhood, findPath, pin, focusHyperbolicNode, setMatrixOpen, renderMatrixView, setProjectionOpen: open => projectionApi().setProjectionOpen(open), renderProjectionView: () => renderProjectionView(projectionApi()),
  setFlowOpen: open => setFlowOpen(flowApi(), open), renderFlowView: () => renderFlowView(flowApi()),
  startDiffusion: () => startDiffusion(flowApi()), resetDiffusion: () => resetDiffusion(flowApi()), setDiffusionStep: step => setDiffusionStep(flowApi(), step),
  groupSelection: ids => groupSelection(supernodeApi(), ids), expandSupernode: id => expandSupernode(supernodeApi(), id), expandSelectedSupernodes: () => expandSelectedSupernodes(supernodeApi()), collapseCommunity: id => collapseCommunity(supernodeApi(), id), renderCommunityList: () => renderCommunityList(supernodeApi()),
  refreshContainers: () => refreshContainers(containerUiApi()), collapseContainer: id => collapseContainer(containerUiApi(), id), expandContainer: id => expandContainer(containerUiApi(), id), containerBoxes: () => S.containerBoxes || [], containerForest: () => S.containers?.forest || null,
  setNestedLayout: on => { S.layout.nested = !!on; saveLayout(); if ($('#nested-layout')) $('#nested-layout').checked = !!on; runLayout({ full: true }); },
  setSwimLanes: on => { S.swimLanes.on = !!on; if ($('#swimlanes-on')) $('#swimlanes-on').checked = !!on; if (on) applySwimLaneLayout(swimLaneApi(), { fit: true }); applyVisibility(); syncSwimLaneControls(swimLaneApi()); },
  setSwimLaneOrientation: orientation => { S.swimLanes.orientation = orientation === 'vertical' ? 'vertical' : 'horizontal'; if ($('#swimlanes-orientation')) $('#swimlanes-orientation').value = S.swimLanes.orientation; if (S.swimLanes.on) applySwimLaneLayout(swimLaneApi(), { fit: true }); syncSwimLaneControls(swimLaneApi()); },
  setSwimLaneGroupBy: groupBy => { S.swimLanes.groupBy = groupBy || 'type'; S.swimLanes.order = []; if ($('#swimlanes-group')) $('#swimlanes-group').value = S.swimLanes.groupBy; if (S.swimLanes.on) applySwimLaneLayout(swimLaneApi(), { fit: true }); applyVisibility(); syncSwimLaneControls(swimLaneApi()); },
  collapseSwimLane: key => toggleLane(swimLaneApi(), key),
  swimLaneBands: () => S.swimLaneBands || [],
  setSwimPools: on => { S.swimLanes.poolsOn = !!on; S.swimLanes.on = on ? true : S.swimLanes.on; if ($('#swimlanes-on')) $('#swimlanes-on').checked = !!S.swimLanes.on; if ($('#swim-pools-on')) $('#swim-pools-on').checked = !!on; if (S.swimLanes.on) applySwimLaneLayout(swimLaneApi(), { fit: true }); applyVisibility(); syncSwimLaneControls(swimLaneApi()); },
  setSwimPoolBy: poolBy => { S.swimLanes.poolBy = poolBy || 'auto'; S.swimLanes.lanePool = {}; S.swimLanes.poolOrder = []; if ($('#swim-pool-by')) $('#swim-pool-by').value = S.swimLanes.poolBy; if (S.swimLanes.poolsOn) applySwimLaneLayout(swimLaneApi(), { fit: true }); syncSwimLaneControls(swimLaneApi()); },
  collapseSwimPool: key => togglePool(swimLaneApi(), key),
  swimPoolBands: () => S.swimPoolBands || [],
  layoutLabelGeometry: () => ({ lanes: S.swimLaneBands || [], pools: S.swimPoolBands || [], containers: S.containerBoxes || [] }),
  applyLayoutLabelOverrides,
  findInsights: () => findInsights(insightsApi()), selectInsight: key => selectInsight(insightsApi(), key),
  findMotifs: () => findVisibleMotifs(motifsApi()), selectMotif: id => selectMotif(motifsApi(), id),
  ask: question => runAsk(askApi(), question),
  refreshLayoutRecommend: () => refreshLayoutRecommend(layoutRecommendApi()),
  applyLayoutRecommend: rec => applyRecommendation(layoutRecommendApi(), rec),
  highlightMotifType: typeId => highlightMotifType(motifsApi(), typeId), stepMotif: delta => stepMotif(motifsApi(), delta),
  startPlayback: () => startPlayback(temporalApi()), stopPlayback: () => stopPlayback(temporalApi()), stepPlayback: () => stepPlayback(temporalApi()),
  setEventsOpen: open => setEventsOpen(temporalApi(), open), setHistoryOpen: open => setHistoryOpen(temporalApi(), open),
  findTemporalPath: (from, to, opts) => findTemporalPath(temporalApi(), from, to, opts),
  runTemporalCloseness: () => runTemporalCloseness(temporalApi()),
  runEvolvingCommunities: () => runEvolvingCommunities(temporalApi()),
  runBursts: () => runBursts(temporalApi()),
  captureState, applyViewState, loadView, saveView, updateView, renameView, deleteView, refreshViews, enterPresenter, exitPresenter, stepSlide, goSlide, viewUrl, views, fitCamera, nestedExportDrawing, downloadViewExport, get atlas() { return atlas; } };

async function pollProcessor() {
  try {
    const ids = []; graph.forEachNode(id => { if (ids.length < 20000) ids.push(id); });
    const r = await api('/api/explore/processor/metrics', { ids });
    const before = S.pm.metrics; S.pm.metrics = r.metrics; S.pm.polls++;
    const changed = new Set([...Object.keys(before), ...Object.keys(r.metrics)].filter(id => JSON.stringify(before[id]) !== JSON.stringify(r.metrics[id])));
    changed.forEach(restyleNode); if (changed.size) renderer?.refresh();
    const st = r.stats?.job || {};
    $('#pm-status').textContent = `Flink ${st.flinkVersion || ''} · ${st.status || '?'} · ${st.delivery || ''} · ${Object.keys(r.metrics).length} nodes · ${r.alerts.length} alerts`;
  } catch (e) { $('#pm-status').textContent = 'processor: ' + e.message; }
}
async function initProcessor() {
  const st = await api('/api/explore/processor').catch(() => ({ enabled: false }));
  if (!st.enabled) return;
  S.pm.enabled = true; $('#stream-metrics').hidden = false;
  for (const k of ['size', 'alerts']) $('#pm-' + k).onchange = e => { S.pm[k] = e.target.checked; graph.forEachNode(restyleNode); renderer?.refresh(); };
  await pollProcessor(); setInterval(pollProcessor, Number(params.get('pmEvery')) || 2000);
}
window.__explore.pm = S.pm;


// ---------------------------------------------------------------- entity resolution (SPEC §21)
// Toggle records / resolved entities, record-count badges, projected links in the entity view and a why-panel.
const ER_LINKS = new Set(['RESOLVES_TO', 'POSSIBLY_SAME']);
function erIndex() {
  const m = new Map();
  graph.forEachEdge((e, a, src, tgt) => { if (a.item?.type === 'RESOLVES_TO') m.set(src, tgt); });
  S.er.recEntity = m; S.er.dirty = false;
}
/** entity view: links between records are drawn between their entities (client-only, one per type + entity pair) */
function erProject() {
  for (const k of S.er.proj) if (graph.hasEdge(k)) graph.dropEdge(k);
  S.er.proj.clear();
  if (S.er.view !== 'entities') return;
  const agg = new Map();
  graph.forEachEdge((e, a, src, tgt) => {
    const it = a.item; if (!it || ER_LINKS.has(it.type) || a.projected) return;
    const ea = S.er.recEntity.get(src) || (graph.getNodeAttribute(src, 'item')?.type === 'Entity' ? src : null), eb = S.er.recEntity.get(tgt) || (graph.getNodeAttribute(tgt, 'item')?.type === 'Entity' ? tgt : null);
    if (!ea || !eb || ea === eb || (ea === src && eb === tgt)) return;
    const k = `proj:${it.type}:${ea}>${eb}`; const x = agg.get(k); if (x) x.n++; else agg.set(k, { ea, eb, type: it.type, n: 1 });
  });
  for (const [k, x] of agg) {
    if (!graph.hasNode(x.ea) || !graph.hasNode(x.eb)) continue;
    const item = { id: k, kind: 'link', type: x.type, fromId: x.ea, toId: x.eb, label: x.n > 1 ? `${x.type} ×${x.n}` : x.type, properties: { projected: true, records: x.n }, sources: [], version: 1 };
    graph.addEdgeWithKey(k, x.ea, x.eb, { item, projected: true }); S.er.proj.add(k); restyleEdge(k);
  }
}
function setErView(v) {
  S.er.view = v; if (S.er.dirty) erIndex();
  erProject(); applyVisibility(); renderer?.refresh();
  const u = new URL(location.href); if (v === 'all') u.searchParams.delete('er'); else u.searchParams.set('er', v); history.replaceState(null, '', u);
  for (const b of document.querySelectorAll('#er-view button')) b.classList.toggle('active', b.dataset.v === v);
  erStatus();
}
let erTimer = null;
function erAfterDelta(batch) {
  if (!batch.some(d => d.upserts?.some(u => ER_LINKS.has(u.type) || u.type === 'Entity') || d.removes?.length)) return;
  S.er.dirty = true;
  if (erTimer) return;
  erTimer = setTimeout(() => { erTimer = null; erIndex(); if (S.er.view === 'entities') erProject(); if (S.er.view !== 'all') applyVisibility(); erStatus(); }, 300);
}
function erStatus() {
  let ents = 0, multi = 0, ps = 0; graph.forEachNode((id, a) => { if (a.item?.type === 'Entity') { ents++; if (a.item.properties?.recordCount > 1) multi++; } });
  graph.forEachEdge((e, a) => { if (a.item?.type === 'POSSIBLY_SAME') ps++; });
  $('#er-status').textContent = `${S.er.recEntity.size} records → ${ents} entities (${multi} with 2+ records) · ${ps} possible matches${S.er.engine ? ' · ' + S.er.engine : ''}`;
}
const pct = x => (x == null ? '–' : `${(x * 100).toFixed(x >= 0.9995 ? 0 : 1)}%`);
function whyBars(features, { values = true } = {}) {
  if (!features?.length) return '<p class="muted small">No comparable features.</p>';
  const max = Math.max(1, ...features.map(f => Math.abs(f.weight)));
  return `<table class="er-why">${features.map(f => `<tr title="${esc(f.level || '')}"><th>${esc(f.property)}</th><td class="er-bar"><span class="${f.weight >= 0 ? 'pos' : 'neg'}" style="width:${Math.round(Math.abs(f.weight) / max * 100)}%"></span></td><td class="num">${f.weight >= 0 ? '+' : ''}${Number(f.weight).toFixed(1)}</td></tr>
    ${values && (f.a != null || f.b != null) ? `<tr class="er-vals"><td></td><td colspan="2">${esc(f.a ?? '∅')} <span class="muted">vs</span> ${esc(f.b ?? '∅')}<br><span class="muted">${esc(f.level || '')}</span></td></tr>` : ''}`).join('')}</table>`;
}
async function erDetails() {
  if (!S.er.enabled) return;
  const tok = ++S.er.token, ids = [...S.selected].filter(id => graph.hasNode(id));
  const box = document.createElement('div'); box.id = 'er-panel'; box.className = 'er-panel';
  const put = html => { if (tok !== S.er.token) return; document.querySelector('#er-panel')?.remove(); box.innerHTML = html; $('#details').append(box); };
  try {
    if (ids.length === 2) {
      const w = await api(`/api/explore/er/why?a=${encodeURIComponent(ids[0])}&b=${encodeURIComponent(ids[1])}`);
      return put(`<h3>Why: ${esc(w.decision)}</h3><p class="small">score <b>${pct(w.score)}</b> · match ≥ ${w.threshold} · possible ≥ ${w.maybeThreshold}<br>${esc(w.matchKey || '')} · ${w.sameEntity ? 'same entity' + (w.viaChain ? ' (through other records)' : '') : 'different entities'} · ${esc(w.engine || '')}</p>
        ${whyBars(w.features)}<p class="muted small">Weights are log2 Bayes factors: prior ${Number(w.prior || 0).toFixed(1)} + Σ weights = ${Number(w.matchWeight).toFixed(1)}.</p>`);
    }
    if (ids.length !== 1) return;
    const it = graph.getNodeAttribute(ids[0], 'item');
    if (it.type !== 'Entity' && !S.er.recEntity.has(ids[0])) return;
    const r = await api(`/api/explore/er/entity?id=${encodeURIComponent(ids[0])}`);
    const recs = r.records.map(x => `<tr class="er-rec" data-id="${esc(x.id)}"><td>${esc(x.dataSource)}</td><td>${esc(x.recordId)}</td><td>${esc(x.label)}</td><td class="num">${x.matchedWith ? pct(x.score) : '–'}</td><td class="small">${esc(x.matchKey || '')}</td></tr>`).join('');
    const ps = r.possible.map(p => `<li><a href="#" data-goto="${esc(p.entityId)}">${esc(p.label || p.entityId)}</a> ${pct(p.score)} <span class="muted small">${esc(p.matchKey || '')}</span></li>`).join('');
    let mine = '';
    if (it.type !== 'Entity') { const w = await api(`/api/explore/er/why?a=${encodeURIComponent(ids[0])}`).catch(() => null); if (w && w.features) mine = `<h4>Why this record is in the entity</h4><p class="small">matched with ${esc(w.b || '–')} at <b>${pct(w.score)}</b> ${esc(w.matchKey || '')}</p>${whyBars(w.features)}`; }
    put(`<h3>Resolved entity</h3><p class="small"><a href="#" data-goto="${esc(r.entity.id)}">${esc(r.entity.label)}</a> · ${esc(r.entity.entityType)} · <b>${r.entity.recordCount}</b> record${r.entity.recordCount === 1 ? '' : 's'} from ${r.entity.dataSources.map(esc).join(', ')}</p>
      ${mine}<h4>Records</h4><table class="er-recs"><tr><th>source</th><th>record</th><th>name</th><th>score</th><th>key</th></tr>${recs}</table>
      ${ps ? `<h4>Possible matches</h4><ul class="er-ps">${ps}</ul>` : ''}
      ${r.history?.length ? `<h4>History</h4><ul class="small">${r.history.map(h => `<li>${esc(h.at.slice(11, 19))} ${esc(h.kind)}${h.absorbed ? ' ← ' + h.absorbed.length : ''}${h.splitOff ? ' → ' + h.splitOff.length + ' split off' : ''}</li>`).join('')}</ul>` : ''}
      <p class="muted small">Shift-click two records, then see why they match.</p>`);
    for (const a of box.querySelectorAll('[data-goto]')) a.onclick = ev => { ev.preventDefault(); const id = a.dataset.goto; if (graph.hasNode(id)) { select(id); focusNode(id); } };
    for (const tr of box.querySelectorAll('.er-rec')) tr.onclick = () => { const id = tr.dataset.id; if (graph.hasNode(id)) { if (S.er.view === 'entities') setErView('all'); select(id); focusNode(id); } };
  } catch (e) { put(`<p class="muted small">entity resolution: ${esc(e.message)}</p>`); }
}
async function initEr() {
  const st = await api('/api/explore/er/stats').catch(() => null);
  if (!st?.enabled) return;
  S.er.enabled = true; S.er.engine = st.engine; $('#er-section').hidden = false;
  for (const b of document.querySelectorAll('#er-view button')) b.onclick = () => setErView(b.dataset.v);
  $('#er-possible').onchange = e => { S.er.possible = e.target.checked; applyVisibility(); renderer?.refresh(); };
  erIndex(); setErView(S.er.view);
}
window.__explore.setErView = setErView; window.__explore.erDetails = erDetails;

// ---------------------------------------------------------------- map viewer + geo grids (SPEC §22)
const MAP_COLORS = { dark: { ocean: '#0f1722', land: '#1f2a37', border: '#3a4a5e', grid0: '#3b82f6', grid1: '#22d3ee', grid2: '#fde047', heat0: '#7c2d12', heat1: '#f97316', heat2: '#fef08a', gridLine: 'rgba(255,255,255,0.35)', select: '#ff3ea5' },
  light: { ocean: '#dbe7f3', land: '#f6f4ef', border: '#a9b4c2', grid0: '#93c5fd', grid1: '#2563eb', grid2: '#1e1b4b', heat0: '#fed7aa', heat1: '#f97316', heat2: '#7f1d1d', gridLine: 'rgba(0,0,0,0.35)', select: '#d6007a' } };
function geoCached(id, it) { const c = S.map.geo.get(id); if (c && c.v === it.version && c.it === it) return c.g; const g = geoOf(it); S.map.geo.set(id, { v: it.version, it, g }); return g; }
function geoNodesVisible() {
  const out = []; graph.forEachNode((id, a) => { if (renderer.getNodeState(id).isHidden) return; const g = geoCached(id, a.item); if (g) out.push({ id, lat: g.lat, lon: g.lon }); }); return out;
}
let lastMapSync = 0;
function mapSync() {
  const now = performance.now(); if (now - lastMapSync < 200) return; lastMapSync = now;
  S.map.dirty = false;
  const nodes = [], pos = new Map(), k = Math.max(0.45, sizeScaleFor(graph.order));
  graph.forEachNode((id, a) => {
    if (renderer.getNodeState(id).isHidden) return; const g = geoCached(id, a.item); if (!g) return; pos.set(id, g);
    nodes.push({ id, lat: g.lat, lon: g.lon, color: a.color, border: a.borderColor, size: Math.max(2.5, Math.min(16, (a.size || 6) * 0.75 * k)), sym: a.symbol ? a.symId : null, label: a.label || id });
  });
  const links = [];
  if (S.map.links) graph.forEachEdge((e, a, s, t) => { if (links.length >= 30000 || renderer.getEdgeState(e).isHidden) return; const gs = pos.get(s), gt = pos.get(t); if (gs && gt && s !== t) links.push({ id: e, a: gs, b: gt, color: a.color, width: Math.max(0.6, Math.min(4, a.size || 1)), dashed: !!a.dashed }); });
  S.map.view.showLinks = S.map.links; S.map.view.setData(nodes, links);
  mapHighlight(); mapStatus();
  syncConvergence();
}
function mapHighlight() {
  S.map.hlDirty = false; if (!S.map.view) return;
  const h = S.hlSets || { nodes: new Set(), edges: new Set() };
  S.map.view.setHighlight({ selected: new Set(S.selected), nodes: h.nodes, links: h.edges, any: h.nodes.size > 0 || S.selected.size > 0 });
  // selection sync graph -> map: a single node selected (e.g. in the graph pane) that is off-screen on the map is panned into view
  const key = [...S.selected].join('\n');
  if (key !== S.map.lastSel) {
    S.map.lastSel = key;
    if (S.selected.size === 1 && performance.now() > (S.map.noRevealUntil || 0)) {
      const id0 = [...S.selected][0], g = graph.hasNode(id0) && geoCached(id0, graph.getNodeAttribute(id0, 'item')), m = S.map.view.map;
      if (g && m && !m.getBounds().contains([g.lon, g.lat])) m.easeTo({ center: [g.lon, g.lat], duration: 600 });
    }
  }
}
function mapStatus() {
  const st = S.map.view?.stats(); if (!st) return;
  $('#map-status').textContent = `${st.points.toLocaleString()} on map · ${st.links.toLocaleString()} links${st.grid.kind !== 'none' ? ` · ${st.cells.toLocaleString()} ${st.grid.kind.toUpperCase()} cells` : ''} · basemap ${st.basemap}${st.fellBack ? ' (online style unreachable)' : ''}`;
  refreshLayerChrome();
}
function ensureMapCss() {
  let link = document.querySelector('link[data-map-css]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = '/explore/vendor/maplibre/maplibre-gl.css';
    link.dataset.mapCss = '1';
    document.head.append(link);
  }
  if (link.sheet) return Promise.resolve();
  return new Promise((resolve, reject) => {
    link.addEventListener('load', () => resolve(), { once: true });
    link.addEventListener('error', () => reject(new Error('map stylesheet failed')), { once: true });
  });
}
async function ensureMap() {
  if (S.map.view) return S.map.view;
  return (S.map.loading ||= (async () => {
    await ensureMapCss();
    S.map.config ||= await api('/api/explore/geo/config');
    const mapUrl = '/explore/map.js'; const { createMap } = await import(/* @vite-ignore */ mapUrl);
    const v = await createMap({ container: $('#map'), config: S.map.config, basemap: params.get('basemap') || S.map.basemap || S.map.config.basemap, projection: S.map.projection, webgl: S.map.webgl !== false, colors: MAP_COLORS[S.theme] || MAP_COLORS.dark,
      symbolUrl: key => { const c = atlas.cache.get(key); return c?.ready ? c.dataUrl : null; },
      onSelect: (id, add) => (id ? select(id, add) : clearSelection()),
      onCellSelect: (ids, add, cell) => { if (!add) S.selected.clear(); for (const id of ids) if (graph.hasNode(id)) S.selected.add(id); S.pathIds = null; applyHighlight(); $('#map-cell').textContent = `${cell.kind.toUpperCase()} ${cell.cell}: ${cell.count} node${cell.count === 1 ? '' : 's'} selected`; },
      onNotice: message => { S.map.projection = 'flat'; syncProjButtons(); const box = $('#layers-notice'); if (!box) return; $('#layers-notice-text').textContent = message; box.hidden = false; syncLayerQuery(); },
      onOsint: item => showOsintCard(item),
      onConvergence: cell => showConvergenceCard(cell),
    });
    v.onMove = () => { document.body.dataset.mapMoved = String(Date.now()); };
    v.uiWrong = !!S.core?.config?.scaleUiWrong; v.setClustering(S.map.cluster);
    S.map.view = v; v.setPoints(S.map.points); S.map.basemap = v.basemap; $('#map-basemap').value = params.get('basemap') || S.map.config.basemap;
    v.setGrid(S.map.grid); S.map.dirty = true; lastMapSync = 0; mapSync();
    if (!S.map.camera) v.fitTo(geoNodesVisible()); else v.setCamera(S.map.camera);
    document.body.dataset.mapReady = '1';
    repaintOsint();
    return v;
  })().catch(e => { S.map.loading = null; toast('Map failed to load: ' + e.message); throw e; }));
}
/** saved-view map state (SPEC §22.5 plus layers + projection). No map block = graph mode. URL overlay is a separate step on first load. */
async function applyMapState(m, { animate = false } = {}) {
  m = m || { mode: 'graph' }; S.map.noRevealUntil = performance.now() + 2000; // a restored camera wins over the reveal-selection pan
  const warnings = [];
  const resolved = resolveMapPersistence({ saved: m, url: {}, webgl: S.map.webgl !== false, warnings });
  S.map.layerWarnings = warnings;
  const prevBasemap = $('#map-basemap')?.value;
  adoptLayerFields(resolved);
  S.map.camera = m.camera || null;
  setGrid(resolved.grid.kind, resolved.grid.resolution);
  if (m.mode && m.mode !== 'graph') {
    await setMapMode(m.mode);
    if (resolved.basemap && resolved.basemap !== prevBasemap) { await S.map.view.setBasemap(resolved.basemap); S.map.basemap = S.map.view.basemap; }
    S.map.view.setProjectionMode(S.map.projection);
    lastMapSync = 0; mapSync();
    if (m.camera) S.map.view.setCamera(m.camera, animate); else S.map.view.fitTo(geoNodesVisible(), animate);
    if (animate) await sleep(500);
    if (S.map.heat) await pollHeat();
  } else await setMapMode('graph');
  refreshLayerChrome();
}
async function setMapMode(mode, { fit = false } = {}) {
  if (!['graph', 'map', 'split'].includes(mode)) mode = 'graph';
  S.map.mode = mode; document.body.dataset.mode = mode;
  if (mode !== 'map' && S.metrics.layoutDeferred && !S.metrics.layoutDone) runLayout({ full: true });
  if (S.scale) SC.refresh(); // auto aggregation is off while the map is shown (§24.1)
  for (const b of document.querySelectorAll('#view-mode button')) b.classList.toggle('on', b.dataset.m === mode);
  $('#map').hidden = mode === 'graph'; $('#map-section').hidden = mode === 'graph';
  renderer?.resize?.(); renderer?.refresh();
  if (mode !== 'graph') { const v = await ensureMap(); v.resize(); S.map.dirty = true; lastMapSync = 0; mapSync(); if (fit) v.fitTo(geoNodesVisible()); }
  applyLabelPlan();
}
function setGrid(kind, resolution) {
  S.map.grid = { kind, resolution: resolution ?? S.map.grid.resolution };
  const r = { h3: [0, 10], mgrs: [0, 4] }[kind];
  if (r) { S.map.grid.resolution = Math.max(r[0], Math.min(r[1], S.map.grid.resolution)); $('#map-res').min = r[0]; $('#map-res').max = r[1]; }
  $('#map-grid').value = kind; $('#map-res').value = S.map.grid.resolution; $('#map-res').disabled = kind === 'none';
  $('#map-res-label').textContent = kind === 'h3' ? `res ${S.map.grid.resolution}` : kind === 'mgrs' ? ['100 km', '10 km', '1 km', '100 m', '10 m'][S.map.grid.resolution] : '';
  $('#map-cell').textContent = '';
  S.map.view?.setGrid(S.map.grid); if (S.map.heat) pollHeat(); mapStatus();
}
async function pollHeat() {
  if (!S.map.heat || !S.map.view || S.map.grid.kind !== 'h3') { S.map.view?.setHeat(null, false); return; }
  try {
    const r = await api(`/api/explore/geo/grid?kind=h3&res=${S.map.config.streamGeoResolution ?? S.map.grid.resolution}&stream=1&limit=1`);
    const st = r.stream || {};
    if (!st.available) { $('#map-heat-status').textContent = st.reason || 'no stream heat'; S.map.view.setHeat(null, false); return; }
    S.map.heatData = st; S.map.view.setHeat({ kind: 'h3', resolution: st.resolution, counts: st.counts }, true);
    $('#map-heat-status').textContent = `Flink: ${Object.keys(st.counts).length} cells · ${st.events} events in the last ${st.windows} × ${Math.round(st.windowMs / 1000)} s windows (res ${st.resolution})`;
  } catch (e) { $('#map-heat-status').textContent = 'heat: ' + e.message; }
}
function bindMap() {
  for (const b of document.querySelectorAll('#view-mode button')) b.onclick = () => setMapMode(b.dataset.m, { fit: !S.map.view }).catch(() => {});
  $('#map-grid').onchange = e => { setGrid(e.target.value, e.target.value === 'h3' ? 3 : e.target.value === 'mgrs' ? 0 : undefined); syncLayerQuery(); };
  $('#map-res').oninput = e => { setGrid(S.map.grid.kind, Number(e.target.value)); syncLayerQuery(); };
  $('#map-points').onchange = e => { S.map.points = e.target.checked; S.map.view?.setPoints(S.map.points); syncLayerQuery(); refreshLayerChrome(); };
  $('#map-cluster').checked = !!S.map.cluster; $('#map-cluster').onchange = e => { S.map.cluster = e.target.checked; S.map.view?.setClustering(S.map.cluster); syncLayerQuery(); refreshLayerChrome(); };
  $('#map-links').onchange = e => { S.map.links = e.target.checked; S.map.dirty = true; lastMapSync = 0; syncLayerQuery(); refreshLayerChrome(); };
  $('#map-fit').onclick = () => S.map.view?.fitTo(S.selected.size ? [...S.selected].map(id => graph.hasNode(id) && geoCached(id, graph.getNodeAttribute(id, 'item'))).filter(Boolean) : geoNodesVisible(), true);
  $('#map-basemap').onchange = async e => { await ensureMap(); await S.map.view.setBasemap(e.target.value); S.map.basemap = e.target.value; S.map.dirty = true; lastMapSync = 0; mapSync(); mapStatus(); syncLayerQuery(); };
  $('#map-heat').onchange = e => { S.map.heat = e.target.checked; if (S.map.heat && S.map.grid.kind !== 'h3') setGrid('h3', S.map.config?.streamGeoResolution ?? 4); pollHeat(); syncLayerQuery(); refreshLayerChrome(); };
  const ports = $('#map-ports'); if (ports) ports.onchange = e => { S.map.ports = e.target.checked; syncLayerQuery(); refreshLayerChrome(); };
  setInterval(() => { if (S.map.heat) pollHeat(); }, Number(params.get('heatEvery')) || 2000);
}
function osintToggles() {
  const osint = {};
  for (const entry of LAYER_CATALOG) if (entry.origin === 'external' && entry.kind === 'toggle') osint[entry.id] = !!document.getElementById(entry.control)?.checked;
  return osint;
}
function layerSnapshot() {
  return { points: S.map.points !== false, links: S.map.links !== false, cluster: !!S.map.cluster, heat: !!S.map.heat, ports: !!S.map.ports, grid: { ...S.map.grid }, basemap: $('#map-basemap')?.value || S.map.basemap || 'auto', projection: S.map.projection === 'globe' ? 'globe' : 'flat', live: !!S.live, externalEnabled: S.map.externalEnabled !== false, osint: osintToggles(), osintStatus: S.map.osintStatus };
}
function layerOpts() { return { streamGeo: !!S.map.config?.streamGeo, portsLoaded: !!S.map.config?.portsDataset }; }
function adoptLayerFields(st) {
  S.map.links = st.links !== false; $('#map-links').checked = S.map.links;
  S.map.points = st.points !== false; $('#map-points').checked = S.map.points; S.map.view?.setPoints(S.map.points);
  S.map.heat = !!st.heat; $('#map-heat').checked = S.map.heat;
  S.map.cluster = !!st.cluster; $('#map-cluster').checked = S.map.cluster; S.map.view?.setClustering(S.map.cluster);
  S.map.ports = !!st.ports; if ($('#map-ports')) $('#map-ports').checked = S.map.ports;
  if (st.osint) { for (const [id, on] of Object.entries(st.osint)) { const entry = CATALOG_BY_ID.get(id); const box = entry && document.getElementById(entry.control); if (box) box.checked = !!on; } }
  if (st.basemap && $('#map-basemap')) { $('#map-basemap').value = st.basemap; S.map.basemap = st.basemap; }
  S.map.projection = st.projection === 'globe' ? 'globe' : 'flat';
  syncProjButtons();
  syncOsintLayers();
}
function syncProjButtons() {
  const globe = S.map.projection === 'globe';
  const flatBtn = $('#proj-flat'), globeBtn = $('#proj-globe');
  if (!flatBtn || !globeBtn) return;
  flatBtn.setAttribute('aria-pressed', globe ? 'false' : 'true');
  globeBtn.setAttribute('aria-pressed', globe ? 'true' : 'false');
  flatBtn.classList.toggle('on', !globe); globeBtn.classList.toggle('on', globe);
}
function syncLayerQuery() {
  if (S.presenting || !location?.href) return;
  const next = writeLayerUrl(location.href, layerSnapshot());
  if (next.pathname + next.search !== location.pathname + location.search) history.replaceState(null, '', next.pathname + next.search + next.hash);
}
function refreshLayerChrome() {
  const stats = S.map.view?.stats();
  const snap = layerSnapshot();
  const opts = layerOpts();
  for (const entry of LAYER_CATALOG) {
    const row = document.querySelector(`#layers-panel .layer-row[data-layer="${entry.id}"]`);
    if (row && row.dataset.available !== '0') {
      const deco = decorateRow(entry);
      row.dataset.search = deco.search; row.title = deco.title;
    }
    const fresh = document.querySelector(`[data-fresh="${entry.id}"]`);
    const count = document.querySelector(`[data-count="${entry.id}"]`);
    const status = entry.origin === 'external' ? S.map.osintStatus?.[entry.id] : null;
    const on = isLayerOn(entry, snap);
    const text = freshnessBadge(entry, { live: snap.live, on, enabled: S.map.externalEnabled !== false, fetchedAt: status?.fetchedAt ?? null, ttlMs: entry.refreshMs, stale: !!status?.stale, error: status?.error || null });
    if (fresh) { fresh.textContent = text || ''; fresh.hidden = !text; }
    if (row && status) {
      const extra = [];
      if (status.upstream) extra.push(`Upstream: ${status.upstream}`);
      if (status.fetchedAt) extra.push(`Last fetch: ${status.fetchedAt}`);
      if (status.error) extra.push(`Last error: ${status.error}`);
      if (extra.length) row.title = `${row.title.replace(/\.$/, '')}. ${extra.join('. ')}.`;
    }
    if (count) {
      const badge = entry.origin === 'external' ? countBadge({ entry, on, count: status?.count, truncated: !!status?.truncated }) : countBadge({ entry, on, count: drawnCount(entry, stats) });
      count.textContent = badge || ''; count.hidden = !badge;
    }
  }
  for (const id of ['streamgraph', 'public-osint', 'reference']) {
    const el = document.querySelector(`[data-oncount="${id}"]`);
    if (el) el.textContent = `${groupOnCount(id, snap, opts)} on`;
  }
}
function applyLayerSearch(query) {
  const q = String(query || '').trim().toLowerCase();
  for (const row of document.querySelectorAll('#layers-panel .layer-row')) {
    if (row.dataset.available === '0') { row.hidden = true; continue; }
    row.hidden = q ? !(row.dataset.search || row.textContent || '').toLowerCase().includes(q) : false;
  }
  for (const extra of document.querySelectorAll('#layers-panel [data-layer-extra]')) {
    const host = document.querySelector(`#layers-panel .layer-row[data-layer="${extra.dataset.layerExtra}"]`);
    extra.hidden = !host || host.hidden || host.dataset.available === '0';
  }
  for (const group of document.querySelectorAll('#layers-panel .layer-group')) {
    const rows = [...group.querySelectorAll('.layer-row')].filter(row => row.dataset.available !== '0');
    group.hidden = q ? !rows.some(row => !row.hidden) : false;
  }
}
function bindLayerChrome() {
  refreshLayerChrome();
  const search = $('#layers-search');
  if (search) search.oninput = () => applyLayerSearch(search.value);
  for (const header of document.querySelectorAll('#layers-panel .layer-group-h')) {
    header.onclick = () => {
      const open = header.getAttribute('aria-expanded') === 'true';
      header.setAttribute('aria-expanded', open ? 'false' : 'true');
      const panel = document.getElementById(header.getAttribute('aria-controls'));
      if (panel) panel.hidden = open;
    };
  }
  const flatBtn = $('#proj-flat'), globeBtn = $('#proj-globe');
  if (flatBtn) flatBtn.onclick = () => setProjectionChoice('flat');
  if (globeBtn) globeBtn.onclick = () => setProjectionChoice('globe');
  const dismiss = $('#layers-notice-dismiss');
  if (dismiss) dismiss.onclick = () => { $('#layers-notice').hidden = true; };
  if (globeBtn) {
    const sw = globeSwitch({ webgl: S.map.webgl !== false, projection: S.map.projection });
    globeBtn.disabled = sw.disabled;
    if (sw.disabled) globeBtn.title = sw.title;
  }
  for (const entry of LAYER_CATALOG) {
    if (entry.origin !== 'external' || entry.kind !== 'toggle') continue;
    const box = document.getElementById(entry.control);
    if (box) box.onchange = () => { syncLayerQuery(); syncOsintLayers(); };
  }
  const conv = $('#convergence-toggle');
  const convRes = $('#convergence-res');
  const convGraph = $('#convergence-graph');
  const onConv = () => { onConvergenceToggle().catch(() => {}); };
  if (conv) conv.onchange = onConv;
  if (convRes) convRes.onchange = onConv;
  if (convGraph) convGraph.onchange = onConv;
}
let osintToken = 0;
async function syncOsintLayers() {
  const token = ++osintToken;
  const note = $('#osint-disabled');
  if (S.map.externalEnabled === false) { if (note) note.hidden = false; syncConvergence(); return; }
  const toggled = osintToggles();
  for (const entry of LAYER_CATALOG) {
    if (entry.origin !== 'external' || entry.kind !== 'toggle') continue;
    if (!toggled[entry.id]) { S.map.view?.setOsint(entry.id, []); continue; }
    try {
      const res = await fetch(`/api/explore/osint/${entry.id}`);
      const body = await res.json();
      if (token !== osintToken) return;
      if (body.freshness === 'disabled' || body.error === 'disabled') {
        S.map.externalEnabled = false;
        if (note) { note.hidden = false; note.textContent = body.message || DISABLED_MESSAGE; }
        return;
      }
      S.map.osintStatus[entry.id] = body;
      if (S.map.view) S.map.view.setOsint(entry.id, filterOsintByTime(body.items || [], S.timeCut));
    } catch (err) {
      S.map.osintStatus[entry.id] = { freshness: 'error', error: err.message, count: 0, items: [], stale: false };
    }
  }
  renderOsintList();
  refreshLayerChrome();
  syncConvergence();
}
function repaintOsint() {
  const toggled = osintToggles();
  for (const entry of LAYER_CATALOG) {
    if (entry.origin !== 'external' || !toggled[entry.id]) continue;
    const body = S.map.osintStatus?.[entry.id];
    if (body && S.map.view) S.map.view.setOsint(entry.id, filterOsintByTime(body.items || [], S.timeCut));
  }
  renderOsintList();
  syncConvergence();
}
function osintFullItem(layerId, itemId) {
  return (S.map.osintStatus?.[layerId]?.items || []).find(item => item.itemId === itemId) || null;
}
function renderOsintList() {
  const host = $('#osint-list');
  if (!host) return;
  const model = listViewModel(S.map.osintStatus, { toggled: osintToggles(), timeCut: S.timeCut });
  if (!model.sections.length) { host.hidden = true; host.replaceChildren(); return; }
  host.hidden = false;
  renderOsintRows(host, {
    sections: model.sections.map(section => ({
      ...section,
      items: section.items.map(item => ({ ...item, full: osintFullItem(section.id, item.itemId) || { ...item, layerId: section.id } })),
    })),
    picked: S.osintPick,
    onToggle: (key, on) => { if (on) S.osintPick.add(key); else S.osintPick.delete(key); renderOsintList(); },
    onOpen: item => showOsintCard(item),
    onExtract: items => extractOsintItems(items),
    model: { state: modelState(), handlers: modelHandlers },
  });
}
function modelState() {
  const catalog = S.models.catalog || { models: [], defaults: { chat: null }, backupPolicy: 'ask-first', backupLabel: 'Ask first', view: { groups: [] } };
  return { ...catalog, activeName: S.models.activeName || catalog.defaults?.chat || null, exportOptIn: S.models.exportOptIn === true, settingsOpen: S.models.settingsOpen === true };
}
function currentModel() {
  const state = modelState();
  const name = state.activeName;
  for (const group of state.view?.groups || []) {
    const found = (group.models || []).find(model => model.name === name);
    if (found) return found;
  }
  return (state.models || []).find(model => model.name === name) || null;
}
function refreshModelChrome() {
  const strip = $('#osint-model-strip');
  if (strip) renderModelStrip(strip, modelState(), modelHandlers);
  const panel = $('#models-panel');
  if (panel && $('#models-dialog')?.open) renderModelsPanel(panel, modelState(), modelHandlers);
  renderOsintList();
}
async function loadModelCatalog() {
  try {
    const catalog = await sendJson('/api/explore/models', 'GET', null);
    S.models.catalog = catalog;
    if (!S.models.activeName) S.models.activeName = catalog.defaults?.chat || null;
    refreshModelChrome();
  } catch { /* Explore still opens when the model registry is unavailable. */ }
}
function openModels(settings) {
  if (settings) S.models.settingsOpen = true;
  const dialog = $('#models-dialog');
  const panel = $('#models-panel');
  if (panel) renderModelsPanel(panel, modelState(), modelHandlers);
  dialog?.showModal?.();
}
const modelHandlers = {
  onSelect: value => { selectExploreModel(value); },
  onExport: checked => { S.models.exportOptIn = checked === true; refreshModelChrome(); },
  onOpen: () => openModels(true),
  onToggleSettings: () => { S.models.settingsOpen = !S.models.settingsOpen; refreshModelChrome(); },
  onBackup: policy => { saveBackup(policy, modelState().backupModels || []); },
  onBackupModels: names => { saveBackup(modelState().backupPolicy || 'ask-first', names); },
  onUseInstalled: tag => { useInstalledModel(tag); },
  onConnect: body => { connectModel(body); },
  onTest: name => { testModel(name); },
};
async function selectExploreModel(value) {
  S.models.exportOptIn = false;
  if (!value) { refreshModelChrome(); return; }
  if (value.startsWith('installed:')) { await useInstalledModel(value.slice('installed:'.length)); return; }
  S.models.activeName = value;
  try {
    S.models.catalog = await sendJson('/api/explore/models/default', 'PUT', { chat: value });
    S.models.activeName = S.models.catalog.defaults?.chat || value;
  } catch (err) { toast(err.message); }
  refreshModelChrome();
}
async function saveBackup(policy, names) {
  try {
    S.models.catalog = await api('/api/explore/models', { action: 'backup', backupPolicy: policy || 'ask-first', backupModels: names || [] });
    refreshModelChrome();
  } catch (err) { toast(err.message); }
}
async function useInstalledModel(tag) {
  S.models.exportOptIn = false;
  try {
    S.models.catalog = await api('/api/explore/models', { action: 'use-installed', model: tag, saveDefault: true });
    S.models.activeName = S.models.catalog.defaults?.chat || null;
    toast(`Using Ollama / ${tag}`);
    refreshModelChrome();
  } catch (err) { toast(err.message); }
}
async function connectModel(body) {
  try {
    S.models.catalog = await api('/api/explore/models', { action: 'upsert', ...body, saveDefault: true });
    S.models.activeName = S.models.catalog.defaults?.chat || S.models.activeName;
    S.models.exportOptIn = false;
    toast('Model saved. A key stays in the environment or the secret store.');
    refreshModelChrome();
  } catch (err) { toast(err.message); }
}
async function testModel(name) {
  try {
    const result = await api('/api/explore/models/test', { name: name || S.models.activeName });
    toast(result.message || (result.keyConfigured ? 'Key detected' : 'Checked'));
  } catch (err) { toast(err.message); }
}
async function extractOsintItems(items) {
  const picked = items?.length ? items : selectedOsintItems(S.osintPick);
  if (!picked.length || picked.length > 10) { toast('Select 1 to 10 OSINT items'); return; }
  const active = currentModel();
  if (active?.locality === 'remote' && S.models.exportOptIn !== true) {
    toast('This model is remote. Tick Allow sending cached article text to this remote model.');
    return;
  }
  const payload = { items: picked, exportOptIn: active?.locality === 'remote' && S.models.exportOptIn === true };
  if (active?.name && !String(active.name).startsWith('installed:')) payload.model = active.name;
  try {
    await api('/api/explore/osint/extract', payload);
    await openExtractDrawer();
    toast(`Staged ${picked.length} OSINT item${picked.length === 1 ? '' : 's'} for review`);
  } catch (err) { toast(err.message); }
}
async function openExtractDrawer() {
  const host = $('#osint-extract-drawer');
  if (!host) return;
  const payload = await api('/api/explore/osint/extracts');
  host.hidden = false;
  renderExtractDrawer(host, payload, async (body) => {
    try {
      const result = await api('/api/explore/osint/extracts/review', body);
      if (body.decision === 'accept') await refreshPromoted(result);
      await openExtractDrawer();
    } catch (err) { toast(err.message); }
  });
}
async function refreshPromoted(result) {
  if (S.sessionId) {
    try { loadSnapshot(await api(`/api/explore/session/${S.sessionId}/resync`, {})); } catch { /* live deltas still apply */ }
  }
  if (S.map.view) { lastMapSync = 0; mapSync(); }
  const n = result?.entities?.length || 0;
  toast(n ? `Accepted ${n} ${n === 1 ? 'entity' : 'entities'} into the graph` : 'Accepted into the graph');
}
function convergenceOn() { return !!$('#convergence-toggle')?.checked; }
function convergenceGraphNodes() {
  if (!$('#convergence-graph')?.checked || !renderer?.getNodeState) return [];
  const nodes = [];
  graph.forEachNode((id, attrs) => {
    if (renderer.getNodeState(id).isHidden) return;
    const g = geoCached(id, attrs.item);
    if (!g) return;
    const t = itemTime(attrs.item);
    nodes.push({ itemId: id, title: displayLabel(attrs.item), time: t == null ? null : new Date(t).toISOString(), lat: g.lat, lon: g.lon, origin: 'own' });
  });
  return nodes;
}
async function onConvergenceToggle() {
  if (convergenceOn() && !S.map.view) await ensureMap();
  syncConvergence();
}
function syncConvergence() {
  const on = convergenceOn();
  if (!on) {
    if (!S.map.convergenceDrawn && !S.map.convergenceCell) return;
    S.map.convergence = { flags: [], ran: false };
    S.map.convergenceCell = null;
    S.map.convergenceSig = null;
    if (S.map.convergenceDrawn) { S.map.view?.setConvergence([]); S.map.convergenceDrawn = false; }
    renderConvergence();
    publishAlertCells([]);
    return;
  }
  const view = S.map.view;
  if (!view?.evaluateConvergence) return;
  const toggled = osintToggles();
  const externalOn = S.map.externalEnabled !== false;
  const enabled = {};
  const byLayer = {};
  for (const [id, status] of Object.entries(S.map.osintStatus || {})) byLayer[id] = status?.items || [];
  for (const [id, checked] of Object.entries(toggled)) enabled[id] = externalOn && checked === true;
  const result = view.evaluateConvergence({
    on: true,
    byLayer,
    enabled,
    graphNodes: convergenceGraphNodes(),
    includeGraph: !!$('#convergence-graph')?.checked,
    resolution: Number($('#convergence-res')?.value),
    now: Date.now(),
    timeCut: S.timeCut,
    sliderStart: S.timeCut == null ? null : tMin,
  });
  const sig = (result.flags || []).map(flag => `${flag.cell}:${flag.priority}:${flag.score}:${flag.eventCount}:${(flag.groups || []).map(group => group.items.map(item => `${item.itemId}:${item.time}:${item.title}`).join(',')).join(';')}`).join('|');
  S.map.convergence = result;
  S.map.convergenceDrawn = true;
  publishAlertCells(result.flags);
  if (sig === S.map.convergenceSig) return;
  S.map.convergenceSig = sig;
  view.setConvergence(result.flags);
  if (S.map.convergenceCell && !result.flags.some(flag => flag.cell === S.map.convergenceCell)) S.map.convergenceCell = null;
  renderConvergence();
  paintConvergenceCard();
}
function renderConvergence() {
  const host = $('#convergence-list');
  const badge = document.querySelector('[data-oncount="convergence"]');
  const on = convergenceOn();
  const flags = on ? (S.map.convergence?.flags || []) : [];
  if (badge) badge.textContent = on ? `${flags.length} flagged` : 'off';
  if (!host) return;
  host.replaceChildren();
  if (!on) { host.hidden = true; hideConvergenceCard(); return; }
  host.hidden = false;
  if (!flags.length) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = 'No flagged cells';
    host.append(empty);
    return;
  }
  const list = document.createElement('ul');
  for (const flag of flags) {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'convergence-row';
    btn.textContent = `${flag.priority} · score ${flag.score} · ${flag.cell}`;
    if (S.map.convergenceCell === flag.cell) btn.setAttribute('aria-current', 'true');
    btn.onclick = () => { S.map.convergenceCell = flag.cell; renderConvergence(); paintConvergenceCard(); };
    li.append(btn);
    list.append(li);
  }
  host.append(list);
}
function hideConvergenceCard() {
  const box = $('#convergence-card');
  if (!box) return;
  box.hidden = true;
  box.replaceChildren();
}
function showConvergenceCard(cell) {
  S.map.convergenceCell = cell;
  renderConvergence();
  paintConvergenceCard();
}
function paintConvergenceCard() {
  const box = $('#convergence-card');
  const flag = (S.map.convergence?.flags || []).find(row => row.cell === S.map.convergenceCell);
  if (!box || !flag || !S.map.view?.describeConvergence) { if (!flag) hideConvergenceCard(); return; }
  const card = S.map.view.describeConvergence(flag);
  box.hidden = false;
  box.replaceChildren();
  const title = document.createElement('strong');
  title.textContent = `H3 ${card.cell}`;
  const meta = document.createElement('p');
  meta.textContent = `${card.priority} · score ${card.score}`;
  box.append(title, meta);
  if (card.externalLabel) {
    const external = document.createElement('p');
    external.className = 'osint-untrusted';
    external.textContent = card.externalLabel;
    box.append(external);
  }
  if (card.trust) {
    const trust = document.createElement('p');
    trust.className = 'osint-untrusted';
    trust.textContent = card.trust;
    box.append(trust);
  }
  for (const group of card.groups || []) {
    const heading = document.createElement('p');
    heading.textContent = group.label;
    box.append(heading);
    const list = document.createElement('ul');
    for (const item of group.items || []) {
      const li = document.createElement('li');
      li.textContent = [item.title, item.time].filter(Boolean).join(' · ');
      if (item.locationLabel) {
        const where = document.createElement('div');
        where.className = 'osint-approximate';
        where.textContent = item.locationLabel;
        li.append(where);
      }
      list.append(li);
    }
    box.append(list);
  }
}
function showOsintCard(item) {
  const card = openExternalCard(item, S.selected).card;
  const box = $('#osint-card');
  if (!box) return;
  box.hidden = false;
  box.replaceChildren();
  const title = document.createElement('strong');
  title.textContent = card.title;
  const meta = document.createElement('p');
  meta.textContent = [card.provider, card.time, card.license, card.attribution].filter(Boolean).join(' · ');
  const tag = document.createElement('p');
  tag.className = 'osint-untrusted';
  tag.textContent = card.label;
  box.append(title, meta, tag);
  if (card.locationLabel) {
    const where = document.createElement('p');
    where.className = 'osint-approximate';
    where.textContent = card.locationLabel;
    box.append(where);
  }
  if (card.link) {
    const link = document.createElement('a');
    link.href = card.link;
    link.target = '_blank';
    link.rel = 'noreferrer noopener';
    link.textContent = card.link;
    box.append(link);
  }
  const beside = $('#osint-extract-beside');
  if (beside && item?.layerId && item?.itemId) {
    beside.hidden = false;
    beside.onclick = () => extractOsintItems([{ layerId: item.layerId, itemId: item.itemId }]);
  }
}
async function setProjectionChoice(mode) {
  if (mode === 'globe' && S.map.webgl === false) return;
  S.map.projection = mode === 'globe' ? 'globe' : 'flat';
  syncProjButtons();
  if (S.map.view) S.map.view.setProjectionMode(S.map.projection);
  syncLayerQuery();
}
async function applyInitialUrlLayers() {
  if (!S.map.urlPending) return;
  S.map.urlPending = false;
  const url = urlLayerInput(params);
  if (!url.hasLayers && url.proj == null) return;
  const warnings = [];
  const resolved = resolveMapPersistence({ saved: layerSnapshot(), url, webgl: S.map.webgl !== false, warnings });
  if (params.get('res') != null && resolved.grid.kind !== 'none' && Number.isFinite(Number(params.get('res')))) resolved.grid.resolution = Number(params.get('res'));
  S.map.layerWarnings = warnings;
  const prevBasemap = $('#map-basemap')?.value;
  adoptLayerFields(resolved);
  setGrid(resolved.grid.kind, resolved.grid.resolution);
  if (S.map.view) {
    if (resolved.basemap && resolved.basemap !== prevBasemap) { await S.map.view.setBasemap(resolved.basemap); S.map.basemap = S.map.view.basemap; }
    S.map.view.setProjectionMode(resolved.projection);
    S.map.dirty = true; lastMapSync = 0; mapSync();
  }
  refreshLayerChrome();
}
async function initMap() {
  S.map.webgl = detectWebGL();
  bindMap();
  bindLayerChrome();
  loadDisabledExternalLayers().catch(() => {});
  S.map.config = await api('/api/explore/geo/config').catch(() => null);
  if (S.map.config?.streamGeo) { $('#map-heat-row').hidden = false; $('#map-heat-row').dataset.available = '1'; }
  if (S.map.config?.portsDataset) { const row = $('#map-ports-row'); if (row) { row.hidden = false; row.dataset.available = '1'; } }
  const url = urlLayerInput(params);
  S.map.urlPending = url.hasLayers || url.proj != null;
  if (!url.hasLayers) {
    const g = params.get('grid'); if (g && ['h3', 'mgrs', 'none'].includes(g)) S.map.grid = { kind: g, resolution: Number(params.get('res') ?? (g === 'mgrs' ? 0 : 3)) };
    else if (S.map.config?.defaultGrid && S.map.mode !== 'graph') S.map.grid = { ...S.map.config.defaultGrid };
  }
  setGrid(S.map.grid.kind, S.map.grid.resolution);
  if (!params.get('view')) await applyInitialUrlLayers();
  if (S.map.mode !== 'graph') await setMapMode(S.map.mode, { fit: true }); else document.body.dataset.mode = 'graph';
  refreshLayerChrome();
  applyLayerSearch($('#layers-search')?.value || '');
}
window.__explore.setMapMode = setMapMode; window.__explore.setGrid = setGrid; window.__explore.ensureMap = ensureMap; window.__explore.mapSync = () => { lastMapSync = 0; mapSync(); };
Object.defineProperty(window.__explore, 'mapView', { get: () => S.map.view });

(async function main() {
  // Style and the scope config are independent. Fetch them together so the renderer wait is one round trip.
  const coreP = api('/api/explore/core/config').catch(() => null);
  await loadStyle();
  await new Promise(r => requestAnimationFrame(r));
  $('#theme').textContent = S.theme === 'dark' ? '☀ Light' : '☾ Dark';
  S.rnd.pref = loadPref(localStorage, params.get('renderer'));
  await chooseRenderer(S.rnd.pref);
  createRenderer(); bind(); bindRendererControl(); bindGpuLayoutExperiment(); updateRendererStatus(); bindDesigner(); bindInsights(insightsApi()); bindMotifs(motifsApi()); bindAsk(askApi()); bindLayoutRecommend(layoutRecommendApi());
  // Phase 1 core loop (SPEC §23): decide full vs focus scope before the first snapshot
  const coreCfg = await coreP;
  CL.installCoreLoop({ config: coreCfg, S, graph, store, api, toast, setStatus, addItems, applyVisibility, applyHighlight, restyleNode, restyleEdge, restyleAll, select, clearSelection, selectAllVisible, pin, fitCamera, focusNode, runLayout, captureState, refreshViews: () => refreshViews(), renderer: () => renderer, scheduleLabelPlan, label: id => displayLabel(graph.getNodeAttribute(id, 'item')), renderCommunityList: () => renderCommunityList(supernodeApi()), groupSelection: () => groupSelection(supernodeApi()), collapseCommunity: id => collapseCommunity(supernodeApi(), id), expandSelectedSupernodes: () => expandSelectedSupernodes(supernodeApi()) });
  // Phase 2 scale and readability (SPEC §24): semantic zoom, bundling, loaded/total badge, progress bar, cost estimates
  SC.installScale({ config: coreCfg, S, graph, api, toast, setStatus, applyVisibility, addItems, animateTo, renderer: () => renderer, core: CL });
  window.__explore.scale = SC.api;
  const scope = params.get('scope') || coreCfg?.scope || 'auto';
  S.core.scope = scope === 'focus' || (scope === 'auto' && coreCfg && coreCfg.counts.nodes > coreCfg.fullSnapshotMax) ? 'focus' : 'full';
  document.body.dataset.scope = S.core.scope;
  await openSession();
  if (S.core.scope === 'focus') {
    const seeds = params.get('seeds')?.split(',').filter(Boolean) || [];
    if (seeds.length) await CL.expandStream(seeds, { hops: Number(params.get('hops') || 1), maxNodes: Number(params.get('max') || $('#expand-limit').value || 500), quiet: true });
    else toast(`Large graph (${coreCfg?.counts.nodes.toLocaleString()} nodes): focus mode loads only what you search for (Shift+Enter) or expand.`);
    CL.updateScopeBadge();
  }
  if (S.scale.mode === 'on' || (S.scale.mode === 'auto' && (S.core.scope === 'focus' || graph.order > S.scale.autoAbove))) await SC.loadOverview();
  SC.updateBadge(); if (S.scale.bundle.on) SC.setBundle(true);
  initProcessor().catch(e => console.warn('processor overlay', e));
  initEr().catch(e => console.warn('entity resolution', e));
  for (const ev of ['nodeAdded', 'nodeDropped', 'edgeAdded', 'edgeDropped', 'nodeAttributesUpdated', 'edgeAttributesUpdated', 'cleared']) graph.on(ev, scheduleLabelPlan);
  requestAnimationFrame(frame);
  // first useful frame: the frame after the snapshot is styled and drawn (page clock, ms since navigation start)
  requestAnimationFrame(() => requestAnimationFrame(() => { S.metrics.firstFrameAt = performance.now(); }));
  S.metrics.readyAt = performance.now();
  document.body.dataset.ready = '1';
  refreshLayoutRecommend(layoutRecommendApi()).catch(() => {});
  fillDesignerControls();
  // Alert history and the model catalog are not needed for the first graph frame.
  requestAnimationFrame(() => {
    installAlerts({ $, toast, ensureMap, setMapMode, mapView: () => S.map.view, send: sendJson });
    const openModelsClick = () => openModels(false);
    const brain = $('#models-brain'); if (brain) brain.onclick = openModelsClick;
    const layersModels = $('#models-layers'); if (layersModels) layersModels.onclick = openModelsClick;
    const modelsClose = $('#models-close'); if (modelsClose) modelsClose.onclick = () => $('#models-dialog')?.close?.();
    loadModelCatalog();
  });
  await initMap().catch(e => console.warn('map', e)); document.body.dataset.mapInit = '1';
  await initViews(); document.body.dataset.viewsReady = '1';
})().catch(e => { console.error(e); toast('Failed to start: ' + e.message); });
