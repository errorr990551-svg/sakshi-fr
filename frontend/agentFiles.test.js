import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pageMarkdown } from './agentFiles.js';
import { SERVER_CARD } from '../backend/mcp.js';

const SITE = 'https://steelmanufacturer.in';

test('the Markdown copy holds the page text without header, breadcrumbs and footer', () => {
  const bodyHtml = '<header><a href="/">Logo</a></header><div><div><a href="/">Home</a></div><h1>Hex Bushing</h1><p>Class 3000.</p></div><footer>Address</footer>';
  assert.equal(pageMarkdown({ url: `${SITE}/x/`, title: 'Hex "Bushing"', description: 'D', date: '2026-12-30', bodyHtml }, SITE),
    `---\ntitle: "Hex \\"Bushing\\""\ndescription: "D"\nurl: ${SITE}/x/\nlast_updated: 2026-12-30\n---\n\n# Hex Bushing\n\nClass 3000.\n\n---\n\nQuotation: ${SITE}/contact-us/ or info@steelmanufacturer.in (Sakshi Forge, Mumbai, India)\n`);
});

test('the server card has the fields of the final format and of the draft scanners look for', () => {
  assert.match(SERVER_CARD.name, /^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/);
  assert.match(SERVER_CARD.version, /^\d+\.\d+\.\d+$/);
  assert.ok(SERVER_CARD.description.length <= 100);
  assert.equal(SERVER_CARD.remotes[0].url, SERVER_CARD.transport.endpoint);
  assert.match(SERVER_CARD.transport.endpoint, /^https:\/\//);
  assert.ok(SERVER_CARD.capabilities.tools && SERVER_CARD.serverInfo.version && SERVER_CARD.protocolVersion);
});
