// Run the maritime competency questions through NL retrieval and score recall@k.
// The in-memory seeded graph is the default. source: 'neo4j' reads a database that is
// already running (read-only, via the existing retrieve adapter). This module does not
// start Neo4j, does not write to it, and does not call a model.
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { graphNeighbourhood } from '../agents/rag.js';
import { deriveAnswers, loadMaritimeGraph } from './maritime.js';
import { answerScoringMode, expectIds, scoreQuestion } from './score.js';

export const QUESTIONS_PATH = new URL('../../eval/competency/maritime.yaml', import.meta.url);

export function loadQuestions(path = QUESTIONS_PATH) {
  const doc = parse(readFileSync(path, 'utf8'));
  if (!doc || !Array.isArray(doc.questions) || !doc.questions.length) throw new Error('competency file has no questions');
  return doc;
}

/** Questions with expect.from take their node set from deriveAnswers, not from a hand-typed list. */
export function expectedOf(question, derived) {
  const from = question.expect?.from;
  if (!from) return { nodes: question.expect?.nodes || [], names: question.expect?.names || [] };
  switch (from) {
    case 'csv-baltimore-vessels': return { nodes: derived.q1.nodes, names: derived.q1.names };
    case 'csv-baltimore-neighbors': return { nodes: derived.q4.neighbors, names: [] };
    default: {
      const unexpected = from;
      throw new Error(`Unknown competency expect.from "${unexpected}"`);
    }
  }
}

export function retrievedIds(hits) {
  const out = [];
  for (const hit of hits || []) {
    const source = typeof hit === 'string' ? '' : hit?.source || '';
    if (source.startsWith('graph:')) out.push(source.slice('graph:'.length));
  }
  return out;
}

/**
 * @param {object} opts
 * @param {import('../graph.js').GraphStore} [opts.graph] in-memory graph. Loaded from the demo when omitted and source is graph.
 * @param {'graph'|'neo4j'} [opts.source]
 * @param {string[]|null} [opts.answers] answer text per question, same order. Scored only when answer scoring is enabled.
 * @param {boolean} [opts.answer] request answer scoring
 */
export async function evaluateCompetency({ graph, source = 'graph', answers = null, answer = false, env = process.env, questions = loadQuestions() } = {}) {
  switch (source) {
    case 'graph':
    case 'neo4j':
      break;
    default: {
      const unexpected = source;
      throw new Error(`Unknown competency source "${unexpected}"`);
    }
  }
  const store = source === 'graph' ? (graph || loadMaritimeGraph()) : null;
  const derived = deriveAnswers(store || undefined);
  const scoring = answerScoringMode(env, { answer });
  const kDefault = Number(questions.k) || 25;
  const rows = [];
  for (let i = 0; i < questions.questions.length; i++) {
    const q = questions.questions[i];
    const k = Number(q.k) || kDefault;
    const expected = expectedOf(q, derived);
    const retrieved = await graphNeighbourhood({
      graph: store,
      q: q.question,
      config: { source, vector: false, maxNodes: 25, hops: 1, seeds: 3 },
      env,
    });
    const ids = retrievedIds(retrieved.hits);
    const text = scoring.enabled ? (answers?.[i] ?? null) : null;
    const want = expectIds(expected.nodes);
    const score = scoreQuestion({ retrieved: ids, expected: want, k, answer: text, names: expected.names }, env);
    rows.push({
      id: q.id,
      question: q.question,
      k,
      recall: score.recall,
      answer: score.answer,
      pass: score.pass,
      expected: want,
      hit: want.filter(id => ids.slice(0, k).includes(id)),
      retrieved: ids.length,
      capped: !!retrieved.capped,
    });
  }
  const meanRecall = rows.reduce((s, r) => s + r.recall, 0) / rows.length;
  return { version: questions.version, source, k: kDefault, meanRecall, answerScoring: scoring, questions: rows };
}

export function belowThreshold(report, minRecall) {
  if (minRecall == null || !Number.isFinite(Number(minRecall))) return false;
  return report.meanRecall < Number(minRecall);
}
