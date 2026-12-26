# Prompt: research and write one page (product page or blog post)

Copy everything below the line, fill in the 4 blanks, and send it.

---

Page: [URL, or "new blog post"]
Target search: [main query, e.g. "electropolished tee manufacturer india"]
Page type: [product page / blog post / city page]
Anything new from me: [photos, sizes, test reports, "none"]

Do this in order, and show me the gap list before you write:

1. **Search.** Search the target query on Google India. Open the top 3 results that are not
   directories (skip IndiaMART, TradeIndia, ExportersIndia, Justdial). For each, note: word count,
   headings, tables, FAQs, and what a buyer still cannot find on it.
2. **Gap list.** Write 5–10 things none of the 3 pages gives (a sourced table, a decision rule,
   a worked RFQ line, a receiving check, common mistakes, a comparison). Our page must give all of them.
3. **Sources.** Open the standards, maker datasheets or papers that hold the facts. Save each URL.
   Rule: **no opened source, no number.** If a number cannot be matched to a source, leave it out.
4. **Check our site.** Search our own pages for the same topic. Do not repeat a paragraph or table
   that another of our pages already has: link to it instead.
5. **Outline.** H2 headings written as the buyer's questions. First paragraph: a 40–60 word direct answer.
6. **Write.** Plain English, short sentences. Include:
   - one table only this page has, with its source in the caption;
   - "which one when" decision rule;
   - a worked RFQ line ("Write on the order: …");
   - what to check when the goods arrive;
   - common mistakes;
   - 4–6 FAQs, each answered in 1–3 sentences;
   - a Sources list with every URL opened.
7. **Facts about us — only these:** ISO 9001:2015; NABL lab; EN 10204 3.1 certificate traced to
   heat number; PMI on every length; Ra report per EP lot; quotation within 30 minutes, 24×7;
   SF1 and SF4; address, phone, email from the contact page; electropolished in-house in the
   Mumbai area (owner, 19 Dec 2026; never a street address or plant name); every product family
   on the site is supplied (owner, 19 Dec 2026); office hours Monday to Saturday, 9 AM to 7 PM IST
   (owner, 24 Dec 2026). Case studies only as published industry examples with cited sources,
   labelled "not a Sakshi Forge customer project".
   Confirmed real by the owner on 24 Dec 2026, keep as published and add no new ones: the two buyer
   quotes and four project highlights on /clients/, the ASNT Level II title on /team/, and the NDT
   Level III author of the hydrostatic testing post.
   Confirmed by the owner on 26 Dec 2026 for electropolished pipe: the pipe itself is made in our own
   works, not only electropolished there; bore and outside can both be electropolished in-house;
   longest single length for bore electropolishing 12 m; one order of 5,000 to 10,000 m can be handled;
   already exported (never name a country, customer or date); lower rate per metre on large orders;
   yearly rate contract; separate price for distributors; a sample before a bulk order. On request, and
   only when it is on the order: third-party inspection before dispatch, borescope report, passivation
   to ASTM A967 with a test record, corrosion test report (such as ASTM A262) from an outside lab.
   Give no percentages, slabs, sample price or time for any of these.
   **Never write:** prices, MOQ, stock, lead or transit times, customer names, ratings, reviews,
   certificates we do not hold, "best price", SF5/SF6, UHP claims, our own hydro test. Borescope only
   as "on request" (see above), never as a standard document.
   If you need a fact about us that is not on this list, ask me first.
8. **SEO.**
   - Title 65 characters or less, query words first. Meta description 70–160 characters.
   - One H1. H2/H3 in order. No keyword stuffing.
   - Blog: 8+ links in the text to our related pages (hub, product, fitting, standard, tool, other
     posts), with descriptive anchor text, and add links **to** the new page from 3 existing pages.
     Product page: 3+ links in the text, 2 links back.
   - FAQ, Article/Product and Breadcrumb schema come from the existing templates; do not hand-write JSON-LD.
   - "Last updated" date and author line.
9. **Check.** From `frontend/`: `npm run build`, `node ../seo-autoresearch/scripts/audit.mjs dist`,
   `python3 ../seo-autoresearch/scripts/faqcheck.py`, `npm test`,
   `python3 ../seo-autoresearch/scripts/quality.py --text`, `hydall.cjs` on the page,
   `python3 ../seo-autoresearch/scripts/uniq.py` (page at 60%+ own text, no other page down).
   Web-search 3 distinctive sentences: none may appear on another site.
10. **Review once.** Compare the page with the gap list from step 2. Fix anything missing, then
    rewrite the weakest section.
11. Commit to the working branch and push the branch. **Do not deploy** until I say "deploy".
    Reply in short, simple English with one Hindi line, and say what you skipped.
