// Review drawer for staged OSINT extractions. Plain text only: no HTML from model output.
import { ENTITY_TYPES, MAX_ITEMS, RELATION_TYPES } from '../../src/article-extract/vocabulary.js';
import { renderModelStrip } from './models-ui.js';

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function pickKey(layerId, itemId) {
  return `${layerId}\t${itemId}`;
}

export function selectedOsintItems(picked) {
  return [...picked].slice(0, MAX_ITEMS).map(key => {
    const [layerId, itemId] = key.split('\t');
    return { layerId, itemId };
  });
}

/** List header and rows. The read-only card is not given actions. */
export function renderOsintRows(host, { sections, picked, onToggle, onOpen, onExtract, model }) {
  host.replaceChildren();
  const bar = el('div', null, 'osint-extract-bar');
  const count = picked.size;
  const button = el('button', count ? `Extract entities (${count})` : 'Extract entities');
  button.type = 'button';
  button.id = 'osint-extract';
  button.disabled = count < 1 || count > MAX_ITEMS;
  button.onclick = () => onExtract(selectedOsintItems(picked));
  bar.append(button);
  if (model) {
    const slot = el('div', null, 'osint-model-slot');
    renderModelStrip(slot, model.state, model.handlers);
    bar.append(slot);
  }
  if (count > MAX_ITEMS) bar.append(el('span', `Select at most ${MAX_ITEMS}`, 'muted'));
  host.append(bar);
  for (const section of sections) {
    host.append(el('p', section.label));
    const list = document.createElement('ul');
    const shown = section.items.slice(0, 200);
    for (const item of shown) {
      const li = document.createElement('li');
      const key = pickKey(section.id, item.itemId);
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = picked.has(key);
      box.setAttribute('aria-label', `Select ${item.title || item.itemId}`);
      box.onchange = () => onToggle(key, box.checked);
      li.append(box, document.createTextNode(' '));
      const title = el('button', item.title || item.itemId, 'osint-title');
      title.type = 'button';
      title.onclick = () => onOpen(item.full || item);
      li.append(title);
      if (item.locationLabel) li.append(document.createTextNode(' '), el('span', item.locationLabel, 'osint-approximate'));
      if (item.link) {
        const link = document.createElement('a');
        link.href = item.link;
        link.target = '_blank';
        link.rel = 'noreferrer noopener';
        link.textContent = item.link;
        li.append(document.createTextNode(' '), link);
      }
      list.append(li);
    }
    if (section.items.length > shown.length) list.append(el('li', `Showing ${shown.length} of ${section.items.length}`));
    host.append(list);
  }
}

function field(label, value, on) {
  const wrap = el('label', null, 'osint-field');
  wrap.append(el('span', label));
  const input = document.createElement('input');
  input.type = 'text';
  input.value = value || '';
  input.oninput = () => on(input.value);
  wrap.append(input);
  return wrap;
}

function typeSelect(kind, value, on) {
  const wrap = el('label', null, 'osint-field');
  wrap.append(el('span', 'Type'));
  const select = document.createElement('select');
  const options = kind === 'entity' ? ENTITY_TYPES : RELATION_TYPES;
  for (const type of options) {
    const option = el('option', type);
    option.value = type;
    if (type === value) option.selected = true;
    select.append(option);
  }
  if (value && !options.includes(value)) {
    const extra = el('option', value);
    extra.value = value;
    extra.selected = true;
    select.append(extra);
  }
  select.onchange = () => on(select.value);
  wrap.append(select);
  return wrap;
}

function rowView(row, onReview) {
  const box = el('article', null, 'osint-extract-row');
  box.append(el('p', 'AI-extracted · unverified', 'osint-ai-badge'));
  const patch = {
    type: row.type,
    ...(row.kind === 'entity' ? { name: row.name || '', attachTo: row.attachTo || '' } : { from: row.from || '', to: row.to || '' }),
  };
  box.append(el('p', `${row.kind} · ${row.publisher || row.layerId || ''} · ${row.itemId || ''}`, 'muted'));
  box.append(typeSelect(row.kind === 'entity' ? 'entity' : 'relation', row.type, value => { patch.type = value; }));
  if (row.kind === 'entity') {
    box.append(field('Name', row.name, value => { patch.name = value; }));
    if (row.possibleMatches?.length) {
      box.append(el('p', 'Possible graph matches (read only)', 'muted'));
      const select = document.createElement('select');
      select.append(el('option', 'Create a new node'));
      select.options[0].value = '';
      for (const match of row.possibleMatches) {
        const option = el('option', `${match.name} (${match.label})`);
        option.value = match.id;
        if (row.attachTo === match.id) option.selected = true;
        select.append(option);
      }
      select.onchange = () => { patch.attachTo = select.value; };
      box.append(select);
    }
  } else {
    box.append(field('From', row.from, value => { patch.from = value; }));
    box.append(field('To', row.to, value => { patch.to = value; }));
    if (row.kind === 'cross-relation') box.append(el('p', 'Cross-article link', 'muted'));
  }
  const quote = el('p', null, 'osint-evidence');
  quote.append(el('span', 'Evidence: '), document.createTextNode(row.evidence?.quote || ''));
  box.append(quote);
  if (row.url) box.append(el('p', row.url, 'muted'));
  const actions = el('div', null, 'row');
  const reject = el('button', 'Reject');
  reject.type = 'button';
  reject.onclick = () => onReview({ decision: 'reject', id: row.id });
  const accept = el('button', 'Accept');
  accept.type = 'button';
  accept.onclick = () => onReview({ decision: 'accept', id: row.id, patch });
  actions.append(reject, accept);
  box.append(actions);
  return box;
}

export function renderExtractDrawer(host, payload, onReview) {
  host.replaceChildren();
  const pending = payload?.pending || [];
  host.append(el('h3', 'Article extraction'));
  host.append(el('p', 'AI-extracted · unverified', 'osint-ai-badge'));
  if (!pending.length) {
    host.append(el('p', 'No staged candidates.', 'muted'));
    return;
  }
  const entities = pending.filter(row => row.kind === 'entity');
  const intra = pending.filter(row => row.kind === 'relation');
  const cross = pending.filter(row => row.kind === 'cross-relation');
  const section = (title, rows) => {
    if (!rows.length) return;
    host.append(el('h4', title));
    for (const row of rows) host.append(rowView(row, onReview));
  };
  section('Entities', entities);
  section('Relationships', intra);
  section('Cross-article relationships', cross);
  const all = el('button', 'Accept all staged');
  all.type = 'button';
  all.onclick = () => onReview({ decision: 'accept', ids: pending.map(row => row.id) });
  host.append(all);
}
