// Product pages that stay on the website but not in Google: "noindex, follow", and left out of the sitemaps and of the
// pages offered to AI agents. Visitors still reach them from the product lists.
// Owner decision of 30 Dec 2026 (clean-up list, step 1). Reversible: take a page out of the list and rebuild.
export const HIDDEN_PAGES = [
  // Outside the main stainless steel range, or covered better by a sister page
  '/hastelloy-c276-round-bar/',
  '/s179-seamless-tubes/',
  '/ss-bright-seamless-tubes/',
  '/carbon-steel-seamless-pipe/',
  '/stainless-steel-angle/',
  '/hastelloy-c276-coil/',
  '/904l-fasteners/',
  '/hardox-400-plate/',
  '/stainless-steel-honed-pipe/',
  // Flange grades with little that a sister page does not already say
  '/flanges/ss-301-flange/',
  '/flanges/ss-302-flange/',
  '/flanges/ss-314-flange/',
  '/flanges/253-ma-flange/',
  '/flanges/13-8-mo-flange/',
  '/flanges/inconel-690-flange/',
  '/flanges/inconel-x-750-flange/',
  '/flanges/titanium-grade-12-flange/',
];

const HIDDEN = new Set(HIDDEN_PAGES);

// Accepts 'slug', '/slug' and '/slug/'
export const isHiddenPage = (path) => HIDDEN.has(`/${path.replace(/^\/+|\/+$/g, '')}/`);
