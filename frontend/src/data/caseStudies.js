// Industry case studies for electropolished stainless pipe and tube (/case-studies/).
// Every page is built only from published research opened and cited on that page; none is a
// Sakshi Forge customer project, and each page says so at the top. Company claims are limited to
// facts confirmed by the owner on 19 Dec 2026: electropolished in-house in the Mumbai area,
// EN 10204 3.1 certificate per lot traced to the heat number, PMI on every length, Ra report per
// EP lot, NABL-lab chemical analysis, ISO 9001:2015, quote in 30 minutes 24x7.

const AUTHOR = "Sakshi Metallurgical & EP Technical Team";
const DATE = "December 19, 2026";

const LABEL = `<div class="case-note"><strong>Industry case study built from published research. Not a Sakshi Forge customer project.</strong> Each number on this page comes from the study named beside it; the full list is under References.</div>`;

const ref = (text, url) => `<li>${text} <a href="${url}" target="_blank" rel="noopener">${url.replace(/^https?:\/\//, '')}</a></li>`;

export const caseStudies = [
  {
    id: "pharma-biotech-buffer-tank-rouge",
    slug: "pharma-biotech-buffer-tank-rouge",
    seoTitle: "Pharma Case Study: Rouge in 316L Buffer Tanks",
    title: "Pharma & Biotech Case Study: Rouge and Micro-Pitting in 316L Buffer Tanks",
    category: "Pharma & Biotech",
    date: DATE,
    readTime: "9 min read",
    author: AUTHOR,
    authorRole: "High-Purity Process Division",
    desc: "Rouge in biotech buffer tanks and micro-pitting at a plasma fractionator: the published coupon tests that set their passivation and acid-wash schedules.",
    image: "",
    industryUrls: ["/industries/pharmaceutical-electropolished-pipes/", "/industries/biotech-electropolished-pipes/"],
    tags: ["Rouge", "316L", "Passivation", "Buffer Tanks", "Electropolished Tube", "Case Study"],
    note: LABEL,
    keyTakeaways: [
      "A large biotech manufacturer kept finding rouge in 316L buffer preparation and storage tanks and needed an outside service firm to deal with it; a plasma-fractionation manufacturer saw micro-pitting and rouge in 316L buffer tanks (PharmTech, 2017).",
      "Coupon tests in a buffer with 2 M chloride at pH 5.6 showed passivated 316L staying passive for up to 48 or 72 hours of exposure, depending on the passivation strength and time.",
      "A low-strength acid wash every three to four days kept coupons passive through a 31-day test, while unwashed controls failed at around 72 hours.",
      "Electropolishing and passivation can delay rouge but not prevent it in hot systems, so the finish has to be paired with a measured maintenance schedule."
    ],
    content: `

<p>Rouge is the red, brown or black iron-oxide film that forms on stainless steel in pharmaceutical water, steam and buffer systems. This case follows two manufacturers whose 316L buffer tanks developed rouge and pitting, the laboratory work their service provider ran to set maintenance intervals, and what the published evidence says about where an electropolished finish fits. Our <a href="/blog/rouge-in-stainless-steel-pharma-systems/">rouge guide</a> covers the rouge classes and how they are removed; this page covers what two plants measured and changed.</p>

<h2>The problem at two plants</h2>
<p>A 2017 <em>Pharmaceutical Technology</em> article by Rivera, Lopolito and Hadziselimovic of STERIS describes two cases:</p>
<ul>
<li><strong>Case I, a large biotech manufacturer,</strong> consistently found rouge in select 316L buffer preparation and storage tanks. Removing it needed a third-party service provider, and the article says the problem brought higher maintenance costs and lost production time from equipment downtime. It gives no figures for either.</li>
<li><strong>Case II, a multinational plasma-fractionation manufacturer,</strong> was finding micro-pitting and rouge in select 316L buffer preparation tanks.</li>
</ul>
<p>Buffers are a harsh service for 316L: some carry high chloride at mildly acid pH, and a film of buffer left to dry on the wall concentrates both. In Case I, coating a coupon with the plant's Buffer A (60 mM sodium phosphate, 2 M chloride, pH 5.6) and drying it overnight was enough to leave a non-passive surface.</p>

<h2>What was tested</h2>
<p>Both investigations used 316L coupons in the laboratory, not trials inside the tanks. Passivity was checked with an electrical pen and a copper sulfate test, with salt-spray cabinet testing as the final confirmation.</p>
<table>
<thead><tr><th>Case</th><th>Exposure</th><th>Treatment</th><th>Result as reported</th></tr></thead>
<tbody>
<tr><td>I</td><td>Buffer exposure after passivation</td><td>Formulated citric/oxalic acid detergent, 10% v/v, 65 °C, 40 min</td><td>Passive for up to 48 h</td></tr>
<tr><td>I</td><td>Buffer exposure after passivation</td><td>Same detergent, 15% v/v, 65 °C, 60 min</td><td>Passive for up to 72 h</td></tr>
<tr><td>I</td><td>Buffer A chloride cut from 2 M to 1 M</td><td>15% v/v passivation lengthened from 60 to 90 min</td><td>Storage exposure extended from 96 to 120 h</td></tr>
<tr><td>II</td><td>pH 5 acetate, or 1 M acetic acid with 1 M sodium chloride</td><td>Passivated (10% v/v phosphoric/citric, 80 °C, 40 min), then an acid wash of at least 0.5% v/v phosphoric/citric every three to four days at 80 °C for 10 min</td><td>Passive over 31 days; unwashed controls failed around 72 h</td></tr>
</tbody></table>

<h2>What the plants changed</h2>
<p>For Case I, the article reports that the results let the manufacturer place timers on select buffer storage and product hold tanks, telling operators when a passivation cycle is needed. Case II's coupon work produced a candidate acid-wash interval, though the article reports no plant outcome for it. In both, maintenance moved from reacting to visible rouge toward a schedule tied to how long a surface had been exposed. The article does not report later savings or downtime figures, so the benefit cannot be put into numbers.</p>

<h2>Where electropolished tube fits</h2>
<p>The PharmTech article does not state the finish of the tanks involved, so this case does not show what electropolishing would have changed there. Other published sources show what it can and cannot do:</p>
<ul>
<li><strong>Delay, not prevention.</strong> An April 2026 GMP news article from ECA Academy puts temperature first among the causes: rouge gets heavier as a system runs or is sanitised at higher temperature, and where water is held hot or heated in cycles, stopping it altogether is close to impossible. Passivation and electropolishing make rouge less likely or later to appear; neither stops it.</li>
<li><strong>A different kind of rouge layer.</strong> Writing in <em>Pharmaceutical Technology</em> in 2013, Gatlin describes high-temperature rouge on electropolished surfaces as possibly a glossy black, stable and adherent layer, while on unpassivated mechanically polished surfaces it may be a powdery black deposit that can slough off into the process. The same article advises setting derouging frequency from a measured rouge corrosion rate, and notes that very small amounts of metal ions can affect product stability.</li>
<li><strong>Passivation comes with the process.</strong> ASTM B912, the passivation-by-electropolishing standard, notes that passivation occurs at the same time as electropolishing when the process runs under proper conditions, and lists water immersion, humidity, salt spray, copper sulfate and modified ferroxyl tests for checking the result.</li>
<li><strong>Hot loops are a trade-off.</strong> The FDA's high purity water inspection guide describes hot (65–80 °C) systems as self-sanitizing, while ECA notes that a lower sanitisation temperature has to be validated so that less rouge is not bought with more microbial risk. See our <a href="/blog/wfi-loop-piping-design/">WFI loop design guide</a> and <a href="/blog/clean-steam-piping-material-finish/">clean steam piping guide</a>.</li>
</ul>

<h2>What it means for your specification</h2>
<ul>
<li><strong>Tube:</strong> 316L to ASTM A270, with the finish named as SF1 or SF4 from ASME BPE and an Ra limit on the order. See <a href="/ss-316l-electropolished-tubes/">SS 316L electropolished tubes</a> and <a href="/asme-bpe-electropolished-tubes/">ASME BPE electropolished tubes</a>.</li>
<li><strong>Buffer service:</strong> test your own buffers on coupons cut from the same heat as the installed tube, and set passivation or acid-wash intervals from the results, as both plants did.</li>
<li><strong>Hot WFI and clean steam:</strong> plan rouge monitoring points and a derouging trigger from measured rates, whatever the finish.</li>
<li><strong>Paperwork:</strong> keep the EN 10204 3.1 certificate and Ra report for each lot in the material file, so a later rouge finding can be traced back to heat and finish.</li>
</ul>

<h2>Ordering electropolished tube for buffer and WFI service</h2>
<p>We electropolish 316L tube in-house in the Mumbai area. Every lot ships with an Ra report and an EN 10204 3.1 certificate traced to the heat number, and every length is PMI-checked; chemical analysis is done at a NABL-accredited laboratory. Send the OD and wall, the standard (<a href="/astm-a270-electropolished-tubes/">ASTM A270</a> or A269), the finish and the Ra limit through <a href="/contact-us/">our contact page</a> for a quote in 30 minutes, 24×7. Industry pages: <a href="/industries/pharmaceutical-electropolished-pipes/">pharmaceutical</a> and <a href="/industries/biotech-electropolished-pipes/">biotech</a>.</p>

<h2>References</h2>
<ol>
${ref("Rivera C., Lopolito P., Hadziselimovic E. A Risk-Based Approach to Stainless Steel Equipment Maintenance. Pharmaceutical Technology 41(2):54–60, 2017.", "https://www.pharmtech.com/view/risk-based-approach-stainless-steel-equipment-maintenance")}
${ref("ECA Academy GMP News. Rouging in Pharmaceutical Water and Pure Steam Systems: Causes, Effects and Control Measures. 1 April 2026.", "https://www.gmp-compliance.org/gmp-news/rouging-in-pharmaceutical-water-and-pure-steam-systems-causes-effects-and-control-measures")}
${ref("Gatlin L. Rouge Contaminants and Water Systems. Pharmaceutical Technology, February 2013.", "https://www.pharmtech.com/view/rouge-contaminants-and-water-systems")}
${ref("ASTM B912-02(2018), Standard Specification for Passivation of Stainless Steels Using Electropolishing (Note 1 and test methods). The ASTM store lists B912-26 as the current edition.", "https://store.astm.org/b0912-02r18.html")}
${ref("U.S. Food and Drug Administration. High Purity Water System (7/93), Guide to Inspections.", "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-guides/high-purity-water-system-793")}
</ol>
`,
    faqs: [
      { q: "Did the plants in this case use electropolished tanks?", a: "The 2017 PharmTech article names 316L buffer preparation and storage tanks but does not state their surface finish. The case is about maintenance intervals set from coupon tests, which apply whatever the finish." },
      { q: "How long did passivated 316L stay passive in the high-chloride buffer?", a: "In Case I, coupons stayed passive for up to 48 hours of buffer exposure after a 10% v/v citric/oxalic passivation at 65 °C for 40 minutes, and up to 72 hours after a 15% v/v passivation at 65 °C for 60 minutes." },
      { q: "How often did the plasma-fractionation study suggest an acid wash?", a: "An acid wash of at least 0.5% v/v phosphoric/citric detergent every three to four days, at 80 °C for 10 minutes, kept coupons passive over 31 days. Coupons without the wash failed at around 72 hours." },
      { q: "Does electropolishing stop rouge?", a: "No. In ECA Academy's account, passivation and electropolishing make rouge less likely or later to appear, but neither stops it, least of all in hot systems. Gatlin (2013) reports that rouge on electropolished surfaces may form a glossy, adherent layer rather than a powdery one that sloughs off." },
      { q: "What should I ask a tube supplier for in buffer or WFI service?", a: "316L tube to ASTM A270 with the finish named as SF1 or SF4, an Ra limit, an Ra report for each lot, an EN 10204 3.1 certificate traced to the heat number and PMI on every length. Sakshi Forge supplies all of these and quotes in 30 minutes, 24×7." }
    ]
  },
  {
    id: "dairy-food-electropolished-surface-hygiene",
    slug: "dairy-food-electropolished-surface-hygiene",
    seoTitle: "Dairy & Food Case Study: Bacteria on EP Steel",
    title: "Dairy & Food Case Study: Do Electropolished Surfaces Hold Fewer Bacteria?",
    category: "Dairy & Food",
    date: DATE,
    readTime: "9 min read",
    author: AUTHOR,
    authorRole: "Sanitary Process Division",
    desc: "What poultry-plant and raw-milk studies found on electropolished versus 2B, sanded and ground stainless, and two studies where smoothness did not help.",
    image: "",
    industryUrls: ["/industries/dairy-electropolished-pipes/", "/industries/food-processing-electropolished-pipes/"],
    tags: ["Dairy", "Food Processing", "Biofilm", "Hygienic Design", "Electropolished Tube", "Case Study"],
    note: LABEL,
    keyTakeaways: [
      "In a poultry-plant rinse study, electropolished steel was the least rough of three finishes and carried significantly fewer bacteria and early biofilms than sand-blasted or sanded steel (Arnold & Bailey, 2000).",
      "On 304 plates soiled with raw milk, lactic acid bacteria and yeasts grew to larger populations on 2B than on electropolished plates, yet milk deposits raised roughness more than 30-fold on the electropolished surface (Jiménez-Pichardo et al., 2021).",
      "Two laboratory studies found no such benefit: smoother electropolished coupons held at least 10 times more viable bacteria after 4 hours than a ground surface, and roughness was poorly correlated with adhesion.",
      "The finish helps a drainable, well-cleaned line stay clean; it does not replace CIP, sanitising or cleaning validation."
    ],
    content: `

<p>Dairy and food lines foul with protein, fat and minerals on every run, and bacteria that settle into that layer can form biofilms that cleaning does not fully remove. Engineers often choose electropolished tube expecting a smoother, more uniform wall to give bacteria fewer places to hold on. This case sets out what four food-related studies measured, including two that found smoothness did not help. For layout, slope and joint choices, see our <a href="/blog/dairy-plant-piping-guide/">dairy plant piping guide</a>.</p>

<h2>Study 1: poultry-plant bacteria on three finishes</h2>
<p>Arnold and Bailey exposed stainless steel samples with sand-blasted, sanded and electropolished finishes to the natural bacterial populations of chicken carcass rinses. They counted attached cells by scanning electron microscopy and examined the surfaces by atomic force microscopy. Electropolished steel was the least rough surface and showed significantly fewer bacterial cells and early biofilm formations than the other treated surfaces (<em>Poultry Science</em>, 2000).</p>
<p>Two follow-up reports from the same group found that electropolishing did not change the elemental composition of the surface (Arnold, Boothe and Bailey, 2001), and that electropolished samples were significantly the most resistant of the finishes tested, both before and after a corrosive treatment (Arnold and Suzuki, 2003). The abstracts give no Ra values or cell counts, so the size of the effect cannot be quoted.</p>

<h2>Study 2: raw-milk deposits on 2B and electropolished 304</h2>
<p>A 2021 study in <em>Foods</em> compared AISI 304 plates with a 2B mill finish against electropolished plates. Raw-milk deposits were formed on the plates and biofilms were grown from raw-milk microbes for 5 days at 37 °C. The authors report:</p>
<ul>
<li>lactic acid bacteria and yeasts reached larger populations on the 2B plates than on the electropolished plates;</li>
<li>the electropolished plate started smoother, but once milk deposits formed its roughness rose more than 30 times, whatever the deposit type, and it became more hydrophilic, which the authors say may have favoured microbial adhesion;</li>
<li>on clean plates the water contact angle was 52.7° for 2B and 76.2° for electropolished steel;</li>
<li>surface composition did not differ significantly between the two plate types, with or without deposits;</li>
<li>cleaning with alkaline electrolyzed water (50 mg/L NaOH, 30 °C, 10 min) followed by neutral electrolyzed water (50 mg/L available chlorine, 20 °C, 5 min) reduced the biofilm population by close to 5 log. The paper does not compare the two finishes in that trial.</li>
</ul>

<h2>Studies 3 and 4: when smoother did not mean fewer bacteria</h2>
<p>Wu and co-workers electropolished wet-ground stainless steel for 20 to 240 seconds at 7 V, lowering Ra from 172.5 nm to between 82.4 and 45.2 nm. After 4 hours, the untreated ground surface held at least 10 times fewer viable <em>Pseudomonas aeruginosa</em> and more than 15 times fewer <em>Staphylococcus aureus</em> than the electropolished surfaces, and the bacteria formed microcolonies on the smooth surfaces (<em>ACS Omega</em>, 2018).</p>
<p>An Italian team tested 288 AISI 316 discs at Ra 0.25, 0.5 and 1 µm against eight bacterial species and concluded that surface roughness is poorly correlated with bacterial adhesion, and that only sanitizing treatments gave a significant bactericidal effect (Di Cerbo et al., <em>Microorganisms</em>, 2021). A VTT thesis on brewery hygiene adds that surfaces with similar Ra values can have different topographies and different levels of bacterial adhesion (Storgårds, 2000).</p>

<h2>What the studies add up to</h2>
<table>
<thead><tr><th>Study</th><th>Surfaces compared</th><th>Result for electropolished steel</th></tr></thead>
<tbody>
<tr><td>Arnold &amp; Bailey 2000</td><td>Sand-blasted, sanded, electropolished; poultry rinse</td><td>Least rough; significantly fewer bacteria and early biofilms</td></tr>
<tr><td>Arnold &amp; Suzuki 2003</td><td>Several finishes, before and after corrosive treatment</td><td>Significantly the most resistant</td></tr>
<tr><td>Jiménez-Pichardo et al. 2021</td><td>304 2B vs electropolished; raw-milk deposits</td><td>Smaller lactic acid bacteria and yeast populations; roughness up more than 30-fold under deposits</td></tr>
<tr><td>Wu et al. 2018</td><td>Wet-ground vs electropolished; two single species</td><td>At least 10 times more viable bacteria after 4 h</td></tr>
<tr><td>Di Cerbo et al. 2021</td><td>AISI 316 at Ra 0.25–1 µm; eight species</td><td>Roughness poorly correlated with adhesion</td></tr>
</tbody></table>
<p>Electropolished steel came out ahead in the two studies that used real plant soils, but not in a clean laboratory test with single species, and roughness figures on their own were a weak guide. For a dairy or food plant, the reasonable reading is that electropolishing helps a well-designed, well-cleaned line stay clean. It does not stand in for cleaning, sanitising or validation.</p>

<h2>What it means for your specification</h2>
<ul>
<li><strong>Name the finish with a number.</strong> For product-contact tube, order 304L or 316L to ASTM A270 with an electropolished finish, an Ra limit, and an Ra report for each lot. See <a href="/sanitary-hygienic-ep-pipes/">sanitary electropolished pipes</a> and <a href="/ss-304l-electropolished-pipes/">SS 304L electropolished pipes</a>.</li>
<li><strong>Keep the hygienic-design basics.</strong> EHEDG guidance, as summarised by VTT, asks for smooth product-contact surfaces (preferably Ra ≤ 0.8 µm), no pits, crevices, sharp edges or dead ends, and self-draining equipment and lines. Electropolishing deals with the first point only.</li>
<li><strong>Validate cleaning on the installed line.</strong> The raw-milk study shows how quickly deposits change a surface, so check CIP results by swab or ATP rather than relying on the finish. Our <a href="/blog/cip-sip-piping-material-selection/">CIP and SIP material guide</a> covers chemical compatibility.</li>
<li><strong>Match the fittings.</strong> Bends, tees and ferrules with a rougher finish undo the work of an electropolished tube run; see <a href="/electropolished-pipe-fittings/">electropolished pipe fittings</a>.</li>
</ul>

<h2>Ordering electropolished tube for dairy and food lines</h2>
<p>We electropolish 304L and 316L tube in-house in the Mumbai area and supply electropolished fittings to match. Each lot ships with an Ra report and an EN 10204 3.1 certificate traced to the heat number, and every length is PMI-checked. Send the grade, OD and wall, standard, finish and Ra limit through <a href="/contact-us/">our contact page</a> for a quote in 30 minutes, 24×7. Industry pages: <a href="/industries/dairy-electropolished-pipes/">dairy</a> and <a href="/industries/food-processing-electropolished-pipes/">food processing</a>.</p>

<h2>References</h2>
<ol>
${ref("Arnold J.W., Bailey G.W. Surface finishes on stainless steel reduce bacterial attachment and early biofilm formation: scanning electron and atomic force microscopy study. Poultry Science 79(12):1839–1845, 2000.", "https://academic.oup.com/ps/article/79/12/1839/1578847")}
${ref("Arnold J.W., Boothe D.H., Bailey G.W. Parameters of treated stainless steel surfaces important for resistance to bacterial contamination. Transactions of the ASAE 44(2):347–356, 2001.", "https://agris.fao.org/search/en/records/65def3b80f3e94b9e5d33875")}
${ref("Arnold J.W., Suzuki O. Effects of corrosive treatment on stainless steel surface finishes and bacterial attachment. Transactions of the ASAE 46(6):1595–1602, 2003.", "https://agris.fao.org/search/en/records/65dea37bb766d82b18fde2a4")}
${ref("Jiménez-Pichardo R. et al. Innovative Control of Biofilms on Stainless Steel Surfaces Using Electrolyzed Water in the Dairy Industry. Foods 10(1):103, 2021.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7825347/")}
${ref("Wu S., Altenried S., Zogg A., Zuber F., Maniura-Weber K., Ren Q. Role of the Surface Nanoscale Roughness of Stainless Steel on Bacterial Adhesion and Microcolony Formation. ACS Omega 3(6):6456–6464, 2018.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6045408/")}
${ref("Di Cerbo A. et al. Antibacterial Effect of Stainless Steel Surfaces Treated with a Nanotechnological Coating Approved for Food Contact. Microorganisms 9(2):248, 2021.", "https://doi.org/10.3390/microorganisms9020248")}
${ref("Storgårds E. Process hygiene control in beer production and dispensing. VTT Publications 410, 2000.", "https://publications.vtt.fi/pdf/publications/2000/P410.pdf")}
</ol>
`,
    faqs: [
      { q: "Does electropolished stainless steel reduce bacterial attachment in dairy plants?", a: "In a raw-milk study, lactic acid bacteria and yeasts reached larger populations on 2B than on electropolished 304 plates, and a poultry-plant study found significantly fewer bacteria on electropolished steel than on sand-blasted or sanded steel. Two laboratory studies found no such benefit, so cleaning still has to be validated." },
      { q: "Why did one study find more bacteria on electropolished steel?", a: "Wu et al. (2018) compared a wet-ground surface with electropolished versions of it in a clean laboratory test with single species. After 4 hours the ground surface held at least 10 times fewer viable P. aeruginosa and more than 15 times fewer S. aureus than the electropolished surfaces." },
      { q: "Do milk deposits cancel the benefit of a smooth finish?", a: "They change it. In the 2021 Foods study the electropolished plate started smoother, but after milk deposits formed its roughness rose more than 30 times and it became more hydrophilic. Cleaning between runs matters more than the starting finish." },
      { q: "What Ra should a dairy line specify?", a: "EHEDG guidance, as summarised by VTT, asks for product-contact surfaces preferably at Ra 0.8 µm or below, free of pits and crevices, in self-draining lines. If your process needs a lower figure, state it on the order and ask for the Ra report of each lot." },
      { q: "Can Sakshi Forge supply electropolished tube and fittings for a dairy line?", a: "Yes. We electropolish 304L and 316L tube in-house in the Mumbai area and supply electropolished fittings to match, with an Ra report per lot, an EN 10204 3.1 certificate traced to the heat number and PMI on every length. Quotes take 30 minutes, 24×7." }
    ]
  },
  {
    id: "brewery-fermenter-surface-finish-cleanability",
    slug: "brewery-fermenter-surface-finish-cleanability",
    seoTitle: "Brewery Case Study: Fermenter Finish and CIP",
    title: "Brewery Case Study: How Four Fermenter Finishes Held Up Under CIP",
    category: "Beverage & Brewery",
    date: DATE,
    readTime: "8 min read",
    author: AUTHOR,
    authorRole: "Sanitary Process Division",
    desc: "A brewery fermenter fitted with 2B, 120-grit, 240-grit and electropolished panels, checked by ATP after each brew and CIP cycle, plus typical brewery CIP data.",
    image: "",
    industryUrls: ["/industries/brewery-electropolished-pipes/", "/industries/beverage-electropolished-pipes/"],
    tags: ["Brewery", "Beverage", "CIP", "Fermenter", "Surface Finish", "Case Study"],
    note: LABEL,
    keyTakeaways: [
      "A University of Johannesburg study fitted a working training-brewery fermenter with four stainless finishes: 2B mill, 120-grit and 240-grit mechanical polish, and electropolished (Cluet, 2008).",
      "Measured by ATP after each fermentation and CIP cycle, the electropolished surface reached the cleanest hygiene level, even in the lower section of the vessel.",
      "The 240-grit polished surface started to pit after the second cycle; where CIP spray hit the wall directly, all four finishes were equally clean.",
      "Brewery CIP runs caustic at up to 85 °C and acids cold, and acid detergents may be preferred for tanks under CO2, so the vessel wall sees repeated chemical attack (Storgårds, 2000)."
    ],
    content: `

<p>Breweries clean fermenters, bright beer tanks and their lines in place, without anyone scrubbing the walls. This case follows a study that tested four stainless steel finishes inside a working fermenter, and sets its results against the cleaning chemistry a brewery wall has to withstand. For beverage-plant piping choices more broadly, see our <a href="/industries/beverage-electropolished-pipes/">beverage industry page</a>.</p>

<h2>The problem: a vessel you cannot scrub</h2>
<p>Spray devices wet the top of a fermenter, and the cleaning solution then runs down the walls to the cone. VTT's review of brewery hygiene notes that mechanical action is low at some points in any process, that bacteria held in pits and crevices are hard to reach with cleaning agents, and that high temperatures can only partly be used to clean brewery vessels (Storgårds, 2000). The same work found that beer-spoilage bacteria and yeasts can form biofilms on process surfaces under brewing-like conditions, though attachment was highly strain dependent. With less help from heat and flow, the wall finish carries more of the cleaning load than it does in a pipeline.</p>

<h2>What was tested</h2>
<p>For an MPhil thesis at the University of Johannesburg, John Cluet compared four finishes inside a fermenter that forms part of a training brewery making beer by standard processes:</p>
<ul>
<li>2B mill finish;</li>
<li>120-grit mechanical polish;</li>
<li>240-grit mechanical polish;</li>
<li>electropolished.</li>
</ul>
<p>Each brew left a standard soil, removed by the plant's normal CIP with caustic, acid and sterilant steps. Hygiene was measured by ATP bioluminescence, which detects minute traces of organic material, before use and after each fermentation and CIP cycle. Roughness was measured by two-dimensional profilometry on the metal and three-dimensional microscopy on replicas, with a visual check at each step.</p>

<h2>Results as reported</h2>
<table>
<thead><tr><th>Observation</th><th>What the thesis reports</th></tr></thead>
<tbody>
<tr><td>Cleanest finish</td><td>Electropolished, even at the lower section of the vessel</td></tr>
<tr><td>240-grit polish</td><td>Started to pit after the second cycle</td></tr>
<tr><td>Top of the vessel, where CIP sprays strike</td><td>All finishes equally clean</td></tr>
<tr><td>Down the walls toward the cone</td><td>Hygiene levels fell as the chemicals flowed down</td></tr>
<tr><td>Roughness and cleaning</td><td>Rougher surfaces made cleaning more difficult</td></tr>
</tbody></table>
<p>The thesis also observed lower cleanability near the bottom of the vessel and roughening caused by pitting during its operational review, and suggests further work to optimise the CIP process for effective cleaning at the lowest cost. The abstract publishes no ATP readings or Ra values, so the size of each difference cannot be quoted, and the work covers a single training-brewery vessel.</p>

<h2>The chemistry the wall has to survive</h2>
<p>VTT's summary of typical brewery CIP programmes shows what a fermenter or tank wall meets on each cycle (Storgårds, 2000). Some steps are left out depending on the part of the process being cleaned.</p>
<table>
<thead><tr><th>Step</th><th>Chemical</th><th>Temperature</th><th>Time</th></tr></thead>
<tbody>
<tr><td>Pre-rinse</td><td>Water</td><td>Cold or hot</td><td>5–10 min</td></tr>
<tr><td>Alkali clean</td><td>Sodium hydroxide, 1.5–4%</td><td>Cold or hot (60–85 °C)</td><td>10–60 min</td></tr>
<tr><td>Intermediate rinse</td><td>Water</td><td>Cold or hot</td><td>10–30 min</td></tr>
<tr><td>Acid clean</td><td>Phosphoric, nitric or sulphuric acid, 1–2%</td><td>Cold</td><td>10–30 min</td></tr>
<tr><td>Disinfection</td><td>Disinfectant solution, or hot water</td><td>Cold, or 85–90 °C</td><td>10–30 min, or 45–60 min</td></tr>
</tbody></table>
<p>VTT notes that acid detergents may be preferred for brewery tanks: acids are not weakened by carbon dioxide, allow cleaning without venting the tank, carry less risk of tank implosion than caustic reacting with CO2, and remove beer stone. Peracetic acid suits disinfection under a CO2 atmosphere but loses activity in alkaline conditions, so rinsing after caustic matters. A finish that pits under this regime gives soil and bacteria somewhere to stay, which is what the 240-grit panel showed.</p>

<h2>Gaskets are part of the surface</h2>
<p>The same VTT work found that PTFE, nitrile rubber and Viton were less prone to biofilm than stainless steel or EPDM in its tests, though results varied with the bacteria and conditions, and that gasket materials lost cleanability as they aged. An electropolished tube run still needs seals that are chosen for the process and replaced on schedule.</p>

<h2>What it means for your specification</h2>
<ul>
<li><strong>Tube and fittings:</strong> 304L or 316L to ASTM A270, electropolished, with an Ra limit and an Ra report for each lot. See <a href="/electropolished-tubes/">electropolished tubes</a> and <a href="/electropolished-pipe-fittings/">electropolished fittings</a>.</li>
<li><strong>Coarse polish is not a substitute:</strong> the 240-grit panel pitted within two cycles of ordinary brewery CIP. If a mechanical polish is used, follow it with electropolishing; see our <a href="/blog/electropolished-vs-mechanically-polished-pipes/">comparison of electropolished and mechanically polished pipe</a>.</li>
<li><strong>Design for CIP reach:</strong> every finish cleaned equally where the spray struck, so spray coverage, drainage and the cone deserve as much attention as the finish.</li>
<li><strong>Check after commissioning:</strong> an ATP swab at the lower wall and cone after the first CIP cycles shows whether the system is reaching the surfaces that matter.</li>
</ul>

<h2>Ordering electropolished tube for brewery and beverage lines</h2>
<p>We electropolish 304L and 316L tube in-house in the Mumbai area, with an Ra report for every lot, an EN 10204 3.1 certificate traced to the heat number and PMI on every length. Send your line sizes, standard, finish and Ra limit through <a href="/contact-us/">our contact page</a> for a quote in 30 minutes, 24×7. Industry pages: <a href="/industries/brewery-electropolished-pipes/">breweries and distilleries</a> and <a href="/industries/beverage-electropolished-pipes/">beverage and juice</a>.</p>

<h2>References</h2>
<ol>
${ref("Cluet J.D. Cleanability of certain stainless steel surface finishes in the brewing process. MPhil thesis, University of Johannesburg, 2008.", "https://hdl.handle.net/10210/1731")}
${ref("Storgårds E. Process hygiene control in beer production and dispensing. VTT Publications 410, 2000 (CIP programmes in Table 3; hygienic design and gasket findings).", "https://publications.vtt.fi/pdf/publications/2000/P410.pdf")}
</ol>
`,
    faqs: [
      { q: "Which fermenter finish came out cleanest in the brewery study?", a: "The electropolished surface reached the cleanest hygiene level by ATP testing, even at the lower section of the vessel, in Cluet's 2008 study of a training-brewery fermenter with 2B, 120-grit, 240-grit and electropolished finishes." },
      { q: "Why did the 240-grit surface pit?", a: "The thesis reports that the 240-grit mechanically polished surface started to pit after the second fermentation and CIP cycle. Brewery CIP combines hot caustic, cold acids and disinfectants on every cycle, and the abstract does not give a cause beyond that service." },
      { q: "Does an electropolished finish fix poor CIP coverage?", a: "No. Where CIP spray struck the wall directly at the top of the vessel, all four finishes were equally clean, and hygiene fell toward the cone for every finish. Spray coverage and drainage still decide where the vessel gets clean." },
      { q: "What CIP chemicals does electropolished tube face in a brewery?", a: "Typical programmes summarised by VTT use 1.5–4% sodium hydroxide cold or at 60–85 °C, 1–2% phosphoric, nitric or sulphuric acid cold, and disinfection by a disinfectant solution or hot water at 85–90 °C." },
      { q: "Can Sakshi Forge supply electropolished tube for brewery lines?", a: "Yes. We electropolish 304L and 316L tube in-house in the Mumbai area, with an Ra report for every lot, an EN 10204 3.1 certificate traced to the heat number and PMI on every length, and quote in 30 minutes, 24×7." }
    ]
  },
  {
    id: "chemicals-cosmetics-electropolished-316l-corrosion",
    slug: "chemicals-cosmetics-electropolished-316l-corrosion",
    seoTitle: "Chemicals Case Study: EP 316L Corrosion Tests",
    title: "Chemicals & Cosmetics Case Study: What Corrosion Tests Show for Electropolished 316L",
    category: "Chemicals & Cosmetics",
    date: DATE,
    readTime: "9 min read",
    author: AUTHOR,
    authorRole: "High-Purity Process Division",
    desc: "Two corrosion studies on electropolished 316L: how bath settings changed polarization resistance, and a hot-brine test where electropolishing gave no gain.",
    image: "",
    industryUrls: ["/industries/specialty-chemicals-electropolished-pipes/", "/industries/cosmetics-electropolished-pipes/"],
    tags: ["Specialty Chemicals", "Cosmetics", "316L", "Pitting", "Corrosion Testing", "Case Study"],
    note: LABEL,
    keyTakeaways: [
      "Eight electropolishing settings in one bath lowered 316L roughness from Ra 0.22 µm to 0.05–0.14 µm and raised polarization resistance from 22,170 Ω to between 77,372 and 1,299,000 Ω (Zatkalíková et al., 2021).",
      "In a 50-day saline immersion test, every specimen pitted; on electropolished surfaces the pits sat in grinding lines left from preparation, and the authors judged poor pre-treatment more harmful than small changes in bath settings.",
      "In 80,000 ppm chloride at 80 °C, electropolishing had no effect on the pitting potential of 316L compared with grinding, and it lowered the pitting resistance of a higher-alloyed steel (Rokosz et al., 2020).",
      "For chemical and cosmetic plants, electropolishing improves cleanability and the passive film when done well, but alloy choice still decides pitting resistance in strong chloride."
    ],
    content: `

<p>Specialty chemical and cosmetic plants use electropolished 316L for product purity and easy cleaning, and many buyers also expect better corrosion resistance. Two published studies measured that expectation directly. One shows how strongly the result depends on the electropolishing settings and on the surface prepared beforehand; the other shows a service where electropolishing gave 316L no gain at all. For alloy selection in harsher chemicals, see our guide to <a href="/blog/electropolished-pipes-aggressive-chemical-service/">electropolished pipe in aggressive chemical service</a>.</p>

<h2>Study 1: eight electropolishing settings on 316L</h2>
<p>Zatkalíková and co-workers at the University of Žilina took 1.5 mm 316L sheet with a IIB mill finish (pickled after light smoothing rolls), ground and pickled the specimens, then electropolished them in the same phosphoric-sulfuric acid electrolyte at eight combinations of temperature (40 or 50 °C), current density (0.6 or 0.8 A/cm²) and time (7 or 10 minutes). They tested the specimens in 0.9% sodium chloride solution at 37 °C by electrochemical impedance spectroscopy and a 50-day immersion test (<em>Materials Science (Medžiagotyra)</em>, 2021).</p>
<table>
<thead><tr><th>Surface</th><th>Ra (µm)</th><th>Polarization resistance Rp (Ω)</th></tr></thead>
<tbody>
<tr><td>As received</td><td>0.22</td><td>22,170</td></tr>
<tr><td>40 °C, 0.6 A/cm², 7 min</td><td>0.14</td><td>77,372</td></tr>
<tr><td>40 °C, 0.6 A/cm², 10 min</td><td>0.06</td><td>154,072</td></tr>
<tr><td>40 °C, 0.8 A/cm², 7 min</td><td>0.12</td><td>327,485</td></tr>
<tr><td>40 °C, 0.8 A/cm², 10 min</td><td>0.11</td><td>559,267</td></tr>
<tr><td>50 °C, 0.6 A/cm², 7 min</td><td>0.06</td><td>931,730</td></tr>
<tr><td>50 °C, 0.6 A/cm², 10 min</td><td>0.05</td><td>1,299,000</td></tr>
<tr><td>50 °C, 0.8 A/cm², 7 min</td><td>0.09</td><td>371,489</td></tr>
<tr><td>50 °C, 0.8 A/cm², 10 min</td><td>0.05</td><td>891,427</td></tr>
</tbody></table>
<p>Higher polarization resistance points to a better passive film. Every electropolished surface beat the as-received steel, but the spread between settings was about 17-fold, and the 50 °C runs gave the lowest roughness. The authors recommend 50 °C and conclude that the quality of an electropolished surface depends strongly on the electrolyte and the electropolishing conditions.</p>

<h2>What the immersion test added</h2>
<p>All specimens, polished or not, showed pitting after 50 days in the saline solution, visible only under the microscope. On the as-received steel the pits were shallow, irregular and spread over the whole surface. On the electropolished specimens there were fewer pits, mostly round or oval and lying along lines left by mechanical grinding, and their higher mass loss pointed to deeper pits. The largest pits were on the setting with the lowest polarization resistance. The authors concluded that imperfect mechanical pre-treatment might do more harm than small differences in electropolishing temperature, current density or time.</p>

<h2>Study 2: strong brine at 80 °C</h2>
<p>Rokosz and co-workers compared electropolishing with grinding to 1000 grit on four stainless steels, including 18Cr15Ni3Mo (S31603, the 316L family) and a higher-alloyed 27Cr29Ni3Mo grade. Electropolishing used a commercial sulfuric-phosphoric electrolyte at 500 mA/cm² and 60 °C for 4 minutes, and pitting was tested in a solution with 80,000 ppm chloride at pH 7 and 80 °C (<em>Materials</em>, 2020). Their results:</p>
<ul>
<li>for the three lower-alloyed steels, including S31603, the surface treatment had no effect on pitting potential;</li>
<li>for 27Cr29Ni3Mo, electropolishing lowered pitting resistance by almost 0.2 V;</li>
<li>electropolishing left sulfate and phosphate in the passive layer;</li>
<li>overall, the abstract reports that electropolished samples showed detrimental corrosion properties compared with mechanically polished ones in this test.</li>
</ul>

<h2>Reading the two studies together</h2>
<table>
<thead><tr><th>Question</th><th>Zatkalíková et al. 2021</th><th>Rokosz et al. 2020</th></tr></thead>
<tbody>
<tr><td>Medium</td><td>0.9% NaCl, 37 °C</td><td>80,000 ppm chloride, 80 °C</td></tr>
<tr><td>Compared with</td><td>The as-received IIB sheet surface</td><td>Ground to 1000 grit</td></tr>
<tr><td>Effect on 316L</td><td>Lower Ra, Rp up 3.5 to 59 times, depending on settings</td><td>No change in pitting potential</td></tr>
<tr><td>Main caution</td><td>Pits in leftover grinding lines</td><td>Electrolyte residues in the passive layer</td></tr>
</tbody></table>
<p>In mild saline service the right electropolishing settings gave a much stronger passive film. In hot, concentrated brine, electropolishing did not make 316L any more resistant to pitting. A separate 2021 study in <em>Scientific Reports</em>, on 304 steel, found that iron building up in the electropolishing bath lowered the chromium-to-iron ratio reached at the surface, another sign that bath control decides the result; our <a href="/blog/electropolishing-cr-fe-ratio-surface-chemistry/">Cr/Fe ratio guide</a> explains that measurement.</p>

<h2>What it means for your specification</h2>
<ul>
<li><strong>Choose the alloy for the chemistry.</strong> Electropolishing will not lift 316L into service it cannot handle. Where chlorides are high and hot, consider a higher alloy such as <a href="/ss-904l-electropolished-pipes/">904L electropolished pipe</a>, which we also supply.</li>
<li><strong>Ask how the tube was prepared.</strong> Grinding lines left before electropolishing became pit sites in the immersion test. Ask your supplier what surface goes into the bath, and check for directional lines under magnification on receipt.</li>
<li><strong>Specify a number, then check it.</strong> Name an Ra limit and ask for the Ra report of each lot; see <a href="/low-ra-electropolished-pipes/">low-Ra electropolished pipes</a> and our <a href="/blog/how-to-read-surface-roughness-report/">guide to reading a roughness report</a>.</li>
<li><strong>Passivate and test after site work.</strong> Welds and cut ends lose the electropolished film; see <a href="/blog/passivation-after-electropolishing/">passivation after electropolishing</a>.</li>
</ul>

<h2>Ordering electropolished pipe for chemical and cosmetic plants</h2>
<p>We electropolish 304, 304L, 316 and 316L in-house in the Mumbai area and also supply 904L electropolished. Every lot ships with an Ra report and an EN 10204 3.1 certificate traced to the heat number, every length is PMI-checked, and chemical analysis is done at a NABL-accredited laboratory. Send the grade, size, standard (ASTM A270, A269, A249 or A312), finish and Ra limit through <a href="/contact-us/">our contact page</a> for a quote in 30 minutes, 24×7. Industry pages: <a href="/industries/specialty-chemicals-electropolished-pipes/">specialty chemicals</a> and <a href="/industries/cosmetics-electropolished-pipes/">cosmetics and personal care</a>.</p>

<h2>References</h2>
<ol>
${ref("Zatkalíková V., Markovičová L., Uhríčik M., Hanusová P. Corrosion Properties of Electropolished AISI 316L Austenitic Biomaterial in Relation to Electropolishing Conditions. Materials Science (Medžiagotyra) 27(4), 2021.", "https://matsc.ktu.lt/index.php/MatSc/article/view/27679/15148")}
${ref("Rokosz K., Solecki G., Mori G., Fluch R., Kapp M., Lahtinen J. Effect of Polishing on Electrochemical Behavior and Passive Layer Composition of Different Stainless Steels. Materials 13(15):3402, 2020.", "https://www.mdpi.com/1996-1944/13/15/3402")}
${ref("Lochyński P. et al. A multi-factorial mathematical model for the selection of electropolishing parameters with a view to reducing the environmental impact. Scientific Reports 11:9443, 2021.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8093221/")}
</ol>
`,
    faqs: [
      { q: "Does electropolishing improve the corrosion resistance of 316L?", a: "It depends on the service and the process. In 0.9% saline at 37 °C, eight electropolishing settings raised polarization resistance from 22,170 Ω to between 77,372 and 1,299,000 Ω. In 80,000 ppm chloride at 80 °C, electropolishing had no effect on the pitting potential of 316L compared with grinding." },
      { q: "Which electropolishing settings gave the strongest passive film in the 316L study?", a: "The specimen electropolished at 50 °C, 0.6 A/cm² for 10 minutes had the highest polarization resistance, 1,299,000 Ω, and one of the lowest roughness values, Ra 0.05 µm. The authors recommend 50 °C over 40 °C." },
      { q: "Why did electropolished 316L still pit in the immersion test?", a: "All specimens pitted during the 50-day test. On the electropolished ones the pits lay mostly along grinding lines left from preparation, and the authors concluded that imperfect mechanical pre-treatment may do more harm than small changes in electropolishing conditions." },
      { q: "Should I use electropolished 316L for hot, high-chloride chemicals?", a: "Not on the strength of the finish. Rokosz et al. (2020) found electropolishing gave 316L no gain in pitting potential in 80,000 ppm chloride at 80 °C. Choose the alloy for the chemistry first, then the finish for cleanability." },
      { q: "What does Sakshi Forge supply for chemical and cosmetic plants?", a: "Electropolished 304, 304L, 316 and 316L pipe and tube, electropolished in-house in the Mumbai area, plus 904L electropolished, each lot with an Ra report, an EN 10204 3.1 certificate traced to the heat number and PMI on every length. Quotes take 30 minutes, 24×7." }
    ]
  }
];

