// Header sign-in status. Reads /api/auth/me only. Never receives or stores tokens.
(function () {
  const el = document.getElementById('sg-auth');
  if (!el) return;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  fetch('/api/auth/me', { headers: { accept: 'application/json' }, credentials: 'same-origin' })
    .then(r => r.json())
    .then(me => {
      if (!me || typeof me !== 'object') return;
      if (!me.oidc) {
        const u = me.user;
        const who = u ? `${esc(u.name)} · clearance ${esc(u.clearance)}` : 'Owner';
        el.innerHTML = `<span title="OIDC is not configured. This computer acts as the owner.">Local owner · ${who}</span>`;
        return;
      }
      if (!me.user) {
        const back = window.location.pathname && window.location.pathname.startsWith('/') ? window.location.pathname : '/';
        el.innerHTML = `<a href="/auth/login?return=${encodeURIComponent(back)}">Sign in</a>`;
        return;
      }
      const u = me.user;
      const roles = (u.roles && u.roles.length ? u.roles : [u.role]).filter(Boolean).join(', ');
      const tags = [...(u.tags || []), ...(u.compartments || [])];
      const title = `Signed in with OIDC. Role ${u.role || 'none'}. Clearance ${u.clearance}.` + (tags.length ? ` Tags ${tags.join(', ')}.` : '');
      el.innerHTML = `<span title="${esc(title)}">${esc(u.name)}</span><span>${esc(roles)} · clearance ${esc(u.clearance)}</span><a href="/auth/logout">Sign out</a>`;
    })
    .catch(() => {});
})();
