// Models / Brain picker. Plain text only: model names and presets go through textContent.
// Embedding-only names mirror isEmbedModelName in src/llm/model-picker.js. This file stays free of Node imports.
const EMBED_NAME = /embed(?:ding)?|bge-|e5-|all-minilm|snowflake-arctic-embed|mxbai-embed|nomic-embed|text-embedding|jina-embeddings|gte-/i;
const CUSTOM_MODEL = '__custom__';

function embedListed(model) {
  if (!model || model.kind === 'embed') return true;
  return EMBED_NAME.test(`${model.model || ''}\n${model.name || ''}\n${model.id || ''}`);
}
function el(tag, text, className) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function activeModel(state) {
  const name = state?.activeName || state?.defaults?.chat;
  const groups = state?.view?.groups || [];
  for (const group of groups) {
    const found = (group.models || []).find(model => model.name === name);
    if (found) return found;
  }
  return (state?.models || []).find(model => model.name === name) || state?.view?.active || null;
}

function addOptions(select, state) {
  const groups = state?.view?.groups || [];
  const current = state?.activeName || state?.defaults?.chat || '';
  const placeholder = el('option', 'Choose a model');
  placeholder.value = '';
  select.append(placeholder);
  for (const group of groups) {
    const block = document.createElement('optgroup');
    block.label = group.label || group.id;
    for (const model of group.models || []) {
      if (embedListed(model)) continue;
      const option = el('option', model.label || model.name);
      option.value = model.name;
      if (model.name === current) option.selected = true;
      block.append(option);
    }
    if (block.childNodes.length) select.append(block);
  }
}

function localityPill(model) {
  const remote = model?.locality === 'remote';
  return el('span', remote ? 'Remote' : 'Local', `model-pill ${remote ? 'remote' : 'local'}`);
}

function exportBox(state, handlers) {
  const label = el('label', null, 'model-export');
  const box = document.createElement('input');
  box.type = 'checkbox';
  box.checked = state?.exportOptIn === true;
  box.setAttribute('aria-label', 'Allow sending cached article text to this remote model');
  box.onchange = () => handlers.onExport?.(box.checked === true);
  label.append(box, document.createTextNode(' Allow sending cached article text to this remote model'));
  return label;
}

/** Compact row used beside Extract entities: Provider / model, locality, settings. */
export function renderModelStrip(host, state, handlers = {}) {
  host.replaceChildren();
  const row = el('div', null, 'model-strip');
  row.append(el('span', 'Model', 'muted'));
  const select = document.createElement('select');
  select.setAttribute('aria-label', 'Model');
  addOptions(select, state);
  select.onchange = () => handlers.onSelect?.(select.value);
  const model = activeModel(state);
  const gear = el('button', 'Settings');
  gear.type = 'button';
  gear.title = 'Model settings';
  gear.onclick = () => handlers.onOpen?.();
  row.append(select, localityPill(model), gear);
  host.append(row);
  if (model?.locality === 'remote') {
    host.append(el('p', 'Remote · leaves this computer', 'model-remote-badge'));
    host.append(exportBox(state, handlers));
  }
}

function fillPresetSelect(select, presets, tier) {
  const current = select.value;
  select.replaceChildren();
  const ids = [];
  for (const preset of presets || []) {
    if (preset.tier !== tier) continue;
    const option = el('option', preset.label);
    option.value = preset.id;
    select.append(option);
    ids.push(preset.id);
  }
  select.value = ids.includes(current) ? current : (ids[0] || '');
}

function setShown(node, shown) {
  node.hidden = shown !== true;
  node.disabled = shown !== true;
}

function typedModel(preset) {
  return !preset || preset.tier === 'local' || preset.customURL || !(preset.models || []).length;
}

