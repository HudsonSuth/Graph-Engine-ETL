// Guided storyline for the Highlander Ridge OSINT demo. Loaded on /explore.
(() => {
  if (!document.querySelector('link[href="/explore/osint-story.css"]')) {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = '/explore/osint-story.css';
    document.head.appendChild(css);
  }
  const STYLE = '/explore/osint-style.json';
  const OPEN = '/explore?view=osint-opening&style=/explore/osint-style.json';

  function el(html) {
    const d = document.createElement('div');
    d.innerHTML = html.trim();
    return d.firstElementChild;
  }

  async function status() {
    try { return await (await fetch('/api/osint-demo')).json(); }
    catch { return { loaded: false }; }
  }

  async function loadDemo(btn) {
    if (btn) { btn.disabled = true; btn.textContent = 'Loading…'; }
    const r = await fetch('/api/osint-demo', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
    const j = await r.json();
    if (!r.ok) throw new Error(j.error || 'Could not load the OSINT demo');
    location.href = j.explore || OPEN;
  }

  function showLoader() {
    if (document.getElementById('osint-load-card')) return;
    const card = el(`<div id="osint-load-card" class="osint-load-card"><b>OSINT demo</b><p>Load the Highlander Ridge investigation. Offline, no API keys.</p><button type="button" id="osint-load-btn">Load OSINT demo</button></div>`);
    document.body.appendChild(card);
    card.querySelector('#osint-load-btn').onclick = () => loadDemo(card.querySelector('#osint-load-btn')).catch(e => { alert(e.message); });
  }

  function showStory(story) {
    if (!story?.steps?.length || document.getElementById('osint-story')) return;
    if (localStorage.getItem('osint-story-dismissed') === '1') return;
    const panel = el(`<aside id="osint-story" class="osint-story" aria-label="OSINT demo storyline">
      <header><b>${story.title || 'OSINT demo'}</b><button type="button" id="osint-story-dismiss" title="Dismiss">✕</button></header>
      <ol>${story.steps.map((s, i) => `<li><button type="button" data-step="${i}"><span>${s.title}</span><small>${s.body}</small></button></li>`).join('')}</ol>
    </aside>`);
    document.body.appendChild(panel);
    panel.querySelector('#osint-story-dismiss').onclick = () => { localStorage.setItem('osint-story-dismissed', '1'); panel.remove(); };
    panel.querySelectorAll('[data-step]').forEach(btn => {
      btn.onclick = () => {
        const step = story.steps[Number(btn.dataset.step)];
        const view = step.view || story.openingView;
        location.href = `/explore?view=${encodeURIComponent(view)}&style=${encodeURIComponent(STYLE)}`;
      };
    });
  }

  async function boot() {
    const s = await status();
    if (!s.loaded) {
      const wait = () => {
        const ready = document.body.dataset.viewsReady === '1';
        const nodes = window.__explore?.graph?.order ?? 0;
        if (ready && nodes === 0) showLoader();
        else if (!ready) setTimeout(wait, 200);
      };
      wait();
      return;
    }
    showStory(s.storyline);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
