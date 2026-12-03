// Competency scoring math, and the maritime question file against the seeded graph.
// STREAMGRAPH_COMPETENCY=broken marks every question as passing; test/wrong-competency.test.js requires this file to fail then.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { baltimoreVesselsFromCsv, BALTIMORE_PORT_ID, deriveAnswers } from '../src/eval/maritime.js';
import { belowThreshold, expectedOf, loadQuestions } from '../src/eval/competency.js';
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

test('Q1 expected vessels come from the positions.csv join, not wiki portOfCall links', { timeout: 60000 }, () => {
  const csv = baltimoreVesselsFromCsv();
  const derived = deriveAnswers();
  const doc = loadQuestions();
  const q1 = doc.questions.find(item => item.id === 'q1');
  const graded = expectedOf(q1, derived).nodes;
  assert.deepEqual(graded, csv.map(v => v.id));
  assert.deepEqual(derived.q1.nodes, csv.map(v => v.id));
  assert.equal(csv.length, 49);
  assert.equal(q1.groundTruth.portId, BALTIMORE_PORT_ID);
  assert.equal(q1.expect.from, 'csv-baltimore-vessels');
  assert.equal(q1.expect.nodes, undefined);
  const wiki = ['Vessel:maritime-kb:Cariad', 'Vessel:maritime-kb:Crux', 'Vessel:maritime-kb:Tamerlane'];
  for (const id of wiki) assert.equal(graded.includes(id), false, id);
  assert.deepEqual(derived.q1.wikiPortOfCallNodes, wiki);
  for (const name of ['CARIAD', 'CRUX', 'TAMERLANE']) assert.equal(csv.some(v => v.name === name), true, name);
  assert.ok(graded.every(id => id.startsWith('Vessel:') && !id.includes('maritime-kb')));
});

test('the question file matches the ground truth derived from the seeded demo', { timeout: 60000 }, () => {
  const doc = loadQuestions();
  const derived = deriveAnswers();
  const q = id => doc.questions.find(item => item.id === id);
  assert.equal(doc.questions.length, 4);
  assert.equal(q('q1').groundTruth.vesselCount, derived.q1.nodes.length);
  assert.equal(q('q1').groundTruth.vesselCount, 49);
  assert.deepEqual(q('q2').expect.nodes, derived.q2.nodes.map(({ id, name, degree }) => ({ id, name, degree })));
  assert.deepEqual(q('q3').expect.nodes, []);
  assert.equal(q('q3').groundTruth.wikiToDataLinks, derived.q3.wikiToDataLinks);
  assert.equal(q('q3').groundTruth.featureToDataLinks, derived.q3.featureToDataLinks);
  assert.equal(q('q3').groundTruth.wikiToDataLinks, 0);
  assert.equal(q('q4').expect.from, 'csv-baltimore-neighbors');
  assert.equal(q('q4').groundTruth.focus, derived.q4.focus);
  assert.equal(q('q4').groundTruth.focus, `Port:${BALTIMORE_PORT_ID}`);
  assert.equal(q('q4').groundTruth.degree, derived.q4.degree);
  assert.equal(q('q4').groundTruth.neighborCount, derived.q4.neighbors.length);
  assert.equal(derived.q4.degree, 363);
  assert.equal(derived.q4.neighbors.length, 363);
  assert.ok(derived.q4.neighbors.every(id => id.startsWith('Position:')));
  assert.equal(derived.q4.wikiClosedNeighborhood, 8);
  assert.deepEqual(q('q2').expect.nodes.map(n => n.degree), [430, 400, 363]);
});
