// Connect-model dropdown: curated ids for paid and hosted presets, free text for Ollama and custom URLs.
// Embedding tags are not offered as chat models. Plain text only (no innerHTML).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { presetCatalog } from '../src/llm/model-picker.js';

class Node {
  constructor(tag) {
    this.tagName = tag === '#text' ? '#text' : String(tag).toUpperCase();
    this.nodeType = tag === '#text' ? 3 : 1;
    this.childNodes = [];
    this.attributes = new Map();
    this.className = '';
    this.hidden = false;
    this.disabled = false;
    this._value = '';
    this._valueSet = false;
    this._text = '';
    this.type = '';
    this.placeholder = '';
    this.title = '';
    this.multiple = false;
    this.size = 0;
    this.selected = false;
    this.checked = false;
    this.label = '';
    this.autocomplete = '';
  }
  get textContent() {
    if (this.childNodes.length) return this.childNodes.map(node => node.textContent).join('');
    return this._text;
  }
  set textContent(value) {
    this._text = value == null ? '' : String(value);
    this.childNodes = [];
  }
  set innerHTML(_value) {
    throw new Error('innerHTML is not allowed');
  }
  append(...kids) {
    for (const kid of kids) {
      const node = typeof kid === 'string' ? new Node('#text') : kid;
      if (typeof kid === 'string') node._text = kid;
      node.parentNode = this;
      this.childNodes.push(node);
    }
  }
  replaceChildren(...kids) {
    this.childNodes = [];
    this._text = '';
    if (kids.length) this.append(...kids);
  }
  setAttribute(name, value) { this.attributes.set(name, String(value)); }
  get options() {
    const out = [];
    const walk = node => {
      for (const child of node.childNodes) {
        if (child.tagName === 'OPTION') out.push(child);
        else if (child.childNodes?.length) walk(child);
      }
    };
    walk(this);
    return out;
  }
  get value() {
    if (this.tagName === 'SELECT') {
      const opts = this.options;
      const selected = opts.find(option => option.selected) || opts[0];
      if (!selected) return '';
      return selected._valueSet ? selected._value : selected.textContent;
    }
    if (this.tagName === 'OPTION') return this._valueSet ? this._value : this.textContent;
    return this._value;
  }
  set value(v) {
    const next = v == null ? '' : String(v);
    if (this.tagName === 'SELECT') {
      for (const option of this.options) {
        const optionValue = option._valueSet ? option._value : option.textContent;
        option.selected = optionValue === next;
      }
      return;
    }
    this._valueSet = true;
    this._value = next;
  }
  get selectedOptions() { return this.options.filter(option => option.selected); }
}

function installDocument() {
  globalThis.document = {
    createElement: tag => new Node(tag),
    createTextNode: text => {
      const node = new Node('#text');
      node._text = String(text);
      return node;
    },
  };
}

function all(node, out = []) {
  out.push(node);
  for (const child of node.childNodes || []) all(child, out);
  return out;
}
function byAria(root, label) {
  return all(root).filter(node => node.attributes?.get('aria-label') === label);
}

