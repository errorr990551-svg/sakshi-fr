# EP search landscape: research summary (13 Dec 2026)

This research backs `seo-autoresearch/prompts/ep-growth-master.md`. Re-check anything here once it is more than 30 days old.

**Limits:**
- Google results pages were blocked, so the rankings below come from DuckDuckGo (mostly Bing results; region in-en / us-en). Treat them as a proxy for Google, not Google itself.
- The queries come from Google autocomplete (`suggestqueries.google.com`, gl=in and gl=us).
- **No search-volume data was found.** Trends returned 429 and the Keyword Planner was not available.

## 1. Real queries (Google autocomplete)
- **India, buying intent:**
  - electropolished pipe manufacturer in india
  - electropolished pipe suppliers in mumbai
  - ss ep pipe manufacturers in india
  - ss 316 ep pipe, 316l ep pipe, 316l ep tube
  - ss electropolished pipe
  - stainless steel electropolished pipes manufacturer in india
  - sanitary pipe manufacturers in india
  - ss 316l pipe price per kg, electropolishing cost per kg
  - "electropolished pipe price" returns no suggestions.
- **Global, buying intent:**
  - swagelok / dockweiler / valex ep tubing
  - sanitary tubing suppliers
  - asme bpe tube manufacturer
  - uhp stainless steel tubing
- **Spec and information:**
  - what is electropolished stainless steel
  - does electropolishing remove material / improve corrosion resistance / passivate
  - what is asme bpe; asme bpe surface finish table; asme bpe sf1 / sf4
  - sf4 surface finish
  - astm a270 specification
  - electro polish ra value; ra 0.38 um
  - asme bpe tube pressure rating; sanitary / dairy tubing pressure rating
- **Comparisons:**
  - electropolish vs passivation; is passivation required after electropolishing
  - electropolishing vs mechanical polishing / mirror polishing / pickling / chemical polishing / buffing
  - bright annealed vs electropolished
  - sf1 vs sf4
  - astm a270 vs a269 / asme bpe / a312
  - asme bpe vs 3a / din 32676 / iso 2852 / bs4825
- **Tools and charts:**
  - asme bpe tube size chart / thickness / od
  - astm a270 tube dimensions
  - sanitary tube size chart
  - dairy pipe size chart; ss dairy pipe weight chart
  - stainless steel tube weight per meter / calculator
  - ra to rms conversion; ra microinch to micron
- **India only:** ss dairy pipe hsn code; ss dairy pipe weight chart.
- **Avoid as targets** (the short form means something else to Google):
  - "ep tube" = Eppendorf lab tubes
  - "ep pipe" = vapes
  - "sf4" alone = a chemical
  - "904l" = watches

