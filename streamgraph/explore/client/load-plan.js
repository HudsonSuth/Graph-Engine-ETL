// Initial-load policy for the Explore client. Map-only views place nodes from lat/lon.
// A force layout on that path was measured at 3.1 s for the 2,717-node geo demo and 9.5 s for the
// 10,419-node set, on the worker, while MapLibre was building sources on the main thread.

/** @returns {{ run: boolean, reason: 'map' | 'view' | 'present' | 'split' | 'graph' }} */
export function initialLayoutPlan(mode, { view = null, present = false } = {}) {
  if (mode === 'map') return { run: false, reason: 'map' };
  // A saved view or a presenter deck replaces this layout as soon as it loads. Running force
  // on the unfiltered graph first was measured at 81 s before views-ready on the Will It Run demo.
  if (present) return { run: false, reason: 'present' };
  if (view) return { run: false, reason: 'view' };
  if (mode === 'split') return { run: true, reason: 'split' };
  return { run: true, reason: 'graph' };
}
