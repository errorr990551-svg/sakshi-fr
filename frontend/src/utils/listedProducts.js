import allProducts from '../data/products.json';
import categoriesData from '../data/categories.json';
import { REDIRECTED_PATHS } from '../data/redirects.js';

// The products shown in product lists and on related cards. A product merged into another page
// (src/data/redirects.js) is left out, because the page it was merged into has its own card.
// When that page is neither a product nor a category (Inconel 625 flanges is a grade page),
// the card stays and opens that page, so the item does not disappear from the lists.
const slugsWithCard = new Set([
  ...allProducts.map((p) => p['URL Slug']),
  ...categoriesData.map((c) => c['Category Slug'])
]);

export const listedProducts = allProducts.flatMap((p) => {
  const target = REDIRECTED_PATHS[`/${p['URL Slug']}/`];
  if (!target) return [p];
  const slug = target.replace(/^\/|\/$/g, '');
  return slugsWithCard.has(slug) ? [] : [{ ...p, 'URL Slug': slug }];
});
