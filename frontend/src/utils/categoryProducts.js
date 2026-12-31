import allProducts from '../data/products.json';
import { REDIRECTED_PATHS } from '../data/redirects.js';
import { listedProducts as productsData } from './listedProducts.js';
import { getParentCategoryName } from './categories';

// The fields the category page's product cards render
const card = (p) => ({
  'Product Name': p['Product Name'],
  'URL Slug': p['URL Slug'],
  'Category': p['Category'],
  'Image': p['Image'],
  'Meta Description (<=160 chars)': p['Meta Description (<=160 chars)']
});

const inCategory = (p, category) => getParentCategoryName(p).toLowerCase() === category['Parent Category']?.toLowerCase();

// Products that belong to a category
export function categoryProducts(category) {
  return productsData.filter((p) => inCategory(p, category)).map(card);
}

// The cards of a category page: its products, and in the place of a product that was merged into a product
// of another category the card of that product (dairy clamps -> EP tri-clover clamp), so the item stays in the list.
export function categoryCards(category) {
  const cards = new Map();
  allProducts.filter((p) => inCategory(p, category)).forEach((p) => {
    const slug = (REDIRECTED_PATHS[`/${p['URL Slug']}/`] || `/${p['URL Slug']}/`).replace(/^\/|\/$/g, '');
    const shown = productsData.find((q) => q['URL Slug'] === slug);
    if (shown && !cards.has(slug)) cards.set(slug, card(shown));
  });
  return [...cards.values()];
}

// Cross-link tag -> slug of the product it names (by product name or slug), for tags that match one
export function crossLinkSlugs(category) {
  const raw = category['Key Sub-Products to Cross-Link'];
  const slugs = {};
  if (!raw) return slugs;
  raw.split('|').map((item) => item.trim()).filter(Boolean).forEach((tag) => {
    const match = productsData.find(
      (p) => p['Product Name']?.toLowerCase() === tag.toLowerCase() || p['URL Slug']?.replace(/-/g, ' ').toLowerCase() === tag.toLowerCase()
    );
    if (match) slugs[tag] = match['URL Slug'];
  });
  return slugs;
}
