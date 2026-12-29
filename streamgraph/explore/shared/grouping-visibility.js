// Which grouping boxes a hierarchy drawing shows.
// Suggested community hulls stay off until the Groups toggle or Apply asks for them.
// Containment boxes stay available from the Containers control, and stay off in a
// default hierarchy drawing so they do not cover the tree.

export function suggestedGroupingHullsOn({ layoutKind = 'force', communityGroups = false, groupingApplied = false } = {}) {
  if (layoutKind === 'hierarchy') return communityGroups === true || groupingApplied === true;
  return communityGroups === true;
}

export function containmentBoxesOn({ layoutKind = 'force', containersOn = true, containersOptIn = false } = {}) {
  if (containersOn === false) return false;
  if (layoutKind === 'hierarchy') return containersOptIn === true;
  return containersOn !== false;
}
