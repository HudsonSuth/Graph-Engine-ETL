#!/usr/bin/env node
// Secrets CLI. Values are never printed.
//   node src/secrets-cli.js [--data dir] set <name>     # value from stdin
//   node src/secrets-cli.js [--data dir] list           # names only
//   node src/secrets-cli.js [--data dir] delete <name>
//   node src/secrets-cli.js [--data dir] rotate         # re-encrypt with STREAMGRAPH_SECRETS_KEY_NEW or the current key env
import { resolve } from 'node:path';
import { openSecretsStore } from './secrets-store.js';

const args = process.argv.slice(2);
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const dataDir = resolve(opt('--data') || 'data');
const rest = args.filter((a, i) => a !== '--data' && args[i - 1] !== '--data');
const cmd = rest[0];
const name = rest[1];

function readStdin() {
  return new Promise((resolveStdin, reject) => {
    const chunks = [];
    process.stdin.on('data', c => chunks.push(c));
    process.stdin.on('end', () => resolveStdin(Buffer.concat(chunks).toString('utf8').replace(/\r?\n$/, '')));
    process.stdin.on('error', reject);
  });
}

try {
  const store = openSecretsStore({ dataDir });
  switch (cmd) {
    case 'set': {
      if (!name) throw new Error('Usage: set <name>  (value on stdin)');
      const value = await readStdin();
      if (!value) throw new Error('Refusing to store an empty secret.');
      store.set(name, value);
      process.stdout.write(`saved ${name}\n`);
      break;
    }
    case 'list': {
      for (const n of store.names()) process.stdout.write(`${n}\n`);
      break;
    }
    case 'delete': {
      if (!name) throw new Error('Usage: delete <name>');
      store.delete(name);
      process.stdout.write(`deleted ${name}\n`);
      break;
    }
    case 'rotate': {
      const next = { ...process.env };
      if (process.env.STREAMGRAPH_SECRETS_KEY_NEW) next.STREAMGRAPH_SECRETS_KEY = process.env.STREAMGRAPH_SECRETS_KEY_NEW;
      if (process.env.STREAMGRAPH_SECRETS_PASSPHRASE_NEW) next.STREAMGRAPH_SECRETS_PASSPHRASE = process.env.STREAMGRAPH_SECRETS_PASSPHRASE_NEW;
      store.rotate(next);
      process.stdout.write('rotated\n');
      break;
    }
    default:
      throw new Error('Usage: node src/secrets-cli.js [--data dir] set|list|delete|rotate');
  }
} catch (e) {
  process.stderr.write(`${e.message}\n`);
  process.exit(1);
}
