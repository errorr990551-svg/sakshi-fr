import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { INDEXABLE_CITY_SLUGS, cityRobots } from './indexableCities.js';

const cityPaths = new Set(JSON.parse(readFileSync(new URL('./market_cities.json', import.meta.url))).map((c) => c.path));

test('every kept city hub has a page and is listed once', () => {
  assert.equal(new Set(INDEXABLE_CITY_SLUGS).size, INDEXABLE_CITY_SLUGS.length);
  for (const slug of INDEXABLE_CITY_SLUGS) assert.ok(cityPaths.has(`/market-area/${slug}`), slug);
});

test('kept hubs are index, follow; every other city is noindex, follow', () => {
  assert.equal(cityRobots('/market-area/mumbai'), 'index, follow');
  assert.equal(cityRobots('/market-area/savli/'), 'index, follow');
  assert.equal(cityRobots('/market-area/kolkata'), 'noindex, follow');
  assert.equal(cityRobots('/market-area/mumbai-suburbs'), 'noindex, follow');
});
