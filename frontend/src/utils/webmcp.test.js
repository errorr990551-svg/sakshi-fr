import { test } from 'node:test';
import assert from 'node:assert/strict';

// A stand-in for the browser: records what the page registers and fetches
globalThis.window = { location: { origin: 'https://steelmanufacturer.in', hostname: 'steelmanufacturer.in' } };
globalThis.document = {};
const setNavigator = (value) => Object.defineProperty(globalThis, 'navigator', { value, configurable: true });
setNavigator({});

const { agentApis } = await import('./agentBrowser.js');
const { TOOLS, registerTools } = await import('./webmcp.js');
const tool = (name) => TOOLS.find((t) => t.name === name);

test('nothing is offered in a browser without the interface', () => {
  assert.deepEqual(agentApis(), []);
  registerTools(); // must not throw
});

test('tools are registered with name, description, inputSchema and execute in every version of the interface', async () => {
  for (const put of [(api) => setNavigator({ modelContext: api }), (api) => { document.modelContext = api; }, (api) => { window.toolManager = api; }]) {
    setNavigator({}); delete document.modelContext; delete window.toolManager;
    const seen = [];
    put({ registerTool: (t) => { seen.push(t); } });
    registerTools();
    assert.deepEqual(seen.map((t) => t.name), ['search_products', 'read_page']);
    for (const t of seen) {
      assert.ok(t.description.length > 40 && typeof t.execute === 'function');
      assert.equal(t.inputSchema.type, 'object');
      assert.deepEqual(t.naturalLanguageProperties.inputSchema, t.inputSchema);
      assert.ok(t.naturalLanguageProperties.description && t.naturalLanguageProperties.outputSchema);
      assert.match(t.name, /^[A-Za-z0-9_.-]{1,128}$/);
    }
  }
  setNavigator({}); delete document.modelContext; delete window.toolManager;
});

test('a refused registration does not break the page', async () => {
  setNavigator({ modelContext: { registerTool: () => { throw new Error('duplicate'); } } });
  document.modelContext = { registerTool: () => Promise.reject(new Error('duplicate')) };
  registerTools();
  await new Promise((r) => setTimeout(r, 10)); // an unhandled rejection would fail this test
  setNavigator({}); delete document.modelContext;
});

test('search asks the MCP service and returns its results', async () => {
  globalThis.fetch = async (url, init) => {
    assert.match(url, /\/mcp$/);
    assert.deepEqual(JSON.parse(init.body).params, { name: 'search_products', arguments: { query: '316L pipe' } });
    return Response.json({ jsonrpc: '2.0', id: 1, result: { content: [], structuredContent: { results: [{ title: 'T', url: 'U', summary: 'S' }] } } });
  };
  assert.deepEqual(await tool('search_products').execute({ query: '316L pipe' }), { results: [{ title: 'T', url: 'U', summary: 'S' }] });
});

test('read_page reads our own Markdown copies only', async () => {
  let asked;
  globalThis.fetch = async (url) => { asked = url; return new Response('---\ntitle: "x"\n---\n'); };
  assert.match((await tool('read_page').execute({ url: 'https://steelmanufacturer.in/flanges' })).markdown, /^---/);
  assert.equal(asked, '/flanges/index.md');
  await assert.rejects(tool('read_page').execute({ url: 'https://example.com/' }), /steelmanufacturer\.in only/);
  globalThis.fetch = async () => new Response('<html>404</html>', { status: 404 });
  await assert.rejects(tool('read_page').execute({ url: '/nothing/' }), /No such page/);
});
