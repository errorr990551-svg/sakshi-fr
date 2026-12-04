# Competitor study – 4 Dec 2026

How: WebSearch (US results, Google India may differ). For each query I opened up to 3 non-directory pages
(IndiaMART, TradeIndia, ExportersIndia and Justdial left out) and measured the main text with
`scratchpad/comp/an.py`: the body after removing script, style, nav, header, footer and aside.
"T" means tables, "FAQ" means a visible FAQ block. Word counts are rough and include some sidebar text.
Pages that blocked the fetch (bot check, 403) are marked n/a.

## Our pages today (same script, `frontend/dist`)
| Page | Words | T | FAQ | Title |
|---|---|---|---|---|
| /asme-b16-11-forged-fittings/ | 289 | 1 | yes | ASME B16.11 Forged Fittings: Classes & Dimensions |
| /stainless-steel-flanges/ | 412 | 1 | yes | SS Flanges Manufacturer Mumbai \| All Types & Grades |
| /forged-fittings/bull-plug/ | 398 | 1 | yes | Bull Plug Manufacturer & Supplier \| Sakshi Forge |
| /flanges/ | 1198 | 0 | no | Flanges Manufacturer in India \| Sakshi Forge |
| /electropolished-pipes/ | 2541 | 2 | yes | Electropolished (EP) Pipes Manufacturer & Supplier in India |
| /electropolished-tubes/ | 2258 | 3 | yes | Electropolished Tubes Manufacturer & Supplier India |
| /market-area/mumbai/ | 2458 | 6 | yes | Electropolished Pipes & Tubes Supplier in Mumbai |

## Guide queries (Step 1 targets)

### "industrial flanges guide" / "types of flanges"
| Page | Words | T | FAQ | Schema | Notes |
|---|---|---|---|---|---|
| blog.projectmaterials.com/flanges/flange-meaning/ | 2957 | 18 | yes | Article, FAQPage | Bolting chart, weights, video. Very table-heavy |
| texasflange.com/blog/the-complete-guide-to-flanges/ | 3593 | 0 | yes | Article, FAQPage | Long prose, has a "pricing" section, no tables |
| projectmaterials …/asme-b16-5-flange-types | 1114 | 6 | no | Article | 13 types, selection criteria |
- **What they lack:** a short decision rule for *which* type to choose by service; B16.5 vs B16.47 Series A/B in one table;
  an RFQ checklist. Texas Flange has no tables at all.
- **We beat them with:** one table "type → where it fits → face → standard", a B16.5 vs B16.47 table
  (NPS ½–24 classes 150–2500 vs NPS 26–60 classes 75–900), an RFQ list, links to our 10 flange-type pages.

### "ASME B16.11 forged fittings" / "3000 vs 6000"
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| htpipe.com/…/asme-b16-11.html | 3542 | 11 | yes | Full dimension tables (B, C, D, J, A, E). Strongest page |
| cwayexports.com/blog/asme-b16-11-… | 1315 | 7 | no | Class comparison table |
| projectmaterials …/3000-vs-6000-forged-fitting/ | 450 | 1 | no (FAQ schema) | Short answer, schedule link |
- **What they lack:** sources disagree on the class ↔ schedule match (threaded vs socket weld differ). Few say clearly
  which classes exist for which end type (threaded 2000/3000/6000, SW 3000/6000/9000, per asme.org).
- **We beat them with:** the class/end-type matrix from the ASME scope page, the class → wall schedule table with
  the threaded vs SW difference stated, a "when 6000 is worth it" rule, an RFQ list. Ours is now 289 words.

### "socket weld vs threaded fittings"
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| twi-global.com/…/what-is-a-socket-weld | 1924 | 0 | yes | Pros/cons, inspection, the 1.6 mm gap |
| projectmaterials …/socket-weld-vs-threaded-fittings/ | 458 | 2 | (schema) | Short |
- **What they lack:** a side-by-side decision table (leak path, crevice, vibration, hygiene, NDT, maintenance);
  the hygienic angle (SW crevice is unsuitable for food or pharma). That angle links to our EP pages.

