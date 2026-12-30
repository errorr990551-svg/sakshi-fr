// Run: npm test (node --test). Nothing goes over the network: fetch is stubbed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { SERVER_CARD, SITE, TOOLS, handleMcp, searchPages } from "./mcp.js";
import app from "./server.js";

const call = (body, headers = {}) =>
  app.request("/mcp", { method: "POST", headers: { "content-type": "application/json", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
const rpc = async (method, params, id = 1) => (await call({ jsonrpc: "2.0", id, method, params })).json();
const tool = async (name, args) => (await rpc("tools/call", { name, arguments: args })).result;

test("handshake: known protocol version is echoed, an unknown one gets our newest", async () => {
  const { result } = await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "1" } });
  assert.equal(result.protocolVersion, "2025-06-18");
  assert.deepEqual(result.capabilities, { tools: { listChanged: false } });
  assert.equal(result.serverInfo.name, SERVER_CARD.name);
  assert.equal((await rpc("initialize", { protocolVersion: "1999-01-01" })).result.protocolVersion, SERVER_CARD.protocolVersion);
  const note = await call({ jsonrpc: "2.0", method: "notifications/initialized" });
  assert.equal(note.status, 202);
  assert.equal(await note.text(), "");
});

test("tools are listed with a description and a schema, without our code", async () => {
  const { tools } = (await rpc("tools/list")).result;
  assert.deepEqual(tools.map((t) => t.name), ["search_products", "read_page", "quotation_checklist"]);
  for (const t of tools) {
    assert.ok(t.description && t.inputSchema.type === "object" && t.annotations.readOnlyHint);
    assert.ok(!("run" in t));
  }
});

test("search finds the right page for what buyers type", () => {
  const first = (q) => searchPages(q)[0]?.url.slice(SITE.length);
  assert.equal(first("flange weight chart"), "/flange-weight-chart/");
  assert.equal(first("ss 316l electropolished pipe"), "/ss-316l-electropolished-pipes/");
  assert.equal(first("Inconel 625 flanges"), "/inconel-625-flanges/");
  assert.equal(first("pipe schedule chart"), "/pipe-schedule-chart/");
  assert.equal(first("ep pipe supplier in Mumbai"), "/electropolished-pipes/");
  assert.equal(first("electropolished pipe Pune"), "/market-area/pune/");
  assert.equal(first("316L pipe").includes("market-area"), false);
  assert.match(first("weld neck flange"), /weld-neck-flanges/);
  assert.match(first("I need a hex bushing"), /hex-bushing/);
  assert.deepEqual(searchPages("zzzz qqqq"), []);
});

test("search answers as text and as data, and explains wrong input", async () => {
  const found = await tool("search_products", { query: "flange weight chart", limit: 2 });
  assert.equal(found.structuredContent.results.length, 2);
  assert.ok(found.content[0].text.includes(`${SITE}/flange-weight-chart/`));
  assert.ok((await tool("search_products", { query: "zzzz qqqq" })).content[0].text.includes("No page matches"));
  for (const args of [{}, { query: "" }, { query: "x".repeat(201) }, { query: "pipe", limit: 50 }]) assert.equal((await tool("search_products", args)).isError, true);
});

test("read_page passes on our Markdown and nothing else", async () => {
  let asked;
  globalThis.fetch = async (url) => { asked = String(url); return new Response('---\ntitle: "Flanges"\n---\n\n# Flanges\n'); };
  assert.ok((await tool("read_page", { url: `${SITE}/flanges/` })).content[0].text.includes("# Flanges"));
  assert.equal(asked, `${SITE}/flanges/index.md`);
  asked = null;
  for (const url of ["https://evil.example/", "http://127.0.0.1/", `${SITE}/no-such-page/`, `${SITE}@evil.example/flanges/`, "file:///etc/passwd", undefined])
    assert.equal((await tool("read_page", { url })).isError, true, String(url));
  assert.equal(asked, null);
  // The web host answered with a bot check, or not at all: summary and link instead
  for (const reply of [async () => new Response("<html>Checking your browser</html>"), async () => { throw new Error("timeout"); }]) {
    globalThis.fetch = reply;
    const { content } = await tool("read_page", { url: "/flanges/" });
    assert.ok(content[0].text.includes(`Open the page: ${SITE}/flanges/`));
    assert.ok(!content[0].text.includes("Checking"));
  }
});

test("no answer holds a phone number, and no tool can send anything", async () => {
  const all = JSON.stringify([SERVER_CARD, TOOLS, await tool("quotation_checklist", {}), (await rpc("initialize", {})).result]);
  assert.doesNotMatch(all, /82913|8291366340|wa\.me|tel:/);
  assert.ok(TOOLS.every((t) => t.annotations.readOnlyHint));
});

test("wrong requests get the errors the protocol asks for", async () => {
  assert.equal((await rpc("tools/call", { name: "nope" })).error.code, -32602);
  assert.equal((await rpc("resources/list")).error.code, -32601);
  assert.equal((await rpc("constructor")).error.code, -32601);
  const cases = [["{not json", 400, -32700], ["[]", 400, -32600], [{ id: 1, method: "ping" }, 400, -32600], ["x".repeat(70000), 413, -32600]];
  for (const [body, status, code] of cases) {
    const res = await call(body);
    assert.equal(res.status, status);
    assert.equal((await res.json()).error.code, code);
  }
  assert.equal((await call({ jsonrpc: "2.0", id: 1, method: "ping" }, { "mcp-protocol-version": "1999-01-01" })).status, 400);
  assert.equal((await app.request("/mcp")).status, 405);
  assert.equal((await handleMcp(new Request("https://x.example/mcp", { method: "DELETE" }))).status, 405);
});

test("any website may ask the MCP service, while the form still answers our site only", async () => {
  const other = { origin: "https://claude.ai" };
  const pre = await app.request("/mcp", { method: "OPTIONS", headers: { ...other, "access-control-request-method": "POST" } });
  assert.equal(pre.status, 204);
  assert.equal(pre.headers.get("access-control-allow-origin"), "*");
  assert.equal((await call({ jsonrpc: "2.0", id: 1, method: "ping" }, other)).headers.get("access-control-allow-origin"), "*");
  const form = await app.request("/api/contact", { method: "OPTIONS", headers: { ...other, "access-control-request-method": "POST" } });
  assert.equal(form.headers.get("access-control-allow-origin"), null);
});

test("the server card is served next to the endpoint", async () => {
  const res = await app.request("/mcp/server-card");
  assert.equal(res.headers.get("content-type"), "application/mcp-server-card+json");
  assert.deepEqual(await res.json(), SERVER_CARD);
});
