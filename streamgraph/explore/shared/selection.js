const ENV_WRONG = typeof process !== 'undefined' && process.env?.LAYOUT_IMPL === 'wrong';

/** Mark the rows that match the drawing selection. A wrong build leaves every row unmarked. */
export function linkedRows(items = [], selectedIds = []) {
  const selected = new Set(selectedIds);
  return items.map(item => ({ ...item, selected: ENV_WRONG ? false : selected.has(item.id) }));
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
