# OIDC sign-in (Keycloak-compatible)

StreamGraph can require an OpenID Connect sign-in before it serves the studio, the graph explorer, or the API. The flow is Authorization Code with PKCE (S256). ID tokens are checked with Node's built-in `crypto` against the issuer's JWKS. RS256 and ES256 are accepted. No extra package is added.

OIDC is required by default. With `OIDC_ISSUER` unset, the process refuses to start unless you opt in to the local Owner on loopback with `STREAMGRAPH_INSECURE_LOCAL_OWNER=1` or `--local-owner`. Existing tests set that opt-in. See [security-hardening.md](security-hardening.md).

## Environment

| Variable | Meaning |
| --- | --- |
| `OIDC_ISSUER` | Issuer URL, for example `https://idp.example/realms/streamgraph`. Required unless the local Owner opt-in is on. |
| `OIDC_CLIENT_ID` | OIDC client id. Required when the issuer is set. |
| `OIDC_CLIENT_SECRET` | Optional. When set, the token request uses HTTP Basic (`client_secret_basic`). Leave it unset for a public client that only uses PKCE. |
| `OIDC_REDIRECT_URI` | Optional. Defaults to `{scheme}://{host}/auth/callback` from the request. Set this when the public URL is not the Host header. |
| `OIDC_SCOPES` | Default `openid profile email`. |
| `OIDC_SESSION_SECRET` | HMAC key for the session cookie. When unset, the server writes `data/oidc-session.key` (mode 600) on first use. Set this yourself when more than one process serves the app. |
| `OIDC_SESSION_TTL` | Session lifetime in seconds. Default 28800 (8 hours). Capped at 7 days. |
| `OIDC_CLOCK_SKEW` | Seconds of clock skew for `exp`, `nbf`, and `iat`. Default 60. |
| `OIDC_CLEARANCE_CLAIM` | Claim mapped to clearance 0–3. Default `clearance`. A missing or non-integer value becomes 0. |
| `OIDC_TAGS_CLAIM` | Claim mapped to tags. Default `tags`. A string or a list. |
| `OIDC_COMPARTMENTS_CLAIM` | Claim mapped to compartments. Default `compartments`. |
| `OIDC_ROLES_CLAIM` | Optional extra claim path, for example `groups`. Realm roles and this client's roles are always read. |
| `OIDC_DATASET_ROLES_CLAIM` | Claim path for per-dataset roles. Default `dataset_roles`. See [security-hardening.md](security-hardening.md). |
| `OIDC_ADMIN_ROLES` | Default `admin,owner,realm-admin,streamgraph-admin`. |
| `OIDC_ANALYST_ROLES` | Default `analyst,streamgraph-analyst`. |
| `OIDC_SERVICE_ROLES` | Default `service,streamgraph-service`. |
| `OIDC_DEFAULT_ROLE` | Used only when none of the role lists match. Leave it empty: the user is signed in and every access decision is denied. Do not set this to `admin`. |
| `OIDC_COOKIE_SECURE` | `1` always sets `Secure`. `0` never does. Unset sets it when the socket is TLS. |
| `OIDC_TRUST_PROXY` | `1` also treats `X-Forwarded-Proto: https` as HTTPS, for the cookie and the default redirect URI. |

`SG_OIDC_IMPL=wrong` skips ID token signature and claim checks and treats every token as an admin at clearance 3. It exists so `test/wrong-oidc.test.js` can prove the real checks matter. Do not set it on a server you use.

Role names are matched exactly. `admin` is not the same claim as `Admin`. Add the spelling your realm uses to `OIDC_ADMIN_ROLES`.

## Routes

| Route | Who can call it |
| --- | --- |
| `GET /auth/login` | Public. Redirects to the issuer with `state`, `nonce`, and a S256 `code_challenge`. |
| `GET /auth/callback` | Public. Checks `state`, exchanges the code with the PKCE verifier, verifies the ID token, sets the session cookie. |
| `GET` or `POST /auth/logout` | Clears the session cookie and redirects to `/auth/login`. |
| `GET /api/auth/me` | Public. Returns `{ oidc, mode, user }` for the header. `user` is null when nobody is signed in. It never includes tokens. |
| `GET /api/healthz` | Public. `{ ok: true }`. |

Every other API route returns `401` with `{ error: "Sign in required." }` until the session cookie is valid. Browser pages redirect to `/auth/login`. `x-sg-as` and `x-user` are ignored unless the signed-in user is allowed the `admin` action. A non-admin cannot preview as the owner.

