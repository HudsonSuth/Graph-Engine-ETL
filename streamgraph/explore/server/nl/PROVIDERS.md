# Plain-English question providers

Off by default. The studio setting (Graph explorer > Analyze > Plain-English questions) chooses one of:

| id | What it is | Network | Cost |
|---|---|---|---|
| `off` | Questions and captions disabled (default) | none | none |
| `rules` | `rules.js`: sentence patterns mapped onto the query builder, paths and degree | none | none |

## Plugging in a real model

A provider is an object `{ id, name, interpret(question, { types, fields }), caption(items) }` registered in
`PROVIDERS` in `explore/server/studio-routes.js`. `interpret` must return the same plan shapes `rules.js` returns
(`count`, `query`, `path`, `neighbours`, `top`); the server then runs the plan itself, so access rules still apply and
the model never sees data the user can't. Explore Ask can also use a local Ollama model (`ASK_MODE=local|auto`). That path is separate from this studio provider list: the model returns a validated JSON plan, and the server compiles the plan itself. See `docs/ask-local-model.md`. Only the question text and the type/field names the user may see should be sent. Nothing in this repository calls a paid API.
