// Ask box on /explore: classic questions and analytics intents.
// The server parses the question, applies access rules, and runs the same
// Analyze / insight / motif computations the panels use. The drawing only
// highlights or encodes what the server returns.

const $ = s => document.querySelector(s);

function collectVisibleIds(api) {
  const { graph, S } = api;
  const renderer = api.renderer?.();
  const hidden = new Set(S.supernodeHidden || []);
  const ids = [];
  graph.forEachNode(id => {
    if (hidden.has(id)) return;
    if (renderer?.getNodeState(id)?.isHidden) return;
    ids.push(id);
  });
  return ids;
}

function currentMode() {
  const sel = $('#ask-mode');
  return sel?.value || 'rules';
}

function showPlan(result) {
  const box = $('#ask-plan-box');
  const area = $('#ask-plan');
  const query = $('#ask-query');
  if (!box || !area) return;
  const plan = result?.plan && (result.mode === 'local' || result.query);
  box.hidden = !plan;
  if (!plan) {
    area.value = '';
    if (query) query.textContent = '';
    return;
  }
  area.value = JSON.stringify(result.plan, null, 2);
  if (query) query.textContent = result.query || result.cypher || '';
}

function showAnswer(text, { bad = false } = {}) {
  const panel = $('#ask-answer');
  const banner = $('#ask-banner');
  if (panel) {
    panel.textContent = text || '';
    panel.classList.toggle('bad', !!bad);
  }
  if (banner) {
    banner.hidden = !text;
    const short = String(text || '').split(/(?<=\.)\s/)[0] || text || '';
    banner.textContent = short.length > 180 ? `${short.slice(0, 177)}…` : short;
    banner.title = text || '';
    banner.classList.toggle('bad', !!bad);
  }
}

function applyAskResult(api, result) {
  const nodeIds = (result.nodeIds || result.ids || []).filter(id => api.graph.hasNode(id));
  const linkIds = (result.linkIds || []).filter(id => api.graph.hasEdge(id));
  api.S.insightIds = nodeIds.length || linkIds.length ? { nodeIds, linkIds } : null;
  api.S.insightKey = nodeIds.length || linkIds.length ? 'ask' : null;
  api.S.motifIds = null;
  api.S.motifKey = null;
  api.S.pathIds = null;
  api.S.selected = new Set(nodeIds);
  api.S.selectedLinks = new Set(linkIds);
  if (result.values && result.encode === 'size-color' && api.mapTo) {
    const values = result.values;
    api.mapTo('size', { algo: result.metric || 'ask', kind: 'numeric', level: 'node', values, request: { scopeKind: 'visible' } });
    api.mapTo('color', { algo: result.metric || 'ask', kind: 'numeric', level: 'node', values, request: { scopeKind: 'visible' } });
  } else {
    api.clearEncodings?.();
  }
  api.applyHighlight();
  if (nodeIds.length === 1) api.fitCamera?.([nodeIds[0], ...api.graph.neighbors(nodeIds[0])]);
  else if (nodeIds.length > 1) api.fitCamera?.(nodeIds);
}

export async function runAsk(api, question, { plan = null } = {}) {
  const q = String(question || '').trim();
  if (!q && !plan) {
    showAnswer('Type a question first.', { bad: true });
    return null;
  }
  const ids = collectVisibleIds(api);
  const mode = currentMode();
  try { localStorage.setItem('sg-ask-mode', mode); } catch { /* private mode */ }
  const draft = new URLSearchParams(location.search).get('draft');
  const view = new URLSearchParams(location.search).get('view') || 'draft';
  const result = await api.send('/api/explore/nl-ask', { question: q || 'edited plan', ids, mode, plan: plan || undefined, ...(draft ? { draft, view } : {}) });
  const missing = (result.ids || result.nodeIds || []).filter(id => !api.graph.hasNode(id));
  if (missing.length && api.addItems && result.items?.length) api.addItems(result.items);
  else if (missing.length && api.searchGraph) {
    for (const id of missing.slice(0, 20)) {
      const label = id;
      try { await api.searchGraph(label); } catch { /* keep going */ }
    }
  }
  const fallback = result.fallback?.error ? ` Fell back to rules (${result.fallback.code}).` : '';
  const cost = result.cost?.warning ? ` ${result.cost.warning}` : '';
  showAnswer(`${result.answer || 'No answer.'}${fallback}${cost}`, { bad: result.understood === false || result.missing });
  showPlan(result);
  applyAskResult(api, result);
  return result;
}

export function clearAsk(api) {
  const input = $('#ask');
  if (input) input.value = '';
  showAnswer('');
  showPlan(null);
  api.S.insightIds = null;
  api.S.insightKey = null;
  api.clearEncodings?.();
  api.applyHighlight();
}

function ensureAskControls() {
  const section = $('#ask-section');
  if (!section || $('#ask-mode')) return;
  const label = document.createElement('label');
  label.className = 'small';
  label.append('Ask mode ');
  const sel = document.createElement('select');
  sel.id = 'ask-mode';
  sel.setAttribute('aria-label', 'Ask mode');
  for (const [value, text] of [['rules', 'Rules'], ['local', 'Local model'], ['auto', 'Auto']]) {
    const opt = document.createElement('option');
    opt.value = value;
    opt.textContent = text;
    sel.append(opt);
  }
  label.append(sel);
  section.insertBefore(label, $('#ask'));
  const box = document.createElement('details');
  box.id = 'ask-plan-box';
  box.hidden = true;
  box.innerHTML = '<summary>Generated plan</summary><textarea id="ask-plan" rows="5" spellcheck="false" aria-label="Generated query plan"></textarea><pre id="ask-query" class="small"></pre><div class="row"><button type="button" id="ask-plan-run">Run edited plan</button></div>';
  section.append(box);
}

export function bindAsk(api) {
  ensureAskControls();
  const input = $('#ask');
  const run = $('#ask-run');
  if (!input || !run) return;
  run.onclick = () => runAsk(api, input.value).catch(err => showAnswer(err.message, { bad: true }));
  input.onkeydown = e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runAsk(api, input.value).catch(err => showAnswer(err.message, { bad: true }));
    }
  };
  const clear = $('#ask-clear');
  if (clear) clear.onclick = () => clearAsk(api);
  const mode = $('#ask-mode');
  if (mode) {
    try { const saved = localStorage.getItem('sg-ask-mode'); if (saved) mode.value = saved; } catch { /* private mode */ }
    fetch('/api/explore/nl-ask').then(r => r.json()).then(s => {
      try { if (s?.mode && !localStorage.getItem('sg-ask-mode')) mode.value = s.mode; } catch { if (s?.mode) mode.value = s.mode; }
    }).catch(() => {});
  }
  const planRun = $('#ask-plan-run');
  if (planRun) planRun.onclick = () => {
    let plan = null;
    try { plan = JSON.parse($('#ask-plan')?.value || ''); } catch { showAnswer('The edited plan is not valid JSON.', { bad: true }); return; }
    runAsk(api, input.value, { plan }).catch(err => showAnswer(err.message, { bad: true }));
  };
}

export { collectVisibleIds };
