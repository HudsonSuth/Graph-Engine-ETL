// STRUCTURAL_SIM_IMPL=wrong swaps in the deliberately wrong role similarity.
// Default: neighbourhood degree profiles.
import * as real from './structural-sim.js';
import * as wrong from './structural-sim-wrong.js';

export const STRUCTURAL_SIM_IMPLEMENTATION = globalThis.process?.env?.STRUCTURAL_SIM_IMPL === 'wrong' ? 'wrong' : 'correct';
const impl = STRUCTURAL_SIM_IMPLEMENTATION === 'wrong' ? wrong : real;
export const degreeProfiles = impl.degreeProfiles;
export const profileSimilarity = impl.profileSimilarity;
export const structuralSim = impl.structuralSim;
