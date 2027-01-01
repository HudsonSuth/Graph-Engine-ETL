// Recorded Ollama replies for Ask local-mode tests. No live model is required.
import { createServer } from 'node:http';

const readJson = async req => {
  const chunks = [];
  for await (const x of req) chunks.push(x);
  return chunks.length ? JSON.parse(Buffer.concat(chunks).toString('utf8')) : {};
};

export const RECORDED = {
  'how many customers': {
    intent: 'count', nodeTypes: ['Customer'], linkTypes: [], filters: [],
    limit: 50, confidence: 0.93, explanation: 'Count Customer nodes.',
  },
  'customers named Ada Park': {
    intent: 'query', nodeTypes: ['Customer'], linkTypes: [],
    filters: [{ nodeType: 'Customer', field: 'name', op: 'eq', value: 'Ada Park' }],
    limit: 20, confidence: 0.91, explanation: 'Customers whose name is Ada Park.',
  },
  'customers named Ada Park or Bob Stone': {
    intent: 'query', nodeTypes: ['Customer'], linkTypes: [],
    filters: [{
      or: [
        { nodeType: 'Customer', field: 'name', op: 'eq', value: 'Ada Park' },
        { nodeType: 'Customer', field: 'name', op: 'eq', value: 'Bob Stone' },
      ],
    }],
    limit: 20, confidence: 0.9, explanation: 'Customers named Ada Park or Bob Stone.',
  },
  'products priced from 50 to 100': {
    intent: 'query', nodeTypes: ['Product'], linkTypes: [],
    filters: [{ nodeType: 'Product', field: 'price', op: 'range', gte: 50, lte: 100 }],
    limit: 20, confidence: 0.88, explanation: 'Products with price between 50 and 100.',
  },
  'path from Ada Park to Trail Shoe': {
    intent: 'path', nodeTypes: ['Customer', 'Product'], linkTypes: [],
    path: { from: 'Ada Park', to: 'Trail Shoe', hops: 4 },
    limit: 20, confidence: 0.86, explanation: 'Shortest path from Ada Park to Trail Shoe.',
  },
  'who is connected to Ada Park': {
    intent: 'neighbours', nodeTypes: [], linkTypes: [], name: 'Ada Park',
    limit: 20, confidence: 0.9, explanation: 'Neighbours of Ada Park.',
  },
  'highest betweenness nodes': {
    intent: 'analytics', nodeTypes: [], linkTypes: [],
    analytics: { op: 'betweenness', n: 5 },
    limit: 5, confidence: 0.92, explanation: 'Rank nodes by betweenness.',
  },
  'show communities': {
    intent: 'analytics', nodeTypes: [], linkTypes: [],
    analytics: { op: 'communities', n: 8 },
    limit: 20, confidence: 0.84, explanation: 'Find communities.',
  },
  'low confidence question': {
    intent: 'query', nodeTypes: ['Customer'], linkTypes: [], filters: [],
    limit: 10, confidence: 0.2, explanation: 'Not sure.',
  },
  'malformed plan': 'this is not json',
  'write intent': {
    intent: 'delete', nodeTypes: ['Customer'], filters: [], confidence: 0.99, explanation: 'Delete customers.',
  },
  'unknown type': {
    intent: 'query', nodeTypes: ['Widget'], filters: [], confidence: 0.95, explanation: 'Show widgets.',
  },
};

function questionFromPrompt(body) {
  const user = (body.messages || []).map(m => m.content).join('\n');
  const m = user.match(/<untrusted>\s*([\s\S]*?)\s*<\/untrusted>/);
  return (m ? m[1] : user).trim();
}

export async function mockAskOllama({ delayMs = 0, recorded = RECORDED } = {}) {
  const hits = [];
  const prompts = [];
  const srv = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    hits.push(`${req.method} ${url.pathname}`);
    const send = (code, obj) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(obj)); };
    if (url.pathname === '/api/tags') return send(200, { models: [{ name: 'llama3.2:3b' }] });
    if (url.pathname !== '/api/chat') return send(404, { error: 'not found' });
    const body = await readJson(req);
    const question = questionFromPrompt(body);
    prompts.push({ question, body, user: (body.messages || []).find(m => m.role === 'user')?.content || '' });
    if (delayMs) await new Promise(r => setTimeout(r, delayMs));
    const rec = recorded[question];
    const content = rec == null ? JSON.stringify({ intent: 'query', nodeTypes: ['Customer'], filters: [], confidence: 0.4, explanation: 'fallback recording' })
      : typeof rec === 'string' ? rec : JSON.stringify(rec);
    return send(200, { model: body.model, message: { role: 'assistant', content }, done: true });
  });
  await new Promise(r => srv.listen(0, '127.0.0.1', r));
  return {
    url: `http://127.0.0.1:${srv.address().port}`,
    hits,
    prompts,
    close: () => new Promise(r => srv.close(r)),
  };
}
