// /resources/electropolished-pipe-faq/: the 50 questions bulk buyers ask about electropolished pipe.
// One short answer each, linked to the page that covers it in full. The answers about us use only the facts the
// owner confirmed (seo-autoresearch/prompts/research-and-write.md): no prices, MOQ figures, stock or delivery days.
const GROUPS = [
  {
    id: 'product',
    h2: 'Product Specifications and Technical Requirements',
    questions: [
      {
        q: 'What are electropolished stainless steel pipes?',
        a: `They are stainless steel pipes or tubes finished in an acid bath with direct current. The current dissolves a very thin layer of metal, high points first, so the surface becomes smooth and bright. The same step removes free iron and leaves a chromium-rich passive film. The bore, the outside or both can be treated. The process is described on the [electropolished pipes page](/electropolished-pipes/).`,
      },
      {
        q: 'What is the difference between electropolished pipes and regular stainless steel pipes?',
        a: `The grade and the pipe standard can be identical; the surface and the documents are not. Regular pipe leaves the mill annealed and pickled, with a matt finish and normally no roughness figure. Electropolished pipe is ordered with a maximum Ra, which is measured and reported. Regular pipe suits utility and general lines. Electropolished pipe suits lines where product, purified water or gas touches the wall.`,
      },
      {
        q: 'Which stainless steel grades are available in electropolished pipes?',
        a: `We supply 304, 304L, 316, 316L and [904L](/ss-904l-electropolished-pipes/) electropolished, and [duplex 2205 and super duplex](/electropolished-pipes/duplex-electropolished-pipe/) for chloride service. 316L is the usual choice for pharmaceutical lines and moderate chlorides; 304L costs less where chlorides are low. Write the UNS number too, for example S31603, because the grades look the same once polished.`,
      },
      {
        q: 'Do you manufacture electropolished SS 304 and SS 316L pipes?',
        a: `Yes. We make the pipe and electropolish it in our own works in the Mumbai area, in SS 304, 304L, 316 and 316L, seamless or welded. PMI on every length confirms the grade, so a 304L length cannot slip into a 316L lot unnoticed. Each grade has its own page: [SS 304L electropolished pipes](/ss-304l-electropolished-pipes/) and [SS 316L electropolished pipes](/ss-316l-electropolished-pipes/).`,
      },
      {
        q: 'What sizes and diameters are available for electropolished stainless steel pipes?',
        a: `For 304L and 316L: pipe from 1/2" to 12" NB and sanitary tube from 1/4" to 6" outside diameter. The two systems do not fit each other: a 2" pipe measures 60.33 mm outside, a 2" tube 50.80 mm. Say which one your drawing uses. Every size with its wall, bore and weight per metre is in the [EP pipe size chart](/resources/ep-pipe-size-chart/).`,
      },
      {
        q: 'What is the minimum and maximum wall thickness available?',
        a: `In the standard series the thinnest wall is 0.89 mm, on 1/4" and 3/8" tube, and the heaviest is 12.70 mm, on 8" to 12" pipe in Schedule 80S. Common choices for process lines are 1.65 mm on 1/2" to 3" tube and Schedule 10S on pipe. A wall outside the series is quoted against your drawing, so send OD, wall, length and quantity.`,
      },
      {
        q: 'What surface roughness (Ra) can you achieve in electropolished pipes?',
        a: `We supply the two common ASME BPE finishes. SF4, electropolished after a mechanical polish, allows at most 0.38 µm (15 µin) Ra. SF1, mechanically polished only, allows at most 0.51 µm (20 µin). Both figures are limits, not averages, and every electropolished lot comes with the values measured on it. The [Ra converter](/resources/ra-surface-finish-converter/) converts µm to µin.`,
      },
      {
        q: 'Can you manufacture electropolished pipes with an Ra value below 0.4 µm?',
        a: `Yes. The SF4 finish is already below 0.4 µm, because its limit is 0.38 µm. If your specification asks for less, for example 0.25 µm, send it with the enquiry. What can be held then depends on the starting tube and on the mechanical polish before the bath, so a [lower limit](/low-ra-electropolished-pipes/) is quoted against the written specification and never as a catalogue item.`,
      },
      {
        q: 'What is the difference between mechanically polished and electropolished pipes?',
        a: `Mechanical polishing cuts the surface with abrasive grit; electropolishing dissolves it. After grit, fine scratches and folded metal remain and can hold residue. After electropolishing the peaks are rounded, free iron is gone and the passive film is new. That is why two tubes with the same Ra can clean differently. Our [side-by-side comparison](/blog/electropolished-vs-mechanically-polished-pipes/) shows where a mechanical polish is enough.`,
      },
      {
        q: 'Are seamless and welded electropolished pipes available?',
        a: `Yes, both. [Welded tube](/electropolished-welded-erw-pipes/) has a very even wall and is common on thin-wall sanitary lines; its inside weld bead is worked down to blend with the wall before polishing. [Seamless pipe](/electropolished-seamless-pipes/) has no weld and is chosen for heavier walls, small bores or where the specification excludes a weld. State which one you need, because the price differs and so can the standard.`,
      },
    ],
  },
  {
    id: 'price',
    h2: 'Pricing, MOQ and Bulk Purchasing',
    questions: [
      {
        q: 'What is the price per metre of electropolished stainless steel pipes?',
        a: `There is no single rate per metre, and we do not print one. A metre of 1/2" tube weighs about 0.45 kg and a metre of 4" tube about 5.2 kg, so one figure would mislead you. Grade, size and wall, seamless or welded, polished surface, maximum Ra, documents and quantity decide it. Send these and a written quotation follows within 30 minutes. The factors are explained in [EP pipe price in India](/blog/ep-pipe-price-india/).`,
      },
      {
        q: 'What is the bulk price for 1,000 metres of electropolished pipes?',
        a: `The rate is quoted for your exact size, because 1,000 metres is not one quantity of work. In 1" tube with a 1.65 mm wall it is about 976 kg of 304L, 167 lengths of 6 m and 69 m² of bore to polish. In 4" tube with a 2.11 mm wall it is about 5,230 kg and 306 m². The [1,000 metre table](/blog/ep-pipe-price-india/#thousand-metres) gives these figures for eleven tube sizes.`,
      },
      {
        q: 'Do you offer special pricing for large-volume orders?',
        a: `Yes. Large orders get a lower rate per metre, because setting up, loading the bath and inspection are spread over more pipe. The rate is worked out for your sizes and total metres, so there is no public discount table. If you will take the pipe in several lots, still give the full quantity and the call-off plan, so that the whole requirement can be priced.`,
      },
      {
        q: 'What is the minimum order quantity (MOQ) for electropolished pipes?',
        a: `It depends on the diameter and the alloy, so it is confirmed in the quotation and not printed as one number. We quote complete project quantities and small maintenance lots alike. If you need only a few lengths, tell us whether a near size or a different wall is acceptable, so that the offer can include it.`,
      },
      {
        q: 'Can I order electropolished pipes in customized lengths?',
        a: `Yes. Lengths are cut to your list, and one piece can be up to 12 m with the bore electropolished over its full length. Give each length with its quantity and the ends you need: plain, bevelled for welding or with clamp ferrules. For orbital welding, ask for square-cut ends. Write a length tolerance as well; without one, a cut list cannot be checked on arrival.`,
      },
      {
        q: 'Do you offer wholesale prices to distributors and industrial suppliers?',
        a: `Yes. Distributors and other resellers get a separate price. Say in the first message that you buy for resale, and list the sizes and finishes you sell most, the metres per month and your delivery city. Every length carries its heat number and every lot its EN 10204 3.1 certificate, so you can hand full traceability on to your own customer.`,
      },
      {
        q: 'What factors affect the pricing of electropolished SS 316L pipes?',
        a: `The alloy comes first: 316L contains 10 to 14 percent nickel and 2 to 3 percent molybdenum, so its price moves with those metals. Next come weight per metre, seamless or welded, the area to be polished, the Ra limit, extra tests and the quantity. A restricted sulphur range for orbital welding, 0.005 to 0.017 percent in ASME BPE, also limits which heats can be used.`,
      },
      {
        q: 'Can you provide a quotation for a complete BOQ of electropolished pipes?',
        a: `Yes. Mail the complete BOQ to info@steelmanufacturer.in and it is priced line by line. Each line needs grade, standard, size and wall, seamless or welded, finish with maximum Ra, polished surface, length and quantity. Tests, documents and the delivery city can be given once for the whole list. If you have no list yet, build one in the free [RFQ list builder](/procurement-tools/).`,
      },
      {
        q: 'Do you offer annual rate contracts for recurring bulk purchases?',
        a: `Yes, we agree yearly rate contracts. To price one, send the grades and sizes, the metres you expect in the year, how often you will call pipe off and the delivery places. Ask for two points in writing: how the rate follows the nickel price, and what happens if you take more or less than planned. Both are easier to settle before the first call-off.`,
      },
      {
        q: 'Are discounts available for repeat orders and long-term procurement contracts?',
        a: `Yes, for steady demand you can agree a yearly rate contract, so the rate is settled once for the whole period and not order by order. A single large order also gets a lower rate per metre. We do not publish a discount percentage, since it depends on size, finish and total metres. Mention your earlier orders and the planned quantity in the enquiry.`,
      },
    ],
  },
  {
    id: 'quality',
    h2: 'Quality, Certifications and Testing',
    questions: [
      {
        q: 'Do electropolished pipes come with material test certificates (MTC)?',
        a: `Yes. Each lot comes with an EN 10204 3.1 certificate that lists the chemical analysis and the mechanical results of the heat, and the heat number on the pipe leads back to it. The MTC describes the steel, not the polish. For the finish you receive a separate Ra report, and for the identity of each length a PMI record.`,
      },
      {
        q: 'Can you provide EN 10204 3.1 certification?',
        a: `Yes, type 3.1 is our normal certificate. The maker issues it, and it is validated by an inspector who does not belong to the production department. Type 3.2 needs a second signature, from your own inspector or one named by the authorities, so it has to be agreed before the order. Our [EN 10204 3.1 page](/en-10204-31-mtc/) shows what the paper must contain.`,
      },
      {
        q: 'Are your electropolished pipes compliant with ASTM A270 standards?',
        a: `Yes, sanitary tube is supplied to [ASTM A270](/astm-a270-electropolished-tubes/) when your order names it. One caution: A270 by itself does not mean electropolished. The standard lists mill, mechanically polished and electropolished finishes, and the buyer chooses. So write the finish and the maximum Ra next to the standard. Pipe in NB and schedule sizes is normally ordered to [ASTM A312](/astm-a312-electropolished-pipes/).`,
      },
      {
        q: 'Do you provide third-party inspection reports?',
        a: `Yes, on request. You appoint the agency, for example SGS, Bureau Veritas or TÜV, and its inspector checks the pipe before dispatch and writes the report. Name the agency, the checks and the stage in your enquiry. The agency's charges are normally for the buyer's account. What to write for each check is on the [testing and inspection page](/testing-inspection/#extra-checks).`,
      },
      {
        q: 'How do you verify the surface roughness of electropolished pipes?',
        a: `With a stylus profilometer. Its tip is drawn over the polished surface, normally across the polishing lines, and the instrument calculates Ra. The readings are compared with the maximum in your order, and the report for the lot gives the values and where they were taken. [How to read a roughness report](/blog/how-to-read-surface-roughness-report/) explains cut-off, direction and the fields to check.`,
      },
      {
        q: 'Are electropolished pipes suitable for pharmaceutical cleanroom applications?',
        a: `Yes. In a cleanroom both surfaces count: the bore carries the product, and the outside is wiped down with disinfectant. Order 316L with an SF4 electropolished bore and a polished or electropolished outside. ISO 14644-1 classes grade the particles in the room's air, not the pipe, so there is no such thing as a "Class 7" pipe. The pipe is accepted on grade, finish and documents.`,
      },
      {
        q: 'Are your pipes free from contamination, iron particles and surface impurities?',
        a: `Electropolishing takes free iron off the surface, and lengths leave us capped and sleeved. What happens later is outside any supplier's promise: ASTM A380 ties an iron-free surface to fabrication, cleaning and protection against new contamination. On site, keep carbon steel slings, tools and grinding dust away. If you need proof at delivery, order an ASTM A967 test, such as copper sulfate or water immersion.`,
      },
      {
        q: 'Can you provide borescope (boroscope) inspection reports for the internal surface finish?',
        a: `Yes, when it is on the order. A camera is passed through the bore and a report records what was seen. Fix four points first: how many lengths, how much of the bore, which defects you reject and whether you want the recording. ASTM A1015, the guide for sanitary tube, treats this as a sampling check that often covers less than the full inside surface.`,
      },
      {
        q: 'Do you conduct passivation and corrosion resistance testing?',
        a: `Yes, on request. Passivation is done to ASTM A967 and comes with a written test record. A corrosion test such as ASTM A262 is run by an outside laboratory, which issues the report. Order the test that answers your question: A262 shows whether the steel is open to attack along its grain boundaries. It does not rate the polish and does not predict pitting by chlorides.`,
      },
      {
        q: 'Can you provide complete material traceability for bulk orders?',
        a: `Yes. The heat number is on each length, on the EN 10204 3.1 certificate and in the PMI record, and each electropolished lot has its own Ra report. A large order can contain several heats, so ask for a packing list that ties lengths to heats. On site, copy the number to both pieces before a length is cut, because an unmarked offcut can no longer be traced.`,
      },
    ],
  },
  {
    id: 'manufacturing',
    h2: 'Manufacturing and Customization',
    questions: [
      {
        q: 'Do you manufacture electropolished pipes in-house or outsource the electropolishing process?',
        a: `Both steps are in-house. We make the pipe and we electropolish it, on the bore and on the outside, in our own works in the Mumbai area. That leaves no gap between two companies: if a pit shows up after polishing, the pipe maker and the polisher are the same firm. If you already own the pipe, read [job work or ready EP pipe](/blog/electropolishing-job-work-vs-ready-ep-pipe/) first.`,
      },
      {
        q: 'Can you electropolish pipes according to customer-specific drawings?',
        a: `Yes, pipe is made to your drawing. Send it with dimensions, tolerances and the surfaces to be polished, each with its maximum Ra. Mark areas that must stay unpolished, such as threads or weld ends. Electropolishing removes a thin layer of metal, so note on the drawing whether the dimensions apply before or after polishing.`,
      },
      {
        q: 'Can you manufacture pipes with customized OD, ID and wall thickness?',
        a: `Yes, special sizes are quoted against your drawing. Fix only two of the three dimensions: OD and wall, or ID and wall. If all three carry a tolerance, they can contradict each other. Add the tolerance you really need, the length and the quantity, because a special size has to be produced for your order.`,
      },
      {
        q: 'Can you provide electropolishing for both internal and external pipe surfaces?',
        a: `Yes, both surfaces are electropolished in our own works. Order the bore only, the outside only, or both, and write it out, because "EP pipe" alone does not say which. The bore decides how a process line cleans; the outside matters in washdown areas and cleanrooms. Give each surface its own Ra limit. The bore is covered in detail under [internal electropolished pipes](/internal-electropolished-pipes/).`,
      },
      {
        q: 'What is the maximum pipe length you can electropolish?',
        a: `12 metres in one piece, with the bore electropolished from end to end. Pipe is commonly sold in 6 m lengths, so 12 m pieces halve the joints on a long straight run: 1,000 m needs 83 joints instead of 166. Check the truck, the site gate and your lifting gear before you order 12 m.`,
      },
      {
        q: 'Can you manufacture electropolished pipes with specific surface roughness requirements?',
        a: `Yes. Write one maximum value for each surface, for example "bore Ra 0.38 µm maximum", not a range and not "mirror finish". If your quality department has rules, add the number of readings, their position and the cut-off length, because the same tube can give different figures with different settings. A complete example line is in [how to specify electropolished pipe](/blog/how-to-specify-electropolished-pipe/).`,
      },
      {
        q: 'Do you offer electropolished fittings, bends, tees and other accessories along with pipes?',
        a: `Yes. [Electropolished fittings](/electropolished-pipe-fittings/) are supplied in 304L and 316L: 45° and 90° elbows, 180° return bends, equal and reducing tees, crosses, concentric and eccentric reducers, stub ends, caps, clamp ferrules and unions. Order them with the pipe, so that grade, finish and certificates match along the line, and say whether the ends are for orbital welding or for clamps.`,
      },
      {
        q: 'Can you handle large-volume orders for EPC and industrial projects?',
        a: `Yes. Single orders of 5,000 to 10,000 m of electropolished pipe can be handled. For an EPC package, send the line list, the piping specification, your inspection and test plan with its hold points, the document list and the order in which areas are built. The quotation then states what can be provided, so gaps show up before the purchase order and not at the gate.`,
      },
    ],
  },
  {
    id: 'delivery',
    h2: 'Delivery, Logistics and Procurement',
    questions: [
      {
        q: 'What is the delivery time for bulk electropolished pipe orders?',
        a: `It depends on the order, so the date is confirmed in writing with each quotation. Five things decide it: standard or special size, total metres and surface to be polished, seamless or welded, added tests or an inspector's visit, and the transport. If your shutdown or start-up date is fixed, write it in the first line of the enquiry, not on the last page.`,
      },
      {
        q: 'Can you deliver 5,000–10,000 metres of electropolished pipes within a specified timeline?',
        a: `Yes, we can handle that quantity in one order, and the dates are confirmed in writing with the quotation, before you place it. Tell us the date on site and which sizes are needed first. To plan your store: 10,000 m of 1" tube weighs about 9.8 tonnes and has 694 m² of bore, so a staged delivery by area is often easier to receive and check.`,
      },
      {
        q: 'Do you supply electropolished pipes across India?',
        a: `Yes, we supply from Mumbai to buyers across India; the [market area page](/market-area/) lists the cities state by state. Give the delivery city and pin code, and say whether you want the price ex-works or delivered. For 12 m lengths, also describe the road access, because a long vehicle must be able to enter and unload.`,
      },
      {
        q: 'Do you export electropolished stainless steel pipes internationally?',
        a: `Yes, our electropolished pipe has already been exported. With the enquiry, send the destination port or address, the delivery term (for example FOB, CIF or DAP), the documents your customs office needs and any rule for wooden packing. Sea freight needs extra protection against salt and condensation, which is described in [packing and transport of EP pipe](/blog/ep-pipe-packing-transport/).`,
      },
      {
        q: 'Can you arrange customized packaging to prevent scratches and contamination?',
        a: `Yes. Our packing is PVC end caps, polyethylene sleeves and wooden boxes. Write down anything beyond that, such as double bagging, desiccant, separators between layers, boxes sorted by line number or a weight limit per box, and it is priced with the pipe. On site, leave the caps on until fit-up and lift with nylon or polyester slings, never chains.`,
      },
      {
        q: 'Do you provide samples before confirming bulk orders?',
        a: `Yes, a sample can be supplied before a bulk order. Ask for the same grade, size, wall and finish as the lot, with its Ra reading and heat number. Measure it yourself, look into the bore with a strong light and keep the piece. Then write "lot to match approved sample" into the order together with the maximum Ra, so that the comparison has a number behind it.`,
      },
      {
        q: 'Can you support urgent project requirements with ready stock?',
        a: `Tell us your date first: call +91 82913 66340 or send the list at any hour. A written quotation comes within 30 minutes, 24×7, and confirms the dispatch date. We do not publish a stock list, so ask for your exact size. You gain time by accepting standard sizes, 6 m lengths and an SF1 or SF4 finish, by naming one acceptable alternative, and by saying which lengths you need first.`,
      },
    ],
  },
  {
    id: 'applications',
    h2: 'Applications and Supplier Selection',
    questions: [
      {
        q: 'Are electropolished pipes suitable for pharmaceutical and biotech industries?',
        a: `Yes. 316L tube with an SF4 electropolished bore is the usual choice for water for injection, clean steam and product lines. We supply it to ASTM A270 with an EN 10204 3.1 certificate, a PMI record and an Ra report for your validation file. Which line needs which finish is set out on the [pharmaceutical](/industries/pharmaceutical-electropolished-pipes/) and [biotech](/industries/biotech-electropolished-pipes/) pages.`,
      },
      {
        q: 'Which electropolished pipes are recommended for food and beverage processing plants?',
        a: `For sauces, juice, pulp, liquid egg and other acidic, hot or sticky products: 316L with an SF4 electropolished bore. For edible oil and similar low-fouling duties: 304L with SF1. Both finishes, at 0.38 and 0.51 µm, are inside the 0.8 µm Ra limit often used for food contact. Line-by-line tables are on the [food processing](/industries/food-processing-electropolished-pipes/), [dairy](/industries/dairy-electropolished-pipes/) and [beverage](/industries/beverage-electropolished-pipes/) pages.`,
      },
      {
        q: 'Are electropolished pipes suitable for semiconductor and high-purity gas applications?',
        a: `Electropolished 316L tube is used there, but a low Ra is not enough on its own. SEMI F19, the current SEMI document for the wetted surface, also refers to tests for surface chemistry, small defects and particles. We quote gas tubing strictly against the owner's written specification; without one, do not order tube for a process gas line. More in [tubing for semiconductor gas lines](/blog/semiconductor-gas-line-electropolished-tubing/).`,
      },
      {
        q: 'What is the expected lifespan of electropolished stainless steel pipes in industrial applications?',
        a: `No standard or data sheet we checked gives a number of years, so ask for the basis when somebody quotes one. Life depends on the fluid, its temperature and the cleaning. In milk, beer and dilute cleaning acids and alkalis, 304L and 316L lose less than 0.1 mm a year in laboratory tests. The bigger danger is local attack: pitting by chlorides or bleach, and cracking in chloride water above about 60 °C.`,
        table: {
          caption: 'Laboratory ratings from the Alleima corrosion tables for 304L (3R12) and 316L (3R60), pure chemicals. 0: under 0.1 mm a year. 1: 0.1 to 1.0 mm a year. 2: over 1.0 mm a year. p: risk of pitting and crevice corrosion. s: risk of stress corrosion cracking.',
          head: ['Fluid', '304L', '316L', 'What it means'],
          compact: true,
          rows: [
            ['Fresh milk, 20 °C and boiling', '0', '0', 'Either grade'],
            ['Beer, 20 to 70 °C', '0', '0', 'Either grade'],
            ['Nitric acid 1 to 10%, up to boiling', '0', '0', 'Either grade'],
            ['Phosphoric acid 1 to 20%, up to boiling', '0', '0', 'Either grade'],
            ['Caustic soda 10%, up to boiling', '0', '0', 'Either grade'],
            ['Caustic soda 40%, 100 °C', '1', '1', 'Both lose metal'],
            ['Citric acid 25%, 100 °C', '2', '0', '316L only'],
            ['Lactic acid 25%, 100 °C', '2', '0', '316L only'],
            ['Sodium hypochlorite 5%, 20 °C', '1p', '1p', 'Pitting risk, both'],
            ['Sodium hypochlorite 5%, boiling', '1ps', '1ps', 'Avoid with both'],
          ],
        },
        bullets: [
          'A rating of 1 allows up to 1.0 mm a year, which is more than half of a 1.65 mm tube wall.',
          'The ratings belong to the steel, polished or not. Electropolishing gives pits fewer places to start; it does not turn 304L into 316L.',
          'Plant fluids are mixtures. Use the table to rule grades out, then ask your process engineer or test a piece of the pipe in the real fluid.',
        ],
      },
      {
        q: 'Why should I choose your company over other electropolished pipe manufacturers in India?',
        a: `Choose on points you can check. We make the pipe and electropolish it in our own works, polish bores up to 12 m in one piece, check every length by PMI and issue an EN 10204 3.1 certificate and a measured Ra report. The quality system is ISO 9001:2015. Order a sample, send your own inspector, and put the same [10-point checklist](/blog/choose-ep-pipe-manufacturer-india/) to every supplier you compare.`,
      },
    ],
  },
];

