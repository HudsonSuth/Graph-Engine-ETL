// Level-of-detail hierarchy row summaries: overflow collapse, fit no-op,
// zoom hysteresis, click pin, edge counts, reveal, access filtering, exports.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeLayout, hierarchyLevels, layoutOptions } from '../explore/shared/layouts.js';
import { fittedViewScale, renderedNodeBoxes, renderedBoxGap } from '../explore/shared/layout-quality.js';
import {
  emptyRowSummaryState, expandRowSummary, exportIdsForKind, isRowSummaryId,
  edgeEndpointsDrawn, planRowSummaries, realGraphCounts, resetRowSummaryLayoutCalls,
  revealHiddenMember, rowSummaryLayoutCalls, rowSummaryView, settleRowSummaries,
  summaryForMember, updateRowSummaryLod,
} from '../explore/shared/row-summary.js';

function overflowGraph() {
  const nodes = [{ id: 'root', type: 'LegalEntity', label: 'Citicorp LLC' }];
  const links = [];
  for (let i = 0; i < 36; i++) {
    const id = `id${i}`;
    nodes.push({ id, type: i < 30 ? 'Identifier' : 'Branch', label: `Identifier ${i} with a long legal name` });
    links.push({ id: `e${i}`, source: 'root', target: id, type: 'identifies', directed: true });
  }
  nodes.push({ id: 'other', type: 'LegalEntity', label: 'Other Holdco' });
  links.push({ id: 'e-other', source: 'root', target: 'other', type: 'owns', directed: true });
  return { nodes, links };
}

function shopGraph() {
  const nodes = [
    { id: 'c1', type: 'Customer', label: 'Ada Park' }, { id: 'c2', type: 'Customer', label: 'Ben Ortiz' },
    { id: 'o1', type: 'Order', label: 'O1' }, { id: 'o2', type: 'Order', label: 'O2' }, { id: 'o3', type: 'Order', label: 'O3' },
    { id: 'p1', type: 'Product', label: 'Trail Shoe' }, { id: 'p2', type: 'Product', label: 'Rain Shell' },
    { id: 'k1', type: 'Category', label: 'Footwear' }, { id: 'k2', type: 'Category', label: 'Outerwear' },
    { id: 'w1', type: 'Warehouse', label: 'Reno' }, { id: 'w2', type: 'Warehouse', label: 'Austin' },
  ];
  const links = [
    { source: 'c1', target: 'o1' }, { source: 'c1', target: 'o2' }, { source: 'c2', target: 'o3' },
    { source: 'o1', target: 'p1' }, { source: 'o2', target: 'p1' }, { source: 'o3', target: 'p2' },
    { source: 'p1', target: 'k1' }, { source: 'p2', target: 'k2' },
    { source: 'p1', target: 'w1' }, { source: 'p2', target: 'w2' },
  ];
  return { nodes, links };
}

function layoutOf(graph) {
  const pos = computeLayout({ nodes: graph.nodes, links: graph.links, options: { kind: 'hierarchy', incremental: false, orientation: 'down' } });
  const { level } = hierarchyLevels(graph.nodes, graph.links, layoutOptions({ kind: 'hierarchy' }), new Set(), new Map());
  return { pos, level, scale: fittedViewScale(graph.nodes, pos) };
}

function closePairs(nodes, positions) {
  const rendered = renderedNodeBoxes(nodes, positions instanceof Map ? positions : new Map(Object.entries(positions)));
  let close = 0;
  for (let i = 0; i < rendered.length; i++) {
    for (let j = i + 1; j < rendered.length; j++) {
      if (renderedBoxGap(rendered[i].block, rendered[j].block) < 8) close++;
    }
  }
  return close;
}

