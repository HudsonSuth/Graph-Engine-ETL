// Deterministic layout-polish checks on fixture graphs.
// Fails if hierarchy rows drift, siblings lose their shared bus, blocks overlap,
// or a connector runs through a node that is not one of its ends.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeLayout, hierarchyLevels, layoutOptions } from '../explore/shared/layouts.js';
import { measureLayoutQuality, renderedNodeBoxes, renderedBoxGap } from '../explore/shared/layout-quality.js';
import { routeEdge, routeIsOrthogonal } from '../explore/shared/routing.js';
import { nodeBlockBox, boxesOverlap } from '../explore/shared/labels.js';
import { measureLayoutQuality as measureQuality } from '../explore/shared/layout-quality.js';

function treeFixture() {
  const nodes = [
    { id: 'r', type: 'Root', label: 'Root' },
    { id: 'a', type: 'Branch', label: 'Alpha' }, { id: 'b', type: 'Branch', label: 'Beta' },
    { id: 'a1', type: 'Leaf', label: 'A1' }, { id: 'a2', type: 'Leaf', label: 'A2' }, { id: 'a3', type: 'Leaf', label: 'A3' },
    { id: 'b1', type: 'Leaf', label: 'B1' }, { id: 'b2', type: 'Leaf', label: 'B2' },
  ];
  const links = [
    { source: 'r', target: 'a' }, { source: 'r', target: 'b' },
    { source: 'a', target: 'a1' }, { source: 'a', target: 'a2' }, { source: 'a', target: 'a3' },
    { source: 'b', target: 'b1' }, { source: 'b', target: 'b2' },
  ];
  return { nodes, links };
}

function shopFixture() {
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
  const pos = computeLayout({ nodes: graph.nodes, links: graph.links, options: { kind: 'hierarchy', incremental: false, orientation: 'down', routing: 'orthogonal' } });
  const { level } = hierarchyLevels(graph.nodes, graph.links, layoutOptions({ kind: 'hierarchy' }), new Set(), new Map());
  return { pos, level };
}

test('hierarchy fixture has zero node overlaps and same-layer nodes share y', () => {
  const graph = treeFixture();
  const { pos, level } = layoutOf(graph);
  const q = measureLayoutQuality({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level });
  assert.equal(q.nodeOverlaps, 0, `node overlaps ${q.nodeOverlaps}`);
  const byLevel = new Map();
  for (const n of graph.nodes) {
    const lv = level.get(n.id);
    if (!byLevel.has(lv)) byLevel.set(lv, []);
    byLevel.get(lv).push(pos.get(n.id).y);
  }
  for (const [lv, ys] of byLevel) {
    assert.ok(Math.max(...ys) - Math.min(...ys) < 1e-6, `level ${lv} y spread ${Math.max(...ys) - Math.min(...ys)}`);
  }
  assert.equal(q.alignedLayers, q.layers, 'every hierarchy layer should share one y');
  assert.equal(q.rowAlignment, 1);
  assert.equal(q.nodeOverlaps, 0);
});

test('each parent with two or more children uses one shared horizontal bus', () => {
  const graph = treeFixture();
  const { pos } = layoutOf(graph);
  const q = measureLayoutQuality({ nodes: graph.nodes, links: graph.links, positions: pos });
  assert.ok(q.parentsWithKids >= 3, 'fixture should have parents with several children');
  assert.equal(q.parentsSharedBus, q.parentsWithKids, `shared buses ${q.parentsSharedBus}/${q.parentsWithKids}`);
  const parent = pos.get('a');
  const kids = ['a1', 'a2', 'a3'].map(id => pos.get(id));
  const buses = kids.map(kid => {
    const points = routeEdge({ x: parent.x, y: parent.y }, { x: kid.x, y: kid.y }, {
      routing: 'orthogonal', layoutKind: 'hierarchy', orientation: 'down',
      sourceBox: nodeBlockBox({ x: parent.x, y: parent.y, label: 'Alpha', name: 'Alpha', type: 'Branch' }),
      targetBox: nodeBlockBox({ x: kid.x, y: kid.y, label: 'Leaf', name: 'Leaf', type: 'Leaf' }),
    });
    assert.equal(routeIsOrthogonal(points), true);
    const horiz = points.filter((p, i) => i && Math.abs(p.y - points[i - 1].y) < 1e-6 && Math.abs(p.x - points[i - 1].x) > 1);
    return horiz.length ? horiz[0].y : null;
  }).filter(y => y != null);
  assert.ok(buses.length >= 2);
  assert.ok(Math.max(...buses) - Math.min(...buses) < 1e-6, 'siblings do not share one bus');
});

