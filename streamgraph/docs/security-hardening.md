# Security hardening

StreamGraph now fails closed. OIDC sign-in is required, dataset roles sit on top of access rules and markings, and secrets are encrypted at rest.

## Sign-in

Without `OIDC_ISSUER`, the process refuses to start. Unauthenticated API calls return `401`. Browser pages redirect to `/auth/login`.

The old local Owner identity is an explicit opt-in for loopback only:

```
STREAMGRAPH_INSECURE_LOCAL_OWNER=1
# or
node src/server.js --local-owner
```

The bind address must be `127.0.0.1` or `::1`. Combining the opt-in with `HOST=0.0.0.0` (or any non-loopback address) refuses to start. Startup prints a loud warning while the opt-in is on.

`AUTH_DEFAULT_IMPL=wrong` silently falls back to the Owner. `test/wrong-auth-default.test.js` requires that to fail.

Demos (`npm run demo`, `demo:combined`, `demo:fibo`, `demo:geo`, `demo:record-match`, `demo:osint`, and the Vercel snapshot) pass `--local-owner` or call `enableDemoLocal()` so they still start on this computer. They also set a demo-only `STREAMGRAPH_SECRETS_KEY` when none is configured. Do not use that key for a real install.

## Dataset roles

Roles are `viewer`, `editor`, and `admin`. The built-in `owner` is a superuser. A user with no role on a dataset is denied.

| Role | Allows |
| --- | --- |
| viewer | reads, Explore, search, Ask, CSV and API export |
| editor | viewer plus writes and review queues |
| admin | editor plus assigning roles on that dataset |
| owner | every dataset |

Dataset roles, ABAC, markings, and clearance all apply. The most restrictive decision wins.

Map roles from OIDC with `OIDC_DATASET_ROLES_CLAIM` (default `dataset_roles`). The claim may be an object `{ "shop": "editor" }` or a list `["shop:editor"]`.

Assignments also live in `data/dataset-roles.json` and in `data/access-rules.json` under `datasetRoles.users`. Admins can see and assign them on Access rules, or with:

- `GET /api/studio/access/datasets`
- `POST /api/studio/access/datasets` `{ userId, dataset, role }`
- `DELETE /api/studio/access/datasets?user=&dataset=`

The built-in `analyst` and `sync-service` principals keep viewer on every dataset so existing local "Test as" checks still work. OIDC users get no default grant.

`DATASET_ROLE_IMPL=wrong` ignores dataset roles. `test/wrong-dataset-roles.test.js` requires that to fail.

## Encrypted secrets

Secrets live in `data/secrets.enc`, AES-256-GCM with a per-file random salt. Set `STREAMGRAPH_SECRETS_KEY` (32-byte hex or base64, or a passphrase stretched with scrypt) or `STREAMGRAPH_SECRETS_PASSPHRASE`. If the key is missing, the store does not open.

On first start, a plaintext `data/secrets.json` is encrypted, then renamed to `secrets.json.migrated`.

```
npm run secrets -- --data data set db_password   # value on stdin
npm run secrets -- --data data list             # names only
npm run secrets -- --data data delete db_password
STREAMGRAPH_SECRETS_KEY_NEW=... npm run secrets -- --data data rotate
```

Values are never logged or sent to the browser. `SECRETS_IMPL=wrong` writes plaintext `secrets.json`. `test/wrong-secrets.test.js` requires that to fail.

## Migration for existing installs

1. Set `OIDC_ISSUER` and `OIDC_CLIENT_ID`, or keep a loopback-only demo with `STREAMGRAPH_INSECURE_LOCAL_OWNER=1`.
2. Set `STREAMGRAPH_SECRETS_KEY` before the next start. The first start encrypts `data/secrets.json`.
3. Assign dataset roles to every OIDC user who should see a dataset. Until then they are denied.
4. Do not bind a public address while the local Owner opt-in is on.
