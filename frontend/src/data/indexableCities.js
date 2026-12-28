// Market-area city pages that stay indexable ("index, follow") and are listed in sitemap-cities.xml.
// Owner decision of 28 Dec 2026. Every other city page still renders (HTTP 200, links intact) but
// carries "noindex, follow" and is left out of sitemap-cities.xml. The /market-area/ directory and
// the state hubs are not city pages and are not affected.
// Reversible: add or remove a slug (the part after /market-area/) and rebuild.
export const INDEXABLE_CITY_SLUGS = [
  // 12 core industrial hubs
  'mumbai', 'pune', 'hyderabad', 'ahmedabad', 'vadodara', 'ankleshwar',
  'bengaluru', 'chennai', 'delhi', 'new-delhi', 'visakhapatnam', 'baddi',
  // 8 hubs with Search Console clicks
  'hosur', 'kolhapur', 'savli', 'coimbatore', 'dewas', 'rajkot', 'nagpur', 'gandhinagar'
];

const INDEXABLE = new Set(INDEXABLE_CITY_SLUGS);

// Robots value for a city page, given its path ('/market-area/pune' or '/market-area/pune/')
export const cityRobots = (cityPath) =>
  INDEXABLE.has(cityPath.replace(/^\/market-area\//, '').replace(/\/+$/, '')) ? 'index, follow' : 'noindex, follow';
