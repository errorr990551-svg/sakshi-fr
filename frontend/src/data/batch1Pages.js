// Batch 1 page upgrades: owner-reviewed drafts (src/content/batch1/*.md, rendered as written).
// Title and description are copied exactly from src/content/batch1/MANIFEST.md; the H1 is the draft's "# " line.
// `crumbs` follow the trail each page already had; `categorySlug` keeps the category's product grid below the draft.
export const BATCH1_PAGES = {
  '/electropolished-pipes/': {
    file: 'electropolished-pipes',
    title: 'Electropolished Stainless Steel Pipe Manufacturer India',
    description: 'Electropolished stainless steel pipe manufacturer in India: 304L, 316L and duplex to ASTM A270, A269, A312 and A790. 3.1 MTC, 100% PMI, Ra report.',
    crumbs: [{ name: 'Electropolished Pipes', url: '/electropolished-pipes/' }],
    categorySlug: 'electropolished-pipes',
  },
  '/ss-316l-electropolished-pipes/': {
    file: 'ss-316l-electropolished-pipes',
    title: 'SS 316L Electropolished Pipe Manufacturer India',
    description: 'SS 316L electropolished pipe manufacturer in India: UNS S31603 chemistry, sulphur 0.005–0.017% for orbital welding, WFI and bioprocess lines. 3.1 MTC, PMI.',
    crumbs: [{ name: 'Products', url: '/products/' }, { name: 'SS 316L Electropolished Pipes', url: '/ss-316l-electropolished-pipes/' }],
  },
  '/electropolished-pipes/duplex-electropolished-pipe/': {
    file: 'duplex-electropolished-pipe',
    title: 'Duplex 2205 Electropolished Pipe Manufacturer India',
    description: 'Duplex 2205 electropolished pipe manufacturer in India: ASTM A790 S31803/S32205 and super duplex S32750/S32760, PREN vs 316L, for seawater and brine.',
    crumbs: [{ name: 'Electropolished Pipes', url: '/electropolished-pipes/' }, { name: 'Duplex & Super Duplex Electropolished Pipe', url: '/electropolished-pipes/duplex-electropolished-pipe/' }],
  },
  '/stainless-steel-flanges/': {
    file: 'stainless-steel-flanges',
    title: 'Stainless Steel Flanges Manufacturer India | ASME B16.5',
    description: 'Forged stainless steel flanges to ASME B16.5: ASTM A182 F304L, F316L, F51 and F53, Class 150 to 2500, NPS 1/2 to 24. 3.1 certificate. Quote in 30 minutes.',
    crumbs: [{ name: 'SS Flanges', url: '/flanges/' }, { name: 'Stainless Steel Flanges', url: '/stainless-steel-flanges/' }],
  },
  '/electropolished-tubes/': {
    file: 'electropolished-tubes',
    title: 'Electropolished Tubes Manufacturer India | OD Tube',
    description: 'Electropolished tubes manufacturer in India: 304L and 316L OD tubing to ASTM A270, A269 and ASME BPE, BWG wall chart, orbital weld and tri-clamp fit.',
    crumbs: [{ name: 'Products', url: '/products/' }, { name: 'Electropolished Tubes', url: '/electropolished-tubes/' }],
  },
  '/electropolished-pipe-fittings/': {
    file: 'electropolished-pipe-fittings',
    title: 'Electropolished Pipe Fittings India | BPE & Buttweld',
    description: 'Electropolished pipe fittings India: 304L and 316L elbows, tees, reducers, tri-clamp ferrules and stub ends to ASME BPE and ASTM A403. 3.1 MTC, PMI, Ra report.',
    crumbs: [{ name: 'Electropolished Pipe Fittings', url: '/electropolished-pipe-fittings/' }],
    categorySlug: 'electropolished-pipe-fittings',
  },
  '/flange-dimension-chart/': {
    type: 'flange-dimension-chart', // the draft plus the size finder, drawing and hub tables (FlangeDimensionPage.jsx)
    file: 'flange-dimension-chart',
    title: 'ASME B16.5 Flange Dimensions Chart, Class 150 to 2500',
    description: 'ASME B16.5 flange dimensions chart in mm for Class 150, 300, 600, 900, 1500 and 2500: outside diameter, bolt circle, bolt holes, thickness and RF diameter.',
    crumbs: [{ name: 'Engineering Tools & Charts', url: '/weight-calculator/' }, { name: 'Flange Dimension Chart', url: '/flange-dimension-chart/' }],
  },
};
