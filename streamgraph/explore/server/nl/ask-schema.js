// Live graph schema for the local Ask prompt: types, property names, link types.
// Record values never go into the prompt. Hidden types and fields are left out
// because the caller already filtered the visible graph.

const SKIP_PROP = k => !k || k.startsWith('_') || k === 'marking' || k === 'property_markings' || k === 'key';

export function schemaFromVisibleGraph(graph = {}) {
  const nodeTypes = [...new Set((graph.types || []).map(String))].sort();
  const properties = {};
  for (const type of nodeTypes) {
    const fields = (graph.fields?.[type] || []).map(String).filter(f => !SKIP_PROP(f)).sort();
    properties[type] = fields;
  }
  const linkTypes = [...new Set((graph.links || []).map(l => l.type).filter(Boolean).map(String))].sort();
  const linkEnds = {};
  const byId = new Map((graph.nodes || []).map(n => [n.id, n]));
  for (const link of graph.links || []) {
    if (!link?.type) continue;
    const slot = (linkEnds[link.type] ??= { from: new Set(), to: new Set() });
    const a = byId.get(link.s ?? link.fromId);
    const b = byId.get(link.t ?? link.toId);
    if (a?.type) slot.from.add(a.type);
    if (b?.type) slot.to.add(b.type);
  }
  const relationships = {};
  for (const type of linkTypes) {
    const ends = linkEnds[type] || { from: new Set(), to: new Set() };
    relationships[type] = { from: [...ends.from].sort(), to: [...ends.to].sort() };
  }
  return { nodeTypes, properties, linkTypes, relationships };
}

export function schemaForPrompt(schema) {
  return {
    nodeTypes: schema.nodeTypes,
    properties: schema.properties,
    linkTypes: schema.linkTypes,
    relationships: schema.relationships,
  };
}

export function schemaHasType(schema, type) {
  return !!type && schema.nodeTypes.includes(type);
}

export function schemaHasField(schema, type, field) {
  if (!field) return false;
  if (field === 'label' || field === 'type' || field === 'name') return true;
  if (type) return (schema.properties[type] || []).includes(field);
  return Object.values(schema.properties).some(fields => fields.includes(field));
}

export function schemaHasLink(schema, type) {
  return !type || schema.linkTypes.includes(type);
}
