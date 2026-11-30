// The static demo is a build output. It is gitignored, so a fresh clone has no public/.
// DEMO_SMOKE_IMPL=wrong pretends the bundle is there.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const brokenDemoReady = () => process.env.DEMO_SMOKE_IMPL === 'wrong';

export const DEMO_SKIP = 'SKIP test:demo: demo/vercel-full/public is not built (it is gitignored). Run npm run demo:vercel, then npm run test:demo.';

export function demoBundleStatus(dir) {
  if (brokenDemoReady()) return { ready: true, reason: null };
  if (existsSync(join(dir, 'index.html'))) return { ready: true, reason: null };
  return { ready: false, reason: DEMO_SKIP };
}