function keyLine(preset, keyRef) {
  if (!preset) return { text: '', className: 'muted' };
  if (!preset.keyRequired && preset.tier === 'local') return { text: 'No API key. This model stays on this computer.', className: 'model-status ok' };
  const ref = keyRef || preset.keyRef || '';
  if (preset.keyEnv && ref === `env:${preset.keyEnv}`) {
    return preset.keyConfigured
      ? { text: 'Key detected', className: 'model-status ok' }
      : { text: `Missing env var ${preset.keyEnv}. Set it in the environment or the secret store. The key is not saved in models.json.`, className: 'model-status missing' };
  }
  return { text: 'Use env:VAR_NAME or secret:<id>. The key itself is not stored.', className: 'muted' };
}

/** Brain panel: model selector, installed Ollama tags, backup policy, and connect form. */
export function renderModelsPanel(host, state, handlers = {}) {
  host.replaceChildren();
  const model = activeModel(state);
  host.append(el('p', 'Choose your own LLM', 'muted'));
  const row = el('div', null, 'model-row');
  row.append(el('span', 'Model'));
  const select = document.createElement('select');
  select.setAttribute('aria-label', 'Model');
  addOptions(select, state);
  select.onchange = () => handlers.onSelect?.(select.value);
  const gear = el('button', 'Settings');
  gear.type = 'button';
  gear.setAttribute('aria-expanded', state?.settingsOpen ? 'true' : 'false');
  gear.onclick = () => handlers.onToggleSettings?.();
  row.append(select, localityPill(model), gear);
  host.append(row);
  if (model) host.append(el('p', model.label || model.name));
  if (model?.locality === 'remote') {
    host.append(el('p', 'Remote · leaves this computer', 'model-remote-badge'));
    host.append(exportBox(state, handlers));
  }
  const ollama = state?.ollamaLocal;
  if (ollama && !ollama.reachable) host.append(el('p', ollama.error || 'Ollama is offline. Nothing was downloaded.', 'muted'));
  if (ollama?.defaultMissing) {
    host.append(el('p', `${ollama.defaultModel} is not installed. Pick an installed model below. Nothing is downloaded.`));
  }
  const unsaved = (ollama?.models || []).filter(item => !item.saved && !embedListed(item));
  if (unsaved.length) {
    host.append(el('p', 'Installed on this computer', 'model-group'));
    for (const item of unsaved) {
      const line = el('div', null, 'model-installed');
      line.append(el('span', item.label || `Ollama / ${item.name}`));
      const use = el('button', 'Use installed model');
      use.type = 'button';
      use.onclick = () => handlers.onUseInstalled?.(item.name);
      line.append(document.createTextNode(' '), use);
      host.append(line);
    }
  }
  const settings = el('div', null, 'model-settings');
  settings.hidden = !state?.settingsOpen;
  settings.append(el('p', 'Backup models', 'model-group'));
  const backup = document.createElement('select');
  backup.setAttribute('aria-label', 'Backup models');
  const policy = state?.backupPolicy || 'ask-first';
  for (const choice of state?.backupChoices || [{ id: 'ask-first', label: 'Ask first' }, { id: 'local-only', label: 'Local only' }, { id: 'off', label: 'Off' }]) {
    const option = el('option', choice.label);
    option.value = choice.id;
    if (choice.id === policy) option.selected = true;
    backup.append(option);
  }
  backup.onchange = () => handlers.onBackup?.(backup.value);
  settings.append(backup);
  settings.append(el('p', 'Ask first never calls another model on its own, and a local model is never replaced by a remote one unless you pick that remote model and allow the export.', 'muted'));
  const picked = Array.isArray(state?.backupModels) ? state.backupModels : [];
  const multi = document.createElement('select');
  multi.multiple = true;
  multi.size = 4;
  multi.setAttribute('aria-label', 'Backup model list');
  for (const item of state?.models || []) {
    if (embedListed(item) || (item.kind && item.kind !== 'chat')) continue;
    const option = el('option', `${item.label || item.name} · ${item.locality === 'remote' ? 'Remote' : 'Local'}`);
    option.value = item.name;
    option.selected = picked.includes(item.name);
    multi.append(option);
  }
  multi.onchange = () => handlers.onBackupModels?.([...multi.selectedOptions].map(option => option.value));
  settings.append(multi);
  settings.append(el('p', 'Connect model', 'model-group'));
  const tier = document.createElement('select');
  tier.setAttribute('aria-label', 'Model tier');
  for (const [id, label] of [['local', 'Local (this computer)'], ['open-source-hosted', 'Open-source hosted'], ['paid', 'Paid cloud']]) {
    const option = el('option', label);
    option.value = id;
    tier.append(option);
  }
  const preset = document.createElement('select');
  preset.setAttribute('aria-label', 'Provider');
  const modelPick = document.createElement('select');
  modelPick.setAttribute('aria-label', 'Model choice');
  const modelId = document.createElement('input');
  modelId.type = 'text';
  modelId.placeholder = 'model id';
  modelId.setAttribute('aria-label', 'Model id');
  const base = document.createElement('input');
  base.type = 'text';
  base.placeholder = 'http://127.0.0.1:…';
  base.setAttribute('aria-label', 'Base URL');
  const keyRef = document.createElement('input');
  keyRef.type = 'text';
  keyRef.placeholder = 'env:VAR_NAME';
  keyRef.setAttribute('aria-label', 'keyRef');
  keyRef.autocomplete = 'off';
  const status = el('p', '', 'muted');
  let shownPreset = '';
  const fillModelChoices = chosen => {
    modelPick.replaceChildren();
    if (typedModel(chosen)) {
      setShown(modelPick, false);
      setShown(modelId, true);
      modelId.value = '';
      modelId.placeholder = chosen?.id === 'ollama' ? 'Ollama tag, such as qwen3:8b' : 'model id';
      return;
    }
    for (const model of chosen.models) {
      if (embedListed(model)) continue;
      const option = el('option', model.label || model.id);
      option.value = model.id;
      modelPick.append(option);
    }
    const custom = el('option', 'Custom model id…');
    custom.value = CUSTOM_MODEL;
    modelPick.append(custom);
    const first = chosen.models.find(model => !embedListed(model));
    modelPick.value = first?.id || CUSTOM_MODEL;
    setShown(modelPick, true);
    setShown(modelId, modelPick.value === CUSTOM_MODEL);
    modelId.value = '';
  };
  const sync = () => {
    fillPresetSelect(preset, state?.presets, tier.value);
    const chosen = (state?.presets || []).find(item => item.id === preset.value) || null;
    const presetChanged = (chosen?.id || '') !== shownPreset;
    shownPreset = chosen?.id || '';
    base.hidden = !chosen?.customURL;
    if (chosen?.baseURL && chosen.customURL) base.placeholder = chosen.baseURL;
    if (chosen?.keyRef && !keyRef.value) keyRef.value = chosen.keyRef;
    if (presetChanged) fillModelChoices(chosen);
    const line = keyLine(chosen, keyRef.value.trim());
    status.textContent = line.text;
    status.className = line.className;
  };
  tier.onchange = () => { keyRef.value = ''; sync(); };
  preset.onchange = () => { keyRef.value = ''; sync(); };
  modelPick.onchange = () => {
    const custom = modelPick.value === CUSTOM_MODEL;
    setShown(modelId, custom);
    if (custom) {
      modelId.value = '';
      modelId.placeholder = 'model id';
    }
  };
  keyRef.oninput = () => sync();
  sync();
  const save = el('button', 'Save connection');
  save.type = 'button';
  save.onclick = () => {
    const chosen = (state?.presets || []).find(item => item.id === preset.value);
    const custom = !modelPick.disabled && modelPick.value === CUSTOM_MODEL;
    const typed = modelPick.disabled || modelPick.hidden || custom;
    handlers.onConnect?.({
      preset: preset.value,
      model: typed ? modelId.value.trim() : modelPick.value,
      baseURL: chosen?.customURL ? base.value.trim() : undefined,
      keyRef: keyRef.value.trim(),
      tier: tier.value,
    });
  };
  settings.append(tier, preset, modelPick, modelId, base, keyRef, status, save);
  const test = el('button', 'Test');
  test.type = 'button';
  test.onclick = () => handlers.onTest?.(model?.name);
  settings.append(document.createTextNode(' '), test);
  host.append(settings);
}
