# Local-model Ask

Explore Ask stays on built-in rules by default. A local Ollama model can turn free-form questions into a validated JSON query plan. The model never runs raw text, never sees record values, and never writes.

## Modes

| `ASK_MODE` | Behaviour |
| --- | --- |
| `rules` (default) | Built-in sentence rules and analytics intents |
| `local` | Ollama plans the question. A bad plan is refused |
| `auto` | Try local, then fall back to rules on error, timeout, or low confidence |

The Ask panel has the same three-way toggle. `POST /api/explore/nl-ask` accepts `{ question, ids?, mode?, plan?, draft?, view? }`. An edited `plan` is validated again before it runs. When `draft` is set and `view` is not `live`, classic Ask and the Cypher subset read live plus that draft overlay. Analytics intents and the optional Kùzu mirror stay on live data.

## Setup

1. Install [Ollama](https://ollama.com).
2. Pull a small instruct or coder model, for example:

```
ollama pull llama3.2:3b
ollama pull qwen2.5-coder:3b
```

3. Start StreamGraph with local Ask:

```
ASK_MODE=auto OLLAMA_URL=http://127.0.0.1:11434 OLLAMA_MODEL=llama3.2:3b npm start
```

| Variable | Default | Meaning |
| --- | --- | --- |
| `ASK_MODE` | `rules` | `rules`, `local`, or `auto` |
| `OLLAMA_URL` | `http://127.0.0.1:11434` | Local Ollama HTTP URL |
| `OLLAMA_MODEL` | `llama3.2:3b` | Model name |
| `ASK_LOCAL_TIMEOUT_MS` | `8000` | Plan timeout |
| `ASK_LOCAL_MIN_CONFIDENCE` | `0.55` | Auto fallback threshold |

Cloud model hosts are refused. No API key is read.

## Recommended models

- `llama3.2:3b` — small instruct model, default
- `qwen2.5-coder:3b` or `qwen2.5-coder:7b` — stronger at JSON plans
- `llama3.1:8b` — better plans if the machine can hold it

## Safety

- The prompt contains only the live schema: node types, property names, and link types the viewer may see. Record values from restricted records are not included.
- The question is wrapped as untrusted data.
- The model must return a strict JSON plan (`intent`, types, filters with OR and ranges, path hops, analytics op, limit, confidence).
- The plan is validated, then compiled to the Cypher subset in `src/pattern-query` (OR, ranges, variable-length paths) and run through that engine. Access rules, markings, and per-dataset roles apply during the match.
- If that engine cannot run the plan, Ask falls back to the older query builder, path finder, and Analyze engines. Kùzu Cypher is used only when that mirror is enabled.
- Ask stays read-only. Cost warnings and timeouts still apply.

## Tests and eval

`npm test` uses a mock Ollama server with recorded plans. `ASK_LOCAL_IMPL=wrong` skips validation and drops filters; `test/wrong-ask-local.test.js` requires that suite to fail.

```
npm run eval:ask-local
```

The eval asks about 20 questions over the Shop and FIBO demos and prints accuracy when Ollama is running. If Ollama is down, it exits 0 and says the eval was skipped.
