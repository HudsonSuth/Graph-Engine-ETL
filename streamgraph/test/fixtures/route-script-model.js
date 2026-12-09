// Sequential [route:] cues for supervisor / llm_router offline runs. Each structured call
// consumes the next route, then the last one repeats.
import { HumanMessage } from '@langchain/core/messages';
import { FakeChatModel, GOOD_KEY } from './fake-chat-model.js';

export class RouteScriptModel extends FakeChatModel {
  constructor(routes, f = {}) {
    super({ structuredOutput: 'native', apiKey: GOOD_KEY, ...f });
    this._routes = [...routes];
    this.flags = { structuredOutput: 'native', ...(f.flags || {}) };
  }
  async _generate(messages, options) {
    const route = this._routes.length > 1 ? this._routes.shift() : this._routes[0];
    if (!route) return super._generate(messages, options);
    return super._generate([...messages, new HumanMessage(`[route:${route} conf:1]`)], options);
  }
}
