// Load the bundled Highlander Ridge OSINT fixture.
// OSINT_DEMO_IMPL=wrong drops the broker bridge links so the storyline path
// from Highlander Ridge to Northglass finds nothing.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const OSINT_DIR = dirname(fileURLToPath(import.meta.url));
export const OSINT_WRONG = () => process.env.OSINT_DEMO_IMPL === 'wrong';

export function loadOsintFixture() {
  return JSON.parse(readFileSync(join(OSINT_DIR, 'fixture.json'), 'utf8'));
}

export function loadStoryline() {
  return JSON.parse(readFileSync(join(OSINT_DIR, 'storyline.json'), 'utf8'));
}

function linkKey(link) {
  return `${link.type}|${link.from}|${link.to}`;
}

export function bridgeLinkKeys(fixture = loadOsintFixture()) {
  const broker = fixture.ids.broker;
  const brokerAcct = fixture.ids.brokerAcct;
  const keys = new Set(fixture.bridgeLinkKeys || []);
  for (const link of fixture.links) {
    if (link.from === broker || link.to === broker || link.from === brokerAcct || link.to === brokerAcct) {
      keys.add(linkKey(link));
    }
  }
  return keys;
}

export function buildOsintGraph(fixture = loadOsintFixture()) {
  const drop = OSINT_WRONG() ? bridgeLinkKeys(fixture) : null;
  const links = drop ? fixture.links.filter(l => !drop.has(linkKey(l))) : fixture.links.slice();
  return {
    meta: fixture.meta,
    nodes: fixture.nodes,
    links,
    matchRecords: fixture.matchRecords,
    storyline: fixture.storyline,
    ids: fixture.ids,
    droppedBridgeLinks: drop ? fixture.links.length - links.length : 0,
  };
}

export function findPath(graph, from, to, { maxHops = 8 } = {}) {
  const adj = new Map();
  const add = (a, b) => { if (!adj.has(a)) adj.set(a, []); adj.get(a).push(b); };
  for (const link of graph.links) {
    add(link.from, link.to);
    add(link.to, link.from);
  }
  const prev = new Map([[from, null]]);
  const q = [from];
  while (q.length) {
    const cur = q.shift();
    const depth = (() => { let d = 0, x = cur; while (prev.get(x)) { d++; x = prev.get(x); } return d; })();
    if (depth >= maxHops) continue;
    for (const next of adj.get(cur) || []) {
      if (prev.has(next)) continue;
      prev.set(next, cur);
      if (next === to) {
        const path = [to];
        let x = to;
        while (prev.get(x)) { x = prev.get(x); path.push(x); }
        return path.reverse();
      }
      q.push(next);
    }
  }
  return null;
}

export function integrityReport(graph = buildOsintGraph()) {
  const ids = new Set(graph.nodes.map(n => n.id));
  const dangling = [];
  for (const link of graph.links) {
    if (!ids.has(link.from) || !ids.has(link.to)) dangling.push(link);
  }
  const badTimes = [];
  const checkTs = (label, ts) => {
    const t = Date.parse(ts);
    if (!ts || Number.isNaN(t)) badTimes.push(label);
  };
  for (const n of graph.nodes) checkTs(n.id, n.props?.ts);
  for (const l of graph.links) checkTs(`${l.type}:${l.from}->${l.to}`, l.props?.ts);
  const missingSteps = [];
  for (const step of graph.storyline.steps) {
    if (step.node && !ids.has(step.node)) missingSteps.push(step.id);
    if (step.from && !ids.has(step.from)) missingSteps.push(step.id);
    if (step.to && !ids.has(step.to)) missingSteps.push(step.id);
  }
  if (!ids.has(graph.storyline.path.from) || !ids.has(graph.storyline.path.to) || !ids.has(graph.storyline.path.via)) {
    missingSteps.push('path');
  }
  return {
    nodes: graph.nodes.length,
    links: graph.links.length,
    dangling,
    badTimes,
    missingSteps,
    path: findPath(graph, graph.storyline.path.from, graph.storyline.path.to),
  };
}
