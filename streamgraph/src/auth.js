// Public entry for OIDC sign-in. The implementation lives in src/auth/oidc.js.
export { AuthError, claimsConfig, createAuth, mapClaims, oidcEnabled, oidcIssuer, verifyIdToken } from './auth/oidc.js';
export { resolveAuthMode, localOwnerRequested, isLoopbackHost, authDefaultWrong } from './auth/default.js';
export { createDatasetRoles, mapDatasetRolesFromClaims, parseDatasetRolesClaim } from './auth/dataset-roles.js';