test('no hierarchy connector passes through a non-endpoint node', () => {
  const graph = shopFixture();
  const { pos, level } = layoutOf(graph);
  const q = measureLayoutQuality({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level });
  assert.equal(q.edgesThroughNodes, 0, `edges through nodes: ${q.edgesThroughNodes}`);
  assert.equal(q.nodeOverlaps, 0, `node overlaps ${q.nodeOverlaps}`);
});

test('fixture crossings stay at or below the polished hierarchy budget', () => {
  const graph = shopFixture();
  const { pos, level } = layoutOf(graph);
  const q = measureLayoutQuality({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level });
  // Measured on this fixture after the polish pass. The budget is the post-fix count.
  assert.ok(q.crossings <= 4, `crossings ${q.crossings} exceeded the polished budget`);
  assert.ok(q.minSpacing >= 0, 'minimum spacing should be finite');
  assert.ok(q.aspect > 0.3, `aspect ${q.aspect}`);
  assert.equal(q.labelOverlaps, 0, `label overlaps ${q.labelOverlaps}`);
});

test('FIBO hierarchy keeps every layer on one row and every parent on one bus', async () => {
  const { buildFiboGraph } = await import('../explore/demos/fibo/graph.js');
  const built = buildFiboGraph();
  const nodes = built.nodes.map(n => ({ id: n.id, type: n.label, label: n.props?.name || n.id }));
  const links = built.links.map(l => ({ source: l.from, target: l.to, type: l.type }));
  const pos = computeLayout({ nodes, links, options: { kind: 'hierarchy', incremental: false, orientation: 'down' } });
  const { level } = hierarchyLevels(nodes, links, layoutOptions({ kind: 'hierarchy' }), new Set(), new Map());
  const q = measureLayoutQuality({ nodes, links, positions: pos, levels: level });
  assert.equal(q.rowAlignment, 1, `FIBO rowAlignment ${q.rowAlignment}`);
  assert.equal(q.busShare, 1, `FIBO busShare ${q.busShare}`);
  assert.equal(q.nodeOverlaps, 0, `FIBO node overlaps ${q.nodeOverlaps}`);
  assert.equal(q.edgesThroughNodes, 0, `FIBO edges through nodes ${q.edgesThroughNodes}`);
  assert.ok(q.crossings <= 432, `FIBO crossings ${q.crossings} rose above the pass-1 count`);
  assert.equal(q.labelOverlaps, 0, `FIBO label overlaps ${q.labelOverlaps}`);
});

test('fitted rows report rendered overlaps that layout-space boxes miss', () => {
  const nodes = Array.from({ length: 36 }, (_, i) => ({ id: `o${i}`, type: 'Order', label: `O${i + 1}` }));
  const links = nodes.slice(1).map((n, i) => ({ source: nodes[i].id, target: n.id }));
  const squeezed = new Map(nodes.map((n, i) => [n.id, { x: i * 70, y: 0 }]));
  const squeezedQuality = measureQuality({ nodes, links, positions: squeezed, labels: false });
  assert.equal(squeezedQuality.nodeOverlaps, 0, 'layout-space boxes still clear on the squeezed row');
  const scale = 1094 / (35 * 70);
  let unshrunk = 0;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodeBlockBox({ ...nodes[i], x: squeezed.get(nodes[i].id).x * scale, y: 0, name: nodes[i].label, fontSize: 7 }, 7);
      const b = nodeBlockBox({ ...nodes[j], x: squeezed.get(nodes[j].id).x * scale, y: 0, name: nodes[j].label, fontSize: 7 }, 7);
      if (a.x < b.x + b.w && a.x + a.w > b.x) unshrunk++;
    }
  }
  assert.ok(unshrunk > 0, 'the old layout-space check misses the fitted squeeze');
  const graph = shopFixture();
  const { pos, level } = layoutOf(graph);
  const q = measureQuality({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level });
  assert.equal(q.renderedOverlaps, 0, `shop fixture rendered overlaps ${q.renderedOverlaps}`);
  assert.equal(q.rowAlignment, 1);
  assert.equal(q.busShare, 1);
});

/** Pass-4 overlap check: 1180×720 fit, font-13 boxes, and a zero-pixel touch test. */
function pass4RenderedOverlaps(nodes, positions) {
  const placed = nodes.map(node => {
    const p = positions.get(node.id) || { x: 0, y: 0 };
    return { ...node, block: nodeBlockBox({ ...node, x: p.x, y: p.y, name: node.label, fontSize: 13 }, 13) };
  });
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const node of placed) {
    x0 = Math.min(x0, node.block.x); y0 = Math.min(y0, node.block.y);
    x1 = Math.max(x1, node.block.x + node.block.w); y1 = Math.max(y1, node.block.y + node.block.h);
  }
  const scale = Math.min(1180 / (x1 - x0), 720 / (y1 - y0));
  const fitted = nodes.map(node => {
    const p = positions.get(node.id) || { x: 0, y: 0 };
    const next = { ...node, x: p.x * scale, y: p.y * scale, name: node.label, fontSize: 13 };
    next.block = nodeBlockBox(next, 13);
    return next;
  });
  let overlaps = 0;
  for (let i = 0; i < fitted.length; i++) {
    for (let j = i + 1; j < fitted.length; j++) {
      if (boxesOverlap(fitted[i].block, fitted[j].block, 0)) overlaps++;
    }
  }
  return overlaps;
}

