import { MASK } from '../abac/engine.js';
import { REDACTED, openRecord, policyFor } from '../markings.js';

const hiddenValue = v => v === MASK || v === REDACTED;

export async function buildAccess({ engine = null, subject = null, graph = null, markings = null, action = 'query', env = { via: 'api' }, allowDataset = null, datasetRoles = null } = {}) {
  const policy = markings?.compiled ? markings : (graph ? policyFor(graph) : null);
  const labels = new Set();
  if (graph) {
    for (const n of graph.nodes()) labels.add(n.label);
    for (const e of graph.edges()) labels.add(e.type);
  }
  const allowed = new Set();
  if (!engine || !subject) {
    for (const l of labels) allowed.add(l);
  } else {
    for (const l of labels) {
      if ((await engine.decide({ subject, action, entity: l, env })).allow) allowed.add(l);
    }
  }

  const datasetOk = (record) => {
    if (typeof allowDataset === 'function' && !allowDataset(record)) return false;
    if (!datasetRoles || !subject) return true;
    return datasetRoles.allowsNode(subject, record, 'viewer', subject?.datasetRoles);
  };
  const markedNode = (node) => {
    if (!node) return null;
    if (!allowed.has(node.label)) return null;
    if (!datasetOk(node)) return null;
    if (!policy) return node;
    const opened = openRecord({ id: node.id, label: node.label, type: node.label, props: node.props }, policy, { path: 'query' });
    if (!opened) return null;
    return opened.props === node.props ? node : { ...node, props: opened.props };
  };
  const markedEdge = (edge) => {
    if (!edge) return null;
    if (!allowed.has(edge.type)) return null;
    if (typeof allowDataset === 'function' && !allowDataset(edge)) return null;
    if (datasetRoles && subject && graph) {
      const from = graph.getNode(edge.from), to = graph.getNode(edge.to);
      if (!from || !to || !datasetOk(from) || !datasetOk(to)) return null;
    }
    if (!policy) return edge;
    const opened = openRecord({ id: edge.id, label: edge.type, type: edge.type, props: edge.props }, policy, { path: 'query' });
    if (!opened) return null;
    return opened.props === edge.props ? edge : { ...edge, props: opened.props };
  };

  const canSeeProp = (type, field) => {
    if (field === 'key' || field === 'label' || field === 'type') return true;
    if (engine && subject && !engine.visible(subject, type, field)) return false;
    return true;
  };

  const maskNode = (node) => {
    const seen = markedNode(node);
    if (!seen) return null;
    if (!engine || !subject) return seen;
    return engine.viewNode(subject, seen);
  };
  const maskEdge = (edge) => {
    const seen = markedEdge(edge);
    if (!seen) return null;
    if (!engine || !subject) return seen;
    return { ...seen, props: engine.maskProps(subject, seen.type, seen.props).props };
  };

  return {
    allowed,
    policy,
    visibleNode: markedNode,
    visibleEdge: markedEdge,
    canSeeProp,
    maskNode,
    maskEdge,
    hiddenValue,
    refuseHiddenFilter(type, field) {
      if (!canSeeProp(type, field)) {
        const err = new Error(`You can't filter on "${field}" because it is hidden for you.`);
        err.code = 'hidden';
        err.status = 403;
        throw err;
      }
    },
  };
}

export function openAccess() {
  return {
    allowed: null,
    visibleNode: n => n,
    visibleEdge: e => e,
    canSeeProp: () => true,
    maskNode: n => n,
    maskEdge: e => e,
    hiddenValue,
    refuseHiddenFilter() {},
  };
}
