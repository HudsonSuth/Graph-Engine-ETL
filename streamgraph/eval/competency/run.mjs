// npm run eval:competency
// Scores the maritime questions against the in-memory demo graph.
//   --source neo4j     read a Neo4j that is already up (NEO4J_PASSWORD, bolt://127.0.0.1:7687). Nothing is written.
//   --answer           score answer texts from COMPETENCY_ANSWER_FILE (a JSON array of strings). No model is called.
//   --min-recall 0.8   exit 1 when mean recall@k is below this
//   --report           always exit 0 (CI). A low score is printed, not failed.
//   --out <file>       JSON results. Default: test-output/competency.json
import { readFileSync, writeFileSync } from 'node:fs';
import { evaluateCompetency, belowThreshold } from '../../src/eval/competency.js';
import { testOutput } from '../../test/test-output.js';

const args = process.argv.slice(2);
const opt = (name, fallback = null) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const has = name => args.includes(name);

const source = opt('--source', process.env.COMPETENCY_SOURCE || 'graph');
const answer = has('--answer');
const reportOnly = has('--report') || process.env.COMPETENCY_REPORT === '1';
const minRecall = opt('--min-recall', process.env.COMPETENCY_MIN_RECALL);
const outPath = opt('--out', testOutput('competency.json'));

let answers = null;
if (answer && process.env.COMPETENCY_ANSWER_FILE && !process.env.CI) {
  answers = JSON.parse(readFileSync(process.env.COMPETENCY_ANSWER_FILE, 'utf8'));
}

const report = await evaluateCompetency({ source, answer, answers });
const body = {
  at: new Date().toISOString(),
  reportOnly,
  minRecall: minRecall == null || minRecall === '' ? null : Number(minRecall),
  ...report,
};
writeFileSync(outPath, JSON.stringify(body, null, 2));
const lines = report.questions.map(q => `${q.id}  recall@${q.k}=${q.recall.toFixed(3)}  retrieved=${q.retrieved}  hit=${q.hit.length}/${q.expected.length}`);
console.log(lines.join('\n'));
console.log(`mean recall@k ${report.meanRecall.toFixed(3)}  source ${report.source}  answer ${report.answerScoring.reason}`);
console.log(`wrote ${outPath}`);
const fail = !reportOnly && belowThreshold(report, body.minRecall);
process.exit(fail ? 1 : 0);