test('camera boxes catch Fleece, Trail Shoe, Ada Park, and Eli Novak touches the pass-4 metric missed', () => {
  const nodes = [
    { id: 'shoe', type: 'Product', label: 'Trail Shoe' },
    { id: 'fleece', type: 'Product', label: 'Fleece' },
    { id: 'ada', type: 'Customer', label: 'Ada Park' },
    { id: 'eli', type: 'Customer', label: 'Eli Novak' },
    { id: 'left', type: 'Warehouse', label: 'Austin' },
    { id: 'right', type: 'Warehouse', label: 'Reno' },
  ];
  const links = [
    { source: 'ada', target: 'shoe' }, { source: 'eli', target: 'fleece' },
    { source: 'shoe', target: 'left' }, { source: 'fleece', target: 'right' },
  ];
  // Centres sit 150 layout units apart. The pass-4 fit treats that as a clear row.
  // The Explore camera, stage padding, and 8 px gap show the drawn boxes touching.
  const positions = new Map([
    ['left', { x: -700, y: -400 }],
    ['right', { x: 700, y: -400 }],
    ['shoe', { x: -75, y: 0 }],
    ['fleece', { x: 75, y: 0 }],
    ['ada', { x: -75, y: 280 }],
    ['eli', { x: 75, y: 280 }],
  ]);
  assert.equal(pass4RenderedOverlaps(nodes, positions), 0, 'pass-4 metric reports no rendered overlap');
  const rendered = renderedNodeBoxes(nodes, positions);
  const byId = new Map(rendered.map(node => [node.id, node]));
  const shoeGap = renderedBoxGap(byId.get('shoe').block, byId.get('fleece').block);
  const customerGap = renderedBoxGap(byId.get('ada').block, byId.get('eli').block);
  assert.ok(shoeGap < 8, `Trail Shoe and Fleece gap ${shoeGap}`);
  assert.ok(customerGap < 8, `Ada Park and Eli Novak gap ${customerGap}`);
  const quality = measureQuality({ nodes, links, positions, labels: false });
  assert.ok(quality.renderedOverlaps >= 2, `rendered overlaps ${quality.renderedOverlaps}`);
});

test('shop fixture keeps row alignment, bus sharing, and clear labels', () => {
  const graph = shopFixture();
  const { pos, level } = layoutOf(graph);
  const q = measureLayoutQuality({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level });
  assert.equal(q.rowAlignment, 1, `shop rowAlignment ${q.rowAlignment}`);
  assert.equal(q.busShare, 1, `shop busShare ${q.busShare}`);
  assert.equal(q.nodeOverlaps, 0);
  assert.equal(q.renderedOverlaps, 0, `shop rendered overlaps ${q.renderedOverlaps}`);
  const rendered = renderedNodeBoxes(graph.nodes, pos);
  for (let i = 0; i < rendered.length; i++) {
    for (let j = i + 1; j < rendered.length; j++) {
      if (Math.abs(rendered[i].y - rendered[j].y) > 1) continue;
      const gap = renderedBoxGap(rendered[i].block, rendered[j].block);
      assert.ok(gap >= 8, `${rendered[i].name} and ${rendered[j].name} gap ${gap}`);
    }
  }
  assert.equal(q.labelOverlaps, 0, `shop label overlaps ${q.labelOverlaps}`);
  assert.equal(q.labelNodeOverlaps, 0, `shop label-node overlaps ${q.labelNodeOverlaps}`);
  assert.ok(q.crossings <= 17, `shop fixture crossings ${q.crossings}`);
});

test('layout quality reports crossings, overlaps, spacing, buses, and aspect', () => {
  const graph = treeFixture();
  const { pos, level } = layoutOf(graph);
  const q = measureLayoutQuality({ nodes: graph.nodes, links: graph.links, positions: pos, levels: level });
  for (const key of ['crossings', 'nodeOverlaps', 'labelOverlaps', 'labelNodeOverlaps', 'rowAlignment', 'busShare', 'edgesThroughNodes', 'minSpacing', 'aspect']) {
    assert.equal(typeof q[key], 'number', key);
  }
  assert.equal(q.rowAlignment, 1);
  assert.equal(q.busShare, 1);
});