test('a crowded hierarchy row collapses into summary nodes with counts', () => {
  const graph = overflowGraph();
  const { pos, level, scale } = layoutOf(graph);
  const groups = planRowSummaries({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level, cameraScale: scale });
  assert.ok(groups.length >= 1, 'overflowing row should form summaries');
  const total = groups.reduce((sum, group) => sum + group.count, 0);
  assert.ok(total >= 30, `summary member count ${total}`);
  assert.ok(groups.every(group => group.count === group.members.length), 'member counts must match');
  assert.ok(groups.some(group => /\+\d+ /.test(group.label) || /children of/.test(group.label)), groups.map(g => g.label).join(' | '));
  const settled = settleRowSummaries({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level });
  assert.ok(settled.state.groups.length >= 1);
  assert.equal(closePairs(settled.view.nodes, settled.view.positions), 0, 'summarized drawing should keep an 8 px gap');
});

test('a hierarchy row that already fits forms no summaries', () => {
  const graph = shopGraph();
  const { pos, level } = layoutOf(graph);
  const settled = settleRowSummaries({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level });
  assert.equal(settled.state.groups.length, 0, 'Shop-sized rows should stay expanded');
  assert.equal(settled.view.nodes.length, graph.nodes.length);
  assert.equal(closePairs(graph.nodes, pos), 0);
});

test('summaries expand on zoom-in and collapse again on zoom-out with hysteresis', () => {
  const graph = overflowGraph();
  const { pos, level, scale } = layoutOf(graph);
  let state = settleRowSummaries({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level }).state;
  assert.ok(state.groups.length >= 1);
  const collapsedCount = state.groups.length;
  const nudged = updateRowSummaryLod(state, {
    nodes: graph.nodes, links: graph.links, positions: pos, levels: level, cameraScale: scale * 1.05,
  });
  assert.equal(nudged.groups.length, collapsedCount, 'a small zoom-in should not flicker summaries open');
  const zoomed = updateRowSummaryLod(state, {
    nodes: graph.nodes, links: graph.links, positions: pos, levels: level, cameraScale: Math.max(1.5, scale * 40),
  });
  assert.ok(zoomed.groups.length < collapsedCount, `zoom-in should expand summaries, still ${zoomed.groups.length}`);
  const back = updateRowSummaryLod(zoomed, {
    nodes: graph.nodes, links: graph.links, positions: pos, levels: level, cameraScale: scale,
  });
  assert.ok(back.groups.length >= 1, 'zoom-out should collapse crowded rows again');
});

test('clicking a summary expands it and pins it open', () => {
  const graph = overflowGraph();
  const settled = settleRowSummaries({ nodes: graph.nodes, links: graph.links });
  const summary = settled.state.groups[0];
  const expanded = expandRowSummary(settled.state, summary.id, { pin: true });
  assert.equal(expanded.ok, true);
  assert.equal(expanded.state.groups.some(group => group.id === summary.id), false);
  assert.ok(expanded.state.pinnedOpen.includes(summary.key));
  const { pos, level, scale } = layoutOf(graph);
  const stillOpen = updateRowSummaryLod(expanded.state, {
    nodes: graph.nodes, links: graph.links, positions: pos, levels: level, cameraScale: scale,
  });
  assert.equal(stillOpen.groups.some(group => group.key === summary.key), false, 'pinned summary stays expanded');
});

test('edges into summarized nodes rewire with aggregated counts', () => {
  const graph = overflowGraph();
  const settled = settleRowSummaries({ nodes: graph.nodes, links: graph.links });
  assert.ok(settled.view.metaEdges.length >= 1, 'boundary links should rewire onto summaries');
  const counted = settled.view.metaEdges.find(edge => edge.count > 1);
  assert.ok(counted, 'aggregated meta-edge count missing');
  assert.match(String(counted.label || ''), /×\d+/);
  const hidden = new Set(settled.view.hiddenMembers);
  for (const link of settled.view.links) {
    assert.equal(hidden.has(link.source), false);
    assert.equal(hidden.has(link.target), false);
  }
});

test('search or selection reveals a hidden summary member', () => {
  const graph = overflowGraph();
  const settled = settleRowSummaries({ nodes: graph.nodes, links: graph.links });
  const member = settled.state.groups[0].members[0];
  assert.ok(summaryForMember(settled.state, member));
  const revealed = revealHiddenMember(settled.state, member);
  assert.equal(revealed.ok, true);
  assert.equal(summaryForMember(revealed.state, member), null);
  const view = rowSummaryView(revealed.state, { nodes: graph.nodes, links: graph.links, positions: settled.positions });
  assert.equal(view.hiddenMembers.includes(member), false);
  assert.ok(view.nodes.some(node => node.id === member));
});

