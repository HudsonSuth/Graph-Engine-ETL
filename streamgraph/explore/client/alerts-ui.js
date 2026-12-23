// Explore alerts drawer. Every string from the server is assigned with textContent.
// Convergence cells posted for scheduling are metadata only: cell, counts, labels. No item titles or record values.

const SEVERITIES = new Set(['high', 'critical', 'warn', 'error']);
let pending = [];
let postTimer = null;

export function publishAlertCells(flags) {
  pending = (Array.isArray(flags) ? flags : []).map(flag => ({
    cell: flag?.cell,
    distinctTypes: flag?.distinctTypes,
    severity: flag?.priority || flag?.severity,
    layers: Array.isArray(flag?.layerIds) ? flag.layerIds : flag?.layers,
    includesExternalData: flag?.includesExternalData === true,
    externalLabel: flag?.externalLabel || null,
    trust: flag?.trust || null,
  })).filter(cell => typeof cell.cell === 'string' && cell.cell);
  clearTimeout(postTimer);
  postTimer = setTimeout(() => {
    fetch('/api/alerts/ingest', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ cells: pending }),
    }).catch(() => {});
  }, 1000);
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function pill(severity) {
  const known = SEVERITIES.has(severity) ? severity : '';
  return el('span', `alert-pill${known ? ` ${known}` : ''}`, severity || 'alert');
}

