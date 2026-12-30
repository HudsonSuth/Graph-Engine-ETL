// Default hierarchy drawings hide suggested grouping hulls and containment boxes.
// The Groups toggle, Apply, and the Containers control can turn them back on.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { containmentBoxesOn, suggestedGroupingHullsOn } from '../explore/shared/grouping-visibility.js';

test('default hierarchy render has no suggested-grouping hulls', () => {
  assert.equal(suggestedGroupingHullsOn({ layoutKind: 'hierarchy', communityGroups: false }), false);
  assert.equal(suggestedGroupingHullsOn({ layoutKind: 'hierarchy' }), false);
  assert.equal(containmentBoxesOn({ layoutKind: 'hierarchy', containersOn: true, containersOptIn: false }), false);
});

test('hierarchy shows grouping hulls after the toggle or Apply, and containers after the Containers control', () => {
  assert.equal(suggestedGroupingHullsOn({ layoutKind: 'hierarchy', communityGroups: true }), true);
  assert.equal(suggestedGroupingHullsOn({ layoutKind: 'hierarchy', groupingApplied: true }), true);
  assert.equal(containmentBoxesOn({ layoutKind: 'hierarchy', containersOn: true, containersOptIn: true }), true);
});

test('non-hierarchy layouts still draw containers when the Containers control is on', () => {
  assert.equal(containmentBoxesOn({ layoutKind: 'force', containersOn: true }), true);
  assert.equal(containmentBoxesOn({ layoutKind: 'force', containersOn: false }), false);
});