## 2. Who ranks (DuckDuckGo proxy, Dec 2026)
- **electropolished pipe manufacturer in india:** rajendrasteel, jollysteels, timexmetals, cerapuresteel, **steelmanufacturer.in/electropolished-pipes/ (#5)**, uniimpexsteels, IndiaMART.
- **electropolished pipe suppliers in mumbai:** msifittings, sheetalindustries, **/market-area/mumbai/ (#3)**, **homepage (#5)**, IndiaMART, Justdial, cerapuresteel.
- **electropolished tube manufacturer india:** rensatubes, cerapuresteel, **/electropolished-tubes/ (#3)**.
- **electropolished fittings:** fitok, bharatmetal, rajendrasteel, Valex PDF, **/electropolished-pipe-fittings/ (#8)**.
- **sf1 vs sf4 finish:** Ferguson PDF, **/blog/sf1-vs-sf4-surface-finish/ (#2)**, astropak, harrisonep.
- **bright annealed vs electropolished:** yuanfangsteel, stainless-steelco, **/blog/electropolished-vs-bright-annealed-tubes/ (#3)**.
- **electropolish vs passivation:** ableelectropolishing, besttechnologyinc, harrisonep, csidesigns, astropak.
- **asme bpe tube size chart:** rajendrasteel, tecarvepipes, csidesigns, paulindustriesllc, engineeringtoolbox.
- **astm a270 tube dimensions:** engineeringtoolbox, store.astm.org, octalsteel, kamalsteels.

### What the winning pages have
- **cerapuresteel.com/electropolished-tubes/:**
  - about 1,100–1,300 words, a spec table, a chemistry table and 5 commercial FAQs;
  - unsourced claims (Ra 0.2–0.4 µm, price ranges, "up to 5000 PSI");
  - no Ra/SF table and no size chart;
  - weight and Ra calculators in its menu.
- **harrisonep.com/electropolishing/asme-bpe-specifications:** answer first, an SF0–SF6 table in µin and µm, 6 FAQs, an author on the BPE committee, and an "Updated" date.
- **tecarvepipes.com/asme-bpe-stainless-steel-tubing-guide/:**
  - 7 tables (sizes in inch and mm, A270 S2 tolerances, SF, receiving checklist, RFQ scenarios);
  - the PDF is gated behind a form.
- **paulindustriesllc.org/tools/sanitary-tube-size-chart:** 4 tables including a DIN 11850 cross-reference, and 14 FAQs.
- **PDFs rank for global spec queries:** Ferguson (SF1/SF4), Swagelok, Valex, Gillain.

### Gaps nobody in India covers
1. One BPE/A270 size chart in mm **and** inch: OD, wall, ID and kg/m, plus DIN 11850 / ISO 1127 for comparison.
2. A sourced table of pressure ratings.
3. An exact SF0–SF6 table, making the point that "15 µin mechanical ≠ SF4".
4. The comparison topics listed in section 1.
5. A free, ungated RFQ and receiving checklist, with a PDF.
6. A page answering the HSN code query, using the official CBIC source.
7. Real datasheet PDFs.

## 3. Google's rules (developers.google.com, as of Dec 2026)
- **People-first content and E-E-A-T.** Trust matters most. Changing dates without changing the content is a warning sign. https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- **Doorway pages:** Google's own example is pages "targeted at specific regions or cities". **Scaled content abuse** applies whether pages are written by AI or by people. https://developers.google.com/search/docs/essentials/spam-policies
- **City × inventory pages.** Mueller (25 Nov 2026) recommends a shared inventory section and only the details that differ per location. https://seroundtable.com/google-geographic-inventory-pages-42607.html
- **FAQ rich results were removed on 7 May 2026, and HowTo is deprecated.** https://developers.google.com/search/updates
- **Product snippets** need a review, an aggregateRating or an offer with a price. A quote-only page without reviews gets no snippet. https://developers.google.com/search/docs/appearance/structured-data/product-snippet
- **AI optimization guide:**
  - The page must be indexed and eligible for a snippet.
  - What helps: non-commodity content, first-hand expertise, clear headings, images and video, Business Profile and Merchant Center.
  - What does not help: llms.txt, special schema, chunking a page for AI.
  - https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- **Sitemaps:** lastmod is used only if it is accurate; priority and changefreq are ignored. https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- **Links:** every important page needs a crawlable `<a href>` link with descriptive anchor text. https://developers.google.com/search/docs/crawling-indexing/links-crawlable
- **Recrawl** takes days to weeks, and repeated requests do not speed it up. https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- **JavaScript sites:**
  - The canonical and noindex in the first HTML must be correct.
  - Pages with a non-200 status may skip rendering.
  - https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
- **Core Web Vitals:** LCP ≤ 2.5 s, INP < 200 ms, CLS < 0.1. https://developers.google.com/search/docs/appearance/core-web-vitals
- **Images:** use `<img>` with alt text, and set primaryImageOfPage or og:image. https://developers.google.com/search/docs/appearance/google-images
- **ChatGPT search** needs OAI-SearchBot to be allowed. https://developers.openai.com/api/docs/bots
- **Bing Webmaster Tools** reports AI citations, including from Copilot. https://blogs.bing.com/search/June-2026/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare
- **Third-party data:** Ahrefs (Mar 2026) found about 38% of AI Overview citations rank in the top 10. https://ahrefs.com/blog/ai-overview-citations-top-10/

## 4. Repo audit (13 Dec 2026, build 6a99c5a)
- **Healthy:** 997 pages, 0 duplicate titles or metas, canonicals all point to the page itself, one H1 per page, all images have alt text.
- **Related posts are not related:** `getRelatedPosts` (`frontend/src/data/blogData.js` ~1991) returns the first 3 posts, so almost every post links to the same 3.
- **Weak EP hub:** `/electropolished-pipes/` links to only 2 blog posts and 1 fitting page. `epRelated.js` uses `parent`, and every EP product's parent is `/products/`.
- **Navigation:** the header links only to `/electropolished-pipes/`, and the footer only to the A270 page.
- **Images:**
  - 27 of 58 EP products share `/electropolish_pipes.webp`;
  - the hub's image alt text says "Duplex…" and "Honed Pipe";
  - 44 of 45 blog posts have no image;
  - the image sitemap lists products only.
- **Logo:** the Organization logo is `favicon.svg`. Google wants a raster image of 112 px or more.
- **City pages:** 345 foreign city pages carry template text with a Mumbai LocalBusiness.
- **Meta keywords:** the tag appears on every page. It is low priority.
- **Deploy:** blocked until the `FTP_SERVER_DIR` secret is fixed. The live site is still the old build.