### "ASME vs DIN vs JIS flanges"
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| projectmaterials …/asme-vs-din-vs-jis-flanges/ | 459 | 4 | (schema) | 6" / DN150 / 150A dimension table, rating cross-reference |
| texasflange.com/blog/ji-vs-ansi-flanges/ | 466 | 0 | no | Prose only |
- **What they lack:** EN 1092-1 replaced the national DIN flange standards (they still say "DIN"); PN vs Class
  vs K rating explained; "do not mix bolt patterns" rule. Both are under 500 words.
- **Rule for us:** comparison only. We say we supply ASME B16.5; EN/JIS shown for telling them apart.

### "stainless steel pipe vs tube"
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| walmaystainless.com/…-difference/ | 1640 | 1 | no | Best angle: sizing system and wall tolerance |
| actionstainless.com/… | 1229 | 1 | no | Side-by-side table |
| amardeepsteel.com/blog/… | 1112 | 3 | yes | Indian supplier |
- **What they lack:** NB vs OD worked example (NPS ½ = 0.840" OD = 21.3 mm vs ½" tube = 12.7 mm OD);
  sanitary tube (A270) vs pipe (A312) standard pairing; they disagree on which is "stronger".

### "PREN 304 316L 904L"
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| en.wikipedia.org/wiki/Pitting_resistance_equivalent_number | 627 | 1 | no | Formula variants |
| wermac.org/materials/pren.html | 384 | 2 | no | Table |
| atlassteels.com.au TN2 PDF | n/a | | | bot check |
- **What they lack:** a worked calculation from the ASTM min/max chemistry for each grade, and the caveat that PREN
  ranks grades but is not a service rating. Nothing ties it to pharma or food chlorides.

### "seamless vs welded stainless pipe"
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| gengfeisteel.com/…/seamless-vs-welded… | 3104 | 1 | yes | Long buyer guide |
| sakysteel.com/news/seamless-vs-welded… | 1982 | 2 | yes | "Start with the governing standard" |
| midwaymetals.com.au/news/… | 1168 | 0 | no | Prose |
- **What they lack:** the standard pairs (A312 seamless/welded, A358, A269/A270 welded tube, the extra test
  options), and the EP point: a welded tube's weld bead and its finish after EP.

### "stainless pipe price per kg" / weight
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| tedametal.com/…-price-converter | 1034 | 8 | yes | Formula (OD − WT) × WT × 0.02491, kg/m ↔ price |
| chinawqsteel.com/buying-…-by-weight-vs-length… | 1320 | 1 | yes | Theoretical vs actual weight |
| sagarsteelmall.com/blog/… | 881 | 0 | yes | Formulas per shape |
- **What they lack:** what moves the price (nickel and molybdenum surcharges, finish, tests, certificates, EP) in
  one table. **We publish no prices**; we explain the build-up and link our weight calculator.

## EP queries (step 3 targets)

### "electropolished vs bright annealed"
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| ssmalloys.com/…/ap-vs-ba-vs-ep-stainless-steel-tube/ | 1169 | 3 | no | AP / BA / EP ranking |
| alfalaval.com/…/surface-finish/ | 829 | 0 | no | Pharma view |
| pharmaceuticalonline.com (1998) | – | | | Old |
- **What they lack:** BA is a heat treatment, EP is surface removal, so BA tube is often the input to EP;
  vendor Ra figures disagree. We give the BPE SF table and an order rule.

### "SF1 vs SF4"
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| rodem.com/blog/understanding-bpe-… | 882 | 0 | no | SF1 = 0.51 µm MP, SF4 = 0.38 µm EP |
| fergusonindustrial.com WhatIsSF1andSF4.pdf | PDF | | | One-page PDF |
| chinacanaan.com (bins) | – | | | Off topic |
- **What they lack:** a buyer's table (where SF1 is enough, where SF4 is asked for, what the 3.1 and Ra report
  should show). Gap is wide open; these are both our two allowed finishes.

