const ENV_WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong';

/** Mark the rows that match the drawing selection. A wrong build leaves every row unmarked. */
export function linkedRows(items = [], selectedIds = []) {
  const selected = new Set(selectedIds);
  return items.map(item => ({ ...item, selected: ENV_WRONG ? false : selected.has(item.id) }));
}

/** One tree host. A wrong build draws the tree in both the inspector and the designer side. */
export function treePlacement({ linkedView = '', designerTree = false } = {}) {
  const wantsTree = linkedView === 'tree' || designerTree;
  if (ENV_WRONG) return { linked: wantsTree, designer: wantsTree };
  return { linked: wantsTree, designer: false };
}

/** Neighbours of one tree branch. A node already on the path is shown but not expanded. */
export function branchChildren(neighbours, nodeId, path = []) {
  const children = neighbours.get(nodeId) || [];
  if (ENV_WRONG) return { alreadyShown: false, children: path.length ? [] : children };
  if (path.includes(nodeId)) return { alreadyShown: true, children: [] };
  return { alreadyShown: false, children };
}

/** Group visible nodes by type, then list each node's neighbours. A wrong build leaves the tree empty. */
export function graphTree(nodes = [], links = []) {
  if (ENV_WRONG) return [];
  const byId = new Map(nodes.map(node => [node.id, node]));
  const neighbours = new Map(nodes.map(node => [node.id, []]));
  for (const link of links) {
    if (!byId.has(link.source) || !byId.has(link.target) || link.source === link.target) continue;
    const rel = link.type || '';
    neighbours.get(link.source).push({ id: link.target, label: byId.get(link.target).label, type: byId.get(link.target).type, rel });
    neighbours.get(link.target).push({ id: link.source, label: byId.get(link.source).label, type: byId.get(link.source).type, rel });
  }
  for (const list of neighbours.values()) list.sort((a, b) => a.label.localeCompare(b.label) || a.id.localeCompare(b.id) || a.rel.localeCompare(b.rel));
  const groups = new Map();
  for (const node of [...nodes].sort((a, b) => a.type.localeCompare(b.type) || a.label.localeCompare(b.label) || a.id.localeCompare(b.id))) {
    if (!groups.has(node.type)) groups.set(node.type, []);
    groups.get(node.type).push({ ...node, children: neighbours.get(node.id) });
  }
  return [...groups.entries()].map(([type, items]) => ({ type, nodes: items }));
}

/** Mark the selected node and every tree row that shows that same node. */
export function markTreeSelection(groups = [], selectedIds = []) {
  const selected = new Set(selectedIds);
  const on = id => ENV_WRONG ? false : selected.has(id);
  return groups.map(group => ({
    ...group,
    nodes: group.nodes.map(node => ({
      ...node,
      selected: on(node.id),
      children: (node.children || []).map(child => ({ ...child, selected: on(child.id) })),
    })),
  }));
}

/** Attributes shown by the inspector for the selected item. */
export function inspectorFields(item) {
  if (!item || ENV_WRONG) return [];
  const properties = item.properties && typeof item.properties === 'object' ? item.properties : {};
  return [
    { name: 'id', value: item.id || '' },
    { name: 'type', value: item.type || '' },
    { name: 'label', value: item.label || '' },
    ...Object.entries(properties).map(([name, value]) => ({ name, value: typeof value === 'object' ? JSON.stringify(value) : String(value ?? '') })),
  ];
}