export const caseHub = {
  id: "case-studies",
  slug: "",
  seoTitle: "Electropolished Pipe Case Studies by Industry",
  title: "Electropolished Pipe Case Studies: What Published Research Shows, Industry by Industry",
  category: "Case Studies",
  date: DATE,
  readTime: "7 min read",
  author: AUTHOR,
  authorRole: "High-Purity Process Division",
  desc: "Four case studies on electropolished stainless pipe from published research: pharma rouge, dairy hygiene, brewery CIP and 316L corrosion, limits included.",
  image: "",
  tags: ["Electropolished Pipe", "Case Studies", "Pharma", "Dairy", "Brewery", "Chemicals"],
  note: LABEL,
  keyTakeaways: [
    "Four industry cases built from journal papers, a university thesis and trade-journal studies, with the authors' own numbers and limits.",
    "In a brewery fermenter study the electropolished surface reached the cleanest hygiene level after CIP, while a 240-grit polish began to pit after the second cycle.",
    "Smoothness is not the whole story: two laboratory studies found bacteria attached to smoother surfaces as well or better, and in hot brine electropolishing gave 316L no pitting gain.",
    "Sakshi Forge electropolishes in-house in the Mumbai area; every electropolished lot ships with an Ra report and every length is PMI-checked."
  ],
  content: `

<p>These pages bring together what published research reports about electropolished stainless steel in four process industries. They are not stories about our own customers. Each case sets out the problem, what was tested, the results in the authors' own numbers, and what those results mean when you write a tube or pipe specification. Where a study found that electropolishing did not help, the case says so.</p>

<h2>The four cases</h2>
<table>
<thead><tr><th>Industry</th><th>Problem studied</th><th>What the evidence showed</th></tr></thead>
<tbody>
<tr><td><a href="/case-studies/pharma-biotech-buffer-tank-rouge/">Pharma &amp; biotech</a></td><td>Rouge and micro-pitting in 316L buffer tanks at a biotech plant and a plasma fractionator</td><td>Coupon tests turned a recurring clean-up job into timed passivation and acid-wash schedules</td></tr>
<tr><td><a href="/case-studies/dairy-food-electropolished-surface-hygiene/">Dairy &amp; food</a></td><td>Bacteria and milk deposits on stainless surfaces</td><td>Fewer bacteria on electropolished steel in poultry-rinse and raw-milk studies; roughness alone predicted adhesion poorly</td></tr>
<tr><td><a href="/case-studies/brewery-fermenter-surface-finish-cleanability/">Beverage &amp; brewery</a></td><td>Cleaning fermenter walls between brews</td><td>Electropolished surface cleanest after CIP, even low in the vessel; 240-grit polish pitted after the second cycle</td></tr>
<tr><td><a href="/case-studies/chemicals-cosmetics-electropolished-316l-corrosion/">Chemicals &amp; cosmetics</a></td><td>Pitting of 316L in chloride solutions</td><td>Bath settings changed polarization resistance about 17-fold; in 80,000 ppm chloride, electropolishing gave 316L no pitting gain</td></tr>
</tbody></table>

<h2>Benefits of electropolished pipe, as these cases show</h2>
<p>An electropolished surface is smoother than a mill or mechanically polished one and, when the process is run well, carries a strong passive film. The table shows where that paid off in the published work and where it did not.</p>
<table>
<thead><tr><th>Benefit</th><th>Evidence</th><th>Limit the authors found</th></tr></thead>
<tbody>
<tr><td>Easier cleaning where CIP flow is weak</td><td>Cleanest finish by ATP testing in a brewery fermenter, even near the bottom of the vessel; a 240-grit polish pitted after two cycles (Cluet 2008)</td><td>Where CIP spray struck the wall, all four finishes cleaned equally</td></tr>
<tr><td>Fewer attached bacteria in plant-soil tests</td><td>Significantly fewer bacteria and early biofilms than sand-blasted or sanded steel (Arnold &amp; Bailey 2000); smaller lactic acid bacteria and yeast populations than on 2B (Jiménez-Pichardo et al. 2021)</td><td>In a clean laboratory test, smoother electropolished coupons held at least 10 times more viable bacteria than a ground surface after 4 hours (Wu et al. 2018)</td></tr>
<tr><td>Lower roughness</td><td>Ra fell from 0.22 µm to 0.05–0.14 µm on 316L across eight settings (Zatkalíková et al. 2021)</td><td>Pits later formed along grinding lines left from preparation</td></tr>
<tr><td>Stronger passive film when the bath is right</td><td>Polarization resistance rose from 22,170 Ω as received to as much as 1,299,000 Ω (Zatkalíková et al. 2021)</td><td>The weakest setting reached 77,372 Ω, and in 80,000 ppm chloride at 80 °C there was no pitting gain for 316L (Rokosz et al. 2020)</td></tr>
<tr><td>Slower onset of rouge</td><td>Electropolishing and passivation make rouge less likely or later to start (ECA Academy 2026)</td><td>Neither stops rouge where water runs hot or steam is used</td></tr>
</tbody></table>

<h2>Where our electropolished pipe is made</h2>
<p>Sakshi Forge electropolishes in-house in the Mumbai area. Every electropolished lot leaves with:</p>
<ul>
<li>an Ra report, against the SF1 or SF4 finish you name from ASME BPE or the Ra limit on your order;</li>
<li>an EN 10204 3.1 certificate traced to the heat number;</li>
<li>PMI on every length, with chemical analysis at a NABL-accredited laboratory;</li>
<li>documents issued under our ISO 9001:2015 quality system.</li>
</ul>
<p>We electropolish 304, 304L, 316 and 316L and also supply 904L electropolished, as tube and pipe to ASTM A270, A269, A249 and A312. Send the grade, standard, size, finish and Ra limit through <a href="/contact-us/">our contact page</a>, call +91 82913 66340 or email info@steelmanufacturer.in for a quote in 30 minutes, 24×7. The <a href="/electropolished-pipes/">electropolished pipes hub</a> lists every size and standard page.</p>

<h2>Why few plants electropolish pipe</h2>
<p>Electropolishing adds a small chemical plant to tube making. The published literature points to five reasons it stays a specialised step:</p>
<ol>
<li><strong>It runs in strong acid under direct current.</strong> Industrial electropolishing of stainless steel uses concentrated phosphoric and sulfuric acid solutions, with the work connected to the positive pole of a DC supply; a 2020 review gives typical industrial settings of 4–8 A/dm² at 35–55 °C (Łyczkowska-Widłak et al. 2020).</li>
<li><strong>The bath must be watched and renewed.</strong> Orange peel, shadows, smudges and streaks can follow from wrong settings or a contaminated bath, and once dissolved iron reaches about 3% by weight (about 70 g/dm³) the process is stopped and the bath regenerated or replaced (Łyczkowska-Widłak et al. 2020). Settings matter too: eight combinations in one bath gave 316L polarization resistance anywhere from 77,372 Ω to 1,299,000 Ω (Zatkalíková et al. 2021).</li>
<li><strong>The wastewater is hard to treat.</strong> In a technical-scale test, mixed pickling and electropolishing wastewater carried 1,043 mg/L iron, 242 mg/L chromium, 338 mg/L nickel and 77 mg/L copper before treatment. Complexing additives used in electropolishing baths, such as glycerol and triethanolamine, hold metals in solution, and the authors found that a decomplexing agent is needed at industrial scale to bring nickel below 1 ppm (Lochyński et al. 2021).</li>
<li><strong>The sludge is hazardous waste.</strong> Metal hydroxide sludge from treating this kind of wastewater is classed as hazardous and generally goes to hazardous-waste landfill (Lochyński et al. 2021).</li>
<li><strong>It needs pollution-control consent.</strong> India's January 2025 classification of industrial sectors puts metal surface treatment processes such as pickling and electroplating (pollution index 88.8) and rolling and pickling (90.5) in the Red category, and lists plasma electrolytic polishing as Orange (78.3). Electropolishing is not named as its own line, so the category for a given unit is set by the state board (CPCB 2025). In Maharashtra, MPCB treats a pollution index of 60 and above as Red.</li>
</ol>
<p>Add roughness measurement for every lot and alloy checks on every length, and the step needs equipment, trained staff and permits that plain pickled tube does not. That is why a buyer should ask any supplier, us included, where the electropolishing is done and for the Ra report of the lot delivered.</p>

<h2>Using these cases in a specification</h2>
<ul>
<li>Name the grade, the tube or pipe standard, the finish (SF1 or SF4) and an Ra limit, and ask for the Ra report of each lot; our <a href="/blog/sf1-vs-sf4-surface-finish/">SF1 vs SF4 guide</a> explains the two finishes.</li>
<li>Ask how the tube was prepared before electropolishing; in the 316L study, pits formed along leftover grinding lines (<a href="/case-studies/chemicals-cosmetics-electropolished-316l-corrosion/">chemicals case</a>).</li>
<li>Do not expect electropolishing to make 316L suitable for hot, concentrated brine; choose the alloy for that service.</li>
<li>Set cleaning, passivation and rouge checks from your own process data (<a href="/case-studies/pharma-biotech-buffer-tank-rouge/">pharma case</a>).</li>
<li>Design for drainage and CIP reach; a smooth wall does not help where the cleaning flow never arrives (<a href="/case-studies/brewery-fermenter-surface-finish-cleanability/">brewery case</a>).</li>
<li>Validate cleaning on the installed line rather than relying on the finish (<a href="/case-studies/dairy-food-electropolished-surface-hygiene/">dairy and food case</a>).</li>
</ul>

<h2>References</h2>
<ol>
${ref("Łyczkowska-Widłak E., Lochyński P., Nawrat G. Electrochemical Polishing of Austenitic Stainless Steels. Materials 13(11):2557, 2020.", "https://doi.org/10.3390/ma13112557")}
${ref("Lochyński P., Wiercik P., Charazińska S., Ostrowski M. Research on neutralization of wastewater from pickling and electropolishing processes. Archives of Environmental Protection 47(4):18–29, 2021.", "https://journals.pan.pl//Content/121410/PDF/AEP_47_4pp18_29.pdf")}
${ref("Central Pollution Control Board. Classification of Industrial Sectors into Red, Orange, Green, White and Blue Categories, January 2025 (entries 101.1, 101.2 and 103.1).", "https://www.mpcb.gov.in/sites/default/files/Establishment%20of%20MPCB/Seniority%20list/2014/Categorization_of_Industries_CPCB_2025_.pdf")}
${ref("Maharashtra Pollution Control Board. Revised industry categorization.", "https://mpcb.gov.in/consentmgt/revised-industry-categorization")}
${ref("Zatkalíková V. et al. Corrosion Properties of Electropolished AISI 316L Austenitic Biomaterial in Relation to Electropolishing Conditions. Materials Science (Medžiagotyra) 27(4), 2021.", "https://matsc.ktu.lt/index.php/MatSc/article/view/27679/15148")}
${ref("Rokosz K. et al. Effect of Polishing on Electrochemical Behavior and Passive Layer Composition of Different Stainless Steels. Materials 13(15):3402, 2020.", "https://www.mdpi.com/1996-1944/13/15/3402")}
${ref("Cluet J.D. Cleanability of certain stainless steel surface finishes in the brewing process. MPhil thesis, University of Johannesburg, 2008.", "https://hdl.handle.net/10210/1731")}
${ref("Arnold J.W., Bailey G.W. Surface finishes on stainless steel reduce bacterial attachment and early biofilm formation. Poultry Science 79(12):1839–1845, 2000.", "https://academic.oup.com/ps/article/79/12/1839/1578847")}
${ref("Jiménez-Pichardo R. et al. Innovative Control of Biofilms on Stainless Steel Surfaces Using Electrolyzed Water in the Dairy Industry. Foods 10(1):103, 2021.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC7825347/")}
${ref("Wu S. et al. Role of the Surface Nanoscale Roughness of Stainless Steel on Bacterial Adhesion and Microcolony Formation. ACS Omega 3(6):6456–6464, 2018.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6045408/")}
${ref("ECA Academy GMP News. Rouging in Pharmaceutical Water and Pure Steam Systems: Causes, Effects and Control Measures. 1 April 2026.", "https://www.gmp-compliance.org/gmp-news/rouging-in-pharmaceutical-water-and-pure-steam-systems-causes-effects-and-control-measures")}
</ol>
`,
  faqs: [
    { q: "Are these Sakshi Forge customer projects?", a: "No. Each case is built from published research by universities, journals and trade magazines, cited at the foot of the page, and is labelled as an industry example rather than a customer project." },
    { q: "Where is Sakshi Forge's electropolished pipe made?", a: "We electropolish in-house in the Mumbai area. Each electropolished lot ships with an Ra report and an EN 10204 3.1 certificate traced to the heat number, and every length is PMI-checked." },
    { q: "What is the main benefit of electropolished pipe in these cases?", a: "Easier cleaning. In a brewery fermenter the electropolished surface reached the cleanest hygiene level after CIP, and in poultry-rinse and raw-milk studies it carried fewer bacteria than sand-blasted, sanded or 2B steel. The finish does not replace validated cleaning." },
    { q: "Does electropolishing always improve corrosion resistance?", a: "No. In 80,000 ppm chloride at 80 °C it gave 316L no gain in pitting potential, and in a 50-day saline test pits formed along grinding lines left before electropolishing. With good bath settings it raised 316L polarization resistance as much as 59 times in mild saline." },
    { q: "Why do fewer plants electropolish pipe than make plain pickled pipe?", a: "Electropolishing needs a controlled acid bath under direct current, regular bath renewal, treatment of wastewater carrying nickel and chromium, disposal of hazardous sludge, pollution-control consent and roughness measurement for every lot." },
    { q: "How do I get a quote for electropolished pipe or tube?", a: "Send the grade, standard, size, finish (SF1 or SF4) and Ra limit through the contact page, by phone on +91 82913 66340 or by email to info@steelmanufacturer.in. Sakshi Forge quotes in 30 minutes, 24×7." }
  ]
};