test('the connect form offers curated models and hides embedding tags', async () => {
  installDocument();
  const { renderModelsPanel } = await import('../explore/client/models-ui.js');
  const host = new Node('div');
  let posted = null;
  const state = {
    settingsOpen: true,
    backupPolicy: 'ask-first',
    backupChoices: [{ id: 'ask-first', label: 'Ask first' }, { id: 'local-only', label: 'Local only' }, { id: 'off', label: 'Off' }],
    defaults: { chat: 'local-llama' },
    models: [
      { name: 'local-llama', label: 'Ollama / llama3.1:8b', model: 'llama3.1:8b', kind: 'chat', locality: 'local' },
      { name: 'nomic-embed', label: 'Ollama / nomic-embed-text', model: 'nomic-embed-text', kind: 'embed', locality: 'local' },
    ],
    view: {
      groups: [{
        id: 'local', label: 'Local (this computer)',
        models: [
          { name: 'local-llama', label: 'Ollama / llama3.1:8b', model: 'llama3.1:8b', kind: 'chat' },
          { name: 'nomic-embed', label: 'Ollama / nomic-embed-text', model: 'nomic-embed-text', kind: 'embed' },
          { name: 'bad', label: 'Ollama / bge-m3', model: 'bge-m3:latest', kind: 'chat' },
        ],
      }],
    },
    ollamaLocal: {
      reachable: true,
      models: [
        { name: 'nomic-embed-text:latest', label: 'Ollama / nomic-embed-text:latest', saved: false, kind: 'embed' },
        { name: 'qwen3:8b', label: 'Ollama / qwen3:8b', saved: false, kind: 'chat' },
      ],
    },
    presets: presetCatalog({ env: {} }),
  };
  renderModelsPanel(host, state, { onConnect: body => { posted = body; } });
  const chat = byAria(host, 'Model')[0];
  assert.deepEqual(chat.options.map(option => option.value), ['', 'local-llama']);
  const use = all(host).filter(node => node.tagName === 'BUTTON' && node.textContent === 'Use installed model');
  assert.equal(use.length, 1);
  const backup = byAria(host, 'Backup model list')[0];
  assert.deepEqual(backup.options.map(option => option.value), ['local-llama']);
  const modelId = byAria(host, 'Model id')[0];
  const choice = byAria(host, 'Model choice')[0];
  assert.equal(choice.hidden, true);
  assert.equal(choice.disabled, true);
  assert.equal(modelId.hidden, false);
  assert.equal(modelId.disabled, false);
  assert.match(modelId.placeholder, /qwen3:8b/);
  const tier = byAria(host, 'Model tier')[0];
  tier.value = 'paid';
  tier.onchange();
  assert.equal(byAria(host, 'Provider')[0].value, 'xai');
  assert.equal(choice.hidden, false);
  assert.equal(choice.disabled, false);
  assert.deepEqual(choice.options.map(option => option.value), ['grok-4', 'grok-4-fast-non-reasoning', 'grok-4-fast-reasoning', 'grok-3', 'grok-3-mini', '__custom__']);
  assert.equal(choice.options.at(-1).textContent, 'Custom model id…');
  assert.equal(choice.value, 'grok-4');
  assert.equal(modelId.hidden, true);
  assert.equal(modelId.disabled, true);
  all(host).find(node => node.tagName === 'BUTTON' && node.textContent === 'Save connection').onclick();
  assert.equal(posted.preset, 'xai');
  assert.equal(posted.model, 'grok-4');
  assert.equal(posted.keyRef, 'env:XAI_API_KEY');
  choice.value = '__custom__';
  choice.onchange();
  assert.equal(modelId.hidden, false);
  assert.equal(modelId.disabled, false);
  modelId.value = 'grok-custom';
  all(host).find(node => node.tagName === 'BUTTON' && node.textContent === 'Save connection').onclick();
  assert.equal(posted.model, 'grok-custom');
  const provider = byAria(host, 'Provider')[0];
  provider.value = 'openai';
  provider.onchange();
  assert.equal(choice.value, 'gpt-4.1');
  assert.equal(modelId.hidden, true);
  assert.equal(modelId.disabled, true);
  assert.deepEqual(choice.options.map(option => option.textContent).slice(0, 2), ['GPT-4.1', 'GPT-4.1 mini']);
  tier.value = 'open-source-hosted';
  tier.onchange();
  assert.equal(provider.value, 'openrouter');
  assert.equal(choice.options[0].value, 'openai/gpt-oss-20b');
  assert.equal(choice.options.at(-1).textContent, 'Custom model id…');
  provider.value = 'custom-hosted';
  provider.onchange();
  assert.equal(choice.hidden, true);
  assert.equal(modelId.hidden, false);
  assert.equal(modelId.disabled, false);
});
