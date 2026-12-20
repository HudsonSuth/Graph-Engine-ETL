// Drawing templates, computed labels, filters, and tags for the Explore designer panel.
// These helpers stay free of the DOM so the same rules can be tested.

const ENV_WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong';

export const DEFAULT_DESIGNER = {
  templates: {},
  edgeTemplates: {},
  labelTemplate: '{label}',
  tooltipTemplate: '{label} · {type}',
  filterType: '',
  filterProperty: '',
  filterValue: '',
  tagFilter: '',
  tags: {},
};

function fieldValue(item, key) {
  if (!item) return '';
  if (key === 'label' || key === 'name') return item.label ?? item.name ?? '';
  if (key === 'type') return item.type ?? '';
  if (key === 'id') return item.id ?? '';
  if (key.startsWith('properties.')) return item.properties?.[key.slice(11)] ?? '';
  return item.properties?.[key] ?? item[key] ?? '';
}

/** Fill a label or tooltip template from one node or link. */
export function formatComputed(template, item) {
  if (ENV_WRONG) return '';
  const text = String(template || '{label}');
  return text.replace(/\{([a-zA-Z0-9_.]+)\}/g, (_, key) => {
    const value = fieldValue(item, key);
    return value == null ? '' : String(value);
  }).replace(/\s+/g, ' ').trim();
}

export function templateFor(designer, type) {
  return designer?.templates?.[type] || null;
}

export function edgeTemplateFor(designer, type) {
  return designer?.edgeTemplates?.[type] || null;
}

/** True when a node stays visible under the designer filter and tag filter. */
export function designerAllows(designer, item, id) {
  if (ENV_WRONG) return true;
  if (!designer || !item) return true;
  if (designer.filterType && item.type !== designer.filterType) return false;
  if (designer.filterProperty) {
    const value = String(fieldValue(item, designer.filterProperty) ?? '').toLowerCase();
    const want = String(designer.filterValue || '').toLowerCase();
    if (want && !value.includes(want)) return false;
  }
  if (designer.tagFilter) {
    const tags = designer.tags?.[id] || [];
    if (!tags.includes(designer.tagFilter)) return false;
  }
  return true;
}

export function addTag(tags, id, tag) {
  const next = { ...(tags || {}) };
  const clean = String(tag || '').trim();
  if (!id || !clean) return next;
  const current = new Set(next[id] || []);
  current.add(clean);
  next[id] = [...current];
  return next;
}

export function chartCounts(items = []) {
  if (ENV_WRONG) return [];
  const counts = new Map();
  for (const item of items) {
    const key = item?.type || '(none)';
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
