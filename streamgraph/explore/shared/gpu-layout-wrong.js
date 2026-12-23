// DELIBERATELY WRONG GPU-layout experiment (tests only): attraction pushes endpoints apart, so a
// connected pair grows longer. explore/test/gpu-layout.test.js MUST fail (GPU_LAYOUT_IMPL=wrong).
import * as right from './gpu-layout.js';
export const { GPU_LAYOUT_MAX_NODES, GPU_LAYOUT_ITERS, packLayoutGraph, layoutParams, positionsFromState, meanEdgeLength, minNodeGap } = right;

export function forceStepCpu(state, params = right.layoutParams(state)) {
  const flipped = { ...params, attraction: -Math.abs(params.attraction || 1) }; // BUG: springs repel
  return right.forceStepCpu(state, flipped);
}
export function runForceCpu(state, opts) {
  const iterations = opts?.iterations ?? right.GPU_LAYOUT_ITERS;
  const params = right.layoutParams({ n: state.n, spacing: opts?.spacing ?? 5 });
  for (let i = 0; i < iterations; i++) { params.cooling = Math.max(1.5, params.cooling * 0.96); forceStepCpu(state, params); }
  return state;
}
