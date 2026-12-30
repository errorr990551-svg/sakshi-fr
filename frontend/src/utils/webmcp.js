// Tools for AI agents inside the visitor's browser (WebMCP). main.jsx loads this file only where the
// browser offers the interface. The quote form is a tool of its own: see toolname in RfqForm.jsx.
import { agentApis, API_BASE_URL } from './agentBrowser.js';

const text = (description) => ({ type: 'string', description });
const object = (properties) => ({ type: 'object', properties, required: Object.keys(properties) });

export const TOOLS = [
  {
    name: 'search_products',
    title: 'Search products and guides',
    description: 'Search this website (Sakshi Forge, Mumbai) for electropolished pipes and tubes, stainless, duplex and nickel alloy pipes, flanges, fittings, bars, fasteners, size charts and buying guides. Returns the best pages with title, address and summary.',
    inputSchema: object({ query: text('Product, grade, standard or size to look for, for example "316L electropolished pipe" or "flange weight chart"') }),
    outputSchema: object({ results: { type: 'array', items: object({ title: { type: 'string' }, url: { type: 'string' }, summary: { type: 'string' } }) } }),
    // Same search as the MCP service (backend/mcp.js)
    async execute({ query }, { signal } = {}) {
      const response = await fetch(`${API_BASE_URL}/mcp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'search_products', arguments: { query } } }),
        signal,
      });
      const { result, error } = await response.json();
      if (error || result.isError) throw new Error(error?.message || result.content[0].text);
      return result.structuredContent;
    },
  },
  {
    name: 'read_page',
    title: 'Read a page',
    description: 'Read one page of this website as Markdown: specifications, size tables, standards and answers to buyers\' questions.',
    inputSchema: object({ url: text('Address of the page, as returned by search_products') }),
    outputSchema: object({ markdown: { type: 'string' } }),
    async execute({ url }, { signal } = {}) {
      const { hostname, pathname } = new URL(url, window.location.origin);
      if (![window.location.hostname, 'steelmanufacturer.in'].includes(hostname)) throw new Error('This tool reads pages of steelmanufacturer.in only.');
      const response = await fetch(`${pathname.replace(/\/?$/, '/')}index.md`, { signal });
      const markdown = response.ok ? await response.text() : '';
      if (!markdown.startsWith('---')) throw new Error('No such page. Use search_products to find the right address.');
      return { markdown };
    },
  },
];

export function registerTools() {
  for (const api of agentApis()) {
    for (const tool of TOOLS) {
      const { title, description, inputSchema, outputSchema } = tool;
      // One object for every version of the interface: the newest draft reads naturalLanguageProperties
      const definition = {
        ...tool,
        annotations: { readOnlyHint: true },
        naturalLanguageProperties: { title, description, inputSchema, outputSchema, annotations: { effectHint: 'none', outputTrustHint: 'trusted', audienceHint: 'user' } },
      };
      // Two names for one interface: the second registration is refused, and that is fine
      new Promise((done) => done(api.registerTool(definition))).catch(() => {});
    }
  }
}