test('access filtering keeps hidden nodes out of summary counts', () => {
  const graph = overflowGraph();
  const allowed = graph.nodes.map(node => node.id).filter(id => id !== 'id0' && id !== 'id1' && id !== 'id2');
  const settled = settleRowSummaries({ nodes: graph.nodes, links: graph.links, allowedIds: allowed });
  for (const group of settled.state.groups) {
    assert.equal(group.members.includes('id0'), false);
    assert.equal(group.count, group.members.length);
    assert.ok(group.members.every(id => allowed.includes(id)));
  }
  const view = rowSummaryView(settled.state, {
    nodes: graph.nodes, links: graph.links, positions: settled.positions, allowedIds: allowed,
  });
  assert.equal(view.nodes.some(node => node.id === 'id0'), false);
  const leaked = view.nodes.filter(node => node.rowSummary).flatMap(node => node.members || []);
  assert.equal(leaked.some(id => !allowed.includes(id)), false, 'summary members must stay inside the access filter');
  assert.equal(view.nodes.filter(node => node.rowSummary).every(node => node.count === (node.members || []).length), true);
});

test('SVG export uses the on-screen drawing while JSON keeps the full graph', () => {
  const graph = overflowGraph();
  const settled = settleRowSummaries({ nodes: graph.nodes, links: graph.links });
  const visibleIds = settled.view.nodes.map(node => node.id);
  const allIds = graph.nodes.map(node => node.id);
  const summaryIds = visibleIds.filter(isRowSummaryId);
  const svgIds = exportIdsForKind('svg', { visibleIds, allIds, summaryIds });
  const jsonIds = exportIdsForKind('json', { visibleIds, allIds, summaryIds });
  assert.deepEqual(svgIds, visibleIds);
  assert.equal(jsonIds.length, allIds.length);
  assert.ok(jsonIds.every(id => allIds.includes(id)));
  assert.equal(jsonIds.some(isRowSummaryId), false);
  assert.ok(svgIds.some(isRowSummaryId));
});

test('overflow keeps the nodes that fit and folds only the remainder', () => {
  const graph = overflowGraph();
  const { pos, level, scale } = layoutOf(graph);
  const groups = planRowSummaries({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level, cameraScale: scale });
  assert.equal(groups.length, 1, 'one parent group should form one overflow summary');
  const summary = groups[0];
  const hidden = new Set(summary.members);
  const visibleChildren = graph.nodes.filter(node => node.id !== 'root' && !hidden.has(node.id));
  assert.ok(visibleChildren.length >= 1, 'some real children should stay visible');
  assert.equal(summary.count, summary.members.length);
  assert.equal(visibleChildren.length + summary.count, 37);
  assert.match(summary.label, /^\+\d+ /);
  const view = rowSummaryView({ groups, collapsed: groups.map(group => group.key), pinnedOpen: [] }, {
    nodes: graph.nodes, links: graph.links, positions: pos,
  });
  assert.ok(view.nodes.some(node => node.id === 'root'), 'parent of visible children stays real');
  assert.equal(view.nodes.filter(node => !node.rowSummary && node.id !== 'root' && node.id !== 'other').length, visibleChildren.length);
});

