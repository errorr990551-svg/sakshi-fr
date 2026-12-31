// In-depth engineering posts (wave 2). Five replace thin template pages at the same /blog/ URLs
// (a blog post takes precedence over the template route, so the URL and its history are kept);
// the sixth is a new standards comparison. Company claims are limited to facts confirmed by the owner:
// EN 10204 3.1 per heat, NABL-lab chemistry, PMI on every length, internal Ra report per EP lot,
// ISO 9001:2015, quotation within 30 minutes, dispatch and transit confirmed in writing.

const cta = (heading, text) => `
<div class="blog-mid-cta">
  <div class="blog-mid-cta-content">
    <p class="blog-mid-cta-title">${heading}</p>
    <p>${text}</p>
  </div>
  <a href="/contact-us/" class="btn btn-primary blog-mid-cta-btn">Request a Quotation</a>
</div>`;

const AUTHOR = "Sakshi Metallurgical & EP Technical Team";

export const deepPosts2 = [
  {
    id: "wfi-loop-piping-design",
    slug: "wfi-loop-piping-design",
    seoTitle: "WFI Loop Piping Design with Electropolished 316L Tube",
    title: "WFI Loop Piping Design: Electropolished 316L Tube, Velocity, Dead Legs, Slope and Rouge Control",
    category: "Pharma & Biotech",
    date: "November 14, 2026",
    readTime: "11 min read",
    author: AUTHOR,
    authorRole: "High-Purity Process Division",
    desc: "WFI loop piping design: why electropolished 316L tube, loop velocity, the 2D dead-leg rule, drainage slope, hot versus ambient loops, rouge and the material file.",
    image: "",
    tags: ["WFI", "Purified Water", "ASME BPE", "Dead Legs", "Rouge", "316L", "Electropolished Tube"],
    keyTakeaways: [
      "A WFI loop is judged by microbial and endotoxin control, so every design choice aims at one thing: no place where water stands still or biofilm can attach.",
      "Product-contact tube is normally 316L to ASME BPE dimensions with an SF4 electropolished bore (Ra 0.38 µm / 15 µin maximum).",
      "Keep branches short: ASME BPE recommends an L/D of 2 or less for a branch measured from the inside wall of the main run.",
      "Slope every line so it drains completely, and keep return velocity high enough that flow stays turbulent at the farthest point of use.",
      "Hot loops slow microbial growth but encourage rouge; electropolished 316L slows rouge formation and a derouging and re-passivation plan handles the rest."
    ],
    content: `
<h2>1. What a WFI Loop Has to Prove</h2>
<p>Water for injection (WFI) is the most tightly controlled utility in a sterile pharmaceutical plant. The pharmacopoeias set its quality: conductivity of 1.3 µS/cm at 25 °C at the first stage of the USP &lt;645&gt; test, total organic carbon no higher than 500 ppb, bacterial endotoxin below 0.25 EU/mL and a microbial action level commonly set at 10 CFU per 100 mL. The still or membrane system makes water of that quality. The storage and distribution loop's job is to deliver it to every point of use without making it worse.</p>
<p>Nearly everything that degrades WFI after generation comes from the piping: stagnant water where biofilm can establish, crevices and rough surfaces where it can attach, metal ions released by a corroding surface, and rouge that sheds particles. Loop design is therefore a set of rules for removing those places, and the tube is the largest surface in the system.</p>

<h2>2. Material and Finish: Why Electropolished 316L</h2>
<p>Product-contact WFI tube is almost always 316L to ASME BPE dimensions. The low carbon (0.030% maximum) protects the heat-affected zone of thousands of orbital welds from sensitisation, and the molybdenum improves pitting resistance against the chloride that can enter through sanitising agents or upset conditions. ASME BPE also controls sulphur in 316L tube to a narrow band, typically 0.005% to 0.017%, so that welds made with one schedule penetrate consistently from heat to heat.</p>
<p>The bore is usually specified SF4: mechanically polished and then electropolished to an Ra of 0.38 µm (15 µin) maximum. Mechanical polishing sets the roughness; electropolishing removes the smeared, cold-worked surface layer, rounds off micro-peaks and leaves a chromium-enriched passive film. The result is a surface that holds less biofilm, releases fewer metal ions and resists rouge longer than a mechanically polished bore of similar Ra. Our article on <a href="/blog/ra-value-ep-pipes-surface-finish/">Ra values for EP pipes</a> explains the SF designations, and <a href="/asme-bpe-electropolished-tubes/">ASME BPE electropolished tubes</a> lists the sizes.</p>

<h2>3. Loop Layout: Velocity and Turbulence</h2>
<p>WFI is kept moving all the time. A continuously circulating loop leaves no time for planktonic bacteria to settle and colonise the wall, and turbulent flow scours the boundary layer. Designers commonly size the loop so that velocity at the end of the return, after the last point of use has drawn its maximum, stays at around 1 m/s or more (roughly 3 ft/s), keeping the flow fully turbulent. Velocity much higher than needed adds pump heat and pressure drop without improving microbial control.</p>
<ul>
<li><strong>Size the supply for simultaneous draws,</strong> then check return velocity with the worst-case set of points of use open.</li>
<li><strong>Keep the return line in the same tube series and finish</strong> as the supply; a mechanically polished return defeats the purpose of an electropolished supply.</li>
<li><strong>Return to the tank through a spray ball,</strong> so the tank headspace is wetted and sanitised by the returning water.</li>
<li><strong>Avoid parallel branches</strong> that can split flow unevenly; a single serpentine loop keeps every metre of tube in the main flow.</li>
</ul>

<h2>4. Dead Legs: The 2D Rule</h2>
<p>A dead leg is any branch where water stands when the point of use is closed. ASME BPE recommends that the branch length L, measured from the inside wall of the main run to the sealing point of the valve, be no more than twice the branch inside diameter D: an L/D of 2 or less. Older guidance used 6D measured from the centreline, which allowed far longer branches and is no longer the practice for high-purity water.</p>
<p>Meeting the 2D rule in practice means zero-static or point-of-use diaphragm valves welded directly into the loop, short-outlet tees, and instruments mounted on short-branch fittings. Each additional fitting, reducer or gasket joint near a point of use adds a crevice and a possible dead zone, so the cleanest designs weld everything that does not need to be opened.</p>
<p>Where the 2D figure came from, and why the older 3D and 6D figures measure from different points, is set out in <a href="/blog/dead-leg-ld-rule-hygienic-piping/">the dead leg L/D rule in hygienic piping</a>.</p>

${cta('Supplying a WFI or purified water loop?', 'We supply 316L tube to ASME BPE dimensions with SF4 electropolished bores, an EN 10204 3.1 certificate per heat and our internal Ra report for each electropolished lot.')}

<h2>5. Drainability and Slope</h2>
<p>A loop that cannot drain completely holds water after a shutdown or a sanitisation cycle, and that water is where problems start. Every horizontal run is sloped toward a low-point drain. ASME BPE gives slope designations; 1/16 in per foot (about 0.5%) is a common minimum and 1/8 in per foot (about 1%) is widely used where layout allows. Supports must hold the slope after the loop is hot: a run that sags between hangers creates a pocket however well it was set out cold.</p>
<p>Drainability also depends on the tube itself. Consistent OD and wall make fit-up easier and leave smaller steps at welds, and a bore with no pits, folds or scratches drains cleanly. These are reasons to buy tube and fittings to the same dimensional standard and to inspect the bore before installation.</p>

<h2>6. Hot, Cold and Ambient Loops</h2>
<p>A hot WFI loop, commonly held at around 65 °C to 80 °C, keeps microbial growth low simply by temperature, which is why it remains the traditional design. The cost is energy, the need to cool water at points of use where hot water cannot be used, and a faster rate of rouge formation. Ambient loops save energy and reduce rouge but must be sanitised on a schedule, by heat (typically 80 °C or above) or by ozone, which is then destroyed by UV before points of use.</p>
<ul>
<li><strong>Sub-loops for cooled points of use</strong> need their own sanitisation and the same tube finish as the main loop.</li>
<li><strong>Heat exchangers</strong> on WFI service are normally double tube-sheet designs so a leak cannot contaminate WFI with cooling water.</li>
<li><strong>Ozone</strong> is a strong oxidiser; 316L tolerates the dissolved ozone levels used for sanitisation, but elastomers in gaskets and valve diaphragms must be compatible.</li>
</ul>

<h2>7. Rouge: Why It Forms and How Electropolishing Helps</h2>
<p>Rouge is an iron-oxide film that forms on stainless steel in hot water and clean steam systems. It is commonly described in three classes: Class I, a migratory film of loose particles from upstream sources; Class II, formed in place on the surface by oxidation; and Class III, a dark, tenacious magnetite layer typical of <a href="/blog/clean-steam-piping-material-finish/">high-temperature clean steam</a>. Rouge is not a sign that the steel is failing, but it can shed particles, and an unexpected change in rouge is a deviation that has to be investigated.</p>
<p>An electropolished bore slows rouge because its passive film is enriched in chromium and its surface has less area for the film to grow on. It does not stop rouge. Plan a monitoring programme, define action levels and schedule derouging and re-passivation with suitable chemistry when needed. Our article on <a href="/blog/passivation-after-electropolishing/">passivation after electropolishing</a> covers re-passivation chemistry.</p>
<p>How to classify a finding, when it becomes a product risk and how to investigate it are covered in <a href="/blog/rouge-in-stainless-steel-pharma-systems/">rouge in stainless steel pharma systems</a>.</p>

<h2>8. Welds, Joints and Instruments</h2>
<p>A WFI loop is an orbitally welded system. Clamp joints are limited to equipment connections that must be opened. Product-contact welds are autogenous orbital GTAW with a high-purity argon purge, borescope inspected against ASME BPE acceptance criteria and recorded on a weld map with the heat numbers of both components. Field welds are not electropolished, which is why purge quality decides how close the weld bead comes to the performance of the tube. See our <a href="/blog/orbital-welding-ep-tube/">orbital welding guidelines</a> for the details.</p>
<p>Conductivity, TOC, temperature and flow instruments sit on short-branch fittings that meet the 2D rule, with hygienic process connections and wetted parts in 316L.</p>

<h2>9. The Material File for Validation</h2>
<p>Installation qualification reviews the materials behind every product-contact component. For the tube, that means a certificate for each heat, a heat number on every length that matches it, and a surface finish record for the lot. Indian plants working to the revised Schedule M, and those exporting to regulated markets, are asked for exactly this trail.</p>
<p>For WFI and purified water tube, Sakshi Forge supplies 316L to ASME BPE dimensions with an EN 10204 3.1 certificate traced to each heat number and chemical analysis from a NABL-accredited laboratory. Every length is PMI tested, each electropolished lot has our internal Ra report, and our quality system is certified to ISO 9001:2015. Send the line list with OD, wall, length and finish, and we quote within 30 minutes of a complete enquiry. More on pharmaceutical systems is on our <a href="/industries/pharmaceutical-electropolished-pipes/">pharmaceutical industry page</a>.</p>
`,
    faqs: [
      { q: "Which grade and finish is standard for WFI loop tube?", a: "316L to ASME BPE dimensions with an SF4 bore: mechanically polished and electropolished to an Ra of 0.38 µm (15 µin) maximum. ASME BPE also controls sulphur in 316L tube so orbital welds penetrate consistently." },
      { q: "What is the 2D dead-leg rule?", a: "ASME BPE recommends that a branch, measured from the inside wall of the main run to the valve's sealing point, be no longer than twice the branch inside diameter. Zero-static and point-of-use diaphragm valves are the usual way to meet it." },
      { q: "What velocity should a WFI loop run at?", a: "Designers commonly keep at least about 1 m/s at the end of the return with the worst-case points of use open, so the flow stays turbulent. Higher velocity adds pump heat and pressure drop without improving microbial control." },
      { q: "Does electropolished tube prevent rouge?", a: "No, it slows it. The chromium-enriched passive film and smoother surface delay rouge formation, but hot WFI and clean steam systems still need monitoring and periodic derouging and re-passivation." },
      { q: "What slope should WFI lines have?", a: "Enough to drain completely to low-point drains. 1/16 in per foot (about 0.5%) is a common minimum and 1/8 in per foot (about 1%) is widely used where the layout allows. The slope must hold when the line is hot." }
    ]
  },
  {
    id: "ep-pipe-inspection-checklist",
    slug: "ep-pipe-inspection-checklist",
    seoTitle: "Electropolished Pipe and Tube Receiving Inspection Checklist",
    title: "Electropolished Pipe and Tube Inspection Checklist: Documents, Marking, PMI, Dimensions, Ra and Bore Condition",
    category: "Fabrication & QA",
    date: "November 14, 2026",
    readTime: "10 min read",
    author: AUTHOR,
    authorRole: "Quality Assurance Division",
    desc: "Receiving inspection checklist for electropolished pipe and tube: certificates, heat marking, PMI, OD and wall, Ra measurement, visual and borescope checks, packing.",
    image: "",
    tags: ["Receiving Inspection", "Electropolished Pipe", "PMI", "Ra Measurement", "EN 10204 3.1", "Borescope", "Quality Control"],
    keyTakeaways: [
      "Inspect on arrival, before tube goes to the fabrication shop: a defect found after welding costs a spool, not a length.",
      "Start with paper: every length must carry a heat number that appears on an EN 10204 3.1 certificate for the right grade and standard.",
      "PMI confirms the grade; it does not replace the certificate's full chemistry, which only a laboratory analysis gives.",
      "Measure Ra on the bore with a stylus profilometer using the cut-off length the specification names, and compare with the lot's Ra report.",
      "Look at the bore under good light and with a borescope for pits, scratches, frosting, staining and embedded iron."
    ],
    content: `
<h2>1. Why Receiving Inspection Matters for Electropolished Tube</h2>
<p>Electropolished tube is bought for its surface. Once a length has been cut, faced and welded into a spool, any defect in that surface becomes a defect in the system, and the remedy is cutting out and rewelding. A receiving inspection that takes a few minutes per bundle catches the problems that are cheap to fix at the gate: wrong grade, missing certificates, out-of-tolerance dimensions, damaged bores and contamination picked up in transit.</p>
<p>The checklist below is written for a site QA engineer or a fabricator's store inspector. Adjust sampling to your project's inspection test plan; for product-contact tube in pharmaceutical service many plants inspect every length.</p>

<h2>2. Documents: Certificate, Purchase Order and Standard</h2>
<ul>
<li><strong>Certificate type.</strong> Check that an EN 10204 3.1 certificate (or 3.2 if your order required third-party endorsement) is supplied for each heat.</li>
<li><strong>Heat numbers.</strong> Every heat number marked on the tube must appear on a certificate. Unmatched heat numbers are a hold, not a query.</li>
<li><strong>Standard and grade.</strong> The certificate must name the ordered standard, for example ASTM A270, A269, A249 or A312, and the grade, for example TP316L. Dual-certified material (316/316L) should state both.</li>
<li><strong>Chemistry and properties.</strong> Compare the reported chemistry with the standard and any tighter project limits, such as the sulphur range ASME BPE requires for 316L tube. Check mechanical properties and hardness if they are specified.</li>
<li><strong>Tests.</strong> Confirm that the hydrostatic or non-destructive electric test the standard requires is reported, and any extra tests the purchase order called for.</li>
<li><strong>Finish record.</strong> For electropolished tube, there should be a surface finish record for the lot stating the measured internal Ra.</li>
</ul>

<h2>3. Marking and Traceability</h2>
<p>ASTM tube and pipe standards require marking on each length: the manufacturer's name or mark, the specification number, the grade, the size, the heat number and whether the product is seamless or welded. Check that the marking is legible, that it does not use a method that damages the surface, and that it matches the certificate. Where the project cuts lengths in the shop, set a rule for transferring heat numbers to every offcut before cutting.</p>

<h2>4. Positive Material Identification</h2>
<p>A handheld XRF analyser confirms that a length is the grade it claims to be, by measuring chromium, nickel and molybdenum and comparing with the grade's range. It is the quickest way to catch a 304L length in a bundle of 316L. XRF cannot measure carbon, so it does not distinguish 316 from 316L; that comes from the laboratory chemistry on the certificate. Test on a clean surface, away from markings, and record the result against the heat number.</p>

${cta('Want tube that arrives inspection-ready?', 'Every length we supply is PMI tested before dispatch, each heat has an EN 10204 3.1 certificate with NABL-lab chemistry, and each electropolished lot has our internal Ra report.')}

<h2>5. Dimensions: OD, Wall, Length, Straightness and Ends</h2>
<ul>
<li><strong>Outside diameter.</strong> Measure at several points along the length with a calibrated micrometer or OD tape and check ovality. Hygienic tube standards hold OD tighter than pipe, because fit-up for orbital welding depends on it.</li>
<li><strong>Wall thickness.</strong> Measure at the ends with a tube micrometer or ultrasonic gauge. Compare with the tolerance of the ordered standard; pipe to ASTM A312 is ordered by schedule with an under-tolerance of 12.5%, while hygienic tube tolerances are tighter and symmetrical.</li>
<li><strong>Length.</strong> Check against the order, including any fixed or random length ranges.</li>
<li><strong>Straightness.</strong> Roll a length on a flat surface or sight along it; bent lengths will not fit up.</li>
<li><strong>Ends.</strong> Ends should be square and deburred where specified, with protective caps still in place.</li>
</ul>

<h2>6. Surface Roughness (Ra) Measurement</h2>
<p>Measure internal Ra with a stylus profilometer on a sample of lengths from each lot, reaching into the bore at the ends. Use the cut-off length and evaluation length your specification names; 0.8 mm is the common cut-off for polished tube. Measure in the axial direction, take several readings around the circumference and record them. Compare the results with the lot's Ra report and the ordered designation: SF4 to ASME BPE means 0.38 µm (15 µin) maximum on the bore, SF1 means 0.51 µm (20 µin) maximum without electropolishing. Our article on <a href="/blog/ra-value-ep-pipes-surface-finish/">Ra values for EP pipes</a> explains the designations, and our guide on <a href="/blog/how-to-read-surface-roughness-report/">how to read a surface roughness report</a> covers cut-off, direction and the acceptance rule.</p>
<p>Ra is an average and can hide isolated defects. A low Ra reading does not clear a scratch or a pit that you can see; the visual inspection below is a separate check.</p>

<h2>7. Visual and Borescope Inspection of the Bore</h2>
<p>Inspect the bore under bright, diffuse light from both ends, and with a borescope where lengths are long or the specification requires it. An electropolished bore should be uniformly bright. Look for:</p>
<ul>
<li><strong>Pits and inclusions:</strong> small craters that hold product and resist cleaning.</li>
<li><strong>Scratches and handling marks:</strong> often from carbon steel tools or racks; they break the passive film.</li>
<li><strong>Frosting, haze or orange peel:</strong> signs of an electropolishing process that was not controlled.</li>
<li><strong>Staining or water marks:</strong> from wet storage or condensation in transit.</li>
<li><strong>Weld seam condition</strong> on welded tube: the seam should be flush and finished to the same appearance as the rest of the bore.</li>
<li><strong>Embedded iron:</strong> rust spots after storage often mean iron contamination; a ferroxyl test as described in ASTM A380 can confirm free iron on a suspect area.</li>
</ul>

<h2>8. Packing, Storage and Release</h2>
<p>Check that end caps are intact and that lengths have not been in contact with carbon steel, chloride-bearing materials or standing water. Re-cap any length opened for inspection. Store electropolished tube indoors on non-metallic or stainless supports, separated from carbon steel, with heat numbers visible. Release to fabrication only after documents, PMI, dimensions, Ra and visual checks are recorded. Our guide to <a href="/blog/ep-pipe-packing-transport/">packing and transport of EP pipe</a> covers what to specify for delivery, and our guide to <a href="/blog/ep-tube-site-handling-installation/">EP tube site installation</a> covers what happens after release.</p>

<h2>9. A Printable Checklist</h2>
<table>
<thead><tr><th>Check</th><th>Accept when</th></tr></thead>
<tbody>
<tr><td>Certificate per heat</td><td>EN 10204 3.1 (or as ordered), names standard and grade</td></tr>
<tr><td>Heat numbers on tube</td><td>All appear on a certificate</td></tr>
<tr><td>Chemistry</td><td>Within standard and project limits, including S range if specified</td></tr>
<tr><td>PMI</td><td>Cr, Ni, Mo within grade range</td></tr>
<tr><td>OD and wall</td><td>Within ordered standard's tolerance</td></tr>
<tr><td>Internal Ra</td><td>At or below the ordered value; matches lot Ra report</td></tr>
<tr><td>Bore visual</td><td>No pits, scratches, frosting, staining or rust</td></tr>
<tr><td>Ends and caps</td><td>Square, deburred where specified, caps intact</td></tr>
</tbody>
</table>
<p>For a quotation on electropolished tube or pipe that comes with the documents this checklist asks for, send your sizes, standard, grade and finish; see <a href="/electropolished-tubes/">electropolished tubes</a> and <a href="/electropolished-pipes/">electropolished pipes</a> for the ranges.</p>
`,
    faqs: [
      { q: "Can PMI tell 316 from 316L?", a: "No. Handheld XRF does not measure carbon, which is what separates 316 from 316L. It confirms chromium, nickel and molybdenum; the carbon content comes from the laboratory chemistry on the EN 10204 3.1 certificate." },
      { q: "What cut-off should be used to measure Ra on polished tube?", a: "Use the cut-off your specification names. 0.8 mm is the common choice for polished tube. Measure axially at several points around the bore and compare with the ordered value and the lot's Ra report." },
      { q: "Does a low Ra reading mean the bore is acceptable?", a: "Not by itself. Ra is an average and can hide isolated pits or scratches. Visual and borescope inspection of the bore is a separate acceptance check." },
      { q: "What causes rust spots on stainless tube in storage?", a: "Usually free iron picked up from carbon steel tools, racks or neighbouring stock, sometimes condensation. A ferroxyl test as described in ASTM A380 confirms free iron; affected surfaces need cleaning and passivation or rejection, depending on the specification." },
      { q: "Should every length of electropolished tube be inspected?", a: "Follow your inspection test plan. For product-contact tube in pharmaceutical or biotech service many plants check documents and marking on every length and sample Ra and bore condition per lot." }
    ]
  },
  {
    id: "how-to-specify-electropolished-pipe",
    slug: "how-to-specify-electropolished-pipe",
    seoTitle: "How to Specify Electropolished Pipe and Tube: A Purchase Spec Template",
    title: "How to Specify Electropolished Pipe and Tube: Standard, Grade, Size, Finish, Testing and Documents",
    category: "Buying Guides",
    date: "November 14, 2026",
    readTime: "10 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "How to write a purchase specification for electropolished pipe and tube: tube or pipe, ASTM standard, grade, sizes, ID/OD finish and Ra, testing, documents, packing.",
    image: "",
    tags: ["Purchase Specification", "Electropolished Pipe", "ASTM A270", "ASTM A312", "ASME BPE", "Ra", "RFQ"],
    keyTakeaways: [
      "Decide first whether you need tube (ordered by OD and wall) or pipe (ordered by NPS and schedule); the standard, fittings and welding all follow from that.",
      "Name the standard, the grade and any supplementary requirements; 'SS 316 EP pipe' is not a specification.",
      "Specify the finish as an ASME BPE designation or a maximum Ra for the bore, and say whether the OD needs a finish too.",
      "State testing, certificate type, marking and packing in the order, because anything not written down is not priced.",
      "A complete specification gets comparable quotations; an incomplete one gets the cheapest interpretation."
    ],
    content: `
<h2>1. Why a Written Specification Matters</h2>
<p>Most problems with electropolished pipe trace back to the enquiry, not the mill. An RFQ that says "SS 316 EP pipe, 2 inch, 100 metres" can be answered with pipe or tube, 316 or 316L, any standard, any roughness, and any documentation. Each supplier picks an interpretation, prices differ for reasons that are not visible, and the material that arrives may not suit the system. A short written specification removes that ambiguity. This article works through it in the order a buyer should decide.</p>

<h2>2. Tube or Pipe</h2>
<p><strong>Tube</strong> is specified by actual outside diameter and wall thickness, for example 1 in OD × 0.065 in wall or 38.1 mm × 1.65 mm. Hygienic systems in pharma, biotech, dairy, food and beverage use tube, joined by orbital welding or hygienic clamp fittings. <strong>Pipe</strong> is specified by nominal pipe size and schedule, for example NPS 2 Sch 10S, under ASME B36.19M. Process, utility and chemical lines that use flanges and buttweld fittings use pipe.</p>
<p>The two are not interchangeable: a 2 in tube has a 2.000 in OD, a 2 in pipe has a 2.375 in OD. Fittings, gaskets and clamps are made for one or the other. Our <a href="/blog/electropolished-fittings-buyers-guide/">electropolished fittings buyer's guide</a> maps each fitting to its standard and the RFQ line it needs. Our <a href="/blog/astm-a270-vs-a269-vs-a249-vs-a312/">comparison of ASTM A270, A269, A249 and A312</a> explains which standard covers which.</p>

<h2>3. Standard and Supplementary Requirements</h2>
<ul>
<li><strong>ASTM A270:</strong> sanitary tubing for dairy and food, with supplementary requirement S2 for pharmaceutical-quality tubing.</li>
<li><strong>ASME BPE:</strong> dimensions, tolerances, surface designations and material requirements for bioprocessing tube and fittings, usually ordered together with A270.</li>
<li><strong>ASTM A269:</strong> general-service seamless and welded tube, widely used for instrument tubing.</li>
<li><strong>ASTM A249:</strong> welded tube for heat exchangers, condensers and similar service.</li>
<li><strong>ASTM A312:</strong> seamless and welded pipe for high-temperature and general corrosive service.</li>
</ul>
<p>Name the edition if your project requires one, and list any project-specific additions such as tighter chemistry limits.</p>

<h2>4. Grade</h2>
<p>The common choices are 304L and 316L, often dual-certified as 304/304L or 316/316L. The L grades limit carbon to 0.030% so the weld heat-affected zone does not sensitise. 316L adds molybdenum for pitting resistance and is the default for product contact in pharma and biotech, for salted, acidic or chloride-bearing food products and for hot CIP. For tube to ASME BPE, the sulphur range for 316L should be stated so welds penetrate consistently. Our <a href="/blog/304-vs-316l-ep-pipes-india/">304 versus 316L guide</a> covers the choice in detail. For acid and chloride service beyond 316L, 904L is an option and can be supplied electropolished.</p>

${cta('Send us your line list', 'We quote electropolished tube and pipe in 304, 304L, 316, 316L and 904L within 30 minutes of a complete enquiry.')}

<h2>5. Size, Length and Quantity</h2>
<p>For tube, give OD and wall for each line, in inches or millimetres as your drawings use them, and the dimension series (ASME BPE, DIN or SMS). For pipe, give NPS and schedule. State lengths, fixed or random, and quantities in metres or number of lengths. Mention any cut-to-length requirement and end preparation: square-cut and deburred ends for orbital welding, or bevelled ends for buttwelding heavier-wall pipe.</p>

<h2>6. Surface Finish: Inside and Outside</h2>
<p>Specify the bore finish as an ASME BPE surface designation or a maximum Ra. The most common for electropolished tube are SF4 (mechanically polished and electropolished, Ra 0.38 µm / 15 µin maximum) and SF1 (mechanically polished only, Ra 0.51 µm / 20 µin maximum). Where the drawing uses Ra in micrometres, write the value and the measuring method. State the outside finish separately; many hygienic systems need only a commercial or polished OD, while exposed lines in clean rooms may need a polished OD too.</p>
<p>If you specify electropolishing outside ASME BPE, ASTM B912 covers passivation of stainless steel by electropolishing and can be referenced. See <a href="/low-ra-electropolished-pipes/">low-Ra electropolished pipes</a> for finish options.</p>

<h2>7. Testing</h2>
<p>Each standard sets its own required tests, typically a hydrostatic test or a non-destructive electric test (eddy current) on every length, plus flattening, flare or flange tests by lot. Write down anything extra your project needs: intergranular corrosion testing, ferrite measurement, ultrasonic testing, a hydrostatic test in addition to eddy current, or witness by a third-party inspector. Extra tests are priced; tests that are not in the order may not be done.</p>

<h2>8. Documents and Marking</h2>
<ul>
<li><strong>Certificate:</strong> EN 10204 3.1 per heat is the norm; specify 3.2 if a third party must endorse it.</li>
<li><strong>Surface finish record:</strong> the measured internal Ra for each electropolished lot.</li>
<li><strong>PMI record:</strong> if your plan requires PMI on every length.</li>
<li><strong>Marking:</strong> heat number on every length, and any project marking format.</li>
</ul>

<h2>9. Packing and Delivery</h2>
<p>State end caps, sleeving, crating, separation from carbon steel and any export packing requirement, and the delivery address. Our <a href="/blog/ep-pipe-packing-transport/">packing and transport guide</a> lists what to ask for.</p>

<h2>10. Example Specification Line</h2>
<p>"Tube, ASTM A270 S2 and ASME BPE, TP316L with sulphur 0.005–0.017%, seamless, 1.5 in OD × 0.065 in wall, 6 m random lengths, 240 m; bore SF4 (Ra 0.38 µm max, electropolished), OD polished; ends square-cut, deburred and capped; EN 10204 3.1 per heat, PMI every length, Ra report per lot; heat number on each length; packed in crates separated from carbon steel."</p>
<p>A line like that can be quoted the same way by every supplier. Send yours, with quantities and delivery address, through our <a href="/contact-us/">contact page</a>; we quote within 30 minutes of a complete enquiry and confirm dispatch and transit in writing.</p>
`,
    faqs: [
      { q: "What is the difference between ordering tube and pipe?", a: "Tube is ordered by actual OD and wall thickness and is used in hygienic systems with orbital welds or clamp fittings. Pipe is ordered by nominal pipe size and schedule under ASME B36.19M and is used with flanges and buttweld fittings. A 2 in tube has a 2.000 in OD; a 2 in pipe has a 2.375 in OD." },
      { q: "How should surface finish be written in a specification?", a: "As an ASME BPE surface designation such as SF4 or SF1, or as a maximum Ra for the bore with the measuring method. State the outside finish separately." },
      { q: "Do I need 316L or 304L?", a: "316L is the default for pharma and biotech product contact, chloride-bearing or acidic products and hot CIP. 304L can be adequate for plain water and many dairy lines. Both are low-carbon grades that protect weld heat-affected zones." },
      { q: "What documents should an electropolished pipe order include?", a: "An EN 10204 3.1 certificate per heat (3.2 if third-party endorsement is required), the measured internal Ra for each electropolished lot, any PMI records your plan requires, and heat-number marking on every length." },
      { q: "Is ASTM B912 needed if ASME BPE is specified?", a: "Not usually. ASME BPE sets the surface designations for bioprocessing tube. ASTM B912 is useful when electropolishing is specified outside an ASME BPE system." }
    ]
  },
  {
    id: "cip-sip-piping-material-selection",
    slug: "cip-sip-piping-material-selection",
    seoTitle: "CIP and SIP Piping Material Selection: 304L, 316L and Electropolished Finish",
    title: "CIP and SIP Piping Material Selection: Chemistry, Temperature, Chlorides, Finish and Gaskets",
    category: "Pharma & Biotech",
    date: "November 14, 2026",
    readTime: "10 min read",
    author: AUTHOR,
    authorRole: "Hygienic Process Division",
    desc: "Material selection for CIP and SIP piping: caustic, acid and sanitiser chemistry, steam temperature, chloride limits, 304L versus 316L, electropolished finish, gaskets.",
    image: "",
    tags: ["CIP", "SIP", "Clean Steam", "316L", "304L", "Electropolished Tube", "Gaskets"],
    keyTakeaways: [
      "CIP piping sees hot caustic, acid and often oxidising sanitiser; SIP piping sees saturated steam at 121 °C or more. The grade must handle the worst of these, not the average.",
      "Chloride, temperature and time are what attack stainless steel in CIP; 316L gives a wider margin than 304L when sanitisers or salted products are involved.",
      "An electropolished bore cleans faster and holds less soil, so CIP return and product lines benefit most from it.",
      "SIP lines must drain condensate and reach temperature everywhere; slope, traps and dead legs matter as much as material.",
      "Gaskets and valve diaphragms often limit a CIP or SIP system before the steel does."
    ],
    content: `
<h2>1. What CIP and SIP Do to Piping</h2>
<p>Clean-in-place (CIP) circulates cleaning solutions through process equipment and piping without dismantling it. A typical cycle runs a pre-rinse, a hot caustic wash to remove protein and fat, an intermediate rinse, an acid wash to remove mineral deposits, a final rinse and, in many plants, a sanitiser. Sterilise-in-place (SIP) follows in pharmaceutical and biotech plants: saturated clean steam is introduced until every point in the system has held sterilising temperature, typically 121 °C or higher, for the validated time.</p>
<p>The piping that carries these fluids is exposed, cycle after cycle, to the most aggressive conditions in the plant. Material selection for CIP and SIP lines is therefore about the cleaning programme, not only the product.</p>

<h2>2. CIP Chemistry and What It Means for the Grade</h2>
<ul>
<li><strong>Caustic:</strong> sodium hydroxide, often 1–2% at 70–85 °C. Both 304L and 316L handle caustic at these concentrations and temperatures well.</li>
<li><strong>Acid:</strong> nitric or phosphoric acid, often 0.5–1.5% at around 60 °C, sometimes blended products. Nitric acid helps keep stainless steel passive; phosphoric is milder. Both grades are suitable at normal CIP conditions.</li>
<li><strong>Sanitisers:</strong> peracetic acid, hydrogen peroxide or sodium hypochlorite. Hypochlorite supplies chloride and is an oxidiser, and is the chemical most likely to pit stainless steel if concentration, temperature or contact time is exceeded.</li>
<li><strong>Water:</strong> rinse and make-up water quality matters. High-chloride water left to evaporate on a warm surface concentrates chloride.</li>
</ul>
<p>The usual rule is that chloride, temperature and time together decide whether pitting or crevice corrosion starts. 316L, with about 2% molybdenum, tolerates more chloride than 304L at the same temperature. That margin is why 316L is the default for CIP supply and return in plants that use hypochlorite, handle salted or acidic products, or run hot acid cycles. Our <a href="/blog/304-vs-316l-ep-pipes-india/">304 versus 316L guide</a> explains the difference in more detail.</p>

<h2>3. Electropolished Finish in CIP Systems</h2>
<p>Soil holds onto rough surfaces. A bore with a low Ra and no smeared or folded metal gives protein, fat and milkstone less to anchor to, so the same CIP cycle removes it faster and more completely. Electropolishing adds a chromium-enriched passive film that resists the chemistry better than a mechanically polished surface of similar roughness. In practice:</p>
<ul>
<li><strong>Product lines that soil heavily</strong> (cultured dairy, sauces, sugars, protein solutions) benefit most from an electropolished bore.</li>
<li><strong>CIP return lines</strong> are often sampled to prove a circuit clean; an electropolished bore makes that verification easier.</li>
<li><strong>CIP supply lines</strong> carry clean solution and can often be mechanically polished, but many pharma plants specify the same finish throughout for simplicity.</li>
</ul>
<p>For bioprocessing, ASME BPE's SF4 designation (Ra 0.38 µm / 15 µin maximum, electropolished) is the usual choice; see <a href="/asme-bpe-electropolished-tubes/">ASME BPE electropolished tubes</a>.</p>

${cta('Specifying CIP or SIP lines?', 'We supply 304L and 316L tube with SF1 or SF4 bores, an EN 10204 3.1 certificate per heat, PMI on every length and an Ra report for each electropolished lot.')}

<h2>4. CIP Hydraulics That Affect Material Life</h2>
<p>CIP works by chemistry, temperature, time and mechanical action. In piping, mechanical action comes from flow: designers commonly aim for at least about 1.5 m/s (5 ft/s) in the largest line of a circuit so the flow scours the wall. A line that never reaches that velocity cleans poorly, and soil left behind becomes a site for corrosion under deposits. Dead legs that the CIP flow cannot sweep are a cleaning and a corrosion problem at once; the ASME BPE 2D guidance for branch length applies to CIP circuits too.</p>

<h2>5. SIP and Clean Steam: Temperature and Condensate</h2>
<p>SIP lines and <a href="/blog/clean-steam-piping-material-finish/">clean steam distribution</a> run at saturated steam temperature, typically 121–134 °C. The challenges are thermal and hydraulic rather than chemical:</p>
<ul>
<li><strong>Condensate removal.</strong> Condensate collects at low points and keeps them below sterilising temperature. Lines slope to steam traps, and temperature is monitored at the coldest points.</li>
<li><strong>Air removal.</strong> Air pockets insulate surfaces from steam; vent points and steam flow direction must be designed for it.</li>
<li><strong>Thermal expansion.</strong> Repeated heating and cooling moves the pipework; supports and flexibility must accommodate it without stressing welds or clamp joints.</li>
<li><strong>Rouge.</strong> Clean steam systems form rouge, often the dark, tenacious kind. Electropolished 316L slows it; monitoring and periodic derouging handle it.</li>
</ul>
<p>316L is standard for clean steam and SIP lines in pharma and biotech. Where steam quality is poor or the system sees chloride carry-over, the problem should be fixed at the generator rather than with a higher alloy.</p>

<h2>6. Gaskets, Diaphragms and Other Non-Metallics</h2>
<p>In many CIP and SIP systems the elastomers fail before the steel. EPDM handles hot water, steam and caustic well but not oils and fats; FKM handles oils and many chemicals but has limits in steam; PTFE and PTFE-faced gaskets are chemically resistant but can cold-flow and leave a crevice if not correctly compressed. A gasket that extrudes into the bore or recedes from it creates exactly the crevice that chloride attacks. Choose elastomers for the full cleaning programme, specify the gasket and clamp to match the ferrule, and include gasket replacement in the maintenance plan.</p>

<h2>7. Summary Table</h2>
<table>
<thead><tr><th>Line</th><th>Usual grade</th><th>Usual bore finish</th></tr></thead>
<tbody>
<tr><td>Dairy or food product, heavy soil</td><td>316L</td><td>SF4 electropolished</td></tr>
<tr><td>Plain milk, water</td><td>304L or 316L</td><td>SF1 mechanically polished</td></tr>
<tr><td>CIP supply</td><td>316L (304L where no chloride sanitiser)</td><td>SF1 or SF4</td></tr>
<tr><td>CIP return, sampled for verification</td><td>316L</td><td>SF4 electropolished</td></tr>
<tr><td>Pharma/biotech product and SIP</td><td>316L to ASME BPE</td><td>SF4 electropolished</td></tr>
<tr><td>Clean steam distribution</td><td>316L</td><td>SF1 or SF4 per owner standard</td></tr>
</tbody>
</table>
<p>For quotations on <a href="/sanitary-hygienic-ep-pipes/">sanitary EP pipe</a> and tube for CIP and SIP service, send your line list with sizes, grade and finish; see also our <a href="/industries/dairy-electropolished-pipes/">dairy</a> and <a href="/industries/biotech-electropolished-pipes/">biotech</a> pages.</p>
`,
    faqs: [
      { q: "Is 304L good enough for CIP piping?", a: "Often for caustic and nitric or phosphoric acid cycles at normal concentrations. Where hypochlorite sanitisers, salted products, hot acid or high-chloride water are involved, 316L gives a wider margin against pitting and crevice corrosion." },
      { q: "Why does an electropolished bore help CIP?", a: "Soil holds less firmly to a smooth, clean, chromium-enriched surface, so the same cycle removes it faster and more completely. CIP return lines that are sampled for verification benefit especially." },
      { q: "What temperature does SIP reach?", a: "Saturated steam, typically 121 °C to 134 °C at the validated hold time. The design must remove condensate and air so every point reaches that temperature." },
      { q: "What CIP velocity is needed in piping?", a: "Designers commonly aim for at least about 1.5 m/s (5 ft/s) in the largest line of a circuit, so the flow provides mechanical scouring as well as chemical cleaning." },
      { q: "Which gasket material suits CIP and SIP?", a: "It depends on the full cleaning programme. EPDM handles steam and caustic well but not fats; FKM handles oils but has limits in steam; PTFE-based gaskets resist chemicals but must be compressed correctly to avoid crevices." }
    ]
  },
  {
    id: "ep-pipe-packing-transport",
    slug: "ep-pipe-packing-transport",
    seoTitle: "Packing, Transport and Storage of Electropolished Pipe and Tube",
    title: "Packing, Transport and Storage of Electropolished Pipe and Tube: Protecting the Finish from Mill to Site",
    category: "Fabrication & QA",
    date: "November 14, 2026",
    readTime: "9 min read",
    author: AUTHOR,
    authorRole: "Dispatch & Quality Division",
    desc: "How to pack, transport and store electropolished pipe and tube: end caps, sleeves, crating, keeping carbon steel and chlorides away, humidity, site storage and handling.",
    image: "",
    tags: ["Packing", "Transport", "Storage", "Electropolished Pipe", "Iron Contamination", "End Caps", "Site Handling"],
    keyTakeaways: [
      "The electropolished surface is the product; most damage happens after it leaves the polishing line, in handling, transit and storage.",
      "Keep the bore closed: end caps on every length from dispatch until fit-up.",
      "Keep carbon steel away: chains, forks, racks and neighbouring stock leave iron that later rusts on the stainless surface.",
      "Keep it dry and free of chloride: condensation, sea air and chloride-bearing packing materials stain and pit stainless steel.",
      "Write packing requirements into the order, and inspect packing on arrival."
    ],
    content: `
<h2>1. Why Packing Is Part of the Specification</h2>
<p>An electropolished bore takes hours of controlled processing and can be ruined in seconds by a forklift tine, a carbon steel chain or a week of condensation in a container. The passive film that electropolishing leaves is thin. A scratch breaks it, iron particles embedded in it rust, and chloride deposits left to dry can start pits. None of this shows up on the certificate. It shows up at receiving inspection, or worse, after the spool is welded.</p>
<p>The steps below are what buyers commonly specify and what site teams should check. For our own dispatches, each length is capped at both ends and marked with its heat number before loading, and dispatch and transit are confirmed in writing on the quotation; further packing requirements are priced when they are stated in the enquiry.</p>

<h2>2. End Caps and Bore Protection</h2>
<ul>
<li><strong>Cap both ends of every length</strong> with clean plastic caps that fit snugly, so dust, insects and moisture stay out of the bore.</li>
<li><strong>Keep caps on</strong> through storage and fabrication until the length is faced and fitted up. Re-cap any length opened for inspection.</li>
<li><strong>For high-purity tube,</strong> some projects ask for each length sealed in a polyethylene sleeve as well, or for clean-room bagging of tube intended for ultra-high-purity gas systems.</li>
</ul>

<h2>3. Separating Stainless from Carbon Steel</h2>
<p>Iron contamination is the most common cause of rust spots on stainless steel that "should not rust". It comes from contact with carbon steel: lifting chains, steel slings, fork tines, steel racks, wire brushes, grinding dust from nearby work and carbon steel pipe stored alongside. The embedded iron rusts in humid air, and the rust stain can initiate pitting beneath it.</p>
<ul>
<li>Lift with nylon or polyester slings, never chains; pad fork tines.</li>
<li>Pack in timber crates or on timber bearers with non-metallic separators between layers.</li>
<li>Never strap stainless bundles directly with steel strapping; use plastic strapping or protect the contact points.</li>
<li>Store and transport separately from carbon steel material.</li>
</ul>
<p>Where contamination is suspected, a ferroxyl test as described in ASTM A380 shows free iron, and cleaning and passivation to ASTM A380 and A967 can restore the surface if the specification allows it. Our article on <a href="/blog/passivation-after-electropolishing/">passivation after electropolishing</a> explains the chemistry.</p>

${cta('Ordering electropolished tube for a distant site?', 'Tell us the delivery point and any packing requirements in the enquiry; the quotation will set them out, with dispatch and transit confirmed in writing.')}

<h2>4. Moisture, Condensation and Chloride</h2>
<p>Road transport across India crosses climates in a few days; sea freight to coastal sites and export destinations adds salt air and the daily heating and cooling of a container. Condensation forms on cold metal, runs into the bore of uncapped tube and leaves water marks and, near the coast, chloride deposits.</p>
<ul>
<li>Cover crates with waterproof sheeting and keep them off the ground.</li>
<li>For sea freight, specify sealed wrapping and desiccant inside the crate, and avoid packing materials that contain chloride.</li>
<li>Do not use chloride-containing marking inks, adhesives or tapes on the stainless surface.</li>
<li>Inspect for water inside caps on arrival; dry and re-cap any wet lengths immediately.</li>
</ul>

<h2>5. Marking and Paperwork in Transit</h2>
<p>Each length should carry its heat number, and each crate a packing list that ties lengths, heat numbers and certificates together. Keep certificates with the delivery, not only in an email: the receiving inspector needs them at the gate. Our <a href="/blog/ep-pipe-inspection-checklist/">receiving inspection checklist</a> lists what to check.</p>

<h2>6. Site Storage</h2>
<ul>
<li><strong>Indoors or under cover,</strong> in a clean, dry area away from grinding, welding of carbon steel and blasting.</li>
<li><strong>On non-metallic or stainless racks,</strong> or timber bearers, with lengths supported along their length so they do not bend.</li>
<li><strong>Segregated by grade and heat</strong>, with heat numbers visible, so a 304L length cannot be picked for a 316L line.</li>
<li><strong>First in, first out,</strong> and caps checked on a routine basis.</li>
</ul>

<h2>7. Handling in the Fabrication Shop</h2>
<p>Use dedicated stainless tools: stainless or non-metallic clamps, stainless wire brushes reserved for stainless, saw blades and facing tools used only on stainless. Cover benches with clean, non-metallic sheet. Cut and face tube with methods that do not leave burrs or heat tint, and keep the bore clean after facing; swarf inside a tube ends up in the system. Wear clean gloves when handling electropolished surfaces, because fingerprints leave salts and oils on the surface. Our guide to <a href="/blog/ep-tube-site-handling-installation/">installing electropolished tube on site</a> covers cutting, purge set-up, protecting installed lines and hydrotest water.</p>

<h2>8. What to Write in the Order</h2>
<table>
<thead><tr><th>Item</th><th>Typical requirement</th></tr></thead>
<tbody>
<tr><td>End protection</td><td>Plastic caps both ends, every length</td></tr>
<tr><td>Bore and OD protection</td><td>Polyethylene sleeve per length (high-purity tube)</td></tr>
<tr><td>Packing</td><td>Timber crate, non-metallic separators, no carbon steel contact</td></tr>
<tr><td>Weather protection</td><td>Waterproof wrap; desiccant for sea freight</td></tr>
<tr><td>Marking</td><td>Heat number per length; packing list per crate</td></tr>
<tr><td>Handling</td><td>Non-metallic slings; no chains</td></tr>
</tbody>
</table>
<p>For a quotation on <a href="/electropolished-tubes/">electropolished tubes</a> or <a href="/electropolished-pipes/">electropolished pipes</a>, include these packing lines with sizes, grade and finish; we quote within 30 minutes of a complete enquiry.</p>
`,
    faqs: [
      { q: "Why does stainless steel tube rust in storage?", a: "Most often because iron from carbon steel chains, racks, tools or nearby stock has been embedded in the surface and rusts in humid air. Condensation and chloride deposits also stain and can pit stainless steel." },
      { q: "Should end caps stay on electropolished tube until welding?", a: "Yes. Keep caps on through storage and fabrication until the length is faced and fitted up, and re-cap any length opened for inspection." },
      { q: "How should electropolished tube be lifted?", a: "With nylon or polyester slings and padded fork tines. Never use chains or steel slings directly on the tube." },
      { q: "What extra packing is needed for sea freight?", a: "Sealed waterproof wrapping, desiccant inside the crate and chloride-free packing materials, so that condensation and salt air do not reach the stainless surface." },
      { q: "Can iron contamination be removed?", a: "Often, by cleaning and passivation to ASTM A380 and A967, if the specification allows rework. A ferroxyl test shows where free iron is present." }
    ]
  },
  {
    id: "astm-a270-vs-a269-vs-a249-vs-a312",
    slug: "astm-a270-vs-a269-vs-a249-vs-a312",
    seoTitle: "ASTM A270 vs A269 vs A249 vs A312: Stainless Tube and Pipe Standards",
    title: "ASTM A270 vs A269 vs A249 vs A312: Which Stainless Steel Tube or Pipe Standard to Specify",
    category: "Standards & Specifications",
    date: "November 14, 2026",
    readTime: "10 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "ASTM A270, A269, A249 and A312 compared: tube versus pipe, sanitary, instrument and heat-exchanger service, sizes, finishes, tests and where ASME BPE fits.",
    image: "",
    tags: ["ASTM A270", "ASTM A269", "ASTM A249", "ASTM A312", "ASME BPE", "Stainless Tube", "Stainless Pipe"],
    keyTakeaways: [
      "A270 is sanitary tube for dairy, food and (with supplement S2) pharmaceutical service; it is the standard most often paired with ASME BPE.",
      "A269 is general-service seamless and welded tube, the usual choice for instrument tubing.",
      "A249 is welded tube for boilers, superheaters, heat exchangers and condensers.",
      "A312 is pipe, ordered by nominal size and schedule, for high-temperature and general corrosive process service.",
      "Tube standards are dimensioned by actual OD and wall; A312 by NPS and schedule. Fittings follow the same split."
    ],
    content: `
<h2>1. Four Standards, Two Product Families</h2>
<p>Buyers of electropolished stainless steel meet the same four ASTM numbers again and again: A270, A269, A249 and A312. They are often listed together on datasheets, which makes them look interchangeable. They are not. Three of them cover <strong>tube</strong>, dimensioned by actual outside diameter and wall thickness. One, A312, covers <strong>pipe</strong>, dimensioned by nominal pipe size (NPS) and schedule. Within the tube standards, each is written for a different service. Choosing the right one decides the tolerances, the tests, the finish options and the fittings that will match.</p>
<p>All four rely on general requirements standards for the common rules: ASTM A1016 for the tube standards and ASTM A999 for A312. These cover marking, test methods and the details that apply to every product in the family. Always check the edition your project requires.</p>

<h2>2. ASTM A270: Sanitary Tubing</h2>
<p>A270 covers seamless and welded austenitic and ferritic/austenitic stainless steel sanitary tubing intended for the dairy and food industry, with special surface finishes. Its supplementary requirement S2 defines pharmaceutical-quality tubing, with tighter requirements for the finish and for the product's suitability for that service.</p>
<ul>
<li><strong>Use for:</strong> dairy, food, beverage, brewery, cosmetics and pharmaceutical process lines, CIP, purified water and WFI.</li>
<li><strong>Finish:</strong> polished finishes are part of the standard; electropolishing is specified on top, usually through ASME BPE surface designations.</li>
<li><strong>Joining:</strong> orbital welding and hygienic clamp fittings.</li>
<li><strong>Grades:</strong> commonly TP304L and TP316L.</li>
</ul>
<p>For bioprocessing systems, A270 tube is normally also ordered to ASME BPE, which sets dimensions, tolerances, sulphur limits for 316L and surface designations such as SF1 and SF4. See <a href="/asme-bpe-electropolished-tubes/">ASME BPE electropolished tubes</a> and <a href="/sanitary-hygienic-ep-pipes/">sanitary EP pipes</a>.</p>

<h2>3. ASTM A269: General-Service Tubing</h2>
<p>A269 covers seamless and welded austenitic stainless steel tubing for general corrosion-resisting service and for low- or high-temperature service. It is the standard most often used for instrument tubing: impulse lines, sample lines, analyser and hydraulic tubing joined with compression fittings.</p>
<ul>
<li><strong>Use for:</strong> instrument and impulse lines, sample systems, chemical injection, hydraulic and pneumatic tubing, gas lines.</li>
<li><strong>Important property:</strong> hardness. Compression fittings seal by swaging a ferrule into the tube; fitting manufacturers usually set a maximum hardness, so specify annealed tube within it.</li>
<li><strong>Finish:</strong> bright annealed is common; electropolished tube to A269 is used where clean gas or high-purity sampling needs it. See <a href="/ultra-high-purity-ep-tubes/">ultra-high-purity EP tubes</a>.</li>
</ul>

<h2>4. ASTM A249: Welded Heat-Exchanger and Condenser Tube</h2>
<p>A249 covers welded austenitic steel tubes for boilers, superheaters, heat exchangers and condensers. The tubes are made from strip, welded without filler metal, and heat treated. The standard includes mechanical tests by lot, such as flattening, flange and reverse-bend tests, and requires a hydrostatic or non-destructive electric test on each tube.</p>
<ul>
<li><strong>Use for:</strong> shell-and-tube heat exchangers, condensers, evaporators and heating or cooling coils.</li>
<li><strong>In hygienic plants:</strong> heat exchangers in dairy, food and pharma use A249 welded tube, sometimes with an electropolished bore where the product side must be cleanable.</li>
<li><strong>Not for:</strong> general hygienic piping, where A270 with ASME BPE tolerances is the better fit.</li>
</ul>
<p>See <a href="/electropolished-welded-erw-pipes/">electropolished welded tube and pipe</a>.</p>

${cta('Not sure which standard your line list needs?', 'Send the service, sizes and grade; we supply ASTM A270, A269, A249 and A312 in 304, 304L, 316 and 316L and will quote against the standard that fits.')}

<h2>5. ASTM A312: Seamless, Welded and Heavily Cold-Worked Pipe</h2>
<p>A312 covers seamless, straight-seam welded and heavily cold-worked welded austenitic stainless steel pipe for high-temperature and general corrosive service. Pipe is ordered by NPS and schedule under ASME B36.19M, for example NPS 2 Sch 10S or Sch 40S. Under A999, wall thickness may be up to 12.5% below nominal at any point.</p>
<ul>
<li><strong>Use for:</strong> process, chemical, utility and steam lines joined with flanges, buttweld fittings or threaded connections.</li>
<li><strong>Electropolished A312 pipe:</strong> used where a process line needs a clean bore but is built to pipe dimensions, for example in chemical, specialty chemical and some pharmaceutical utility systems. See <a href="/electropolished-seamless-pipes/">electropolished seamless pipes</a>.</li>
<li><strong>Not for:</strong> orbital-welded hygienic systems built with tube fittings; pipe and tube ODs differ.</li>
</ul>

<h2>6. Side-by-Side Comparison</h2>
<table>
<thead><tr><th></th><th>A270</th><th>A269</th><th>A249</th><th>A312</th></tr></thead>
<tbody>
<tr><td>Product</td><td>Tube</td><td>Tube</td><td>Tube</td><td>Pipe</td></tr>
<tr><td>Seamless / welded</td><td>Both</td><td>Both</td><td>Welded</td><td>Both (and heavily cold-worked welded)</td></tr>
<tr><td>Sized by</td><td>OD × wall</td><td>OD × wall</td><td>OD × wall</td><td>NPS × schedule</td></tr>
<tr><td>Intended service</td><td>Sanitary: dairy, food; S2 pharma</td><td>General corrosion, low/high temperature; instrument</td><td>Boiler, superheater, heat exchanger, condenser</td><td>High-temperature and general corrosive</td></tr>
<tr><td>Typical joining</td><td>Orbital weld, hygienic clamp</td><td>Compression fittings, orbital weld</td><td>Expanded or welded into tube sheets</td><td>Flanges, buttweld, threaded</td></tr>
<tr><td>General requirements</td><td>A1016</td><td>A1016</td><td>A1016</td><td>A999</td></tr>
<tr><td>Often paired with</td><td>ASME BPE</td><td>Fitting maker's hardness limit</td><td>Exchanger design code</td><td>ASME B36.19M, B16.9, B16.5</td></tr>
</tbody>
</table>

<h2>7. Where ASME BPE Fits</h2>
<p>ASME BPE is not an ASTM product standard; it is the bioprocessing equipment standard. For tube it sets dimensions and tolerances, material requirements such as the sulphur range for 316L, and surface designations: SF1 (mechanically polished, Ra 0.51 µm / 20 µin maximum) and SF4 (mechanically polished and electropolished, Ra 0.38 µm / 15 µin maximum) are the most used. A typical bioprocessing order names both: "ASTM A270 S2 and ASME BPE, 316L, SF4". Our article on <a href="/blog/how-to-specify-electropolished-pipe/">how to specify electropolished pipe</a> shows a full specification line. If the drawing comes from Europe and names EN 10357 or DIN 11866 instead, our <a href="/blog/hygienic-tube-standards-compared/">guide to European hygienic tube standards</a> shows which of those lines can become an A270 order.</p>

<h2>8. Common Mistakes</h2>
<ul>
<li><strong>Ordering A312 pipe for a hygienic tube system.</strong> A 2 in pipe has a 2.375 in OD; a 2 in tube has a 2.000 in OD. The fittings will not match.</li>
<li><strong>Ordering A269 when sanitary tolerances are needed.</strong> General-service tolerances may not suit orbital welding to ASME BPE fittings.</li>
<li><strong>Listing several standards with "or".</strong> "A269/A270/A312" on an enquiry invites the cheapest interpretation. Name one standard per line.</li>
<li><strong>Leaving out the finish.</strong> None of these standards on its own means electropolished. State the designation or Ra.</li>
</ul>

<h2>9. Supply and Documents</h2>
<p>Sakshi Forge supplies sanitary tube to ASTM A270, seamless and welded tube to ASTM A269 and A249, and pipe to ASTM A312 in grades 304, 304L, 316 and 316L, with 904L supplied electropolished for acid and chloride service. Each heat carries an EN 10204 3.1 certificate traced to its heat number, with chemical analysis from a NABL-accredited laboratory; every length is PMI tested, and each electropolished lot has our internal Ra report. Our quality system is certified to ISO 9001:2015. Send your line list through the <a href="/contact-us/">contact page</a> and we quote within 30 minutes of a complete enquiry.</p>
`,
    faqs: [
      { q: "What is the difference between ASTM A270 and A269?", a: "A270 is sanitary tubing for dairy and food service, with supplement S2 for pharmaceutical quality, and is usually paired with ASME BPE. A269 is general-service tubing for corrosion-resisting and low- or high-temperature service and is the usual standard for instrument tubing." },
      { q: "Is ASTM A312 pipe or tube?", a: "Pipe. It is ordered by nominal pipe size and schedule under ASME B36.19M and joined with flanges, buttweld or threaded fittings. A270, A269 and A249 cover tube dimensioned by actual OD and wall." },
      { q: "What is ASTM A249 used for?", a: "Welded austenitic tubes for boilers, superheaters, heat exchangers and condensers. In hygienic plants it is used for heat exchanger tubes rather than general process piping." },
      { q: "Does ASTM A270 mean the tube is electropolished?", a: "No. A270 includes polished finishes, but electropolishing must be specified separately, usually as an ASME BPE surface designation such as SF4 or as a maximum Ra with electropolishing." },
      { q: "Which standard should I use for pharmaceutical WFI piping?", a: "Tube to ASTM A270 with supplement S2 and ASME BPE, in 316L with an SF4 electropolished bore, is the common specification." }
    ]
  },
  // Recovery guides (4 Dec 2026). Same search intent as old guide URLs that ranked before the rebuild;
  // .htaccess sends each old URL here with one 301. Numbers come from pages opened on 4 Dec 2026
  // (asme.org scope pages, projectmaterials.com, htpipe.com, twi-global.com, wermac.org, Wikipedia,
  // walmaystainless.com, sakysteel.com, tedametal.com, chinawqsteel.com) and the site's own B36.19M chart.
  {
    id: "industrial-flanges-guide-types-faces-classes",
    slug: "industrial-flanges-guide-types-faces-classes",
    seoTitle: "Industrial Flanges Guide: Types, Faces, Classes & Standards",
    title: "Industrial Flanges Guide: Types, Facings, Pressure Classes, Standards and How to Choose",
    category: "Standards & Specifications",
    date: "December 4, 2026",
    readTime: "10 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Industrial flanges explained: 10 flange types and where each fits, RF vs FF vs RTJ faces, B16.5 vs B16.47 classes, A182 grades and an RFQ checklist.",
    image: "",
    tags: ["Flanges", "ASME B16.5", "ASME B16.47", "Flange Types", "ASTM A182"],
    keyTakeaways: [
      "A flanged joint is three parts: two flanges, a gasket and the bolting. All three must follow the same standard and class.",
      "Weld neck flanges suit high pressure, high temperature and cyclic service; slip-on and socket weld flanges suit lighter duty.",
      "ASME B16.5 covers NPS 1/2 to 24 in seven classes (150 to 2500); ASME B16.47 covers NPS 26 to 60 in Series A and B.",
      "A class number is not a pressure. The allowed pressure falls as temperature rises and depends on the material group.",
      "For welded stainless lines, F304L and F316L forgings are the usual choice because of their low carbon."
    ],
    content: `
<h2>1. What a Flanged Joint Is</h2>
<p>A flange is a forged or plate ring that lets two lengths of pipe, or a pipe and a valve, be bolted together and taken apart again. The joint has three parts: the two flanges, a gasket between them, and the studs and nuts that squeeze the gasket. A leak-free joint needs all three to match: the same dimensional standard, the same pressure class, a facing that suits the gasket, and bolts of the right size and material. Most flange problems on site come from one of these four not matching, not from the flange itself.</p>
<p>This guide covers the flange types, the facings, the pressure classes of ASME B16.5 and B16.47, the forged stainless grades, and the details to put in an enquiry. If you are comparing ASME with European or Japanese flanges, read our separate guide on <a href="/blog/asme-b16-5-vs-en-1092-1-vs-jis-b2220-flanges/">ASME B16.5 vs EN 1092-1 vs JIS B2220</a>.</p>

<h2>2. The Ten Common Flange Types</h2>
<p>Flange types differ in how they attach to the pipe. That decides the strength of the joint, how it is welded and inspected, and where it belongs in a plant.</p>
<table>
<thead><tr><th>Type</th><th>How it attaches</th><th>Where it fits</th><th>Standard</th></tr></thead>
<tbody>
<tr><td><a href="/flanges/weld-neck-flanges/">Weld neck</a></td><td>Butt weld to the pipe; tapered hub</td><td>High pressure, high temperature, cyclic or vibrating lines. The butt weld can be radiographed</td><td>ASME B16.5 / B16.47</td></tr>
<tr><td><a href="/flanges/slip-on-flanges/">Slip-on</a></td><td>Pipe slides in; fillet welds inside and outside</td><td>Utility and lower-pressure process lines where easy alignment matters</td><td>ASME B16.5</td></tr>
<tr><td><a href="/flanges/socket-weld-flanges/">Socket weld</a></td><td>Pipe enters a socket; one outside fillet weld</td><td>Small-bore lines. Not for services where the gap behind the pipe can trap fluid</td><td>ASME B16.5</td></tr>
<tr><td><a href="/flanges/threaded-flanges/">Threaded</a></td><td>NPT taper thread, no welding</td><td>Where welding is not allowed or not practical, at low pressure and without vibration</td><td>ASME B16.5, threads to B1.20.1</td></tr>
<tr><td><a href="/flanges/lap-joint-flanges/">Lap joint</a></td><td>Loose ring behind a stub end welded to the pipe</td><td>Lines that are taken apart often; bolt holes can be turned to line up</td><td>ASME B16.5 with B16.9 or MSS SP-43 stub ends</td></tr>
<tr><td><a href="/flanges/blind-flanges/">Blind</a></td><td>No bore; bolts over an open end</td><td>Closing pipe ends, nozzles and test points</td><td>ASME B16.5</td></tr>
<tr><td><a href="/flanges/long-weld-neck-flanges/">Long weld neck</a></td><td>Extended neck welded into a vessel or line</td><td>Vessel and column nozzles</td><td>Project drawing, B16.5 facing and drilling</td></tr>
<tr><td><a href="/flanges/orifice-flanges/">Orifice</a></td><td>Weld neck or slip-on pair with pressure tap holes</td><td>Flow measurement across an orifice plate</td><td>ASME B16.36</td></tr>
<tr><td><a href="/flanges/spectacle-blind-flanges/">Spectacle blind</a></td><td>Plate held between two flanges</td><td>Positive isolation that is swung between open and closed</td><td>ASME B16.48</td></tr>
<tr><td><a href="/flanges/paddle-blind-spacer-flanges/">Paddle blind and spacer</a></td><td>Separate plates held between two flanges</td><td>Isolation in larger sizes where a spectacle is too heavy</td><td>ASME B16.48</td></tr>
</tbody>
</table>
<p>A simple rule covers most choices. Use weld neck flanges wherever the line is in pressure or temperature cycling, or where the piping specification asks for full radiography. Use slip-on flanges for utility water, air and low-pressure service. Keep socket weld and threaded flanges to small bores, and keep threaded joints away from vibration.</p>

${cta('Need flanges to a piping class?', 'Send the flange type, size, class, facing and grade. We reply with a quotation within 30 minutes of a complete enquiry.')}

<h2>3. Flange Facings: RF, FF and RTJ</h2>
<p>The facing is the part of the flange the gasket sits on. It must suit the gasket.</p>
<ul>
<li><strong>Raised face (RF).</strong> The most common facing. The gasket sits on a raised ring inside the bolt circle, which concentrates the bolt load on the gasket. It is used with spiral wound and sheet gaskets. On a 6-inch Class 150 flange the raised face is 1.5 mm high.</li>
<li><strong>Flat face (FF).</strong> The face is flat across its full width. It is used against flat-faced equipment flanges, with a full-face gasket, so the mating flange is not bent when the bolts are tightened.</li>
<li><strong>Ring type joint (RTJ).</strong> A machined groove holds a solid metal ring gasket. It is used at high pressure and temperature, typically Class 600 and above.</li>
</ul>
<p>Never bolt a raised face flange to a flat-faced cast flange without checking with the equipment maker, and never fit an RTJ ring into a raised face. State the facing and the gasket type on the order, because the facing finish is machined to suit the gasket.</p>

<h2>4. Pressure Classes: ASME B16.5 vs ASME B16.47</h2>
<p>ASME B16.5 is the standard for pipe flanges and flanged fittings up to NPS 24. Larger flanges are covered by ASME B16.47, which has two series with different sizes: see the <a href="/asme-b16-47-flange-dimensions/">ASME B16.47 dimension tables</a>.</p>
<table>
<thead><tr><th></th><th>ASME B16.5</th><th>ASME B16.47</th></tr></thead>
<tbody>
<tr><td>Sizes</td><td>NPS 1/2 to NPS 24</td><td>NPS 26 to NPS 60</td></tr>
<tr><td>Classes</td><td>150, 300, 400, 600, 900, 1500, 2500</td><td>75 (Series B only), 150, 300, 400, 600, 900</td></tr>
<tr><td>Series</td><td>One</td><td>Series A and Series B, with different dimensions and drilling</td></tr>
<tr><td>What the order must say</td><td>Type, NPS, class, facing, bore or schedule, grade</td><td>The same, plus Series A or B</td></tr>
</tbody>
</table>
<p>A class is a label, not a working pressure. Each class has a pressure–temperature table for each material group, and the allowed pressure falls as the temperature rises. A Class 150 flange in stainless steel at room temperature can hold more than the same flange at 300 °C. Always read the table for your material and design temperature.</p>
<p>Do not confuse flange classes with forged fitting classes. A Class 3000 socket weld fitting to ASME B16.11 has nothing to do with a Class 300 flange; the B16.11 number comes from the matching pipe wall. Our <a href="/asme-b16-11-forged-fittings/#class-and-schedule">ASME B16.11 guide</a> explains those classes, and the <a href="/flange-dimension-chart/">flange dimension chart</a> and <a href="/flange-bolt-chart/">flange bolt chart</a> give the B16.5 sizes.</p>

<h2>5. Forged Stainless Grades: ASTM A182</h2>
<p>Stainless steel flanges are forged to ASTM A182. The grades we supply are F304, F304L, F316 and F316L.</p>
<table>
<thead><tr><th>A182 grade</th><th>UNS</th><th>EN number</th><th>Tensile min (MPa)</th><th>Yield min (MPa)</th><th>Use it for</th></tr></thead>
<tbody>
<tr><td>F304</td><td>S30400</td><td>1.4301</td><td>515</td><td>205</td><td>General corrosion service</td></tr>
<tr><td>F304L</td><td>S30403</td><td>1.4307</td><td>485</td><td>170</td><td>Welded 304L lines</td></tr>
<tr><td>F316</td><td>S31600</td><td>1.4401</td><td>515</td><td>205</td><td>Chloride service, non-welded parts</td></tr>
<tr><td>F316L</td><td>S31603</td><td>1.4404</td><td>485</td><td>170</td><td>Welded 316L lines, pharma and chemical service</td></tr>
</tbody>
</table>
<p>The "L" grades have a lower carbon limit, which reduces the risk of corrosion along the weld after welding. That is why welded stainless systems usually call for F304L or F316L. Match the flange grade to the pipe grade: a 316L line needs F316L flanges, not F304. For any other grade, name it in your enquiry and we confirm before quoting.</p>
<p>Pressure ratings differ by grade within one class: see the <a href="/316-stainless-steel-flange/">316 stainless steel flange</a> page for F316 against F316L in bar, and <a href="/asme-b16-5-flanges/">ASME B16.5 flanges</a> for the classes and sizes the standard covers.</p>

<h2>6. How to Choose: Five Questions</h2>
<ol>
<li><strong>What pressure and temperature?</strong> These set the class, using the B16.5 table for the material group.</li>
<li><strong>Is the line welded, and how is it inspected?</strong> Full radiography points to weld neck flanges.</li>
<li><strong>Does it vibrate or cycle?</strong> Choose weld neck; avoid threaded.</li>
<li><strong>Is it taken apart often?</strong> Lap joint flanges with stub ends make alignment easy.</li>
<li><strong>What is it bolting to?</strong> A valve or vessel nozzle fixes the facing and drilling. Check the equipment drawing.</li>
</ol>

<h2>7. RFQ Checklist for Flanges</h2>
<ul>
<li>Flange type (weld neck, slip-on, blind and so on) and standard: ASME B16.5, or B16.47 with Series A or B.</li>
<li>Size (NPS) and class.</li>
<li>Facing (RF, FF or RTJ) and facing finish if your specification names one.</li>
<li>For weld neck flanges: the pipe schedule or bore, so the bore matches the pipe.</li>
<li>Material grade: A182 F304, F304L, F316 or F316L.</li>
<li>Quantity per size, and the inspection certificate needed (EN 10204 3.1).</li>
</ul>

<h2>8. Supply and Documents</h2>
<p>Sakshi Forge, Mumbai, supplies stainless steel flanges in A182 F304, F304L, F316 and F316L. Each heat carries an EN 10204 3.1 certificate traced to its heat number, with chemistry from a NABL-accredited laboratory, and every piece is PMI tested. Our quality system is certified to ISO 9001:2015. Browse the <a href="/flanges/">flanges range</a> or <a href="/stainless-steel-flanges/">stainless steel flanges</a>, then send your list through the <a href="/contact-us/">contact page</a>; we quote within 30 minutes of a complete enquiry.</p>

<div class="blog-mid-cta">
  <div class="blog-mid-cta-content">
    <p class="blog-mid-cta-title">Need stainless steel flanges?</p>
    <p>Weld neck, slip-on, blind, socket weld, threaded and lap joint flanges in A182 F304, F304L, F316 and F316L, with an EN 10204 3.1 certificate for every lot.</p>
  </div>
  <a href="/stainless-steel-flanges/" class="btn btn-primary blog-mid-cta-btn">See Stainless Steel Flanges</a>
</div>
`,
    faqs: [
      { q: "What are the main types of flanges?", a: "Weld neck, slip-on, socket weld, threaded, lap joint and blind flanges are the six basic types in ASME B16.5. Long weld neck, orifice (ASME B16.36) and line blanks such as spectacle blinds, paddle blinds and spacers (ASME B16.48) are used for special duties." },
      { q: "What is the difference between ASME B16.5 and B16.47?", a: "B16.5 covers flanges from NPS 1/2 to NPS 24 in Classes 150 to 2500. B16.47 covers NPS 26 to NPS 60 in two series, A and B, with different dimensions, so the series must be named on the order." },
      { q: "Does Class 150 mean 150 psi?", a: "No. The class is a rating label. The allowed pressure for each class depends on the material group and falls as temperature rises; the pressure-temperature tables in ASME B16.5 give the actual values." },
      { q: "When should I use a raised face or an RTJ flange?", a: "Raised face flanges with spiral wound or sheet gaskets are used for most service up to about Class 600. Ring type joint flanges, with a metal ring in a machined groove, are used for high pressure and high temperature, typically Class 600 and above." },
      { q: "Should I order F316 or F316L flanges?", a: "For welded 316L piping, order F316L. Its low carbon limit reduces the risk of corrosion next to the weld, and it matches the pipe grade." }
    ]
  },
  {
    id: "asme-b16-11-forged-fittings-guide",
    slug: "asme-b16-11-forged-fittings-guide",
    seoTitle: "ASME B16.11 Forged Fittings: Classes 2000–9000, SW and NPT",
    title: "ASME B16.11 Forged Fittings Guide: Pressure Classes, Socket Weld and Threaded Ends, Schedules and Ordering",
    category: "Standards & Specifications",
    date: "December 4, 2026",
    readTime: "9 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "ASME B16.11 explained: which classes exist for socket weld and threaded ends, class vs pipe schedule, sizes NPS 1/8 to 4, the 1.6 mm gap and an RFQ list.",
    image: "",
    tags: ["ASME B16.11", "Forged Fittings", "Socket Weld", "Threaded Fittings", "ASTM A182"],
    keyTakeaways: [
      "ASME B16.11 covers forged socket weld and threaded fittings from NPS 1/8 to NPS 4.",
      "Socket weld fittings come in Class 3000, 6000 and 9000; threaded fittings in Class 2000, 3000 and 6000.",
      "The class follows the wall of the matching pipe. For socket weld, Class 3000 suits Schedule 80 and Class 6000 suits Schedule 160.",
      "Leave about 1.6 mm (1/16 in) between the pipe end and the socket bottom before welding.",
      "Socket weld and threaded fittings have crevices, so they are not used in hygienic pharma or food lines."
    ],
    content: `
<h2>1. What ASME B16.11 Covers</h2>
<p>ASME B16.11, "Forged Fittings, Socket-Welding and Threaded", sets the ratings, dimensions, tolerances, marking and material rules for small-bore forged fittings. The current edition is B16.11-2021. It covers NPS 1/8 to NPS 4 (DN 6 to DN 100). The fittings include 90° and 45° elbows, tees, crosses, full and half couplings, caps, and threaded plugs and bushings.</p>
<p>These fittings are forged from bar or forging stock and machined. They are used on small process lines, drains, vents and instrument connections, where buttweld fittings would be too small to handle. For larger lines, buttweld fittings to ASME B16.9 take over; our <a href="/blog/butt-weld-vs-forged-fittings-guide/">buttweld vs forged fittings guide</a> compares the two.</p>

<h2>2. Which Classes Exist for Each End Type</h2>
<p>The class you can buy depends on the end type. This is the first thing to check on a piping specification.</p>
<table>
<thead><tr><th>End type</th><th>Classes</th><th>Size limits</th><th>Joint made by</th></tr></thead>
<tbody>
<tr><td>Socket weld (SW)</td><td>3000, 6000, 9000</td><td>Class 6000 and 9000 stop at NPS 2</td><td>Fillet weld around the pipe</td></tr>
<tr><td>Threaded (NPT)</td><td>2000, 3000, 6000</td><td>Higher classes in the smaller sizes</td><td>NPT taper thread to ASME B1.20.1</td></tr>
</tbody>
</table>
<p>A B16.11 class is not a flange class. A Class 3000 coupling and a Class 300 flange share nothing but the digits.</p>

<h2>3. Class vs Pipe Schedule</h2>
<p>The class of a forged fitting is based on the wall thickness of the pipe it is meant to join. The fitting bore must match the pipe bore; a 6000 fitting on Schedule 80 pipe, or a 3000 fitting on Schedule 160 pipe, leaves a step in the bore that weakens the joint and disturbs flow.</p>
<table>
<thead><tr><th>Fitting</th><th>Matching pipe wall</th><th>Note</th></tr></thead>
<tbody>
<tr><td>Socket weld Class 3000</td><td>Schedule 80 (80S for stainless)</td><td>Sources agree</td></tr>
<tr><td>Socket weld Class 6000</td><td>Schedule 160</td><td>Sources agree</td></tr>
<tr><td>Threaded Class 3000 and 6000</td><td>Check the B16.11 table</td><td>Supplier guides disagree; some pair 3000 with Sch 80, others with Sch 160</td></tr>
</tbody>
</table>
<p>For threaded fittings, published guides do not agree, so take the pairing from the correlation table in your copy of B16.11 and from your piping class, not from a supplier blog, including this one. The <a href="/pipe-schedule-chart/">pipe schedule chart</a> gives the B36.19M walls for Schedules 5S to XXS.</p>

${cta('Ordering forged fittings?', 'Send the fitting type, NPS, class, end type and grade. We reply with a quotation within 30 minutes of a complete enquiry.')}

<h2>4. When Class 6000 Is Worth It</h2>
<p>Class 3000 is the default for most small-bore process and utility piping. Choose Class 6000 when:</p>
<ul>
<li>the design pressure at design temperature is above what Class 3000 allows;</li>
<li>the piping specification calls for Schedule 160 pipe;</li>
<li>the line is high-pressure instrumentation or hydraulic service;</li>
<li>extra corrosion allowance is wanted, since the thicker wall gives more metal to lose.</li>
</ul>
<p>Class 9000 is used only with very heavy-wall pipe and only up to NPS 2.</p>

<h2>5. Socket Weld Ends: Mind the Gap</h2>
<p>A socket weld fitting has a recess the pipe slides into. Before welding, pull the pipe back so that about 1.6 mm (1/16 in) is left between the pipe end and the bottom of the socket. The gap lets the pipe expand with the heat of welding. Without it, the weld can crack as it cools. The joint is then closed with a fillet weld around the outside of the pipe, which can be checked by visual and surface examination (MT or PT).</p>
<p>The gap and the space between pipe and socket wall form a crevice. TWI notes that these areas are hard to clean, which makes socket weld fittings unsuitable for food and other hygienic service, and for fluids that could build up in the crevice.</p>

<h2>6. Threaded Ends</h2>
<p>Threaded B16.11 fittings use NPT taper threads to ASME B1.20.1. The thread seals as it is tightened, helped by a sealant or tape. Threaded joints are quick to make and need no welding, so they suit lines that are broken for maintenance or areas where hot work is not allowed. They are weaker under vibration and thermal cycling, where threads can loosen. For more on the trade-offs, read <a href="/blog/socket-weld-vs-threaded-fittings/">socket weld vs threaded fittings</a>.</p>

<h2>7. Materials</h2>
<p>Stainless forged fittings are made to ASTM A182. We supply F304, F304L, F316 and F316L; for welded systems the L grades are usual because of their low carbon. Match the fitting grade to the pipe grade. For any other grade, name it in your enquiry and we confirm before quoting.</p>

<h2>8. Not for Hygienic Lines</h2>
<p>Pharma, biotech, dairy and food plants avoid socket weld and threaded fittings in product contact, because of the crevices. Those lines use orbital-welded tube and tube fittings with a polished or electropolished bore. See our <a href="/electropolished-pipe-fittings/">electropolished fittings</a> and <a href="/electropolished-tubes/">electropolished tubes</a>.</p>

<h2>9. RFQ Checklist for B16.11 Fittings</h2>
<ul>
<li>Fitting type: elbow, tee, cross, coupling, cap, plug or bushing, with links such as <a href="/forged-fittings/socket-weld-fittings/">socket weld fittings</a>, <a href="/forged-fittings/threaded-fittings/">threaded fittings</a> or <a href="/forged-fittings/bull-plug/">bull plugs</a>.</li>
<li>Size (NPS); for reducing fittings, both sizes.</li>
<li>End type and class: SW 3000, SW 6000, NPT 3000 and so on.</li>
<li>The pipe schedule, so the bore matches.</li>
<li>Material grade: A182 F304, F304L, F316 or F316L.</li>
<li>Quantity, and the inspection certificate needed (EN 10204 3.1).</li>
</ul>

<h2>10. Supply and Documents</h2>
<p>Sakshi Forge, Mumbai, supplies ASME B16.11 forged fittings in A182 F304, F304L, F316 and F316L. Each heat carries an EN 10204 3.1 certificate traced to its heat number, with chemistry from a NABL-accredited laboratory, and every piece is PMI tested. Our quality system is certified to ISO 9001:2015. See the <a href="/asme-b16-11-forged-fittings/">B16.11 fittings page</a> and the range of <a href="/forged-fittings/">high pressure forged steel fittings</a>, or send your list through the <a href="/contact-us/">contact page</a>.</p>

<div class="blog-mid-cta">
  <div class="blog-mid-cta-content">
    <p class="blog-mid-cta-title">Need B16.11 forged fittings?</p>
    <p>Elbows, tees, couplings, caps, plugs, unions and outlets in A182 F304, F304L, F316 and F316L. Quote in 30 minutes, 24×7.</p>
  </div>
  <a href="/forged-fittings/" class="btn btn-primary blog-mid-cta-btn">See Forged Fittings</a>
</div>
`,
    faqs: [
      { q: "What sizes does ASME B16.11 cover?", a: "NPS 1/8 to NPS 4 (DN 6 to DN 100). Socket weld Class 6000 and Class 9000 fittings stop at NPS 2." },
      { q: "What is the difference between Class 3000 and Class 6000 fittings?", a: "Class 6000 fittings have a thicker wall and match heavier pipe. For socket weld fittings, Class 3000 matches Schedule 80 pipe and Class 6000 matches Schedule 160 pipe." },
      { q: "Which classes are available for threaded fittings?", a: "Threaded B16.11 fittings are made in Class 2000, 3000 and 6000. Socket weld fittings are made in Class 3000, 6000 and 9000." },
      { q: "Why leave a gap in a socket weld joint?", a: "A gap of about 1.6 mm (1/16 in) between the pipe end and the socket bottom lets the pipe expand during welding. Without it, the fillet weld can crack as it cools." },
      { q: "Can B16.11 fittings be used in pharmaceutical piping?", a: "Not in product contact. The socket gap and threads form crevices that are hard to clean, so hygienic lines use orbital-welded tube and polished or electropolished tube fittings." }
    ]
  },
  {
    id: "socket-weld-vs-threaded-fittings",
    slug: "socket-weld-vs-threaded-fittings",
    seoTitle: "Socket Weld vs Threaded Fittings: Which to Use and When",
    title: "Socket Weld vs Threaded Fittings: Leak Path, Vibration, Inspection, Hygiene and How to Choose",
    category: "Fabrication & QA",
    date: "December 4, 2026",
    readTime: "8 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Socket weld vs threaded fittings compared: leak path, crevice, vibration, inspection, maintenance and hygiene, with B16.11 classes and a decision table.",
    image: "",
    tags: ["Socket Weld Fittings", "Threaded Fittings", "ASME B16.11", "NPT", "Small Bore Piping"],
    keyTakeaways: [
      "Both are forged small-bore fittings to ASME B16.11; the difference is how the joint is made.",
      "Socket weld joints are sealed by a fillet weld and hold up better to vibration and thermal cycling.",
      "Threaded joints need no welding and come apart easily, but the thread is a leak path under vibration.",
      "Both have crevices, so neither is used in hygienic pharma or food lines.",
      "NPT and BSP threads look alike but do not seal together. Name the thread standard on the order."
    ],
    content: `
<h2>1. The Short Answer</h2>
<p>Use socket weld fittings on small-bore process lines that see pressure, heat cycles or vibration, and that are not taken apart. Use threaded fittings where welding is not allowed or not practical, where the line must come apart for maintenance, and where the service is mild. Use neither in hygienic product lines; those need orbital-welded tube.</p>

<h2>2. How Each Joint Is Made</h2>
<p><strong>Socket weld.</strong> The pipe slides into a recess in the fitting. The fitter pulls it back to leave a gap of about 1.6 mm (1/16 in) at the bottom of the socket, so the pipe can expand with the heat of welding, then closes the joint with a fillet weld around the outside of the pipe.</p>
<p><strong>Threaded.</strong> The pipe end and the fitting carry matching taper threads, NPT to ASME B1.20.1 in most plants. The joint seals as the taper is tightened, helped by thread sealant or tape. No welding, no hot-work permit.</p>
<p>Both types are made to ASME B16.11 in sizes from NPS 1/8 to NPS 4. Socket weld fittings come in Class 3000, 6000 and 9000; threaded fittings in Class 2000, 3000 and 6000. Our <a href="/asme-b16-11-forged-fittings/#class-and-schedule">ASME B16.11 guide</a> explains the classes.</p>

<h2>3. Side-by-Side Comparison</h2>
<table>
<thead><tr><th></th><th>Socket weld</th><th>Threaded</th></tr></thead>
<tbody>
<tr><td>Joint made by</td><td>Fillet weld around the pipe</td><td>Taper thread plus sealant</td></tr>
<tr><td>Welding</td><td>Yes; needs a welder and often a hot-work permit</td><td>No</td></tr>
<tr><td>Leak path</td><td>Sealed by the weld</td><td>Along the thread; depends on make-up and sealant</td></tr>
<tr><td>Vibration and thermal cycling</td><td>Good</td><td>Poor; threads can loosen</td></tr>
<tr><td>Crevice</td><td>Gap at the socket bottom</td><td>At the thread root</td></tr>
<tr><td>Inspection after fitting</td><td>Visual plus MT or PT on the fillet weld</td><td>Visual only</td></tr>
<tr><td>Taking apart</td><td>Cut the weld</td><td>Unscrew</td></tr>
<tr><td>Classes (B16.11)</td><td>3000, 6000, 9000</td><td>2000, 3000, 6000</td></tr>
<tr><td>Hygienic service</td><td>No</td><td>No</td></tr>
</tbody>
</table>
<p>Many piping specifications limit socket weld fittings to NPS 2 and threaded fittings to about NPS 1 1/2. Your project specification decides; follow it rather than any general rule.</p>

${cta('Need SW or threaded fittings?', 'Send the fitting list with NPS, class, end type and grade. We quote within 30 minutes of a complete enquiry.')}

<h2>4. When Threaded Is the Right Choice</h2>
<ul>
<li>Areas where hot work is not allowed or is costly to permit.</li>
<li>Instrument hook-ups, drains and vents that are opened for maintenance.</li>
<li>Low-pressure utility service such as air and water, without vibration.</li>
<li>Galvanised or other coated pipe that should not be welded.</li>
</ul>

<h2>5. When Socket Weld Is the Right Choice</h2>
<ul>
<li>Small-bore process lines in pressure service.</li>
<li>Lines near pumps and compressors, where vibration would loosen threads.</li>
<li>Hot lines with thermal cycles.</li>
<li>Services where a thread leak would be a safety risk, and where the joint must be examined after welding.</li>
</ul>

<h2>6. When Neither Fits</h2>
<p>For lines above NPS 2 or so, buttweld fittings to ASME B16.9 are usual; they give a full-penetration weld that can be radiographed. For hygienic service, TWI notes that the crevices of socket weld joints are hard to clean, which is why food and pharma plants avoid them. Threads have the same problem. Hygienic lines use tube joined by orbital butt welds, with a polished or electropolished bore; see our <a href="/electropolished-tubes/">electropolished tubes</a> and <a href="/electropolished-pipe-fittings/">electropolished fittings</a>.</p>

<h2>7. Common Mistakes</h2>
<ul>
<li><strong>No gap in the socket.</strong> Bottoming the pipe in the socket before welding can crack the fillet weld as it cools.</li>
<li><strong>Mixing thread standards.</strong> NPT (ASME B1.20.1) and BSP taper threads (ISO 7-1) have different thread angles and pitches. They may start together but will not seal. Name the thread standard on the order.</li>
<li><strong>Mismatched class and schedule.</strong> A socket weld Class 3000 fitting matches Schedule 80 pipe; a Class 6000 matches Schedule 160. The wrong pair leaves a step in the bore.</li>
<li><strong>Grade mismatch.</strong> A 316L line needs F316L fittings. Mixing grades weakens corrosion resistance at the joint.</li>
</ul>

<h2>8. RFQ Checklist</h2>
<ul>
<li>Fitting type and size (NPS); both sizes for reducing fittings.</li>
<li>End type: socket weld, or threaded with the thread standard (NPT).</li>
<li>Class: SW 3000, 6000 or 9000; threaded 2000, 3000 or 6000.</li>
<li>Pipe schedule, for socket weld bore matching.</li>
<li>Grade: A182 F304, F304L, F316 or F316L.</li>
<li>Quantity and the inspection certificate needed (EN 10204 3.1).</li>
</ul>

<h2>9. Supply and Documents</h2>
<p>Sakshi Forge, Mumbai, supplies <a href="/forged-fittings/socket-weld-fittings/">socket weld fittings</a> and <a href="/forged-fittings/threaded-fittings/">threaded fittings</a> to ASME B16.11 in A182 F304, F304L, F316 and F316L. Each heat carries an EN 10204 3.1 certificate traced to its heat number, and every piece is PMI tested. Send your list through the <a href="/contact-us/">contact page</a> and we quote within 30 minutes of a complete enquiry.</p>
`,
    faqs: [
      { q: "Which is stronger, socket weld or threaded?", a: "A socket weld joint is sealed by a fillet weld and handles vibration and thermal cycling better. A threaded joint relies on the thread and sealant, so it is more likely to leak or loosen under vibration." },
      { q: "Why are socket weld fittings not used in food or pharma lines?", a: "The gap at the bottom of the socket and the space around the pipe form a crevice that is hard to clean. Hygienic lines use orbital-welded tube with a polished or electropolished bore instead." },
      { q: "What size limit applies to socket weld and threaded fittings?", a: "ASME B16.11 covers NPS 1/8 to NPS 4, but many piping specifications limit socket weld fittings to NPS 2 and threaded fittings to about NPS 1 1/2. Follow your project specification." },
      { q: "Can I use BSP fittings on NPT pipe?", a: "No. NPT and BSP taper threads have different thread angles and pitches. They may engage for a turn or two but will not seal properly." },
      { q: "How are socket weld joints inspected?", a: "By visual examination and surface methods such as magnetic particle (MT) or liquid penetrant (PT) testing on the fillet weld. Threaded joints can only be checked visually." }
    ]
  },
  {
    id: "asme-b16-5-vs-en-1092-1-vs-jis-b2220-flanges",
    slug: "asme-b16-5-vs-en-1092-1-vs-jis-b2220-flanges",
    seoTitle: "ASME B16.5 vs EN 1092-1 vs JIS B2220 Flanges Compared",
    title: "ASME vs DIN (EN 1092-1) vs JIS Flanges: Sizes, Pressure Ratings, Dimensions and Why They Do Not Mix",
    category: "Standards & Specifications",
    date: "December 4, 2026",
    readTime: "7 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "ASME, EN (DIN) and JIS flanges compared: NPS vs DN vs A sizes, Class vs PN vs K ratings, a 6-inch dimension table and why they do not bolt together.",
    image: "",
    tags: ["Flange Standards", "ASME B16.5", "EN 1092-1", "JIS B2220", "DIN Flanges"],
    keyTakeaways: [
      "ASME B16.5 sizes flanges by NPS and rates them by Class; EN 1092-1 uses DN and PN; JIS B2220 uses A sizes and K ratings.",
      "EN 1092-1 replaced the older national DIN flange standards, though many drawings still say DIN.",
      "Near 6 inch / DN 150 the three look alike, but bolt circles, bolt threads and face heights differ.",
      "Class, PN and K ratings line up only roughly; actual ratings depend on the material group and temperature.",
      "Never mix standards in one joint. Match the flange to the valve or equipment it bolts to."
    ],
    content: `
<h2>1. Three Flange Systems</h2>
<p>Most industrial flanges follow one of three families. ASME B16.5 is used across the Americas and on international oil, gas and chemical projects. EN 1092-1 is the European standard; it replaced the older national DIN flange standards, which is why European drawings and older equipment often still say "DIN". JIS B2220 is used on Japanese-designed plant across Asia. Each family has its own size system, rating system and bolting, and they are not interchangeable.</p>
<p>We supply flanges to ASME B16.5. The European and Japanese standards are shown here so you can tell them apart and avoid ordering the wrong one. For the ASME flange types and classes, see our <a href="/blog/industrial-flanges-guide-types-faces-classes/">industrial flanges guide</a>.</p>

<h2>2. How Each System Works</h2>
<table>
<thead><tr><th></th><th>ASME B16.5</th><th>EN 1092-1 (formerly DIN)</th><th>JIS B2220</th></tr></thead>
<tbody>
<tr><td>Size system</td><td>NPS, in inches</td><td>DN, in millimetres</td><td>A (mm) or B (inch) sizes</td></tr>
<tr><td>Rating system</td><td>Class 150 to 2500</td><td>PN 2.5 to PN 400</td><td>5K to 63K</td></tr>
<tr><td>Bolts</td><td>Inch (UNC)</td><td>Metric (ISO)</td><td>Metric (ISO)</td></tr>
<tr><td>Where you meet it</td><td>Americas, international projects</td><td>Europe, European-designed plant</td><td>Japan, Japanese-designed plant in Asia</td></tr>
</tbody>
</table>
<p>The rating names mean different things. An ASME class is a label tied to a pressure–temperature table. A PN number is close to the pressure in bar at reference temperature. A JIS K number refers to a pressure in kgf/cm². None of them is a working pressure without the table for your material and temperature.</p>

<h2>3. Same Size, Different Flange: 6-inch / DN 150 / 150A</h2>
<p>The danger is greatest around 6 inch, where the three look almost the same. The table compares weld neck flanges at the common low-pressure rating of each standard.</p>
<table>
<thead><tr><th></th><th>ASME Class 150</th><th>EN PN 16</th><th>JIS 10K</th></tr></thead>
<tbody>
<tr><td>Flange OD</td><td>279 mm</td><td>285 mm</td><td>280 mm</td></tr>
<tr><td>Bolt circle</td><td>241.3 mm</td><td>240 mm</td><td>240 mm</td></tr>
<tr><td>Number of bolts</td><td>8</td><td>8</td><td>8</td></tr>
<tr><td>Bolt size</td><td>3/4 in UNC</td><td>M20</td><td>M20</td></tr>
<tr><td>Bolt hole diameter</td><td>22.2 mm</td><td>22 mm</td><td>23 mm</td></tr>
<tr><td>Flange thickness</td><td>23.9 mm, without the raised face</td><td>22 mm</td><td>22 mm</td></tr>
<tr><td>Raised face height</td><td>1.5 mm</td><td>3 mm</td><td>2 mm</td></tr>
</tbody>
</table>
<p class="source-note">ASME sizes from our <a href="/flange-dimension-chart/">flange dimension chart</a>, EN and JIS sizes from the Wermac tables for <a href="https://www.wermac.org/din/dim_wn_flg_pn16.html" target="_blank" rel="noopener">EN 1092-1 PN 16</a> and <a href="https://www.wermac.org/societies/jis_flg_dim_10k.html" target="_blank" rel="noopener">JIS B2220 10K</a>. Check the current edition of each standard before design use.</p>
<p>A 1.3 mm difference in bolt circle and a switch from inch to metric threads is enough to make a joint impossible to bolt properly, or worse, possible to force. Bolts forced through mismatched holes load the flange unevenly and the gasket does not seat.</p>

${cta('Bolting to an ASME valve or nozzle?', 'Send the flange type, NPS, class, facing and grade. We quote ASME B16.5 flanges within 30 minutes of a complete enquiry.')}

<h2>4. Ratings Line Up Only Roughly</h2>
<table>
<thead><tr><th>Service level</th><th>ASME B16.5</th><th>EN 1092-1</th><th>JIS B2220</th></tr></thead>
<tbody>
<tr><td>Low-pressure utility</td><td>Class 150</td><td>PN 10 / PN 16</td><td>10K</td></tr>
<tr><td>Medium-pressure process</td><td>Class 300</td><td>PN 40</td><td>20K / 30K</td></tr>
<tr><td>High-pressure process</td><td>Class 600</td><td>PN 100</td><td>63K</td></tr>
<tr><td>Very high pressure</td><td>Class 1500</td><td>PN 250</td><td>No equivalent</td></tr>
<tr><td>Extreme pressure</td><td>Class 2500</td><td>PN 400</td><td>No equivalent</td></tr>
</tbody>
</table>
<p>These pairs are approximate service levels, not equivalences. The actual pressure each flange can hold depends on its material group and temperature, so a Class 150 flange and a PN 16 flange can be rated differently at the same temperature.</p>

<h2>5. Rules That Prevent Mistakes</h2>
<ul>
<li><strong>Match the equipment.</strong> The flange standard is set by the valve, pump or vessel nozzle it bolts to. Read the equipment data sheet before ordering pipe flanges.</li>
<li><strong>Never mix standards in one joint.</strong> Even when holes almost line up, the bolting and face height differ.</li>
<li><strong>Write the full standard.</strong> "6 in Class 150 RF weld neck, ASME B16.5, Sch 40S bore" leaves no room for doubt. "6 in flange" does.</li>
<li><strong>Watch "DIN" on old drawings.</strong> If a drawing calls up a DIN flange number, the current standard is EN 1092-1. Agree the standard with your engineer before you buy.</li>
<li><strong>Use adapter spools, not forced bolts.</strong> Where an ASME line must meet EN equipment, an engineered adapter piece with one flange of each standard is the safe answer.</li>
</ul>

<h2>6. What to Put in the RFQ</h2>
<ul>
<li>Standard: ASME B16.5.</li>
<li>Flange type, NPS and class.</li>
<li>Facing (RF, FF or RTJ) and bore or pipe schedule for weld neck flanges.</li>
<li>Grade: A182 F304, F304L, F316 or F316L.</li>
<li>Quantity and the inspection certificate needed (EN 10204 3.1).</li>
</ul>

<h2>7. Supply and Documents</h2>
<p>Sakshi Forge, Mumbai, supplies <a href="/asme-b16-5-flanges/">ASME B16.5 flanges</a> in A182 F304, F304L, F316 and F316L, with an EN 10204 3.1 certificate traced to heat number and PMI on every piece. The <a href="/flange-dimension-chart/">flange dimension chart</a> and <a href="/flange-bolt-chart/">bolt chart</a> give B16.5 sizes. Send your list through the <a href="/contact-us/">contact page</a>.</p>
`,
    faqs: [
      { q: "Are DIN and EN 1092-1 flanges the same?", a: "EN 1092-1 is the European standard that replaced the older national DIN flange standards. Many drawings still say DIN, but the current standard for European steel flanges is EN 1092-1." },
      { q: "Can an ASME Class 150 flange bolt to a PN 16 flange?", a: "Not safely. At 6 inch / DN 150 the bolt circles are 241.3 mm and 240 mm, and the bolts are 3/4 in UNC versus M20. The holes nearly line up, but the joint cannot be bolted correctly." },
      { q: "What does 10K mean on a JIS flange?", a: "K is the JIS B2220 rating. 10K is a common low-pressure rating, roughly the service level of ASME Class 150 or EN PN 10/16, but the ratings are not equivalent." },
      { q: "Is PN the pressure in bar?", a: "A PN number is close to the pressure in bar at the reference temperature, but the allowed pressure depends on the material group and falls at higher temperature. Check the EN 1092-1 tables." },
      { q: "Which flange standard do you supply?", a: "We supply flanges to ASME B16.5 in A182 F304, F304L, F316 and F316L. EN and JIS flanges are described here only so buyers can tell the standards apart." }
    ]
  },
  {
    id: "stainless-steel-pipe-vs-tube",
    slug: "stainless-steel-pipe-vs-tube",
    seoTitle: "Stainless Steel Pipe vs Tube: Sizes, Standards, Tolerances",
    title: "Stainless Steel Pipe vs Tube: How They Are Sized, Which Standards Apply, and Why the Difference Matters",
    category: "Standards & Specifications",
    date: "December 4, 2026",
    readTime: "8 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Stainless pipe vs tube: NPS and schedule vs exact OD and wall, worked size examples, A312 vs A269/A270, wall tolerance and how to order each.",
    image: "",
    tags: ["Pipe vs Tube", "NPS", "ASME B36.19M", "ASTM A312", "ASTM A270"],
    keyTakeaways: [
      "Pipe is ordered by nominal size (NPS) and schedule; tube is ordered by exact outside diameter and wall.",
      "The OD of a pipe is fixed for each NPS: NPS 1/2 is 21.34 mm, while a 1/2 in tube is 12.70 mm OD.",
      "Stainless pipe is usually ASTM A312; process and hygienic tube is ASTM A269 or A270.",
      "Tube standards hold tighter OD and wall tolerances, which compression fittings and orbital welding need.",
      "Mixing the two systems on one order is a common and costly mistake. Always state which one you mean."
    ],
    content: `
<h2>1. The Short Answer</h2>
<p>A pipe is a pressure conduit sized by a nominal number and a schedule. A tube is a conduit sized by its exact outside diameter and wall thickness. The two look the same on a rack, but they are ordered, toleranced and joined differently, and a "1-inch pipe" and a "1-inch tube" are not the same size.</p>

<h2>2. Two Sizing Systems</h2>
<p><strong>Pipe</strong> follows ASME B36.19M for stainless steel. The nominal pipe size (NPS) is a label, not a measurement. For each NPS the outside diameter is fixed, and the wall changes with the schedule (5S, 10S, 40S, 80S and so on). So an NPS 2 pipe always has a 60.33 mm OD; only the bore changes when you go from Schedule 10S to 40S.</p>
<p><strong>Tube</strong> is sized by what you measure. A 1 in tube has a 25.40 mm OD; a 2 in tube has a 50.80 mm OD. The wall is stated separately, in millimetres, inches or gauge.</p>

<h2>3. Worked Size Examples</h2>
<p>This table puts the two systems side by side. Pipe OD values come from ASME B36.19M, as given in our <a href="/pipe-schedule-chart/">pipe schedule chart</a>; tube OD is the stated inch size converted to millimetres.</p>
<table>
<thead><tr><th>Called</th><th>Pipe OD (NPS)</th><th>Tube OD (inch size)</th><th>Difference</th></tr></thead>
<tbody>
<tr><td>1/2"</td><td>21.34 mm</td><td>12.70 mm</td><td>8.64 mm</td></tr>
<tr><td>1"</td><td>33.40 mm</td><td>25.40 mm</td><td>8.00 mm</td></tr>
<tr><td>2"</td><td>60.33 mm</td><td>50.80 mm</td><td>9.53 mm</td></tr>
<tr><td>4"</td><td>114.30 mm</td><td>101.60 mm</td><td>12.70 mm</td></tr>
</tbody>
</table>
<p>If a drawing says "2 inch" and the buyer orders pipe while the designer meant tube, the parts will not fit the ferrules, compression fittings or weld fittings on site. Always write the OD in millimetres next to the nominal size.</p>
<p>The walls change with schedule too. An NPS 2 pipe has a 2.77 mm wall in Schedule 10S and 3.91 mm in Schedule 40S, so the same pipe size can carry very different pressures.</p>

${cta('Not sure if you need pipe or tube?', 'Send the drawing line or the OD × wall you measured. We confirm the standard and quote within 30 minutes of a complete enquiry.')}

<h2>4. Which Standards Apply</h2>
<table>
<thead><tr><th>Product</th><th>Usual ASTM standard</th><th>Sized by</th><th>Typical use</th></tr></thead>
<tbody>
<tr><td>Stainless pipe</td><td>A312 (seamless, welded and heavily cold-worked welded)</td><td>NPS × schedule</td><td>Process piping, utilities, pressure systems</td></tr>
<tr><td>General-service tube</td><td>A269 (seamless and welded)</td><td>OD × wall</td><td>Instrument and process tubing, compression fittings</td></tr>
<tr><td>Sanitary tube</td><td>A270 (seamless and welded)</td><td>OD × wall</td><td>Dairy, food and pharma lines, with polished or electropolished finishes</td></tr>
<tr><td>Heat-exchanger tube</td><td>A249 (welded)</td><td>OD × wall</td><td>Boiler, superheater, heat-exchanger and condenser tube</td></tr>
</tbody>
</table>
<p>Our guide to <a href="/blog/astm-a270-vs-a269-vs-a249-vs-a312/">A270 vs A269 vs A249 vs A312</a> compares their scope and tests in more detail.</p>

<h2>5. Tolerances: Why Tube Is "Tighter"</h2>
<p>Pipe is made for pressure. ASME B36.19M walls are nominal, and pipe specifications allow the wall to run up to 12.5% under nominal. The designer allows for that when choosing the schedule.</p>
<p>Tube is made to fit. Tube standards hold the OD and wall much closer, because compression fittings, ferrules and orbital weld heads need a predictable outside diameter. A tube that is slightly oval or oversize will not seal in a compression fitting or will give an uneven orbital weld.</p>

<h2>6. Which Is Stronger?</h2>
<p>Supplier guides disagree on this, and the honest answer is that neither is "stronger" by itself. Strength comes from the grade, the wall thickness and the diameter. A heavy-schedule pipe holds more pressure than a thin-wall tube of similar size; a thick-wall tube can outperform a light-schedule pipe. Compare the actual OD and wall, not the label.</p>

<h2>7. Where Each Belongs</h2>
<ul>
<li><strong>Pipe:</strong> process and utility lines, pressure piping to a piping class, larger sizes, lines joined with flanges and buttweld fittings.</li>
<li><strong>Tube:</strong> instrument lines, heat exchangers, and hygienic lines in pharma, biotech, dairy and food, where an exact OD and a smooth bore matter.</li>
<li><strong>Electropolished:</strong> both exist. See <a href="/astm-a312-electropolished-pipes/">A312 electropolished pipes</a> and <a href="/astm-a270-electropolished-tubes/">A270 electropolished tubes</a>.</li>
</ul>

<h2>8. How to Order Each</h2>
<ul>
<li><strong>Pipe:</strong> "ASTM A312 TP316L, NPS 2, Schedule 10S, seamless (or welded), length, finish."</li>
<li><strong>Tube:</strong> "ASTM A270 316L, 50.80 mm OD × 1.65 mm wall, finish SF1 or SF4, length."</li>
<li>Name the inspection certificate needed (EN 10204 3.1) and the quantity in metres.</li>
</ul>

<h2>9. Supply and Documents</h2>
<p>Sakshi Forge, Mumbai, supplies stainless pipe to ASTM A312 and tube to A269, A270 and A249 in 304, 304L, 316 and 316L, with 904L supplied electropolished. Each heat carries an EN 10204 3.1 certificate traced to its heat number, with chemistry from a NABL-accredited laboratory, and every length is PMI tested. See <a href="/stainless-steel-pipes/">stainless steel pipes</a>, <a href="/electropolished-tubes/">electropolished tubes</a> and the <a href="/resources/ep-pipe-size-chart/">EP pipe size chart</a>, or send your list through the <a href="/contact-us/">contact page</a>.</p>
`,
    faqs: [
      { q: "What is the main difference between pipe and tube?", a: "Pipe is sized by nominal pipe size (NPS) and schedule, with a fixed OD for each NPS. Tube is sized by its exact outside diameter and wall thickness." },
      { q: "Is a 1 inch pipe the same as a 1 inch tube?", a: "No. An NPS 1 pipe has a 33.40 mm OD; a 1 inch tube has a 25.40 mm OD. Always state the OD in millimetres on the order." },
      { q: "Which ASTM standard covers stainless pipe and which covers tube?", a: "Stainless pipe is usually ordered to ASTM A312. General-service tube is A269, sanitary tube is A270, and welded heat-exchanger tube is A249." },
      { q: "Why do tubes have tighter tolerances than pipes?", a: "Tubes are joined with compression fittings, ferrules and orbital welds, which need a predictable OD and wall. Pipe walls are nominal, and pipe specifications allow the wall to run up to 12.5% under nominal." },
      { q: "Is pipe stronger than tube?", a: "Not by definition. Pressure capacity depends on grade, OD and wall thickness. Compare the actual dimensions rather than the name." }
    ]
  },
  {
    id: "stainless-steel-pipe-price-per-kg-explained",
    slug: "stainless-steel-pipe-price-per-kg-explained",
    seoTitle: "Stainless Steel Pipe Price per Kg: How It Is Built Up",
    title: "Stainless Steel Pipe Price per Kg: The Weight Formula, What Moves the Rate, and How to Compare Quotes",
    category: "Standards & Specifications",
    date: "December 4, 2026",
    readTime: "8 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "How a stainless pipe price per kg is built: the kg/m formula with worked examples, the cost drivers from nickel to EP, and how to compare quotes.",
    image: "",
    tags: ["SS Pipe Price", "Price per Kg", "Pipe Weight Formula", "Stainless Steel", "RFQ"],
    keyTakeaways: [
      "Weight per metre = (OD − wall) × wall × 0.02491, with OD and wall in millimetres, for austenitic stainless at 7.93 g/cm³.",
      "An NPS 2 Schedule 10S pipe weighs about 3.97 kg/m; the same size in Schedule 40S is about 5.50 kg/m.",
      "Grade sets most of the metal cost: nickel and molybdenum make 316L dearer than 304L.",
      "Seamless vs welded, finish, electropolishing, tests and documents all add to the rate.",
      "Compare quotes on the same basis: grade, standard, route, size, finish, tests, theoretical or actual weight."
    ],
    content: `
<h2>1. Why Pipe Is Priced per Kilogram</h2>
<p>Stainless pipe is often quoted per kilogram because the metal is the largest part of its cost. A rate per kg lets a supplier quote one figure for many sizes of the same grade and route. The buyer then needs two things to compare offers: the weight per metre of each size, and a clear view of what is and is not included in the rate.</p>
<p>This guide does not give prices. Rates change with the metal market and with each specification. It shows how the price is built so you can read a quotation and compare offers fairly.</p>

<h2>2. The Weight Formula</h2>
<p>For austenitic stainless steel (304, 304L, 316, 316L), the weight of round pipe per metre is:</p>
<p><strong>kg/m = (OD − WT) × WT × 0.02491</strong></p>
<p>OD and WT (wall thickness) are in millimetres. The constant 0.02491 is π × 7.93 ÷ 1000, where 7.93 g/cm³ is the density used for these grades. The same formula is used by several published calculators; our <a href="/resources/ss-pipe-weight-calculator/">SS pipe weight calculator</a> does the arithmetic for any size.</p>

<h2>3. Worked Examples</h2>
<p>OD and wall come from ASME B36.19M, as listed in our <a href="/pipe-schedule-chart/">pipe schedule chart</a>. Weights are calculated with the formula above and rounded.</p>
<table>
<thead><tr><th>Size</th><th>OD (mm)</th><th>Wall (mm)</th><th>kg/m</th><th>kg per 6 m length</th></tr></thead>
<tbody>
<tr><td>NPS 1/2, Sch 40S</td><td>21.34</td><td>2.77</td><td>1.28</td><td>7.7</td></tr>
<tr><td>NPS 1, Sch 10S</td><td>33.40</td><td>2.77</td><td>2.11</td><td>12.7</td></tr>
<tr><td>NPS 2, Sch 10S</td><td>60.33</td><td>2.77</td><td>3.97</td><td>23.8</td></tr>
<tr><td>NPS 2, Sch 40S</td><td>60.33</td><td>3.91</td><td>5.50</td><td>33.0</td></tr>
<tr><td>NPS 4, Sch 10S</td><td>114.30</td><td>3.05</td><td>8.45</td><td>50.7</td></tr>
<tr><td>NPS 4, Sch 40S</td><td>114.30</td><td>6.02</td><td>16.24</td><td>97.4</td></tr>
</tbody>
</table>
<p>Two lessons follow. First, moving from Schedule 10S to 40S on NPS 2 adds almost 40% more metal, so the price per metre rises even if the price per kg does not. Second, a buyer comparing a per-metre offer with a per-kg offer must convert one into the other with these weights before deciding which is cheaper.</p>

${cta('Comparing pipe offers?', 'Send the grade, standard, size and length list. We quote within 30 minutes of a complete enquiry and state what the rate includes.')}

<h2>4. What Moves the Rate per Kg</h2>
<table>
<thead><tr><th>Driver</th><th>Why it changes the price</th></tr></thead>
<tbody>
<tr><td>Grade</td><td>Nickel and molybdenum are costly alloying elements. 316L carries molybdenum that 304L does not, and 904L carries far more nickel and molybdenum again</td></tr>
<tr><td>Metal market</td><td>Mill prices follow the nickel market and alloy surcharges, so the same grade costs different amounts in different months</td></tr>
<tr><td>Route</td><td>Seamless pipe goes through more forming steps than welded pipe of the same size</td></tr>
<tr><td>Size and wall</td><td>Very small, very large and very thin or heavy walls carry more processing per kg</td></tr>
<tr><td>Finish</td><td>Mechanical polishing to SF1, and electropolishing to SF4, add processing and inspection</td></tr>
<tr><td>Tests and documents</td><td>Extra tests named in the order, third-party inspection and specific certificates add cost</td></tr>
<tr><td>Quantity and cut lengths</td><td>Small quantities and many cut lengths raise handling per kg</td></tr>
<tr><td>Packing</td><td>End caps, sleeves, wooden boxes and export packing are often priced separately</td></tr>
</tbody>
</table>

<h2>5. Theoretical vs Actual Weight</h2>
<p>The formula gives the theoretical weight at nominal wall. Real pipe can be lighter, because pipe specifications allow the wall to run under nominal. If one supplier bills on theoretical weight and another on weighed (actual) weight, the totals differ even at the same rate. Agree the basis in the quotation, and for per-metre comparisons ask for the weight used.</p>

<h2>6. How to Compare Quotes Fairly</h2>
<ul>
<li>Same grade and standard: "A312 TP316L" is not the same as "316L, standard not stated".</li>
<li>Same route: seamless vs welded.</li>
<li>Same sizes and schedules, and the same lengths (random or cut).</li>
<li>Same finish: mill, SF1 or SF4 electropolished.</li>
<li>Same tests and documents: EN 10204 3.1, PMI, and any extra tests.</li>
<li>Same weight basis: theoretical or actual.</li>
<li>Same packing and delivery terms.</li>
</ul>
<p>For electropolished pipe, our <a href="/blog/ep-pipe-price-india/">EP pipe price guide</a> lists the extra items that make up an EP quotation.</p>

<h2>7. What to Send for a Quotation</h2>
<ul>
<li>Grade and standard (for example ASTM A312 TP316L).</li>
<li>Seamless or welded.</li>
<li>Each size as NPS × schedule (or OD × wall for tube) with the metres needed.</li>
<li>Finish, and the Ra limit if electropolished.</li>
<li>Certificate needed (EN 10204 3.1) and any extra tests.</li>
<li>Delivery city.</li>
</ul>

<h2>8. Supply and Documents</h2>
<p>Sakshi Forge, Mumbai, supplies stainless pipe in 304, 304L, 316 and 316L, with 904L supplied electropolished. Each heat carries an EN 10204 3.1 certificate traced to its heat number, with chemistry from a NABL-accredited laboratory, and every length is PMI tested. Send your list through the <a href="/contact-us/">contact page</a>; we quote within 30 minutes of a complete enquiry.</p>
`,
    faqs: [
      { q: "How do I calculate the weight of a stainless steel pipe?", a: "Use kg/m = (OD − wall) × wall × 0.02491, with OD and wall in millimetres. For example, NPS 2 Schedule 10S (60.33 × 2.77 mm) weighs about 3.97 kg/m." },
      { q: "Why is 316L pipe dearer than 304L?", a: "316L contains molybdenum, and both grades contain nickel. These are costly alloying elements, so the higher alloy content of 316L raises its metal cost." },
      { q: "Is seamless pipe more expensive than welded?", a: "Usually, because seamless pipe goes through more forming steps. Choose by the standard and service your design calls for, not by price alone." },
      { q: "What is the difference between theoretical and actual weight?", a: "Theoretical weight is calculated at nominal wall. Actual weight is what the pipe weighs. Because the wall can be under nominal within tolerance, the two can differ, so agree the basis in the quotation." },
      { q: "Do you publish a price list?", a: "No. Rates depend on the metal market and the full specification. Send your grade, standard, sizes and finish and we quote within 30 minutes of a complete enquiry." }
    ]
  },
  {
    id: "pren-corrosion-resistance-stainless-grades",
    slug: "pren-corrosion-resistance-stainless-grades",
    seoTitle: "PREN Explained: Corrosion Resistance of 304, 316L and 904L",
    title: "PREN Explained: Pitting Resistance of 304, 316L and 904L Stainless Steel, With Worked Calculations",
    category: "Pharma & Biotech",
    date: "December 4, 2026",
    readTime: "7 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "PREN explained: the Cr + 3.3Mo + 16N formula, worked values for 304, 316L and 904L, why chemistry range moves the number, and what PREN can and cannot tell you.",
    image: "",
    tags: ["PREN", "Pitting Corrosion", "316L", "904L", "Corrosion Resistance"],
    keyTakeaways: [
      "PREN (pitting resistance equivalent number) ranks stainless grades by their resistance to chloride pitting.",
      "The common formula is PREN = %Cr + 3.3 × %Mo + 16 × %N; some sources use 30 for nitrogen.",
      "Typical values: 304 about 18, 316 about 24, 904L about 34.",
      "Within one grade, PREN can vary by several points across the allowed chemistry range.",
      "PREN ranks grades. It is not a service rating; temperature, chloride level and surface condition matter too."
    ],
    content: `
<h2>1. What PREN Is</h2>
<p>Pitting is local corrosion that eats small, deep holes into stainless steel, usually where chlorides are present. The pitting resistance equivalent number, PREN, is a quick way to rank grades by how well their chemistry resists it. A higher PREN means better resistance to pitting in chloride service, all else being equal.</p>
<p>The ranking is linked to laboratory tests such as ASTM G48, which measures pitting in a ferric chloride solution. A PREN above about 32 is often quoted as the level for seawater resistance.</p>

<h2>2. The Formula</h2>
<p>The most common form is:</p>
<p><strong>PREN = %Cr + 3.3 × %Mo + 16 × %N</strong></p>
<p>Chromium forms the passive film; molybdenum strengthens it against chlorides; nitrogen adds further resistance. Some sources use 30 instead of 16 for nitrogen, and a variant adds tungsten for grades that contain it. Always state which formula a PREN value uses when you compare two numbers.</p>

<h2>3. Typical Values for Our Grades</h2>
<table>
<thead><tr><th>Grade</th><th>Typical PREN</th><th>What drives it</th></tr></thead>
<tbody>
<tr><td>304 / 304L</td><td>about 18</td><td>Chromium only; no molybdenum</td></tr>
<tr><td>316 / 316L</td><td>about 24</td><td>Chromium plus 2–3% molybdenum</td></tr>
<tr><td>904L</td><td>about 34</td><td>Higher chromium, about 4–5% molybdenum and copper</td></tr>
</tbody>
</table>
<p class="source-note">Typical values as published by wermac.org (304: 18.1, 316: 24.1, 904L: 34.2). Values for a given heat come from its actual chemistry.</p>

<h2>4. Worked Calculation: 316L Across Its Range</h2>
<p>A grade's chemistry is a range, so its PREN is a range too. Taking chromium 16–18% and molybdenum 2–3% for 316L, with nitrogen up to 0.10%:</p>
<table>
<thead><tr><th>Case</th><th>Cr</th><th>Mo</th><th>N</th><th>PREN (16N)</th><th>PREN (30N)</th></tr></thead>
<tbody>
<tr><td>Minimum chemistry</td><td>16</td><td>2.0</td><td>0</td><td>22.6</td><td>22.6</td></tr>
<tr><td>Maximum chemistry</td><td>18</td><td>3.0</td><td>0.10</td><td>29.5</td><td>30.9</td></tr>
</tbody>
</table>
<p>That spread of about 7 points inside one grade is why a buyer with a demanding chloride service should look at the heat's actual chemistry on the EN 10204 3.1 certificate, not only at the grade name. Two 316L heats can sit at opposite ends of the range.</p>

${cta('Chloride service on your line?', 'Send the grade, size and service conditions. We quote within 30 minutes of a complete enquiry, with a 3.1 certificate showing the heat chemistry.')}

<h2>5. What PREN Does Not Tell You</h2>
<ul>
<li><strong>Temperature.</strong> Pitting risk rises with temperature. A grade that is fine in cold water can pit in hot chloride solutions.</li>
<li><strong>Other corrosion types.</strong> PREN says nothing about stress corrosion cracking, crevice corrosion under deposits, or general corrosion in acids.</li>
<li><strong>Surface condition.</strong> Heat tint, scratches, embedded iron and rough surfaces lower real resistance. A clean, passive, smooth surface helps every grade.</li>
<li><strong>Different grades, similar PREN.</strong> Wermac notes that grades with very different structures can share a similar PREN. The number alone does not make them interchangeable.</li>
</ul>

<h2>6. PREN in Pharma, Food and Chemical Lines</h2>
<p>In pharma and food plants, chlorides come from cleaning chemicals, process fluids and water. 316L is the usual choice for product-contact lines because its molybdenum lifts PREN above 304L. Electropolishing does not change PREN, which depends only on chemistry, but it removes surface defects and leaves a smooth, chromium-rich passive surface. That helps the grade perform closer to its potential. Our posts on <a href="/blog/304-vs-316l-ep-pipes-india/">304 vs 316L EP pipes</a> and <a href="/blog/electropolished-pipes-aggressive-chemical-service/">EP pipes in aggressive chemical service</a> go further.</p>

<h2>7. Choosing a Grade With PREN</h2>
<ol>
<li>Start with the service: chloride level, temperature and cleaning regime.</li>
<li>Use PREN to shortlist grades: 304L for mild service, 316L where chlorides are present, <a href="/ss-904l-electropolished-pipes/">904L</a> where 316L is not enough.</li>
<li>Check the heat chemistry on the 3.1 certificate for critical service.</li>
<li>Specify the surface: a finish such as SF1 or SF4 for hygienic lines.</li>
<li>For severe or unusual service, confirm with a corrosion engineer and test data.</li>
</ol>

<h2>8. Supply and Documents</h2>
<p>Sakshi Forge, Mumbai, supplies pipe and tube in 304, 304L, 316 and 316L, with 904L supplied electropolished. Each heat carries an EN 10204 3.1 certificate traced to its heat number, with chemistry from a NABL-accredited laboratory, so the PREN of the heat can be calculated from the certificate. Every length is PMI tested. See <a href="/ss-316l-electropolished-pipes/">SS 316L electropolished pipes</a> or send your list through the <a href="/contact-us/">contact page</a>.</p>
`,
    faqs: [
      { q: "What is PREN in stainless steel?", a: "PREN is the pitting resistance equivalent number. It ranks stainless grades by their chemistry's resistance to chloride pitting, using a formula such as %Cr + 3.3 × %Mo + 16 × %N." },
      { q: "What is the PREN of 316L?", a: "Typically about 24. Across the allowed 316L chemistry it ranges from about 22.6 at minimum chromium and molybdenum to about 29.5 at maximum, using the 16N formula." },
      { q: "Is 904L better than 316L for corrosion?", a: "For chloride pitting, yes: 904L has a typical PREN of about 34 against about 24 for 316. It carries much more nickel and molybdenum, so it costs more." },
      { q: "Does electropolishing change PREN?", a: "No. PREN depends only on chemistry. Electropolishing improves the surface by removing defects and leaving a smooth, chromium-rich passive layer, which helps the grade perform closer to its potential." },
      { q: "What PREN is needed for seawater?", a: "A PREN above about 32 is often quoted for seawater resistance. Service temperature and crevices also matter, so confirm with a corrosion engineer." }
    ]
  },
  {
    id: "seamless-vs-welded-stainless-steel-pipe",
    slug: "seamless-vs-welded-stainless-steel-pipe",
    seoTitle: "Seamless vs Welded Stainless Steel Pipe: How to Choose",
    title: "Seamless vs Welded Stainless Steel Pipe and Tube: How Each Is Made, Which Standards Allow Each, and How to Choose",
    category: "Fabrication & QA",
    date: "December 4, 2026",
    readTime: "8 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Seamless vs welded stainless pipe: how each is made, which ASTM standards allow each, weld joint factors, hygienic weld beads, what to check on the 3.1 and RFQ.",
    image: "",
    tags: ["Seamless Pipe", "Welded Pipe", "ASTM A312", "ASTM A270", "Pipe Selection"],
    keyTakeaways: [
      "Start with the governing standard and design code: they decide whether welded pipe is allowed.",
      "Seamless pipe has no longitudinal seam; welded pipe is formed from strip or plate and joined along its length.",
      "ASTM A312 covers both seamless and welded pipe; A269 and A270 cover both for tube; A249 covers welded tube.",
      "Where the code applies a weld joint factor, a thicker schedule is not an automatic fix.",
      "For hygienic welded tube, ask how the internal weld bead is finished and judge the bore by the lot's Ra report."
    ],
    content: `
<h2>1. Start With the Standard</h2>
<p>The choice between seamless and welded is usually made for you by the design code and the piping specification. Before comparing cost or availability, check what the governing standard allows. If the specification says seamless, welded pipe is not an option, however good it is.</p>

<h2>2. How Each Is Made</h2>
<p><strong>Seamless</strong> pipe is made from a solid round billet that is pierced and worked into a hollow, then sized to its final dimensions. It has no longitudinal seam.</p>
<p><strong>Welded</strong> pipe and tube are formed from strip, coil or plate, rolled into a round shape and joined along their length by a longitudinal weld. Depending on the standard, the weld may then be cold worked, heat treated and tested.</p>

<h2>3. Which Standards Allow Which</h2>
<table>
<thead><tr><th>Standard</th><th>Product</th><th>Seamless</th><th>Welded</th></tr></thead>
<tbody>
<tr><td>ASTM A312</td><td>Pipe</td><td>Yes</td><td>Yes, including heavily cold-worked welded</td></tr>
<tr><td>ASTM A269</td><td>General-service tube</td><td>Yes</td><td>Yes</td></tr>
<tr><td>ASTM A270</td><td>Sanitary tube</td><td>Yes</td><td>Yes</td></tr>
<tr><td>ASTM A249</td><td>Heat-exchanger tube</td><td>No</td><td>Yes</td></tr>
</tbody>
</table>
<p>So "A312 TP316L" alone does not tell you the route. The order must say "seamless" or "welded". Our <a href="/blog/astm-a270-vs-a269-vs-a249-vs-a312/">A270 vs A269 vs A249 vs A312 guide</a> compares the standards in more depth.</p>

<h2>4. Side-by-Side Comparison</h2>
<table>
<thead><tr><th></th><th>Seamless</th><th>Welded</th></tr></thead>
<tbody>
<tr><td>Longitudinal seam</td><td>None</td><td>One weld along the length</td></tr>
<tr><td>Starting material</td><td>Solid billet</td><td>Strip, coil or plate</td></tr>
<tr><td>Design codes</td><td>No weld joint factor</td><td>The code may apply a weld joint factor to the allowed stress</td></tr>
<tr><td>Wall uniformity</td><td>Wall can vary more around the circumference</td><td>Wall follows the strip, so it is usually more even</td></tr>
<tr><td>Bore surface</td><td>No seam to finish</td><td>The internal weld bead must be finished for hygienic use</td></tr>
<tr><td>Typical use</td><td>High pressure, high temperature, cyclic service, specs that call for seamless</td><td>Utility and process lines, hygienic tube, heat exchangers</td></tr>
</tbody>
</table>

${cta('Seamless or welded on your spec?', 'Send the standard, grade, size and route. We quote within 30 minutes of a complete enquiry.')}

<h2>5. Weld Joint Factor: Do Not Assume a Thicker Wall Fixes It</h2>
<p>Where a design code applies a weld joint factor, the allowed stress of welded pipe is reduced compared with seamless. Some buyers assume that going up one schedule makes up the difference. That may or may not be true for a given size, pressure and temperature, and it does not change what the specification allows. The pipe designer must check it against the code.</p>

<h2>6. Welded Tube in Hygienic Service</h2>
<p>Most sanitary tube for dairy, food and pharma lines is welded, because welded tube has an even wall and a consistent OD that suit orbital welding. The question to ask is not "seamless or welded" but "how is the internal weld bead finished?" A welded tube's bore must be smooth across the weld after polishing or electropolishing.</p>
<p>Judge the result by the measured bore roughness. For electropolished tube, the lot's Ra report shows whether the bore, weld zone included, meets the Ra limit on the order. See <a href="/electropolished-welded-erw-pipes/">electropolished welded pipes</a> and <a href="/electropolished-seamless-pipes/">electropolished seamless pipes</a>.</p>

<h2>7. When to Choose Each</h2>
<ul>
<li><strong>Seamless:</strong> when the specification calls for it; high pressure or high temperature; cyclic or severe service; heavy walls.</li>
<li><strong>Welded:</strong> when the specification allows it; utility and process lines; hygienic tube; thin walls where an even wall matters.</li>
</ul>

<h2>8. What to Check on the 3.1 Certificate</h2>
<ul>
<li>Standard and grade, for example A312 TP316L.</li>
<li>Route: seamless or welded.</li>
<li>Heat number, matching the marking on the pipe.</li>
<li>Chemistry and mechanical properties against the standard.</li>
<li>Tests named by the standard and by your order.</li>
</ul>
<p>Our <a href="/en-10204-31-mtc/">EN 10204 3.1 page</a> explains the certificate.</p>

<h2>9. RFQ Lines That Leave No Doubt</h2>
<ul>
<li>"ASTM A312 TP316L seamless, NPS 2 Sch 40S, 6 m random lengths."</li>
<li>"ASTM A312 TP304L welded, NPS 4 Sch 10S."</li>
<li>"ASTM A270 316L welded tube, 50.80 × 1.65 mm, SF4, Ra report per lot."</li>
</ul>

<h2>10. Supply and Documents</h2>
<p>Sakshi Forge, Mumbai, supplies seamless and welded stainless pipe and tube to ASTM A312, A269, A270 and A249 in 304, 304L, 316 and 316L, with 904L supplied electropolished. Each heat carries an EN 10204 3.1 certificate traced to its heat number, every length is PMI tested, and each electropolished lot has an internal Ra report. See <a href="/seamless-pipes/">seamless pipes</a> and <a href="/stainless-steel-pipes/">stainless steel pipes</a>, or send your list through the <a href="/contact-us/">contact page</a>.</p>
`,
    faqs: [
      { q: "Is seamless pipe better than welded pipe?", a: "Not in every case. Seamless has no longitudinal seam and suits high pressure, high temperature and specs that require it. Welded pipe has a more even wall and suits utility, process and hygienic service where the specification allows it." },
      { q: "Does ASTM A312 cover welded pipe?", a: "Yes. ASTM A312 covers seamless, welded and heavily cold-worked welded stainless pipe, so the order must state the route." },
      { q: "Can I use a thicker welded pipe instead of seamless?", a: "Only if the specification allows welded pipe and the designer confirms it against the code. Where a weld joint factor applies, a thicker schedule is not an automatic substitute." },
      { q: "Why is most sanitary tube welded?", a: "Welded tube has an even wall and a consistent OD, which suit orbital welding. The internal weld bead is finished so the bore is smooth, and the Ra report confirms it." },
      { q: "How do I know if a pipe is seamless or welded?", a: "The EN 10204 3.1 certificate and the pipe marking state the route. On welded pipe, the weld line may also be visible on the outside or in the bore." }
    ]
  },
  {
    id: "sf1-vs-sf4-surface-finish",
    slug: "sf1-vs-sf4-surface-finish",
    seoTitle: "SF1 vs SF4 Surface Finish: Which ASME BPE Grade to Specify",
    title: "SF1 vs SF4: Choosing Between Mechanically Polished and Electropolished ASME BPE Finishes",
    category: "Surface Finish & EP",
    date: "December 4, 2026",
    readTime: "7 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "SF1 vs SF4: Ra 0.51 vs 0.38 µm, mechanical polish vs electropolish, why Ra alone misleads, a decision table and RFQ lines for the right ASME BPE finish.",
    image: "",
    tags: ["SF1", "SF4", "ASME BPE", "Surface Finish", "Electropolishing", "Ra"],
    keyTakeaways: [
      "SF1 is a mechanically polished bore with a maximum Ra of 0.51 µm (20 µin); SF4 is mechanically polished and then electropolished, with a maximum Ra of 0.38 µm (15 µin).",
      "The gap in Ra is small. The real difference is the electropolishing step and the surface it leaves.",
      "Two surfaces with the same Ra can have very different peaks and valleys, so Ra is a pass mark, not a full description.",
      "If the user requirement or piping class names SF4, an SF1 part does not qualify, however good its Ra reading.",
      "Write the designation, the BPE edition and the Ra report on the order, and give fittings the same designation as the tube."
    ],
    content: `
<h2>1. The Short Answer</h2>
<p>SF1 and SF4 are product-contact surface designations in ASME BPE. <strong>SF1</strong> means the bore was mechanically polished to a maximum Ra of 0.51 µm (20 µin). <strong>SF4</strong> means the bore was mechanically polished and then electropolished, to a maximum Ra of 0.38 µm (15 µin). Pick SF4 when your specification names it, or when residue left after cleaning is the risk you are designing against. Pick SF1 when the specification accepts a mechanically polished bore and names SF1.</p>

<h2>2. Side by Side</h2>
<table>
<thead><tr><th>Point</th><th>SF1</th><th>SF4</th></tr></thead>
<tbody>
<tr><td>Ra, maximum</td><td>0.51 µm (20 µin)</td><td>0.38 µm (15 µin)</td></tr>
<tr><td>How the bore is finished</td><td>Mechanical polishing only</td><td>Mechanical polishing, then electropolishing</td></tr>
<tr><td>What the last step does</td><td>Abrasive cuts the peaks down</td><td>Current dissolves metal from the high points and leaves a chromium-enriched surface layer</td></tr>
<tr><td>What you check on delivery</td><td>Ra reading against 0.51 µm</td><td>Ra reading against 0.38 µm, plus the electropolished appearance of the bore</td></tr>
<tr><td>Typical wording on an order</td><td>"ASME BPE SF1, Ra 0.51 µm max"</td><td>"ASME BPE SF4, Ra 0.38 µm max, electropolished"</td></tr>
</tbody>
</table>
<p>The full SF0 to SF6 list, in µm and µin, is in our <a href="/blog/ra-value-ep-pipes-surface-finish/">ASME BPE surface finish chart</a>. This article is only about the choice between the two finishes we supply.</p>

<h2>3. Why the Ra Number Does Not Settle It</h2>
<p>Ra is an average of the height of the surface profile. Two surfaces can share one Ra and still look very different under magnification. Alfa Laval gives two examples: a cold-rolled and pickled surface and a 240-grit polished surface both measured Ra 0.55 µm with very different topography, and a cold-drawn surface at Ra 0.12 µm showed a maximum deviation almost three times that of an electropolished surface at Ra 0.32 µm. Typical Ra ranges for 180, 240 and 320 grit, and how to rewrite a grit callout, are in <a href="/blog/180-vs-240-vs-320-grit-finish-ra/">180 vs 240 vs 320 grit finish</a>.</p>
<p>The same source reports that, for residues left after cleaning, electropolished surfaces did far better than mechanically polished ones at both Ra 0.8 and Ra 0.4 µm. That is the practical case for SF4: the electropolished surface does not just meet a lower Ra, it holds less soil after the cleaning cycle.</p>
<p>So a mechanically polished tube that happens to read 0.35 µm is still SF1, not SF4. The designation names the process as well as the number.</p>

<h2>4. Which One to Specify</h2>
<table>
<thead><tr><th>Your situation</th><th>Choose</th><th>Reason</th></tr></thead>
<tbody>
<tr><td>The user requirement, piping class or customer drawing names SF4</td><td>SF4</td><td>Nothing else is compliant, whatever its Ra</td></tr>
<tr><td>The specification names SF1 and accepts a mechanically polished bore</td><td>SF1</td><td>It meets the requirement; SF4 adds a process step you have not asked for</td></tr>
<tr><td>Residue after CIP is the failure you are trying to prevent</td><td>SF4</td><td>Electropolished surfaces held less residue in the Alfa Laval comparison</td></tr>
<tr><td>Tube is SF4 but fittings are quoted SF1</td><td>Match them</td><td>The weakest surface in the line sets the cleaning result</td></tr>
<tr><td>Drawing gives only "Ra 0.4 µm" with no designation</td><td>Ask the designer</td><td>A bare Ra does not say whether electropolishing is required</td></tr>
</tbody>
</table>

<h2>5. Mixing Finishes in One System</h2>
<p>Most mistakes happen at the boundaries: an SF4 tube run with SF1 tees, a spool welded on site from tube of one finish and bends of another, or a replacement length bought years later to a different line on the order. Put the designation on every line of the bill of materials, not just the tube line, and repeat it on the fitting enquiries. If a section of the plant is SF1 by design, mark where it begins on the isometric.</p>

<h2>6. What the Documents Should Show</h2>
<ul>
<li>The EN 10204 3.1 certificate with the heat number, standard and grade, for example ASTM A270 316L.</li>
<li>An internal Ra report for the lot, with the measured values against the limit of the designation ordered.</li>
<li>The designation itself, SF1 or SF4, written on the documents so the receiving inspector does not have to infer it.</li>
</ul>
<p>Our <a href="/blog/ep-pipe-inspection-checklist/">EP pipe inspection checklist</a> covers the receiving checks in detail, and the <a href="/resources/ra-surface-finish-converter/">Ra converter</a> shows which designation a measured value falls under.</p>

${cta("Need SF1 or SF4 tube?", "Send the size, grade and designation. We quote within 30 minutes, 24×7, with the 3.1 certificate and Ra report per lot.")}

<h2>7. RFQ Lines</h2>
<ul>
<li>"ASTM A270 316L welded tube, 38.10 × 1.65 mm, ASME BPE SF4 (Ra 0.38 µm max, electropolished), Ra report per lot."</li>
<li>"ASTM A270 316L tube, 25.40 × 1.65 mm, ASME BPE SF1 (Ra 0.51 µm max), Ra report per lot."</li>
<li>"State the ASME BPE edition the project applies."</li>
</ul>

<h2>8. What We Supply</h2>
<p>Sakshi Forge, Mumbai, supplies electropolished tube and pipe in 304L and 316L, with 904L supplied electropolished, in SF1 and SF4. Each heat carries an EN 10204 3.1 certificate traced to its heat number, chemistry is checked in a NABL-accredited lab, PMI is done on every length, and each EP lot has an internal Ra report. See <a href="/electropolished-tubes/">electropolished tubes</a>, <a href="/low-ra-electropolished-pipes/">low Ra electropolished pipes</a> and <a href="/asme-bpe-electropolished-tubes/">ASME BPE tubes</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.alfalaval.com/media/stories/pharmaceutical-production/how-to-choose-quality-tubes-and-fittings-for-pharmaceutical-processes-surface-finish/" target="_blank" rel="noopener">Alfa Laval: How to choose quality tubes and fittings for pharmaceutical processes, part 2: surface finish</a></li>
<li><a href="https://www.asme.org/codes-standards/find-codes-standards/bpe-bioprocessing-equipment" target="_blank" rel="noopener">ASME BPE: Bioprocessing Equipment (ASME)</a></li>
</ul>
`,
    faqs: [
      { q: "What is the difference between SF1 and SF4?", a: "SF1 is a mechanically polished product-contact surface with a maximum Ra of 0.51 µm (20 µin). SF4 is mechanically polished and then electropolished, with a maximum Ra of 0.38 µm (15 µin)." },
      { q: "Is a mechanically polished tube with Ra 0.35 µm the same as SF4?", a: "No. SF4 requires electropolishing as well as the Ra limit. A mechanically polished bore stays SF1 even when its Ra reading is lower than 0.38 µm." },
      { q: "Why is SF4 preferred for pharma product contact?", a: "The electropolished surface has fewer sharp peaks and a chromium-enriched layer, and in a published comparison it held less residue after cleaning than mechanically polished surfaces at similar Ra." },
      { q: "Should fittings have the same finish as the tube?", a: "Yes. Give every component in the product-contact line the same designation. A single SF1 fitting in an SF4 line becomes the hardest point to clean." },
      { q: "What documents come with SF1 or SF4 tube?", a: "An EN 10204 3.1 certificate traced to heat number and an internal Ra report for each EP lot, with the designation ordered written on them." }
    ]
  },
  {
    id: "electropolished-vs-bright-annealed-tubes",
    slug: "electropolished-vs-bright-annealed-tubes",
    seoTitle: "Electropolished vs Bright Annealed Tube: BA vs EP Explained",
    title: "Electropolished vs Bright Annealed (BA) Stainless Tube: What Each Term Means and Which to Order",
    category: "Surface Finish & EP",
    date: "December 4, 2026",
    readTime: "7 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "BA vs EP tube: bright annealing is a heat treatment, electropolishing removes metal from the bore. How each is made, Ra figures and what to put on the order.",
    image: "",
    tags: ["Bright Annealed", "Electropolished", "BA Tube", "EP Tube", "Surface Finish"],
    keyTakeaways: [
      "Bright annealing (BA) is a heat treatment done in a hydrogen-rich protective atmosphere, so the tube leaves the furnace bright and free of scale.",
      "Electropolishing (EP) is an electrochemical step that dissolves metal from the high points of the bore.",
      "The two are not points on one scale: BA describes how the tube was annealed, EP describes how the bore was finished.",
      "Published Ra figures for BA tube disagree, so 'BA' on an order does not guarantee any ASME BPE finish.",
      "If a Ra limit matters, order an SF designation and a Ra report, not a process name alone."
    ],
    content: `
<h2>1. The Short Answer</h2>
<p>Bright annealed and electropolished are answers to different questions. <strong>Bright annealing</strong> is how the tube is softened after cold work: in a furnace filled with hydrogen or a nitrogen-hydrogen mix, so no scale forms and no acid pickling is needed. <strong>Electropolishing</strong> is a finishing step on the bore: the tube is made the anode in an acid electrolyte, and the current dissolves the micro-peaks. A buyer who needs a guaranteed bore roughness should order a finish designation, such as ASME BPE SF4, and a Ra report.</p>

<h2>2. Three Common Conditions Compared</h2>
<table>
<thead><tr><th>Condition</th><th>How it is made</th><th>Surface it leaves</th><th>Published Ra figures</th></tr></thead>
<tbody>
<tr><td>Annealed and pickled (AP)</td><td>Annealed in air or a controlled atmosphere, then pickled in nitric and hydrofluoric acid to remove scale, then passivated</td><td>Matte, silver-grey</td><td>0.8 to 1.6 µm (Global Seamless); up to 1.6 µm (SSM Alloys)</td></tr>
<tr><td>Bright annealed (BA)</td><td>Annealed in pure hydrogen or cracked ammonia (75% H₂ / 25% N₂), so the surface stays free of oxide scale</td><td>Bright metallic, no pickling marks</td><td>0.4 to 0.8 µm (Global Seamless); up to 0.4 µm (SSM Alloys)</td></tr>
<tr><td>Electropolished (EP)</td><td>Tube is the anode in an acid electrolyte; current dissolves the high points of the bore</td><td>Bright, smooth, chromium-enriched surface layer</td><td>ASME BPE SF4 sets 0.38 µm maximum; one supplier quotes lower figures for semiconductor grades</td></tr>
</tbody>
</table>
<p>The two published sources on BA disagree by a factor of two at the top end. That alone is why a process name is a weak basis for acceptance.</p>

<h2>3. What Bright Annealing Does Well</h2>
<p>Because the furnace atmosphere prevents oxide scale, BA tube skips the acid pickle. Global Seamless notes this avoids the micro-pitting that pickling can cause on sensitive alloys, and that the surface leaves the furnace oxide-free. Suppliers list BA tube for food, pharmaceutical, pure water and high-purity chemical lines where a clean, bright bore is wanted but no BPE finish is called up.</p>

<h2>4. What Electropolishing Adds</h2>
<p>Electropolishing removes a thin layer of metal and takes the high points first, so it rounds off the peaks that mechanical polishing or drawing leave behind. It also leaves a surface layer richer in chromium. In a comparison published by Alfa Laval, electropolished surfaces held far less residue after cleaning than mechanically polished ones at similar Ra values. That cleanability is why biopharma product-contact lines are commonly specified SF4. The process steps are explained in our <a href="/blog/electropolishing-stainless-steel-pipes-guide/">electropolishing guide</a>, and the follow-up treatment in <a href="/blog/passivation-after-electropolishing/">passivation after electropolishing</a>.</p>

<h2>5. Which to Order</h2>
<table>
<thead><tr><th>Requirement on your drawing</th><th>What to order</th></tr></thead>
<tbody>
<tr><td>ASME BPE SF4 or "electropolished, Ra 0.38 µm max"</td><td>EP tube to SF4, with a Ra report per lot</td></tr>
<tr><td>ASME BPE SF1</td><td>Mechanically polished tube to SF1; see <a href="/blog/sf1-vs-sf4-surface-finish/">SF1 vs SF4</a></td></tr>
<tr><td>"BA" with no Ra limit</td><td>Ask the designer whether a bore finish is actually required before you compare quotes</td></tr>
<tr><td>"BA, Ra 0.4 µm max"</td><td>Treat the Ra as the acceptance test and ask for a measured report</td></tr>
</tbody>
</table>
<p>The common trap is an engineer reading "bright" as "smooth enough for pharma". BA describes the anneal. Only a measured Ra, against a stated limit, tells you about the bore.</p>

<h2>6. How to Check What Arrived</h2>
<ul>
<li>The 3.1 certificate states the standard, grade, heat number and the delivery condition.</li>
<li>For EP tube, the Ra report gives measured values against the designation ordered.</li>
<li>Look along the bore under good light: EP has an even, bright finish; polishing lines or a matte band at the weld are signs to query.</li>
</ul>
<p>See our <a href="/blog/ep-pipe-inspection-checklist/">EP pipe inspection checklist</a> for the full receiving routine.</p>

${cta("Ordering EP tube?", "Tell us the size, grade and finish designation. Quote within 30 minutes, 24×7, with the 3.1 certificate and Ra report per EP lot.")}

<h2>7. What We Supply</h2>
<p>Sakshi Forge, Mumbai, supplies electropolished tube and pipe to ASTM A270, A269, A249 and A312 in 304L and 316L, with 904L supplied electropolished, in SF1 and SF4. Every heat carries an EN 10204 3.1 certificate traced to its heat number, PMI is done on every length, and each EP lot has an internal Ra report. Start with <a href="/electropolished-tubes/">electropolished tubes</a> or <a href="/astm-a270-electropolished-tubes/">ASTM A270 tubes</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.globalseamless.com/bright-annealing-vs-pickling/" target="_blank" rel="noopener">Global Seamless: Bright annealing vs pickling for tubes</a></li>
<li><a href="https://ssmalloys.com/ap-vs-ba-vs-ep-stainless-steel-tube/" target="_blank" rel="noopener">SSM Alloys: AP, BA and EP stainless tube surface treatments compared</a></li>
<li><a href="https://www.alfalaval.com/media/stories/pharmaceutical-production/how-to-choose-quality-tubes-and-fittings-for-pharmaceutical-processes-surface-finish/" target="_blank" rel="noopener">Alfa Laval: Surface finish of tubes and fittings for pharmaceutical processes</a></li>
</ul>
`,
    faqs: [
      { q: "Is bright annealed tube the same as electropolished tube?", a: "No. Bright annealing is a heat treatment in a hydrogen-rich atmosphere that leaves the tube free of scale. Electropolishing is an electrochemical step that removes metal from the bore. A tube can be bright annealed without being electropolished." },
      { q: "What is the Ra of bright annealed tube?", a: "Published figures disagree: one supplier gives up to 0.4 µm, another gives 0.4 to 0.8 µm. If the roughness matters, order a Ra limit and a measured report rather than relying on the process name." },
      { q: "Does BA tube meet ASME BPE SF4?", a: "Not by itself. SF4 means mechanically polished and electropolished with Ra 0.38 µm maximum. Order SF4 and a Ra report if that is what your specification requires." },
      { q: "Why does bright annealing avoid pickling?", a: "The furnace atmosphere of hydrogen or cracked ammonia stops oxide scale forming, so there is no scale to remove with acid." },
      { q: "Which is better for pharma product contact?", a: "Pharma product-contact lines are commonly specified to an ASME BPE finish such as SF4, which is electropolished. Follow the finish named in your user requirement or piping class." }
    ]
  },
  {
    id: "316l-sulfur-content-orbital-welding",
    slug: "316l-sulfur-content-orbital-welding",
    seoTitle: "316L Sulfur Content for Orbital Welding: 0.005–0.017%",
    title: "316L Sulfur Content for Orbital Welding: Why the 0.005–0.017% Band Exists",
    category: "Welding & Installation",
    date: "December 4, 2026",
    readTime: "7 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Why ASME BPE holds 316L sulfur at 0.005–0.017% for orbital welding: how sulfur steers the weld pool, what goes wrong between heats, what to put on the order.",
    image: "",
    tags: ["316L", "Sulfur", "Orbital Welding", "ASME BPE", "ASTM A270", "Weld Penetration"],
    keyTakeaways: [
      "ASME BPE asks for 0.005% to 0.017% sulfur in 316L tube and fittings that will be orbitally welded.",
      "Sulfur changes how surface tension pulls heat through the molten pool, so it sets how deep and how wide a weld goes.",
      "Below roughly 0.005–0.008% sulfur the pool spreads wide and shallow; one source reports beads up to 50% wider and up to 40% more heat needed.",
      "The bigger risk is a mismatch: the arc pulls toward the low-sulfur side, which can leave the other side of the root unfused.",
      "Order the band by name, keep heat numbers on the weld map, and check compatibility before production welds when heats change."
    ],
    content: `
<h2>1. The Short Answer</h2>
<p>For 316L tube and fittings that will be joined by orbital welding, ASME BPE calls for a sulfur content between <strong>0.005% and 0.017%</strong>. The general 316 grades allow up to 0.030% with no lower limit. The band is narrow on purpose: an orbital welder runs a fixed program, and sulfur is the element that most changes how the weld pool behaves under that program. Hold sulfur inside the band, on both sides of every joint, and one weld schedule gives the same penetration from joint to joint.</p>

<h2>2. Why a Trace Element Matters So Much</h2>
<p>Sulfur is an impurity in steel, yet a small amount helps the weld. It changes the way the surface tension of molten metal varies with temperature. That gradient drives flow inside the pool, an effect named after Marangoni. With moderate sulfur, the flow carries heat down into the joint, giving a deep, narrow bead. With very little sulfur, the flow reverses and carries heat outward, so the pool spreads sideways and penetrates less.</p>
<table>
<thead><tr><th>Sulfur level</th><th>What the weld pool does</th><th>What the welder sees</th></tr></thead>
<tbody>
<tr><td>Very low (published examples 0.001–0.003%)</td><td>Heat flows to the edges of the pool</td><td>Wide, shallow bead; more current needed for the same penetration; outside often concave and rougher</td></tr>
<tr><td>Inside the BPE band (0.005–0.017%)</td><td>Heat flows toward the centre and down</td><td>Consistent penetration from a fixed program</td></tr>
<tr><td>Ordinary 316L (one source: 0.015–0.025%)</td><td>Good penetration, but the extra sulfur is an impurity</td><td>Welds easily; above the BPE band's upper limit</td></tr>
</tbody>
</table>
<p>The sources do not agree on an exact turning point. A 1999 article by Barbara Henon of Arc Machines places the change in pool behaviour below about 0.008% sulfur; a Swagelok distributor blog places it below 0.005%. Either way, the low end of the BPE band sits close to where welding starts to get harder.</p>

<h2>3. What Low Sulfur Costs</h2>
<p>The Swagelok blog gives two numbers that make the effect concrete. With low sulfur, the bead can be <strong>50% wider</strong>, and the weld heat may need to rise by <strong>as much as 40%</strong> to reach the same penetration. More heat is not free: it widens the heat-affected zone, encourages grain growth and can lower the corrosion resistance of the weld, which is exactly the zone where heat tint and rouge start. Our <a href="/blog/orbital-welding-ep-tube/">orbital welding guide for EP tube</a> covers purge, heat tint and the heat-affected zone in detail.</p>

<h2>4. The Real Trap: Two Heats in One Joint</h2>
<p>Welding very low-sulfur material to itself is manageable: the welder raises the current and the result is repeatable. The problem is a joint where one side has much less sulfur than the other. Henon describes it plainly: the arc deflects toward the low-sulfur side, penetration goes deeper there, and a bead can fully penetrate the low-sulfur part while leaving the other side unfused on the inside. On a hygienic line that is a rejected weld at best. At worst it is a crevice that nobody sees.</p>
<p>Even inside the band, heats differ. The same article notes that one heat may need slightly less amperage and the next slightly more, and that a new heat usually needs only a small program change. The practical rules it gives:</p>
<ul>
<li>Keep track of which heats are on site and where each one goes.</li>
<li>Check welding compatibility between heats before making production welds.</li>
<li>Expect to adjust the program a little when a new heat arrives, and record the change.</li>
</ul>

${cta("Need 316L with controlled sulfur?", "Send the size, wall, finish and the sulfur band on your specification. Quote within 30 minutes, 24×7, with an EN 10204 3.1 certificate traced to each heat.")}

<h2>5. Where the Number Appears in Specifications</h2>
<p>Alfa Laval and Steel &amp; O'Brien both cite ASME BPE for the 0.005–0.017% range in tubes and fittings. Henon's article ties the same range to the pharmaceutical-quality supplementary requirement of ASTM A270, which is why the A270 order and the BPE requirement often carry the same limit. Some semiconductor bar specifications go the other way, with very low sulfur caps, and need their own weld development. The standard itself is sold by ASME; check the current edition named in your piping class before quoting a table number.</p>

<h2>6. What to Put on the Order</h2>
<ul>
<li>Grade and standard: for example 316L to ASTM A270, ASME BPE.</li>
<li>Sulfur: 0.005–0.017%, applied to tube <em>and</em> fittings, so both sides of each weld fall inside the band.</li>
<li>Finish designation, such as SF4, and a Ra report per lot. See <a href="/blog/sf1-vs-sf4-surface-finish/">SF1 vs SF4</a>.</li>
<li>An EN 10204 3.1 certificate per heat, showing the measured sulfur. Our page on the <a href="/en-10204-31-mtc/">EN 10204 3.1 certificate</a> shows where to find it.</li>
<li>Heat numbers marked on every length, so the weld map can record which heats meet in each joint.</li>
</ul>

<h2>7. How to Read the Certificate</h2>
<p>Find the chemical analysis row for the heat and read the S value. It should sit between 0.005 and 0.017. Then compare it with the certificate for the fittings that will be welded to it. Two values both inside the band are fine. A tube at the bottom of the band and a fitting at the top is still compliant, but tell the welding team, because that pair is where a test weld earns its time.</p>

<h2>8. What We Supply</h2>
<p>Sakshi Forge, Mumbai, supplies 316L and 304L electropolished tube and pipe to ASTM A270, A269, A249 and A312, in SF1 and SF4, with 904L supplied electropolished. Every heat carries an EN 10204 3.1 certificate traced to its heat number, PMI is done on every length, and each EP lot has an internal Ra report. Start with <a href="/asme-bpe-electropolished-tubes/">ASME BPE electropolished tubes</a> or <a href="/ss-316l-electropolished-pipes/">SS 316L electropolished pipes</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.chemicalonline.com/doc/considerations-for-orbital-welding-in-bioproc-0008" target="_blank" rel="noopener">Barbara K. Henon, Arc Machines: Considerations for orbital welding in bioprocess piping, Part II (1999)</a></li>
<li><a href="https://northerncal.swagelok.com/blog/do-you-have-the-right-stuff-for-good-orbital-welding" target="_blank" rel="noopener">Swagelok Northern California: Do you have the right stuff for good orbital welding?</a></li>
<li><a href="https://alfalaval.com/media/stories/pharmaceutical-production/how-to-choose-quality-tubes-and-fittings-for-pharmaceutical-processes-material-composition" target="_blank" rel="noopener">Alfa Laval: Tubes and fittings for pharmaceutical processes, material composition</a></li>
<li><a href="https://www.steelobrien.com/resource-library/blog/why-is-controlled-sulfur-so-important/" target="_blank" rel="noopener">Steel &amp; O'Brien: Why controlled sulfur matters in ASME BPE fittings</a></li>
</ul>
`,
    faqs: [
      { q: "What sulfur content does ASME BPE require for 316L?", a: "0.005% to 0.017% for 316L tube and fittings that will be orbitally welded. The general 316L grade only sets a maximum of 0.030%." },
      { q: "Why does low sulfur make orbital welding harder?", a: "Sulfur changes how surface tension moves heat through the molten pool. With very little sulfur, heat flows outward, so the bead is wide and shallow and more current is needed for full penetration." },
      { q: "What happens when tubes of different sulfur are welded together?", a: "The arc deflects toward the low-sulfur side. Penetration is deeper there and the higher-sulfur side can be left unfused on the inside of the joint." },
      { q: "Is higher sulfur better for welding?", a: "Up to a point. More sulfur helps penetration, but sulfur is an impurity, so ASME BPE caps it at 0.017% for orbital welded 316L." },
      { q: "How do I check the sulfur of my tube?", a: "Read the S value in the chemical analysis on the EN 10204 3.1 certificate for that heat, and compare it with the certificates of the fittings it will be welded to." }
    ]
  },
  {
    id: "rouge-in-stainless-steel-pharma-systems",
    slug: "rouge-in-stainless-steel-pharma-systems",
    seoTitle: "Rouge in Pharma Stainless Systems: Classes, Causes, Control",
    title: "Rouge in Stainless Steel Pharma Water and Steam Systems: Classes, Causes and Control",
    category: "Pharma & Biotech",
    date: "December 4, 2026",
    readTime: "8 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Rouge in PW, WFI and clean steam systems: Class I, II and III, why hot systems rouge more, when it is a product risk, how to investigate and what EP can do.",
    image: "",
    tags: ["Rouge", "Rouging", "WFI", "Clean Steam", "316L", "Electropolishing", "Derouging"],
    keyTakeaways: [
      "Rouge is a reddish-brown to black corrosion deposit on the wetted surfaces of stainless steel water and steam systems, including 316L.",
      "Class I is wipeable and leaves the surface beneath unchanged; Class II adheres and is linked to poor passivation; Class III is blue-black magnetite from hot steam.",
      "The hotter a system runs or is sanitised, the more it tends to rouge; in hot systems it cannot be fully prevented.",
      "Rouge matters when particles or metal ions can reach the product. A wipe test, a check of filters and gaskets, and a look for pitting are the first steps.",
      "Derouging removes it, but it returns. Electropolishing and passivation reduce the risk or delay the onset; they do not remove the need for monitoring."
    ],
    content: `
<h2>1. What Rouge Is</h2>
<p>Rouge is the name for reddish-brown to black deposits that appear on the inside walls of stainless steel systems carrying purified water (PW), water for injection (WFI) or pure steam. It is a form of surface corrosion. The ECA Academy summary links it to a weakening of the passive layer, and notes that it also occurs on high-quality grades such as 316L. In water systems it usually shows as a reddish film that rubs off. In steam systems it is more often a dark, firmly bonded layer, sometimes called blacking.</p>

<h2>2. The Three Classes</h2>
<table>
<thead><tr><th>Class</th><th>Description (ECA Academy)</th><th>Where you tend to find it</th><th>First question to ask</th></tr></thead>
<tbody>
<tr><td>Class I</td><td>Wipeable deposited corrosion product; the surface beneath is not altered</td><td>Water systems, often downstream of where it formed</td><td>Where is it coming from?</td></tr>
<tr><td>Class II</td><td>Adherent corrosion product, associated with surfaces that were not passivated well enough</td><td>Surfaces with a poor or damaged passive layer</td><td>Was this surface properly passivated, and is it intact?</td></tr>
<tr><td>Class III</td><td>Blue-black corrosion product (magnetite)</td><td>Hot steam systems</td><td>Is the layer stable, or shedding?</td></tr>
</tbody>
</table>
<p>Not every company uses these classes. A PharmTech article by John Anderson of Lonza notes that firms use many different classifications, and describes rouge seen as anything from a glazed purple or shiny black film to a powdery red deposit. Whatever scheme your site uses, write it into the SOP so that two inspectors give the same answer.</p>

<h2>3. Why Some Systems Rouge More</h2>
<ul>
<li><strong>Temperature.</strong> ECA's summary says that the hotter a system is run or thermally sanitised, the more rouge it tends to show, and that in systems stored hot it is almost impossible to prevent completely. Temperatures above 65 °C are often cited.</li>
<li><strong>Operation.</strong> Flow, standstill and the way the system is run change the rate.</li>
<li><strong>Tank blanketing.</strong> A nitrogen overlay in tanks can make rouging worse. Ozonation can work against it.</li>
<li><strong>Surface condition.</strong> Class II is associated with poorly passivated surfaces, so the state of the bore at hand-over matters.</li>
</ul>
<p>That last point is where tube and weld quality come in. Weld heat tint leaves a surface with less chromium, which is a weaker starting point; our <a href="/blog/orbital-welding-ep-tube/">orbital welding guide</a> explains why. The hot-versus-ambient loop choice is covered in our <a href="/blog/wfi-loop-piping-design/">WFI loop piping design</a> article.</p>

<h2>4. When Rouge Becomes a Product Risk</h2>
<p>Rouge is often first noticed by eye, and it does not necessarily push routine tests such as conductivity out of range. It becomes a concern when particles can reach the product, or when even small amounts of metal ions could affect a product's stability. Anderson's test is simple: if the rouge wipes off on a swab or glove, or turns up on downstream filters or gaskets, assume it can also be in the water or process stream. He points to 21 CFR 211.65(a), the US rule that equipment surfaces must not alter the product, as the requirement this touches.</p>

<h2>5. How to Investigate a Finding</h2>
<ol>
<li><strong>Confirm it is rouge.</strong> Anderson advises first ruling out product residue. Where it is not clear, the deposit can be sent for FTIR analysis.</li>
<li><strong>Classify it</strong> using the site SOP: visual criteria, a roughness measurement and a swab or wipe test.</li>
<li><strong>Look for damage.</strong> Inspect closely for pitting or flaking in the affected area.</li>
<li><strong>Judge cleanability.</strong> A spot that cannot be cleaned is a place where biofilm could develop.</li>
<li><strong>Decide on risk.</strong> ECA describes a lifecycle approach: monitor, analyse the risk, then take targeted action.</li>
</ol>

${cta("Building or replacing a PW, WFI or steam line?", "Send the sizes, grade and finish. Quote within 30 minutes, 24×7, with an EN 10204 3.1 certificate per heat and an internal Ra report per EP lot.")}

<h2>6. Derouging, Passivation and Electropolishing</h2>
<p>Rouge is removed with derouging treatments, usually followed by restoring a suitable surface condition such as passivation. ECA's summary is candid: experience shows it comes back after a while. For that reason, derouging is a maintenance task with a schedule, not a one-off repair. ECA also notes a view from the literature that stainless water distribution systems may not need chemical passivation at all, because the oxygen in the water repassivates the surface within minutes. Sites differ on this, so follow your own validated procedure.</p>
<p>On materials, the honest position is this: passivation and electropolishing can reduce the risk of rouge or delay its onset. They do not make a hot system rouge-free. An electropolished bore starts with a smoother, <a href="/blog/electropolishing-cr-fe-ratio-surface-chemistry/">chromium-enriched surface</a> and less area for a film to grow on; our <a href="/blog/passivation-after-electropolishing/">passivation after electropolishing</a> article covers the chemistry. Process control, mainly temperature, remains the strongest lever, and ECA notes that it always has to be balanced against microbial control.</p>

<h2>7. What This Means for the Tube Order</h2>
<table>
<thead><tr><th>Decision</th><th>Why it matters for rouge</th></tr></thead>
<tbody>
<tr><td>316L, with 904L where specified</td><td>Rouge still forms on 316L, so the grade is a base line, not a cure</td></tr>
<tr><td>Bore finish: SF4 (electropolished) where the specification names it</td><td>Electropolishing can reduce or delay rouge; see <a href="/blog/sf1-vs-sf4-surface-finish/">SF1 vs SF4</a></td></tr>
<tr><td>Controlled sulfur for orbital welding</td><td>Consistent welds with full penetration leave fewer weak spots; see <a href="/blog/316l-sulfur-content-orbital-welding/">316L sulfur for orbital welding</a></td></tr>
<tr><td>3.1 certificate per heat and a Ra report per lot</td><td>A recorded baseline for the surface you start with, useful when rouge is investigated later</td></tr>
</tbody>
</table>

<h2>8. What We Supply</h2>
<p>Sakshi Forge, Mumbai, supplies electropolished tube and pipe in 304L and 316L to ASTM A270, A269, A249 and A312, in SF1 and SF4, with 904L supplied electropolished. Every heat carries an EN 10204 3.1 certificate traced to its heat number, PMI is done on every length, and each EP lot has an internal Ra report. See <a href="/industries/pharmaceutical-electropolished-pipes/">EP pipes for pharmaceutical plants</a> or <a href="/asme-bpe-electropolished-tubes/">ASME BPE electropolished tubes</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.gmp-compliance.org/gmp-news/rouging-in-pharmaceutical-water-and-pure-steam-systems-causes-effects-and-control-measures" target="_blank" rel="noopener">ECA Academy: Rouging in pharmaceutical water and pure steam systems, causes, effects and control measures</a></li>
<li><a href="https://www.pharmtech.com/view/classifying-rouge-helps-define-remediation-procedures" target="_blank" rel="noopener">John Anderson, Pharmaceutical Technology: Classifying rouge helps define remediation procedures</a></li>
</ul>
`,
    faqs: [
      { q: "What is rouge in pharmaceutical water systems?", a: "A reddish-brown to black corrosion deposit on the wetted stainless steel surfaces of PW, WFI and pure steam systems. It is linked to a weakening of the passive layer and also forms on 316L." },
      { q: "What are Class I, II and III rouge?", a: "In the classes summarised by the ECA Academy, Class I is a wipeable deposit that leaves the surface beneath unchanged, Class II is an adherent product linked to poorly passivated surfaces, and Class III is blue-black magnetite typical of hot steam systems." },
      { q: "Is rouge harmful to the product?", a: "It becomes a concern if particles can enter the product or if metal ions could affect product stability. If it wipes off on a swab or shows up on downstream filters or gaskets, assume it can reach the stream and investigate." },
      { q: "Can electropolishing prevent rouge?", a: "No. Electropolishing and passivation can reduce the risk or delay the onset, but hot water and steam systems still need monitoring and periodic derouging." },
      { q: "Why does rouge come back after derouging?", a: "The conditions that formed it, mainly high temperature, are still there. That is why derouging is planned as recurring maintenance with monitoring between treatments." },
      { q: "Does rouge show up in conductivity results?", a: "Not necessarily. Rouge is often first noticed by eye and may not move routine parameters such as conductivity." }
    ]
  },
  {
    id: "dead-leg-ld-rule-hygienic-piping",
    slug: "dead-leg-ld-rule-hygienic-piping",
    seoTitle: "Dead Leg L/D Rule: 6D, 3D, 2D and 1.5D in Hygienic Piping",
    title: "The Dead Leg L/D Rule in Hygienic Piping: From 6D to 2D, and Where to Measure",
    category: "Pharma & Biotech",
    date: "December 4, 2026",
    readTime: "7 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Dead leg L/D in pharma piping: where the old 6D rule came from, why 3D and 6D measure from different points, what the ASME branch study found, design checks.",
    image: "",
    tags: ["Dead Legs", "L/D Ratio", "ASME BPE", "WFI", "Hygienic Piping", "Cleanability"],
    keyTakeaways: [
      "A dead leg is a branch or pocket where liquid is trapped when flow stops; L/D compares the branch length with the branch diameter.",
      "The figures in use range from 6D (older FDA guidance) through 3D (ISPE, WHO) to 2D (ASME BPE) and 1.5D (described as state of the art for biotech).",
      "6D was measured from the centre of the main pipe and 3D from its wall, so the two numbers are closer in real length than they look.",
      "An ASME-commissioned branch study found upward branches trapped air and a downward branch with L/D above 4 did not clear dye in good time.",
      "Write the rule and its reference point into the piping specification, then check it on the isometric drawings before anything is welded."
    ],
    content: `
<h2>1. What a Dead Leg Is</h2>
<p>A dead leg is an area where liquid is trapped in a vessel or a piping run, typically a branch off a circulating loop that holds still water when its valve is closed. Flow in the main run sweeps past the opening, but turbulence reaches only a short way into the branch. Beyond that point the water stands, cools or warms, and gives biofilm a place to settle. The L/D ratio is the length of that branch (L) divided by its diameter (D). The smaller the number, the more of the branch the main flow can reach.</p>

<h2>2. The Numbers You Will Meet</h2>
<p>Different guidelines give different figures, which is why the subject causes confusion on projects. The ECA Academy has traced where each one comes from:</p>
<table>
<thead><tr><th>Figure</th><th>Where it appears (as summarised by ECA)</th><th>Where L is measured from</th></tr></thead>
<tbody>
<tr><td>6D</td><td>A 1972 draft US regulation for large-volume parenterals (proposed 21 CFR 212.49); repeated in the FDA's 1993 guide to inspection of high-purity water systems</td><td>Centre of the main pipe</td></tr>
<tr><td>3D</td><td>ISPE Baseline Guide (2001); WHO TRS 970</td><td>Wall of the main pipe</td></tr>
<tr><td>1.5D</td><td>WHO TRS 929; described as state of the art for biotech</td><td>See the guideline cited</td></tr>
<tr><td>2D</td><td>ASME BPE-2009</td><td>Inside wall of the main run to the valve seal (check the figure in the edition you work to)</td></tr>
</tbody>
</table>
<p>In every case D is the diameter of the branch, not the main pipe. That matters on a reducing tee: a ½" branch off a 2" loop is judged on the ½" bore.</p>

<h2>3. Why 6D and 3D Are Closer Than They Look</h2>
<p>The two most quoted figures start from different places. 6D counts from the centreline of the main pipe, so part of the "allowed" length is inside the main pipe itself. 3D counts from the wall. On a branch from a large header, half the header diameter is a large share of a 6D allowance, so the actual stagnant length permitted by 6D is shorter than six branch diameters. The lesson for a specification writer is simple: a ratio without its reference point is not a requirement. Always say where L starts and where it ends, usually at the sealing face of the valve.</p>

<h2>4. What the ASME Branch Study Tested</h2>
<p>ASME STP-PT-065, the <em>Branch Leg Study for Bioprocessing Equipment</em> published in 2014, explains why the industry moved from 6D to 2D. Its abstract says the original L/D ≤ 6 limit was driven mostly by what fabrication could achieve at the time, and that L/D ≤ 2 became the standard as methods improved. The BPE Committee wanted more evidence, and commissioned a study carried out in 2011–2012.</p>
<ul>
<li>A test fixture carried branches at L/D of 1, 2, 3, 4 and 6.</li>
<li>Branches were tested pointing 90° up, 45° up and 90° down.</li>
<li>Water at ambient temperature flowed through the main run at 10 to 80 gpm.</li>
<li>In upward branches, trapped air could not be fully expelled.</li>
<li>In a downward branch with L/D above 4, the flow across the opening did not clear dye from the branch in a timely way.</li>
</ul>
<p>Two practical points follow. Length is not the only variable: orientation decides whether air or liquid gets trapped. And within the flow range tested, the long downward branches still did not clear in good time.</p>

${cta("Building a PW or WFI loop?", "Send the loop and branch sizes, grade and finish. Quote within 30 minutes, 24×7, with an EN 10204 3.1 certificate per heat.")}

<h2>5. Design Checks Before Welding</h2>
<ol>
<li><strong>Name the rule in the piping class.</strong> State the ratio, the edition of the guideline it comes from, and both reference points.</li>
<li><strong>Check every branch on the isometrics.</strong> Measure L to the valve seal and divide by the branch bore, not its nominal size.</li>
<li><strong>Watch orientation.</strong> Upward branches trap air; downward ones hold liquid. Where the layout allows, slope a branch so it drains back to the loop.</li>
<li><strong>Keep valves close to the run.</strong> The shorter the distance from the main pipe to the valve seal, the smaller L. Our <a href="/blog/wfi-loop-piping-design/">WFI loop piping design</a> article covers valve choice, velocity and slope.</li>
<li><strong>Do not forget instruments.</strong> Sensor tees, sample points and pressure gauge branches are dead legs too.</li>
<li><strong>Record it.</strong> The as-built dead-leg survey belongs in the turnover package, next to the weld map and the material certificates.</li>
</ol>

<h2>6. Where the Tube Comes In</h2>
<p>A short branch only helps if its bore can be cleaned. That is why dead-leg rules and bore finish are written together in hygienic specifications. A smooth, electropolished bore with fully penetrated welds leaves fewer places for residue to hold, even in the part of the branch that flow reaches least. See <a href="/blog/sf1-vs-sf4-surface-finish/">SF1 vs SF4</a> for the finish choice, <a href="/blog/316l-sulfur-content-orbital-welding/">316L sulfur for orbital welding</a> for consistent root penetration, and <a href="/blog/rouge-in-stainless-steel-pharma-systems/">rouge in pharma systems</a> for what stagnant hot water does to stainless steel over time.</p>

<h2>7. What We Supply</h2>
<p>Sakshi Forge, Mumbai, supplies electropolished tube and pipe in 304L and 316L to ASTM A270, A269, A249 and A312, in SF1 and SF4, with 904L supplied electropolished. Every heat carries an EN 10204 3.1 certificate traced to its heat number, PMI is done on every length, and each EP lot has an internal Ra report. See <a href="/asme-bpe-electropolished-tubes/">ASME BPE electropolished tubes</a> or <a href="/industries/pharmaceutical-electropolished-pipes/">EP pipes for pharmaceutical plants</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.gmp-compliance.org/gmp-news/the-truth-about-the-3d-6d-rule" target="_blank" rel="noopener">ECA Academy: The truth about the 3D/6D rule</a></li>
<li><a href="https://online.standard.no/en/asme-stp-pt-065-2" target="_blank" rel="noopener">ASME STP-PT-065: Branch leg study for bioprocessing equipment (abstract)</a></li>
</ul>
`,
    faqs: [
      { q: "What is a dead leg in pharmaceutical piping?", a: "An area where liquid is trapped in a vessel or piping run, typically a branch off a circulating loop that holds still water when its valve is closed." },
      { q: "What is the L/D ratio for dead legs?", a: "The branch length divided by the branch diameter. Guidelines range from 6D in older FDA guidance to 3D (ISPE, WHO TRS 970), 2D (ASME BPE) and 1.5D, described as state of the art for biotech." },
      { q: "Is D the diameter of the main pipe or the branch?", a: "The branch. A small branch off a large loop is judged on the small branch bore." },
      { q: "Why is the 6D rule no longer used?", a: "The ASME branch study abstract says the 6D limit was set mostly by what fabrication could achieve at the time. As methods improved, L/D of 2 or less became the standard, and testing showed long branches did not clear in good time." },
      { q: "Where is the dead-leg length measured from?", a: "It depends on the guideline. The old 6D figure was measured from the centre of the main pipe and the 3D figure from its wall. State the reference point and the end point, usually the valve seal, in your specification." }
    ]
  },
  {
    id: "180-vs-240-vs-320-grit-finish-ra",
    slug: "180-vs-240-vs-320-grit-finish-ra",
    seoTitle: "180 vs 240 vs 320 Grit Finish: Ra Values and How to Specify",
    title: "180 vs 240 vs 320 Grit Finish: What Each Means in Ra, and What to Write on the Order",
    category: "Surface Finish & EP",
    date: "December 11, 2026",
    readTime: "7 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "180, 240 and 320 grit finishes in Ra (µin and µm), why a grit number is not a specification, how grit compares with SF1 and SF4, and what to write instead.",
    image: "",
    tags: ["Grit Finish", "Ra", "Surface Finish", "SF1", "SF4", "ASTM A270", "Sanitary Tubing"],
    keyTakeaways: [
      "A published guide puts 180 grit at about 20–25 µin Ra, 240 grit at 15–20 µin and 320 grit at 9–11 µin. The same guide says the comparison is not exact.",
      "Grit describes the abrasive used. Ra is a measured roughness. Only Ra can be checked on the finished tube.",
      "At the guide values, 240 and 320 grit fall within SF1's 0.51 µm (20 µin) maximum, while 180 grit can exceed it.",
      "No grit number is SF4 on its own: SF4 is mechanically polished and then electropolished, to 0.38 µm (15 µin) maximum.",
      "Write a maximum Ra, or SF1 or SF4, and say whether it applies to the ID, the OD or both."
    ],
    content: `
<h2>1. The Short Answer</h2>
<p>A 180 grit polish is roughly 20–25 µin Ra (0.51–0.64 µm), 240 grit roughly 15–20 µin (0.38–0.51 µm) and 320 grit roughly 9–11 µin (0.23–0.28 µm). These figures come from an Oklahoma State University fact sheet on sanitary piping, which calls them a guide and says the match between grit and Ra is not exact. For an order, write the maximum Ra you need, or SF1 or SF4, rather than a grit number.</p>

<h2>2. Grit and Ra Side by Side</h2>
<table>
<caption>Guide to grit finish and Ra (OSU FAPC-127, Table 2). The µm values are converted at 1 µin = 0.0254 µm and rounded</caption>
<thead><tr><th>Grit</th><th>Ra, µin (guide range)</th><th>Ra, µm (converted)</th></tr></thead>
<tbody>
<tr><td>150</td><td>30–35</td><td>0.76–0.89</td></tr>
<tr><td>180</td><td>20–25</td><td>0.51–0.64</td></tr>
<tr><td>240</td><td>15–20</td><td>0.38–0.51</td></tr>
<tr><td>320</td><td>9–11</td><td>0.23–0.28</td></tr>
</tbody>
</table>
<p>The same fact sheet gives a point of comparison at the smooth end: an Ra of about 4 µin corresponds to a "mirror" finish. For converting any Ra figure between µm and µin, use our <a href="/resources/ra-surface-finish-converter/">Ra surface finish converter</a>.</p>

<h2>3. Why a Grit Number Is Not a Specification</h2>
<p>Grit is the number of abrasive grains in a given area: the higher the number, the finer the abrasive, much like sandpaper. It tells you what the polisher used, not what the surface measures. The OSU sheet says the grit-to-Ra comparison depends on variables such as the polishing equipment, the materials and the technique. Two shops polishing with the same 240 grit belt can leave different Ra values on the same tube.</p>
<p>Ra, the roughness average, is measured. The OSU sheet describes it as an arithmetic average of surface roughness, measured by the stylus motion of an instrument, as defined in ANSI/ASME B46.1. Because it is a number from an instrument, it can be checked on receipt, written on a report and compared against the order. A grit number cannot. Our article on <a href="/blog/ra-value-ep-pipes-surface-finish/">Ra values for EP pipes</a> explains how Ra is read and reported.</p>

${cta("Not sure which finish to write?", "Send the drawing note as it stands (for example \"180 grit ID\") with the size and grade, and we will quote it with the Ra figure it corresponds to. Quotation within 30 minutes, 24x7.")}

<h2>4. What ASTM A270 Lets You Specify</h2>
<p>ASTM A270 covers sanitary tubing for the dairy and food industry with special surface finishes. Its summary lists the finishes that may be specified:</p>
<ul>
<li>mill finish;</li>
<li>mechanically polished surface finish;</li>
<li>finish No. 80, No. 120, No. 180 and No. 240;</li>
<li>electropolished finish;</li>
<li>maximum roughness average (Ra) surface finish.</li>
</ul>
<p>So "No. 180" and "No. 240" are names A270 recognises, but the standard also lets you skip them and write a maximum Ra, which is the one you can measure. The same summary notes that a longitudinally polished finish is done on the inside surface only, while a circumferential polish can be done on the inside, the outside or both. See our <a href="/astm-a270-electropolished-tubes/">ASTM A270 electropolished tubes</a> page for the rest of the standard.</p>

<h2>5. Grit Compared with SF1 and SF4</h2>
<p>ASME BPE uses surface designations rather than grit. The two we supply are SF1, mechanically polished to Ra 0.51 µm (20 µin) maximum, and SF4, mechanically polished and electropolished to Ra 0.38 µm (15 µin) maximum. Set against the OSU guide values:</p>
<table>
<caption>Grit guide values against the SF1 and SF4 Ra limits</caption>
<thead><tr><th>Grit</th><th>Guide Ra, µm</th><th>Within SF1 (0.51 max)?</th><th>Within SF4 (0.38 max, plus EP)?</th></tr></thead>
<tbody>
<tr><td>180 grit</td><td>0.51–0.64</td><td>Only at the bottom of the guide range</td><td>No</td></tr>
<tr><td>240 grit</td><td>0.38–0.51</td><td>Yes, at the guide values</td><td>Ra only at the bottom of the range, and SF4 also needs electropolishing</td></tr>
<tr><td>320 grit</td><td>0.23–0.28</td><td>Yes</td><td>Ra yes, but it is not SF4 until it is electropolished</td></tr>
</tbody>
</table>
<p>Two points follow. First, "240 grit" and "SF1" are close but not the same thing: SF1 is a measured limit, so a 240 grit tube is SF1 only when its Ra report says so. In an Alfa Laval example cited in our SF1 vs SF4 article, a 240-grit polished surface measured Ra 0.55 µm, above the SF1 limit. Second, polishing finer does not turn a mechanical finish into SF4. Electropolishing is a separate step after mechanical polishing, and the SF4 designation includes it. Our comparison of <a href="/blog/sf1-vs-sf4-surface-finish/">SF1 vs SF4</a> covers when each one is used.</p>

<h2>6. If the Drawing Says This, Write This Instead</h2>
<table>
<caption>Turning a grit or descriptive finish note into an order line that can be checked</caption>
<thead><tr><th>Drawing says</th><th>Write on the order</th></tr></thead>
<tbody>
<tr><td>"150 grit ID" or "32 Ra ID"</td><td>ID mechanically polished, Ra 0.81 µm (32 µin) max; OD mill finish if that was the intent</td></tr>
<tr><td>"180 grit ID"</td><td>ID mechanically polished, Ra 0.64 µm (25 µin) max, or SF1 if the line needs 0.51 µm</td></tr>
<tr><td>"240 grit ID"</td><td>SF1: ID mechanically polished, Ra 0.51 µm (20 µin) max</td></tr>
<tr><td>"320 grit ID"</td><td>ID mechanically polished, Ra 0.38 µm (15 µin) max; SF4 if it must also be electropolished</td></tr>
<tr><td>"Mirror finish" or "EP"</td><td>SF4, or "electropolished, Ra … µm max" with the figure your line needs</td></tr>
<tr><td>"Polished" with no side named</td><td>The ID and OD finish stated separately</td></tr>
</tbody>
</table>
<p>The OSU sheet adds two practical notes for the OD. Outside polish is normally specified for appearance or easier cleaning, and piping that will be insulated is often specified unpolished. Writing ID and OD separately avoids paying for an OD polish that ends up under insulation.</p>

<h2>7. Checking the Finish You Receive</h2>
<ul>
<li><strong>Ask for a number.</strong> An Ra report gives a measured value you can compare with the order line. A grit number on a certificate is a description of the process, not a result.</li>
<li><strong>Use one unit.</strong> Mixing µin on the drawing and µm on the report causes most finish disputes. Convert once, with the <a href="/resources/ra-surface-finish-converter/">converter</a>, and write both on the order.</li>
<li><strong>Name the surface.</strong> A report should say whether it measured the ID or the OD.</li>
<li><strong>Keep the grade and the finish together.</strong> For hygienic 316L tube, the finish line sits next to the standard and the sulphur range; see <a href="/ss-316l-electropolished-tubes/">316L electropolished tubes</a>.</li>
</ul>

<h2>8. What We Supply</h2>
<p>Sakshi Forge, Mumbai, supplies electropolished tube and pipe in 304L and 316L to ASTM A270, A269, A249 and A312, in SF1 and SF4, with 904L supplied electropolished. Every heat carries an EN 10204 3.1 certificate traced to its heat number, PMI is done on every length, and each EP lot has an internal Ra report. For other grades, ask in your RFQ.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://pods.okstate.edu/fact-sheets/FAPC-127pod.pdf" target="_blank" rel="noopener">Oklahoma State University FAPC-127: Sanitary piping, standards and finishes (Tables 2 and 3)</a></li>
<li><a href="https://store.astm.org/a0270_a0270m-24.html" target="_blank" rel="noopener">ASTM A270/A270M-24: Seamless and welded austenitic stainless steel sanitary tubing (summary)</a></li>
</ul>
`,
    faqs: [
      { q: "What is the Ra value of a 240 grit finish?", a: "About 15–20 µin Ra, or 0.38–0.51 µm, according to the Oklahoma State University guide to grit and Ra. The guide says the match is not exact, so order a maximum Ra if the figure matters." },
      { q: "What is the Ra of a 180 grit finish?", a: "About 20–25 µin Ra, or 0.51–0.64 µm, on the same guide. The top of that range is above the SF1 limit of 0.51 µm, so 180 grit is not a safe substitute for SF1." },
      { q: "Is 320 grit the same as an electropolished finish?", a: "No. 320 grit is a mechanical polish of about 9–11 µin Ra. Electropolishing is a separate electrochemical step, usually after mechanical polishing, and SF4 includes it." },
      { q: "Does a 240 grit finish meet SF1?", a: "At the guide values, yes: 15–20 µin is within SF1's 20 µin (0.51 µm) maximum. But SF1 is a measured limit, so only an Ra measurement on the tube confirms it." },
      { q: "Which is smoother, 180 grit or 320 grit?", a: "320 grit. A higher grit number means a finer abrasive and a smoother surface, about 9–11 µin Ra for 320 grit against 20–25 µin for 180 grit on the OSU guide." }
    ]
  },
  {
    id: "electropolished-fittings-buyers-guide",
    slug: "electropolished-fittings-buyers-guide",
    seoTitle: "Electropolished Fittings Buyer's Guide: Which Fitting, Which Job",
    title: "Electropolished Fittings Buyer's Guide: Which Fitting for Which Job, the Standard Behind It and What to Check on Arrival",
    category: "Fittings & Components",
    date: "December 11, 2026",
    readTime: "14 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Electropolished fittings guide: tube vs pipe fittings, which fitting for which job, the standard behind each, ASME BPE tolerances, finish and arrival checks.",
    image: "",
    tags: ["Electropolished Fittings", "ASME BPE", "Hygienic Fittings", "Orbital Welding", "Clamp Ferrule", "MSS SP-97", "RFQ"],
    keyTakeaways: [
      "Electropolished fittings come in two families that do not mix: tube fittings sized by outside diameter (ASME BPE, orbital weld or clamp ends) and pipe fittings sized by NPS and schedule (ASME B16.9, B16.11, MSS SP-97).",
      "Pick the family from the line, then the fitting from the job: change direction, branch, change size, connect, close or take an instrument reading.",
      "ASME BPE allows an electropolished fitting a wider minus tolerance on wall than a mechanically polished one, because electropolishing removes metal. Check the wall against the right column.",
      "Small BPE elbows are not 1.5D: the 1/2\" and 3/4\" elbows share a 1.125\" centreline radius, so a 1/2\" elbow is about 2.25D.",
      "An RFQ line for a fitting needs seven things: type, size series, OD × wall, end type, grade, ID and OD finish, and documents."
    ],
    content: `
<p><strong>Quick answer:</strong> choose an electropolished fitting in two steps. First match the line: tube sized by outside diameter takes ASME BPE tube fittings with orbital weld or clamp ends; pipe sized by NPS and schedule takes ASME B16.9 butt-weld, B16.11 forged or MSS SP-97 branch fittings. Then pick the fitting for the job, and write its finish and wall tolerance on the order.</p>

<p>This guide sits over our 43 electropolished fitting pages. It does not repeat each page. It tells you which page you need, what standard sits behind that fitting, and what to check when the box arrives. For the tube itself, start with <a href="/electropolished-tubes/">electropolished tubes</a> or <a href="/electropolished-pipes/">electropolished pipes</a>.</p>

<h2>1. Tube Fittings or Pipe Fittings: Decide This First</h2>
<p>Most ordering mistakes with hygienic fittings come from mixing two size systems. A hygienic tube line is sized by its actual outside diameter: a 1" tube is 1.000" (25.4 mm) OD. A process pipe line is sized by nominal pipe size (NPS) and schedule: a 1" NPS pipe is 1.315" (33.4 mm) OD. A 1" tube fitting will not weld to 1" pipe, and the reverse is also true. Our <a href="/blog/stainless-steel-pipe-vs-tube/">pipe vs tube guide</a> explains the two systems in full, and the <a href="/resources/ep-pipe-size-chart/">EP pipe size chart</a> lists the sizes side by side.</p>
<table>
<caption>The two fitting families on an electropolished system</caption>
<thead><tr><th></th><th>Tube fittings</th><th>Pipe fittings</th></tr></thead>
<tbody>
<tr><td>Sized by</td><td>Tube OD and wall (e.g. 1" OD × 0.065")</td><td>NPS and schedule (e.g. 1" Sch 10S)</td></tr>
<tr><td>Main standard</td><td>ASME BPE dimensional tables; ASTM A270 tube</td><td>ASME B16.9 (butt weld), ASME B16.11 (socket weld and threaded), MSS SP-97 (branch outlets)</td></tr>
<tr><td>How they join</td><td>Orbital weld on a straight tangent, or a clamp ferrule</td><td>Butt weld, socket weld or thread</td></tr>
<tr><td>Typical service</td><td>Product, purified water, WFI, CIP supply and return</td><td>Utilities, chemical lines, higher-pressure process lines</td></tr>
<tr><td>Finish named as</td><td>A surface designation (SF1, SF4) or a maximum Ra</td><td>A maximum Ra, or "electropolished" with a figure</td></tr>
</tbody>
</table>
<p><strong>Decision rule:</strong> if the line is drawn in tube OD and will be orbital welded or clamped, buy tube fittings to ASME BPE. If it is drawn in NPS and schedule, buy pipe fittings to B16.9, B16.11 or SP-97, and state the electropolished finish as an extra line. Never let one purchase order mix the two without saying which line each item is for.</p>

<h2>2. Which Fitting for Which Job</h2>
<p>Every fitting on a hygienic line does one of a few jobs: turn, branch, change size, join, close or take a reading. The table maps each job to the fitting, the standard it is normally bought to, the usual end, and the words that should appear on the order. Each fitting name links to its own page.</p>
<table>
<caption>Job → fitting → governing standard → what to write on the RFQ</caption>
<thead><tr><th>Job</th><th>Fitting</th><th>Normally bought to</th><th>Usual end</th><th>Write on the RFQ</th></tr></thead>
<tbody>
<tr><td>Turn 90°</td><td><a href="/electropolished-pipe-fittings/electropolished-90-degree-elbow/">90° elbow</a></td><td>ASME BPE (tube) or B16.9 (pipe)</td><td>Weld tangent, or clamp</td><td>Angle, OD × wall, end each side</td></tr>
<tr><td>Turn 45°, keep a line draining</td><td><a href="/electropolished-pipe-fittings/electropolished-45-degree-elbow/">45° elbow</a></td><td>ASME BPE or B16.9</td><td>Weld tangent</td><td>As above</td></tr>
<tr><td>U-turn in a coil or loop</td><td><a href="/electropolished-pipe-fittings/electropolished-180-degree-return-bend/">180° return bend</a></td><td>ASME BPE or B16.9</td><td>Weld tangent</td><td>Centre-to-centre needed</td></tr>
<tr><td>Equal branch</td><td><a href="/electropolished-pipe-fittings/electropolished-tee/">Tee</a></td><td>ASME BPE or B16.9</td><td>Weld tangent, or clamp</td><td>Run × run × branch</td></tr>
<tr><td>Smaller branch</td><td><a href="/electropolished-pipe-fittings/electropolished-reducing-tee/">Reducing tee</a></td><td>ASME BPE or B16.9</td><td>Weld tangent</td><td>Run OD × branch OD</td></tr>
<tr><td>Sensor or gauge point</td><td><a href="/electropolished-pipe-fittings/electropolished-instrument-tee/">Instrument tee</a> (short outlet)</td><td>ASME BPE</td><td>Clamp on the branch</td><td>Short outlet, branch ferrule size</td></tr>
<tr><td>Four-way branch</td><td><a href="/electropolished-pipe-fittings/electropolished-cross/">Cross</a></td><td>ASME BPE or B16.9</td><td>Weld tangent</td><td>Size each port</td></tr>
<tr><td>Angled branch</td><td><a href="/electropolished-pipe-fittings/electropolished-lateral-tee/">Lateral tee</a></td><td>The standard named on your drawing</td><td>Butt weld</td><td>Branch angle, run and branch size</td></tr>
<tr><td>Size change, vertical line</td><td><a href="/electropolished-pipe-fittings/electropolished-concentric-reducer/">Concentric reducer</a></td><td>ASME BPE or B16.9</td><td>Weld tangent</td><td>Large OD × small OD</td></tr>
<tr><td>Size change, horizontal line</td><td><a href="/electropolished-pipe-fittings/electropolished-eccentric-reducer/">Eccentric reducer</a></td><td>ASME BPE or B16.9</td><td>Weld tangent</td><td>Large × small, flat side marked</td></tr>
<tr><td>Removable joint</td><td><a href="/electropolished-pipe-fittings/electropolished-clamp-ferrule/">Clamp ferrule</a> + <a href="/electropolished-pipe-fittings/electropolished-tri-clover-clamp/">clamp</a></td><td>ASME BPE</td><td>Weld one side, clamp face the other</td><td>Tube OD, ferrule type, gasket material</td></tr>
<tr><td>Close a line end</td><td><a href="/electropolished-pipe-fittings/electropolished-end-cap/">End cap</a> or <a href="/electropolished-pipe-fittings/electropolished-blind-cap/">blind cap</a></td><td>ASME BPE or B16.9</td><td>Weld, or clamp</td><td>OD, end type</td></tr>
<tr><td>Branch off a large pipe</td><td><a href="/electropolished-pipe-fittings/electropolished-weldolet/">Weldolet</a>, <a href="/electropolished-pipe-fittings/electropolished-sockolet/">sockolet</a>, <a href="/electropolished-pipe-fittings/electropolished-threadolet/">threadolet</a></td><td>MSS SP-97</td><td>Butt weld, socket weld or thread</td><td>Run NPS × branch NPS, schedule or class</td></tr>
<tr><td>Lap-joint flange end</td><td><a href="/electropolished-pipe-fittings/electropolished-short-stub-end/">Short</a> or <a href="/electropolished-pipe-fittings/electropolished-long-stub-end/">long stub end</a></td><td>MSS SP-43 (short) or B16.9 (long)</td><td>Butt weld</td><td>NPS, schedule, short or long</td></tr>
<tr><td>Join two pipe sizes with thread or bevel</td><td><a href="/electropolished-pipe-fittings/electropolished-swage-nipple/">Swage nipple</a></td><td>MSS SP-95</td><td>Plain, bevel or thread each end</td><td>Large × small NPS, each end</td></tr>
<tr><td>Small threaded or socket joints</td><td><a href="/electropolished-pipe-fittings/electropolished-coupling/">Coupling</a>, <a href="/electropolished-pipe-fittings/electropolished-union/">union</a>, <a href="/electropolished-pipe-fittings/electropolished-bushing/">bushing</a></td><td>ASME B16.11 (union: MSS SP-83)</td><td>Socket weld or thread</td><td>NPS, class 3000 or 6000, thread type</td></tr>
</tbody>
</table>
<p>Hose connections (<a href="/electropolished-pipe-fittings/electropolished-hose-barb/">hose barbs</a>, <a href="/electropolished-pipe-fittings/electropolished-hose-adapter/">hose adapters</a>) and <a href="/electropolished-pipe-fittings/electropolished-male-adapter/">male</a> and <a href="/electropolished-pipe-fittings/electropolished-female-adapter/">female adapters</a> sit at the edge of the system, where a tube line meets equipment. Name both ends on the order: the tube side and the equipment side.</p>

${cta("Not sure which fitting your line needs?", "Send the isometric or a line list. We reply with the fitting, the standard and the order wording within 30 minutes, 24×7.")}

<h2>3. Elbows: the Radius Is Not Always 1.5D</h2>
<p>Buyers who know pipe fittings expect a long-radius elbow to have a centreline radius (CLR) of 1.5 times the nominal size. ASME BPE tube elbows follow a different pattern at the small end. The dimension table that the Steel &amp; O'Brien 2024 BPE catalogue reproduces from ASME BPE Part DT gives these radii:</p>
<table>
<caption>Centreline radius of ASME BPE tube elbows, and the radius as a multiple of tube OD (source: Steel &amp; O'Brien BPE catalogue 2024, citing ASME BPE DT-3-1)</caption>
<thead><tr><th>Tube OD</th><th>CLR, in</th><th>CLR, mm</th><th>CLR ÷ OD</th></tr></thead>
<tbody>
<tr><td>1/2"</td><td>1.125</td><td>28.58</td><td>2.25</td></tr>
<tr><td>3/4"</td><td>1.125</td><td>28.58</td><td>1.5</td></tr>
<tr><td>1"</td><td>1.500</td><td>38.10</td><td>1.5</td></tr>
<tr><td>1-1/2"</td><td>2.250</td><td>57.15</td><td>1.5</td></tr>
<tr><td>2"</td><td>3.000</td><td>76.20</td><td>1.5</td></tr>
<tr><td>2-1/2"</td><td>3.750</td><td>95.25</td><td>1.5</td></tr>
<tr><td>3"</td><td>4.500</td><td>114.30</td><td>1.5</td></tr>
<tr><td>4"</td><td>6.000</td><td>152.40</td><td>1.5</td></tr>
<tr><td>6"</td><td>9.000</td><td>228.60</td><td>1.5</td></tr>
</tbody>
</table>
<p>Two practical points follow. First, a 1/2" and a 3/4" elbow take the same space on a drawing, so a designer who scales the 1/2" bend down from the 1" bend gets the route wrong. Second, the same catalogue gives the CLR tolerance as ±10% of the nominal OD, and the end-to-end and centre-to-end tolerance as 0.050" (1.27 mm). That is the allowance to use when you check a spool against the drawing.</p>
<p>A BPE elbow also has straight tangents at each end. The catalogue notes that the minimum tangent length comes from a separate ASME BPE table. The tangent is there so the orbital weld head can clamp on straight tube and the weld sits away from the bend. Our <a href="/blog/orbital-welding-ep-tube/">orbital welding guide</a> covers why that matters for the weld bead.</p>

<h2>4. The Tolerance Most Buyers Miss: EP Wall vs MP Wall</h2>
<p>Electropolishing removes a thin layer of metal from the surface. ASME BPE allows for this. In the DT-3-1 table, as reproduced in the Steel &amp; O'Brien catalogue, the wall tolerance for an electropolished fitting is wider on the minus side than for a mechanically polished one:</p>
<table>
<caption>ASME BPE fitting tolerances by size (source: Steel &amp; O'Brien BPE catalogue 2024, citing ASME BPE DT-3-1)</caption>
<thead><tr><th>Tube OD</th><th>OD tolerance, in</th><th>Wall tol., mech. polished, in</th><th>Wall tol., electropolished, in</th><th>Squareness, face to tangent, max, in</th><th>Off plane, max, in</th></tr></thead>
<tbody>
<tr><td>1/2" – 1"</td><td>±0.005</td><td>+0.005 / −0.008</td><td>+0.005 / −0.010</td><td>0.005 (1/2", 3/4"); 0.008 (1")</td><td>0.030</td></tr>
<tr><td>1-1/2" – 2"</td><td>±0.008</td><td>+0.005 / −0.008</td><td>+0.005 / −0.010</td><td>0.008</td><td>0.050</td></tr>
<tr><td>2-1/2" – 3"</td><td>±0.010</td><td>+0.005 / −0.008</td><td>+0.005 / −0.010</td><td>0.010 (2-1/2"); 0.016 (3")</td><td>0.050</td></tr>
<tr><td>4"</td><td>±0.015</td><td>+0.008 / −0.010</td><td>+0.008 / −0.012</td><td>0.016</td><td>0.060</td></tr>
<tr><td>6"</td><td>±0.030</td><td>+0.015 / −0.015</td><td>+0.015 / −0.017</td><td>0.030</td><td>0.060</td></tr>
</tbody>
</table>
<p>Why it matters: on a 1" × 0.065" fitting, the mechanically polished minimum wall is 0.057", and the electropolished minimum is 0.055". An inspector who checks an SF4 fitting against the mechanically polished column can reject a good part. An inspector who checks an SF1 fitting against the electropolished column can accept a thin one. Write the finish designation on the order, and check the wall against the column for that finish.</p>
<p>The squareness limit matters for the weld, not just the look. If the tangent face is not square, the orbital head closes on a gap that varies around the joint, and the bead width changes with it. The same applies to tube ends cut on site; see the <a href="/blog/ep-pipe-inspection-checklist/">EP pipe inspection checklist</a> for the tube side.</p>

<h2>5. Finish: Name the ID and the OD Separately</h2>
<p>Fitting catalogues give the inside and outside finish as separate choices. The Steel &amp; O'Brien catalogue, for example, lists these combinations:</p>
<table>
<caption>How a BPE fitting catalogue separates ID and OD finish (source: Steel &amp; O'Brien BPE catalogue 2024)</caption>
<thead><tr><th>Designation</th><th>ID (product contact)</th><th>OD</th></tr></thead>
<tbody>
<tr><td>SF0</td><td>Unpolished</td><td>Unpolished</td></tr>
<tr><td>SF1</td><td>Mechanically polished, Ra 20 µin (0.51 µm) max</td><td>Unpolished, or mechanically polished 32 µin Ra</td></tr>
<tr><td>SF4</td><td>Mechanically polished and electropolished, Ra 15 µin (0.38 µm) max</td><td>Unpolished, or mechanically polished 32 µin Ra</td></tr>
</tbody>
</table>
<p>So "SF4" on its own tells the supplier about the bore only. If the fittings are on show in a clean room and the OD should be polished, say so. If the line will be insulated, an unpolished OD is the sensible choice. We supply SF1 and SF4; for the difference between them, read <a href="/blog/sf1-vs-sf4-surface-finish/">SF1 vs SF4</a>, and convert µin and µm with the <a href="/resources/ra-surface-finish-converter/">Ra converter</a>.</p>
<p>Keep the fitting finish the same as the tube finish. A WFI loop built from SF4 tube with SF1 fittings has its roughest surfaces at the elbows and tees, which are the places where flow changes and deposits start. Our <a href="/blog/wfi-loop-piping-design/">WFI loop design guide</a> covers the rest of the loop.</p>

<h2>6. Branches: Keep Them Short</h2>
<p>Every branch is a possible dead leg. ASME BPE recommends an L/D of 2 or less, measured from the inside wall of the main run; our <a href="/blog/dead-leg-ld-rule-hygienic-piping/">dead-leg L/D rule</a> article works through the numbers. The fitting choice decides most of that length before the line is built:</p>
<ul>
<li><strong>Instrument points:</strong> use a short-outlet <a href="/electropolished-pipe-fittings/electropolished-instrument-tee/">instrument tee</a>, not a full tee with a reducer on the branch. The reducer adds length that counts against L/D.</li>
<li><strong>Large-pipe branches:</strong> on NPS pipe, a <a href="/electropolished-pipe-fittings/electropolished-weldolet/">weldolet</a> keeps the branch close to the run wall, where a reducing tee would add two welds.</li>
</ul>

<h2>7. Size Changes: Which Reducer, Which Way Up</h2>
<p>A <a href="/electropolished-pipe-fittings/electropolished-concentric-reducer/">concentric reducer</a> keeps the centreline. Use it on vertical lines. An <a href="/electropolished-pipe-fittings/electropolished-eccentric-reducer/">eccentric reducer</a> keeps one wall straight. On a horizontal hygienic line it goes flat side down, so the bottom of the line has no step and drains after CIP. At a pump suction on a process line it often goes flat side up, so no air collects at the top. The two uses pull in opposite directions, so mark the flat side on the isometric and check it at installation.</p>

<h2>8. Worked RFQ Example</h2>
<p>A pharma purified-water loop in 316L tube, 1-1/2" and 1", orbital welded, SF4 bore. The fittings list on the RFQ:</p>
<ul>
<li>90° elbow, ASME BPE, 1-1/2" OD × 0.065" wall, weld tangent both ends, 316L, ID SF4, OD unpolished — qty 24 pcs</li>
<li>Reducing tee, ASME BPE, 1-1/2" × 1-1/2" × 1" OD, 0.065" wall, weld tangents, 316L, ID SF4, OD unpolished — qty 6 pcs</li>
<li>Instrument tee, short outlet, ASME BPE, 1-1/2" OD run, 3/4" clamp ferrule branch, 316L, ID SF4 — qty 4 pcs</li>
<li>Eccentric reducer, ASME BPE, 1-1/2" × 1" OD, 0.065" wall, weld tangents, 316L, ID SF4 — qty 2 pcs (install flat side down)</li>
<li>Clamp ferrule, ASME BPE, 1" OD × 0.065" wall, 316L, ID SF4 — qty 10 pcs</li>
<li>All items: sulphur 0.005–0.017% to suit orbital welding; EN 10204 3.1 certificate traced to heat number; PMI; Ra report per electropolished lot; ends capped and bagged.</li>
</ul>
<p>Each line answers the seven questions a supplier has to ask: type, size series, OD × wall, end type, grade, ID and OD finish, and documents. The sulphur line ties the fittings to the tube heat for a steady weld; see <a href="/blog/316l-sulfur-content-orbital-welding/">316L sulphur content for orbital welding</a>.</p>

<h2>9. What to Check When the Fittings Arrive</h2>
<ol>
<li><strong>Marking against the certificate.</strong> Each fitting should carry a heat number that appears on the EN 10204 3.1 certificate. See <a href="/en-10204-31-mtc/">how to read a 3.1 certificate</a>.</li>
<li><strong>Grade.</strong> Match the PMI record to the grade on the order, piece by piece.</li>
<li><strong>Finish report.</strong> The Ra report should name the surface measured (ID) and give values at or below the order limit, in the same unit as the order.</li>
<li><strong>OD and wall.</strong> Measure at the tangent end and compare with the DT-3-1 column for the finish you ordered (Section 4).</li>
<li><strong>Squareness and angle.</strong> Place an elbow on a surface plate and check the tangent face with a square; off-angle and off-plane limits are in the same table.</li>
<li><strong>Protection.</strong> Ends capped, fittings bagged, no marks from handling on the bore. Our <a href="/blog/ep-pipe-packing-transport/">packing and transport guide</a> lists what good packing looks like.</li>
</ol>

<h2>10. Common Mistakes</h2>
<ul>
<li><strong>Ordering by "size" alone.</strong> "1 inch tee" does not say tube or pipe. Write OD × wall for tube, NPS × schedule for pipe.</li>
<li><strong>Grit numbers instead of a finish.</strong> "240 grit" is a process, not a limit; write SF1 or a maximum Ra. Our <a href="/blog/180-vs-240-vs-320-grit-finish-ra/">grit vs Ra article</a> explains the gap.</li>
<li><strong>Mixing dimension series.</strong> An ASME BPE fitting does not line up with DIN 11850 tube. Order fittings in the same series as the tube. Our <a href="/blog/hygienic-tube-standards-compared/">EN 10357 vs DIN 11866 vs ASME BPE comparison</a> explains the series.</li>
<li><strong>Leaving out the OD finish.</strong> The supplier then picks one, and it may not be the one you wanted.</li>
<li><strong>Checking the wrong tolerance column.</strong> SF4 and SF1 fittings have different minus wall limits.</li>
</ul>

<h2>11. What We Supply</h2>
<p>Sakshi Forge, Mumbai, supplies electropolished tube and pipe in 304L and 316L to ASTM A270, A269, A249 and A312, in SF1 and SF4, with 904L supplied electropolished. Every heat carries an EN 10204 3.1 certificate traced to its heat number, PMI is done on every length, and each EP lot has an internal Ra report. The fittings in the table above are listed on our <a href="/electropolished-pipe-fittings/electropolished-bpe-fittings/">ASME BPE fittings</a> page and the pages it links to. For other grades, ask in your RFQ.</p>

${cta("Send your fittings list", "Paste the list as you have it. We return it in the seven-point format above, with a quotation, within 30 minutes.")}

<h2>Sources</h2>
<ul>
<li><a href="https://www.steelobrien.com/wp-content/uploads/2024/04/BPE-Catalog-2024.pdf" target="_blank" rel="noopener">Steel &amp; O'Brien, BPE Products Catalog 2024: finish designations, and dimensions and tolerances as specified in ASME BPE Part DT-3-1</a></li>
<li><a href="https://www.wermac.org/fittings/olets_general.html" target="_blank" rel="noopener">Wermac: Branch connection fittings (MSS SP-97) — weldolet, sockolet, threadolet</a></li>
<li><a href="https://www.asme.org/codes-standards/find-codes-standards/bpe-bioprocessing-equipment" target="_blank" rel="noopener">ASME BPE: Bioprocessing Equipment (standard overview)</a></li>
</ul>
`,
    faqs: [
      { q: "What is the difference between an ASME BPE fitting and a B16.9 fitting?", a: "An ASME BPE fitting is a tube fitting sized by outside diameter, with straight tangents for orbital welding and a finish designation such as SF4. A B16.9 fitting is a butt-weld pipe fitting sized by NPS and schedule. They do not fit each other's lines." },
      { q: "What is the centreline radius of a 1 inch ASME BPE elbow?", a: "1.500 inches (38.10 mm), which is 1.5 times the tube OD. The 1/2 and 3/4 inch elbows both use 1.125 inches, so the 1/2 inch elbow is about 2.25 times its OD." },
      { q: "Why is the wall tolerance different for electropolished fittings?", a: "Electropolishing removes a thin layer of metal. ASME BPE allows for this with a wider minus tolerance: for 1/2 to 3 inch fittings, −0.010 inch electropolished against −0.008 inch mechanically polished." },
      { q: "Does SF4 cover the outside of the fitting?", a: "No. SF4 describes the inside, product-contact surface. Fitting catalogues offer the OD unpolished or mechanically polished as a separate choice, so state the OD finish on the order." },
      { q: "Which fitting should I use for a pressure gauge on a hygienic line?", a: "A short-outlet instrument tee with a clamp ferrule on the branch. It keeps the branch short for the dead-leg rule and lets the gauge come off for calibration." }
    ]
  },
  {
    id: "hygienic-tube-standards-compared",
    slug: "hygienic-tube-standards-compared",
    seoTitle: "Hygienic Tube Standards: EN 10357, DIN 11866 vs ASME BPE",
    title: "Hygienic Tube Standards Compared: EN 10357, DIN 11866, ASME BPE and ASTM A270, and How to Turn a European Drawing into an RFQ",
    category: "Standards & Specifications",
    date: "December 11, 2026",
    readTime: "13 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "EN 10357 vs DIN 11866 vs ASME BPE: hygienic and aseptic tube families, series A/C/D, tolerance and Ra rules, and how to turn a DIN drawing into an RFQ.",
    image: "",
    tags: ["EN 10357", "DIN 11866", "DIN 11850", "ASME BPE", "ASTM A270", "Hygienic Tube", "Aseptic", "RFQ"],
    keyTakeaways: [
      "European hygienic tube comes in two families: hygienic (DIN 11850, now EN 10357, with DIN 11851/11852/11853 and DIN 32676 connections) and aseptic (DIN 11866 tube with DIN 11864 and 11865 parts).",
      "EN 10357 replaced DIN 11850 at the start of 2014. Its series A keeps the old DIN 11850 sizes, series C follows ASME BPE sizes and series D follows ISO 2037.",
      "DIN 11866 tightens tolerances against EN 10357-A from DN65 (wall) and DN100 (outside diameter), and its H3 class asks for Ra below 0.8 µm in the weld area too.",
      "None of the European finish classes means electropolished on its own. If you need EP, write EP and a maximum Ra, or name ASME BPE SF4.",
      "A European line moves to an ASTM A270 / ASME BPE order cleanly only when it is already in the inch series (EN 10357-C or DIN series C). A metric line needs a design decision, not a substitution."
    ],
    content: `
<p><strong>Quick answer:</strong> EN 10357 (the successor of DIN 11850) covers hygienic tube for food, dairy and general process lines; DIN 11866 covers aseptic tube for pharma and chemical plants and is not interchangeable with it. ASME BPE and ASTM A270 are the inch-based US pair. Only the inch series of the European standards matches an ASTM A270 / BPE order.</p>

<p>This article is for the buyer or project engineer who receives a drawing from a European OEM and has to place the order with a supplier that works to ASTM and ASME. It is a map, not a size chart. For the side-by-side OD × wall figures of the inch, DIN 11850 and SMS series, use our <a href="/sanitary-hygienic-ep-pipes/">sanitary and hygienic EP pipes page</a>, which already carries those tables. Here we cover what each standard is for, where they differ in tolerance and finish, and how to rewrite a European line as an RFQ without changing what the designer meant.</p>

<h2>1. Two European Families: Hygienic and Aseptic</h2>
<p>The German standards come in sets: a tube standard plus the fittings and connections made to fit it. Alfa Laval's overview of DIN 11850 and EN 10357 lists the two sets this way:</p>
<ul>
<li><strong>Hygienic:</strong> DIN 11850 tubes (now EN 10357), DIN 11851 unions, DIN 11852 bends, tees and reducers, and DIN 11853 clamp, flange and threaded connections. Alfa Laval's DIN fittings leaflet adds that EN 10357-A tube is typically used with DIN 11852, DIN 11851, DIN 11853 and DIN 32676 clamps.</li>
<li><strong>Aseptic:</strong> DIN 11866 tubes, DIN 11865 tees, reducers and bends, and DIN 11864 connections. The same leaflet says DIN 11866 tube is typically used with DIN 11864 and DIN 11865.</li>
</ul>
<p>The split matters more than the numbers. An aseptic line is designed so that every joint and surface can be cleaned and sterilised to a tighter standard. If your drawing says DIN 11864 or DIN 11865 anywhere, treat the whole line as aseptic, even where the tube note is brief.</p>

<p>On the US side, the pair is different in kind. <a href="/astm-a270-electropolished-tubes/">ASTM A270</a> is a product standard for sanitary tubing: grade, manufacture, tests and finish options. <a href="/asme-bpe-electropolished-tubes/">ASME BPE</a> is a standard for bioprocessing equipment that sets dimensions, tolerances and surface finish designations such as SF1 and SF4 for tube and fittings. A pharma order usually names both. Our <a href="/blog/astm-a270-vs-a269-vs-a249-vs-a312/">comparison of A270, A269, A249 and A312</a> explains how the ASTM product standards divide the work.</p>

<table>
<thead><tr><th>Standard</th><th>What it covers</th><th>Family</th><th>Parts it is used with</th></tr></thead>
<tbody>
<tr><td>DIN 11850 (withdrawn 2014)</td><td>Hygienic stainless tube</td><td>Hygienic</td><td>DIN 11851, 11852, 11853</td></tr>
<tr><td>EN 10357 (series A, C, D)</td><td>Welded hygienic stainless tube; replaced DIN 11850</td><td>Hygienic</td><td>Series A: DIN 11851, 11852, 11853, DIN 32676</td></tr>
<tr><td>DIN 11866</td><td>Seamless and welded tube for aseptic use, OD 6.35 to 219.1 mm</td><td>Aseptic</td><td>DIN 11864, DIN 11865, DIN 32676</td></tr>
<tr><td>ASTM A270</td><td>Seamless and welded sanitary tubing (product standard)</td><td>Sanitary, US</td><td>Named together with ASME BPE for pharma</td></tr>
<tr><td>ASME BPE</td><td>Bioprocessing equipment: dimensions, tolerances, finish (SF1, SF4 and others)</td><td>Bioprocessing, US</td><td>BPE tube fittings, clamp ferrules</td></tr>
</tbody>
</table>
<p><em>Sources: Alfa Laval DIN 11850/EN 10357 overview and DIN EN 10357-A fittings leaflet; DIN 11866:2016-11 product page at DIN Media; ASME BPE overview.</em></p>

${cta("Have a European drawing on your desk?", "Send the tube and fitting notes as they appear on the drawing. We reply within 30 minutes with the ASTM / ASME BPE lines we can quote and the points your engineer must confirm.")}

<h2>2. EN 10357 Replaced DIN 11850: What Changed</h2>
<p>DIN 11850 was replaced by the European standard EN 10357 at the beginning of 2014, so that EU countries share one hygienic tube standard instead of several national ones. Old drawings still say DIN 11850. The two are close, but not identical: according to Alfa Laval, EN 10357 defines a tolerance for 254 mm tube, which DIN 11850 did not, and both limit straightness to 0.0015 × length, with no more than 2 mm per metre.</p>
<p>EN 10357 groups its sizes into series. Alfa Laval's overview states the basis of each:</p>
<ul>
<li><strong>Series A</strong> follows the dimensions of the old DIN 11850. Alfa Laval's leaflet specifies "former DIN 11850 Reihe 2": for example DN25 is 29 × 1.5 mm and DN50 is 53 × 1.5 mm.</li>
<li><strong>Series C</strong> follows ASME BPE sizes, so its tube is sized in inches.</li>
<li><strong>Series D</strong> follows ISO 2037 sizes, the ones used in Swedish and SMS-style dairy lines.</li>
</ul>
<p>One trap is worth knowing. DIN 11850 had more than one row of sizes (Reihe 1 and Reihe 2). Alfa Laval notes that its DIN 11851 "W" expanding connections are meant for the old Reihe 1 and do not match EN 10357-A tube up to DN50. So a drawing that says only "DIN 11850" with an old union type may be on a different row from a newer line that says EN 10357-A. Ask the engineer which row is meant before anything is cut.</p>

<h2>3. DIN 11866: The Aseptic Tube Standard</h2>
<p>DIN 11866 (current edition 2016-11) is titled "Stainless steel components for aseptic applications in the chemical and pharmaceutical industry – Tubes". The DIN Media product page states that it covers seamless and welded tube with outside diameters from 6.35 mm to 219.1 mm, sets dimensions, materials, inner and outer surface finish and marking, and that the tube, after end processing, suits orbital welding and the DIN 11864, DIN 11865, DIN 11867 and DIN 32676 parts. The page is plain on one point: the standard differs significantly from others such as DIN EN 10357 and "is not interchangeable with other standards on stainless steel tubes".</p>
<p>Two features set DIN 11866 apart in practice:</p>
<ul>
<li><strong>Hygiene classes.</strong> Tube is ordered in a hygiene class from H1 to H5 (Kieselmann lists all five as available). The class fixes the surface finish. We do not quote the Ra limit of every class here because we could not open a source that states them clearly; take them from the standard's own table.</li>
<li><strong>Three series.</strong> The 2026 draft of the matching fittings standard, E DIN 11865:2026-02, gives tees, bends, reducers and end caps for Reihe A, Reihe B and Reihe C, with Reihe C "nach ASME BPE-2024", that is, to ASME BPE dimensions. It also has reducers for transitions between series B and A, B and C, and A and C. The 6.35 mm lower size limit of DIN 11866 is exactly 1/4 inch.</li>
</ul>
<p>The 2016 contents list shows what an aseptic tube order is expected to state: dimensions and tolerances, straightness, tube ends, designation and ordering details, materials, surface finish and execution, testing and documentation, acceptance criteria, marking, and packaging. It also carries an annex on delta ferrite content. The 2026 fittings draft adds a separate table of visual acceptance criteria for electropolished inner surfaces. Both are signs of how much the aseptic family expects to be written down.</p>

<h2>4. Tolerance and Pressure: EN 10357-A against DIN 11866</h2>
<p>Because both standards share the same metric outside diameters in series A, buyers often assume the tube is the same. Alfa Laval's leaflet shows it is not. The tolerances match up to DN50, then DIN 11866 tightens: the wall from DN65 and the outside diameter from DN100. The pressure columns are Alfa Laval's own calculation for welded tube in 1.4301 with full weld-seam strength.</p>

<table>
<thead><tr><th>DN</th><th>OD × wall (mm)</th><th>OD tol. EN 10357-A</th><th>OD tol. DIN 11866</th><th>Wall tol. EN 10357-A</th><th>Wall tol. DIN 11866</th><th>Max. bar at 20 °C</th><th>Max. bar at 150 °C</th></tr></thead>
<tbody>
<tr><td>25</td><td>29 × 1.5</td><td>±0.15</td><td>±0.15</td><td>±0.15</td><td>±0.15</td><td>159</td><td>98</td></tr>
<tr><td>50</td><td>53 × 1.5</td><td>±0.27</td><td>±0.27</td><td>±0.15</td><td>±0.15</td><td>87</td><td>53</td></tr>
<tr><td>65</td><td>70 × 2</td><td>±0.35</td><td>±0.35</td><td>±0.20</td><td>±0.15</td><td>87</td><td>54</td></tr>
<tr><td>80</td><td>85 × 2</td><td>±0.43</td><td>±0.43</td><td>±0.20</td><td>±0.15</td><td>72</td><td>44</td></tr>
<tr><td>100</td><td>104 × 2</td><td>±0.78</td><td>±0.52</td><td>±0.20</td><td>±0.15</td><td>59</td><td>36</td></tr>
<tr><td>150</td><td>154 × 2</td><td>±1.16</td><td>±0.77</td><td>±0.20</td><td>±0.15</td><td>39</td><td>24</td></tr>
<tr><td>200</td><td>204 × 2</td><td>±1.53</td><td>±1.02</td><td>±0.20</td><td>±0.15</td><td>30</td><td>18</td></tr>
</tbody>
</table>
<p><em>Source: Alfa Laval, Hygienic fittings DIN EN 10357-A product leaflet (sizes, tolerances and permissible operating pressures). Tolerances in mm.</em></p>
<p>What this means for an order: a tube made to EN 10357-A at DN100 can be 0.78 mm off on the outside diameter and still pass, while DIN 11866 allows 0.52 mm. On an orbital weld, that difference shows up as mismatch at the joint. If the drawing says DIN 11866, the tighter column applies, and a series A tube from stock may not meet it.</p>

<h2>5. How Each Standard States Surface Finish</h2>
<p>Finish is where the two traditions speak different languages. The European tube standards use surface codes and hygiene classes; ASME BPE uses SF numbers with a maximum Ra. The table puts the codes the sources define next to each other.</p>

<table>
<thead><tr><th>Code</th><th>Standard</th><th>Inner surface</th><th>Inner weld area</th><th>Outer surface</th><th>Electropolished?</th></tr></thead>
<tbody>
<tr><td>CC</td><td>EN 10357-A / DIN 11850</td><td>Ra &lt; 0.8 µm, pickled and passivated</td><td>Ra &lt; 1.6 µm</td><td>Pickled and passivated</td><td>No</td></tr>
<tr><td>CD</td><td>EN 10357-A / DIN 11850</td><td>Ra &lt; 0.8 µm, pickled and passivated</td><td>Ra &lt; 1.6 µm</td><td>Polished, Ra &lt; 1.0 µm</td><td>No</td></tr>
<tr><td>BC</td><td>EN 10357-A / DIN 11850</td><td>Ra &lt; 0.8 µm, annealed</td><td>Ra &lt; 1.6 µm</td><td>Pickled and passivated or bright annealed</td><td>No</td></tr>
<tr><td>BD</td><td>EN 10357-A / DIN 11850</td><td>Ra &lt; 0.8 µm, annealed</td><td>Ra &lt; 1.6 µm</td><td>Polished, Ra &lt; 1.0 µm</td><td>No</td></tr>
<tr><td>H3</td><td>DIN 11866</td><td>Ra &lt; 0.8 µm</td><td>Ra &lt; 0.8 µm</td><td>Pickled, or polished to Ra &lt; 1.0 µm</td><td>No</td></tr>
<tr><td>SF1</td><td>ASME BPE</td><td>Ra max 0.51 µm (20 µin), mechanical polish</td><td>—</td><td>Ordered separately</td><td>No</td></tr>
<tr><td>SF4</td><td>ASME BPE</td><td>Ra max 0.38 µm (15 µin), mechanical polish and electropolish</td><td>—</td><td>Ordered separately</td><td>Yes</td></tr>
</tbody>
</table>
<p><em>Sources: Alfa Laval DIN EN 10357-A leaflet (CC, CD, BC, BD, H3); Steel &amp; O'Brien BPE Catalog 2024 (SF1, SF4). Kieselmann describes DIN 11866 BC as annealed and etched inside and out, and BD as annealed, etched inside and polished outside.</em></p>
<p>On paper, EN 10357 writes these codes with a class prefix (CL1 or CL2) in front of CC, CD, BC or BD, while DIN 11850 uses the surface code alone, so "CL1 BC" and "BC" on two drawings can describe the same surface family.</p>

<p>Three things stand out:</p>
<ol>
<li><strong>The weld area is the European tell.</strong> EN 10357-A allows the inner weld area to be twice as rough as the parent tube (1.6 against 0.8 µm). DIN 11866 H3 holds the weld area to the same 0.8 µm. That single cell is often why a drawing says DIN 11866.</li>
<li><strong>Measurement rules are written into EN 10357.</strong> Alfa Laval summarises them: Ra to ISO 4287, measured by the ISO 4288 method on at least every 20th tube length, 5 mm from the tube end, with the joint area and inner surface documented in the acceptance certificate. A measurement across the weld seam is a separate agreement. If your plant cares about the seam, write that agreement into the order.</li>
<li><strong>None of the European codes above means electropolished.</strong> They are pickled, annealed or mechanically polished surfaces. SF4 is the one in the table that includes electropolishing, and at 0.38 µm it is also the smoothest. If the user requirement says "electropolished", the order has to say it in words. Our <a href="/blog/sf1-vs-sf4-surface-finish/">SF1 vs SF4 guide</a> covers the choice, and the <a href="/resources/ra-surface-finish-converter/">Ra converter</a> moves between µm and µin.</li>
</ol>

<h2>6. Testing, Material and Documents</h2>
<p>Per Alfa Laval's overview, EN 10357 tube is tested to EN 10217-7 in test category 1, or test category 2 together with AD 2000 Merkblatt W2. The materials it lists are 1.4301 (304), 1.4307 (304L) and 1.4404 (316L), the EN numbers from EN 10088. Alfa Laval states that its DIN 11866 tube is annealed, pickled and passivated to EN 10217-7 W2Ab, and that all its product-wetted parts come with an EN 10204 3.1 certificate; Kieselmann also offers 3.1 to EN 10204, with AD 2000 W2 on request.</p>
<p>For a buyer converting to ASTM, two points matter. First, the EN number and the ASTM grade are close relatives, not twins: 1.4404 is sold as 316L, but EN 10088 and ASTM set their own chemistry limits, so if both must be met, ask for a heat certified to both and check it on the certificate. Second, AD 2000 and the EU Pressure Equipment Directive are European regulatory frames. If the finished skid goes to Europe, ask the OEM which documents its notified body expects before you order. Our <a href="/en-10204-31-mtc/">EN 10204 3.1 certificate guide</a> shows what a 3.1 should carry.</p>

<h2>7. The Decision Rule: Can This Line Become an ASTM A270 / BPE Order?</h2>
<p>Read the tube note on the drawing and follow the first rule that fits:</p>
<ol>
<li><strong>It says EN 10357-C, or DIN 11866 / DIN 11865 series C.</strong> The sizes are ASME BPE inch sizes. The line can be ordered as ASTM A270 tube to ASME BPE dimensions. You still need the engineer to confirm the finish (Section 5) and, for DIN 11866, the tighter tolerances.</li>
<li><strong>It says EN 10357-A, DIN 11850, DIN 11866 series A, or a metric size such as 29 × 1.5 or 53 × 1.5.</strong> No inch tube fits. A 1 inch BPE tube is 25.40 × 1.65 mm; DN25 series A is 29 × 1.5 mm. The fittings, clamps and orbital weld heads all follow the series. This is a design decision for the owner and the OEM: keep the metric series, or re-specify the line in series C. Do not let anyone "substitute the nearest size".</li>
<li><strong>It says EN 10357-D or ISO 2037.</strong> Same as rule 2: a metric series with its own fittings (ISO 2852, SMS). See the series table on our <a href="/sanitary-hygienic-ep-pipes/">sanitary EP pipes page</a>.</li>
<li><strong>It mixes series.</strong> A metric process skid joining an inch utility header is normal. The joint is made with a transition reducer, and E DIN 11865:2026-02 lists reducers for A to C and B to C transitions. Put the transition fitting on the drawing, not in the welder's head.</li>
<li><strong>It names an aseptic class (H1 to H5) or EP.</strong> Write the finish as a measured number. If EP is meant, state EP and the maximum Ra, or name ASME BPE SF4.</li>
</ol>
<p>Whatever rule applies, check <a href="/blog/dead-leg-ld-rule-hygienic-piping/">dead legs</a> again after a series change: branch lengths are measured from the tube, so a series swap can change the L/D ratio at an instrument tee.</p>

<h2>8. Worked Example: From a European Note to an RFQ Line</h2>
<p>A European OEM sends a skid drawing for a purified water loop. The tube note reads:</p>
<blockquote><p>"Aseptic tube to DIN 11866, series C, 1 inch, hygiene class H3, material 1.4404. Orbital welded. Fittings to DIN 11865."</p></blockquote>
<p>Rule 1 applies: series C is the ASME BPE inch series, so the tube can be ordered to ASTM A270 with BPE dimensions. The RFQ line becomes:</p>
<blockquote><p>"Tube, ASTM A270, grade 316L (to match 1.4404; heat to meet both if required), 1.000 in OD × 0.065 in wall (25.40 × 1.65 mm), ASME BPE dimensions and tolerances. ID finish: SF1, 0.51 µm Ra max, <em>or</em> SF4, 0.38 µm Ra max electropolished, as confirmed by the engineer. OD finish: state. Ends: square cut, capped and bagged. Documents: EN 10204 3.1 traced to heat number, PMI record, Ra report. Quantity in metres."</p></blockquote>
<p>Then send three questions back to the OEM before ordering:</p>
<ul>
<li>H3 asks for Ra below 0.8 µm in the weld area. Does the OEM need a seam measurement, which EN-style tube treats as a separate agreement?</li>
<li>Is electropolishing required, or is a mechanically polished SF1 surface acceptable? H3 does not say EP.</li>
<li>Do the DIN 11865 series C fittings and the BPE tube come from the same dimension series, so the tangents line up for orbital welding? Our <a href="/blog/electropolished-fittings-buyers-guide/">EP fittings buyer's guide</a> lists what to check on each fitting.</li>
</ul>
<p>The same note with "series A, DN25" instead would stop at rule 2. The answer to the OEM is then a design question, not a quotation.</p>

<h2>9. Common Mistakes</h2>
<ul>
<li><strong>"DIN 11850 equivalent" on an inch order.</strong> There is no inch equivalent of series A. The OD differs, so the fittings differ.</li>
<li><strong>Treating DIN 11866 as EN 10357 with a new name.</strong> DIN says it is not interchangeable, and the tolerance table above shows why.</li>
<li><strong>Reading a hygiene class as "electropolished".</strong> H3 is a roughness class. EP must be written.</li>
<li><strong>Ignoring the weld area.</strong> EN 10357-A allows 1.6 µm there; an aseptic user may not accept it.</li>
<li><strong>Assuming the EN number and the ASTM grade are one material.</strong> They overlap; the limits are each standard's own. Check the 3.1.</li>
<li><strong>Forgetting the sulphur range for orbital welding.</strong> Two heats with very different sulphur weld badly together. See <a href="/blog/316l-sulfur-content-orbital-welding/">316L sulphur and orbital welding</a>.</li>
</ul>

<h2>10. What We Supply</h2>
<p>Sakshi Forge, Mumbai, supplies electropolished tube and pipe in 304L and 316L to ASTM A270, A269, A249 and A312, in SF1 and SF4, with 904L supplied electropolished. Every heat carries an EN 10204 3.1 certificate traced to its heat number, PMI is done on every length, and each EP lot has an internal Ra report. DIN and EN tube standards appear in this article for comparison only. For inch sizes, see our <a href="/resources/ep-pipe-size-chart/">EP size chart</a> and the <a href="/electropolished-tubes/">electropolished tubes</a> page. For other grades, ask in your RFQ.</p>

${cta("Send the drawing note, not a guess", "Paste the tube and fitting notes from your drawing. We reply within 30 minutes with the RFQ lines we can quote and the questions for your OEM.")}

<h2>Sources</h2>
<ul>
<li><a href="https://www.alfalaval.com/products/fluid-handling/din-11850-en-10357/" target="_blank" rel="noopener">Alfa Laval: DIN 11850 and EN 10357, what you need to know (replacement in 2014, series A/C/D, straightness, testing, Ra measurement)</a></li>
<li><a href="https://assets.alfalaval.com/documents/p1d5118c5/alfa-laval-hygienic-fittings-din-en-10357-a-product-leaflets-en-gb.pdf" target="_blank" rel="noopener">Alfa Laval: Hygienic fittings DIN EN 10357-A product leaflet (surface codes, sizes, tolerances, permissible pressures)</a></li>
<li><a href="https://www.din.de/en/wdc-beuth:din21:257419480" target="_blank" rel="noopener">DIN Media: DIN 11866:2016-11, Stainless steel components for aseptic applications – Tubes (scope)</a></li>
<li><a href="https://www.din.de/de/mitwirken/normenausschuesse/naa/entwuerfe/wdc-beuth:din21:398026757/toc-3667153/download" target="_blank" rel="noopener">DIN: E DIN 11865:2026-02 table of contents (series A, B and C; transition reducers; EP visual criteria)</a></li>
<li><a href="https://www.pulpandpaper-technology.com/products/kieselmann-gmbh/tubes-din-en-11866" target="_blank" rel="noopener">Kieselmann: Tubes DIN 11866 (hygiene classes H1–H5, BC and BD versions)</a></li>
<li><a href="https://www.steelobrien.com/wp-content/uploads/2024/04/BPE-Catalog-2024.pdf" target="_blank" rel="noopener">Steel &amp; O'Brien: BPE Products Catalog 2024 (SF1 and SF4 Ra limits)</a></li>
<li><a href="https://www.asme.org/codes-standards/find-codes-standards/bpe-bioprocessing-equipment" target="_blank" rel="noopener">ASME BPE: Bioprocessing Equipment (standard overview)</a></li>
</ul>
`,
    faqs: [
      { q: "Is EN 10357 the same as DIN 11850?", a: "Nearly. EN 10357 replaced DIN 11850 at the beginning of 2014. Its series A keeps the old DIN 11850 sizes, and it adds a tolerance for 254 mm tube that DIN 11850 did not define. Series C and D follow ASME BPE and ISO 2037 sizes." },
      { q: "Can DIN 11866 tube replace EN 10357 tube?", a: "Not automatically. DIN states that DIN 11866 is not interchangeable with other tube standards. In series A it has the same outside diameters, but tighter wall tolerance from DN65 and tighter OD tolerance from DN100, and the aseptic classes control the weld area finish." },
      { q: "Does DIN 11866 H3 mean electropolished?", a: "No. In Alfa Laval's table, H3 asks for an inner Ra below 0.8 µm, including the weld area, with a pickled or polished outside. Electropolishing has to be ordered separately, for example as ASME BPE SF4 at 0.38 µm Ra maximum." },
      { q: "Can I order a DIN 11850 line in ASTM A270 tube?", a: "Only if the line is redesigned. DIN 11850 and EN 10357-A use metric outside diameters, such as 29 mm at DN25, while a 1 inch A270 / BPE tube is 25.40 mm. Fittings, clamps and weld heads follow the series, so nearest-size swaps do not work." },
      { q: "Which EN 10357 series matches ASME BPE?", a: "Series C. Alfa Laval's overview states that EN 10357-C follows ASME BPE sizes, while series A follows the old DIN 11850 sizes and series D follows ISO 2037." }
    ]
  },
  {
    id: "how-to-read-surface-roughness-report",
    slug: "how-to-read-surface-roughness-report",
    seoTitle: "How to Read a Surface Roughness Report for EP Tube",
    title: "How to Read a Surface Roughness Report for Electropolished Tube: Cut-off, Stylus, Direction, the 16% Rule and a Worked SF4 Example",
    category: "Surface Finish & EP",
    date: "December 11, 2026",
    readTime: "12 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Read an Ra report line by line: cut-off, evaluation length, stylus tip, direction, the 16% rule vs the max rule, Rz vs Ra, and a worked SF4 pass/fail example.",
    image: "",
    tags: ["Surface Roughness", "Ra Report", "ISO 4288", "ISO 4287", "Cut-off", "Rz", "ASME BPE", "SF4", "Receiving Inspection"],
    keyTakeaways: [
      "Read the header before the numbers: standard, cut-off (λc), evaluation length, stylus tip radius, measuring direction and the location of each trace.",
      "In the ISO 4288 setup table, an Ra between 0.1 and 2 µm calls for a 0.8 mm cut-off, a 4 mm evaluation length and a 2 µm stylus tip. Below 0.1 µm Ra the table moves to a 0.25 mm cut-off.",
      "A limit written as plain \"Ra 0.38\" is judged by the 16% rule; \"Ra max 0.38\" is judged by the max rule. The same set of readings can pass one and fail the other.",
      "Rz does not mean the same thing on every report. Ask which standard the instrument follows before you compare Rz values from two labs.",
      "A roughness trace does not see cracks, scratches or pits. Visual inspection of the bore is a separate check."
    ],
    content: `
<p><strong>Quick answer:</strong> A roughness report is only as good as its header. Before you look at the Ra value, check the standard, the cut-off (λc), the evaluation length, the stylus tip, the direction and the location of each trace, and whether acceptance follows the max rule or the ISO 4288 16% rule. Then judge every reading, not the average.</p>

<p>This article is for the quality engineer or buyer who has an Ra report in hand, for a lot of electropolished tube or fittings, and has to decide whether to accept it. It does not repeat what Ra is or which Ra each finish needs. For that, see our article on <a href="/blog/ra-value-ep-pipes-surface-finish/">Ra values and the ASME BPE finish chart</a> and the <a href="/blog/sf1-vs-sf4-surface-finish/">SF1 vs SF4 comparison</a>. Here we deal with the report itself: what each field means, what it should say for polished tube, and how the acceptance rule changes the verdict.</p>

<p>The measuring rules quoted below come from Mitutoyo's <em>Quick Guide to Surface Roughness Measurement</em>, which summarises EN ISO 4287 (parameters), EN ISO 4288 (measuring conditions and evaluation), EN ISO 16610-21 (filters) and EN ISO 1302 (drawing symbols). The SF1 and SF4 limits are the ASME BPE values: SF1 at 0.51 µm (20 µin) Ra maximum, mechanically polished, and SF4 at 0.38 µm (15 µin) Ra maximum, mechanically polished and electropolished.</p>

<h2>1. What the Instrument Actually Measures</h2>
<p>A stylus profilometer drags a diamond tip across the surface and records its height. Per Mitutoyo's guide, the tip itself filters the trace (it cannot enter a valley narrower than itself); a λs filter then gives the primary profile (P), and a λc filter strips out waviness to leave the roughness profile (R), on which Ra and Rz are computed.</p>
<p>Two consequences matter to a buyer. First, the cut-off λc decides what counts as roughness: change it, and the same surface gives a different Ra. Second, the guide says that surface imperfections such as cracks, scratches and dents are not part of the profile and should not be included in the recording. A roughness report is therefore not a defect report. Pits, haze and weld defects on an electropolished bore are found by looking, which is why our <a href="/blog/ep-pipe-inspection-checklist/">EP pipe inspection checklist</a> treats visual examination as its own step.</p>

<h2>2. The Header: Ten Fields to Check Before the Numbers</h2>
<p>Most disputes about Ra are disputes about the measuring conditions. A good report states them all. Use this table as a reading guide; the "what it should say" column is what we would expect for polished or electropolished tube with an Ra limit of 0.38 or 0.51 µm.</p>
<table>
<thead><tr><th>Report field</th><th>What it should say</th><th>Why it matters</th><th>Red flag</th></tr></thead>
<tbody>
<tr><td>Standard</td><td>The standard and edition the instrument follows, e.g. ISO 4287/4288 or ASME B46.1</td><td>Parameter definitions and default conditions come from it</td><td>No standard named</td></tr>
<tr><td>Parameter</td><td>Ra (and Rz or others only if ordered)</td><td>The order names the parameter that is judged</td><td>A different parameter reported than ordered</td></tr>
<tr><td>Cut-off λc</td><td>0.8 mm for Ra over 0.1 µm (see section 4)</td><td>Sets the line between roughness and waviness</td><td>Missing, or 2.5 mm on a polished bore</td></tr>
<tr><td>Evaluation length ln</td><td>Normally 5 × λc, i.e. 4 mm at 0.8 mm cut-off</td><td>Fewer sampling lengths give a less stable result</td><td>Shorter than 5 × λc with no note why</td></tr>
<tr><td>Filter</td><td>The filter type, e.g. Gaussian (the filter Mitutoyo's guide describes for separating roughness from waviness)</td><td>The filter shapes the roughness profile the parameters are computed on</td><td>Not stated</td></tr>
<tr><td>Stylus tip radius</td><td>2 µm for this Ra range</td><td>The tip radius filters the profile: a larger tip cannot follow fine valleys</td><td>5 µm or larger on an EP bore</td></tr>
<tr><td>Direction</td><td>At right angles to the polishing lay</td><td>Traces along the lay read lower than the surface really is</td><td>Direction not recorded</td></tr>
<tr><td>Location</td><td>Which piece, which end, how far in, which clock position, weld zone or parent metal</td><td>Lets you repeat the trace and see whether the worst spot was measured</td><td>One reading with no location</td></tr>
<tr><td>Acceptance rule</td><td>Max rule or 16% rule, matching the order</td><td>Decides pass or fail on the same data (section 5)</td><td>Pass/fail stated with no rule</td></tr>
<tr><td>Traceability</td><td>Lot or heat number, instrument, calibration date, operator</td><td>Ties the report to the material and the material to its <a href="/en-10204-31-mtc/">EN 10204 3.1 certificate</a></td><td>No link to a heat or lot number</td></tr>
</tbody>
</table>

<h2>3. The Parameters You May See, and Which One to Judge</h2>
<p>Instruments print many parameters at once. The table below covers the ones that appear on tube and fitting reports. The definitions follow ISO 4287 as described by Mitutoyo, Keyence and the Wikipedia summary of profile roughness parameters.</p>
<table>
<thead><tr><th>Parameter</th><th>In plain words</th><th>What it tells an EP buyer</th></tr></thead>
<tbody>
<tr><td>Ra</td><td>The average distance of the profile from its mean line</td><td>The number ASME BPE finishes are written in. Stable, but blind to a single deep scratch</td></tr>
<tr><td>Rq</td><td>The root-mean-square of the same deviations</td><td>Close to Ra on a uniform surface. Rarely ordered for tube</td></tr>
<tr><td>Rz (ISO)</td><td>The mean of the peak-to-valley heights of the five sampling lengths</td><td>Reacts more to individual peaks and valleys than Ra does</td></tr>
<tr><td>Rz1max</td><td>The largest of those five peak-to-valley heights</td><td>Picks up the single worst groove in the trace</td></tr>
<tr><td>Rt</td><td>Highest peak to deepest valley over the whole evaluation length</td><td>The harshest height figure. Always at least as large as Rz1max</td></tr>
<tr><td>RSm</td><td>The mean spacing of the profile elements</td><td>A spacing figure, not a height. Useful only when the order asks for it</td></tr>
</tbody>
</table>
<p>Because Ra is the mean of the whole profile, it is hardly affected by individual peaks or valleys; Mitutoyo's guide calls it "only of minor importance" and recommends Rz1max where single deviations matter, such as sealing surfaces. Wikipedia notes that Ra dominates because early meters could only measure Ra. ASME BPE writes its finishes in Ra, so Ra is the number you judge. If isolated deep scratches on a clamp face matter to you, order Rz or Rz1max as a second criterion.</p>
<p><strong>Watch the name Rz.</strong> It has not always meant the same thing. The Wikipedia summary lists R<sub>z DIN</sub> (the average of the per-sampling-length peak-to-valley heights, the same idea as the current ISO Rz) and R<sub>z JIS</sub>, the Japanese Industrial Standard definition based on the five highest peaks and five lowest valleys. Two labs that both print "Rz" can be computing different things. Before you compare Rz values from a supplier and from your own lab, check that both name the same standard.</p>

<h2>4. Cut-off, Evaluation Length and Stylus Tip: the Setup Table</h2>
<p>EN ISO 4288 links the expected roughness to the measuring setup. The rows of Mitutoyo's setup table that cover polished and electropolished surfaces are reproduced below (the non-periodic column, which the table gives for ground, honed and lapped surfaces):</p>
<table>
<thead><tr><th>Ra range (µm)</th><th>Rz range (µm)</th><th>Max. stylus tip r<sub>tip</sub> (µm)</th><th>Cut-off λc = lr (mm)</th><th>Evaluation length ln (mm)</th><th>Stylus travel lt (mm)</th></tr></thead>
<tbody>
<tr><td>over 0.006 to 0.02</td><td>over 0.025 to 0.1</td><td>2</td><td>0.08</td><td>0.4</td><td>0.48</td></tr>
<tr><td>over 0.02 to 0.1</td><td>over 0.1 to 0.5</td><td>2</td><td>0.25</td><td>1.25</td><td>1.5</td></tr>
<tr><td>over 0.1 to 2</td><td>over 0.5 to 10</td><td>2 (see note)</td><td>0.8</td><td>4</td><td>4.8</td></tr>
<tr><td>over 2 to 10</td><td>over 10 to 50</td><td>5</td><td>2.5</td><td>12.5</td><td>15</td></tr>
</tbody>
</table>
<p><em>Source: Mitutoyo, Quick Guide to Surface Roughness Measurement, setups to EN ISO 4288. Note: the guide adds that a 5 µm tip may be used when Rz is over 3 µm or Ra over 0.5 µm.</em></p>
<p>What this means for electropolished tube:</p>
<ul>
<li><strong>SF1 and SF4 limits sit in the 0.1–2 µm row.</strong> For a lot that reads around 0.2–0.4 µm, the table gives a 0.8 mm cut-off, a 4 mm evaluation length (five sampling lengths of 0.8 mm), 4.8 mm of stylus travel and a 2 µm tip. This matches the 0.8 mm cut-off commonly used for polished tube.</li>
<li><strong>Very smooth readings move to the next row.</strong> If a well electropolished bore reads 0.1 µm or less, the table points to a 0.25 mm cut-off and a 1.25 mm evaluation length. A report that shows 0.08 µm at a 0.8 mm cut-off is not wrong on its face, but it is worth asking the lab how it chose the cut-off.</li>
<li><strong>The 5 µm tip note does not apply to an SF4 bore.</strong> It is allowed only above Ra 0.5 µm or Rz 3 µm. A bore that must stay at or below 0.38 µm Ra should be traced with a 2 µm tip.</li>
<li><strong>Short pieces need a note.</strong> The guide's first practical tip says that if there is not enough room for the full stylus travel, the number of sampling lengths must be reduced and recorded. Short fittings and the ends of small-bore tube are typical cases. A report that measured three sampling lengths instead of five should say so.</li>
</ul>
<p>On tube the stylus usually traces a short distance inside each end. For readings deeper in the bore or inside a fitting, write the location into the order; our <a href="/blog/electropolished-fittings-buyers-guide/">guide to electropolished fittings</a> covers which shapes allow it.</p>

<h2>5. The 16% Rule and the Max Rule: Same Readings, Different Verdict</h2>
<p>Roughness values vary from trace to trace. Mitutoyo's guide puts the spread of the vertical parameters (Rt, Rz, Rz1max and Ra) at roughly −20% to +30%, so one trace does not prove compliance. EN ISO 4288, Annex A, gives two ways to judge a set of traces:</p>
<ul>
<li><strong>Max rule.</strong> Applies to limits written with the suffix "max", such as "Ra max 0.38". Measure at least three positions on the surface where the highest values are expected. No trace may exceed the limit.</li>
<li><strong>16% rule.</strong> Applies to limits written without "max", such as "Ra 0.38". Up to 16% of the measured values may exceed the limit. The guide gives a step-by-step procedure for it, shown below for an SF4 limit of 0.38 µm.</li>
</ul>
<table>
<thead><tr><th>Step (16% rule)</th><th>What you do</th><th>Passes if</th><th>For an Ra limit of 0.38 µm</th></tr></thead>
<tbody>
<tr><td>1</td><td>Take one trace</td><td>It is below 70% of the limit</td><td>First trace below 0.266 µm</td></tr>
<tr><td>2</td><td>Otherwise take two more traces at other points</td><td>All three are below the limit</td><td>Three traces all below 0.38 µm</td></tr>
<tr><td>3</td><td>Otherwise take nine more traces at other points</td><td>No more than two of the twelve exceed the limit</td><td>At most two of twelve traces above 0.38 µm</td></tr>
</tbody>
</table>
<p>The rule counts full traces, not sampling lengths.</p>
<p><strong>Which rule does ASME BPE use?</strong> ASME BPE gives its Ra figures as maximum values, and the pages on our site that explain the BPE chart treat them that way: a single reading over the limit fails. A purchase order that only says "SF4" or "Ra 0.38 µm" leaves room for argument, because a lab working to ISO 4288 conventions may read an unsuffixed figure under the 16% rule. The cure is one word on the order: write "Ra max 0.38 µm (15 µin), max rule" and the question goes away. Our article on <a href="/blog/how-to-specify-electropolished-pipe/">how to specify electropolished pipe</a> shows where this goes in a full specification line.</p>

<h2>6. Direction and Location</h2>
<p>Mitutoyo's guide defines the actual profile in the direction that gives the highest roughness value, normally at right angles to the lay of the machining marks. On polished tube the lay comes from the polishing heads, and a trace that runs along the polishing lines reads lower than one across them. The report should state the direction. If it does not, ask.</p>
<p>Location matters for the same reason: the max rule asks for traces where the highest values are expected, which on welded tube can be the weld zone and on a formed fitting the inside of the bend. For how weld zones behave on EP tube, see our article on <a href="/blog/orbital-welding-ep-tube/">orbital welding of EP tube</a>.</p>

<h2>7. Worked Example: Reading Two Reports for the Same SF4 Lot</h2>
<p>The figures below are illustrative. They are not from a real lot. They show how the acceptance rule changes the result. Order: 316L tube to ASTM A270, bore ASME BPE SF4, Ra 0.38 µm (15 µin). Both reports name ISO 4288, a 0.8 mm cut-off, a 4 mm evaluation length, a Gaussian filter, a 2 µm tip and traces across the lay.</p>
<table>
<thead><tr><th>Trace</th><th>Location</th><th>Report A, Ra (µm)</th><th>Report B, Ra (µm)</th></tr></thead>
<tbody>
<tr><td>1</td><td>End 1, 12 o'clock, parent</td><td>0.30</td><td>0.30</td></tr>
<tr><td>2</td><td>End 1, 6 o'clock, weld zone</td><td>0.27</td><td>0.41</td></tr>
<tr><td>3</td><td>End 2, 3 o'clock, parent</td><td>0.34</td><td>0.33</td></tr>
<tr><td>4–12</td><td>Further positions, both ends</td><td>not needed</td><td>0.29, 0.31, 0.35, 0.28, 0.36, 0.32, 0.30, 0.37, 0.33</td></tr>
</tbody>
</table>
<p><strong>Report A.</strong> Trace 1 at 0.30 µm is above 70% of the limit (0.266 µm), so step 1 does not settle it. Traces 2 and 3 are taken; all three are below 0.38 µm. Under the 16% rule the lot complies at step 2. Under the max rule it also complies: three positions, none over the limit, one of them in the weld zone. Accept.</p>
<p><strong>Report B.</strong> Trace 2, in the weld zone, reads 0.41 µm. Step 2 fails, so nine more traces are taken. Of the twelve, only one is above the limit, so under the 16% rule the lot complies. Under the max rule it fails, because one trace is over 0.38 µm. A buyer who ordered "Ra max" rejects or holds the lot; a buyer whose order said only "Ra 0.38" may find the supplier's lab has accepted it. The data is the same. The wording of the order decided the outcome.</p>
<p>Report B also shows why location matters: had the first three traces all been on parent metal, nobody would have seen the weld-zone value.</p>

${cta("Need EP tube with an Ra report you can check?", "Send the grade, OD × wall, finish and your acceptance rule. We quote within 30 minutes, 24×7, and each EP lot carries an internal Ra report alongside its EN 10204 3.1 certificate.")}

<h2>8. Decision Rule</h2>
<ul>
<li><strong>Header incomplete</strong> (no cut-off, no direction or no location): do not judge the numbers yet. Ask for the missing fields first.</li>
<li><strong>Setup outside the ISO 4288 table</strong> for the Ra range (for example a 2.5 mm cut-off or a 5 µm tip on an SF4 bore): ask for a re-measure with the table setup before you accept.</li>
<li><strong>Order says "max"</strong>: every trace must be at or below the limit. One trace over fails.</li>
<li><strong>Order has no "max"</strong>: apply the 16% rule step by step, and only if your contract allows it. For pharma and BPE work, change the order wording rather than rely on it.</li>
<li><strong>Rz or Rz1max ordered</strong>: check that the report and your lab use the same Rz definition before comparing values.</li>
<li><strong>All traces pass</strong>: still examine the bore visually. A passing trace does not rule out pits or scratches.</li>
</ul>

<h2>9. Worked RFQ Line</h2>
<p>To get a report you can judge, put the measuring conditions into the enquiry. An example line for SF4 tube:</p>
<blockquote><p>316L tube to ASTM A270, ASME BPE dimensions, 1.5 in OD × 0.065 in wall. Bore finish ASME BPE SF4, Ra max 0.38 µm (15 µin), max rule. Measure to ISO 4287/4288 or ASME B46.1: cut-off 0.8 mm, evaluation length 4 mm (5 × λc), 2 µm stylus tip, at right angles to the lay. At least three traces per sampled length, at both ends, including the weld zone. Report to state instrument, calibration date, filter, direction, location and every individual reading, and to reference the heat number on the EN 10204 3.1 certificate.</p></blockquote>
<p>Use the same structure for SF1 (Ra max 0.51 µm / 20 µin). If your drawing gives the limit in microinches, our <a href="/resources/ra-surface-finish-converter/">Ra converter</a> turns it into micrometres (1 µin = 0.0254 µm). If the drawing gives a grit number instead of an Ra, read our article on <a href="/blog/180-vs-240-vs-320-grit-finish-ra/">180, 240 and 320 grit versus Ra</a> before you write the line.</p>

<h2>10. Receiving Check</h2>
<ol>
<li>Match the report to the delivery: lot or heat number on the report, the tube markings and the 3.1 certificate.</li>
<li>Check the header against section 2: standard, parameter, cut-off, evaluation length, filter, tip, direction, location, rule.</li>
<li>Read every individual trace, not only the summary line. Look for the highest value and where it was taken.</li>
<li>Apply the rule your order names. Record the verdict and the rule on your inspection sheet.</li>
<li>Re-measure a sample at the same setup; if values differ, compare setups first.</li>
<li>Examine the bore visually in good light, independent of the Ra result.</li>
</ol>

<h2>11. Common Mistakes</h2>
<ul>
<li><strong>Judging the average:</strong> one mean Ra for the lot hides the trace that fails the max rule.</li>
<li><strong>Comparing labs with different setups:</strong> cut-off and tip size change Ra on the same bore.</li>
<li><strong>Measuring along the lay:</strong> the value reads low and won't match a re-measure.</li>
<li><strong>Leaving the rule out of the order:</strong> "SF4" alone doesn't tell an ISO-trained lab which rule to use.</li>
<li><strong>Comparing "Rz" across standards:</strong> a JIS Rz and an ISO Rz are different calculations.</li>
</ul>

<h2>What We Supply</h2>
<p>Sakshi Forge, Mumbai, supplies electropolished tube and pipe in 304L and 316L to ASTM A270, A269, A249 and A312, in SF1 and SF4, with 904L supplied electropolished. Every heat carries an EN 10204 3.1 certificate traced to its heat number, PMI is done on every length, and each EP lot has an internal Ra report. If your acceptance needs a stated rule, cut-off or number of traces, put it in the enquiry so the report is drawn up against it. For other grades, ask in your RFQ. See our <a href="/low-ra-electropolished-pipes/">low-Ra electropolished pipes</a>, <a href="/electropolished-tubes/">electropolished tubes</a> and <a href="/asme-bpe-electropolished-tubes/">ASME BPE electropolished tubes</a> pages for the product range.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.mitutoyo.com/webfoo/wp-content/uploads/1984_Surf_Roughness_PG.pdf" target="_blank" rel="noopener">Mitutoyo: Quick Guide to Surface Roughness Measurement (profiles and filters, parameters, EN ISO 4288 setups, max rule and 16% rule, EN ISO 1302 symbols)</a></li>
<li><a href="https://www.keyence.com/ss/products/microscope/roughness/line/parameters.jsp" target="_blank" rel="noopener">Keyence: Surface roughness parameters (Ra and the ISO 4287:1997 P, R and W parameter groups)</a></li>
<li><a href="https://en.wikipedia.org/wiki/Surface_roughness" target="_blank" rel="noopener">Wikipedia: Surface roughness (profile parameters, Rz DIN and Rz JIS)</a></li>
<li><a href="https://www.steelobrien.com/wp-content/uploads/2024/04/BPE-Catalog-2024.pdf" target="_blank" rel="noopener">Steel &amp; O'Brien: BPE Products Catalog 2024 (SF1 and SF4 Ra limits)</a></li>
<li><a href="https://www.asme.org/codes-standards/find-codes-standards/bpe-bioprocessing-equipment" target="_blank" rel="noopener">ASME BPE: Bioprocessing Equipment (standard overview)</a></li>
</ul>
`,
    faqs: [
      { q: "What cut-off should an Ra report for SF4 tube show?", a: "Usually 0.8 mm. In the ISO 4288 setup table, an Ra between 0.1 and 2 µm calls for a 0.8 mm cut-off, a 4 mm evaluation length and a 2 µm stylus tip. If the bore reads 0.1 µm or less, the table moves to a 0.25 mm cut-off, so ask the lab how it chose." },
      { q: "What is the difference between the 16% rule and the max rule?", a: "Under the max rule, used for limits written with \"max\", no trace may exceed the limit, measured at three or more positions where the highest values are expected. Under the 16% rule, used for limits without \"max\", up to 16% of traces may exceed it, checked in up to three steps." },
      { q: "Does ASME BPE SF4 use the max rule?", a: "ASME BPE gives its Ra values as maximums, so treat a single reading over 0.38 µm as a failure. To avoid argument with a lab that works to ISO conventions, write \"Ra max 0.38 µm, max rule\" on the order." },
      { q: "Why do two labs get different Ra on the same tube?", a: "Usually because the setup differs: cut-off, stylus tip, filter, direction or location. Mitutoyo also puts normal trace-to-trace variation at roughly −20% to +30%. Compare setups first, then numbers." },
      { q: "Does a passing Ra report mean the bore has no defects?", a: "No. A roughness trace leaves out cracks, scratches and dents by definition, and Ra is hardly affected by a single deep groove. The bore still needs a visual examination." }
    ]
  },
  {
    id: "ep-tube-site-handling-installation",
    slug: "ep-tube-site-handling-installation",
    seoTitle: "EP Tube Site Installation: Keep the Bore Clean to Handover",
    title: "Installing Electropolished Tube on Site: Cutting, Fit-up, Purge Set-up, Protecting Installed Lines, Hydrotest Water and Handover",
    category: "Surface Finish & EP",
    date: "December 12, 2026",
    readTime: "12 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Site steps for electropolished tube: cutting and facing, purge set-up, protecting installed lines from other trades, hydrotest water, drain and dry, handover.",
    image: "",
    tags: ["Site Installation", "Electropolished Tube", "Orbital Welding", "Contamination Control", "Hydrotest", "ASTM A380", "Fabrication", "Commissioning"],
    keyTakeaways: [
      "An electropolished bore cannot be re-electropolished on site. Anything that damages it during construction is either cleaned chemically, cut out, or lived with.",
      "Keep each length closed until the moment it is cut, and close the open ends of installed spools again until the line is complete.",
      "Tube ends for orbital welding are cut square, flat, burr-free and clean. Swarf left in the bore ends up in the system.",
      "Grinding carbon steel near installed stainless spreads fine iron particles unless there is local extraction. Cover the line or stop the grinding.",
      "Hydrotest with low-chloride water free of suspended solids, then drain and dry the line completely."
    ],
    content: `
<p><strong>Quick answer:</strong> On site, an electropolished bore is damaged in four ways: iron from carbon steel tools, supports and nearby grinding; swarf left inside after cutting; crevices under tape and markers; and test water left standing. Keep every open end closed, cut and face in a clean area, isolate the line from carbon steel, and drain and dry after testing.</p>

<p>This article is for the site engineer, the piping contractor and the owner's quality lead on a pharma, dairy or food project. It starts where our guide to <a href="/blog/ep-pipe-packing-transport/">packing, transport and storage of EP pipe</a> stops: the tube is on the rack, accepted at receiving, and about to be cut. It ends at handover. The welding itself (purge targets, heat tint, HAZ metallurgy) is covered in our <a href="/blog/orbital-welding-ep-tube/">orbital welding guidelines for electropolished tube</a>, so this article only covers what happens around the weld.</p>

<p>The rules below come from the Specialty Steel Industry of North America (SSINA), two Australian Stainless Steel Development Association (ASSDA) articles, a fitting maker's field bulletin and a tube maker's packing note, all listed at the end. Where a rule is our own judgement, we say so.</p>

<h2>1. Why Site Work Matters More for EP Tube Than for Ordinary Pipe</h2>
<p>Electropolishing is done in a controlled process at the supplier's works. After the tube leaves, nothing on site can put that surface back. A scratch on the bore, a rust spot from embedded iron or a stain under a label stays in the system unless the length is replaced or the area is cleaned chemically. Our orbital welding article makes the same point about welds: field welds are not electropolished, so the system is cleaned and passivated after installation.</p>
<p>SSINA calls contamination the number one problem in unsuccessful stainless fabrication, and its guidance and ASSDA's say the same thing in different words: the passive film protects stainless steel only if the surface is kept clean. On an ordinary process line, a few handling marks may never matter. On a WFI or purified water loop, they are where <a href="/blog/rouge-in-stainless-steel-pharma-systems/">rouge</a> and pitting start, and they are exactly what the owner's inspector will look for at handover.</p>

<h2>2. The Site Sequence: Step, Risk, Control</h2>
<p>This table follows one length of tube from the rack to a commissioned line. It is our own arrangement of the sources' guidance; the last column says where each control comes from.</p>
<table>
<thead><tr><th>Site step</th><th>What goes wrong</th><th>Control</th><th>Source</th></tr></thead>
<tbody>
<tr><td>Moving lengths to the workface</td><td>Chain slings slip and mark the surface; fork tines and metal rack supports scratch it; small tubes kink without support</td><td>Synthetic slings; padded or non-metallic supports; support small tubes along their length, e.g. in boxes</td><td>SSINA; ASSDA (storage and handling)</td></tr>
<tr><td>Handling by hand</td><td>Finger marks leave salts and oils on the surface</td><td>Clean gloves or cloths</td><td>SSINA</td></tr>
<tr><td>Marking cut lines and spool numbers</td><td>Pencil and other carbon-based marks can cause sensitisation when welded over; crayon and grease leave crevices</td><td>Mark away from weld zones with non-aggressive markers; tie-on tags for offcuts</td><td>ASSDA (both articles)</td></tr>
<tr><td>Cutting and facing</td><td>Carbon steel tools embed iron; burrs and chamfers spoil fit-up; swarf enters the bore</td><td>Tools used on stainless only; ends square, flat, burr-free and clean; remove swarf before the next step</td><td>ASSDA; LOKRING bulletin</td></tr>
<tr><td>Fit-up and purge set-up</td><td>Air enters the purge; rubber parts in the purge kit release moisture and oxygen</td><td>High-purity purge equipment throughout, no rubber components; oxygen measured at the purge exit</td><td>Wikipedia (orbital welding); our orbital welding article</td></tr>
<tr><td>Installed spools waiting for the next weld</td><td>Dust, insects and grinding debris enter open ends</td><td>Close every open end until the next joint is made</td><td>ASSDA (end caps where dust is a risk)</td></tr>
<tr><td>Other trades working nearby</td><td>Carbon steel grinding spreads fine particles that embed and rust</td><td>Local extraction, screens or covers; or no carbon steel grinding near installed stainless</td><td>ASSDA (storage and handling)</td></tr>
<tr><td>Supports, clamps and straps</td><td>Carbon steel contact transfers iron; galvanised straps leave zinc, which can embrittle a weld</td><td>Stainless or isolated clamps; no galvanised straps near welds</td><td>ASSDA; SSINA</td></tr>
<tr><td>Labels and protective film</td><td>Adhesive tape creates a crevice; film left in the sun hardens and is hard to remove</td><td>No tape on the finished surface; remove film early and limit sunlight on plastic wrap</td><td>ASSDA; SSINA</td></tr>
<tr><td>Hydrotest</td><td>Chloride or solids in the test water; water left standing in low points</td><td>Low-chloride water free of suspended solids; full drainage and drying</td><td>ASSDA (storage and handling)</td></tr>
<tr><td>Before handover</td><td>Embedded iron, heat tint, chloride residue found late</td><td>Clean and passivate to the owner's procedure; cut out welds that fail tint acceptance</td><td>ASSDA (contamination); our orbital welding article</td></tr>
</tbody>
</table>

<h2>3. At the Workface: Moving, Handling and Marking</h2>
<p>The rack is usually clean. The trouble starts when lengths are carried to the workface. SSINA notes that chain slings tend to slip and mark the surface, and recommends slings of heavy-duty synthetic material instead. ASSDA lists scratches and burrs from unprotected metallic rack supports, rough handling and forklift tines, and says thin sheets and small-diameter tubes need external support, such as boxes, to prevent kinking, flattening or deformation. On site, that means a timber or padded trestle at the workface, not the nearest steel beam.</p>
<p>SSINA's advice to wear clean gloves (linen in its text) applies to every person who handles the tube, not just the welder.</p>
<p>Marking needs more thought than it gets. ASSDA warns that carbon-based marks (pencil, sooty flames, even boot marks) can cause sensitisation during welding, which reduces corrosion resistance at the weld. The second ASSDA article adds that grease and crayon marks form crevices, just as tape does. Our practical rule: mark cut lines and spool numbers only on parts of the outside surface that will not be welded, with a marker your fabrication procedure allows, and use tie-on tags for loose offcuts, as ASSDA suggests.</p>

<h2>4. Cutting and Facing Without Contaminating the Bore</h2>
<p>Keep the end caps on until the moment the length is cut. Every hour the bore is open on a construction site is an hour of dust and debris. For comparison, one tube maker's technical note describes high-purity tubing that is purged with filtered nitrogen, capped and double-bagged in heat-sealed polyethylene. Whatever protection your order asked for, the site's job is to keep it intact until the length is cut. Cut in a dedicated area: ASSDA recommends that mark-up tables and the platens of cutting and bending equipment be covered with cardboard or plastic that is cleaned or replaced often, so carbon steel particles from earlier work are not pressed into stainless.</p>
<p>Use cutting and facing tools reserved for stainless. ASSDA is direct about this: carbon steel tools should not be used on stainless steel, because they leave iron behind. The same applies to wire brushes and abrasive discs.</p>
<p>For orbital welding, the end preparation is strict. LOKRING's field bulletin states that the tube end must be cut at 90 degrees, with a "zero" face, zero chamfer, zero burrs, and be stringently clean, and that failing any one of these gives a suspect or rejected weld. Hygienic tube is faced square, not bevelled; our orbital welding article explains why.</p>
<p>The step most often missed is removing the swarf. Facing leaves fine chips at the end and, if the length is tilted, inside the bore. Before fit-up, look into the bore, remove all chips and dust by a method your cleaning procedure allows, and re-cap the length if it is not welded straight away. A chip left in the bore is a contamination point in the finished system.</p>

${cta('Need tube for a hygienic line?', 'We supply 316L and 304L electropolished tube with an EN 10204 3.1 certificate traced to heat number, PMI on every length and an Ra report for each electropolished lot. Send your line list for a quote within 30 minutes.')}

<h2>5. Fit-up and Purge Set-up on Site</h2>
<p>Field purge is harder than shop purge. LOKRING's bulletin, written by a maker of mechanical fittings, says that the slightest loss of purge concentration gives poor or rejected welds, that keeping oxygen below 2% in the field is seldom actually achieved, and that larger tube (1-1/2 to 2 in) and longer runs make a constant purge very difficult to hold. Hygienic and pharma work aims far lower than 2%; our <a href="/blog/orbital-welding-ep-tube/">orbital welding article</a> gives the oxygen targets and how to measure them. The bulletin's point for site planning is that purge difficulty grows with diameter and run length, so plan purge dams and weld sequence before the first spool goes up.</p>
<p>The purge kit matters as much as the gas. The Wikipedia article on orbital welding notes that high-purity argon needs high-purity purge equipment throughout, including valves, regulators and flow control, and that rubber components are not used for purge gas apparatus, because rubber absorbs and releases moisture and oxygen into the argon. On site, check that the hoses, fittings and dams actually used match the ones in the qualified procedure.</p>
<p>The bulletin also notes what happens when weld quality is in doubt: post-weld examination can rise from a statistical sample (it gives 5 to 10%) to 100%, with the cost and schedule impact that follows. Getting end preparation and purge right is cheaper than re-inspection.</p>
<p>Joining tube and fittings from different heats? Our article on <a href="/blog/316l-sulfur-content-orbital-welding/">316L sulfur content for orbital welding</a> explains what to check on each 3.1 certificate.</p>

<h2>6. Protecting Installed Lines from Other Trades</h2>
<p>An installed spool can sit for weeks while structural, electrical and HVAC work goes on around it. This is where many EP systems pick up most of their contamination.</p>
<ul>
<li><strong>Close the open ends.</strong> ASSDA says end caps may be necessary where residual dust is a risk in tubes or pipes. On a construction site, it always is. Close every open end of an installed spool until the next joint is welded.</li>
<li><strong>Control grinding nearby.</strong> ASSDA warns that grinding or polishing carbon steel produces fine particles that spread unless there is proper local extraction. Agree with the site manager that carbon steel grinding near installed stainless is either stopped, screened or done with extraction, and cover the stainless line when it cannot be avoided.</li>
<li><strong>Isolate supports and clamps.</strong> SSINA explains that carbon steel particles picked up from shared equipment embed in stainless and rust, and ASSDA warns against carbon steel tools and straps. Where a carbon steel support carries the line, use a stainless or isolated clamp so the two metals do not touch. ASSDA also warns that galvanised straps leave zinc deposits that can cause corrosion and, in welding, liquid metal embrittlement, so keep galvanised items away from weld zones.</li>
<li><strong>No tape on the finished surface.</strong> The second ASSDA article calls adhesive tape the classic crevice: the area under it is low in oxygen, moisture gets in, and corrosion can start. SSINA adds that many adhesive papers and films age quickly and become very hard to remove. Use tie-on tags for line numbers and test status.</li>
<li><strong>Watch for chlorides.</strong> ASSDA lists seawater, sweat, hydrochloric acid fumes from brick cleaning, and food and drink residues as common chloride sources, and says that above 55% relative humidity, chlorides can absorb moisture and break down the passive film. On a coastal or monsoon site, wash any contamination promptly with low-chloride water and dry the surface.</li>
</ul>

<h2>7. Hydrotest Water, Drainage and Drying</h2>
<p>A pressure test is often the first time water goes through the finished line, and the water choice is the site's decision. ASSDA's guidance is to hydrotest with low-chloride water free of suspended solids, and to design for complete drainage and drying after the test, because water left standing is a long-term corrosion risk.</p>
<p>Two practical points follow. First, the low points of the line must be drainable: the slope and drain points that a hygienic design already needs (see our article on the <a href="/blog/dead-leg-ld-rule-hygienic-piping/">dead leg L/D rule</a>) also decide whether hydrotest water can leave. Second, "drained" is not "dry". Plan how the line will be dried and how you will confirm it before the line is closed up or left idle.</p>
<p>Test medium, pressure and acceptance come from the design code and the owner's procedure.</p>

<h2>8. When Contamination Is Found: Decision Rule</h2>
<p>Things will still go wrong. The question is what to do with a length or a weld that shows a mark, a stain or a tint. Use this rule, in this order:</p>
<table>
<thead><tr><th>Finding</th><th>Likely cause</th><th>Action</th><th>Basis</th></tr></thead>
<tbody>
<tr><td>Light surface rust spots, early</td><td>Free iron from tools, supports or grinding dust</td><td>ASSDA notes that at an early stage such marks can be cleaned with a mild abrasive with little damage; confirm free iron with a ferroxyl test as described in ASTM A380</td><td>ASSDA (contamination); ASTM A380</td></tr>
<tr><td>Embedded iron confirmed</td><td>Iron pressed into the surface</td><td>Nitric acid (paste or immersion) for small particles; nitric/hydrofluoric treatment for heavier contamination, per the owner's procedure</td><td>ASSDA (contamination)</td></tr>
<tr><td>Residue or crevice under tape, labels or markers</td><td>Adhesive, crayon or grease left on the surface</td><td>Remove residue, clean, then inspect for staining underneath</td><td>ASSDA; SSINA</td></tr>
<tr><td>Heat tint on a weld beyond acceptance</td><td>Purge loss</td><td>Cut out and re-weld; passivation does not remove heat tint</td><td>Our orbital welding article</td></tr>
<tr><td>Scratch, dent or pit in the electropolished bore</td><td>Mechanical damage</td><td>Replace the length or section. The EP surface cannot be restored on site</td><td>Our judgement; see section 1</td></tr>
</tbody>
</table>
<p>Our rule of thumb: chemical cleaning fixes chemistry (free iron, residues); it does not fix geometry (scratches, dents, bead profile). Anything that changed the shape of the bore is a replacement, not a cleaning job. The difference between cleaning, passivation and electropolishing is explained in our article on <a href="/blog/passivation-after-electropolishing/">passivation after electropolishing</a>.</p>

<h2>9. Worked Example: Site Instruction and RFQ Lines for a Purified Water Line</h2>
<p>A contractor is installing a purified water line in 1-1/2 in OD × 0.065 in wall 316L tube, SF4, with orbital welds. Here is how the points above turn into two short documents.</p>
<p><strong>RFQ lines to the tube supplier</strong> (what the supplier can control):</p>
<ul>
<li>Tube: 316L, 1-1/2 in OD × 0.065 in wall, bore finish SF4 (Ra max 0.38 µm, max rule), to the dimensional standard named on the drawing.</li>
<li>Documents: EN 10204 3.1 certificate per heat, traced to the heat number on each length; PMI record; Ra report for each electropolished lot.</li>
<li>Protection: both ends capped; any extra sleeve or bagging stated here, so it is in the quote.</li>
<li>Delivery point and packing requirements as in our guide to <a href="/blog/how-to-specify-electropolished-pipe/">how to specify electropolished pipe</a>.</li>
</ul>
<p><strong>Site instruction excerpt</strong> (what the site controls):</p>
<ul>
<li>Lengths stay capped until cut. Cut and face in the stainless area only, on covered benches, with stainless-only tools.</li>
<li>Ends square, flat, burr-free and clean. Bore inspected and cleared of swarf before fit-up. Re-cap if not welded the same shift.</li>
<li>Purge kit as qualified; no rubber parts; oxygen read at the purge exit before each weld.</li>
<li>Open ends of installed spools closed at the end of each shift. No carbon steel grinding within the agreed distance of installed stainless without extraction or screening.</li>
<li>Line identification by tie-on tags only. No tape, crayon or pencil on weld zones or on the finished surface.</li>
<li>Hydrotest with low-chloride water free of suspended solids; drain from all low points and dry; dryness confirmed and recorded.</li>
</ul>
<p>Put each requirement in the document of the party who controls it.</p>

<h2>10. Stage-Gate Checklist from Receiving to Handover</h2>
<ol>
<li><strong>Receiving:</strong> documents, heat numbers, PMI, Ra and visual checks done, as in our <a href="/blog/ep-pipe-inspection-checklist/">EP pipe inspection checklist</a>. The Ra report is read as in our guide on <a href="/blog/how-to-read-surface-roughness-report/">how to read a surface roughness report</a>.</li>
<li><strong>Before cutting:</strong> caps intact, stainless-only tools issued, benches covered.</li>
<li><strong>Before fit-up:</strong> ends square, flat, burr-free and clean; bore free of swarf; heat numbers recorded on the weld map.</li>
<li><strong>Before each weld:</strong> purge kit as qualified; oxygen reading recorded.</li>
<li><strong>Each shift end:</strong> open ends closed; no new carbon steel contact or grinding marks on installed lines.</li>
<li><strong>After hydrotest:</strong> water quality recorded; line drained at all low points; dryness confirmed.</li>
<li><strong>Before handover:</strong> visual check of the outside surface for rust spots, tape residue and marks; welds checked against tint acceptance; cleaning and passivation done to the owner's procedure where required.</li>
</ol>

<h2>11. Common Mistakes</h2>
<ul>
<li><strong>Removing caps at receiving and never putting them back.</strong> The bore then collects dust for weeks before welding.</li>
<li><strong>Using the general site grinder on stainless.</strong> One carbon steel disc is enough to embed iron along a whole cut.</li>
<li><strong>Labelling spools with tape.</strong> It is quick, and it leaves a crevice and residue that must be removed later.</li>
<li><strong>Testing with whatever water is on site.</strong> Chloride and solids in the test water can do more damage than months of service.</li>
<li><strong>Treating a bore scratch as a cleaning job.</strong> Passivation restores the passive film; it does not restore an electropolished surface.</li>
</ul>

<h2>Supply for Site Projects</h2>
<p>Sakshi Forge, Mumbai, supplies <a href="/electropolished-tubes/">electropolished tubes</a>, <a href="/electropolished-pipes/">electropolished pipes</a> and <a href="/blog/electropolished-fittings-buyers-guide/">electropolished fittings</a> in 304, 304L, 316, 316L and 904L, with SF1 and SF4 finishes. Every heat has an <a href="/en-10204-31-mtc/">EN 10204 3.1 certificate</a> traced to the heat number, chemistry is checked in a NABL lab, every length is PMI tested, and each electropolished lot comes with an Ra report. For <a href="/sanitary-hygienic-ep-pipes/">sanitary and hygienic lines</a> or a <a href="/blog/wfi-loop-piping-design/">WFI loop</a>, <a href="/contact-us/">send your line list</a> and we quote within 30 minutes, 24×7.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://www.ssina.com/education/fabrication/care-and-use-in-shop/" target="_blank" rel="noopener">SSINA: Care and Use in the Shop (contamination, slings, gloves, protective films, ASTM A380 note)</a></li>
<li><a href="https://www.assda.asn.au/blog/370-storage-and-handling-of-stainless-steel" target="_blank" rel="noopener">ASSDA: Storage and Handling of Stainless Steel (support of small tubes, grinding particles, galvanised straps, carbon marks, end caps, chlorides above 55% RH, hydrotest water, tags)</a></li>
<li><a href="https://assda.asn.au/blog/94-keep-contamination-out-and-quality-in" target="_blank" rel="noopener">ASSDA: Keep Contamination Out and Quality In (covered tables and platens, tape and crayon crevices, UV-hardened films, nitric and nitric/hydrofluoric cleaning)</a></li>
<li><a href="https://www.lokring.com/wp-content/uploads/tech-bulletin/LOKRING-Orbital-Welding-Tech-Bulletin.pdf" target="_blank" rel="noopener">LOKRING: Orbital Weld Field Preparation/Completion Issues (tube end preparation, field purge, inspection rates)</a></li>
<li><a href="https://en.wikipedia.org/wiki/Orbital_welding" target="_blank" rel="noopener">Wikipedia: Orbital welding (purge equipment, no rubber components)</a></li>
<li><a href="https://punchout.hipco.com/images/additional/Cardinal%20Tech10.pdf" target="_blank" rel="noopener">Cardinal Tech10: high-purity tubing cleaning and packaging (nitrogen purge, caps, heat-sealed polyethylene bags)</a></li>
</ul>
`,
    faqs: [
      { q: "Can a scratched electropolished bore be repaired on site?", a: "Not to its original condition. Electropolishing is done at the supplier's works, and site cleaning or passivation restores the passive film but not the surface geometry. A scratch, dent or pit in the bore of a product-contact line is normally a replacement." },
      { q: "When should end caps come off electropolished tube?", a: "At the moment the length is cut, not at receiving. After cutting and facing, clear the bore of swarf and re-cap if the length is not welded the same shift. Close the open ends of installed spools until the next joint is made." },
      { q: "How should EP tube ends be prepared for orbital welding?", a: "Cut square at 90 degrees with a flat face, no chamfer, no burrs and a clean surface. LOKRING's field bulletin says missing any one of these gives a suspect or rejected weld. Hygienic tube is faced square, not bevelled." },
      { q: "What water should be used to hydrotest a stainless line?", a: "ASSDA advises low-chloride water free of suspended solids, with the line designed for complete drainage and drying afterwards. Water left in low points is a long-term corrosion risk." },
      { q: "Can labels or tape be used to mark stainless spools?", a: "Avoid them on the finished surface. Adhesive tape creates a low-oxygen crevice where corrosion can start, and many adhesives age and become hard to remove. Use tie-on tags instead." }
    ]
  },
  {
    id: "electropolishing-cr-fe-ratio-surface-chemistry",
    slug: "electropolishing-cr-fe-ratio-surface-chemistry",
    seoTitle: "Cr/Fe Ratio After Electropolishing: What XPS Really Shows",
    title: "Cr/Fe Ratio and Surface Chemistry of Electropolished Stainless Steel: What XPS and AES Measure, Published Values, and How to Specify It",
    category: "Surface Finish & EP",
    date: "December 12, 2026",
    readTime: "12 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Why electropolishing raises the Cr/Fe ratio of stainless steel, published XPS values, the 1.3 BPE figure, and how to write a surface chemistry line in an RFQ.",
    image: "",
    tags: ["Cr/Fe Ratio", "XPS", "AES", "Passive Film", "Electropolishing", "316L", "ASME BPE", "Surface Chemistry"],
    keyTakeaways: [
      "The passive film on stainless steel is only about 1 to 3 nm thick. The Cr/Fe ratio describes the chemistry of that film, not of the bulk steel.",
      "Electropolishing and acid passivation both raise Cr/Fe mainly by removing iron from the surface, not by adding chromium.",
      "Published XPS values differ by method, by ratio definition and by sample. A number without its method and definition cannot be compared.",
      "The acceptance figure quoted from ASME BPE's non-mandatory appendix is Cr/Fe of at least 1.3 by XPS or AES, with an oxide layer of at least 15 Å.",
      "A weld made after electropolishing loses that chemistry locally. Welds are where surface chemistry is most often checked."
    ],
    content: `
<p><strong>Quick answer:</strong> Electropolishing dissolves iron faster than chromium, so the thin passive film left on stainless steel is richer in chromium. In one published XPS study the Cr/Fe ratio rose from 0.82–0.86 on as-received sheet to 1.41–1.88 after electropolishing. The acceptance figure usually quoted from ASME BPE is at least 1.3, measured by XPS or AES.</p>

<p>This article is for quality leads, validation engineers and buyers who see "Cr/Fe" in a specification and need to know what it means, what values are realistic, and how to ask for it without writing a line nobody can meet. It goes deeper than our general <a href="/blog/electropolishing-stainless-steel-pipes-guide/">guide to electropolishing stainless steel pipes</a> and our post on <a href="/blog/passivation-after-electropolishing/">passivation after electropolishing</a>, which explain the processes. Here the subject is the measurement itself.</p>

<p>Every number below comes from a paper or technical note we opened and list under Sources. Where we give our own reading, we say so. Sakshi Forge does not run surface analysis itself; XPS and AES are done by specialist laboratories.</p>

<h2>What the Cr/Fe Ratio Describes</h2>
<p>Stainless steel resists corrosion because of a passive film on its surface. The ISPE article listed below describes it as a naturally formed layer 1–3 nm thick, made of chromium-rich oxide and hydroxide phases. That is a few hundred-thousandths of the wall thickness of a typical hygienic tube. Bulk chemistry from a mill certificate tells you nothing about it.</p>
<p>A study of 316L by Wang, Marcus and co-workers (listed below) found the film on a freshly prepared surface to be about 2 nm thick and made of two layers. The inner layer, next to the metal, was highly enriched in chromium(III). The outer layer was less enriched and held the molybdenum. Nickel was present only at trace level. The inner, chromium-rich layer is the barrier.</p>
<p>The Cr/Fe ratio is a single number for how much chromium the analysed surface holds compared with iron. Iron is the main element of the bulk alloy and chromium a minor one, so even an as-received surface reading 0.8 is already enriched compared with the metal underneath. Treatments push the ratio further. The higher it is, the more the film is dominated by chromium oxide rather than iron oxide.</p>

<h2>Why Electropolishing Raises It</h2>
<p>In an electropolishing bath the part is the anode. Metal leaves the surface as ions, and the peaks of the surface profile dissolve faster than the valleys, which is why the surface becomes smoother. The metals in the alloy do not dissolve at the same rate. Iron goes into solution more readily, and chromium oxide dissolves slowly in acid, so the surface that remains is richer in chromium.</p>
<p>The Wang and Marcus paper explains the same effect for acid passivation: in acid, iron and chromium oxides dissolve in competition, chromium(III) oxide dissolves slowly, and the film becomes enriched in chromium. In alkaline solutions the lower solubility of iron oxides weakens this enrichment. In their tests, passivation in sulfuric acid preferentially dissolved iron(III) and increased polarization resistance by a factor of about 4.</p>
<p>Astro Pak's white paper on passivation puts it plainly: the major change in surface chemistry after passivation is the reduction of iron at the surface, not an increase in chromium. The same is true of electropolishing. Nothing adds chromium. Iron is taken away.</p>

<h2>Published Values Side by Side</h2>
<p>The table collects every Cr/Fe value we found in sources we could open. They come from different alloys, labs, instruments and definitions, so read each row on its own. Do not rank one process against another from this table alone.</p>

<table>
<caption>Published Cr/Fe values on stainless steel surfaces (each row from the source named)</caption>
<thead><tr><th>Surface condition</th><th>Material and sample</th><th>Cr/Fe reported</th><th>Method and note</th><th>Source</th></tr></thead>
<tbody>
<tr><td>As received, 2B finish</td><td>304 and 316 sheet, 1.5 mm, cold rolled</td><td>0.82–0.86</td><td>XPS, outer surface</td><td>Charazińska et al., 2024</td></tr>
<tr><td>Electropolished</td><td>Same 304 and 316 sheet</td><td>1.41–1.88</td><td>XPS; the highest value was 304 in a fresh bath, the lowest 304 in a bath holding 6 wt.% iron</td><td>Charazińska et al., 2024</td></tr>
<tr><td>As received, cleaned</td><td>316L coupons</td><td>0.7</td><td>XPS per SEMI F60; mean of 5 coupons</td><td>Astro Pak white paper</td></tr>
<tr><td>Nitric acid passivated</td><td>316L coupons</td><td>2.0</td><td>Same method</td><td>Astro Pak white paper</td></tr>
<tr><td>Citric-based passivation, hot or gelled (5 groups)</td><td>316L coupons</td><td>2.0–2.5</td><td>Same method</td><td>Astro Pak white paper</td></tr>
<tr><td>Commercial citric blend at ambient temperature</td><td>316L coupons</td><td>1.2</td><td>Same method; below the 1.3 figure</td><td>Astro Pak white paper</td></tr>
<tr><td>Orbital weld on EP tube, cleaned, not passivated</td><td>316L sanitary tube, inside surface</td><td>Below 1.3 in every sample</td><td>XPS on weld areas</td><td>Astro Pak weld study</td></tr>
<tr><td>Orbital weld on EP tube, nitric passivated</td><td>Same tube</td><td>1.96 (mean)</td><td>XPS on weld areas</td><td>Astro Pak weld study</td></tr>
<tr><td>Electropolished in a magnetic field (laboratory process)</td><td>316L</td><td>2.63 total; 3.65 for oxide compounds only</td><td>XPS; the same sample gives two numbers</td><td>Rokosz and Hryniewicz, 2012</td></tr>
</tbody>
</table>

<p>Three things stand out. First, the as-received surface sits well below 1 in both studies that measured it. Second, both electropolishing and a good acid passivation lift the ratio well above 1.3. Third, the spread inside each process is wide. Bath condition, temperature, time and the way the ratio is calculated all move the number.</p>

<h2>Which Ratio Was Reported?</h2>
<p>The last row of the table is the most useful one for a buyer. Rokosz and Hryniewicz measured one electropolished 316L sample and reported two ratios. Counting only the chromium and iron present as oxides and hydroxides gave 3.65. Counting all chromium and iron in the analysed layer, metal included, gave 2.63. Same surface, same instrument, and the oxide-only figure is 39% higher.</p>
<p>They also converted raw XPS peak areas using a sensitivity factor of 1.37 for the chromium-to-iron pair. Different labs and instruments use different factors and fitting routines. That is why Astro Pak names the method it followed, SEMI F60, and why a comparison between two reports is only fair if both used the same method.</p>
<p>The Charazińska paper adds a further point: the Cr/Fe atomic ratio, the chromium oxide to iron oxide ratio and the total oxide thickness are separate indicators. A report can show a good figure on one and a weak figure on another. If your specification names only "Cr/Fe", it does not say which.</p>
<p>So a Cr/Fe line in a specification needs four parts to be testable:</p>
<ul>
<li>the method (XPS or AES) and the standard or procedure the lab follows;</li>
<li>the definition (total Cr/Fe in the analysed layer, or oxide-only, often written CrOx/FeOx);</li>
<li>where the ratio is taken (at the outer surface, or the maximum within the depth profile);</li>
<li>the acceptance value and, if needed, a minimum oxide thickness.</li>
</ul>

<h2>Surface Versus Depth Profile</h2>
<p>XPS reads only the top few nanometres. To see deeper, the lab removes material with an argon ion beam and measures again, building a depth profile. In the Charazińska study, after 2–3 minutes of argon sputtering the chromium content fell and the nickel content rose, especially on the electropolished samples. The enrichment is real, but it is a surface effect measured in nanometres.</p>
<p>Astro Pak's weld study gives the same order of magnitude from the passivation side: the chromium enhancement reaches a depth of 20–50 Å, that is 2–5 nm. This is why a mechanical scratch, a grinding mark or a weld removes or disturbs the enriched layer completely, and why a Cr/Fe result always refers to the condition of the surface on the day the coupon was cut.</p>

<h2>The 1.3 Figure and Where It Comes From</h2>
<p>Astro Pak's white paper states that a compliant passive surface for BPE shall have a minimum Cr/Fe, measured by AES or XPS, of 1.3, with a minimum oxide layer thickness of 15 Å, and calls this the chromium enrichment recommendation in BPE's Nonmandatory Appendix E. Its weld study names the table: Table E-1, Minimum Surface Requirements for Process Qualification Samples, in the appendix on passivation procedure qualification.</p>
<p>Two points follow. The figure belongs to a non-mandatory appendix written for qualifying a passivation procedure, so it applies to your project only if your specification adopts it. And it is a minimum on a test coupon, not a promise about every square centimetre of an installed system. We have not opened the current ASME BPE text ourselves, so check the edition named in your specification for the exact wording. Our <a href="/blog/hygienic-tube-standards-compared/">comparison of hygienic tube standards</a> explains where ASME BPE sits next to ASTM A270 and the European series.</p>

<h3>A967 pass is not a Cr/Fe pass</h3>
<p>The most useful finding in the Astro Pak paper is about the ambient-temperature citric blend. Its surfaces had all free iron removed and would pass any of the verification tests of ASTM A967, but the iron content was still too high relative to chromium to meet the 1.3 figure. ASTM A967 itself describes its tests, such as water immersion, high humidity, salt spray and copper sulfate, as confirmation that a passivation treatment worked; they do not measure surface chemistry. If your specification needs a Cr/Fe value, an A967 test report alone does not show it.</p>

<h2>Welds: Where the Chemistry Is Lost</h2>
<p>Electropolishing is done to the tube before it reaches site. Every orbital weld made afterwards heats the bore, and the weld and heat-affected zone lose chromium at the surface. Astro Pak's study on electropolished 316L sanitary tube showed it directly: every orbital weld sample that was cleaned but not passivated measured below 1.3. Nitric-passivated welds averaged 1.96, and a proprietary citric process averaged 2.87.</p>
<p>For a buyer this is the practical core of the subject. The Cr/Fe of the tube as supplied and the Cr/Fe of the finished system are different questions. The first depends on the electropolishing. The second depends on welding, purge quality and what treatment the system receives after installation. Our <a href="/blog/orbital-welding-ep-tube/">orbital welding guide for EP tube</a> covers heat tint and purge, and the <a href="/blog/316l-sulfur-content-orbital-welding/">316L sulphur range for orbital welding</a> covers weld pool behaviour.</p>

<h2>Higher Cr/Fe Does Not Mean Best Corrosion Result</h2>
<p>It is tempting to treat Cr/Fe as a score where higher always wins. The published data are more careful than that. The ISPE article measured film thickness by impedance on 316L and found mechanically polished surfaces at 2.1–2.3 nm, electropolished surfaces at 1.5–2.1 nm and passivated surfaces thinnest at about 0.9–1.4 nm. In a cyclic polarization test in 3.5% sodium chloride at 30 °C, the ground and electropolished samples pitted, at 300–600 mV and 600–900 mV respectively, while the passivated samples stayed free of pits.</p>
<p>The same article found a parabolic relation between Cr/Fe and polarization resistance, and good agreement between impedance and XPS film thickness, within about 0.2 nm. It notes that ASME BPE describes electrochemical techniques as an advanced inspection method, not yet ready for field use.</p>
<p>Our reading: electropolishing gives a smooth, chromium-enriched surface with a small real area, which is why it is chosen for product-contact bores. Acid passivation can reach similar or higher Cr/Fe on a clean surface. One process is not a substitute for the other, and a single ratio does not rank them. For rouge, which is where surface chemistry matters most in pharma water, see our post on <a href="/blog/rouge-in-stainless-steel-pharma-systems/">rouge in stainless steel pharma systems</a>.</p>

<h2>Process Variables That Move the Number</h2>
<ul>
<li><strong>Electrolyte composition and current density.</strong> Rokosz and co-workers tested phosphoric/sulfuric baths in three mixes at 50 and 1000 A/dm² and concluded that both the solution and the current density strongly influence the structure and composition of the passive layer.</li>
<li><strong>Bath iron content.</strong> In the Charazińska study a bath holding 6 wt.% iron ions still electropolished and still gave a better film than the as-received 2B surface, but the ratio was lower than in a fresh bath.</li>
<li><strong>Time after polishing.</strong> Wang and Marcus found that ageing in the passive state promotes chromium enrichment in the inner layer. Our reading: a coupon tested the same day may not read the same as one tested weeks later.</li>
<li><strong>Starting surface.</strong> A surface with heavy cold work, embedded particles or heat tint starts from a worse point. The surface finish target itself is covered in <a href="/blog/sf1-vs-sf4-surface-finish/">SF1 vs SF4 surface finish</a>.</li>
</ul>

<h2>Decision Rule: When to Ask for Surface Chemistry</h2>
<table>
<caption>When a Cr/Fe line belongs in the RFQ (our judgement)</caption>
<thead><tr><th>Situation</th><th>Ask for Cr/Fe?</th><th>What usually carries the requirement instead</th></tr></thead>
<tbody>
<tr><td>Dairy, food or beverage line, SF1 or mechanical finish</td><td>Usually not</td><td>Ra limit, visual standard, EN 10204 3.1 certificate</td></tr>
<tr><td>Pharma product-contact tube, SF4, project spec adopts ASME BPE surface chemistry</td><td>Yes, on qualification coupons, with method and definition stated</td><td>Ra report per EP lot plus a named surface-analysis lab</td></tr>
<tr><td>Installed WFI or pure steam system after welding</td><td>Yes, but it is a system passivation question, not a tube supply question</td><td>Owner's passivation and verification procedure</td></tr>
</tbody>
</table>
<p>If you are unsure, start with the finish and the Ra report. Our guides on <a href="/blog/how-to-specify-electropolished-pipe/">how to specify electropolished pipe</a> and <a href="/blog/how-to-read-surface-roughness-report/">how to read a surface roughness report</a> cover those lines. Add surface chemistry only when a document in your project asks for it.</p>

<h2>Worked RFQ Example</h2>
<p>A validation lead needs 316L tube for a product-contact line. The project specification adopts ASME BPE surface finish and asks for surface chemistry evidence on the tube as supplied. A clear set of RFQ lines could read:</p>
<ul>
<li><strong>Item:</strong> <a href="/ss-316l-electropolished-tubes/">316L electropolished tube</a> to ASTM A270, OD × wall per line list, internal finish SF4.</li>
<li><strong>Documents:</strong> <a href="/en-10204-31-mtc/">EN 10204 3.1 certificate</a> traced to heat number; Ra report per EP lot; PMI on every length.</li>
<li><strong>Surface chemistry (qualification coupons):</strong> Cr/Fe, total, in the outer analysed layer, by XPS following the procedure named by the buyer, minimum 1.3; oxide thickness minimum 15 Å. [confirm in quote]</li>
<li><strong>Sampling:</strong> one coupon cut from the bore of a length from each EP lot, identified by heat number and lot. [confirm in quote]</li>
<li><strong>Laboratory:</strong> independent surface-analysis laboratory agreed between buyer and supplier; report to state instrument, sensitivity factors and sputter rate if a depth profile is given. [confirm in quote]</li>
</ul>
<p>The items marked [confirm in quote] are where the quotation states how and by whom each requirement is met. Our own testing facts are the 3.1 certificate, PMI on every length and the Ra report per EP lot; surface analysis is arranged with a specialist laboratory. If your specification also requires passivation, state it on the RFQ as a separate line, with the standard and the verification test.</p>

${cta("Have a Cr/Fe line in your specification?", "Send the clause and your line list. We quote 316L and 304L electropolished tube within 30 minutes, 24×7, with a 3.1 certificate traced to heat number, PMI on every length and an Ra report for each EP lot, and we state in writing how each surface chemistry requirement will be met.")}

<h2>Common Mistakes</h2>
<ul>
<li><strong>Writing "Cr/Fe ≥ 1.3" with no method.</strong> XPS and AES, total and oxide-only, outer surface and depth maximum all give different numbers.</li>
<li><strong>Comparing two reports from different labs as if they were one scale.</strong> Sensitivity factors and fitting routines differ.</li>
<li><strong>Accepting an A967 report as proof of Cr/Fe.</strong> Astro Pak showed a surface that would pass A967 and still fail 1.3.</li>
<li><strong>Assuming the tube value survives welding.</strong> Unpassivated orbital welds in the Astro Pak study were below 1.3 every time.</li>
<li><strong>Treating a higher ratio as a guarantee against corrosion.</strong> The ISPE data show that film thickness, uniformity and surface condition matter alongside the ratio.</li>
<li><strong>Asking for a word with many meanings.</strong> ASTM A380 notes that the purchaser may need to define precisely what is meant by passivation. The same applies to surface chemistry.</li>
</ul>

<h2>Supply for Projects That Specify Surface Chemistry</h2>
<p>Sakshi Forge, Mumbai, supplies <a href="/electropolished-tubes/">electropolished tubes</a> and <a href="/electropolished-pipes/">electropolished pipes</a> in 304, 304L, 316, 316L and <a href="/ss-904l-electropolished-pipes/">904L</a>, with SF1 and SF4 finishes. Every heat has an EN 10204 3.1 certificate traced to the heat number, every length is PMI tested, and each electropolished lot has an Ra report. Our test and inspection steps are listed on the <a href="/testing-inspection/">testing and inspection page</a>.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11678228/" target="_blank" rel="noopener">Charazińska et al., Reconstruction of the Passive Layer of AISI 304 and 316 Steel After Scratching, Materials 2024, 17(24):6238 (XPS Cr/Fe before and after electropolishing, bath iron up to 6 wt.%, argon sputter profile)</a></li>
<li><a href="https://astropak.com/white-paper/passivation-methods-chromium-enhancement-requirements/" target="_blank" rel="noopener">Astro Pak: Passivation Methods to Meet Chromium Enhancement Requirements (Cr/Fe 1.3 and 15 Å, Nonmandatory Appendix E, SEMI F60, Cr/Fe by process, A967 vs BPE)</a></li>
<li><a href="https://astropak.com/white-paper/ultrapass-passivation-efficacy-on-sanitary-tube-welds/" target="_blank" rel="noopener">Astro Pak: UltraPass Passivation Efficacy on Sanitary Tube Welds (orbital welds on EP 316L tube, Table E-1, enhancement depth 20–50 Å)</a></li>
<li><a href="https://scispace.com/pdf/xps-measurements-of-passive-film-formed-on-aisi-316l-ss-3ci1o3ta62.pdf" target="_blank" rel="noopener">Rokosz and Hryniewicz, XPS measurements of passive film formed on AISI 316L SS after electropolishing in a magnetic field, Advances in Materials Science 12(4), 2012 (total vs oxide-only Cr/Fe, sensitivity factor 1.37)</a></li>
<li><a href="https://hrcak.srce.hr/file/203536" target="_blank" rel="noopener">Rokosz, Hryniewicz, Rzadkiewicz and Raaen, High-current-density electropolishing (HDEP) of AISI 316L, Tehnički vjesnik (electrolyte and current density effects)</a></li>
<li><a href="https://arxiv.org/pdf/1906.05544" target="_blank" rel="noopener">Wang, Di-Franco, Seyeux, Zanna, Maurice and Marcus, Passivation-induced physicochemical alterations of the native surface oxide film on 316L, J. Electrochem. Soc. (bi-layer film, Cr enrichment in acid, ageing)</a></li>
<li><a href="https://ispe.org/pharmaceutical-engineering/march-april-2024/electrochemical-techniques-onsite-surface-qualification" target="_blank" rel="noopener">ISPE Pharmaceutical Engineering, March–April 2024: Electrochemical Techniques for Onsite Surface Qualification (1–3 nm film, EIS thickness by finish, pitting results)</a></li>
<li><a href="https://store.astm.org/a0967_a0967m-25.html" target="_blank" rel="noopener">ASTM A967/A967M-25: Chemical Passivation Treatments for Stainless Steel Parts (scope)</a></li>
<li><a href="https://store.astm.org/a0380_a0380m-17.html" target="_blank" rel="noopener">ASTM A380/A380M-17: Cleaning, Descaling, and Passivation of Stainless Steel Parts, Equipment, and Systems (scope)</a></li>
</ul>
`,
    faqs: [
      { q: "What is the Cr/Fe ratio of electropolished stainless steel?", a: "It depends on the alloy, the bath and how the ratio is measured. In one published XPS study, 304 and 316 sheet measured 0.82–0.86 as received and 1.41–1.88 after electropolishing. Always ask which method and which ratio definition a reported value uses." },
      { q: "What Cr/Fe value does ASME BPE require?", a: "The figure quoted from BPE's Nonmandatory Appendix E is a minimum Cr/Fe of 1.3, measured by XPS or AES, with a minimum oxide thickness of 15 Å, for passivation procedure qualification samples. It applies to your project only if your specification adopts it." },
      { q: "Does passing ASTM A967 prove the Cr/Fe ratio?", a: "No. A967 tests confirm that a passivation treatment removed free iron. In Astro Pak's data, an ambient citric treatment would pass A967 tests but still measured Cr/Fe of 1.2, below 1.3. Surface chemistry needs XPS or AES." },
      { q: "Why do two labs report different Cr/Fe values for the same part?", a: "They may use different methods (XPS or AES), different sensitivity factors, different definitions (total or oxide-only) and different depths. One study reported 3.65 oxide-only and 2.63 total on the same electropolished sample." },
      { q: "Does welding change the Cr/Fe ratio of electropolished tube?", a: "Yes. The weld and heat-affected zone lose surface chromium. In an Astro Pak study on electropolished 316L sanitary tube, every unpassivated orbital weld measured below 1.3; nitric-passivated welds averaged 1.96." }
    ]
  },
  {
    id: "clean-steam-piping-material-finish",
    slug: "clean-steam-piping-material-finish",
    seoTitle: "Clean Steam Piping: Material, Finish, Slope and Traps",
    title: "Clean Steam Piping: Material, Interior Finish, Slope, Traps and How to Specify the Tube",
    category: "Surface Finish & EP",
    date: "December 12, 2026",
    readTime: "12 min read",
    author: AUTHOR,
    authorRole: "Technical Sales Division",
    desc: "Clean (pure) steam piping explained: condensate quality limits, EN 285 dryness, gas and superheat tests, 316L, slope and traps, and SF1, SF4 or mill finish.",
    image: "",
    tags: ["Clean Steam", "Pure Steam", "EN 285", "316L", "Steam Traps", "SIP", "Surface Finish", "Pharma Piping"],
    keyTakeaways: [
      "Clean (pure) steam is judged by its condensate. ISPE describes the target as WFI quality, without the microbiological limits but with endotoxins.",
      "EN 285, as summarised by ISPE, asks for a dryness value of at least 0.95, no more than 3.5 ml of gas per 100 ml of condensate, and superheat below 25 °C on expansion to atmosphere.",
      "Most dryness and gas failures trace back to the pipework layout: slope, trap spacing, sagging, dead legs, damaged insulation, venting and pressure reduction.",
      "NHS Scotland guidance names low-carbon 316L for clean steam generators and says iron, mild steel and copper steam-contact surfaces should be avoided in new machines.",
      "Interior finish is an owner decision. One published university specification uses mill-finish 316 tube for clean steam; other owners name SF1 or SF4. Write it on the RFQ."
    ],
    content: `
<p><strong>Quick answer:</strong> Clean steam piping is normally 316L stainless tube, sloped at least 1:100 in the direction of flow, with traps in drain pockets every 30–50 m, air vents at branch ends and high points, and a separator before each sterilizer. The interior finish (mill, SF1 or SF4) is set by the owner's specification and should be written on the RFQ.</p>

<p>This article is for project engineers, validation leads and buyers in pharma and biotech plants who have to specify, order or check clean steam distribution pipework. It sits beside our posts on <a href="/blog/wfi-loop-piping-design/">WFI loop piping design</a> and <a href="/blog/cip-sip-piping-material-selection/">CIP and SIP piping material selection</a>, which cover the water side and the cleaning cycles. Here the subject is the steam line itself: what the steam must achieve at the point of use, which features of the pipework decide whether it does, and how to turn that into a clear tube and fitting order.</p>

<h2>Three Kinds of Steam in a Pharma Plant</h2>
<p>An ISPE Pharmaceutical Engineering article on steam quality sorts pharmaceutical steam into three types. Getting the type right is the first decision, because material and finish follow from it.</p>
<ul>
<li><strong>Plant steam</strong> comes from an industrial boiler fed with potable water. Additives raise the boiler water pH to 9.5–10.5 to protect carbon steel. It is used where the steam never touches product or product-contact equipment, for example heat exchangers and HVAC coils.</li>
<li><strong>Chemical-free steam</strong> is also used for indirect duties, but it is made from pretreated (usually softened) water without volatile additives.</li>
<li><strong>Pure steam</strong>, also called clean steam, is made from water that meets drinking water rules, USP Purified Water or WFI, and carries no amines or hydrazines. It is used for sterilization in autoclaves, sterilize-in-place of tanks, freeze dryers and pipework, and other direct-contact duties.</li>
</ul>
<p>Only the third type is the subject here. A plant steam header in carbon steel and a clean steam header in 316L may run side by side in the same pipe rack, and they must never be cross-connected.</p>

<h2>What Makes Steam "Clean": the Condensate Limits</h2>
<p>Clean steam is defined by what you find when you condense it. ISPE states that pure steam condensate must meet the relevant WFI specification, excluding the microbiological requirements but including endotoxins. NHS Scotland's SHTM 2031, written for hospital sterilizers, gives a worked table of limits for clean steam condensate, based on the British Pharmacopoeia test for Sterilized Water for Injections plus two limits taken from BS EN 285.</p>
<table>
<thead><tr><th>Determinand (condensate)</th><th>SHTM 2031 limit</th><th>Why the pipework engineer cares</th></tr></thead>
<tbody>
<tr><td>Ammonium</td><td>0.2 mg/l</td><td>Signals feedwater treatment carry-over</td></tr>
<tr><td>Heavy metals</td><td>0.1 mg/l</td><td>Copper or brass in the steam path can show up here</td></tr>
<tr><td>Chloride</td><td>0.5 mg/l</td><td>With oxygen, chlorides pit stainless steel</td></tr>
<tr><td>Nitrate</td><td>0.2 mg/l</td><td>Feedwater quality indicator</td></tr>
<tr><td>Residue on evaporation</td><td>30 mg/l</td><td>Particles and dissolved solids carried to the load</td></tr>
<tr><td>Pyrogens (endotoxin)</td><td>0.25 EU/ml</td><td>Same endotoxin concern as WFI</td></tr>
<tr><td>Phosphate</td><td>0.1 mg/l (from BS EN 285)</td><td>Concentrates chloride at the wall</td></tr>
<tr><td>Silicate</td><td>0.1 mg/l (from BS EN 285)</td><td>Concentrates chloride; forms deposits</td></tr>
<tr><td>Conductivity at 25 °C</td><td>35 µS/cm (routine monitoring only)</td><td>Quick trend check, not a release test</td></tr>
</tbody>
</table>
<p>Two points matter for piping. First, these limits apply at the point of use, so anything the distribution system adds counts against them. Second, SHTM 2031 explains why several of them exist: iron, in metallic or ionic form, is corrosive to stainless steel; chlorides in the presence of oxygen cause pitting and, to a lesser extent, crevice corrosion; and phosphates and silicates concentrate chloride ions and so promote their effect. It also notes that low-pH steam dissolves metals, that a pH around 7 is ideal, and that a drift towards alkaline, to about pH 8, is acceptable. Your plant's own pharmacopoeia limits take precedence over this hospital table; it is shown because it lists the numbers in one place.</p>

<h2>The Three Steam Quality Tests and What the Pipework Does to Them</h2>
<p>Chemistry is half the story. The other half is physical: whether the steam arrives dry, free of air and at saturation. ISPE summarises the EN 285:2015 limits used by the pharma industry. The table below pairs each limit with the pipework causes ISPE lists for a failure. This pairing is the most useful thing a piping designer can take from the standard.</p>
<table>
<thead><tr><th>Test</th><th>EN 285 limit (as summarised by ISPE)</th><th>Pipework causes of failure</th><th>Design response</th></tr></thead>
<tbody>
<tr><td>Dryness value</td><td>Not less than 0.95 (laboratory autoclaves: above 0.90 accepted)</td><td>Damaged insulation; too little fall; pipe sagging; dead legs; header slope; faulty, missing or badly placed traps and separators; clogged filters</td><td>Slope 1:100, supports close enough to stop sag, traps in pockets, separator before the user, intact insulation</td></tr>
<tr><td>Non-condensable gases</td><td>No more than 3.5 ml of gas per 100 ml of condensate</td><td>Air drawn in when a cold system forms a vacuum; poor venting; poor feedwater de-aeration; leaking valve glands admitting actuator air</td><td>Thermostatic traps and air vents at main ends, branch ends and high points; a steam flush before use</td></tr>
<tr><td>Superheat</td><td>Below 25 °C when expanded to atmospheric pressure</td><td>Large pressure drop in one stage with too little pipe after it to settle</td><td>Pressure reduction of no more than 2:1 per stage, with enough pipe length before the control valve</td></tr>
</tbody>
</table>
<p>ISPE gives a worked superheat example. Dry steam at 7.0 barg passed through a reducing valve to 1.037 barg comes out at 149.76 °C, against a saturation temperature of 120.8 °C at that pressure: nearly 29 °C of superheat. That heat is less than 3% of the energy available on condensing, but ISPE notes superheated steam can be up to 11 times less effective than saturated steam as a heating agent. A short pipe run between a big reducing valve and a sterilizer is a layout problem, not a steam generator problem.</p>
<p>ISPE also points out two traps for the unwary. Gas levels may be higher after a period without use, for example overnight, and gas that collects in the distribution system can be pushed out as a large volume at start-up. And the sample point matters: a sample taken from the centre of the pipe gives a "dryness value"; only a static mixer, which mixes the wall condensate back in, gives the true dryness fraction.</p>

<h2>Layout Rules for the Distribution Main</h2>
<p>The ISPE article describes a well-designed distribution system in some detail. Collected in one place, the rules are:</p>
<ul>
<li><strong>Fall.</strong> Not less than 100 mm per 10 m of pipe (1:100), in the direction of steam flow.</li>
<li><strong>Drain points.</strong> Steam traps in drain pockets at 30–50 m (90–150 ft) intervals. Condensate runs as a small rivulet along the bottom of the pipe, so the trap is fitted in a small tee off the bottom of the pipe.</li>
<li><strong>Headers.</strong> Installed with the correct drainage angle to a trap so condensate cannot pool.</li>
<li><strong>Separators.</strong> One just before the connection to each sterilizer. Separators typically remove more than 99% of condensate.</li>
<li><strong>Air removal.</strong> Thermostatic traps where air collects, such as the ends of the main and of large branches, plus air vents at the ends of branches and at high points.</li>
<li><strong>Pressure reduction.</strong> No more than 2:1 per stage, with pipe length after each stage for the steam to reach equilibrium.</li>
<li><strong>No dead legs.</strong> ISPE lists dead legs among the causes of low dryness. Our <a href="/blog/dead-leg-ld-rule-hygienic-piping/">dead-leg L/D guide</a> explains how branch length is judged in hygienic systems.</li>
</ul>
<p>Every one of these rules lands on the tube and fitting list. Drain pockets mean equal or reducing tees in the main and short drops to the trap. Separators and traps arrive with their own end connections, which the tube must match. Slope over a long run means more supports, and supports at the wrong spacing allow sag, which ISPE lists as its own cause of wet steam.</p>

<h2>Material: Why 316L Is the Default</h2>
<p>The sources agree on austenitic stainless steel for anything clean steam touches. SHTM 2031 says a dedicated clean steam system must be built from materials resistant to corrosion and particle shedding, such as low-carbon 316L stainless steel; that generator parts in contact with feedwater or steam should be 316L; and that the pipework from generator to sterilizer should also be stainless. It calls re-using sections of an existing steam supply "a false economy", and says steam-contact surfaces of iron, mild steel or copper should be avoided in new machines.</p>
<p>The reasons are in the condensate table above. Clean steam carries no pH-raising additives, so it is more aggressive towards carbon steel than plant steam, and any iron or copper it picks up appears in the condensate tests and on the load. Low carbon matters because the line is welded: 316L keeps its corrosion resistance in the heat-affected zone better than 316. Sulphur content also matters for orbital welding; see our post on <a href="/blog/316l-sulfur-content-orbital-welding/">316L sulphur content and orbital welds</a>.</p>
<p>One caution from SHTM 2031: stainless steel generator vessels carry the same stress corrosion cracking risk as stainless sterilizer chambers, and the maker's feedwater guidance should be followed. The material choice does not replace good feedwater.</p>

<h2>Interior Finish: Mill, SF1 or SF4?</h2>
<p>This is where specifications differ most, and where a buyer is most likely to receive tube that does not match the owner's intent. The evidence points in two directions:</p>
<ul>
<li>The University of Houston master specification for clean steam (Section 23 57 10) calls for Type 316 tube to ASTM A269 and A270, fully annealed after welding, with a <strong>standard mill finish inside</strong>. Its clean steam traps are 316L with a 180-grit internal finish.</li>
<li>Other owner specifications carry the WFI finish into the clean steam system and name an ASME BPE surface designation such as SF1 (mechanically polished) or SF4 (electropolished). The ISPE article confirms that surface finish is one of the items set by engineering specifications such as ASME and the ISPE Baseline Guide for Water and Steam Systems.</li>
</ul>
<p>The arguments for a polished or electropolished bore in clean steam are cleanability, drainage of condensate film and a slower start to rouge. The argument for mill finish is that steam at sterilizing temperature is self-sanitizing and the line is not a product-contact surface in the same way as a WFI loop. Neither side is wrong. The point is that "clean steam" alone does not tell a supplier which finish to deliver. Our <a href="/blog/sf1-vs-sf4-surface-finish/">SF1 vs SF4 guide</a> explains what each designation means, and the <a href="/blog/hygienic-tube-standards-compared/">hygienic tube standards comparison</a> shows where A269, A270 and BPE differ.</p>
<table>
<thead><tr><th>Situation</th><th>Finish usually named</th><th>What to write on the RFQ</th></tr></thead>
<tbody>
<tr><td>Owner specification names a BPE designation for steam</td><td>SF1 or SF4, as stated</td><td>The designation, the Ra limit and whether welds are included</td></tr>
<tr><td>Clean steam feeds SIP of a product vessel or line already in SF4</td><td>SF4 to match, if the owner asks for it</td><td>SF4 on tube and fittings; Ra report per EP lot</td></tr>
<tr><td>Hospital or lab sterilizer supply, owner silent on finish</td><td>Mill finish is used in at least one published specification</td><td>Ask the owner in writing before ordering</td></tr>
<tr><td>Uninsulated tube in a finished or classified area</td><td>Exterior polish (180 grit in the UH spec)</td><td>Exterior finish as a separate line from the bore</td></tr>
</tbody>
</table>

<h2>Joints: Orbital Butt Welds, Clamps Only Where Needed</h2>
<p>The University of Houston specification allows only automatic machine butt-welded joints and clamp (Tri-Clamp type) joints. Clamps are used at valves, equipment and accessories with clamp ends; everything else is welded. Flanges are used only where unavoidable, and threaded joints only at clamp-to-thread adapters. The high-pressure condensate from its generator goes to a flash tank.</p>
<p>That pattern suits clean steam well. Every clamp joint is a gasket exposed to repeated heating and cooling, and every flange is a crevice. An orbital butt weld on matched tube leaves a smooth, drainable bore if the ends are square and the purge is right; our posts on <a href="/blog/orbital-welding-ep-tube/">orbital welding electropolished tube</a> and <a href="/blog/ep-tube-site-handling-installation/">site handling of EP tube</a> cover cutting, facing and purging.</p>

<h2>Wall Thickness: One Published Example</h2>
<p>The University of Houston specification sets a minimum design condition of 80 psig at 250 °F (both bracketed for the project to edit) and lists these walls for its 316 clean steam tube:</p>
<table>
<thead><tr><th>Tube OD</th><th>Wall</th></tr></thead>
<tbody>
<tr><td>1/4" and 3/8"</td><td>0.035"</td></tr>
<tr><td>1/2" to 3"</td><td>0.065"</td></tr>
<tr><td>4"</td><td>0.083"</td></tr>
</tbody>
</table>
<p>This is one owner's choice, shown as an example of what a complete line looks like, not as a rule. Your piping class sets the design pressure, temperature and wall. For OD and wall series in ASTM A270 and ASME BPE, see our <a href="/astm-a270-electropolished-tubes/">ASTM A270 electropolished tube page</a> and <a href="/asme-bpe-electropolished-tubes/">ASME BPE tube page</a>.</p>

<h2>Rouge in Clean Steam Lines</h2>
<p>Clean steam systems form rouge, and the high-temperature kind is usually the dark, tenacious Class III film. A smoother, chromium-rich surface slows its onset but does not stop it. Our posts on <a href="/blog/rouge-in-stainless-steel-pharma-systems/">rouge in stainless steel pharma systems</a> and on the <a href="/blog/electropolishing-cr-fe-ratio-surface-chemistry/">Cr/Fe ratio after electropolishing</a> explain the mechanism and what a surface chemistry requirement means. For the steam line, the practical points are: plan sample points and spool removal for inspection, keep feedwater within the generator maker's limits, and agree the derouging approach in the maintenance plan before handover.</p>

<h2>Decision Rule</h2>
<p>Before any clean steam tube is ordered, the following five items should be written down, each with its source:</p>
<ol>
<li><strong>Steam type.</strong> Confirm the line carries pure (clean) steam, not plant or chemical-free steam.</li>
<li><strong>Grade.</strong> 316L unless the owner's specification says otherwise. No carbon steel, copper or brass in the steam path.</li>
<li><strong>Bore finish.</strong> Taken from the owner's specification: mill, SF1 or SF4. If the specification is silent, ask; do not default.</li>
<li><strong>Standard and wall.</strong> A270 or A269 (with BPE if named), OD and wall from the piping class.</li>
<li><strong>Layout items.</strong> Tees for drain pockets every 30–50 m, separator and trap connections, vent points, and the 1:100 fall shown on the isometrics.</li>
</ol>
<p>If any item has no written source, the order is not ready.</p>

<h2>Worked RFQ Example</h2>
<p>A biotech plant is adding a clean steam main from a new generator to two autoclaves and an SIP skid. The owner's specification names 316L and SF1 for clean steam. A clear enquiry reads:</p>
<ul>
<li>Service: pure (clean) steam distribution, generator to two autoclaves and one SIP skid.</li>
<li>Material: 316L tube, ASTM A270, with ASME BPE dimensions where stated on the line list.</li>
<li>Bore finish: SF1 per owner specification. Ra report for each lot requested.</li>
<li>Sizes and walls: per attached line list (OD × wall, lengths). Walls per piping class.</li>
<li>Fittings: equal tees for drain pockets at each trap location on the isometrics; reducing tees at branches; elbows and reducers per line list, same grade and finish.</li>
<li>End connections at traps, separators and valves: [confirm in quote], as the trap and separator data sheets require.</li>
<li>Documents: EN 10204 3.1 certificate traced to heat number; PMI record per length.</li>
<li>Packing: ends capped, bores kept clean; [confirm in quote].</li>
</ul>
<p>Note what the enquiry does not do: it does not say "clean steam grade" and leave the finish to the supplier, and it does not mix plant steam items into the same line list. Our guide on <a href="/blog/how-to-specify-electropolished-pipe/">how to specify electropolished pipe</a> covers the remaining RFQ lines.</p>

${cta("Specifying a clean steam main?", "Send the line list and the owner's finish clause. We quote 316L tube and fittings within 30 minutes, 24×7, in SF1 or SF4 as specified, with an EN 10204 3.1 certificate traced to heat number, PMI on every length and an Ra report for each EP lot.")}

<h2>Common Mistakes</h2>
<ul>
<li><strong>Treating clean steam as plant steam.</strong> Carbon steel, copper or brass items from the plant steam stores end up in the clean steam main. SHTM 2031 says to avoid these surfaces.</li>
<li><strong>Re-using old steam pipework.</strong> SHTM 2031 calls this a false economy for a new clean steam supply.</li>
<li><strong>Assuming a finish.</strong> Ordering SF4 because the WFI loop is SF4, or mill finish because "it's only steam", without checking the owner's specification.</li>
<li><strong>Flat runs and missing pockets.</strong> A line with no fall or with traps at the wrong spacing produces wet steam however good the generator is.</li>
<li><strong>A single large pressure drop next to the user.</strong> This produces superheat, which ISPE shows can reach nearly 29 °C in a realistic case.</li>
<li><strong>No air vents at high points.</strong> Gas collects there, especially after an overnight shutdown.</li>
<li><strong>Testing only at the generator.</strong> The EN 285 tests are made at the point of use because the pipework changes the steam.</li>
</ul>

<h2>Supply for Clean Steam Projects</h2>
<p>Sakshi Forge, Mumbai, supplies 304, 304L, 316 and 316L electropolished pipe, tube and fittings, with SF1 and SF4 finishes, and 904L supplied electropolished. Each order carries an EN 10204 3.1 certificate traced to heat number, PMI on every length and an Ra report for each EP lot. We work under ISO 9001:2015 with a NABL lab. Browse <a href="/ss-316l-electropolished-tubes/">316L electropolished tubes</a>, the <a href="/electropolished-tubes/">electropolished tubes range</a>, the <a href="/blog/electropolished-fittings-buyers-guide/">EP fittings buyer's guide</a>, <a href="/en-10204-31-mtc/">what a 3.1 certificate shows</a> and our <a href="/industries/pharmaceutical-electropolished-pipes/">pharmaceutical piping page</a>. Generator design, steam quality testing and system qualification remain with the plant's engineering and validation teams.</p>

<h2>Sources</h2>
<ul>
<li><a href="https://ispe.org/pharmaceutical-engineering/july-august-2022/introduction-steam-quality-and-testing" target="_blank" rel="noopener">ISPE Pharmaceutical Engineering, July–August 2022: Introduction to Steam Quality and Testing (steam types, WFI condensate, EN 285 limits, layout, causes of failure, superheat example)</a></li>
<li><a href="https://www.nss.nhs.scot/media/1785/shtm-2031-part-1-v20-jun-2001.pdf" target="_blank" rel="noopener">NHS Scotland, SHTM 2031 Clean Steam for Sterilization, v2.0, June 2001 (condensate limits, contaminants, 316L, materials to avoid)</a></li>
<li><a href="https://www.uh.edu/facilities-services/departments/fpc/master-specs/23-57-10-clean-steam-generators-and-access.pdf" target="_blank" rel="noopener">University of Houston Master Specification 23 57 10, Clean Steam Generators and Accessories, rev. 1/29/2014 (tube, walls, finish, joints, traps)</a></li>
</ul>
`,
    faqs: [
      { q: "What material is used for clean steam piping?", a: "Normally 316L stainless steel tube and fittings. NHS Scotland's SHTM 2031 names low-carbon 316L for clean steam systems and says iron, mild steel and copper steam-contact surfaces should be avoided in new machines." },
      { q: "Does clean steam piping need an electropolished finish?", a: "Not always. One published university specification uses mill-finish 316 tube for clean steam, while other owner specifications name SF1 or SF4. The finish is an owner decision and should be written on the RFQ, not assumed." },
      { q: "What slope should a clean steam main have?", a: "ISPE describes a well-designed system as falling not less than 100 mm per 10 m (1:100) in the direction of steam flow, with steam traps in drain pockets every 30–50 m." },
      { q: "What are the EN 285 steam quality limits?", a: "As summarised by ISPE: a dryness value of at least 0.95, no more than 3.5 ml of non-condensable gas per 100 ml of condensate, and superheat below 25 °C when expanded to atmospheric pressure." },
      { q: "What is the difference between plant steam and clean steam?", a: "Plant steam comes from a boiler dosed to pH 9.5–10.5 to protect carbon steel and is used only where steam does not touch product. Clean steam is made from purified water without amines or hydrazines, and its condensate must meet WFI quality without the microbiological limits." }
    ]
  }
];
