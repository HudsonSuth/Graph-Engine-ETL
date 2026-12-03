// Competency scoring math, and the maritime question file against the seeded graph.
// STREAMGRAPH_COMPETENCY=broken marks every question as passing; test/wrong-competency.test.js requires this file to fail then.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deriveAnswers } from '../src/eval/maritime.js';
import { belowThreshold, loadQuestions } from '../src/eval/competency.js';
import { answerNameScore, answerScoringMode, recallAtK, scoreQuestion } from '../src/eval/score.js';

test('recall@k is the fraction of expected nodes in the first k retrieved ids', () => {
  const retrieved = ['a', 'b', 'c', 'd', 'e'];
  assert.equal(recallAtK(retrieved, ['b', 'e', 'z', 'a'], 5), 0.75);
  assert.equal(recallAtK(retrieved, ['b', 'e', 'z', 'a'], 2), 0.5);
  assert.equal(recallAtK(retrieved, ['z'], 5), 0);
  assert.equal(recallAtK(retrieved, ['a', 'a'], 1), 1);
  assert.equal(recallAtK(retrieved, [], 5), 1);
  assert.equal(recallAtK([], ['a'], 5), 0);
  assert.equal(recallAtK(retrieved, ['e'], 0), 0);
});

test('answer name scoring is a case-insensitive fraction and is empty when no names are expected', () => {
  assert.equal(answerNameScore('Seen near Baltimore: Cariad, Crux and Tamerlane.', ['CARIAD', 'CRUX', 'TAMERLANE']), 1);
  assert.equal(answerNameScore('Only Cariad was there.', ['CARIAD', 'CRUX', 'TAMERLANE']), 1 / 3);
  assert.equal(answerNameScore('', ['CARIAD']), 0);
  assert.equal(answerNameScore('anything', []), null);
  assert.equal(answerNameScore('anything', null), null);
});

test('a partial retrieval does not pass', () => {
  const score = scoreQuestion({ retrieved: ['Vessel:maritime-kb:Cariad'], expected: ['Vessel:maritime-kb:Cariad', 'Vessel:maritime-kb:Crux'], k: 25, answer: 'CARIAD only', names: ['CARIAD', 'CRUX'] });
  assert.equal(score.recall, 0.5);
  assert.equal(score.answer, 0.5);
  assert.equal(score.pass, false);
});

test('a complete retrieval passes, and a skipped answer does not lower the score', () => {
  const score = scoreQuestion({ retrieved: ['a', 'b'], expected: [{ id: 'b' }, { id: 'a' }], k: 2, answer: null, names: ['A'] });
  assert.equal(score.recall, 1);
  assert.equal(score.answer, null);
  assert.equal(score.pass, true);
});

test('a mean recall under the threshold fails and a report-only run does not use this helper to pass', () => {
  assert.equal(belowThreshold({ meanRecall: 0.75 }, 0.99), true);
  assert.equal(belowThreshold({ meanRecall: 0.75 }, 0.75), false);
  assert.equal(belowThreshold({ meanRecall: 0.75 }, null), false);
});

test('answer scoring is skipped in CI and unless it is requested', () => {
  assert.equal(answerScoringMode({ CI: 'true' }, { answer: true }).enabled, false);
  assert.match(answerScoringMode({ CI: 'true' }, { answer: true }).reason, /CI/);
  assert.equal(answerScoringMode({}, { answer: false }).enabled, false);
  assert.equal(answerScoringMode({}, { answer: true }).enabled, true);
});

test('the question file matches the ground truth derived from the seeded demo', { timeout: 60000 }, () => {
  const doc = loadQuestions();
  const derived = deriveAnswers();
  const q = id => doc.questions.find(item => item.id === id);
  assert.equal(doc.questions.length, 4);
  assert.deepEqual(q('q1').expect.nodes, derived.q1.nodes);
  assert.deepEqual(q('q1').expect.names, derived.q1.names);
  assert.equal(q('q1').groundTruth.allPositionVesselCount, derived.q1.allPositionVesselCount);
  assert.deepEqual(q('q2').expect.nodes, derived.q2.nodes.map(({ id, name, degree }) => ({ id, name, degree })));
  assert.deepEqual(q('q3').expect.nodes, []);
  assert.equal(q('q3').groundTruth.wikiToDataLinks, derived.q3.wikiToDataLinks);
  assert.equal(q('q3').groundTruth.featureToDataLinks, derived.q3.featureToDataLinks);
  assert.equal(q('q3').groundTruth.wikiToDataLinks, 0);
  assert.deepEqual(q('q4').expect.nodes, derived.q4.closed);
  assert.equal(q('q4').groundTruth.closedNeighborhood, derived.q4.closedNeighborhood);
  assert.equal(q('q4').groundTruth.closedNeighborhood, 8);
  assert.equal(q('q4').groundTruth.incidentEdges, derived.q4.incidentEdges);
  assert.equal(q('q4').groundTruth.dataDegree, derived.q4.dataDegree);
  assert.deepEqual(q('q2').expect.nodes.map(n => n.degree), [430, 400, 363]);
});