const QUESTIONS = GROUPS.flatMap((g) => g.questions);
const numberOf = (item) => QUESTIONS.indexOf(item) + 1;
const jumpTo = (g) => `[${g.h2}](#${g.id}): questions ${numberOf(g.questions[0])} to ${numberOf(g.questions[g.questions.length - 1])}`;

export const EP_BUYER_FAQ = {
  '/resources/electropolished-pipe-faq/': {
    updated: '2026-12-26',
    sections: [
      {
        h2: 'Short Answers for Project and Bulk Buyers',
        paragraphs: [
          'Sakshi Forge makes electropolished stainless steel pipe and tube in its own works in the Mumbai area. We supply 304L and 316L, seamless or welded, polished on the bore, the outside or both, up to 12 m in one piece. Every lot has an EN 10204 3.1 certificate, PMI on every length and a measured Ra report.',
          'The table answers the points that decide most bulk orders. All 50 questions follow in six groups.',
        ],
        table: {
          caption: 'What a bulk buyer can order, and what to write in the enquiry',
          head: ['Point', 'Our answer', 'Write in the enquiry'],
          compact: true,
          rows: [
            ['Maker', 'We make and electropolish the pipe in our own works', 'Seamless or welded, grade, standard'],
            ['Polished surface', 'Bore, outside or both', 'Which surface, with its maximum Ra'],
            ['Longest piece', '12 m, bore polished over the full length', 'Cut lengths and quantity of each'],
            ['Order size', 'Single orders of 5,000 to 10,000 m can be handled', 'Total metres, and which sizes come first'],
            ['Rates', 'Lower rate per metre on large orders, yearly rate contract, separate price for distributors', 'Metres per year and call-off plan'],
            ['Sample', 'Yes, before a bulk order', 'Same grade, size and finish as the lot'],
            ['With every lot', 'EN 10204 3.1 certificate, PMI on every length, Ra report', 'Any other document your file needs'],
            ['On request', 'Third-party inspection, borescope report, ASTM A967 passivation record, corrosion test by an outside laboratory', 'Each check by name, and on how many lengths'],
            ['Supply area', 'All India and export', 'City or port, and the delivery term'],
          ],
        },
        bullets: GROUPS.map(jumpTo),
      },
      ...GROUPS.map((g) => ({
        id: g.id,
        h2: g.h2,
        subsections: g.questions.map((item) => ({
          id: `q${numberOf(item)}`,
          h3: `${numberOf(item)}. ${item.q}`,
          paragraphs: [item.a],
          table: item.table,
          bullets: item.bullets,
        })),
      })),
      {
        h2: 'What Does a Complete Bulk Enquiry Look Like?',
        paragraphs: [
          'One complete line saves a round of questions. Example: "Tube, ASTM A270, 316L (S31603), welded, 1.5 in OD × 1.65 mm wall, bore electropolished, Ra 0.38 µm maximum, outside mechanically polished, 6 m lengths, 2,400 m (400 lengths), with EN 10204 3.1 certificate, PMI record and Ra report; sample before the lot; borescope report on 10 lengths; delivery Vadodara."',
          'Then add what only you know:',
        ],
        bullets: [
          'EPC and project buyers: line list, piping specification, inspection and test plan, and the order in which areas are built.',
          'Plants: size and finish of the line already running, the shutdown date, and whether the new pipe must match the old.',
          'Distributors: the sizes you sell most, metres per month, and how you want lengths marked and packed.',
        ],
        cta: { label: 'Request a bulk EP pipe quotation', href: '/contact-us/' },
      },
    ],
    faqs: [],
    // The FAQPage schema is built from the same questions the page shows (src/routes.js)
    questions: QUESTIONS.map(({ q, a }) => ({ q, a })),
    sources: [
      'https://www.alleima.com/en/technical-center/corrosion-tables/',
      'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-3r60/',
      'https://standards.iteh.ai/catalog/standards/astm/d829640d-22a6-4cfe-9e69-bf772f5ffae0/astm-a1015-01',
      'https://store.astm.org/a0380_a0380m-17.html',
      'https://store.astm.org/standards/a262',
      'https://www.3-a.org/newsletter-article/the-right-finish-for-a-food-contact-surface-are-we-protecting-consumers',
      'https://en.wikipedia.org/wiki/ISO_14644',
    ],
  },
};
