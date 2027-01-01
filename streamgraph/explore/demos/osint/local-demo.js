// Same local-demo opt-in the other demos use after the security hardening:
// loopback Owner via enableDemoLocal(), plus the shared demo secrets key.
import { enableDemoLocal } from '../../../src/demo-local.js';

export const OSINT_DATASET = 'osint-demo';

export function enableOsintDemoLocal() {
  enableDemoLocal();
  if (process.env.STREAMGRAPH_CLEARANCE == null) process.env.STREAMGRAPH_CLEARANCE = 'INTERNAL';
  return { optedIn: process.env.STREAMGRAPH_INSECURE_LOCAL_OWNER === '1' };
}

/** Grant the local demo principals the dataset roles this graph needs. Owner is already a superuser. */
export function grantOsintDemoRoles(datasetRoles) {
  if (!datasetRoles?.assign) return;
  datasetRoles.assign({ userId: 'owner', dataset: OSINT_DATASET, role: 'admin' });
  datasetRoles.assign({ userId: 'owner', dataset: 'workspace', role: 'admin' });
  datasetRoles.assign({ userId: 'analyst', dataset: OSINT_DATASET, role: 'viewer' });
}
