// Diffusion / influence spread on the visible Explore graph.
// Model: independent cascade (Kempe, Kleinberg, Tardos 2003). Selected nodes
// start active at step 0. Each newly activated node gets one chance to activate
// each inactive neighbour. A directed link is tried from source to target; an
// undirected link is tried both ways. Success probability is the link weight
// divided by the largest visible weight, clamped to [0.05, 1]. When no weight
// property is present every link uses p = 0.45. A seeded mulberry32 generator
// makes a run repeatable. Nodes keep the drawing positions they already have.
//
// Written from the published independent-cascade description. No third-party
// diffusion or commercial toolkit code is copied here.

import { detectWeightProperty, linkFlowWeight } from './flow.js';

const WRONG = typeof process !== 'undefined' && process.env?.FLOW_IMPL === 'wrong';

export const DIFFUSION_MODEL = 'independent-cascade';
export const DEFAULT_DIFFUSION_SEED = 1;
export const DEFAULT_CASCADE_P = 0.45;
export const DIFFUSION_SPEEDS = [0.5, 1, 2, 4];

export const DIFFUSION_DOC = 'Independent cascade from the selected nodes. Each newly reached node tries each unused neighbour once. Probability is link weight over the largest visible weight, or 0.45 when links have no weight property. The seed keeps a run repeatable.';

function rng(seed = 1) {
  let a = (Number(seed) >>> 0) || 1;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function clampDiffusionSpeed(value) {
  const n = Number(value);
  return DIFFUSION_SPEEDS.includes(n) ? n : 1;
}

export function diffusionIntervalMs(speed = 1) {
  return Math.round(800 / clampDiffusionSpeed(speed));
}

function neighbours(nodes, links) {
  const ids = new Set(nodes.map(node => node.id));
  const out = new Map(nodes.map(node => [node.id, []]));
  for (const link of links) {
    if (!ids.has(link.source) || !ids.has(link.target) || link.source === link.target) continue;
    out.get(link.source).push(link);
    if (link.directed === false) {
      out.get(link.target).push({ ...link, source: link.target, target: link.source });
    }
  }
  return out;
}

/**
 * Run independent cascade from the seed nodes.
 * Returns stepReached, probability, newly reached per step, and totals.
 * A wrong build never spreads past the seeds.
 */
export function runDiffusion(nodes = [], links = [], {
  seeds = [],
  seed = DEFAULT_DIFFUSION_SEED,
  weightProperty = 'auto',
  maxSteps = 32,
} = {}) {
  const visible = new Set(nodes.map(node => node.id));
  const start = [...new Set(seeds.map(String))].filter(id => visible.has(id)).sort();
  const weightProp = detectWeightProperty(links, weightProperty);
  const weights = links.map(link => linkFlowWeight(link, weightProp));
  const maxWeight = Math.max(1, ...weights, 1);
  const stepReached = Object.fromEntries(nodes.map(node => [node.id, null]));
  const probability = Object.fromEntries(nodes.map(node => [node.id, 0]));
  const reachedPerStep = [];
  if (!start.length) {
    return emptyResult({ seed, weightProp, message: 'Select one or more nodes to start diffusion.' });
  }
  for (const id of start) {
    stepReached[id] = 0;
    probability[id] = 1;
  }
  reachedPerStep.push(start.length);
  if (WRONG) {
    return finishResult({ nodes, stepReached, probability, reachedPerStep, seed, weightProp, start });
  }

  const adj = neighbours(nodes, links);
  const random = rng(seed);
  let frontier = [...start];
  let step = 0;
  while (frontier.length && step < maxSteps) {
    step += 1;
    const newly = [];
    const attempts = [];
    for (const id of frontier) {
      for (const link of adj.get(id) || []) {
        if (stepReached[link.target] != null) continue;
        const w = linkFlowWeight(link, weightProp);
        const p = weightProp ? Math.min(1, Math.max(0.05, w / maxWeight)) : DEFAULT_CASCADE_P;
        attempts.push({ target: link.target, p, from: id, linkId: link.id });
      }
    }
    attempts.sort((a, b) => a.target.localeCompare(b.target) || a.from.localeCompare(b.from) || String(a.linkId).localeCompare(String(b.linkId)));
    const tried = new Set();
    for (const attempt of attempts) {
      if (stepReached[attempt.target] != null) continue;
      const key = `${attempt.from}\0${attempt.target}\0${attempt.linkId}`;
      if (tried.has(key)) continue;
      tried.add(key);
      const roll = random();
      probability[attempt.target] = Math.max(probability[attempt.target], attempt.p);
      if (roll <= attempt.p) {
        stepReached[attempt.target] = step;
        newly.push(attempt.target);
      }
    }
    const unique = [...new Set(newly)].sort();
    if (!unique.length) break;
    reachedPerStep.push(unique.length);
    frontier = unique;
  }
  return finishResult({ nodes, stepReached, probability, reachedPerStep, seed, weightProp, start });
}

function emptyResult({ seed, weightProp, message }) {
  return {
    model: DIFFUSION_MODEL,
    seed,
    weightProperty: weightProp,
    seeds: [],
    stepReached: {},
    probability: {},
    reachedPerStep: [],
    steps: 0,
    totalReached: 0,
    currentStep: 0,
    message,
    doc: DIFFUSION_DOC,
  };
}

function finishResult({ nodes, stepReached, probability, reachedPerStep, seed, weightProp, start }) {
  const reached = nodes.filter(node => stepReached[node.id] != null);
  const steps = reachedPerStep.length ? reachedPerStep.length - 1 : 0;
  return {
    model: DIFFUSION_MODEL,
    seed,
    weightProperty: weightProp,
    seeds: start,
    stepReached,
    probability,
    reachedPerStep,
    steps,
    totalReached: reached.length,
    currentStep: steps,
    message: null,
    doc: DIFFUSION_DOC,
  };
}

/** Colour for a node at the current animation step. Unreached nodes stay uncoloured. */
export function diffusionStepColor(step) {
  const palette = ['#1F5FD1', '#0F766E', '#CA8A04', '#C2410C', '#7C3AED', '#BE185D', '#0369A1', '#4D7C0F'];
  if (step == null || step < 0) return null;
  return palette[step % palette.length];
}

/** Node colours for the drawing at `currentStep`. Positions are not part of this result. */
export function diffusionColorsAt(result, currentStep = 0) {
  const colors = {};
  if (!result?.stepReached) return colors;
  for (const [id, step] of Object.entries(result.stepReached)) {
    if (step == null || step > currentStep) continue;
    colors[id] = diffusionStepColor(step);
  }
  return colors;
}

export function diffusionSummary(result, currentStep = result?.currentStep ?? 0) {
  if (!result || result.message) {
    return { steps: 0, reachedPerStep: [], totalReached: 0, currentStep: 0, text: result?.message || 'Diffusion has not been run.' };
  }
  const shown = Math.max(0, Math.min(currentStep, result.steps));
  const reachedPerStep = result.reachedPerStep.slice(0, shown + 1);
  const totalReached = reachedPerStep.reduce((sum, n) => sum + n, 0);
  const per = reachedPerStep.map((n, i) => `${i}:${n}`).join(' · ');
  return {
    steps: result.steps,
    reachedPerStep,
    totalReached,
    currentStep: shown,
    text: `Step ${shown} of ${result.steps} · reached ${totalReached} · per step ${per || '0'}`,
  };
}

export function stepDiffusion(currentStep, delta, maxStep) {
  return Math.max(0, Math.min(maxStep, currentStep + delta));
}
