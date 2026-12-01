// Child server for the A3.2 crash test (test/l3.test.js). Offline: the fake model, a temp data dir, one tool.
// The tool records every call it receives in <data>/tool-calls.log (that file is the side effect we must not repeat)
// and answers "[slow] ...", which makes the fake model's next call sleep for 10 s so the parent can kill this process
// while the run is mid-graph.
import { appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { startServer } from '../../src/app.js';
import { GOOD_KEY } from './fake-chat-model.js';

process.env.FAKE_KEY = GOOD_KEY;
const dataDir = process.env.SG_CRASH_DATA;
const S = await startServer({ port: 0, dataDir, log: () => {}, syncIntervalMs: 100000 });
const cfg = S.studio.llm.models();
cfg.agents = { enabled: true };
cfg.models.fake = { provider: 'fake', model: 'fake-1', keyRef: 'env:FAKE_KEY', transport: 'direct', locality: 'local', options: { fake: { toolCalling: true } } };
cfg.defaults.chat = 'fake';
S.studio.llm.saveModels(cfg, { isAdmin: true });
S.app.agentTools = [{
  name: 'count', description: 'count one call', parameters: { type: 'object', properties: { n: { type: 'string' } } },
  async invoke(args) { appendFileSync(join(dataDir, 'tool-calls.log'), `${JSON.stringify(args)}\n`); return '[slow] counted'; },
}];
process.stdout.write(`PORT ${S.app.port}\n`);