export function installAlerts({ $, toast, ensureMap, setMapMode, mapView, send }) {
  const badge = $('#alerts-badge');
  const drawer = $('#alerts-drawer');
  if (!badge || !drawer || !send) return;
  const count = $('#alerts-count');
  const list = $('#alerts-list');
  const rulesHost = $('#alert-rules');
  const note = $('#alerts-rule-note');
  const summary = $('#alerts-health-summary');
  const form = $('#alert-rule-form');
  let alerts = [];
  let rules = [];
  let healthLine = 'Flow health has not been reported yet.';

  const splitList = value => String(value || '').split(',').map(part => part.trim()).filter(Boolean);

  function paintSummary(extra) {
    if (!summary) return;
    const flowAlerts = alerts.filter(alert => alert.type === 'flow-health' && !alert.acked);
    const bits = flowAlerts.slice(0, 3).map(alert => `${alert.severity || 'alert'} ${alert.check || alert.condition || ''}`.trim());
    summary.textContent = `${healthLine} ${flowAlerts.length} unread flow-health alert${flowAlerts.length === 1 ? '' : 's'}${bits.length ? `: ${bits.join(', ')}` : ''}.${extra ? ` ${extra}` : ''}`;
  }

  function paintBadge() {
    const unread = alerts.filter(alert => !alert.acked).length;
    if (count) count.textContent = String(unread);
    badge.setAttribute('aria-label', `Alerts ${unread} unread`);
  }

  function paintAlerts() {
    paintBadge();
    paintSummary();
    if (!list) return;
    list.replaceChildren();
    if (!alerts.length) {
      list.append(el('p', 'muted small', 'No alerts yet.'));
      return;
    }
    for (const alert of alerts) {
      const row = el('article', 'alert-row');
      const head = el('p', 'alert-actions');
      head.append(pill(alert.severity));
      head.append(el('strong', '', alert.ruleName || 'Alert'));
      if (alert.acked) head.append(el('span', 'muted small', 'Acknowledged'));
      row.append(head);
      if (alert.type === 'h3-convergence') {
        row.append(el('p', '', `H3 ${alert.cell || ''}`));
        if (alert.externalLabel) row.append(el('p', 'alert-untrusted', alert.externalLabel));
        if (alert.trust) row.append(el('p', 'alert-untrusted', alert.trust));
      } else {
        row.append(el('p', '', [alert.flowName || 'flow', alert.check || alert.condition, alert.transition].filter(Boolean).join(' · ')));
        if (alert.detail) row.append(el('p', 'muted small', alert.detail));
      }
      const actions = el('p', 'alert-actions');
      if (alert.type === 'h3-convergence' && alert.lat != null && alert.lon != null) {
        const jump = el('button', '', 'Show on map');
        jump.type = 'button';
        jump.onclick = () => focusAlert(alert);
        actions.append(jump);
      }
      if (!alert.acked && alert.id) {
        const ack = el('button', '', 'Acknowledge');
        ack.type = 'button';
        ack.onclick = () => acknowledge(alert.id);
        actions.append(ack);
      }
      row.append(actions);
      list.append(row);
    }
  }

  function paintRules() {
    if (!rulesHost) return;
    rulesHost.replaceChildren();
    if (!rules.length) {
      rulesHost.append(el('p', 'muted small', 'No alert rules yet. The scheduler stays off until one is created.'));
      return;
    }
    for (const rule of rules) {
      const row = el('article', 'alert-row');
      row.append(el('p', '', `${rule.name} · ${rule.type} · ${rule.enabled === false ? 'off' : 'on'}`));
      if (rule.webhookUrl) row.append(el('p', 'muted small', rule.webhookUrl));
      const actions = el('p', 'alert-actions');
      const toggle = el('button', '', rule.enabled === false ? 'Enable' : 'Disable');
      toggle.type = 'button';
      toggle.onclick = () => updateRule(rule);
      const remove = el('button', '', 'Delete');
      remove.type = 'button';
      remove.onclick = () => deleteRule(rule.id);
      actions.append(toggle, remove);
      row.append(actions);
      rulesHost.append(row);
    }
  }

  async function focusAlert(alert) {
    try {
      await setMapMode('map');
      await ensureMap();
      mapView()?.setCamera({ center: [Number(alert.lon), Number(alert.lat)], zoom: 5 }, true);
      toast(alert.cell ? `Showing ${alert.cell}` : 'Showing alert');
    } catch (err) { toast(err.message); }
  }

  async function refresh() {
    try {
      const body = await send('/api/alerts', 'GET');
      alerts = Array.isArray(body?.alerts) ? body.alerts : [];
    } catch (err) {
      alerts = [];
      paintSummary(err.message);
    }
    try {
      const body = await send('/api/alerts/rules', 'GET');
      rules = Array.isArray(body?.rules) ? body.rules : [];
      if (note) note.textContent = '';
      if (form) form.hidden = false;
    } catch (err) {
      rules = [];
      if (note) note.textContent = err.message || 'Alert rules are not available.';
      if (form) form.hidden = true;
    }
    paintAlerts();
    paintRules();
  }

  async function acknowledge(id) {
    try {
      await send(`/api/alerts/${encodeURIComponent(id)}/ack`, 'POST', {});
      await refresh();
    } catch (err) { toast(err.message); }
  }

  async function updateRule(rule) {
    try {
      await send(`/api/alerts/rules/${encodeURIComponent(rule.id)}`, 'POST', { enabled: rule.enabled === false });
      await refresh();
    } catch (err) { toast(err.message); }
  }

  async function deleteRule(id) {
    try {
      await send(`/api/alerts/rules/${encodeURIComponent(id)}`, 'DELETE');
      await refresh();
    } catch (err) { toast(err.message); }
  }

  badge.onclick = () => { drawer.showModal?.(); refresh(); };
  $('#alerts-close')?.addEventListener('click', () => drawer.close?.());
  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const type = $('#alert-type')?.value || 'h3-convergence';
    const bboxText = $('#alert-bbox')?.value || '';
    const bbox = bboxText.trim() ? bboxText.split(',').map(part => Number(part.trim())) : null;
    const body = {
      name: $('#alert-name')?.value || '',
      type,
      cooldownSeconds: Number($('#alert-cooldown')?.value || 300),
      webhookUrl: $('#alert-webhook')?.value || '',
    };
    if (type === 'h3-convergence') {
      body.minSeverity = $('#alert-severity')?.value || 'high';
      body.minDistinctTypes = Number($('#alert-types')?.value || 3);
      body.layers = splitList($('#alert-layers')?.value);
      if (bbox) body.bbox = bbox;
    } else {
      body.flowName = $('#alert-flow')?.value || '';
      body.on = [...form.querySelectorAll('input[name="alert-on"]:checked')].map(input => input.value);
    }
    try {
      await send('/api/alerts/rules', 'POST', body);
      form.reset();
      toast('Alert rule saved');
      await refresh();
    } catch (err) { toast(err.message); }
  });

  const stream = new EventSource('/api/events');
  stream.addEventListener('alert', () => { refresh(); });
  stream.addEventListener('state', (event) => {
    try {
      const state = JSON.parse(event.data);
      const status = state?.health?.status || 'unknown';
      healthLine = `Flow ${state?.name || 'current'} health ${status}.`;
      if (Array.isArray(state?.alerts?.recent)) alerts = state.alerts.recent;
      paintAlerts();
    } catch { /* ignore a malformed state event */ }
  });
  refresh();
}
