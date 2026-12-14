// Hard safety stops (D3): max loop steps, max tool calls and max wall time per run. These are the ONLY limits that stop
// a run (budgets only warn). A stop ends the run with status "stopped:<limit>" and the last checkpoint is kept.
import { ModelError } from './wire.js';
import { DEFAULT_LIMITS } from './config.js';

export class StopError extends ModelError {
  constructor(limit, detail) { super('stopped', `run stopped: ${limit} reached${detail ? ` (${detail})` : ''}`, { limit }); this.status = `stopped:${limit}`; }
}
export class RunGuard {
  constructor(limits = {}, { now = () => Date.now() } = {}) {
    this.limits = { ...DEFAULT_LIMITS, ...limits }; this.steps = 0; this.toolCalls = 0; this.now = now; this.started = now(); this.stopped = null;
    this.controller = new AbortController();
    this.timer = setTimeout(() => this.stop('maxWallSeconds'), this.limits.maxWallSeconds * 1000); this.timer.unref?.();
  }
  get signal() { return this.controller.signal; }
  stop(limit) { if (this.stopped) return; this.stopped = new StopError(limit); this.controller.abort(this.stopped); }
  check() { if (this.stopped) throw this.stopped; }
  step() { this.check(); if (++this.steps > this.limits.maxSteps) { this.stop('maxSteps'); throw this.stopped; } }
  toolCall() { this.check(); if (++this.toolCalls > this.limits.maxToolCalls) { this.stop('maxToolCalls'); throw this.stopped; } }
  dispose() { clearTimeout(this.timer); }
  stats() { return { steps: this.steps, toolCalls: this.toolCalls, wallMs: this.now() - this.started, limits: this.limits }; }
}

/**
 * Child budgets may be tighter than the parent but must never exceed what the parent has left.
 * When the child does not set its own limits, the same RunGuard is shared so hard stops apply to the whole crew.
 * The returned guard must not dispose the parent (the top-level run owns the timer).
 */
export function inheritGuard(parent, childLimits) {
  if (!parent) return childLimits ? new RunGuard(childLimits) : undefined;
  if (!childLimits || typeof childLimits !== 'object') return parent;
  const elapsedSec = Math.max(0, (parent.now() - parent.started) / 1000);
  const remaining = {
    maxSteps: Math.max(0, parent.limits.maxSteps - parent.steps),
    maxToolCalls: Math.max(0, parent.limits.maxToolCalls - parent.toolCalls),
    maxWallSeconds: Math.max(0.001, parent.limits.maxWallSeconds - elapsedSec),
  };
  const cap = (key) => childLimits[key] != null ? Math.min(Number(childLimits[key]), remaining[key]) : remaining[key];
  const limits = { maxSteps: cap('maxSteps'), maxToolCalls: cap('maxToolCalls'), maxWallSeconds: cap('maxWallSeconds') };
  const tighter = ['maxSteps', 'maxToolCalls', 'maxWallSeconds'].some(k => childLimits[k] != null && limits[k] < remaining[k]);
  if (!tighter) return parent;
  return new NestedRunGuard(parent, limits);
}

/** A view over the parent guard with a tighter cap. Steps and tool calls still count on the parent. */
export class NestedRunGuard {
  constructor(parent, limits) {
    this.parent = parent;
    this.limits = { ...parent.limits, ...limits };
    this.steps = 0;
    this.toolCalls = 0;
    this.now = parent.now;
    this.started = parent.now();
    this.stopped = null;
    this.timer = setTimeout(() => this.stop('maxWallSeconds'), this.limits.maxWallSeconds * 1000);
    this.timer.unref?.();
  }
  get signal() { return this.parent.signal; }
  stop(limit) {
    if (this.stopped) return;
    this.stopped = new StopError(limit);
    this.parent.stop(limit);
  }
  check() { this.parent.check(); if (this.stopped) throw this.stopped; }
  step() { this.parent.step(); this.check(); if (++this.steps > this.limits.maxSteps) { this.stop('maxSteps'); throw this.stopped; } }
  toolCall() { this.parent.toolCall(); this.check(); if (++this.toolCalls > this.limits.maxToolCalls) { this.stop('maxToolCalls'); throw this.stopped; } }
  dispose() { clearTimeout(this.timer); }
  stats() { return { steps: this.steps, toolCalls: this.toolCalls, wallMs: this.now() - this.started, limits: this.limits, parent: this.parent.stats() }; }
}
