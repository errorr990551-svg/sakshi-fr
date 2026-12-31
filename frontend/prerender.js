import fs from 'fs';
import crypto from 'crypto';
import path from 'path';
import { fileURLToPath } from 'url';
import { REDIRECTED_PATHS, isRedirectedPath } from './src/data/redirects.js';
import { isHiddenPage } from './src/data/hiddenPages.js';
import { INDEXABLE_CITY_SLUGS, cityRobots } from './src/data/indexableCities.js';
import { buildCityFaqs } from './src/data/cityContent.js';
import { customCityData } from './src/data/customCityData.js';
import { visibleProductFaqs } from './src/utils/productFaqs.js';
import { formatTitle, formatMetaDesc } from './src/utils/titles.js';
import { CATEGORY_GUIDES } from './src/data/categoryGuides.js';
import { ELBOW_GUIDE } from './src/data/elbowGuide.js';
import { WEIGHT_GUIDE } from './src/data/weightGuide.js';
import { QUALITY_FAQS } from './src/data/qualityPage.js';
import { CERT_FAQS, MARKET_FAQS } from './src/data/trustPages.js';
import { gradePages, standardPages } from './src/data/seo_master_data.js';
import { organizationSchema, localBusinessSchema } from './src/data/business.js';
import { EP_PROCESS_VIDEO } from './src/data/videos.js';
import { FLANGE_CHART_PAGES, pageCrumbs } from './src/data/flangeChartPages.js';
import { PIPE_SCHEDULE_GUIDE, PIPE_SCHEDULE_CRUMBS } from './src/data/chartGuides.js';
import { CATALOGUE_GUIDE, CATALOGUE_CRUMBS } from './src/data/catalogueGuide.js';
import { BATCH1_PAGES } from './src/data/batch1Pages.js';
import { draftFaqs } from './src/utils/draftMarkdown.js';
import { writeAgentFiles } from './agentFiles.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://steelmanufacturer.in';



