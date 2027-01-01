// Local demos opt in to the insecure Owner identity and a demo-only secrets key
// so they still start on loopback. Production must set OIDC and a real secrets key.
export const DEMO_SECRETS_KEY = 'streamgraph-demo-only-not-for-production';

export function enableDemoLocal(env = process.env) {
  if (!String(env.OIDC_ISSUER || '').trim()) {
    env.STREAMGRAPH_INSECURE_LOCAL_OWNER = env.STREAMGRAPH_INSECURE_LOCAL_OWNER || '1';
  }
  if (!String(env.STREAMGRAPH_SECRETS_KEY || '').trim() && !String(env.STREAMGRAPH_SECRETS_PASSPHRASE || '').trim()) {
    env.STREAMGRAPH_SECRETS_KEY = DEMO_SECRETS_KEY;
  }
  return env;
}
