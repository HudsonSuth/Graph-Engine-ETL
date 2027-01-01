// Secure-by-default sign-in. OIDC is required unless the operator opts in to the
// local Owner identity, and that opt-in is allowed only on a loopback bind.
// AUTH_DEFAULT_IMPL=wrong silently treats every caller as the Owner with no opt-in.
// test/wrong-auth-default.test.js requires that to fail.

export const LOCAL_OWNER_ENV = 'STREAMGRAPH_INSECURE_LOCAL_OWNER';

export function authDefaultWrong(env = process.env) {
  return env.AUTH_DEFAULT_IMPL === 'wrong';
}

export function isLoopbackHost(host) {
  const h = String(host || '').trim().toLowerCase().replace(/^\[|\]$/g, '');
  return h === '127.0.0.1' || h === '::1' || h === 'localhost' || h === '::ffff:127.0.0.1';
}

export function localOwnerRequested({ env = process.env, argv = process.argv } = {}) {
  if (authDefaultWrong(env)) return true;
  if (String(env[LOCAL_OWNER_ENV] || '') === '1') return true;
  return Array.isArray(argv) && argv.includes('--local-owner');
}

export function oidcConfigured(env = process.env) {
  return !!String(env.OIDC_ISSUER || '').trim();
}

/**
 * Decide how this process authenticates callers.
 * Throws when the process must not start.
 */
export function resolveAuthMode({ host = '127.0.0.1', env = process.env, argv = process.argv, log = console.error } = {}) {
  const oidc = oidcConfigured(env);
  const requested = localOwnerRequested({ env, argv });
  const loopback = isLoopbackHost(host);

  if (authDefaultWrong(env)) {
    // DELIBERATELY WRONG: fall back to the local Owner with no opt-in, no loopback check, and no warning.
    return { mode: 'localhost-owner', oidc: false, localOwner: true, warning: null };
  }

  if (requested && !loopback) {
    const err = new Error(`Refusing to start: ${LOCAL_OWNER_ENV}=1 (or --local-owner) is only allowed when bound to loopback (127.0.0.1 or ::1). This process is bound to ${host}.`);
    err.code = 'LOCAL_OWNER_BIND';
    throw err;
  }

  if (oidc) {
    return { mode: 'oidc', oidc: true, localOwner: false, warning: null };
  }

  if (requested && loopback) {
    const warning = [
      '************************************************************************',
      '*  WARNING: INSECURE LOCAL OWNER MODE IS ON                            *',
      '*  Every caller on this computer acts as the Owner (admin, clearance 3).*',
      '*  This is allowed only on loopback and only because you opted in with *',
      `*  ${LOCAL_OWNER_ENV}=1 or --local-owner.`.padEnd(71) + '*',
      '*  Do not use this mode on a shared or public address.                 *',
      '************************************************************************',
    ].join('\n');
    if (typeof log === 'function') log(warning);
    return { mode: 'localhost-owner', oidc: false, localOwner: true, warning };
  }

  const err = new Error('OIDC sign-in is required. Set OIDC_ISSUER and OIDC_CLIENT_ID, or opt in to the local Owner on loopback with STREAMGRAPH_INSECURE_LOCAL_OWNER=1 or --local-owner.');
  err.code = 'OIDC_REQUIRED';
  throw err;
}