async function runPrerender() {
  console.log('Starting static pre-rendering...');

  // 1. Import render function from compiled server bundle
  const serverBundlePath = path.join(__dirname, 'dist/server/main-ssr.js');
  if (!fs.existsSync(serverBundlePath)) {
    console.error(`Error: Server bundle not found at ${serverBundlePath}. Run vite build --ssr first.`);
    process.exit(1);
  }
  
  const { render, productCategoryCrumb } = await import('./dist/server/main-ssr.js');
  const { odishaCityData } = await import('./src/data/odishaCityData.js');
  const { maharashtraCityData } = await import('./src/data/maharashtraCityData.js');
  const { karnatakaCityData } = await import('./src/data/karnatakaCityData.js');
  const { gujaratCityData } = await import('./src/data/gujaratCityData.js');
  const { telanganaCityData } = await import('./src/data/telanganaCityData.js');
  const { westBengalCityData } = await import('./src/data/westBengalCityData.js');
  const { madhyaPradeshCityData } = await import('./src/data/madhyaPradeshCityData.js');
  const { andhraPradeshCityData } = await import('./src/data/andhraPradeshCityData.js');
  const { blogPosts } = await import('./src/data/blogData.js');
  const { caseStudies, caseHub } = await import('./src/data/caseStudies.js');

  // 2. Load template and data models
  const templatePath = path.join(__dirname, 'dist/index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  // Each page component is its own chunk: preload the page's chunk (and its imports and CSS)
  // so it downloads in parallel with the entry script instead of after it.
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'dist/.vite/manifest.json'), 'utf-8'));
  const entryKey = Object.keys(manifest).find((k) => manifest[k].isEntry);
  const entryDeps = new Set();
  const collectDeps = (key, into) => {
    if (!manifest[key] || into.has(key)) return;
    into.add(key);
    (manifest[key].imports || []).forEach((k) => collectDeps(k, into));
  };
  collectDeps(entryKey, entryDeps);
  const pageAssetTags = (component) => {
    const keys = new Set();
    collectDeps(`src/components/${component}.jsx`, keys);
    const tags = [];
    keys.forEach((k) => {
      if (entryDeps.has(k)) return;
      tags.push(`<link rel="modulepreload" crossorigin href="/${manifest[k].file}">`);
      (manifest[k].css || []).forEach((css) => tags.push(`<link rel="stylesheet" crossorigin href="/${css}">`));
    });
    return tags.join('\n    ');
  };
  const embedRoute = (route) => `<script id="route-data" type="application/json">${JSON.stringify(route).replace(/</g, '\\u003c')}</script>`;

  const corePages = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/data/core_pages.json'), 'utf-8'));
  const categories = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/data/categories.json'), 'utf-8'));
  const products = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/data/products.json'), 'utf-8'));
  const marketCities = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/data/market_cities.json'), 'utf-8')).filter(c => c.path && c.city && c.path !== '/');
  const epBuildSpecData = fs.existsSync(path.join(__dirname, 'src/data/ep_build_spec_data.json'))
    ? JSON.parse(fs.readFileSync(path.join(__dirname, 'src/data/ep_build_spec_data.json'), 'utf-8'))
    : [];


  // 3. Assemble routes list
  const routes = [];

  // Core Pages
  corePages.forEach(p => {
    routes.push({
      url: p.URL,
      type: p.Slug === '' ? 'home' : p.Slug,
      slug: p.Slug,
      title: p['Meta Title'],
      description: p['Meta Description'],
      robots: p['Robots'] || 'index, follow',
      keywords: p['Primary Keyword'] ? (p['Secondary Keywords'] ? `${p['Primary Keyword']}, ${p['Secondary Keywords']}` : p['Primary Keyword']) : '',
      data: p
    });
  });

  // Categories
  categories.forEach(c => {
    routes.push({
      url: `${BASE_URL}/${c['Category Slug']}/`,
      type: 'category',
      slug: c['Category Slug'],
      title: c['Category Meta Title'],
      description: c['Category Meta Description'],
      robots: c['Robots'] || 'index, follow',
      keywords: c['Primary KW'] ? (c['Secondary KWs'] ? `${c['Primary KW']}, ${c['Secondary KWs']}` : c['Primary KW']) : '',
      data: c
    });
  });

  // Products
  products.forEach(p => {
    routes.push({
      url: `${BASE_URL}/${p['URL Slug']}/`,
      type: 'product',
      slug: p['URL Slug'],
      title: p['Meta Title'] || p['Meta Title (<=60 chars)'] || p['Product Name'],
      description: p['Meta Description'] || p['Meta Description (<=160 chars)'] || p['Product Description'] || '',
      robots: isHiddenPage(p['URL Slug']) ? 'noindex, follow' : 'index, follow', // src/data/hiddenPages.js
      keywords: p['Primary Keyword'] ? (p['Secondary Keywords (3-5)'] ? `${p['Primary Keyword']}, ${p['Secondary Keywords (3-5)']}` : p['Primary Keyword']) : '',
      data: p
    });
  });
  
  // Market Area page
  routes.push({
    url: `${BASE_URL}/market-area/`,
    type: 'market-area',
    slug: 'market-area',
    title: 'Flange & EP Pipe Supplier Across India | Quote in 30 Min',
    description: 'Find your city: ASME B16.5 flanges, B16.11 forged fittings and electropolished pipes supplied from Mumbai across India. ISO 9001:2015. Quote in 30 minutes.',
    robots: 'index, follow',
    keywords: 'electropolished pipe supplier India, flange supplier India, electropolished pipe cities, Sakshi Forge market area',
    data: null
  });

  // Market Cities pages
  marketCities.forEach(c => {
    const cleanPath = c.path.replace(/\/+$/, '');
    routes.push({
      url: `${BASE_URL}${cleanPath}`,
      type: 'market-city',
      slug: cleanPath.startsWith('/') ? cleanPath.substring(1) : cleanPath, // remove starting slash
      title: c.pageTitle,
      description: c.metaDescription,
      robots: cityRobots(cleanPath), // noindex unless the city is in src/data/indexableCities.js
      keywords: c.primaryKeyword ? (c.topSecondaryKeywords ? `${c.primaryKeyword}, ${c.topSecondaryKeywords}` : c.primaryKeyword) : '',
      data: c
    });
  });

  // Workbook New Pages & Tools
  const extraPages = [
    { url: `${BASE_URL}/gallery/`, type: 'gallery', slug: 'gallery', title: 'Photo & Video Gallery | Sakshi Forge, Mumbai', description: 'Photos and short videos from Sakshi Forge, Mumbai: electropolished pipes and end caps, a surface roughness (Ra) check inside a pipe, wrapping and truck loading.', data: null },
    { url: `${BASE_URL}/clients/`, type: 'clients', slug: 'clients', title: 'Our Clients & Industries | Sakshi Forge', description: 'Industries Sakshi Forge supplies from Mumbai: oil and gas, pharma, chemical, power, marine and heavy engineering. EN 10204 3.1 certificate with every order.', data: null },
    { url: `${BASE_URL}/catalogue/`, type: 'catalogue', slug: 'catalogue', title: 'Electropolished Pipe & Tube Catalogue (PDF) | Sakshi Forge', description: 'Free 3-page PDF of our electropolished pipe and tube range: standards, grades, SF1/SF4 finishes, 3.1 documents, tube OD and pipe schedule tables.', data: null },
    { url: `${BASE_URL}/team/`, type: 'team', slug: 'team', title: 'Leadership & Engineering Team | Sakshi Forge', description: 'Meet the Sakshi Forge leadership, metallurgy and quality assurance team behind our stainless steel flanges, forged fittings and electropolished pipes.', data: null },
    { url: `${BASE_URL}/stainless-steel-elbow/`, type: 'stainless-steel-elbow', slug: 'stainless-steel-elbow', title: 'Stainless Steel Elbow Manufacturer in India | Sakshi Forge', description: 'SS elbow supplier in Mumbai: ASME B16.9 buttweld 45°, 90° and 180° elbows in A403 WP304 to WP316L, and B16.11 forged elbows. 3.1 certificate, PMI.', data: null },
    { url: `${BASE_URL}/ss-304-pipe-fittings-flanges/`, type: 'grade', slug: 'ss-304-pipe-fittings-flanges', title: 'SS 304 & 304L Flanges, Pipe Fittings, Pipe | Supplier India', description: 'SS 304 and 304L flanges, fittings, pipe and bolts: the right name for each product, pressure table, 304 or 201 check. 3.1 certificate, quote in 30 min.', data: null },
    { url: `${BASE_URL}/ss-316-316l-pipe-fittings-flanges/`, type: 'grade', slug: 'ss-316-316l-pipe-fittings-flanges', title: 'SS 316 & 316L Pipe, Fittings, Flanges | Supplier India', description: 'SS 316 and 316L pipe, fittings, flanges and bolts: which parts of a line need 316, how to prove the grade, when it is not enough. Quote in 30 minutes.', data: null },
    { url: `${BASE_URL}/duplex-2205-products/`, type: 'grade', slug: 'duplex-2205-products', title: 'Duplex 2205 Flanges, Fittings, Pipe & Bolts Supplier | Mumbai', description: 'Duplex 2205 (S31803/S32205) flanges F51/F60, pipe A790, fittings A815 and bolts: what to write for each product. 3.1 certificate. Quote within 30 minutes.', data: null },
    { url: `${BASE_URL}/super-duplex-2507-products/`, type: 'grade', slug: 'super-duplex-2507-products', title: 'Super Duplex 2507 & S32760 Flanges, Fittings, Pipe | Mumbai', description: 'Super duplex S32750 (F53) and S32760 (F55): pipe, flanges, fittings and bolts, the right name for each product, tests and an order list. Quote in 30 minutes.', data: null },
    { url: `${BASE_URL}/inconel-625-flanges/`, type: 'grade', slug: 'inconel-625-flanges', title: 'Inconel 625 Flanges Supplier in Mumbai | ASTM B564 N06625', description: 'Inconel 625 flanges to ASTM B564 (UNS N06625, 2.4856) from Mumbai: Grade 1 or 2, B16.5 Group 3.8, 3.1 certificate, PMI on every piece. Quote in 30 min.', data: null },
    { url: `${BASE_URL}/asme-b16-11-forged-fittings/`, type: 'standard', slug: 'asme-b16-11-forged-fittings', title: 'ASME B16.11 Forged Pipe Fittings: Class 3000, 6000 & 9000', description: 'Forged pipe fittings to ASME B16.11 in F304L and F316L: which class fits which pipe schedule, socket weld or threaded, an RFQ line. Quote in 30 minutes.', data: null },
    { url: `${BASE_URL}/asme-b16-5-flanges/`, type: 'standard', slug: 'asme-b16-5-flanges', title: 'ASME B16.5 Flanges Supplier Mumbai | Class 150 to 2500', description: 'ASME B16.5 flanges in F304L, F316L, duplex and nickel alloys: classes and sizes covered, the rating group of each flange steel and a complete RFQ line.', data: null },
    { url: `${BASE_URL}/astm-a105-flanges/`, type: 'standard', slug: 'astm-a105-flanges', title: 'ASTM A105 Flanges Supplier India | Carbon Steel, A105N', description: 'ASTM A105 carbon steel flanges to ASME B16.5: pressure by class, when A105 must be normalised, when to take LF2 or F11. 3.1 certificate, quote in 30 min.', data: null },
    { url: `${BASE_URL}/astm-a270-sanitary-tube/`, type: 'standard', slug: 'astm-a270-sanitary-tube', title: 'ASTM A270 Sanitary Tubes | EP & BA Finish', description: 'ASTM A270 sanitary stainless steel tubing in 304L and 316L with electropolished (EP) and bright annealed (BA) finishes for food, dairy and pharma lines.', data: null },
    { url: `${BASE_URL}/flange-dimension-chart/`, type: 'draft', slug: 'flange-dimension-chart', data: null }, // title and description: batch1Pages.js
    ...Object.entries(FLANGE_CHART_PAGES).map(([slug, { title, description }]) => ({ url: `${BASE_URL}/${slug}/`, type: 'flange-chart', slug, title, description, data: null })),
    { url: `${BASE_URL}/pipe-schedule-chart/`, type: 'chart-tool', slug: 'pipe-schedule-chart', title: 'Pipe Schedule Chart in mm: Sch 5S to XXS, NPS and DN', description: 'Pipe schedule chart in mm for NPS 1/2 to 12 (DN 15 to 300): OD, wall and bore in Sch 5S, 10S, 40, 80, 160, STD, XS and XXS, and where Sch 40 and 40S differ.', data: null },
    { url: `${BASE_URL}/flange-exporter-usa/`, type: 'export', slug: 'flange-exporter-usa', title: 'Indian Flange & Fittings Exporter to USA', description: 'Sakshi Forge exports ASME B16.5 flanges, forged fittings and stainless steel pipe fittings from India to buyers in the USA, with full material traceability.', data: { countryType: 'usa' } },
    { url: `${BASE_URL}/flange-supplier-uae/`, type: 'export', slug: 'flange-supplier-uae', title: 'Flange & Pipe Fittings Supplier to UAE', description: 'Sakshi Forge supplies flanges, forged fittings and stainless steel pipe fittings from India to oil, gas and process plants across the UAE.', data: { countryType: 'uae' } },
    { url: `${BASE_URL}/flange-supplier-saudi-arabia/`, type: 'export', slug: 'flange-supplier-saudi-arabia', title: 'Flange Supplier to Saudi Arabia', description: 'Sakshi Forge supplies ASME flanges, forged fittings and stainless steel pipe fittings from India to industrial and oil and gas projects in Saudi Arabia.', data: { countryType: 'saudi-arabia' } },
    { url: `${BASE_URL}/tamil-nadu/`, type: 'tamil-nadu-hub', slug: 'tamil-nadu', title: 'Electropolished Pipe Supplier in Tamil Nadu | 10 Industrial Belts | Sakshi Forge', description: 'Factory-direct electropolished SS 304L and 316L pipes supplied across Tamil Nadu: Chennai, Coimbatore, Hosur, Cuddalore, Trichy, Salem, Madurai, Thoothukudi, Erode, Vellore.', data: null },
    { url: `${BASE_URL}/karnataka/`, type: 'karnataka-hub', slug: 'karnataka', title: 'Electropolished Pipe Manufacturer Across Karnataka | Sakshi Forge', description: 'Sakshi Forge supplies electropolished SS 316L and 304L pipes across Karnataka industrial corridors: Bengaluru, Tumakuru, Mysuru, Mangaluru, Bidar, Hubballi-Dharwad, Belagavi, Hassan, Raichur and Mandya.', data: null },
    { url: `${BASE_URL}/market-area/gujarat/`, type: 'gujarat-hub', slug: 'market-area/gujarat', title: 'Electropolished Pipe Manufacturer Across Gujarat | Sakshi Forge', description: 'Sakshi Forge supplies electropolished SS 316L and 304L pipes across Gujarat industrial belts: Ahmedabad, Vadodara, Vapi, Sanand, Ankleshwar, Surat, Dahej, Anand and Mehsana.', data: null },
    { url: `${BASE_URL}/market-area/telangana/`, type: 'telangana-hub', slug: 'market-area/telangana', title: 'Electropolished Pipe Manufacturer Across Telangana | Sakshi Forge', description: 'Sakshi Forge supplies electropolished SS 316L and 304L pipes across Telangana industrial belts: Hyderabad, Sangareddy, Patancheru, Karimnagar, Mahabubnagar, Warangal, Nizamabad, Siddipet, Ramagundam and Khammam.', data: null },
    { url: `${BASE_URL}/market-area/west-bengal/`, type: 'west-bengal-hub', slug: 'market-area/west-bengal', title: 'Electropolished Pipe Manufacturer Across West Bengal | Sakshi Forge', description: 'Sakshi Forge supplies electropolished SS 316L and 304L pipes across West Bengal industrial corridors: Kolkata, Haldia, Kalyani, Howrah, Dankuni, Durgapur, Siliguri, Kharagpur, Asansol and Bardhaman.', data: null },
    { url: `${BASE_URL}/market-area/madhya-pradesh/`, type: 'madhya-pradesh-hub', slug: 'market-area/madhya-pradesh', title: 'Electropolished Pipe Manufacturer Across Madhya Pradesh | Sakshi Forge', description: 'Sakshi Forge supplies electropolished SS 316L and 304L pipes across Madhya Pradesh industrial corridors: Indore, Pithampur SEZ, Dewas, Ujjain Vikram Udyogpuri, Bhopal, Ratlam, Gwalior Malanpur, Jabalpur and Neemuch.', data: null },
    { url: `${BASE_URL}/market-area/andhra-pradesh/`, type: 'andhra-pradesh-hub', slug: 'market-area/andhra-pradesh', title: 'Electropolished Pipes Across Andhra Pradesh | Sakshi Forge', description: 'Sakshi Forge supplies electropolished SS 316L and 304L pipes across Andhra Pradesh industrial corridors: Visakhapatnam Vizag SEZ, Anakapalle Parawada Pharma City, Tirupati Sri City, Kakinada Port SEZ, Vijayawada Autonagar, Guntur Spices Park, Rajahmundry, Chittoor, Nellore Krishnapatnam and Kurnool Orvakal.', data: null },
    { url: `${BASE_URL}/market-area/odisha/`, type: 'market-area', slug: 'market-area/odisha', title: 'Electropolished Pipes Across Odisha | Sakshi Forge', description: 'Sakshi Forge supplies electropolished SS 316L and 304L pipes across Odisha industrial corridors: Bhubaneswar, Cuttack, Berhampur, Angul, Rourkela, Sambalpur, Jharsuguda, Jajpur, Paradip, and Balasore.', data: null }
  ];

  extraPages.push({ url: `${BASE_URL}/sitemap/`, type: 'sitemap', slug: 'sitemap', title: 'HTML Sitemap: All Pages | Sakshi Forge', description: 'HTML sitemap of steelmanufacturer.in: electropolished pipes and tubes, products, standards, industries, resources, market area cities and blog.', robots: 'index, follow', data: null });
  extraPages.forEach(p => routes.push(p));

  // EP Build Spec 106 Pages
  epBuildSpecData.forEach(p => {
    if (p.url && p.url !== '/') {
      const cleanSlug = p.url.replace(/^\/|\/$/g, '');
      // Avoid duplicate route if already present
      // Blog posts with the same URL replace the template page
      if (!routes.some(r => r.slug === cleanSlug) && !blogPosts.some(b => `blog/${b.slug}` === cleanSlug)) {
        routes.push({
          url: `${BASE_URL}/${cleanSlug}/`,
          type: 'ep-spec',
          slug: cleanSlug,
          title: p.title,
          description: p.meta,
          robots: 'index, follow',
          keywords: p.primary_kw ? (p.secondary_kws?.length ? `${p.primary_kw}, ${p.secondary_kws.join(', ')}` : p.primary_kw) : '',
        });
      }
    }
  });

  // Technical Blog Hub Page
  routes.push({
    url: `${BASE_URL}/blog/`,
    type: 'blog',
    slug: 'blog',
    title: 'Flange, Forged Fitting & EP Pipe Guides | Sakshi Forge',
    description: 'Buyer guides with tables: flange types and classes, forged fittings, Ra and ASME BPE finishes, 304L vs 316L, passivation, inspection and price factors.',
    robots: 'index, follow',
    keywords: 'flange guide, forged fittings guide, electropolished pipe guide, ASME BPE finishes, pipe price factors',
    data: null
  });

  // Individual Technical Blog Posts
  blogPosts.forEach(post => {
    routes.push({
      url: `${BASE_URL}/blog/${post.slug}/`,
      type: 'blog-post',
      slug: `blog/${post.slug}`,
      title: post.seoTitle ? `${post.seoTitle} | Sakshi Forge` : `${post.title} | Sakshi Forge`,
      description: post.desc,
      robots: 'index, follow',
      keywords: post.tags ? post.tags.join(', ') : '',
      data: post
    });
  });

  // Industry case studies: hub and pages (same layout and schema as blog posts)
  [caseHub, ...caseStudies].forEach(cs => {
    const slug = cs.slug ? `case-studies/${cs.slug}` : 'case-studies';
    routes.push({
      url: `${BASE_URL}/${slug}/`,
      type: 'case-study',
      slug,
      title: `${cs.seoTitle} | Sakshi Forge`,
      description: cs.desc,
      robots: 'index, follow',
      keywords: cs.tags.join(', '),
      data: cs
    });
  });

  // Batch 1 pages: the reviewed draft's exact title and description, and schema from the draft (type 'draft')
  const batch1Routes = routes.filter((r) => BATCH1_PAGES[`/${r.slug}/`]);
  const batch1Count = Object.keys(BATCH1_PAGES).length;
  if (batch1Routes.length !== batch1Count || new Set(batch1Routes.map((r) => r.slug)).size !== batch1Count) {
    console.error('Batch 1 pages without exactly one route each:', Object.keys(BATCH1_PAGES), batch1Routes.map((r) => r.slug));
    process.exit(1);
  }
  batch1Routes.forEach((r) => Object.assign(r, { type: 'draft', title: BATCH1_PAGES[`/${r.slug}/`].title, description: BATCH1_PAGES[`/${r.slug}/`].description }));

  console.log(`Prepared ${routes.length} routes to render.`);

  // Write the merged-page 301 rules into the deployed .htaccess
  const htaccessPath = path.join(__dirname, 'dist/.htaccess');
  const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const mergedRules = Object.entries(REDIRECTED_PATHS)
    .map(([from, to]) => `RewriteRule ^${escapeRegex(from.replace(/^\/|\/$/g, ''))}/?$ ${BASE_URL}${to} [L,R=301]`)
    .join('\n');
  // Legacy city URLs redirect only to market-area pages that are actually built
  const citySlugs = routes
    .map((r) => (r.slug.match(/^market-area\/([a-z0-9-]+)$/) || [])[1])
    .filter((slug) => slug && !isRedirectedPath(`/market-area/${slug}`));
  // Old city URLs go to the city page only when that page is open to Google (src/data/indexableCities.js)
  // Each rule line holding @CITY_SLUGS@ is repeated with ~1,500-character slug groups,
  // keeping every line well under Apache/LiteSpeed's 8 KB config line limit
  const slugChunks = [];
  for (const slug of [...new Set(citySlugs)].sort()) {
    const last = slugChunks[slugChunks.length - 1];
    if (last && last.join('|').length + slug.length < 1500) last.push(slug);
    else slugChunks.push([slug]);
  }
  fs.writeFileSync(htaccessPath, fs.readFileSync(htaccessPath, 'utf-8')
    .replace('# @MERGED_PAGES@', mergedRules)
    .replaceAll('@OPEN_CITY_SLUGS@', INDEXABLE_CITY_SLUGS.join('|'))
    .replace(/^.*@CITY_SLUGS@.*$/gm, (line) => slugChunks.map((chunk) => line.replace('@CITY_SLUGS@', chunk.join('|'))).join('\n')));

  // 4. Render each route (skipping merged pages the server 301-redirects, see src/data/redirects.js)
  const contentHashes = {};
  const agentPages = []; // pages open to search, for the Markdown copies and the MCP service
  // Same manifest and rule as writeSitemapLastmods, so schema dateModified matches the sitemap <lastmod>
  const lastmodPath = path.join(__dirname, 'src/data/lastmod.json');
  const lastmods = fs.existsSync(lastmodPath) ? JSON.parse(fs.readFileSync(lastmodPath, 'utf-8')) : {};
  const buildDay = new Date().toISOString().split('T')[0];
  for (const route of routes) {
    if (isRedirectedPath(`/${route.slug}`)) continue;
    // Determine path relative to domain
    let routePath = '/' + route.slug;
    if (route.type === 'home') {
      routePath = '/';
    }

    console.log(`Pre-rendering URL: ${routePath}`);

    // Render body using server bundle
    // In-depth city content (public/city-content/<slug>.json): visible to the server render
    // and embedded in the page so hydration renders the same markup.
    const citySlugMatch = routePath.match(/^\/market-area\/([^/]+)\/?$/);
    const cityDeepPath = citySlugMatch ? path.join(__dirname, 'public/city-content', `${citySlugMatch[1]}.json`) : null;
    // Cities without a file embed { slug, none: true } so the client does not request a missing JSON
    const cityDeep = !cityDeepPath ? null
      : fs.existsSync(cityDeepPath) ? JSON.parse(fs.readFileSync(cityDeepPath, 'utf-8'))
      : { slug: citySlugMatch[1], none: true };
    globalThis.__CITY_DEEP__ = cityDeep;

    let bodyHtml = '';
    let rendered = null;
    try {
      rendered = await render(routePath);
      bodyHtml = rendered.html;
      // The browser hydrates from the embedded JSON copy of the route: it must render the same HTML
      const fromJson = await render(routePath, JSON.parse(JSON.stringify(rendered.route)));
      if (fromJson.html !== bodyHtml) {
        throw new Error(`route data for ${routePath} does not survive JSON embedding (hydration would differ)`);
      }
    } catch (err) {
      console.error(`Failed rendering path ${routePath}:`, err);
      process.exit(1);
    }

    const pageTitle = formatTitle(route.title);
    const pageDesc = formatMetaDesc(route.description);
    const pageUrl = `${BASE_URL}${routePath.replace(/\/?$/, '/')}`;
    contentHashes[pageUrl] = crypto
      .createHash('sha1').update(`${pageTitle}\n${pageDesc}\n${bodyHtml.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')}`).digest('hex').slice(0, 16);
    const dateModified = lastmods[pageUrl]?.[0] === contentHashes[pageUrl] ? lastmods[pageUrl][1] : buildDay;
    if (!/noindex/.test(route.robots || '')) agentPages.push({ url: pageUrl, title: pageTitle, description: pageDesc, date: dateModified, bodyHtml });

    // Build Schemas graph
    const schemasGraph = [];

    // Sitewide schema
    const org = organizationSchema(BASE_URL, ['home', 'about-us', 'contact-us'].includes(route.type));
    const website = {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      "url": `${BASE_URL}/`,
      "name": "Sakshi Forge",
      "publisher": { "@id": `${BASE_URL}/#org` }
    };
    schemasGraph.push(org);
    schemasGraph.push(website);

    if (route.type === 'home' || route.type === 'contact-us') {
      const local = localBusinessSchema(BASE_URL);
      schemasGraph.push(local);
    }

    if (route.type === 'category') {
      const breadcrumbs = {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": route.data['Parent Category'], "item": route.url }
        ]
      };
      const collectionPage = {
        "@type": "CollectionPage",
        "name": route.title,
        "url": route.url,
        "description": route.description,
        "isPartOf": { "@id": `${BASE_URL}/#website` },
        "about": { "@type": "Thing", "name": route.data['Parent Category'] }
      };
      schemasGraph.push(breadcrumbs);
      schemasGraph.push(collectionPage);
      const guide = CATEGORY_GUIDES[route.data['Category Slug']];
      if (guide) {
        schemasGraph.push({
          "@type": "FAQPage",
          "mainEntity": guide.faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
        });
      }
    }

    const specPage = { grade: gradePages, standard: standardPages }[route.type]?.[route.slug];
    if (specPage?.crumbs) {
      schemasGraph.push({
        "@type": "BreadcrumbList",
        "itemListElement": [{ name: 'Home', url: '/' }, ...specPage.crumbs].map((c, i) => ({ "@type": "ListItem", "position": i + 1, "name": c.name, "item": `${BASE_URL}${c.url}` }))
      });
    }
    if (specPage?.faqs?.length) {
      schemasGraph.push({
        "@type": "FAQPage",
        "mainEntity": specPage.faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
      });
    }

    const TRUST_FAQS = { certifications: [CERT_FAQS, 'Certifications'], 'market-area': [MARKET_FAQS, 'Market Area'] };
    if (TRUST_FAQS[route.type]) {
      const [faqs, crumb] = TRUST_FAQS[route.type];
      schemasGraph.push({
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": crumb, "item": route.url }
        ]
      });
      schemasGraph.push({
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
      });
    }

    if (route.type === 'quality-assurance') {
      schemasGraph.push({
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Quality Assurance", "item": route.url }
        ]
      });
      schemasGraph.push({
        "@type": "FAQPage",
        "mainEntity": QUALITY_FAQS.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
      });
    }

    if (route.type === 'weight-calculator') {
      schemasGraph.push({
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Weight Calculator", "item": route.url }
        ]
      });
      schemasGraph.push({
        "@type": "FAQPage",
        "mainEntity": WEIGHT_GUIDE.faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
      });
    }

    if (route.type === 'stainless-steel-elbow') {
      schemasGraph.push({
        "@type": "FAQPage",
        "mainEntity": ELBOW_GUIDE.faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
      });
    }

    if (route.type === 'case-study' && route.data) {
      const post = route.data;
      const isoDate = (d) => { const t = new Date(d); return isNaN(t) ? undefined : t.toISOString().slice(0, 10); };
      const crumbs = [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
        { "@type": "ListItem", "position": 2, "name": "Case Studies", "item": `${BASE_URL}/case-studies/` }
      ];
      if (post.slug) crumbs.push({ "@type": "ListItem", "position": 3, "name": post.title, "item": route.url });
      schemasGraph.push({ "@type": "BreadcrumbList", "itemListElement": crumbs });
      schemasGraph.push({
        "@type": "BlogPosting",
        "@id": `${route.url}#article`,
        "headline": post.title,
        "description": post.desc,
        "datePublished": isoDate(post.date),
        "dateModified": isoDate(post.date),
        "author": { "@type": "Organization", "name": "Sakshi Forge" },
        "publisher": { "@id": `${BASE_URL}/#org` },
        "mainEntityOfPage": { "@type": "WebPage", "@id": route.url }
      });
      if (post.faqs && post.faqs.length) {
        schemasGraph.push({
          "@type": "FAQPage",
          "mainEntity": post.faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
        });
      }
    }

    if (route.type === 'blog-post' && route.data) {
      const post = route.data;
      const isoDate = (d) => { const t = new Date(d); return isNaN(t) ? undefined : t.toISOString().slice(0, 10); };
      schemasGraph.push({
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Steel Knowledge Hub", "item": `${BASE_URL}/blog/` },
          { "@type": "ListItem", "position": 3, "name": post.title, "item": route.url }
        ]
      });
      schemasGraph.push({
        "@type": "BlogPosting",
        "@id": `${route.url}#article`,
        "headline": post.title,
        "description": post.desc,
        "datePublished": isoDate(post.date),
        "dateModified": isoDate(post.date),
        "author": { "@type": "Organization", "name": "Sakshi Forge" },
        "publisher": { "@id": `${BASE_URL}/#org` },
        "mainEntityOfPage": { "@type": "WebPage", "@id": route.url },
        "image": post.image ? `${BASE_URL}${encodeURI(post.image)}` : undefined
      });
      if (post.faqs && post.faqs.length) {
        schemasGraph.push({
          "@type": "FAQPage",
          "mainEntity": post.faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
        });
      }
    }

    if (route.type === 'product') {
      const categoryCrumb = productCategoryCrumb(route.data);
      const breadcrumbs = {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": categoryCrumb.name, "item": `${BASE_URL}${categoryCrumb.url}` },
          { "@type": "ListItem", "position": 3, "name": route.data['Product Name'], "item": route.url }
        ]
      };

      // No Product schema: the site shows no price, so Google rejects Product markup without offers.
      schemasGraph.push(breadcrumbs);

      const productFaqs = visibleProductFaqs(route.data);
      if (productFaqs.length > 0) {
        const faqEntities = productFaqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a }
        }));
        schemasGraph.push({
          "@type": "FAQPage",
          "mainEntity": faqEntities
        });
      }
    }

    if (['draft', 'flange-chart', 'chart-tool', 'catalogue'].includes(route.type)) {
      const [crumbs, faqs] = route.type === 'draft' ? [rendered.route.data.crumbs, draftFaqs(rendered.route.data.md)]
        : route.type === 'chart-tool' ? [PIPE_SCHEDULE_CRUMBS, PIPE_SCHEDULE_GUIDE.faqs]
        : route.type === 'catalogue' ? [CATALOGUE_CRUMBS, CATALOGUE_GUIDE.faqs]
        : [pageCrumbs(route.slug), FLANGE_CHART_PAGES[route.slug].guide.faqs];
      schemasGraph.push({
        "@type": "BreadcrumbList",
        "itemListElement": [{ name: 'Home', url: '/' }, ...crumbs].map((c, i) => ({ "@type": "ListItem", "position": i + 1, "name": c.name, "item": `${BASE_URL}${c.url}` }))
      });
      schemasGraph.push({
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({ "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } }))
      });
    }

    const epData = route.type === 'ep-spec' ? (route.data || rendered.route?.data) : null;
    if (epData) {
      const parentPath = epData.parent || "/";
      const parentName = parentPath === "/" ? "Home" : parentPath.replace(/^\/|\/$/g, "").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

      const breadcrumbList = {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` }
        ]
      };

      if (parentPath !== "/") {
        const cleanParent = parentPath.replace(/\/+$/, '') + '/';
        breadcrumbList.itemListElement.push({
          "@type": "ListItem",
          "position": 2,
          "name": parentName,
          "item": `${BASE_URL}${cleanParent.startsWith('/') ? '' : '/'}${cleanParent}`
        });
        breadcrumbList.itemListElement.push({
          "@type": "ListItem",
          "position": 3,
          "name": epData.h1 || route.title,
          "item": route.url
        });
      } else {
        breadcrumbList.itemListElement.push({
          "@type": "ListItem",
          "position": 2,
          "name": epData.h1 || route.title,
          "item": route.url
        });
      }

      schemasGraph.push(breadcrumbList);

      if (epData.faqs && epData.faqs.length > 0) {
        const plain = (t) => String(t || '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
        const faqEntities = epData.faqs.map(f => ({
          "@type": "Question",
          "name": plain(f.question || f.q),
          "acceptedAnswer": { "@type": "Answer", "text": plain(f.answer || f.a) }
        }));
        schemasGraph.push({
          "@type": "FAQPage",
          "mainEntity": faqEntities
        });
      }
    }

    if (route.type === 'market-city' && route.data) {
      const citySlug = route.data.slug || route.slug.replace('market-area/', '');
      const richData = odishaCityData[citySlug] || maharashtraCityData[citySlug] || karnatakaCityData[citySlug] || gujaratCityData[citySlug] || telanganaCityData[citySlug] || westBengalCityData[citySlug] || madhyaPradeshCityData[citySlug] || andhraPradeshCityData[citySlug];

      const rawCityPath = route.data.path || ('/market-area/' + citySlug);
      const cleanCityPath = rawCityPath.replace(/\/+$/, '') + '/';
      const currentUrl = `${BASE_URL}${cleanCityPath.startsWith('/') ? '' : '/'}${cleanCityPath}`;
      const cityName = richData?.city || route.data.city;
      const stateName = richData?.state || route.data.state || 'India';
      // Must match the FAQs CityPage shows: custom city data first, then generated research FAQs
      const customCity = customCityData[citySlug];
      const faqsList = richData?.faqs || (customCity ? customCity.faqs : buildCityFaqs(route.data)) || route.data.faqs;

      // BreadcrumbList
      schemasGraph.push({
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${BASE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Market Areas", "item": `${BASE_URL}/market-area/` },
          { "@type": "ListItem", "position": 3, "name": cityName, "item": currentUrl }
        ]
      });

      // LocalBusiness (same NAP as the Google Business Profile; areaServed is this city)
      schemasGraph.push(localBusinessSchema(BASE_URL, {
        "description": "ISO 9001:2015 certified manufacturer of electropolished stainless steel pipes and tubes, industrial flanges and forged fittings.",
        "areaServed": [
          { "@type": "City", "name": cityName },
          ...(stateName ? [{ "@type": "AdministrativeArea", "name": stateName }] : [])
        ]
      }));


      // FAQPage
      if (faqsList && faqsList.length > 0) {
        const faqEntities = faqsList.map(f => ({
          "@type": "Question",
          "name": f.q || f.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a || f.answer
          }
        }));
        schemasGraph.push({
          "@type": "FAQPage",
          "mainEntity": faqEntities
        });
      }
    }

    // Pages that show the EP process video describe it, so Google can index it as a video
    if (EP_PROCESS_VIDEO.pages.includes(routePath.replace(/\/?$/, '/'))) {
      const V = EP_PROCESS_VIDEO;
      schemasGraph.push({
        "@type": "VideoObject",
        "@id": `${BASE_URL}${V.contentUrl}#video`,
        "name": V.name,
        "description": V.description,
        "thumbnailUrl": `${BASE_URL}${V.thumbnailUrl}`,
        "contentUrl": `${BASE_URL}${V.contentUrl}`,
        "uploadDate": V.uploadDate,
        "duration": V.duration,
        "width": V.width,
        "height": V.height,
        "inLanguage": "en",
        "transcript": V.transcript,
        "publisher": { "@id": `${BASE_URL}/#org` }
      });
    }

    // Every page states when its content last changed (blog posts keep their own date if later)
    const article = schemasGraph.find((n) => n['@type'] === 'BlogPosting');
    if (article && !(article.dateModified > dateModified)) article.dateModified = dateModified;
    const pageNode = schemasGraph.find((n) => n['@type'] === 'CollectionPage');
    if (pageNode) pageNode.dateModified = dateModified;
    else schemasGraph.push({ "@type": "WebPage", "@id": pageUrl, "url": pageUrl, "name": pageTitle, "isPartOf": { "@id": `${BASE_URL}/#website` }, "dateModified": dateModified });

    // Google rejects a breadcrumb with a nameless step, and JSON.stringify drops an undefined name silently
    const crumbs = schemasGraph.filter((n) => n['@type'] === 'BreadcrumbList').flatMap((n) => n.itemListElement);
    if (crumbs.some((step) => !step.name || !step.item)) {
      console.error(`Breadcrumb step without a name or address on ${routePath}:`, crumbs);
      process.exit(1);
    }

    const schemaBlockHtml = `<script type="application/ld+json" class="sakshi-seo-schema">\n${JSON.stringify({
      "@context": "https://schema.org",
      "@graph": schemasGraph
    }, null, 2)}\n</script>`;

    // Replace templates in index.html
    let html = template;
    
    // Inject dynamic head tags
    html = html.replace(/<title>.*?<\/title>/, `<title>${pageTitle}</title>`);
    html = html.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${(pageDesc || '').replace(/"/g, '&quot;')}" />`);
    const pageKeywords = route.keywords || 'electropolished pipe, stainless steel 316L, electropolishing, Sakshi Forge';
    const pageRobots = route.robots || 'index, follow';
    html = html.replace(/<meta name="keywords" content=".*?" \/>/, `<meta name="keywords" content="${pageKeywords}" />`);
    
    // Inject robots
    if (html.includes('name="robots"')) {
      html = html.replace(/<meta name="robots" content=".*?" \/>/, `<meta name="robots" content="${pageRobots}" />`);
    } else {
      html = html.replace('</head>', `  <meta name="robots" content="${pageRobots}" />\n  </head>`);
    }

    // Inject canonical link
    let canonicalHref = `${BASE_URL}/`;
    if (route.type !== 'home') {
      const cleanSlug = route.slug.replace(/^\/+|\/+$/g, '');
      canonicalHref = `${BASE_URL}/${cleanSlug}/`;
    }
    if (html.includes('rel="canonical"')) {
      html = html.replace(/<link rel="canonical" href=".*?" \/?>/, `<link rel="canonical" href="${canonicalHref}" />`);
    } else {
      html = html.replace('</head>', `  <link rel="canonical" href="${canonicalHref}" />\n  </head>`);
    }

    // Inject Open Graph & Twitter Card tags (resolves M3)
    const escapeAttr = (s) => (s || '').replace(/"/g, '&quot;');
    let ogImageUrl = `${BASE_URL}/sakshi-forge-banner.webp`;
    if (route.type === 'product' && route.data?.Image) {
      const imgPath = route.data.Image.startsWith('/') ? route.data.Image : `/${route.data.Image}`;
      ogImageUrl = `${BASE_URL}${encodeURI(imgPath)}`;
    }
    const ogType = route.type === 'product' ? 'product' : 'website';
    const ogTags = `  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="Sakshi Forge" />
  <meta property="og:title" content="${escapeAttr(pageTitle)}" />
  <meta property="og:description" content="${escapeAttr(pageDesc)}" />
  <meta property="og:url" content="${canonicalHref}" />
  <meta property="og:image" content="${ogImageUrl}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeAttr(pageTitle)}" />
  <meta name="twitter:description" content="${escapeAttr(pageDesc)}" />
  <meta name="twitter:image" content="${ogImageUrl}" />`;

    // Remove existing generic og / twitter tags if any, then insert updated
    html = html.replace(/<meta property="og:.*?" content=".*?" \/>\n?/g, '');
    html = html.replace(/<meta name="twitter:.*?" content=".*?" \/>\n?/g, '');
    html = html.replace('</head>', `${ogTags}\n</head>`);

    // Inject JSON-LD Schema
    html = html.replace('</head>', `${schemaBlockHtml}\n</head>`);

    if (cityDeep) {
      const embedded = JSON.stringify(cityDeep).replace(/</g, '\\u003c');
      html = html.replace('</head>', `<script id="city-deep-data" type="application/json">${embedded}</script>\n</head>`);
    }
    globalThis.__CITY_DEEP__ = null;

    html = html.replace('</head>', `    ${pageAssetTags(rendered.component)}\n  </head>`);
    // Inject rendered body and the route it was rendered from
    html = html.replace('<div id="root"></div>', () => `<div id="root">${bodyHtml}</div>${embedRoute(rendered.route)}`);

    // 5. Write to output folder
    let outputFilePath = '';
    if (route.type === 'home') {
      outputFilePath = path.join(__dirname, 'dist/index.html');
    } else {
      const outputDir = path.join(__dirname, 'dist', route.slug);
      fs.mkdirSync(outputDir, { recursive: true });
      outputFilePath = path.join(outputDir, 'index.html');
    }

    fs.writeFileSync(outputFilePath, html, 'utf-8');
    console.log(`Saved pre-rendered output: ${outputFilePath}`);
  }

  writeSitemapLastmods(contentHashes);
  writeAgentFiles(agentPages, BASE_URL, path.join(__dirname, 'dist'), path.join(__dirname, '../backend'));


  // Create genuine 404.html pre-rendered page
  let rendered404 = null;
  try {
    rendered404 = await render('/404');
  } catch (err) {
    console.error('Failed to render SSR 404 page:', err);
    process.exit(1);
  }
  const body404Html = rendered404.html;
  let html404 = template;
  html404 = html404.replace(/<title>.*?<\/title>/, '<title>404 - Page Not Found | Sakshi Forge</title>');
  html404 = html404.replace(/<meta name="description" content=".*?" \/>/, '<meta name="description" content="The page you requested could not be found. Explore Sakshi Forge electropolished pipes, flanges, and forged steel products." />');
  if (html404.includes('name="robots"')) {
    html404 = html404.replace(/<meta name="robots" content=".*?" \/>/, '<meta name="robots" content="noindex, follow" />');
  } else {
    html404 = html404.replace('</head>', '  <meta name="robots" content="noindex, follow" />\n  </head>');
  }
  html404 = html404.replace(/<link rel="canonical" href=".*?" \/?>/, `<link rel="canonical" href="${BASE_URL}/404.html" />`);
  html404 = html404.replace('</head>', `    ${pageAssetTags(rendered404.component)}\n  </head>`);
  html404 = html404.replace('<div id="root"></div>', () => `<div id="root">${body404Html}</div>${embedRoute(rendered404.route)}`);
  fs.writeFileSync(path.join(__dirname, 'dist/404.html'), html404, 'utf-8');
  console.log('Created dist/404.html pre-rendered error page with noindex.');

  // Delete temp SSR folder (after the last render: pages load their chunks from it)
  try {
    fs.rmSync(path.join(__dirname, 'dist/server'), { recursive: true, force: true });
    fs.rmSync(path.join(__dirname, 'dist/.vite'), { recursive: true, force: true });
  } catch (err) {
    // ignore
  }

  console.log('Static pre-rendering complete successfully!');
}

// Sitemap <lastmod> is the date a page's rendered content (title, description, body text) last
// changed, not the build date. src/data/lastmod.json stores { url: [contentHash, date] };
// commit it with the content change so later builds keep the same date.
function writeSitemapLastmods(contentHashes) {
  const manifestPath = path.join(__dirname, 'src/data/lastmod.json');
  const today = new Date().toISOString().split('T')[0];
  const previous = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf-8')) : {};
  const manifest = {};
  for (const url of Object.keys(contentHashes).sort()) {
    const prev = previous[url];
    manifest[url] = prev && prev[0] === contentHashes[url] ? prev : [contentHashes[url], today];
  }
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 0).replace(/\],"/g, '],\n"') + '\n');

  const sitemapLatest = {};
  for (const file of ['sitemap.xml', 'sitemap-cities.xml', 'image-sitemap.xml']) {
    for (const dir of ['dist', 'public']) {
      const filePath = path.join(__dirname, dir, file);
      if (!fs.existsSync(filePath)) continue;
      let latest = '';
      const xml = fs.readFileSync(filePath, 'utf-8').replace(
        /<loc>([^<]+)<\/loc>(\s*<lastmod>)[^<]*(<\/lastmod>)?/g,
        (match, loc, lastmodOpen, lastmodClose) => {
          const date = manifest[loc] && manifest[loc][1];
          if (date && date > latest) latest = date;
          return date && lastmodClose ? `<loc>${loc}</loc>${lastmodOpen}${date}${lastmodClose}` : match;
        }
      );
      fs.writeFileSync(filePath, xml);
      sitemapLatest[file] = latest || today;
    }
  }
  for (const dir of ['dist', 'public']) {
    const indexPath = path.join(__dirname, dir, 'sitemap_index.xml');
    if (!fs.existsSync(indexPath)) continue;
    const xml = fs.readFileSync(indexPath, 'utf-8').replace(
      /<loc>[^<]+\/([^/<]+\.xml)<\/loc>\s*<lastmod>[^<]*<\/lastmod>/g,
      (match, file) => (sitemapLatest[file] ? match.replace(/<lastmod>[^<]*</, `<lastmod>${sitemapLatest[file]}<`) : match)
    );
    fs.writeFileSync(indexPath, xml);
  }
  const changed = Object.keys(manifest).filter((u) => manifest[u][1] === today).length;
  console.log(`Sitemap lastmod: ${changed} of ${Object.keys(manifest).length} pages dated ${today}, the rest keep their stored date.`);
}

runPrerender().catch(err => {
  console.error('Prerendering failed:', err);
  process.exit(1);
});
