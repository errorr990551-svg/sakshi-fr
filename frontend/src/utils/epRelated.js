import epBuildSpecData from '../data/ep_build_spec_data.json';
import { withSlash } from './router';
import { isRedirectedPath } from '../data/redirects';
import productsData from '../data/products.json';
import { blogPosts } from '../data/blogData';
import { caseStudies } from '../data/caseStudies';

// Crawlable links between the electropolished pipe/tube pages, built from the
// parent field in ep_build_spec_data.json: the parent page, its child pages and
// its sibling pages. Without this block most EP pages had no internal links at all.
const byUrl = new Map(epBuildSpecData.filter((p) => p.url && p.url !== '/' && !isRedirectedPath(p.url)).map((p) => [withSlash(p.url), p]));

const labelFor = (url) => {
  const page = byUrl.get(url);
  if (page) return page.h1;
  return url.replace(/^\/|\/$/g, '').split('/').pop().replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
};

// The EP hub links every EP page, grouped, so each one is one click from /electropolished-pipes/.
const HUB = '/electropolished-pipes/';
const EP_BLOG = /electropolish|\bEP\b|BPE|SF[14]|\bRa\b|A270|WFI|Rouge|Orbital|Sanitary|Hygienic|Clean Steam|Passivation|CIP/i;
const SPEC_GROUPS = [
  ['Electropolished pipes and tubes', ['Product (Money)', 'Category Hub']],
  ['Standards and documents', ['Standard', 'Trust/Conversion']],
  ['By industry', ['Industry']],
  ['Charts, tools and buyer questions', ['Resource/chart', 'Resource/tool', 'Resource/comparison', 'Resource/faq']],
];
function hubGroups() {
  const spec = SPEC_GROUPS.map(([heading, types]) => ({
    heading,
    urls: [...byUrl.values()].filter((p) => types.includes(p.page_type) && withSlash(p.url) !== HUB).map((p) => withSlash(p.url)),
  }));
  const fittings = productsData
    .filter((p) => p['URL Slug'].startsWith('electropolished-pipe-fittings/') && !isRedirectedPath(`/${p['URL Slug']}/`))
    .map((p) => ({ url: `/${p['URL Slug']}/`, label: p['Product Name'] }));
  const posts = blogPosts
    .filter((p) => EP_BLOG.test(`${p.slug} ${(p.tags || []).join(' ')}`) && !(p.tags || []).some((t) => /Flange|B16\.(5|9|11)/.test(t)))
    .map((p) => ({ url: `/blog/${p.slug}/`, label: p.title }));
  return [
    ...spec.filter((g) => g.urls.length).map((g) => ({ heading: g.heading, links: g.urls.map((url) => ({ url, label: labelFor(url) })) })),
    fittings.length > 0 && { heading: 'Electropolished fittings', links: fittings },
    posts.length > 0 && { heading: 'Electropolished pipe guides', links: posts },
    { heading: 'Industry case studies', links: caseLinks(caseStudies) },
  ].filter(Boolean);
}

const caseLinks = (list) => list.map((c) => ({ url: `/case-studies/${c.slug}/`, label: c.title }));

// [{ heading, links: [{ url, label }] }] for the page at `path`
export function epRelatedGroups(path, maxSiblings = 12) {
  const self = withSlash(path || '/');
  if (self === HUB) return hubGroups();
  const current = byUrl.get(self);
  const parent = current && current.parent && current.parent !== '-' && current.parent !== '/' ? withSlash(current.parent) : null;

  const children = [...byUrl.values()].filter((p) => withSlash(p.parent || '') === self).map((p) => withSlash(p.url));
  const siblings = parent
    ? [...byUrl.values()].filter((p) => withSlash(p.parent || '') === parent && withSlash(p.url) !== self).map((p) => withSlash(p.url)).slice(0, maxSiblings)
    : [];

  // Industry pages also link to the case study written for that industry
  const cases = caseStudies.filter((c) => c.industryUrls.includes(self));
  return [
    parent && { heading: 'Back to', urls: [parent] },
    children.length > 0 && { heading: 'In this section', urls: children },
    siblings.length > 0 && { heading: 'Related pages', urls: siblings }
  ].filter(Boolean).map((g) => ({ heading: g.heading, links: g.urls.map((url) => ({ url, label: labelFor(url) })) }))
    .concat(cases.length ? [{ heading: 'Industry case study', links: caseLinks(cases) }] : []);
}