### "ASTM A270 electropolished"
- Only ASTM store pages, ANSI, McMaster and an Oklahoma State extension sheet rank. No supplier guide in the top
  results. The A270 scope (dairy and food, pharma option, EP finish listed) is public on store.astm.org.

### "rouge pharma water"
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| gmp-compliance.org/…/rouging-in-pharmaceutical-water… | 974 | 0 | no | Causes, hot systems |
| pharmtech.com classifying rouge | n/a | | | blocked |
- Class I/II/III wording was not in any page I could open. We only write what an opened source says.

### "dead leg L/D ASME BPE"
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| gmp-compliance.org/…/the-truth-about-the-3d-6d-rule | 667 | 0 | no | 6D vs 3D have different reference points |
| arhfoundation.org | n/a | | | blocked |
- Search snippets name BPE L/D ≤ 2 and the STP-PT-065 study. Use only after opening the source.

### cerapuresteel.com (refresh)
- Home page: 1208 words, 0 tables, FAQ yes, H2 "Stainless Steel Tube & Pipe Manufacturer in India | 50+ …".
  No change to the 27 Nov comparison that would change our plan.

## Product queries (step 4 targets)

### "bull plug MSS SP-95"
| Page | Words | T | Notes |
|---|---|---|---|
| forgedpipefittings.com/dimensions/mss-sp-95/bull-plug/ | 140 | 2 | Dimension table only |
| pipingengineer.org/…bull-plugs-as-per-mss-sp-95/ | 163 | 1 | Table only |
| htpipe.com MSS SP-95 | n/a | | JS page |
- Ranking pages are tables with almost no text. A page with the cited table **plus** what a bull plug is for,
  solid vs hollow, end types and an RFQ list beats them on depth. Ours: 398 words, 1 table.

### "ASTM A182 stainless flange grades"
| Page | Words | T | FAQ | Notes |
|---|---|---|---|---|
| savoypipinginc.com/…/astm-a182-stainless-steel-flanges-supplier.html | 1993 | 3 | yes | Keyword-heavy, "ready stock" |
| songhaiflanges.com/astm-stainless-steel-flange-… | 1855 | 4 | no | A182 vs A240 vs A351 |
| sunhyings.com/resources/material-grades/ | 1469 | 2 | yes | Mechanical reference |
- **What they lack:** F304/F304L/F316/F316L only, side by side with UNS and EN numbers and the "L for welded"
  rule, plus match-the-pipe-grade advice. We name only our 4 confirmed grades.

### "forged flanges manufacturer in Mumbai"
- Results: many Mumbai company sites (I.P. Corporation, Jai Bharat, Apollo, Bharat Forge & Fittings, Vikram,
  Gopal, Hitesh, Fitwel, Viha). Typical page: home page or product page, 400–950 words, keyword lists,
  sometimes size tables, no FAQ.
  - ipcorporation.in: 388 words, 0 tables. hiteshpipefittings.com/forged-flanges.html: 949 words, 7 tables.
- **We beat them with:** a Mumbai buyer section (standards, the 4 grades, faces, what to send), the
  30-minute quote and 3.1 / PMI facts, and links to the guides. No made-up stock or sizes.

## Pattern across all queries
1. Guides that rank have **tables**. Short answers (projectmaterials) rank with 450 words when the table is exact.
2. FAQ blocks are common but not universal; FAQPage schema appears on half the top pages.
3. Nobody gives a clear **RFQ checklist**. That is our repeatable edge on every page.
4. Supplier blogs disagree on numbers (class ↔ schedule, Ra for BA, PREN coefficients). We state the source for each
   number and say where sources differ.