The session cookie is `sg_session`. It is `HttpOnly` and `SameSite=Lax`, and `Secure` on HTTPS. The value is an HMAC of the mapped identity (id, name, role, roles, clearance, tags, compartments, expiry). The ID token, access token, authorization code, and PKCE verifier are not stored in it. A short-lived `sg_oidc_tx` cookie holds `state`, `nonce`, and the verifier until the callback, then it is cleared.

## What the token becomes

The access-rules user is built from the ID token:

- **Id.** `sub`, when it is 1–40 characters of letters, numbers, dots, and dashes, and it is not `owner`, `analyst`, or `sync-service`. Those three names stay the built-in principals. Anything else becomes `oidc-` plus a hash.
- **Name.** `preferred_username`, then `email`, then `name`.
- **Roles.** The `roles` claim, `realm_access.roles`, and `resource_access.<client id>.roles`, plus `OIDC_ROLES_CLAIM` when set. The first match wins: admin, then analyst, then service, then `OIDC_DEFAULT_ROLE`.
- **Clearance.** The configured claim, as an integer 0–3. Missing or invalid is 0, not 3.
- **Tags and compartments.** The configured claims, stored on the user. An allow rule can require `subjects.compartments` (every one) or `subjects.tagsAny` (one of them). Rules that do not mention them are unchanged.

The built-in owner principal is not overwritten by a token. The owner still cannot be removed, still keeps the admin role, and a new rule that would deny the owner `admin` on the project is refused.

Field visibility is still the access-rules clearance. A high field needs clearance 3. A type tagged `pii` is denied when clearance is below that type's classification. The process-wide markings string (`STREAMGRAPH_CLEARANCE`, `PUBLIC` / `INTERNAL` / `PII`) is separate: OIDC does not change it.

## Keycloak

1. Create or pick a realm. The issuer is `https://<host>/realms/<realm>` (Keycloak 17 and newer; no `/auth` prefix).
2. Create an OpenID Connect client.
   - Client ID: `streamgraph` (this is `OIDC_CLIENT_ID`).
   - Client authentication **On** for a confidential client. Copy the secret into `OIDC_CLIENT_SECRET`. **Off** for a public client that relies on PKCE only.
   - Standard flow **On**. Direct access grants **Off**.
   - Valid redirect URIs: `https://<your streamgraph host>/auth/callback`.
   - Web origins: the StreamGraph origin.
   - Advanced settings: Proof Key for Code Exchange, code challenge method **S256**.
3. Create realm roles `admin` and `analyst` (or client roles with the same names). Assign them to users. Keycloak puts realm roles on the ID token as `realm_access.roles` and client roles as `resource_access.streamgraph.roles` when the `roles` scope is on the client (it is, by default).
4. Add a user attribute `clearance` with a value `0`, `1`, `2`, or `3`.
5. On the client, add a protocol mapper (or a client-scope mapper):
   - Mapper type: **User Attribute**.
   - User Attribute: `clearance`.
   - Token Claim Name: `clearance` (or set `OIDC_CLEARANCE_CLAIM` to the name you choose).
   - Claim JSON Type: **int** or **String**. Both are accepted.
   - Add to ID token: **On**. Add to access token is unnecessary; StreamGraph reads the ID token.
6. Optional attributes `tags` and `compartments` use the same kind of mapper. Turn **Multivalued** on if a user has more than one. A single string split on commas also works.
7. Start StreamGraph with the issuer and client id set. The header shows the signed-in name, roles, and clearance, and a Sign out link. `/api/auth/me` is the same information and nothing else.

Confirm the discovery document at `$OIDC_ISSUER/.well-known/openid-configuration` lists `authorization_endpoint`, `token_endpoint`, and `jwks_uri`, and that its `issuer` field matches `OIDC_ISSUER` with no extra slash.

Behind a reverse proxy that terminates TLS, set `OIDC_TRUST_PROXY=1` and send `X-Forwarded-Proto: https`, or set `OIDC_COOKIE_SECURE=1` and `OIDC_REDIRECT_URI` to the public callback URL. The cookie is `Secure` only then, so the browser will send it.

## Tests

```
npm test
npm run audit:licenses
```

`test/oidc.test.js` runs against a local mock issuer (discovery, JWKS, token endpoint, RS256 ID tokens). It covers the login redirect and PKCE, the callback cookie, tampered and expired tokens, `alg: none`, a bad nonce, role and clearance mapping, a low-clearance user who cannot see a `pii` node or a high field, `x-user` / `x-sg-as` from a non-admin, fail-closed 401, logout, the explore redirect, and localhost Owner mode when the issuer is unset and the local Owner opt-in is on.

`test/wrong-oidc.test.js` runs that file again with `SG_OIDC_IMPL=wrong` and passes only when the suite fails.
