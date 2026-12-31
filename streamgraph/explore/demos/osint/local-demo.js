// Local demo opt-in. Current main treats a loopback process as the Owner when
// OIDC_ISSUER is unset. If security hardening lands first, demos must set the
// explicit local-owner opt-in and stay on loopback. Setting the env here is
// harmless on current main and is the adaptation point for that change.
export function enableOsintDemoLocal() {
  if (process.env.OIDC_ISSUER) return { optedIn: false, reason: 'OIDC_ISSUER is set' };
  if (process.env.STREAMGRAPH_INSECURE_LOCAL_OWNER == null) process.env.STREAMGRAPH_INSECURE_LOCAL_OWNER = '1';
  if (process.env.STREAMGRAPH_SECRETS_KEY == null && process.env.STREAMGRAPH_SECRETS_PASSPHRASE == null) {
    process.env.STREAMGRAPH_SECRETS_KEY = 'osint-demo-local-only-not-a-secret';
  }
  if (process.env.STREAMGRAPH_CLEARANCE == null) process.env.STREAMGRAPH_CLEARANCE = 'INTERNAL';
  return { optedIn: true };
}
