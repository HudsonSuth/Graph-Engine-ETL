// Existing npm test files start the server as the local Owner. That now needs an
// explicit opt-in and a secrets key. Dedicated tests unset these to prove the default.
if (!String(process.env.OIDC_ISSUER || '').trim()) {
  process.env.STREAMGRAPH_INSECURE_LOCAL_OWNER ??= '1';
}
if (!String(process.env.STREAMGRAPH_SECRETS_KEY || '').trim() && !String(process.env.STREAMGRAPH_SECRETS_PASSPHRASE || '').trim()) {
  process.env.STREAMGRAPH_SECRETS_KEY = 'streamgraph-test-secrets-key';
}
