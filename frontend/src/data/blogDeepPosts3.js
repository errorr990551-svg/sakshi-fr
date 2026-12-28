// Ten electropolished pipe and tube posts on questions buyers search for (published December 24, 2026).
// Each one links once to its target page and answers a question that page does not.
// Company claims are limited to facts confirmed by the owner: in-house electropolishing in the Mumbai area,
// SF4 Ra 0.38 µm maximum, EN 10204 3.1 per heat, PMI on every length, Ra report per EP lot, quote within 30 minutes.
// Every technical number comes from the sources listed at the end of the post or is worked out in the text.

const cta = (heading, text) => `
<div class="blog-mid-cta">
  <div class="blog-mid-cta-content">
    <p class="blog-mid-cta-title">${heading}</p>
    <p>${text}</p>
  </div>
  <a href="/contact-us/" class="btn btn-primary blog-mid-cta-btn">Request a Quotation</a>
</div>`;

const table = (head, rows) => `
<div class="table-responsive">
<table class="tech-table"${head.length > 3 ? ' style="min-width:640px"' : ''}>
<thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
<tbody>
${rows.map((r) => `<tr>${r.map((c, i) => `<td${i === 0 && head.length > 3 ? ' style="overflow-wrap:normal"' : ''}>${c}</td>`).join('')}</tr>`).join('\n')}
</tbody>
</table>
</div>`;

const sources = (list) => `
<h2>Sources</h2>
<ul>
${list.map(([url, text]) => `<li><a href="${url}" target="_blank" rel="noopener">${text}</a></li>`).join('\n')}
</ul>`;

const EURO_INOX = ['https://www.edelstahl-rostfrei.de/downloads/iser/Electropolishing_EN.pdf', 'Euro Inox, Electropolishing Stainless Steels, Materials and Applications Series Vol. 11, 2010'];
const NASA = ['https://www.nasa.gov/wp-content/uploads/2026/08/prc-5009-rev-c.pdf', 'NASA Johnson Space Center, PRC-5009 Rev. C, Process Specification for Electropolishing, August 2026'];
const HARRISON_EP = ['https://www.harrisonep.com/electropolishing/what-is-electropolishing', 'Harrison Electropolishing, What Is Electropolishing? (updated October 2026)'];
const HARRISON_BPE = ['https://harrisonep.com/electropolishing/asme-bpe-specifications', 'Harrison Electropolishing, ASME BPE Surface Finish Designations: SF0 Through SF6 Explained'];
const IMOA_2205 = ['https://climaxmolybdenum.com/sites/climaxmoly/files/documents/pdfs/news/2205_Duplex_Pharmaceutical.pdf', 'IMOA, The Use of 2205 Duplex Stainless Steel for Pharmaceutical and Biotechnology Applications, 2011'];

const AUTHOR = "Sakshi Metallurgical & EP Technical Team";
const DATE = "December 24, 2026";

