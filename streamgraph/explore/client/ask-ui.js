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

export async function runAsk(api, question) {
  const q = String(question || '').trim();
  if (!q) {
    showAnswer('Type a question first.', { bad: true });
    return null;
  }
  const ids = collectVisibleIds(api);
  const result = await api.send('/api/explore/nl-ask', { question: q, ids });
  const missing = (result.ids || result.nodeIds || []).filter(id => !api.graph.hasNode(id));
  if (missing.length && api.addItems && result.items?.length) api.addItems(result.items);
  else if (missing.length && api.searchGraph) {
    for (const id of missing.slice(0, 20)) {
      const label = id;
      try { await api.searchGraph(label); } catch { /* keep going */ }
    }
  }
  showAnswer(result.answer || 'No answer.', { bad: result.understood === false || result.missing });
  applyAskResult(api, result);
  return result;
}

export function clearAsk(api) {
  const input = $('#ask');
  if (input) input.value = '';
  showAnswer('');
  api.S.insightIds = null;
  api.S.insightKey = null;
  api.clearEncodings?.();
  api.applyHighlight();
}

export function bindAsk(api) {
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
}

export { collectVisibleIds };