test('zoomed expansion draws member nodes and no orphan edge labels', () => {
  const graph = overflowGraph();
  const { pos, level, scale } = layoutOf(graph);
  const settled = settleRowSummaries({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level });
  const zoomed = updateRowSummaryLod(settled.state, {
    nodes: graph.nodes, links: graph.links, positions: pos, levels: level, cameraScale: Math.max(1.5, scale * 40),
  });
  const view = rowSummaryView(zoomed, { nodes: graph.nodes, links: graph.links, positions: pos });
  const drawn = new Set(view.nodes.map(node => node.id));
  const member = settled.state.groups[0].members[0];
  if (!drawn.has(member)) {
    const expanded = expandRowSummary(settled.state, settled.state.groups[0].id, { pin: true });
    const opened = rowSummaryView(expanded.state, { nodes: graph.nodes, links: graph.links, positions: pos });
    assert.ok(opened.nodes.some(node => node.id === member), 'expanded member should be drawn');
    const openedIds = new Set(opened.nodes.map(node => node.id));
    for (const link of opened.links) {
      if (link.rowSummaryMeta) continue;
      assert.equal(edgeEndpointsDrawn(link, openedIds), true, 'edge label endpoints must both be drawn');
    }
  } else {
    assert.ok(view.nodes.some(node => node.id === member));
  }
  for (const link of view.links) {
    if (link.rowSummaryMeta) continue;
    assert.equal(edgeEndpointsDrawn(link, drawn), true);
  }
  assert.equal(edgeEndpointsDrawn({ source: 'root', target: 'missing' }, drawn), false);
});

test('footer, legend, and analytics counts exclude summaries', async () => {
  const { buildFiboGraph } = await import('../explore/demos/fibo/graph.js');
  const built = buildFiboGraph();
  const nodes = built.nodes.map(n => ({ id: n.id, type: n.label, label: n.props?.name || n.id }));
  const links = built.links.map((l, i) => ({ id: l.id || `e${i}`, source: l.from, target: l.to, type: l.type }));
  assert.deepEqual(realGraphCounts(nodes, links), { nodes: 259, links: 360 });
  const settled = settleRowSummaries({ nodes, links });
  const pollutedNodes = [...nodes, ...settled.view.nodes.filter(node => node.rowSummary)];
  const pollutedLinks = [...links, ...settled.view.metaEdges];
  assert.deepEqual(realGraphCounts(pollutedNodes, pollutedLinks), { nodes: 259, links: 360 });
  const types = new Set(nodes.map(node => node.type));
  assert.equal(types.has('all'), false);
  assert.equal(types.has('Summary'), false);
  assert.ok(settled.view.nodes.filter(node => !node.rowSummary).length > settled.state.groups.length, 'fit view should keep mostly real nodes');
});

test('zoom updates stay inside a layout-call and frame-time budget', () => {
  const graph = overflowGraph();
  const { pos, level, scale } = layoutOf(graph);
  resetRowSummaryLayoutCalls();
  const settled = settleRowSummaries({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level });
  const afterSettle = rowSummaryLayoutCalls();
  assert.ok(afterSettle <= 2, `settle layout calls ${afterSettle}`);
  const t0 = performance.now();
  let state = settled.state;
  for (let i = 0; i < 40; i++) {
    state = updateRowSummaryLod(state, {
      nodes: graph.nodes, links: graph.links, positions: pos, levels: level,
      cameraScale: scale * (1 + i * 0.02),
    });
  }
  const elapsed = performance.now() - t0;
  assert.equal(rowSummaryLayoutCalls(), afterSettle, 'zoom LOD must not re-run layout');
  // Windows CI measured 96.6 ms for these 40 plans. The layout-call check is the
  // hard budget; the clock only fails a zoom path that starts laying out again.
  assert.ok(elapsed < 250, `40 zoom plans took ${elapsed.toFixed(1)} ms`);
});

test('FIBO fit-to-screen summaries clear rendered close pairs', async () => {
  const { buildFiboGraph } = await import('../explore/demos/fibo/graph.js');
  const built = buildFiboGraph();
  const nodes = built.nodes.map(n => ({ id: n.id, type: n.label, label: n.props?.name || n.id }));
  const links = built.links.map(l => ({ source: l.from, target: l.to, type: l.type }));
  const before = layoutOf({ nodes, links });
  assert.ok(closePairs(nodes, before.pos) > 100, 'baseline FIBO fit should still be crowded');
  const settled = settleRowSummaries({ nodes, links, positions: before.pos, levels: before.level });
  assert.ok(settled.state.groups.length >= 1, 'FIBO fit-to-screen should form summaries');
  assert.equal(closePairs(settled.view.nodes, settled.view.positions), 0);
});
