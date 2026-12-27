// Structured nested-drawing export (analytical-plan item 24).
// JSON, GraphML, and CSV include container / lane / pool membership when those
// features are active, and stay clean when they are off.
// Written in this repo. No third-party export code is copied.

import { isWrongNestedExportImpl } from './nested-drawing.js';

const xml = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const csvCell = s => {
  const t = String(s ?? '');
  return /[",\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
};

function boundsOf(raw) {
  if (!raw || ![raw.x, raw.y, raw.w, raw.h].every(n => typeof n === 'number' && Number.isFinite(n))) return null;
  return {
    x: Math.round(raw.x * 1000) / 1000,
    y: Math.round(raw.y * 1000) / 1000,
    w: Math.round(raw.w * 1000) / 1000,
    h: Math.round(raw.h * 1000) / 1000,
  };
}

function sortedIds(ids) {
  return [...new Set((ids || []).map(String))].sort((a, b) => a.localeCompare(b));
}

function nodeItems(items) {
  return (items || []).filter(item => item && item.kind === 'node').sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function linkItems(items) {
  return (items || []).filter(item => item && item.kind === 'link').sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function parentOf(drawing, id) {
  return drawing?.containers?.membership?.[id] || drawing?.membership?.containers?.[id] || null;
}

function laneOf(drawing, id) {
  return drawing?.swimLanes?.membership?.[id] || drawing?.membership?.lanes?.[id] || null;
}

function poolOf(drawing, laneId) {
  if (!laneId) return null;
  return drawing?.pools?.lanePool?.[laneId] || null;
}

function containersActive(drawing) {
  if (!drawing || isWrongNestedExportImpl()) return false;
  if (drawing.containers?.on === false) return false;
  return containerRows(drawing).length > 0;
}

function lanesActive(drawing) {
  if (!drawing || isWrongNestedExportImpl()) return false;
  return drawing.swimLanes?.on === true || drawing.swimLanes?.enabled === true;
}

function poolsActive(drawing) {
  if (!drawing || isWrongNestedExportImpl()) return false;
  return drawing.pools?.on === true || drawing.pools?.enabled === true;
}

function containerRows(drawing) {
  const listed = drawing?.containerList || drawing?.containersList;
  if (Array.isArray(listed) && listed.length) {
    return listed.map(row => ({
      id: row.id,
      label: row.label || row.id,
      parentId: row.parentId || parentOf(drawing, row.id) || null,
      memberIds: sortedIds(row.memberIds || row.children || []),
      collapsed: !!row.collapsed,
      bounds: boundsOf(row.bounds || row),
    })).sort((a, b) => String(a.id).localeCompare(String(b.id)));
  }
  const membership = drawing?.containers?.membership || {};
  const collapsed = new Set(drawing?.containers?.collapsed || []);
  const children = new Map();
  for (const [child, parent] of Object.entries(membership)) {
    if (!children.has(parent)) children.set(parent, []);
    children.get(parent).push(child);
  }
  return [...children.entries()].map(([id, memberIds]) => ({
    id,
    label: drawing?.containerLabels?.[id] || id,
    parentId: membership[id] || null,
    memberIds: sortedIds(memberIds),
    collapsed: collapsed.has(id),
    bounds: boundsOf(drawing?.containerBounds?.[id]),
  })).sort((a, b) => String(a.id).localeCompare(String(b.id)));
}

function laneRows(drawing) {
  const listed = drawing?.laneList || drawing?.swimLanes?.lanes;
  if (Array.isArray(listed) && listed.length) {
    return listed.map((lane, i) => ({
      id: lane.id || lane.key,
      label: lane.label || lane.id || lane.key,
      order: Number.isFinite(lane.order) ? lane.order : i,
      size: Number.isFinite(lane.size) ? lane.size : (drawing?.swimLanes?.sizes?.[lane.id || lane.key] ?? null),
      collapsed: !!lane.collapsed,
      memberIds: sortedIds(lane.memberIds || lane.members || []),
      bounds: boundsOf(lane.bounds || lane),
    }));
  }
  const membership = drawing?.swimLanes?.membership || {};
  const order = drawing?.swimLanes?.order || [];
  const collapsed = new Set(drawing?.swimLanes?.collapsed || []);
  const byLane = new Map();
  for (const [nodeId, laneId] of Object.entries(membership)) {
    if (!byLane.has(laneId)) byLane.set(laneId, []);
    byLane.get(laneId).push(nodeId);
  }
  const keys = [...order, ...[...byLane.keys()].filter(key => !order.includes(key))];
  return keys.map((id, i) => ({
    id,
    label: id,
    order: i,
    size: drawing?.swimLanes?.sizes?.[id] ?? null,
    collapsed: collapsed.has(id),
    memberIds: sortedIds(byLane.get(id) || []),
    bounds: boundsOf(drawing?.laneBounds?.[id]),
  }));
}

function poolRows(drawing) {
  const listed = drawing?.poolList || drawing?.pools?.pools;
  const order = drawing?.pools?.poolOrder || [];
  const collapsed = new Set(drawing?.pools?.collapsed || []);
  const rows = (Array.isArray(listed) ? listed : []).map((pool, i) => ({
    id: pool.id,
    label: pool.label || pool.id,
    order: Number.isFinite(pool.order) ? pool.order : (order.indexOf(pool.id) >= 0 ? order.indexOf(pool.id) : i),
    laneIds: [...(pool.laneIds || pool.lanes || [])],
    collapsed: pool.collapsed != null ? !!pool.collapsed : collapsed.has(pool.id),
    bounds: boundsOf(pool.bounds || pool),
  }));
  rows.sort((a, b) => a.order - b.order || String(a.id).localeCompare(String(b.id)));
  return rows;
}

/** Build the nested drawing block used by JSON / GraphML / CSV / SVG. */
export function nestedExportModel(items, drawing, { wrong = isWrongNestedExportImpl() } = {}) {
  const nodes = nodeItems(items);
  const links = linkItems(items);
  if (wrong || !drawing) {
    return {
      nodes: nodes.map(node => ({
        id: node.id, type: node.type || '', label: node.label || node.id, properties: node.properties || {},
      })),
      links: links.map(link => ({
        id: link.id, type: link.type || '', fromId: link.fromId, toId: link.toId, directed: link.directed !== false,
      })),
      containers: null,
      swimLanes: null,
      pools: null,
    };
  }
  const containersOn = containersActive(drawing);
  const lanesOn = lanesActive(drawing);
  const poolsOn = poolsActive(drawing);
  const containers = containersOn ? containerRows(drawing) : null;
  const lanes = lanesOn ? laneRows(drawing) : null;
  const pools = poolsOn ? poolRows(drawing) : null;
  return {
    nodes: nodes.map(node => {
      const laneId = lanesOn ? (laneOf(drawing, node.id) || null) : null;
      const row = {
        id: node.id,
        type: node.type || '',
        label: node.label || node.id,
        properties: node.properties || {},
      };
      if (containersOn) {
        const parent = parentOf(drawing, node.id);
        row.containerId = parent;
        row.parentContainerId = parent;
      }
      if (lanesOn) row.laneId = laneId;
      if (poolsOn) row.poolId = poolOf(drawing, laneId);
      return row;
    }),
    links: links.map(link => ({
      id: link.id, type: link.type || '', fromId: link.fromId, toId: link.toId, directed: link.directed !== false,
    })),
    containers,
    swimLanes: lanesOn ? {
      enabled: true,
      orientation: drawing.swimLanes?.orientation === 'vertical' ? 'vertical' : 'horizontal',
      groupBy: drawing.swimLanes?.groupBy || 'type',
      lanes,
    } : null,
    pools: poolsOn ? {
      enabled: true,
      poolBy: drawing.pools?.poolBy || 'auto',
      pools,
    } : null,
    layoutLabels: drawing.layoutLabels || null,
  };
}

export function renderNestedJson(items, drawing, { title = '' } = {}) {
  const model = nestedExportModel(items, drawing);
  const out = { format: 'streamgraph-explore-view', title: title || undefined, nodes: model.nodes, links: model.links };
  if (model.containers) out.containers = model.containers;
  if (model.swimLanes) out.swimLanes = model.swimLanes;
  if (model.pools) out.pools = model.pools;
  if (model.layoutLabels) out.layoutLabels = model.layoutLabels;
  return `${JSON.stringify(out, null, 2)}\n`;
}

export function renderNestedCsv(items, drawing) {
  const model = nestedExportModel(items, drawing);
  const nested = !!(model.containers || model.swimLanes || model.pools);
  const header = nested
    ? ['id', 'kind', 'type', 'label', 'fromId', 'toId', 'container', 'lane', 'pool']
    : ['id', 'kind', 'type', 'label', 'fromId', 'toId'];
  const lines = [header.join(',')];
  for (const node of model.nodes) {
    const row = [node.id, 'node', node.type, node.label, '', ''];
    if (nested) row.push(node.containerId || node.parentContainerId || '', node.laneId || '', node.poolId || '');
    lines.push(row.map(csvCell).join(','));
  }
  for (const link of model.links) {
    const row = [link.id, 'link', link.type, '', link.fromId, link.toId];
    if (nested) row.push('', '', '');
    lines.push(row.map(csvCell).join(','));
  }
  return `${lines.join('\n')}\n`;
}

export function renderNestedGraphML(items, drawing) {
  const model = nestedExportModel(items, drawing);
  const nested = !!(model.containers || model.swimLanes || model.pools);
  const keys = [
    ['d_label', 'node', 'label', 'string'],
    ['d_type', 'node', 'type', 'string'],
    ['d_kind', 'node', 'kind', 'string'],
    ['e_type', 'edge', 'type', 'string'],
  ];
  if (nested) {
    keys.push(['d_container', 'node', 'containerId', 'string']);
    keys.push(['d_lane', 'node', 'laneId', 'string']);
    keys.push(['d_pool', 'node', 'poolId', 'string']);
    keys.push(['d_collapsed', 'node', 'collapsed', 'boolean']);
    keys.push(['d_bounds', 'node', 'bounds', 'string']);
  }
  const out = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<graphml xmlns="http://graphml.graphdrawing.org/xmlns">',
    ...keys.map(([id, forWhat, name, type]) => `  <key id="${id}" for="${forWhat}" attr.name="${name}" attr.type="${type}"/>`),
    '  <graph id="G" edgedefault="directed">',
  ];
  const nodeXml = (node, indent) => {
    const lines = [`${indent}<node id="${xml(node.id)}">`];
    lines.push(`${indent}  <data key="d_label">${xml(node.label)}</data>`);
    lines.push(`${indent}  <data key="d_type">${xml(node.type)}</data>`);
    lines.push(`${indent}  <data key="d_kind">node</data>`);
    if (nested) {
      if (node.containerId) lines.push(`${indent}  <data key="d_container">${xml(node.containerId)}</data>`);
      if (node.laneId) lines.push(`${indent}  <data key="d_lane">${xml(node.laneId)}</data>`);
      if (node.poolId) lines.push(`${indent}  <data key="d_pool">${xml(node.poolId)}</data>`);
    }
    lines.push(`${indent}</node>`);
    return lines;
  };
  if (nested && model.containers?.length) {
    const membersOf = new Set(model.containers.flatMap(c => c.memberIds));
    const emitContainer = (container, indent) => {
      const lines = [`${indent}<node id="${xml(`container:${container.id}`)}">`];
      lines.push(`${indent}  <data key="d_label">${xml(container.label)}</data>`);
      lines.push(`${indent}  <data key="d_type">Container</data>`);
      lines.push(`${indent}  <data key="d_kind">container</data>`);
      lines.push(`${indent}  <data key="d_collapsed">${container.collapsed ? 'true' : 'false'}</data>`);
      if (container.bounds) lines.push(`${indent}  <data key="d_bounds">${xml(JSON.stringify(container.bounds))}</data>`);
      lines.push(`${indent}  <graph id="${xml(`container:${container.id}:g`)}" edgedefault="directed">`);
      for (const child of model.containers.filter(c => c.parentId === container.id)) lines.push(...emitContainer(child, `${indent}    `));
      for (const memberId of container.memberIds) {
        const node = model.nodes.find(n => n.id === memberId);
        if (node) lines.push(...nodeXml(node, `${indent}    `));
      }
      lines.push(`${indent}  </graph>`);
      lines.push(`${indent}</node>`);
      return lines;
    };
    for (const container of model.containers.filter(c => !c.parentId || !model.containers.some(p => p.id === c.parentId))) {
      out.push(...emitContainer(container, '    '));
    }
    for (const node of model.nodes.filter(n => !membersOf.has(n.id) && !model.containers.some(c => c.id === n.id))) {
      out.push(...nodeXml(node, '    '));
    }
  } else {
    for (const node of model.nodes) out.push(...nodeXml(node, '    '));
  }
  if (nested && model.swimLanes) {
    for (const lane of model.swimLanes.lanes) {
      out.push(`    <node id="${xml(`lane:${lane.id}`)}">`);
      out.push(`      <data key="d_label">${xml(lane.label)}</data>`);
      out.push(`      <data key="d_type">SwimLane</data>`);
      out.push(`      <data key="d_kind">lane</data>`);
      out.push(`      <data key="d_collapsed">${lane.collapsed ? 'true' : 'false'}</data>`);
      if (lane.bounds) out.push(`      <data key="d_bounds">${xml(JSON.stringify(lane.bounds))}</data>`);
      out.push('    </node>');
    }
  }
  if (nested && model.pools) {
    for (const pool of model.pools.pools) {
      out.push(`    <node id="${xml(`pool:${pool.id}`)}">`);
      out.push(`      <data key="d_label">${xml(pool.label)}</data>`);
      out.push(`      <data key="d_type">SwimPool</data>`);
      out.push(`      <data key="d_kind">pool</data>`);
      out.push(`      <data key="d_collapsed">${pool.collapsed ? 'true' : 'false'}</data>`);
      if (pool.bounds) out.push(`      <data key="d_bounds">${xml(JSON.stringify(pool.bounds))}</data>`);
      out.push('    </node>');
    }
  }
  for (const link of model.links) {
    out.push(`    <edge id="${xml(link.id)}" source="${xml(link.fromId)}" target="${xml(link.toId)}">`);
    out.push(`      <data key="e_type">${xml(link.type)}</data>`);
    out.push('    </edge>');
  }
  out.push('  </graph>');
  out.push('</graphml>');
  return `${out.join('\n')}\n`;
}

export function drawingFromExportPayload(payload = {}) {
  if (isWrongNestedExportImpl()) return null;
  if (payload.drawing) return payload.drawing;
  if (payload.containers || payload.swimLanes || payload.pools || payload.layoutLabels) {
    return {
      containers: payload.containers,
      swimLanes: payload.swimLanes,
      pools: payload.pools,
      layoutLabels: payload.layoutLabels,
      containerList: payload.containerList,
      laneList: payload.laneList,
      poolList: payload.poolList,
    };
  }
  return null;
}