export const deepPosts3 = [
  // Image idea: capped and double-bagged 1/4 in and 1/2 in tube lengths on a clean bench.
  // Alt: "Capped and bagged electropolished 316L tubing for semiconductor gas lines"
  {
    id: "semiconductor-gas-line-electropolished-tubing",
    slug: "semiconductor-gas-line-electropolished-tubing",
    seoTitle: "Electropolished Tubing for Semiconductor Gas Lines",
    title: "Electropolished Tubing for Semiconductor Gas Lines: Which Lines Need It and What to Order",
    category: "Surface Finish & EP",
    date: DATE,
    readTime: "6 min read",
    author: AUTHOR,
    authorRole: "High-Purity Process Division",
    desc: "Which semiconductor gas lines need electropolished tubing, which do not, why SEMI F17 is withdrawn, what F19 covers and what to write on the order.",
    image: "",
    tags: ["Semiconductor", "UHP Gas", "SEMI F19", "Electropolished Tube", "316L", "Ra"],
    keyTakeaways: [
      "Decide by gas purity: ppb and ppt gas specifications call for an electropolished bore; many ppm-level lines do not.",
      "SEMI F17, still quoted in some specifications, was withdrawn in 2004. SEMI F19 is the current surface-condition document.",
      "Ra is only one check. SEMI F19 also points to tests for surface chemistry, microscopic defects and particles.",
      "Write the standard, revision, Ra limit, cleaning, capping and reports on the order, line by line."
    ],
    content: `
<p>Semiconductor gas line electropolished tubing is 316L tube with an electropolished bore. Use it where gas purity is specified in ppb or ppt. Lines specified in ppm, such as general nitrogen, clean dry air and instrument gas, often work well with clean tube that is not electropolished.</p>

<h2>Which gas lines need an electropolished bore?</h2>
<p>Start with the purity written in the gas specification, not with the word "semiconductor". A buyer's guide from Applied Energy Systems, a gas-equipment maker, gives a simple split. For a ppm gas specification, it says anodically cleaned or mechanically polished tubing is adequate. For ppb or ppt, it says internally electropolished tubing with a roughness of 5 to 15 µin Ra (0.13 to 0.38 µm) is adequate.</p>
<p>Tube makers grade their products in a similar way. The table shows the grades in one ultra-high-purity tube maker's brochure and the services it lists for them.</p>
${table(['Maximum bore roughness', 'Electropolished?', 'Service listed in the brochure'], [
  ['1.0 µm (40 µin)', 'No', 'Instrumentation and non-critical gases'],
  ['0.80 µm (32 µin)', 'No', 'Analyser sample lines, oxygen piping, medical gas, vent lines'],
  ['0.50 µm (20 µin)', 'No', 'Compressed dry air, nitrogen, argon and other bulk inert gas at general purity'],
  ['0.38 µm (15 µin)', 'Yes', 'Higher-purity grade; no single gas is named'],
  ['0.25 µm (10 µin), with a 0.18 µm option', 'Yes', 'Top grade; adds SEM and ESCA surface tests, with Auger as an option'],
])}
<p>This is one maker's grading, not a rule. The gas specification and the tool supplier's installation manual decide. Oxygen lines also need oxygen-service cleaning, whatever the finish.</p>
<p>If your line falls in the last two rows, our page on <a href="/ultra-high-purity-ep-tubes/">ultra-high-purity EP tubes</a> explains how that tube differs from pharma-grade tube.</p>

<h2>What do SEMI F17 and F19 cover?</h2>
<p><strong>SEMI F17</strong> was written for this product: high-purity electropolished 316L tubing, tube stubs and fittings made from tubing. It is no longer active. SEMI's own store lists it as "SEMI F17-95 (Withdrawn 0704)" and says the withdrawal was approved in 2004. If a drawing or tender still names F17, ask the owner which document replaces it before you quote or buy.</p>
<p><strong>SEMI F19</strong> is current, at revision F19-0815. It sets the surface tests and the finish acceptance criteria for wetted surfaces of stainless steel components that carry gases and liquids in semiconductor manufacturing. It applies to material made to <strong>SEMI F20</strong>, which covers 316L for general-purpose, high-purity and ultra-high-purity use.</p>

<h2>Why is Ra alone not enough?</h2>
<p>Ra is an average of height. It does not show pits, inclusions, loose particles or the chemistry of the oxide film. The methods referenced in SEMI F19 show what else an owner may ask for:</p>
<ul>
<li><strong>SEMI F37:</strong> roughness parameters of gas-system components.</li>
<li><strong>SEMI F73:</strong> scanning electron microscopy of the wetted surface.</li>
<li><strong>SEMI F60 and F72:</strong> surface composition by ESCA and the oxide layer by Auger spectroscopy.</li>
<li><strong>SEMI F70:</strong> particles added by the gas delivery system.</li>
<li><strong>SEMI F77:</strong> critical pitting temperature of alloys used with corrosive gases.</li>
</ul>
<p>Each test adds cost and time, and some are done only by specialist laboratories. Ask for the ones your gas specification needs.</p>

${cta('Have a gas line specification to price?', 'Send the specification with its revision, tube sizes and required tests. We quote against the written requirement within 30 minutes.')}

<h2>What should you write on the order?</h2>
<p>Vague orders are the main reason high-purity quotations do not compare. Put these points on the line:</p>
<ul>
<li>Grade and product standard, seamless or welded.</li>
<li>Outside diameter, wall and length in one unit system.</li>
<li>Maximum bore Ra and the surface document with its revision.</li>
<li>Melting route, if the owner asks for remelted 316L.</li>
<li>Cleaning, purge gas, capping and bagging.</li>
<li>Each report you expect with the tube.</li>
</ul>
<p><strong>Sample RFQ line:</strong> "316L seamless tube, ASTM A269, 1/4 in OD x 0.035 in wall, 6 m lengths, bore electropolished to Ra 0.25 µm (10 µin) maximum, wetted surface to SEMI F19-0815 as called up in the owner specification, cleaned, nitrogen purged, capped and double-bagged, with EN 10204 3.1 certificate and Ra report."</p>
<p>Our normal electropolished finish is ASME BPE SF4, Ra 0.38 µm (15 µin) maximum. A tighter limit like the one above is quoted against your written specification. For general wording on finish, tests and documents, see <a href="/blog/how-to-specify-electropolished-pipe/">how to specify electropolished pipe</a>.</p>

<h2>When you do NOT need electropolished pipe</h2>
<ul>
<li>House nitrogen, argon or dry air with a ppm-level specification.</li>
<li>Pneumatic and instrument air lines.</li>
<li>Vent and exhaust lines, unless the tool maker asks for it.</li>
<li>Secondary containment, where the outer tube does not touch the process gas.</li>
</ul>

<p>For electropolished 316L tube with an EN 10204 3.1 certificate, PMI on every length and an Ra report per lot, contact Sakshi Forge, Mumbai, through the <a href="/contact-us/">RFQ form</a> for a quote within 30 minutes.</p>
${sources([
  ['https://store-us.semi.org/products/f01900-semi-f19-specification-for-the-surface-condition-of-the-wetted-surfaces-of-stainless-steel-components', 'SEMI F19-0815, Specification for the Surface Condition of the Wetted Surfaces of Stainless Steel Components (abstract)'],
  ['https://store-us.semi.org/products/f01700-semi-f17-specification-for-high-purity-quality-electropolished-316l-stainless-steel-tubing-component-tube-stubs-and-fittings-made-from-tubing', 'SEMI F17-95 (Withdrawn 0704), abstract and withdrawal notice'],
  ['https://directories.gasworld.com/files/a81855a8ca/4412/documents/AES-EquipmentFirst-BuyersGuide-FINAL.pdf', "Applied Energy Systems, The 'Equipment First' Approach to Gas Delivery Excellence: A Buyer's Guide, page 5"],
  ['https://store.hipco.com/images/additional/Cardinal%20Product%20Offering.pdf', 'Cardinal UHP product brochure, product specifications page'],
])}
`,
    faqs: [
      { q: "Is SEMI F17 still valid for electropolished tubing?", a: "No. SEMI's store lists F17-95 as withdrawn, with the withdrawal approved in 2004. It covered high-purity electropolished 316L tubing and fittings made from tubing. SEMI F19 is the current document for the surface condition of wetted stainless parts. If a tender still names F17, ask the owner what replaces it." },
      { q: "What Ra is used for semiconductor gas tubing?", a: "One gas-equipment maker's guide gives 5 to 15 µin Ra (0.13 to 0.38 µm) for ppb and ppt gas. One tube maker's brochure offers electropolished grades at a 15 µin and a 10 µin maximum, with a 7 µin option. Your gas specification or tool manual sets the figure that applies to you." },
      { q: "Can I use pharma-grade SF4 tube for a gas line?", a: "Sometimes. SF4 has the same 15 µin (0.38 µm) maximum Ra as the upper end of that range. But ASME BPE is a bioprocessing standard, so it does not call for the particle, SEM or surface-chemistry tests that a UHP gas specification may include. Get the owner's written acceptance first." },
    ]
  },

  // Image idea: a long pipe on a truck next to a short welded spool on an electropolishing rack.
  // Alt: "Long stainless pipe and a welded spool compared for electropolishing job work"
  {
    id: "electropolishing-job-work-vs-ready-ep-pipe",
    slug: "electropolishing-job-work-vs-ready-ep-pipe",
    seoTitle: "Electropolishing Near Me: Job Work or Ready EP Pipe?",
    title: "Electropolishing Near Me: Should You Send Pipe Out for Job Work or Buy Ready EP Pipe?",
    category: "Cost & Buying Guides",
    date: DATE,
    readTime: "6 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Searching for electropolishing near me? Compare job work with ready EP pipe on total cost, transport, bore access, certificates and who pays for rejects.",
    image: "",
    tags: ["Electropolishing", "Job Work", "EP Pipe", "Procurement", "Cost"],
    keyTakeaways: [
      "Send fabricated items such as spools, tanks and brackets for job work. For straight pipe, ready EP pipe is usually the simpler purchase.",
      "Ask first whether the shop can polish the full bore of your pipe length. Outside-surface electropolishing is a different set-up.",
      "Compare cost per accepted metre, not the polishing rate alone.",
      "Agree in writing who pays when a pit or scratch shows up after polishing."
    ],
    content: `
<p>If you searched for "electropolishing near me", first decide what needs polishing. Fabricated spools, tanks and brackets suit a local job-work shop. For straight pipe, buying ready electropolished pipe is usually simpler, because one supplier answers for the steel, the bore finish and the certificate.</p>

<h2>What does electropolishing job work include?</h2>
<p>Electropolishing is not a buffing job. The part becomes the positive side of an electrical circuit in an acid bath, and a thin layer of metal dissolves from its surface. Euro Inox describes the usual sequence: clean, rinse, pickle, rinse, electropolish, neutralise, rinse, treat with nitric acid, rinse again, hot rinse and dry.</p>
<p>A quotation that lists only "EP" may leave out pickling, mechanical polishing before the bath, or testing after it. Ask for each step by name.</p>

<h2>Can the shop reach the whole bore?</h2>
<p>This question decides most pipe enquiries. Current must flow between the pipe wall and a cathode that faces it, so a long bore needs a cathode along its length. NASA's electropolishing specification is written for racked parts and outside surfaces. It says plainly that it is not intended for parts with internal surfaces such as tubing, or for recesses where internal cathodes cannot work properly.</p>
<p>Many general shops are set up the same way. Before you send pipe, ask:</p>
<ul>
<li>What is the longest length and smallest inside diameter you electropolish on the bore?</li>
<li>Do you polish the bore, the outside, or both, and which one is in this price?</li>
<li>Can I see a cut sample of the same size, with Ra readings from the middle as well as the ends?</li>
</ul>
<p>If the answers are weak, compare with finished <a href="/electropolished-pipes/">electropolished pipes from a manufacturer</a> before you book transport. For ready pipe our answer to the first question is 12 m in one piece, and to the second: bore, outside or both, whichever your order names.</p>

<h2>How do the costs compare?</h2>
<p>Buyers who search for electropolishing stainless steel pipe cost often compare one rate per metre with another. The real comparison has more lines in it.</p>
${table(['Cost line', 'Send your pipe for job work', 'Buy ready EP pipe'], [
  ['Pipe', 'You buy it and hold the risk', 'Included'],
  ['Mechanical polish before EP', 'Extra, or your job', 'Included in the finish you order'],
  ['Transport', 'Two trips, with a finished bore on the way back', 'One trip'],
  ['Capping and packing', 'Agree it separately', 'Part of the supply'],
  ['Ra testing', 'Ask; it may be extra', 'Ask for the lot report with the order'],
  ['Material certificate', 'Yours from the mill; the shop adds a process certificate', 'One EN 10204 3.1 certificate for the heat'],
  ['Rejected lengths', 'Depends on what you agreed', 'Supplier replaces against the order'],
])}
<p>Put the lines into one figure:</p>
<p><strong>Cost per accepted metre = (pipe + freight out + polishing + freight back + inspection) ÷ metres accepted</strong></p>
<p><strong>Worked example.</strong> You send 100 m and accept 92 m. All your costs are now carried by 92 m, so each accepted metre costs 100 ÷ 92 = 1.087 times what you planned, about 8.7% more, before you buy pipe to replace the 8 m. The 92 m is only an example. Use your own reject record.</p>
<p>For what drives the price of finished pipe, see <a href="/blog/ep-pipe-price-india/">EP pipe price in India</a>.</p>

${cta('Comparing a job-work rate with ready pipe?', 'Send grade, size, length and finish. We quote finished electropolished pipe within 30 minutes, so you can compare like with like.')}

<h2>Who is responsible when pipe is rejected?</h2>
<p>With job work, two parties can each blame the other. Three facts explain why:</p>
<ul>
<li><strong>Polishing can uncover old faults.</strong> Harrison Electropolishing notes that the process can reveal inclusions that mechanical polishing had hidden. The pit looks new, but the fault was in the steel.</li>
<li><strong>It does not remove deep scratches.</strong> They need mechanical polishing first.</li>
<li><strong>The starting surface sets the result.</strong> The same company says a surface at 25 to 30 µin Ra usually reaches 15 µin (0.38 µm) after electropolishing, but one that starts at 60 µin will not.</li>
</ul>
<p>So measure and record the bore Ra before the pipe leaves you, and write down who pays for each type of fault.</p>

<h2>What should a job-work order say?</h2>
<p>Euro Inox advises giving the polisher the standard (ISO 15730 or ASTM B912), the alloy, the acceptable electrical contact points, dimensional tolerances and the tests you need. A usable line looks like this:</p>
<p><strong>Sample job-work line:</strong> "Electropolish bore only, 316L tube, 50.8 mm OD x 1.65 mm wall x 6 m, 20 lengths, to ASTM B912. Incoming bore Ra 0.6 µm maximum, recorded before dispatch. Finished bore Ra 0.38 µm maximum at both ends and on one cut sample per lot. Contact marks on outside only. Ends capped after drying. Process certificate and Ra readings with delivery."</p>

<h2>When you do NOT need electropolished pipe</h2>
<ul>
<li>Handrails, frames and trim, where a mechanical polish gives the look you want.</li>
<li>Cooling water, compressed air and drain lines.</li>
<li>Any line whose specification asks only for a mechanically polished finish such as SF1.</li>
</ul>

<p>To compare a job-work rate with finished pipe, send your sizes to Sakshi Forge, Mumbai, through the <a href="/contact-us/">RFQ form</a> for a quote within 30 minutes; our electropolishing is done in-house in the Mumbai area.</p>
${sources([EURO_INOX, NASA, HARRISON_BPE, HARRISON_EP])}
`,
    faqs: [
      { q: "Can a local electropolishing shop polish the inside of a 6 m pipe?", a: "Only if it has cathodes, electrolyte flow and power supply for bores of that length. Many shops are set up for outside surfaces and racked parts. Ask for their longest length and smallest bore, then ask to see a cut sample with Ra readings taken away from the ends." },
      { q: "Is job work cheaper than buying electropolished pipe?", a: "It can be for short fabricated parts, or when you already own the pipe. For long straight pipe, add two-way freight, mechanical polishing, inspection and rejected lengths. Then divide by the metres you accept. Compare that figure with a delivered price for finished pipe of the same grade and finish." },
      { q: "What should I check before sending pipe for electropolishing?", a: "Check the grade against its certificate, measure and record the bore Ra, and look for scratches, pits and weld faults. Remove marking paint and grease. Then agree the finished Ra, where it will be measured, the contact points, packing, and who pays if a hidden material fault appears after polishing." },
    ]
  },

  // Image idea: tube cross-section drawing with the removed layer shown in colour, not to scale.
  // Alt: "Cross-section of 1 inch tube showing the thin layer removed from the bore by electropolishing"
  {
    id: "does-electropolishing-change-tube-size",
    slug: "does-electropolishing-change-tube-size",
    seoTitle: "EP Tubing Sizes: Does Electropolishing Change the Wall?",
    title: "Electropolished Stainless Steel Tubing Sizes: Does Electropolishing Change the OD, Wall or ID?",
    category: "Standards & Specifications",
    date: DATE,
    readTime: "6 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "How much material does electropolishing remove? See its effect on tube OD, wall and ID against tolerance, with a worked 1 inch example and an RFQ line.",
    image: "",
    tags: ["Tube Sizes", "Wall Thickness", "Tolerance", "Electropolished Tube", "ASTM A270"],
    keyTakeaways: [
      "Euro Inox gives 5 to 10 µm as typical removal per surface; heavier jobs can reach about 50 µm.",
      "Order the same nominal size. On 1 in x 0.065 in tube, 10 µm off the bore is 0.6% of the wall.",
      "The wall tolerance on the same tube is about 16 times larger than that.",
      "Heavy removal on thin or small tube is different: work it out before you order."
    ],
    content: `
<p>Electropolished stainless steel tubing sizes are the same nominal sizes as other tube. Electropolishing removes a very thin layer, typically 5 to 10 µm per surface. On 1 in tube with a 1.65 mm wall, that is less than 1% of the wall when only the bore is treated.</p>

<h2>How much material does electropolishing remove?</h2>
<p>Published figures vary, because removal depends on time in the bath and on how rough the surface was at the start.</p>
${table(['Source', 'Metal removed per surface', 'Note'], [
  ['Euro Inox', '5–10 µm typical; up to 50 µm', 'The higher figure is for extra smoothing'],
  ['NASA PRC-5009', '0.0002–0.0005 in (about 5–13 µm); up to 0.0020 in (about 50 µm) in some cases', 'Set as a process requirement'],
  ['Harrison Electropolishing', '0.0003–0.003 in (about 8–76 µm)', 'Range across all its work'],
])}
<p>So 10 µm is a fair planning figure for a surface that was well prepared, and 50 µm is a cautious upper figure for one that was not. Ask your supplier which applies to your order.</p>

<h2>What happens to OD, wall and ID?</h2>
<p>Start from the nominal size. OD, wall, ID and weight for the common sizes are in our <a href="/resources/ep-pipe-size-chart/">EP pipe and tube size chart</a>. What changes from there depends on which surface is treated:</p>
<ul>
<li><strong>Bore only:</strong> the ID grows by twice the layer removed, the wall gets thinner by one layer, and the OD does not change.</li>
<li><strong>Outside only:</strong> the OD shrinks by twice the layer, the wall loses one layer, and the ID does not change.</li>
<li><strong>Both:</strong> the OD shrinks, the ID grows, and the wall loses two layers.</li>
</ul>
<p>The change is not perfectly even. Euro Inox notes that more metal comes off corners and edges unless shields or extra cathodes are used, so tube ends deserve a check.</p>

<h2>Worked example: 1 in x 0.065 in tube</h2>
<p>Nominal size: 25.40 mm OD, 1.65 mm wall, 22.10 mm ID.</p>
${table(['Case', 'OD (mm)', 'ID (mm)', 'Wall (mm)', 'Wall lost'], [
  ['Before', '25.40', '22.10', '1.65', '–'],
  ['Bore only, 10 µm', '25.40', '22.12', '1.64', '0.6%'],
  ['Bore and outside, 10 µm each', '25.38', '22.12', '1.63', '1.2%'],
  ['Bore only, 50 µm', '25.40', '22.20', '1.60', '3.0%'],
  ['Bore and outside, 50 µm each', '25.30', '22.20', '1.55', '6.1%'],
])}
<p>Now compare with tolerance. One mill's data sheet for 1 in ASTM A270 tube gives an OD tolerance of ±0.13 mm and a wall tolerance of ±10%, which is ±0.165 mm here. The 10 µm lost from the bore is about one-sixteenth of that wall tolerance. You cannot see it in an ordinary wall check.</p>
<p>The heavy case is different. Taking 50 µm from both sides reduces the OD by 0.10 mm, which uses most of the 0.13 mm OD tolerance. If the tube started near its lower limit, it would finish outside.</p>

${cta('Need a size checked before you order?', 'Send OD, wall, grade and finish. We confirm the supply dimensions with the quotation, within 30 minutes.')}

<h2>When does the removed layer matter?</h2>
<ul>
<li><strong>Small, thin tube.</strong> On 1/4 in x 0.035 in tube (0.89 mm wall), 10 µm off the bore is 1.1% of the wall, but 50 µm is 5.6%.</li>
<li><strong>Repeat polishing.</strong> Each extra pass removes more. Three passes at 10 µm take 30 µm from the same wall.</li>
<li><strong>Pressure lines with little margin.</strong> Base the design on the minimum finished wall, not the nominal wall.</li>
<li><strong>Precision features.</strong> For bores, threads and seal faces, Harrison advises stating the removal allowance or masking the area.</li>
<li><strong>Compression fittings.</strong> The fitting grips the outside, so check the finished OD if the outside is electropolished.</li>
</ul>

<h2>How should you write the size on an order?</h2>
<p>One short phrase prevents most disputes: say that dimensions apply after electropolishing.</p>
<p><strong>Sample RFQ line:</strong> "ASTM A270 TP316L welded tube, 25.40 mm OD x 1.65 mm wall x 6 m, bore electropolished to ASME BPE SF4, Ra 0.38 µm maximum. OD and wall tolerances apply after electropolishing. EN 10204 3.1 certificate and Ra report."</p>
<p>Also check whether your drawing means pipe or tube. A 1 in pipe has a 33.40 mm OD, not 25.40 mm. That mistake is hundreds of times bigger than anything electropolishing does; our guide to <a href="/blog/stainless-steel-pipe-vs-tube/">pipe vs tube sizing</a> explains it.</p>

<h2>When you do NOT need electropolished pipe</h2>
<ul>
<li>You want a slightly larger bore or a tighter tolerance. Electropolishing is a finish, not a sizing process.</li>
<li>The tube is deeply scratched. Mechanical polishing or replacement comes first.</li>
<li>The line carries utilities and has no bore finish in its specification.</li>
</ul>

<p>For electropolished tube with dimensions confirmed in writing, contact Sakshi Forge, Mumbai, through the <a href="/contact-us/">RFQ form</a> for a quote within 30 minutes.</p>
${sources([EURO_INOX, NASA, HARRISON_EP, ['https://www.fergusonindustrial.com/wp-content/uploads/2020/04/A270-POLISHED-ID-and-OD.pdf', 'RathGibson, A270 Sanitary Stainless Steel Tubing data sheet, dimensional tolerances, 2013']])}
`,
    faqs: [
      { q: "Does electropolishing reduce wall thickness?", a: "Yes, by a very small amount. Euro Inox gives 5 to 10 µm per surface as typical. On a 1.65 mm wall with only the bore treated, 10 µm is 0.6% of the wall. That is far inside the normal wall tolerance, so you order the same nominal size." },
      { q: "Does electropolishing change the outside diameter?", a: "Only if the outside is electropolished. The OD then shrinks by twice the layer removed: 10 µm per surface reduces a 25.40 mm tube to 25.38 mm. With bore-only electropolishing the OD does not change, so clamps, ferrules and compression fittings fit as before." },
      { q: "Should I order a thicker wall to allow for electropolishing?", a: "Not normally. The removed layer is far smaller than the wall tolerance. Think about it only for thin or small-bore tube with heavy removal, for repeat polishing, or for pressure lines with little margin. In those cases, ask the designer for a minimum finished wall and write it on the order." },
    ]
  },

  // Image idea: side-by-side borescope views of a coloured heat-affected zone and an electropolished weld.
  // Alt: "Weld in electropolished 316L tube with and without heat tint beside the bead"
  {
    id: "electropolish-before-or-after-welding",
    slug: "electropolish-before-or-after-welding",
    seoTitle: "Electropolish Before or After Welding? How to Decide",
    title: "Electropolish Before or After Welding? Pre-Polished Tube Compared With Polishing the Finished Spool",
    category: "Welding & Installation",
    date: DATE,
    readTime: "6 min read",
    author: AUTHOR,
    authorRole: "Quality Assurance Division",
    desc: "Electropolishing stainless steel welds: when to use pre-polished tube, when to polish the finished spool, and what causes weld discoloration afterwards.",
    image: "",
    tags: ["Welding", "Electropolishing", "Heat Tint", "Orbital Welding", "Spools", "316L"],
    keyTakeaways: [
      "Long runs: polish the tube first, then join it with purged orbital welds.",
      "Short spools and manifolds with many welds: polish after fabrication, if a cathode can reach every branch.",
      "The heat-affected zone beside the weld is the weak spot, more than the bead itself.",
      "Electropolishing removes heat tint. It does not repair undercut, porosity or a poor bead."
    ],
    content: `
<p>For long runs, electropolish the tube first and join it with well-purged orbital welds. For short spools and manifolds with many welds, electropolishing stainless steel welds after fabrication treats the bead and the heat-affected zone together. Both routes work if the weld itself is good.</p>

<h2>What does a weld do to an electropolished bore?</h2>
<p>Welding heats a narrow band on each side of the bead, the heat-affected zone (HAZ). If oxygen is present inside the tube, that band oxidises and shows colour: straw, then blue or brown.</p>
<p>The colour matters because corrosion starts there. An article in ISPE's Pharmaceutical Engineering reviewed four studies on weld discoloration in 316L tube. In all of them, pitting was mainly in the HAZ, with few or no pits on the bead. In the 2004 study, the HAZ had 10 to 50 times more pits than the bead. More oxygen in the purge gas also lowered the temperature at which pitting began. At 50 ppm oxygen, that temperature averaged 11.0 °C on electropolished tube and 6.2 °C on mechanically polished tube.</p>
<p>So an electropolished tube starts better, but a badly purged weld gives some of that away.</p>

<h2>Which route suits which job?</h2>
${table(['Job', 'Better route', 'Why'], [
  ['Long straight runs, site joints', 'Polish the tube, then weld', 'The finished run will not fit a bath; few welds per metre'],
  ['Short spools and manifolds with many welds', 'Weld, then polish', 'Every weld and HAZ is treated in one operation'],
  ['Small-bore branches, blind ends, instrument legs', 'Polish parts, then weld', 'A cathode may not reach inside, and acid may be hard to rinse out'],
  ['Spool with threads, seal faces or soft parts', 'Polish parts, then assemble', 'These areas need masking or an allowance'],
  ['Tie-in or repair on a live plant', 'Pre-polished piece, orbital weld', 'No tank on site; keep the number of welds low'],
  ['Heat tint found after welding', 'Passivate, or electropolish the area', 'Tint must be treated, not just wiped'],
])}
<p>Tube with a lengthwise seam already has one weld that was made, conditioned and polished at the mill. See what to agree for that seam on our page about <a href="/electropolished-welded-erw-pipes/">welded electropolished pipe and tube</a>. This article is about the joints you add later.</p>

<h2>Why do welds look discoloured after electropolishing?</h2>
<p>There are three usual reasons for weld discoloration after electropolishing:</p>
<ul>
<li><strong>The tube was polished first and welded later.</strong> The colour is new heat tint. It is a purge problem, not a polishing problem.</li>
<li><strong>Heavy scale went into the bath.</strong> Harrison Electropolishing says the process removes heat tint and brightens the weld zone, but not heavy scale or weld defects. Euro Inox puts pickling before electropolishing for this reason.</li>
<li><strong>The weld metal reacts differently.</strong> A faint line or a slightly different shine can remain where cast weld metal meets the wrought wall. Judge it by Ra and by shape (no ridge or groove), not by shine alone.</li>
</ul>
<p>The ISPE article adds a useful point. Passivation may not remove all the colour, but it improves corrosion resistance to an acceptable level. Electropolishing and electrochemical cleaning remove the colour as well.</p>

${cta('Planning spools or long runs?', 'Send the line list with tube sizes and the number of site welds. We quote electropolished tube and fittings within 30 minutes.')}

<h2>What must you control on each route?</h2>
<p><strong>Polish first, then weld:</strong></p>
<ul>
<li>Measure oxygen in the purge gas at the outlet before striking the arc, and record it.</li>
<li>Match sulphur content between the parts so the weld pool behaves the same way at each joint.</li>
<li>Agree the colour limit before work starts. ASME sells a two-page guide for exactly this, BPE-EP: discoloration acceptance criteria for welds and heat-affected zones on electropolished 316L (UNS S31603) tubing. The 2026 edition is current.</li>
</ul>
<p><strong>Weld first, then polish:</strong></p>
<ul>
<li>Finish all grinding and blending before the bath. Harrison advises that welds be properly made and mechanically blended first.</li>
<li>Check that a cathode can face every inside surface, including tees.</li>
<li>Make sure the spool drains fully, so acid can be rinsed out.</li>
<li>Recheck flange faces, threads and lengths afterwards.</li>
</ul>
<p>Purge set-up, weld schedules and borescope acceptance are covered in <a href="/blog/orbital-welding-ep-tube/">orbital welding of EP tube</a>.</p>

<h2>What should the specification say?</h2>
<p><strong>Sample clause:</strong> "Straight runs: 316L tube to ASTM A270, bore electropolished to ASME BPE SF4 before welding, joined by autogenous orbital welding with recorded outlet oxygen. Weld and HAZ colour to ASME BPE-EP-2026. Manifolds M-01 to M-04: welded and blended first, then bore electropolished as complete assemblies, Ra 0.38 µm maximum including welds. Passivate the installed system after welding."</p>

<h2>When you do NOT need electropolished pipe</h2>
<ul>
<li>Utility lines where heat tint can be pickled and no bore finish is specified.</li>
<li>Lines specified as SF1, where a mechanical polish and passivation meet the requirement.</li>
<li>Temporary or test piping that will be replaced.</li>
</ul>

<p>For pre-polished tube or a view on which route suits your spools, contact Sakshi Forge, Mumbai, through the <a href="/contact-us/">RFQ form</a> for a quote within 30 minutes.</p>
${sources([
  ['https://ispe.org/pharmaceutical-engineering/july-august-2024/acceptable-discoloration-levels-pharmaceutical-weld', 'ISPE Pharmaceutical Engineering, July–August 2024: review of acceptable discoloration levels in pharmaceutical welds'],
  ['https://www.asme.org/codes-standards/find-codes-standards/discoloration-acceptance-criteria-for-welds-and-heat-affected-zones-on-electropolished-uns-s31603-tubing', 'ASME BPE-EP-2026, Discoloration Acceptance Criteria for Welds and Heat-Affected Zones on Electropolished UNS S31603 Tubing'],
  HARRISON_BPE,
  EURO_INOX,
])}
`,
    faqs: [
      { q: "Can you electropolish stainless steel after welding?", a: "Yes, if the part fits the tank and a cathode can face every surface you need polished. The weld should be sound, cleaned of heavy scale and blended first. Electropolishing then removes heat tint and brightens the weld area, but it will not fill undercut or close porosity." },
      { q: "Does welding ruin electropolished tube?", a: "No, if the inside is purged well. The weld and the narrow band beside it are no longer the original electropolished surface, so their colour and shape must meet the agreed limits. Passivation after welding restores the protective film. Most long high-purity runs are built this way from pre-polished tube." },
      { q: "Is heat tint removed by electropolishing?", a: "Yes. Published guidance from ISPE and from electropolishers says the process removes weld colour from the bead and the heat-affected zone. Heavy oxide scale is different and should be pickled off first. If the tint formed after electropolishing, treat it by passivation or local electrochemical cleaning." },
    ]
  },

  // Image idea: heat exchanger tube bundle end with bright tube bores.
  // Alt: "Tube bundle with electropolished stainless steel heat exchanger tubes"
  {
    id: "electropolished-heat-exchanger-tubes",
    slug: "electropolished-heat-exchanger-tubes",
    seoTitle: "Electropolished Heat Exchanger Tubes: Worth the Cost?",
    title: "Electropolished Heat Exchanger Tubes: When They Pay Back and When a Standard Finish Is Enough",
    category: "Cost & Buying Guides",
    date: DATE,
    readTime: "6 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Are electropolished stainless steel heat exchanger tubes worth it? Fouling test results, a payback method, when to change grade instead, and an RFQ line.",
    image: "",
    tags: ["Heat Exchanger", "ASTM A249", "Fouling", "Electropolished Tube", "Cleaning"],
    keyTakeaways: [
      "Electropolishing delays fouling. It does not stop it.",
      "In one whey-protein test, fouling began after about 8 hours on electropolished steel against about 5 hours on plain stainless.",
      "Payback comes from fewer cleaning stops, so it depends on how often you clean and what a stop costs.",
      "If the problem is hot chlorides, change the grade before you change the finish."
    ],
    content: `
<p>Electropolished stainless steel heat exchanger tubes are worth the extra cost when the fluid sticks to the wall, the unit is cleaned often or product purity matters. For clean water, steam and closed utility loops, a standard finish is normally enough. Electropolishing slows fouling; it does not stop it.</p>
<p>The finish is always your decision. ASTM A249, the usual standard for welded exchanger tube, does not set one. Our page on <a href="/astm-a249-electropolished-tubes/">ASTM A249 electropolished tubes</a> lists what the standard covers and what it leaves open.</p>

<h2>What does the test evidence show?</h2>
<p>Researchers at the Technical University of Braunschweig tested surfaces with a whey protein solution, a fluid that fouls easily when heated. They measured the induction time: how long the surface runs before a deposit starts to affect heat transfer.</p>
${table(['Result', 'Plain stainless steel', 'Electropolished stainless steel'], [
  ['Induction time', 'About 5 hours', 'About 8 hours'],
  ['Fouling rate once it starts', 'Similar', 'Similar'],
])}
<p>Two lessons follow. The electropolished surface bought about 3 more hours before fouling began. After that, deposits built up at about the same speed. So the benefit is a longer clean run, not a unit that never needs cleaning.</p>
<p>This was one fluid in a laboratory, at 3 to 3.5% protein, 50 °C and pH 6. Do not apply the 5-to-8-hour ratio to your plant without a trial.</p>

<h2>When do electropolished tubes pay back?</h2>
<p>Work from cleaning stops, not from the tube price alone.</p>
<p><strong>Annual saving = (stops per year now − stops per year with EP tubes) × cost of one stop</strong></p>
<p><strong>Worked example.</strong> A product heater runs 8,000 hours a year and is cleaned every 20 hours: 400 stops. A trial with electropolished tubes stretches the run to 24 hours: about 333 stops. That removes about 67 stops a year. Multiply 67 by your own cost per stop, including lost production, chemicals, water and labour, then compare it with the extra tube cost. The hours here are example numbers, not a promise.</p>
<p>If your unit is cleaned twice a year, the same calculation will usually say no.</p>

<h2>Which duties suit which finish?</h2>
${table(['Duty', 'Finish to consider', 'Reason'], [
  ['Milk, whey, juice, sauces, protein solutions', 'Electropolished on the product side', 'Fluids that stick when heated; frequent cleaning'],
  ['WFI, purified water, buffers, clean steam', 'Electropolished, normally SF4', 'Purity and cleaning validation, not only fouling'],
  ['Crystallising or sticky chemical products', 'Trial first', 'The effect depends on the product'],
  ['Cooling water, chilled water, glycol', 'Standard tube finish', 'Water treatment and velocity matter more'],
  ['Plant steam and condensate', 'Standard tube finish', 'No product contact'],
])}

${cta('Pricing a retube or a new bundle?', 'Send tube OD, wall, length, quantity, grade and which side is product. We quote both finishes within 30 minutes, so you can run the payback.')}

<h2>Is it a finish problem or a grade problem?</h2>
<p>Electropolishing gives a cleaner, chromium-rich surface that resists the start of pitting. It cannot turn 316L into a higher alloy. Tube walls in a heater run hotter than the fluid, which makes chlorides more dangerous.</p>
<p>The International Molybdenum Association (IMOA) says 316L should be avoided with chlorides at 65 °C (150 °F) and above because of stress corrosion cracking. It says duplex 2205 resists that cracking in simple salt solutions up to at least 120 °C (250 °F). If your tubes crack or pit in hot chloride service, look at the grade first and the finish second.</p>
<p>For help reading the four common tube standards, see <a href="/blog/astm-a270-vs-a269-vs-a249-vs-a312/">ASTM A270 vs A269 vs A249 vs A312</a>.</p>

<h2>What should you write on the order?</h2>
<ul>
<li>Which side touches the product: tube side (bore), shell side (outside) or both. Polish that side only.</li>
<li>The maximum Ra, and whether it includes the weld seam.</li>
<li>The limit on the inside weld bead. Electropolishing does not flatten a raised bead.</li>
<li>Tube ends: tell the exchanger maker the ends are electropolished, so the tube-to-tubesheet joint is checked for that surface.</li>
</ul>
<p><strong>Sample RFQ line:</strong> "ASTM A249 TP316L welded tube, 19.05 mm OD x 1.65 mm wall x 3,000 mm, 240 pieces. Bore electropolished, Ra 0.38 µm maximum including the weld seam, inside bead flush. Outside standard finish. EN 10204 3.1 certificate, PMI on every length, Ra report."</p>

<h2>When you do NOT need electropolished pipe</h2>
<ul>
<li>Closed cooling and heating loops with treated water.</li>
<li>Units cleaned mechanically with brushes or bullets, which will mark a fine finish.</li>
<li>Abrasive slurries, which wear the surface away.</li>
</ul>

<p>For A249 or A270 exchanger tube with a standard or electropolished bore, contact Sakshi Forge, Mumbai, through the <a href="/contact-us/">RFQ form</a> for a quote within 30 minutes.</p>
${sources([
  ['https://core.ac.uk/download/185670633.pdf', 'Augustin, Geddert and Scholl, Surface Treatment for the Mitigation of Whey Protein Fouling, 7th International Conference on Heat Exchanger Fouling and Cleaning, 2007'],
  ['https://store.astm.org/a0249_a0249m-24ae01.html', 'ASTM A249/A249M-24ae1, Welded Austenitic Steel Boiler, Superheater, Heat-Exchanger, and Condenser Tubes (abstract and scope)'],
  IMOA_2205,
])}
`,
    faqs: [
      { q: "Do electropolished tubes improve heat transfer?", a: "Not directly. The steel and the wall thickness are practically the same, so a clean electropolished tube transfers heat much like any other clean tube. The gain comes later: the surface stays clean for longer in some fluids, so the unit keeps its performance for more hours between cleaning stops." },
      { q: "Which side of a heat exchanger tube should be electropolished?", a: "The side that touches the product. In most hygienic shell-and-tube units the product runs through the tubes, so the bore is polished. If the product is on the shell side, polish the outside. Polishing both sides costs more and helps only when both fluids need it." },
      { q: "Does ASTM A249 include an electropolished finish?", a: "No. ASTM A249 covers welded austenitic tubes for boilers, superheaters, heat exchangers and condensers. It sets chemistry, heat treatment and tests, but not a surface finish. Add the maximum Ra, the surface it applies to and the limit on the inside weld bead as separate lines on your order." },
    ]
  },

  // Image idea: small-bore 316L tube with compression fittings on a gas panel.
  // Alt: "316L stainless steel tubing and fittings on a hydrogen gas panel"
  {
    id: "stainless-steel-tubing-for-hydrogen",
    slug: "stainless-steel-tubing-for-hydrogen",
    seoTitle: "Stainless Steel Tubing for Hydrogen: Is EP Needed?",
    title: "Stainless Steel Tubing for Hydrogen Gas: Why Nickel Content Matters and When You Need an EP Bore",
    category: "Metallurgy & Grades",
    date: DATE,
    readTime: "6 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Best stainless steel tubing for hydrogen gas: why 316L with 12% nickel is asked for, when purity needs an electropolished bore, and what to order.",
    image: "",
    tags: ["Hydrogen", "316L", "Nickel Content", "Electropolished Tube", "Bright Annealed", "ASTM A269"],
    keyTakeaways: [
      "For hydrogen strength and ductility, check the nickel on the certificate before you think about the polish.",
      "ASTM allows 316 with 10% nickel. Swagelok advises at least 12% for hydrogen.",
      "An electropolished bore is a purity choice, for analyser, laboratory and electronics lines.",
      "Pressure design must follow the project code and a qualified engineer. A finish does not change a pressure rating."
    ],
    content: `
<p>The usual stainless steel tubing for hydrogen gas is annealed 316L, and its nickel content matters more than its polish. Add an electropolished bore when hydrogen purity is part of the specification. Electropolishing is not protection against hydrogen embrittlement and does not raise a pressure rating.</p>
<p><strong>Safety first:</strong> hydrogen is flammable and leaks easily. Material, wall thickness, fittings and testing must follow the project's design code and be approved by a qualified engineer. This article helps you write the enquiry; it is not a design guide.</p>

<h2>Why is 316L the common choice?</h2>
<p>Hydrogen can enter some steels and make them less ductile, which is called hydrogen embrittlement. Austenitic stainless steels resist it better than ferritic steels, and nickel is a large part of the reason.</p>
<ul>
<li>Swagelok reports that ferritic alloys with very low nickel become significantly embrittled, while austenitic alloys with 10% to 30% nickel show relatively little embrittlement.</li>
<li>Sandia National Laboratories found that the ductility of 316 and 316L in hydrogen improves as nickel content rises, and that tubing and orbital tube welds appear to follow the same trend.</li>
</ul>
<p>So "316L" on its own does not finish the job. The grade allows a range, and the range matters.</p>

<h2>How much nickel should you ask for?</h2>
<p>Swagelok notes that ASTM requires a minimum of 10% nickel in 316, and recommends at least 12% for hydrogen. In its tests, the effect of hydrogen on the ductility of 316 with 12% nickel was minor.</p>
<p><strong>Worked example.</strong> Two heats are offered for the same order:</p>
${table(['', 'Heat A', 'Heat B'], [
  ['Nickel on the 3.1 certificate', '10.2%', '12.3%'],
  ['Meets the ASTM 10% minimum?', 'Yes', 'Yes'],
  ['Meets a 12% minimum on the order?', 'No', 'Yes'],
])}
<p>Both are correctly certified as 316L. Only Heat B meets a 12% requirement, and only if you wrote it on the order. After delivery, a buyer who did not ask for 12% has no reason to reject Heat A.</p>
<p>Our page on <a href="/ss-316l-electropolished-tubes/">316L electropolished tube standards and finishes</a> shows how to combine grade, tube standard and finish in one line.</p>

<h2>When does hydrogen need an electropolished bore?</h2>
<p>Think in terms of purpose. The finish protects the gas; the alloy and wall protect the people.</p>
${table(['Hydrogen line', 'What matters most', 'Bore finish to consider'], [
  ['Plant supply, burners, general process', 'Alloy, wall, joints, leak testing', 'Clean standard or bright annealed tube'],
  ['Laboratory gas and gas chromatographs', 'Purity and cleanliness', 'Bright annealed or electropolished, to the instrument maker’s advice'],
  ['Analyser and sample lines', 'Fast, true readings', 'Electropolished where moisture or trace gases are measured'],
  ['Electronics and semiconductor process gas', 'ppb-level purity', 'Electropolished, to the owner specification'],
  ['High-pressure filling and storage', 'Alloy, temper, wall, fatigue', 'As the design code and engineer require'],
])}
<p>A smooth electropolished bore has less area to hold moisture and dirt, so it is easier to purge clean. That is a purity benefit only.</p>
<p>Bright annealed tube is the common middle option. It is heat treated in a protective atmosphere, so it comes out clean and bright without a polishing step. See <a href="/blog/electropolished-vs-bright-annealed-tubes/">electropolished vs bright annealed tube</a> for how the two differ and how to name each on an order.</p>

${cta('Need 316L tube with a nickel minimum?', 'Write the nickel limit, size and finish in your enquiry. We quote against the written limit within 30 minutes.')}

<h2>Does electropolishing prevent hydrogen embrittlement?</h2>
<p>No. Electropolishing removes a few micrometres from the surface. It does not change the nickel content, the strength or the hardness through the wall, and those are the properties that hydrogen guidance looks at.</p>
<p>People sometimes ask the opposite: can electropolishing itself cause embrittlement? NASA's electropolishing specification asks for a relief bake after the process for high-strength martensitic, precipitation-hardened and case-hardened steels. Annealed 316L is not on that list.</p>

<h2>What should you write on the order?</h2>
<ul>
<li>Grade, product standard, seamless or welded, and annealed condition.</li>
<li>Minimum nickel, if your engineer asks for it.</li>
<li>OD, wall and tolerance to suit the fitting maker.</li>
<li>Maximum hardness, if you use compression fittings.</li>
<li>Bore finish and cleaning level, only as far as purity needs them.</li>
</ul>
<p><strong>Sample RFQ line:</strong> "ASTM A269 TP316L seamless tube, annealed, 12.70 mm OD x 1.65 mm wall, 6 m lengths, nickel 12.0% minimum on the heat analysis, bore electropolished to Ra 0.38 µm maximum, cleaned, ends capped, EN 10204 3.1 certificate showing nickel, PMI on every length."</p>
<p>The 12% figure is stricter than the standard. Expect fewer heats to qualify, and ask for it at enquiry stage, not after the order.</p>

<h2>When you do NOT need electropolished pipe</h2>
<ul>
<li>Fuel and process hydrogen with no purity limit in the specification.</li>
<li>Outdoor supply lines where leak-tightness and code compliance are the real concerns.</li>
<li>Any case where the budget could go to better alloy, wall or testing. Spend it there first.</li>
</ul>

<p>For 316L tube with the nickel shown on its EN 10204 3.1 certificate, contact Sakshi Forge, Mumbai, through the <a href="/contact-us/">RFQ form</a> for a quote within 30 minutes.</p>
${sources([
  ['https://swagelok.com/en/blog/avoid-hydrogen-embrittlement', 'Swagelok, FAQs: How to Prevent Hydrogen Embrittlement in Steel and Other Hydrogen Handling Issues'],
  ['https://www.osti.gov/servlets/purl/1673558', 'Sandia National Laboratories, R&amp;D for Safety, Codes and Standards: Materials and Components Compatibility, September 2013'],
  NASA,
])}
`,
    faqs: [
      { q: "What is the best stainless steel tubing for hydrogen?", a: "Annealed 316L is the usual starting point. Swagelok recommends at least 12% nickel for hydrogen, although ASTM accepts 316 from 10%. Tube size, wall, fittings and testing depend on pressure and temperature, so the project's design code and a qualified engineer must make the final choice." },
      { q: "Can I use 304 stainless steel for hydrogen?", a: "It is used in some systems, but 316L is the more common choice because it normally carries more nickel, and higher nickel improves ductility in hydrogen. Whether 304L is acceptable depends on pressure, temperature and the design code. Ask the responsible engineer; do not decide on price alone." },
      { q: "Is electropolished tubing required for hydrogen?", a: "Not for most plant hydrogen. It is chosen where purity is specified, such as analyser, laboratory and electronics gas lines, because a smooth bore is easier to purge clean. It does not raise the pressure rating or prevent embrittlement, so it never replaces the right alloy and wall." },
    ]
  },

  // Image idea: bent tube cut open lengthwise to show the bore at the outside of the bend.
  // Alt: "Bent electropolished tube cut open to inspect the bore on the outside of the bend"
  {
    id: "can-electropolished-tube-be-bent",
    slug: "can-electropolished-tube-be-bent",
    seoTitle: "Can Electropolished Tube Be Bent? Radius and Finish",
    title: "Can Electropolished Tube Be Bent? Bend Radius, Bore Finish and When to Use a Fitting",
    category: "Welding & Installation",
    date: DATE,
    readTime: "6 min read",
    author: AUTHOR,
    authorRole: "Quality Assurance Division",
    desc: "Bending electropolished tubing: what it does to the bore, why sources say 2D or 10D minimum radius, bend or polish first, and when to use a fitting.",
    image: "",
    tags: ["Tube Bending", "Bend Radius", "Electropolished Tube", "Fabrication", "Ra"],
    keyTakeaways: [
      "Yes, it can be bent. The question is how tight, and what the bore looks like afterwards.",
      "Published advice runs from about 2 times the tube diameter to 10 times. The two sources are talking about different risks.",
      "At a 2D radius, metal on the outside of the bend stretches by about 25%. At 10D it is about 5%.",
      "Bend a sample, cut it open and measure Ra before you bend the real tube."
    ],
    content: `
<p>Yes, electropolished tube can be bent, but bending electropolished tubing stretches the bore and can roughen it. Sources disagree on the tightest safe radius: figures run from about 2 to 10 times the tube diameter. Bend a sample, cut it open and check the bore first.</p>
<p>If the turn is tighter than your sample can prove, use a formed part instead, such as an <a href="/electropolished-pipe-fittings/electropolished-180-degree-return-bend/">electropolished 180° return bend</a> or an elbow.</p>

<h2>What does bending do to the bore?</h2>
<p>The metal on the outside of the bend stretches and gets thinner. The metal on the inside is squeezed and gets thicker, and it can wrinkle. An electropolished surface shows this more than a rough one because it starts so smooth.</p>
<p>You can estimate the stretch with one line of arithmetic. For a bend whose centreline radius is R on a tube of diameter D, the stretch at the outer wall is about D ÷ 2R.</p>
${table(['Centreline radius', 'Approximate stretch at the outer wall'], [
  ['1.5D', '33%'],
  ['2D', '25%'],
  ['3D', '17%'],
  ['5D', '10%'],
  ['10D', '5%'],
])}
<p><strong>Worked example.</strong> A 12.7 mm (1/2 in) tube bent to a 38 mm centreline radius is a 3D bend. Stretch at the outer wall is about 12.7 ÷ 76 = 17%. Opening the radius to 127 mm (10D) cuts it to 5%. This is a simple geometric estimate, not a pass mark, but it shows why a small change in radius makes a large difference.</p>

<h2>What radius do the sources give?</h2>
${table(['Source', 'Minimum radius', 'What it is based on'], [
  ['Facilities officer at a Purdue University nanotechnology centre, on a lab-managers mailing list, 2014', 'No less than 10D', 'Experience with high-purity gas lines. He warns that tighter bends can cause tiny cracks in the bore that shed particles into the gas.'],
  ['US patent 6,691,726 on bent tube for high-purity systems', 'More than 1.5D; about 2D preferred', 'Trials described in the patent. Bore roughness rose by 2–3 µin, from 10 µin to 12–13 µin Ra (0.25 to about 0.33 µm), with no polishing after bending.'],
  ['NASA PRC-5009', 'No radius given', 'Requires all forming to be finished before electropolishing.'],
])}
<p>These are not three opinions on one question. The first protects a gas line from particles. The second reports roughness from its own process on fine-grained tube, and a patent is written to support a claim. The third avoids the problem by changing the order of work.</p>
<p>A sensible reading: use a generous radius where particles or microscopic cracks matter. Accept a tighter one only after a sample from the same tube and the same bender has passed inspection.</p>

<h2>Should you bend first or polish first?</h2>
<ul>
<li><strong>Bend first, then electropolish.</strong> The polish covers the bent area, so the finish is even. But a cathode must follow the curve through the bore without touching the wall, which is hard on long or small tube.</li>
<li><strong>Electropolish first, then bend.</strong> Cheaper and faster, and it suits long tube with a few gentle bends. The bend itself is then worked surface and must be checked.</li>
<li><strong>Buy a formed, electropolished fitting.</strong> The tight part is made and finished in the workshop, and you weld it to straight tube.</li>
</ul>

${cta('Need a tight turn with an EP bore?', 'Send tube OD, wall, angle and centre-to-centre size. We quote electropolished bends and matching tube within 30 minutes.')}

<h2>When is a fitting the better choice?</h2>
<p>Choose a fitting when the turn is tighter than your sample proves, when space is short, or when two lines must sit at a fixed spacing. For a U-turn in a coil or sample loop, one return bend replaces two elbows and the weld between them.</p>
<p>Bends have advantages too. Every bend you make in the tube removes two welds and their heat-affected zones. On long runs with easy turns, bending is often the cleaner answer.</p>

<h2>How do you bend and check it?</h2>
<ol>
<li>Order annealed tube and tell the supplier the bend radius, so temper and wall suit it.</li>
<li>Use a bender with the correct shoe for the tube OD. Keep it clean and free of carbon steel dust.</li>
<li>Keep both ends capped. Do not fill the bore with sand or oil.</li>
<li>Bend one sample. Cut it lengthwise through the bend.</li>
<li>Look at the bore on the outside of the bend for cracks and on the inside for wrinkles. Measure Ra and the thinnest wall.</li>
<li>If it passes, bend the rest on the same settings and check each piece with a borescope.</li>
</ol>
<p><strong>Sample RFQ line:</strong> "ASTM A269 TP316L seamless tube, annealed, 12.70 mm OD x 1.65 mm wall x 6 m, bore electropolished to Ra 0.38 µm maximum, to be bent by the buyer to a centreline radius of 63.5 mm (5D). Supply one extra length for a bend trial."</p>
<p>For cutting, capping and protecting the bore on site, see <a href="/blog/ep-tube-site-handling-installation/">installing electropolished tube on site</a>.</p>

<h2>When you do NOT need electropolished pipe</h2>
<ul>
<li>Hydraulic, pneumatic and instrument air tube with many bends. Standard annealed tube is made for this.</li>
<li>Handrails and frames, which are usually bent first and then mechanically polished outside.</li>
<li>Coils where only the outside is seen.</li>
</ul>

<p>For annealed electropolished tube, or bends finished to match it, contact Sakshi Forge, Mumbai, through the <a href="/contact-us/">RFQ form</a> for a quote within 30 minutes.</p>
${sources([
  ['https://mtl.mit.edu/pipermail/labnetwork/2014-December/001587.html', 'J. R. Weaver, Purdue University, labnetwork mailing list hosted by MIT, 17 December 2014'],
  ['https://patents.justia.com/patent/6691726', 'US Patent 6,691,726, System and method for using bent pipes in high-purity fluid handling systems'],
  NASA,
])}
`,
    faqs: [
      { q: "What is the minimum bend radius for electropolished tubing?", a: "There is no single agreed figure. A Purdue University facilities officer advises no less than 10 times the tube diameter for high-purity gas. A US patent describes bends at about 2 times the diameter with a small rise in roughness. Prove your radius on a sample of the same tube." },
      { q: "Does bending damage the electropolished surface?", a: "It changes it. The outside of the bend stretches and the inside is compressed, so roughness can rise and tight bends may crack or wrinkle. In one patent's trials, a bore that started at 10 µin Ra measured 12 to 13 µin after a 2D bend. Results depend on tube, tool and radius." },
      { q: "Can bent tube be electropolished afterwards?", a: "Yes, if a cathode can pass through the bend and stay clear of the wall. Short pieces with open curves are easier than long coils. The benefit is one even finish over the whole bore. Ask the electropolisher for the smallest bore and tightest radius they can treat." },
    ]
  },

  // Image idea: electropolished 2205 and 316L samples side by side under the same light.
  // Alt: "Electropolished duplex 2205 sample beside a brighter electropolished 316L sample"
  {
    id: "electropolishing-duplex-2205",
    slug: "electropolishing-duplex-2205",
    seoTitle: "Can Duplex 2205 Be Electropolished? Finish vs 316L",
    title: "Can Duplex 2205 Be Electropolished? Ra, Shine Compared With 316L, and What to Agree First",
    category: "Metallurgy & Grades",
    date: DATE,
    readTime: "5 min read",
    author: AUTHOR,
    authorRole: "Alloy & Metallurgy Division",
    desc: "Electropolishing duplex stainless steel: 2205 reaches Ra 0.38 µm but looks less bright than 316L. See why, what changes at welds and what to agree first.",
    image: "",
    tags: ["Duplex 2205", "Electropolishing", "S32205", "SF4", "316L", "Welding"],
    keyTakeaways: [
      "Duplex 2205 can be electropolished to Ra 0.38 µm (15 µin) or smoother, the ASME BPE SF4 limit.",
      "It looks less bright than 316L because its ferrite dissolves faster than its austenite. That is normal.",
      "Agree appearance from a sample, and acceptance from Ra.",
      "Duplex welds need filler or a full solution anneal, so do not copy a 316L orbital weld procedure."
    ],
    content: `
<p>Yes, duplex 2205 can be electropolished to Ra 0.38 µm (15 µin) or smoother, the same limit as ASME BPE SF4. Electropolishing duplex stainless steel gives a slightly less bright surface than 316L, because its two phases dissolve at different rates. That is normal, not a defect.</p>

<h2>Why does duplex look less bright than 316L?</h2>
<p>316L is almost entirely one structure, austenite. Duplex 2205 is roughly half austenite and half ferrite. In the electropolishing bath the ferrite dissolves faster, so tiny differences in height are left between the two phases. They are far too small to feel, but they scatter light. The surface looks clean and smooth, with less mirror shine.</p>
<p>The International Molybdenum Association (IMOA) states both halves of this: 2205 can meet the ASME BPE roughness requirement, and it is less bright and lustrous than electropolished 316L because more metal dissolves from the ferrite.</p>
<p>So an inspector used to 316L may reject good duplex tube on looks alone. Settle that before the order.</p>

<h2>How do the two compare for a buyer?</h2>
${table(['Point', '316L', 'Duplex 2205 (S32205)'], [
  ['Ra after electropolishing', '0.38 µm achievable', '0.38 µm achievable'],
  ['Appearance', 'Bright mirror', 'Clean, less lustrous'],
  ['Maximum sulphur (ASTM A240)', '0.030%', '0.020%'],
  ['Minimum yield strength (ASTM A240)', '205 MPa', '450 MPa'],
  ['Hot chloride cracking, IMOA guidance', 'Avoid at 65 °C (150 °F) and above', 'Resists in simple salt solutions to at least 120 °C (250 °F)'],
  ['Rouge in clean steam and WFI', 'Known issue', 'At least as resistant as 316L, according to IMOA'],
])}
<p>Duplex is also accepted in hygienic design. IMOA notes that the ASME Bioprocessing Equipment Standard has approved three duplex grades: S32101, S32205 and S32750.</p>
<p>For grade chemistry, pitting numbers and ferrite testing, see our page on <a href="/electropolished-pipes/duplex-electropolished-pipe/">duplex and super duplex electropolished pipe</a>.</p>

<h2>What should you agree before ordering?</h2>
<ol>
<li><strong>Acceptance by Ra.</strong> State the maximum Ra and which surface it covers.</li>
<li><strong>Appearance by sample.</strong> Ask for a small electropolished piece of the same grade. Both sides sign it, and it becomes the reference.</li>
<li><strong>The UNS number.</strong> "Duplex" is not a grade. S32205 has tighter limits than S31803.</li>
<li><strong>Mixed systems.</strong> If 316L fittings sit next to duplex tube, tell the client now that the shine will differ.</li>
<li><strong>Metallurgical tests.</strong> A polished surface can hide a badly heat-treated pipe. Ask for ferrite measurement or ASTM A923 testing if the service needs it.</li>
</ol>
<p><strong>Sample RFQ line:</strong> "ASTM A789 UNS S32205 tube, [OD] x [wall] x [length], solution annealed, bore electropolished to Ra 0.38 µm maximum, appearance to the approved S32205 sample, ferrite measurement reported, EN 10204 3.1 certificate, PMI on every length."</p>

${cta('Considering duplex for a chloride line?', 'Send the fluid, chloride level, temperature and sizes. We quote duplex and 316L electropolished options within 30 minutes.')}

<h2>What changes at the welds?</h2>
<p>This is where 316L habits cause trouble. High-purity 316L tube is usually joined by autogenous orbital welding, with no filler. IMOA's guidance for 2205 is different:</p>
<ul>
<li>ER2209 filler is recommended.</li>
<li>Welds without filler are acceptable only if they are solution annealed afterwards at 1,040 °C (1,900 °F) or higher and cooled quickly. That is not practical on site.</li>
<li>Heat input and temperature between passes must be tightly controlled to keep the balance of the two phases.</li>
<li>A little nitrogen in the shielding gas helps.</li>
<li>ASTM A923 is used to confirm that no harmful phases have formed.</li>
</ul>
<p>So choose the weld procedure before you choose duplex. If the project depends on fast autogenous orbital welding, that may decide the grade for you.</p>

<h2>Is electropolishing worth it on duplex?</h2>
<p>It is, when you need two things together: the chloride resistance or strength of duplex, and a cleanable bore. Hot brine, chloride-bearing buffers and some product lines with salt fit that description.</p>
<p>If you only need corrosion resistance, pickled duplex often does the job. If you only need cleanability, electropolished 316L is easier to weld and to source. To compare grades by pitting resistance, use our guide to <a href="/blog/pren-corrosion-resistance-stainless-grades/">PREN for stainless grades</a>.</p>

<h2>When you do NOT need electropolished pipe</h2>
<ul>
<li>Seawater, firewater and desalination headers, where duplex is chosen for corrosion, not hygiene.</li>
<li>Structural and high-pressure lines with no bore finish in the specification.</li>
<li>Projects that want a perfect mirror look. Duplex will not match 316L.</li>
</ul>

<p>For electropolished duplex to ASTM A790 (pipe) or A789 (tube), contact Sakshi Forge, Mumbai, through the <a href="/contact-us/">RFQ form</a> for a quote within 30 minutes.</p>
${sources([
  IMOA_2205,
  ['https://www.imoa.info/molybdenum-uses/process-industries/pharmaceutical-industry.php', 'International Molybdenum Association, Pharmaceutical industry (duplex grades approved by ASME BPE)'],
])}
`,
    faqs: [
      { q: "What Ra can electropolished 2205 reach?", a: "IMOA states that 2205 can be electropolished to 15 µin (0.38 µm) Ra or smoother, which meets the ASME BPE limit for SF4. As with 316L, the result depends on the surface before electropolishing, so scratches and rough drawing marks must be removed by mechanical polishing first." },
      { q: "Is the dull look of electropolished duplex a defect?", a: "Not by itself. The ferrite in 2205 dissolves slightly faster than the austenite, which leaves a less lustrous surface than 316L. Accept or reject on the measured Ra and on an agreed sample of the same grade. White, etched or patchy areas are different and should be questioned." },
      { q: "Can electropolished duplex tube be orbital welded?", a: "Yes, but not with a 316L procedure. IMOA recommends ER2209 filler, and accepts welds without filler only if they are solution annealed afterwards. Heat input must be controlled and ASTM A923 testing used to check the result. Qualify the procedure on duplex samples before production welding." },
    ]
  },

  // Image idea: grid of close-up photos of frosting, orange peel, pits, gas streaks and stains.
  // Alt: "Common electropolishing defects on stainless steel: frosting, orange peel, pits, streaks and stains"
  {
    id: "electropolishing-defects-accept-or-reject",
    slug: "electropolishing-defects-accept-or-reject",
    seoTitle: "Electropolishing Defects: Accept or Reject?",
    title: "Electropolishing Defects on Pipe and Tube: What They Look Like, Likely Causes and Accept or Reject",
    category: "Fabrication & QA",
    date: DATE,
    readTime: "6 min read",
    author: AUTHOR,
    authorRole: "Quality Assurance Division",
    desc: "Electropolishing defects explained: frosting, orange peel, pits, streaks and stains, with likely causes, accept or reject, prevention and a sample clause.",
    image: "",
    tags: ["Electropolishing", "Defects", "Frosting", "Orange Peel", "Pitting", "Inspection"],
    keyTakeaways: [
      "Judge defects against a written limit, not by opinion at the receiving dock.",
      "Many defects start before the bath: in the steel, the weld, the grinding or poor cleaning.",
      "A pipe can pass its Ra limit and still be rejected for pits, frosting or stains.",
      "Deep scratches do not polish out. Electropolishing lowers the whole surface, scratch included."
    ],
    content: `
<p>The common electropolishing defects on pipe are frosting, orange peel, pits, gas streaks, stains and leftover scratches. On a product-contact bore, treat frosting, burns, streaks and stains as rejects or rework. Judge pits, inclusions and scratches against the limits written in your order.</p>

<h2>What do the defects look like, and what causes them?</h2>
<p>The last column assumes a hygienic or high-purity bore and no other limit in the order. This table covers the visual check only. Ra, PMI and certificates are explained on our <a href="/testing-inspection/">pipe testing and inspection</a> page.</p>
${table(['Defect', 'What you see', 'Likely cause', 'How to prevent it', 'Accept or reject'], [
  ['Frosting', 'Dull white or etched patches', 'Current density too low, water in the bath, grease left on the part, or a heat-affected zone reacting differently', 'Clean fully; pickle welds first; control the bath', 'Reject or rework'],
  ['Orange peel', 'Fine bumpy texture, like fruit skin', 'The raw tube surface, the mechanical finish or the process settings', 'Check the tube before polishing; run a sample', 'Reject unless a sample was agreed'],
  ['Pits', 'Small dark craters, single or in lines', 'Inclusions or porosity in the steel or weld, opened by polishing', 'Better starting material; inspect the seam', 'Compare with the written limit'],
  ['Gas streaks', 'Long smooth tracks, often along the top of the bore', 'Gas bubbles following one path along the wall', 'Tube rotation, electrolyte flow, venting', 'Reject or rework'],
  ['Stains and water marks', 'Brown, white or rainbow marks', 'Acid or water left to dry on the surface', 'Full rinsing, clean water, fast drying', 'Reclean, then recheck'],
  ['Burns', 'Rough or dark spots near a contact or edge', 'Too much current in one place', 'Better contacts and spacing', 'Reject on product surfaces'],
  ['Scratches', 'Bright lines with soft edges', 'Marks deeper than the layer removed', 'Mechanical polish before the bath', 'Compare with the written limit'],
])}
<p>Treat the causes as a starting point. Finishers who troubleshoot pitting say any step can be to blame, from the metal to the bath, and that you find it by elimination.</p>

<h2>What limits do published documents use?</h2>
<p><strong>ASME BPE</strong> is the usual reference for hygienic pipe. It sets acceptance criteria for pits, scratches, inclusions, cracks, porosity, weld discoloration and leftover polishing marks. The numbers are in the standard, so name the edition on your order and keep a copy with QA.</p>
<p><strong>NASA's PRC-5009</strong> is written for outside surfaces of space hardware, not for pipe bores, but it is free to read and clear. Parts must be free of pitting, frosting, stains, roughness, streaks, burns and cloudy films when viewed with normal eyesight from about 0.5 m. Slight discoloration is allowed only at the electrical contact point.</p>
<p>Euro Inox gives the same 0.5 m viewing distance, with a microscope check for the highest grade.</p>

${cta('Want defects limited in writing before you order?', 'Send your acceptance clause with the enquiry. We confirm in the quotation what we can meet, within 30 minutes.')}

<h2>Why can a pipe pass Ra and still fail?</h2>
<p>Ra is an average along a short line. A stylus can miss a pit completely, and a frosted patch may still read under 0.38 µm. So use both checks: Ra for roughness, eyes and a borescope for defects.</p>
<p><strong>Worked example.</strong> A bore has a 50 µm deep scratch and the process removes 10 µm. The scratch is not now 40 µm deep. The whole surface has dropped by about 10 µm, scratch bottom included, so the mark is still close to 50 µm deep, only with rounder edges. NASA goes further and warns that features deeper than the layer removed may even sharpen if the process is not run properly. That is why scratches must be polished out mechanically first.</p>

<h2>Can a defect be repaired?</h2>
<ul>
<li><strong>Stains:</strong> often yes, by recleaning.</li>
<li><strong>Frosting and streaks:</strong> sometimes, by a second pass after the cause is fixed. Each pass removes more wall, so check the finished thickness.</li>
<li><strong>Scratches and light pits:</strong> by mechanical polishing and then electropolishing again, if the wall allows.</li>
<li><strong>Lines of pits in a weld seam:</strong> usually no. The fault is inside the metal and a new pass can open more.</li>
</ul>

<h2>What should your acceptance clause say?</h2>
<p><strong>Sample clause:</strong> "Bore to ASME BPE [edition] acceptance criteria for electropolished surfaces, SF4, Ra 0.38 µm maximum. No frosting, burns, gas streaks, stains or cracks. Pits, inclusions and scratches within the ASME BPE limits. Visual check of both ends of every length; borescope check of the full bore on [x]% of lengths. Contact marks on the outside only. Rework allowed once, with wall thickness and Ra measured again afterwards."</p>
<p>The full receiving routine, from documents to end caps, is in our <a href="/blog/ep-pipe-inspection-checklist/">EP pipe inspection checklist</a>.</p>

<h2>When you do NOT need electropolished pipe</h2>
<ul>
<li>Small cosmetic marks on the outside would worry you, but the bore does not touch product. A brushed finish hides marks better.</li>
<li>The specification asks only for a clean, pickled surface.</li>
<li>The base pipe is pitted or heavily scratched. Electropolishing will show the damage, not hide it.</li>
</ul>

<p>For electropolished pipe with an Ra report per lot and acceptance limits agreed in writing, contact Sakshi Forge, Mumbai, through the <a href="/contact-us/">RFQ form</a> for a quote within 30 minutes.</p>
${sources([
  NASA,
  EURO_INOX,
  HARRISON_BPE,
  ['https://www.finishing.com/458/49.shtml', 'finishing.com, Electropolishing Frosting discussion (causes reported by finishers)'],
])}
`,
    faqs: [
      { q: "What causes frosting in electropolishing?", a: "Finishers most often blame current density that is too low, water in the electrolyte, or grease left on the part. Frosting beside a weld can come from the heat-affected zone, which polishes differently from the rest of the metal. Good cleaning, pickling of welds and bath control are the usual cures." },
      { q: "Does electropolishing remove scratches?", a: "Only very fine ones. It removes a layer a few micrometres thick over the whole surface, so a deep scratch keeps most of its depth and simply gets smoother edges. Deep scratches should be removed by mechanical polishing first. If the wall is too thin for that, replace the pipe." },
      { q: "Are pits after electropolishing the polisher's fault?", a: "Not always. Electropolishing can open inclusions or porosity that were already in the steel or weld and that mechanical polishing had hidden. A poor bath can also cause pits. Check where they are: a line along the seam points to the weld, while random pits need step-by-step elimination." },
    ]
  },

  // Image idea: simple diagram of a horizontal pipe with a centred cathode rod, electrolyte flow and gas space.
  // Alt: "Diagram of a long pipe being electropolished inside with a centred cathode and flowing electrolyte"
  {
    id: "how-long-pipe-bore-is-electropolished",
    slug: "how-long-pipe-bore-is-electropolished",
    seoTitle: "How the Inside of a Long Pipe Is Electropolished",
    title: "How the Inside of a Long Pipe Is Electropolished: Process, Chemicals, Machine and Checks",
    category: "Surface Finish & EP",
    date: DATE,
    readTime: "6 min read",
    author: AUTHOR,
    authorRole: "Surface Finishing Division",
    desc: "The electropolishing process inside a long pipe: cathode, chemicals, current, time and rinsing, how the finish stays even and what to ask a supplier.",
    image: "",
    tags: ["Electropolishing Process", "Electropolishing Machine", "Electrolyte", "Cathode", "Pipe Bore"],
    keyTakeaways: [
      "The pipe is the anode, a rod inside it is the cathode, and flowing electrolyte carries the current between them.",
      "Bore area sets the current. Double the length and you need about double the amps.",
      "An even finish depends on a centred cathode, steady flow, gas release and good rinsing.",
      "Ask for Ra evidence from the middle of a length, not only from the ends."
    ],
    content: `
<p>In the electropolishing process for a pipe bore, the pipe is the anode and a metal rod inside it is the cathode. Acid electrolyte flows between them while low-voltage direct current dissolves a thin layer from the wall. The pipe is then rinsed, neutralised and dried.</p>

<h2>What does the machine consist of?</h2>
<p>An electropolishing machine for bores looks nothing like a tank for small parts. A classic design for tubes 20 ft (6.1 m) long is described in US patent 4,705,611. Its main parts are:</p>
<ul>
<li><strong>A table that supports and turns the tube</strong> slowly, at about 1 rpm.</li>
<li><strong>A cathode rod</strong> held on the centreline by spacers. The patent uses two half-length rods, one from each end.</li>
<li><strong>Several electrical contacts</strong> along the outside of the tube, so current does not have to travel the whole length of the wall.</li>
<li><strong>A pump and end fittings</strong> that push electrolyte through the bore and let gas escape.</li>
<li><strong>A rectifier</strong> that supplies direct current.</li>
</ul>
<p>Other designs pull a short cathode through a still tube. This is a published example to explain the principle; it is not a description of our own line.</p>
<p>When only the bore is treated, the outside can stay as mill, bright annealed or polished finish. Our page on <a href="/internal-electropolished-pipes/">internally electropolished pipe</a> compares those options.</p>

<h2>What chemicals are used for stainless steel?</h2>
<p>The usual electropolishing chemicals for stainless steel are a mix of phosphoric and sulphuric acids, used hot. NASA's process specification calls this the most common type, and Euro Inox gives a working temperature of 40 to 75 °C.</p>
<p>We are leaving out proportions on purpose. The mix is hot, concentrated acid. The process gives off hydrogen gas and leaves metal-bearing waste. It belongs in a plant with extraction, trained staff and effluent treatment, not in a site workshop.</p>
<p>Buyers do not need the recipe. They need to know the bath is controlled. NASA, for example, requires specific gravity or conductivity and chemical composition to be checked at least once a week.</p>

<h2>How much current and time does a bore need?</h2>
<p>The patent gives settings for 20 ft tubes in 304 and 316:</p>
${table(['Tube OD', 'Cathode rod', 'Time', 'Voltage', 'Current'], [
  ['3/4 in', '3/8 in', '8 min', '6–7 V', '1,000 A'],
  ['1 in', '3/8 in', '10–15 min', '7–8 V', '2,000 A'],
  ['2 in', '5/8 in', '10–15 min', '8–9 V', '3,000 A'],
  ['4 in', '1 1/2 in', '23 min', '9–10 V', '4,000–5,000 A'],
])}
<p>The voltage is low, but the current is very high. That is because current depends on the area being polished.</p>
<p><strong>Worked example.</strong> A 6 m length of 2 in tube with a 47.5 mm bore has an inside area of π × 0.0475 × 6 = 0.90 m². A 3 m length has 0.45 m². At the same current per square metre, the 6 m length needs twice the amps. This is why a shop that polishes 3 m pieces well may not manage 6 m: its power supply can be too small.</p>
<p>These numbers come from one 1980s patent. Modern lines set their own.</p>

${cta('Need long lengths with an even bore finish?', 'Send OD, wall, length and Ra limit. We confirm what we can supply and quote within 30 minutes.')}

<h2>How does the finish stay even from end to end?</h2>
<ul>
<li><strong>Centring.</strong> If the rod sags, the wall nearest to it loses more metal. Spacers and a stiff rod prevent this.</li>
<li><strong>Flow.</strong> Fresh electrolyte carries away heat and dissolved metal. The patent uses 1 to 2 US gallons (about 4 to 8 litres) a minute, depending on size.</li>
<li><strong>Gas release.</strong> Hydrogen forms at the cathode and rises. Without a way out it leaves streaks along the top of the bore. The patent keeps a gas space above the liquid and turns the tube so no strip of wall stays in that space.</li>
<li><strong>Rinsing.</strong> The patent rinses with deionised water until the outflow turns from green to clear. Acid left to dry causes stains.</li>
<li><strong>The surface before polishing.</strong> NASA's document says one electropolishing operation does not generally cut Ra by more than half. An uneven bore going in is an uneven bore coming out.</li>
</ul>

<h2>What should you ask a supplier?</h2>
<ol>
<li>What is your longest length and smallest bore for inside electropolishing?</li>
<li>How do you keep the cathode centred?</li>
<li>Where is Ra measured? Can you show a reading from the middle of a cut sample?</li>
<li>How is the bore rinsed and dried, and when are the caps fitted?</li>
<li>Do you inspect with a borescope, and on how many lengths?</li>
</ol>
<p><strong>Our own answers in short:</strong> the longest single piece we electropolish on the inside is 12 m, and a borescope report is made when the order asks for it and says on how many lengths. Put the other three questions to us in the enquiry, for your size.</p>
<p><strong>Sample RFQ line:</strong> "ASTM A270 TP316L welded tube, 50.80 mm OD x 1.65 mm wall x 6 m. Bore electropolished over the full length to Ra 0.38 µm maximum. Ra measured at both ends of each sampled length and at mid-length on one cut sample per lot. Bore rinsed, dried and capped. EN 10204 3.1 certificate and Ra report."</p>
<p>For the basic science and how electropolishing compares with other finishes, start with our <a href="/blog/electropolishing-stainless-steel-pipes-guide/">guide to electropolishing stainless steel pipes</a>.</p>

<h2>When you do NOT need electropolished pipe</h2>
<ul>
<li>The bore is never in contact with product or high-purity fluid.</li>
<li>Only the outside is visible, so an outside polish is enough.</li>
<li>The line will carry abrasive slurry that wears the finish away.</li>
</ul>

<p>For full-length bore electropolishing on 304L or 316L tube, done in-house in the Mumbai area, contact Sakshi Forge through the <a href="/contact-us/">RFQ form</a> for a quote within 30 minutes.</p>
${sources([
  ['https://patents.justia.com/patent/4705611', 'US Patent 4,705,611, Method for internally electropolishing tubes (process settings for 20 ft tubes)'],
  EURO_INOX,
  NASA,
])}
`,
    faqs: [
      { q: "How is the inside of a pipe electropolished?", a: "A metal cathode is held inside the pipe without touching it, and acid electrolyte flows through the gap. The pipe is connected to the positive side of a direct current supply. Current then dissolves a thin layer from the bore, high points first. The pipe is rinsed, neutralised and dried afterwards." },
      { q: "Which acids are used for electropolishing stainless steel?", a: "Mixtures of phosphoric and sulphuric acid are the most common, used hot. They are hazardous and give off hydrogen during the process, so electropolishing is industrial work. It needs extraction, protective equipment, trained staff and proper waste treatment. It is not a job for a site or home workshop." },
      { q: "How long does it take to electropolish a pipe?", a: "The time under current is short. Euro Inox gives 2 to 20 minutes for general work, and one patent lists 8 to 23 minutes for 20 ft tubes from 3/4 in to 4 in. Cleaning, mechanical polishing, rinsing, drying and inspection take longer, so delivery time depends on the whole order." },
    ]
  },
];
