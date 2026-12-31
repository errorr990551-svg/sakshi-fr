import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { REDIRECTED_PATHS, isRedirectedPath } from './redirects.js';
import { HIDDEN_PAGES, isHiddenPage } from './hiddenPages.js';

const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
const productPaths = new Set(JSON.parse(read('./products.json')).map((p) => `/${p['URL Slug']}/`));
// Written by generate_sitemap.js at the start of every build, so these are the pages Google is asked to list
const inSitemap = new Set([...(read('../../public/sitemap.xml') + read('../../public/sitemap-cities.xml'))
  .matchAll(/<loc>https:\/\/steelmanufacturer\.in([^<]*)<\/loc>/g)].map((m) => m[1]));

test('a merged page leads straight to the final page, never to another merged page', () => {
  for (const [from, to] of Object.entries(REDIRECTED_PATHS)) {
    assert.match(from, /^\/.+\/$/);
    assert.ok(!isRedirectedPath(to), `${from} -> ${to} -> ${REDIRECTED_PATHS[to]}`);
  }
});

test('no merged page is in the sitemaps, and every merged product leads to a page that is', () => {
  for (const [from, to] of Object.entries(REDIRECTED_PATHS)) {
    assert.ok(!inSitemap.has(from), from);
    if (productPaths.has(from)) assert.ok(inSitemap.has(to), `${from} -> ${to}`);
  }
});

test('hidden pages exist, are not merged and are not in the sitemaps', () => {
  assert.equal(new Set(HIDDEN_PAGES).size, HIDDEN_PAGES.length);
  for (const path of HIDDEN_PAGES) {
    assert.ok(productPaths.has(path), path);
    assert.ok(!isRedirectedPath(path) && !inSitemap.has(path), path);
  }
  assert.ok(isHiddenPage('flanges/ss-301-flange') && isHiddenPage('/flanges/ss-301-flange'));
  assert.ok(!isHiddenPage('/flanges/ss-310s-flange/'));
});

test('no old address in .htaccess leads to a merged page', () => {
  const targets = [...read('../../public/.htaccess').matchAll(/^RewriteRule \S+ https:\/\/steelmanufacturer\.in(\/[^\s$%]*) /gm)].map((m) => m[1]);
  assert.ok(targets.length > 50);
  for (const to of targets) assert.ok(!isRedirectedPath(to), to);
});
