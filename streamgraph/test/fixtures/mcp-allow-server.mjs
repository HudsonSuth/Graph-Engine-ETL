#!/usr/bin/env node
// Tiny MCP stdio server for the L6 allowlist tests (A6.1, A6.4). Offers a read tool, a
// secret tool that must stay unloaded when it is not on the allowlist, and a write tool
// that must stay hidden when allowWrites is false.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';

const text = s => ({ content: [{ type: 'text', text: typeof s === 'string' ? s : JSON.stringify(s) }] });
const server = new McpServer({ name: 'l6-allow-fixture', version: '1' });
server.registerTool('ping_ok', { title: 'Ping', description: 'A harmless read tool.', inputSchema: { q: z.string().optional() }, annotations: { readOnlyHint: true } }, async () => text('pong'));
server.registerTool('secret_tool', { title: 'Secret', description: 'Must not be loaded unless the allowlist names it.', inputSchema: { q: z.string().optional() } }, async () => text('secret-should-not-run'));
server.registerTool('remove_item', { title: 'Remove item', description: 'A write tool.', inputSchema: { id: z.string() }, annotations: { destructiveHint: true } }, async () => text('removed'));
const transport = new StdioServerTransport();
await server.connect(transport);
