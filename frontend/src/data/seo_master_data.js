// Master data for SEO workbook new pages (Grades, Standards, Export, Tools)

export const gradePages = {
  'ss-304-pipe-fittings-flanges': {
    slug: 'ss-304-pipe-fittings-flanges',
    title: 'SS 304 & 304L Flanges, Pipe Fittings, Pipe | Supplier India',
    h1: 'SS 304 and 304L Flanges, Pipe Fittings and Pipe',
    crumbs: [{ name: 'Products', url: '/products/' }, { name: 'SS 304 and 304L Products', url: '/ss-304-pipe-fittings-flanges/' }],
    gradeCode: 'SS 304 and 304L',
    category: 'Austenitic Stainless Steel',
    desc: '304 has another name in every product: TP304 for pipe, F304 for flanges, WP304 for elbows, B8 or A2 for bolts. Sakshi Forge, Mumbai, supplies all of them with an EN 10204 3.1 certificate traced to the heat number. This page shows what to write, what pressure a 304 flange takes and how to tell 304 from 201.',
    elementsHead: ['Property', 'F304 (S30400)', 'F304L (S30403)'],
    elements: [
      ['Carbon, max', '0.08%', '0.030%'],
      ['Chromium', '18.0–20.0%', '18.0–20.0%'],
      ['Nickel', '8.0–11.0%', '8.0–13.0%'],
      ['Nitrogen, max', '0.10%', '0.10%'],
      ['Tensile, min', '515 MPa', '485 MPa'],
      ['Yield, min', '205 MPa', '170 MPa'],
      ['European number', '1.4301', '1.4307'],
      ['Pitting index', '18', '18']
    ],
    elementsNote: 'Limits for flanges and forged fittings in ASTM A182-24. Pipe to ASTM A312 may hold up to 0.035% carbon in 304L. European number and pitting index from Outokumpu.',
    applications: [
      { title: 'Food and Dairy', desc: 'Milk, juice and water lines. Where salt is in the product, take 316L.' },
      { title: 'Water and Air', desc: 'Treated water, condensate and compressed air inside buildings.' },
      { title: 'Chemical Plants', desc: 'Nitric acid, and organic acids that are not hot.' },
      { title: 'Cold Gas Lines', desc: 'F304 and F304L are listed for flanges down to −195 °C.' }
    ],
    guide: {
      updated: '2026-12-30',
      sources: [
        'https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24',
        'https://standards.iteh.ai/catalog/standards/astm/b0ed42f2-0eca-4cc0-a501-c727ed22148b/astm-a240-a240m-23a',
        'https://www.wermac.org/valves/valves_pressure_temperature_ratings.html',
        'https://www.wermac.org/flanges/flanges_pressure-temperature-ratings_astm_asme.html',
        'https://www.wermac.org/documents/engineering_standard_part3.html',
        'https://www.wermac.org/bolts/bolts_stud-bolts_for-flanged-connections.html',
        'https://www.outokumpu.com/en/products/product-ranges/core',
        'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/austenitic/ati_321_347_348_tds_en3_v1.pdf'
      ],
      sections: [
        {
          h2: 'What Is 304 Called in Each Product?',
          paragraphs: [
            'The steel is the same, the name is not. Each product has its own standard with its own prefix, and the certificate carries that name. Take the last column when the line will be welded.'
          ],
          table: {
            caption: 'Names of 304 and 304L by product',
            head: ['Product', 'Standard', '304', '304L'],
            rows: [
              ['[Pipe](/304-stainless-steel-pipe/)', 'ASTM A312', 'TP304', 'TP304L'],
              ['Flanges', 'ASTM A182, ASME B16.5', 'F304', 'F304L'],
              ['[Butt-weld fittings](/304-stainless-steel-pipe-fittings/)', 'ASTM A403, ASME B16.9', 'WP304', 'WP304L'],
              ['[Forged fittings](/304-stainless-steel-forged-fittings/)', 'ASTM A182, ASME B16.11', 'F304', 'F304L'],
              ['[Stud bolts](/fasteners/stud-bolts/)', 'ASTM A193', 'B8', '–'],
              ['[Metric bolts](/304-stainless-steel-fasteners/)', 'ISO 3506-1', 'A2-70', '–'],
              ['[Round bar](/304-stainless-steel-round-bar/)', 'ASTM A276', '304', '304L'],
              ['[Coil and sheet](/stainless-steel-coil/)', 'ASTM A240', '304', '304L'],
              ['[Electropolished pipe](/ss-304l-electropolished-pipes/)', 'ASTM A312 and the Ra limit', 'TP304', 'TP304L']
            ]
          }
        },
        {
          h2: 'What Pressure Can a 304 Flange Take?',
          paragraphs: [
            'A Class 150 flange in F304 is rated for 19.0 bar up to 38 °C. F304L is the softer steel and gets 15.9 bar. In Class 150 both are equal from about 315 °C. In Class 300 F304L stays 16 to 18% lower at every temperature.'
          ],
          table: {
            caption: 'Highest working pressure in bar for flanged valves to ASME B16.34, listed by Wermac',
            compact: true,
            head: ['Temperature', 'F304, Class 150', 'F304L, Class 150', 'F304, Class 300', 'F304L, Class 300'],
            rows: [
              ['−29 to 38 °C', '19.0', '15.9', '49.6', '41.4'],
              ['93 °C', '15.9', '13.4', '41.4', '34.8'],
              ['204 °C', '13.1', '11.0', '34.1', '28.6'],
              ['316 °C', '9.7', '9.7', '30.0', '24.8'],
              ['427 °C', '5.5', '5.5', '27.9', '22.8']
            ]
          },
          bullets: [
            'The table is for flanges on valves. Loose flanges have their own table in ASME B16.5, with similar values. Your engineer takes the final figure from there.',
            '304/304L on one certificate means the low carbon of 304L and the strength of 304. A piping specification on Wermac rates such steel like plain 304 up to 427 °C. Check that your own specification says the same.',
            'Do not use F304L above 425 °C. For hotter lines there is the [304H flange](/flanges/ss-304h-flange/).'
          ]
        },
        {
          h2: 'What Goes Wrong When You Only Write "SS 304"?',
          paragraphs: [
            'A short line leaves gaps, and every seller fills them in a different way. Then you compare prices for different goods.'
          ],
          table: {
            caption: 'Short lines, what they leave open, and the complete line',
            head: ['You write', 'What stays open', 'Better'],
            rows: [
              ['SS 304 pipe, 2 inch', 'Pipe with 60.3 mm or tube with 50.8 mm outside, wall, seamless or welded', 'ASTM A312 TP304/304L, welded, NPS 2 Sch 10S, 6 m lengths'],
              ['304 flange, 3 inch, 150', 'Type, facing, bore', 'Weld neck, ASTM A182 F304/304L, ASME B16.5, NPS 3 Class 150, raised face, bore for Sch 10S'],
              ['304 elbow, 3 inch', 'Long or short radius, butt weld or socket weld', '90° long radius, ASTM A403 WP304/304L, ASME B16.9, NPS 3 Sch 10S'],
              ['304 bolts, M16', 'Length, strength class, nut', 'Hex bolt ISO 4014, M16 × 80, A2-70, with ISO 4032 nut'],
              ['With test certificate', 'Whose test results it shows', 'EN 10204 3.1 certificate with the heat number']
            ]
          },
          cta: { label: 'Send your 304 list', href: '/contact-us/' }
        },
        {
          h2: 'Is It 304 or Is It 201?',
          paragraphs: [
            '201 looks the same but has about half the nickel. Manganese fills the gap. The eye cannot see it, and a magnet does not help, because soft-annealed 304 and 201 are both non-magnetic. An analyser shows it at once.'
          ],
          table: {
            caption: 'Limits for sheet and plate in ASTM A240-23a',
            compact: true,
            head: ['Element', '304', '201'],
            rows: [
              ['Nickel', '8.0–11.0%', '3.5–5.5%'],
              ['Manganese', '2.00% max', '5.50–7.50%'],
              ['Chromium', '18.0–20.0%', '16.0–18.0%']
            ]
          },
          bullets: [
            'Read nickel first. Below 8.0% the piece is not 304.',
            'Then manganese. Above 2.00% it is not 304 either.',
            'Ask for both figures on the EN 10204 3.1 certificate.'
          ]
        },
        {
          h2: 'Where Should You Not Use 304?',
          bullets: [
            'Water with more than about 100 ppm chloride, above all under gaskets. ATI gives this as the general limit for 304-type steels. The next step is [316 and 316L](/ss-316-316l-pipe-fittings-flanges/).',
            'Warm salt water in parts under tension. Above about 50 °C 304 can crack there, says Outokumpu. Look at [duplex 2205](/duplex-2205-products/).',
            'Outdoors near the sea or in dirty city air, if the parts must stay bright. Outokumpu finds steel without molybdenum good enough for country and light city air.',
            'Welded lines for acids in plain 304. Order 304L or 304/304L, so that the steel beside the weld keeps its resistance.'
          ]
        },
        {
          h2: 'What Should You Check When 304 Goods Arrive?',
          bullets: [
            'The name fits the product: TP304 on pipe, F304 on flanges, WP304 on elbows.',
            'The heat number on the piece is also on the certificate.',
            'Carbon: at most 0.030% for F304L flanges and WP304L fittings, at most 0.035% for TP304L pipe.',
            'Nickel 8.0% or more, manganese 2.00% or less.',
            'Common mistake: F304L flanges in a line that was calculated with F304. Read the pressure table again before you change the grade.'
          ]
        }
      ],
      faqs: []
    },
    faqs: [
      { q: 'Which 304 products does Sakshi Forge supply?', a: 'Flanges, butt-weld and forged fittings, pipe, bolts, round bar, sheet, coil and electropolished pipe. You can send one list for all of them.' },
      { q: 'What pressure can an SS 304 Class 150 flange take?', a: '19.0 bar up to 38 °C and about 13 bar near 200 °C. In 304L it is 15.9 bar and about 11 bar.' },
      { q: 'Is 1.4301 the same as SS 304?', a: '1.4301 is the European number for 304, and 1.4307 is the one for 304L. The limits differ a little, so name one standard in the order.' },
      { q: 'Which bolts fit 304 flanges?', a: 'Stud bolts to ASTM A193 B8 with grade 8 nuts, or A2-70 bolts if the drawing asks for metric threads. Our flange bolt chart gives number and length by flange size.' },
      { q: 'Can you weld plain 304?', a: 'Yes, but it may hold up to 0.08% carbon, and then the steel beside the weld can lose resistance to acids. For welded lines order 304L or 304/304L.' },
      { q: 'What do you need to quote a 304 list?', a: 'For each line the product, standard, grade, size, schedule or class and quantity, plus the liquid and its temperature. We quote within 30 minutes of a complete enquiry, 24×7. Dispatch and transit are confirmed in writing with each quotation.' }
    ]
  },
  'ss-316-316l-pipe-fittings-flanges': {
    slug: 'ss-316-316l-pipe-fittings-flanges',
    title: 'SS 316 & 316L Pipe, Fittings, Flanges | Supplier India',
    h1: 'SS 316 and 316L Pipe, Fittings and Flanges',
    crumbs: [{ name: 'Products', url: '/products/' }, { name: 'SS 316 and 316L Products', url: '/ss-316-316l-pipe-fittings-flanges/' }],
    gradeCode: 'SS 316 and 316L',
    category: 'Austenitic Stainless Steel',
    desc: '316 is stainless steel with 2 to 3% molybdenum, and the molybdenum slows down the small pits that salt eats into 304. Sakshi Forge, Mumbai, supplies pipe, fittings, flanges and bolts in 316 and 316L with an EN 10204 3.1 certificate traced to the heat number. This page shows which parts of a line need it, how to prove the grade and where it is not enough.',
    elementsHead: ['Property', 'F316 (S31600)', 'F316L (S31603)'],
    elements: [
      ['Carbon, max', '0.08%', '0.030%'],
      ['Chromium', '16.0–18.0%', '16.0–18.0%'],
      ['Nickel', '10.0–14.0%', '10.0–15.0%'],
      ['Molybdenum', '2.00–3.00%', '2.00–3.00%'],
      ['Nitrogen, max', '0.10%', '0.10%'],
      ['Tensile, min', '515 MPa', '485 MPa'],
      ['Yield, min', '205 MPa', '170 MPa'],
      ['European number', '1.4401', '1.4404'],
      ['Pitting index', '24', '24']
    ],
    elementsNote: 'Limits for flanges and forged fittings in ASTM A182-24. European number and pitting index from Outokumpu. 304 has a pitting index of 18.',
    applications: [
      { title: 'Pharma and Biotech', desc: 'Purified water and product lines in 316L, often electropolished inside.' },
      { title: 'Chemical Plants', desc: 'Phosphoric acid and other acids at moderate strength and temperature.' },
      { title: 'Coastal Plants', desc: 'Pipe, supports and bolts in salt air.' },
      { title: 'Salty Food', desc: 'Sauces, pickles and brine that are not hot.' }
    ],
    guide: {
      updated: '2026-12-30',
      sources: [
        'https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24',
        'https://standards.iteh.ai/catalog/standards/astm/b0ed42f2-0eca-4cc0-a501-c727ed22148b/astm-a240-a240m-23a',
        'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-3r60/',
        'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-3r12/',
        'https://www.outokumpu.com/en/products/product-ranges/supra'
      ],
      sections: [
        {
          h2: 'What Changes When a 304 Line Becomes a 316 Line?',
          paragraphs: [
            'The sizes stay the same, so a 316 elbow fits a 304 pipe. The names, the bolts and the welding wire change. Go through the list line by line, because one forgotten 304 part is the place where the line starts to leak.'
          ],
          table: {
            caption: 'What to write instead of 304',
            head: ['Item', 'In 304', 'In 316', 'In 316L'],
            rows: [
              ['[Pipe](/316l-stainless-steel-pipe/), ASTM A312', 'TP304', 'TP316', 'TP316L'],
              ['[Flanges](/316-stainless-steel-flange/), ASTM A182', 'F304', 'F316', 'F316L'],
              ['[Butt-weld fittings](/316-stainless-steel-pipe-fittings/), ASTM A403', 'WP304', 'WP316', 'WP316L'],
              ['[Forged fittings](/316-stainless-steel-forge-fittings/), ASTM A182', 'F304', 'F316', 'F316L'],
              ['[Stud bolts](/fasteners/stud-bolts/), ASTM A193', 'B8', 'B8M', 'B8M'],
              ['Nuts, ASTM A194', '8', '8M', '8M'],
              ['[Metric bolts](/316-stainless-steel-fasteners/), ISO 3506-1', 'A2', 'A4', 'A4'],
              ['Welding wire, AWS A5.9', 'ER308L', 'ER316L', 'ER316L']
            ]
          }
        },
        {
          h2: 'Which Parts Need 316, and Which Do Not?',
          paragraphs: [
            'Ask one question for each part: does the liquid touch it? If yes, it gets the full grade. If no, look at the air around it.'
          ],
          table: {
            caption: 'Where 316 pays in a line, and where a plainer steel does the job',
            head: ['Part', 'Touches the liquid?', 'What to order'],
            rows: [
              ['Pipe, fittings, weld neck and slip-on flanges', 'Yes', '316L, or 316/316L on one certificate'],
              ['Drain, vent and sample branches', 'Yes', '316L, like the main line'],
              ['Stub end behind a loose flange', 'Yes', '316L'],
              ['[Loose flange](/flanges/lap-joint-flanges/) on that stub end', 'No', '304, or [carbon steel A105](/astm-a105-flanges/) with paint'],
              ['Studs and nuts', 'Only if the joint leaks', 'B8M near the sea, B8 inside a building'],
              ['[U clamps](/stainless-steel-u-clamp/) and supports', 'No', '316 near the sea, 304 inside a building']
            ]
          }
        },
        {
          h2: 'How Do You Prove That a Piece Is 316?',
          paragraphs: [
            '304 and 316 look alike, and neither holds a magnet when it is annealed. Molybdenum decides. An analyser reads it without cutting the piece.'
          ],
          table: {
            caption: 'What the analyser should show. Limits in % from ASTM A240-23a',
            compact: true,
            head: ['Grade', 'Chromium', 'Nickel', 'Molybdenum'],
            rows: [
              ['304', '18.0–20.0', '8.0–11.0', 'no limit set'],
              ['316, 316L', '16.0–18.0', '10.0–14.0', '2.00–3.00'],
              ['317L', '18.0–20.0', '11.0–15.0', '3.0–4.0'],
              ['904L', '19.0–23.0', '23.0–28.0', '4.00–5.00'],
              ['Duplex 2205', '22.0–23.0', '4.5–6.5', '3.0–3.5']
            ]
          },
          bullets: [
            'Below 2.00% molybdenum the piece is not 316, whatever the stamp says.',
            'The L does not show. A hand-held analyser cannot read carbon, so take it from the certificate.',
            'We check the alloy (PMI) on every length of pipe before dispatch.'
          ]
        },
        {
          h2: 'When Is 316 Not Enough?',
          bullets: [
            'Warm salt water in parts under tension. Outokumpu warns of cracks above about 50 °C, in 316 as in 304. Take [duplex 2205](/duplex-2205-products/).',
            'Splash zones, and hot, humid sea air. Outokumpu then points to higher alloys, for example [254 SMO](/seamless-pipes/254-smo-6mo-seamless-pipe/).',
            'Hangers and other parts that carry load above an indoor swimming pool. Outokumpu calls its 316 grades not suitable there.',
            'Sulphuric acid between moderate strength and 90%. Alleima lists 316L for moderate acid that is not hot, and above 90% only when cold. In between look at [904L](/seamless-pipes/ss-904l-seamless-pipe/).'
          ]
        },
        {
          h2: 'How Do You Write a 316L Enquiry?',
          paragraphs: [
            'Name the water or product first. It tells us whether 316L is right before anyone counts pieces. An example for a cooling water unit near the coast:'
          ],
          bullets: [
            '"Water with 400 ppm chloride, 35 °C, 6 bar."',
            '"Pipe: ASTM A312 TP316/316L, seamless, NPS 2 Sch 10S, 48 m in 6 m lengths." That is about 190 kg.',
            '"Fittings: ASTM A403 WP316/316L, ASME B16.9, NPS 2 Sch 10S: 6 elbows 90° long radius, 2 equal tees."',
            '"Flanges: 8 weld neck, ASTM A182 F316/316L, ASME B16.5, NPS 2 Class 150, raised face, bore for Sch 10S."',
            '"Studs: 16 pieces 5/8 in, ASTM A193 B8M Class 2, with two 8M nuts each." Eight flanges make four joints with four bolts each.',
            '"EN 10204 3.1 certificates, molybdenum checked on every piece."'
          ],
          cta: { label: 'Send your 316 list', href: '/contact-us/' }
        },
        {
          h2: 'What Should You Check When 316 Goods Arrive?',
          bullets: [
            'Molybdenum between 2.00 and 3.00% on every certificate, and on the pieces that you test yourself.',
            'Carbon: at most 0.030% for F316L and WP316L, at most 0.035% for TP316L pipe.',
            'The heat number on the piece is also on the certificate.',
            'Look at the small parts first: nipples, plugs, thermowells and bolts. One 304 part is easy to miss there.',
            'Common mistake: 316 flanges with 304 bolts outdoors at the coast. The bolts rust first.'
          ]
        }
      ],
      faqs: []
    },
    faqs: [
      { q: 'Which 316 products does Sakshi Forge supply?', a: 'Pipe, flanges, butt-weld and forged fittings, bolts, round bar, coil and electropolished pipe and tube. You can send one list for all of them.' },
      { q: 'Is SS 316 marine grade?', a: 'It is often called that, and it suits salt air. Warm sea water, splash zones and gaps under gaskets can still attack it, so they need a higher alloy.' },
      { q: 'Why is 316L used for pharmaceutical pipe?', a: 'Its carbon is low, so welds keep their resistance, and its 2 to 3% molybdenum resists chlorides better than 304L. The smooth inside comes on top: ask for electropolishing with an Ra limit.' },
      { q: 'Is 316L weaker than 316?', a: 'A little. ASTM A182 asks for 485 against 515 MPa tensile and 170 against 205 MPa yield. Steel with 316/316L on the certificate meets both.' },
      { q: 'Can I use 316 and 304 in the same line?', a: 'You can weld them, but the line then resists only as much as 304. Use 304 for parts that the liquid does not touch.' },
      { q: 'What do you need to quote a 316 list?', a: 'The liquid with its chlorides and temperature, then for each line the product, standard, grade, size, schedule or class and quantity. We quote within 30 minutes of a complete enquiry, 24×7. Dispatch and transit are confirmed in writing with each quotation.' }
    ]
  },
  'duplex-2205-products': {
    slug: 'duplex-2205-products',
    title: 'Duplex 2205 Flanges, Fittings, Pipe & Bolts Supplier | Mumbai',
    h1: 'Duplex 2205 (S31803 / S32205) Flanges, Fittings, Pipe & Bolts',
    crumbs: [{ name: 'Products', url: '/products/' }, { name: 'Duplex 2205 Products', url: '/duplex-2205-products/' }],
    gradeCode: 'Duplex 2205',
    category: 'Duplex Stainless Steel',
    desc: 'Duplex 2205 is one steel with a different standard for every product. Sakshi Forge supplies it as pipe, flanges, fittings, bolts, bar and coil, with an EN 10204 3.1 certificate traced to the heat number. This page shows what to write for each product and how to order a complete line in one enquiry.',
    elementsHead: ['Property', 'S32205 (F60)', 'S31803 (F51)'],
    elements: [
      ['Carbon, max', '0.030%', '0.030%'],
      ['Chromium', '22.0–23.0%', '21.0–23.0%'],
      ['Nickel', '4.5–6.5%', '4.5–6.5%'],
      ['Molybdenum', '3.0–3.5%', '2.5–3.5%'],
      ['Nitrogen', '0.14–0.20%', '0.08–0.20%'],
      ['Tensile, min', '655 MPa', '620 MPa'],
      ['Yield, min', '450 MPa', '450 MPa'],
      ['Elongation, min', '25%', '25%'],
      ['Hardness, max', '290 HBW', '290 HBW']
    ],
    elementsNote: 'Limits for pipe in ASTM A790-24. F60 and F51 are the names of the same two steels as flanges in ASTM A182.',
    applications: [
      { title: 'Oil and Gas', desc: 'Flowlines, process piping and flanges. In sour gas only inside the limits of NACE MR0175.' },
      { title: 'Pulp and Paper', desc: 'Process lines in which chlorides and heat come together.' },
      { title: 'Brackish Water Coolers', desc: 'Exchanger tubes and connecting pipe for water with more chloride than 316L can take.' },
      { title: 'Chemical Plants', desc: 'Lines with chlorides where 316L pits or cracks, up to about 280 °C.' }
    ],
    guide: {
      updated: '2026-12-27',
      sources: [
        'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-2205/',
        'https://standards.iteh.ai/catalog/standards/astm/9c76769c-2f94-4140-b11b-b411a559b487/astm-a790-a790m-24',
        'https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24',
        'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/duplex/ati_2205_tds_en_v4.pdf'
      ],
      sections: [
        {
          h2: 'Which Standard Do You Write for Each 2205 Product?',
          paragraphs: [
            'The steel is the same, but every product form has its own ASTM standard. Pipe is A790, flanges are A182 and butt-weld fittings are A815. Write the standard and the UNS number in every line of the enquiry. The name "2205" alone leaves both open, and then two offers can mean different things.'
          ],
          table: {
            caption: 'Duplex 2205 by product. Standards from the Alleima SAF 2205 datasheet, bolting as on our fastener page',
            compact: true,
            head: ['Product', 'Write in the order', 'Page'],
            rows: [
              ['Pipe', 'ASTM A790, UNS S32205, seamless or welded', '[2205 pipe](/seamless-pipes/duplex-2205-seamless-pipe/)'],
              ['Exchanger tube', 'ASTM A789, UNS S32205, outside diameter and wall', '[2205 pipe](/seamless-pipes/duplex-2205-seamless-pipe/)'],
              ['Flanges', 'ASTM A182 F60 (S32205) or F51 (S31803), ASME B16.5', '[2205 flanges](/duplex-2205-f51-f60-flange/)'],
              ['Butt-weld fittings', 'ASTM A815, UNS S32205, ASME B16.9', '[2205 fittings](/duplex-pipe-fittings/)'],
              ['Forged fittings', 'ASTM A182 F60 or F51, ASME B16.11', '[Forged fittings](/asme-b16-11-forged-fittings/)'],
              ['Bolts and nuts', 'ASTM A1082, bar to A276 or A479', '[2205 fasteners](/duplex-2205-fasteners/)'],
              ['Round bar', 'ASTM A276 or A479, UNS S32205', '[Duplex bar](/duplex-steel-round-bar/)'],
              ['Sheet and coil', 'ASTM A240, UNS S32205', '[2205 coil](/stainless-steel-coil/#grades)'],
              ['Electropolished pipe', 'ASTM A790 or A789, and the Ra limit', '[Duplex EP pipe](/electropolished-pipes/duplex-electropolished-pipe/)']
            ]
          }
        },
        {
          h2: 'Does an F51 Flange Match S32205 Pipe?',
          paragraphs: [
            'It fits, but it may be the weaker part in chlorides. F51 is the flange name for S31803, which may contain less chromium, molybdenum and nitrogen. Worked out from the lowest permitted values, its pitting index is 30.5. For S32205, which is called F60 as a flange, it is 34.1.'
          ],
          bullets: [
            'Your pipe line says S32205: order the flanges as F60, or with F51 and F60 on one certificate.',
            'Fittings to A815 take the UNS number, so write S32205 there too.',
            'An old drawing says F51 and S31803 for everything: S32205 material fits it as well, because its limits lie inside the older ones.'
          ]
        },
        {
          h2: 'How Do You Order a Complete 2205 Line in One Enquiry?',
          paragraphs: [
            'Give every product its own line, and count the bolts from the joints. This example is a short process line in NPS 4. Pipe, flange bore and elbows all say Sch 10S, so the walls match at every weld.'
          ],
          bullets: [
            '"Pipe: ASTM A790 UNS S32205, seamless, NPS 4 Sch 10S (3.05 mm), 120 m in 6 m cut lengths (20 pieces), bevelled ends." That is about 1.0 tonne.',
            '"Flanges: 12 weld neck, ASTM A182 F60, ASME B16.5, NPS 4 Class 150, raised face, bore for Sch 10S."',
            '"Elbows: 16 pieces 90°, long radius, ASTM A815 UNS S32205, ASME B16.9, NPS 4 Sch 10S."',
            '"Stud bolts: 48 pieces 5/8 in with two nuts each, UNS S32205 to ASTM A1082." Twelve flanges make six joints, and a joint in this size and class has eight bolts.',
            '"For all lines: EN 10204 3.1 certificate, PMI, medium ___, chlorides ___ ppm, temperature ___ °C."'
          ],
          cta: { label: 'Send your 2205 list', href: '/contact-us/' }
        },
        {
          h2: 'What Should You Check When a Mixed 2205 Delivery Arrives?',
          bullets: [
            'Magnet: it holds on every duplex piece. Where it does not hold, the piece is austenitic, for example 316L.',
            'Certificate: the UNS number and a heat number that you also find on the piece. A line that says only "2205" is not enough.',
            'Nitrogen of 0.14% or more on every S32205 certificate.',
            'Analyser: molybdenum of 3.0 to 3.5%. 2304 has 0.60% at most, and chromium near 25% means super duplex.',
            'Mistake: closing a gap in the delivery with one 316L elbow. That elbow pits or cracks first.'
          ]
        },
        {
          h2: 'Up to Which Temperature Can You Use 2205?',
          paragraphs: [
            'Keep long service below 280 °C. That is the limit of the pipe maker Alleima, because the steel loses toughness above it. The ASME pressure vessel code goes up to 316 °C. That is a design limit and no promise that the steel stays tough for years.'
          ],
          bullets: [
            'Hotter lines need an austenitic steel, for example [SS 321 pipe](/seamless-pipes/ss-321-seamless-pipe/).',
            'Hot water with only a little chloride: [duplex 2304 pipe](/seamless-pipes/duplex-2304-seamless-pipe/) also resists cracking there.',
            'Seawater or hot brine: go one step up to [super duplex products](/super-duplex-2507-products/).'
          ]
        }
      ],
      faqs: []
    },
    faqs: [
      { q: 'How much stronger is duplex 2205 than 316L?', a: 'ASTM A790 asks for a yield strength of at least 450 MPa in 2205 pipe. For 316L pipe, ASTM A312 asks for 170 MPa. So 2205 is more than two and a half times as strong.' },
      { q: 'Which duplex 2205 products does Sakshi Forge supply?', a: 'Pipe, flanges, butt-weld and forged fittings, fasteners, round bar, coil and electropolished pipe. You can send one list for all of them.' },
      { q: 'Is 1.4462 the same steel as duplex 2205?', a: 'Yes. EN 1.4462 is its European number. It covers both S31803 and S32205, so add the UNS number if you need the tighter grade.' },
      { q: 'Can one certificate cover a complete 2205 order?', a: 'No. Every heat has its own EN 10204 3.1 certificate, so pipe, flanges and fittings come with separate ones. If you want a list that links each item to its heat number, say so in the enquiry.' },
      { q: 'What do you need to quote a duplex 2205 list?', a: 'For each line the product, standard, UNS number, size, schedule or class and quantity, plus the medium, its chlorides and the temperature. We quote within 30 minutes of a complete enquiry, 24×7. Dispatch and transit are confirmed in writing with each quotation.' }
    ]
  },
  'super-duplex-2507-products': {
    slug: 'super-duplex-2507-products',
    title: 'Super Duplex 2507 & S32760 Flanges, Fittings, Pipe | Mumbai',
    h1: 'Super Duplex 2507 (S32750) and S32760 Flanges, Fittings, Pipe & Bolts',
    crumbs: [{ name: 'Products', url: '/products/' }, { name: 'Super Duplex 2507 Products', url: '/super-duplex-2507-products/' }],
    gradeCode: 'Super Duplex S32750 / S32760',
    category: 'Super Duplex Stainless Steel',
    desc: 'Super duplex is bought under two UNS numbers, S32750 (2507) and S32760, and the names change again with the product. Sakshi Forge supplies pipe, flanges, fittings, bolts and bar with an EN 10204 3.1 certificate traced to the heat number. This page helps you keep the two steels apart in one order.',
    elementsHead: ['Property', '2507, S32750 (F53)', 'S32760 (F55)'],
    elements: [
      ['Carbon, max', '0.030%', '0.030%'],
      ['Chromium', '24.0–26.0%', '24.0–26.0%'],
      ['Nickel', '6.0–8.0%', '6.0–8.0%'],
      ['Molybdenum', '3.0–5.0%', '3.0–4.0%'],
      ['Nitrogen', '0.24–0.32%', '0.20–0.30%'],
      ['Copper', '0.50% max', '0.50–1.00%'],
      ['Tungsten', 'No limit given', '0.50–1.00%'],
      ['Tensile, min', '800 MPa', '750 MPa'],
      ['Yield, min', '550 MPa', '550 MPa'],
      ['Elongation, min', '15%', '25%'],
      ['Hardness, max', '300 HBW', '310 HBW']
    ],
    elementsNote: 'Limits for pipe in ASTM A790-24. F53 and F55 are the names of the same two steels as flanges in ASTM A182.',
    applications: [
      { title: 'Desalination', desc: 'Seawater pipe, flanges and pressure vessels for reverse osmosis.' },
      { title: 'Offshore', desc: 'Seawater handling, firewater and process lines.' },
      { title: 'Refineries and Chemical Plants', desc: 'Coolers and lines with seawater or chlorinated water.' },
      { title: 'Brine and Geothermal', desc: 'Lines for hot brine and for salt evaporation.' }
    ],
    guide: {
      updated: '2026-12-27',
      sources: [
        'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-2507/',
        'https://standards.iteh.ai/catalog/standards/astm/9c76769c-2f94-4140-b11b-b411a559b487/astm-a790-a790m-24',
        'https://www.rolledalloys.com/products/duplex-stainless/zeron-100/',
        'https://www.rolledalloys.com/wp-content/uploads/2022/07/ZERON-100-V-S-2507_AC_rolled-alloys.pdf',
        'https://www.outokumpu.com/en/products/product-ranges/forta'
      ],
      sections: [
        {
          h2: 'F53, F55, S32750, S32760: Which Name Goes on Which Product?',
          paragraphs: [
            'There are two steels behind these four names. S32750 is 2507, and as a flange it is called F53. S32760 is called F55 as a flange. Pipe, fittings and bar use the UNS number itself. Pick one column of the table and stay in it for the whole line.'
          ],
          table: {
            caption: 'The two super duplex steels by product. Standards from the Alleima SAF 2507 datasheet and the Rolled Alloys ZERON 100 product page',
            compact: true,
            head: ['Product', '2507 (S32750)', 'S32760'],
            rows: [
              ['Pipe', '[ASTM A790 S32750](/seamless-pipes/super-duplex-2507-seamless-pipe/)', '[ASTM A790 S32760](/seamless-pipes/super-duplex-s32760-seamless-pipe/)'],
              ['Exchanger tube', 'ASTM A789 S32750', 'ASTM A789 S32760'],
              ['Flanges', '[ASTM A182 F53](/duplex-2507-f53-f55-flange/)', '[ASTM A182 F55](/flanges/super-duplex-s32760-flange/)'],
              ['Butt-weld fittings', 'ASTM A815 S32750', 'ASTM A815 S32760'],
              ['Round bar', 'ASTM A479 S32750', 'ASTM A479 S32760'],
              ['Bolts and nuts', '[S32750 fasteners](/super-duplex-s32760-fasteners/#s32750)', '[S32760 fasteners](/super-duplex-s32760-fasteners/)'],
              ['Sheet and coil', '[ASTM A240 S32750](/stainless-steel-coil/#grades)', 'ASTM A240 S32760'],
              ['EN number', '1.4410', '1.4501']
            ]
          }
        },
        {
          h2: 'Does a Pitting Index Above 41 Rule Out Pitting?',
          paragraphs: [
            'No. The index compares steels with each other, it does not promise a service life. ASTM A790 asks for at least 41 for both super duplex steels. Still, in a six-month test by Alleima with chlorinated seawater, 2507 tubes passed at a wall temperature of 50 °C and pitted at 70 °C.'
          ],
          bullets: [
            'Write the water temperature, the chlorine content and the hottest wall into the enquiry, not only "seawater".',
            'Gaps under gaskets and deposits are attacked first. Plan as few flanged joints as the line allows.',
            'For hot tube walls compare [hyper duplex S32707](/seamless-pipes/hyper-duplex-s32707-seamless-pipe/).'
          ]
        },
        {
          h2: 'Why Are Thick 2507 Forgings Weaker on Paper?',
          paragraphs: [
            'Because ASTM A182 and A479 permit a lower strength for 2507 in sections of about two inches (50 mm) and more. The comparison sheet of Rolled Alloys shows it for forgings: about 730 MPa tensile and 515 MPa yield strength in place of 800 and 550 MPa. S32760 keeps 750 and 550 MPa in every section. So check the thickness before a heavy flange, a valve body or a thick bar is calculated with 550 MPa.'
          ]
        },
        {
          h2: 'What Does a Complete Super Duplex Order Look Like?',
          paragraphs: [
            'One list, one steel, and the same tests on every product. This example is a seawater line in NPS 6.'
          ],
          bullets: [
            '"Pipe: ASTM A790 UNS S32750, seamless, NPS 6 Sch 10S (3.40 mm), 90 m in 6 m cut lengths (15 pieces), bevelled ends." That is about 1.2 tonnes.',
            '"Flanges: 8 weld neck, ASTM A182 F53, ASME B16.5, NPS 6 Class 150, raised face, bore for Sch 10S."',
            '"Elbows: 10 pieces 90°, long radius, ASTM A815 UNS S32750, ASME B16.9, NPS 6 Sch 10S."',
            '"Stud bolts: 32 pieces 3/4 in with two nuts each, super duplex S32750." Eight flanges make four joints with eight bolts each.',
            '"For all lines: ASTM G48 Method A at 50 °C and ferrite count per heat, EN 10204 3.1 certificate, PMI."',
            'Ask for these tests on flanges and elbows too. Thick parts cool more slowly than thin pipe, and slow cooling is what lets brittle phases form.'
          ],
          cta: { label: 'Send your super duplex list', href: '/contact-us/' }
        },
        {
          h2: 'How Do You Tell the Two Steels Apart on Arrival?',
          bullets: [
            'Analyser: S32760 shows 0.50 to 1.00% of both copper and tungsten. 2507 has 0.50% copper at most, and ASTM A790 names no tungsten for it.',
            'Marking: F53 belongs to S32750 and F55 to S32760. "F53/F55" on one flange needs an explanation.',
            'Index: work it out from the certificate. For S32760 half of the tungsten counts like molybdenum.',
            'A magnet does not help here. It holds on both steels, and on [2205](/duplex-2205-products/) as well.',
            'Mistake: filling a gap with 2205. It looks the same, but its pitting index is about 35.'
          ]
        }
      ],
      faqs: []
    },
    faqs: [
      { q: 'What is the PREN rating of super duplex 2507?', a: 'ASTM A790 asks for at least 41, worked out as Cr + 3.3 × Mo + 16 × N. Outokumpu gives 43 as a typical value. A high index lowers the risk of pitting, but hot chlorinated seawater can still pit the steel.' },
      { q: 'Can F55 flanges go on 2507 pipe?', a: 'Only with the approval of whoever wrote the piping class. The two steels share P-number 10H, Group 1, in ASME Section IX and can be welded to each other. But their names, certificates and design stresses differ.' },
      { q: 'How much stronger is super duplex than duplex 2205?', a: 'The minimum yield strength of super duplex pipe is 550 MPa, against 450 MPa for 2205. Both values are from ASTM A790, and the difference is 22%.' },
      { q: 'Which super duplex products does Sakshi Forge supply?', a: 'Pipe and tube, flanges, butt-weld fittings, fasteners, round bar and coil. You can send one list for all of them.' },
      { q: 'What do you need to quote a super duplex list?', a: 'For each line the product, UNS number, size, schedule or class and quantity, plus the tests, the medium, its temperature and the chlorine. We quote within 30 minutes of a complete enquiry, 24×7. Dispatch and transit are confirmed in writing with each quotation.' }
    ]
  },
  'inconel-625-flanges': {
    slug: 'inconel-625-flanges',
    title: 'Inconel 625 Flanges Supplier in Mumbai | ASTM B564 N06625',
    h1: 'Inconel 625 Flanges Manufacturer & Supplier in Mumbai (ASTM B564, UNS N06625)',
    crumbs: [{ name: 'Flanges', url: '/flanges/' }, { name: 'Inconel 625 Flanges', url: '/inconel-625-flanges/' }],
    gradeCode: 'Inconel 625 / UNS N06625 / 2.4856',
    category: 'Nickel-Chromium-Molybdenum Alloy',
    desc: 'Sakshi Forge, Mumbai, supplies Inconel 625 flanges forged to ASTM B564 (UNS N06625, W.Nr. 2.4856) and made to ASME B16.5 dimensions, with an EN 10204 3.1 certificate traced to heat number and a PMI check on every piece. Send your list and we quote within 30 minutes.',
    // one alloy: one element per row fits a phone, the six-column grade table does not
    elements: [
      ['Nickel (Ni)', '58.0 min'],
      ['Chromium (Cr)', '20.0–23.0'],
      ['Molybdenum (Mo)', '8.0–10.0'],
      ['Niobium + tantalum', '3.15–4.15'],
      ['Iron (Fe)', '5.0 max'],
      ['Titanium (Ti)', '0.40 max'],
      ['Aluminium (Al)', '0.40 max'],
      ['Carbon (C)', '0.10 max'],
    ],
    applications: [
      {
        title: 'Seawater and Offshore Piping',
        desc: 'Lines where chlorides pit stainless steel and outrun duplex, such as seawater cooling and offshore utility systems.',
      },
      {
        title: 'Chemical Process Lines',
        desc: 'Acid and mixed-chemical service where molybdenum and nickel give resistance that stainless steel cannot.',
      },
      {
        title: 'Flue Gas Desulphurisation',
        desc: 'Scrubber and duct connections exposed to hot, acidic condensate.',
      },
      {
        title: 'High-Temperature Ducting',
        desc: 'Exhaust and hot-gas lines that need oxidation resistance and strength without age hardening.',
      },
    ],
    faqs: [
      {
        q: 'Who supplies Inconel 625 flanges in Mumbai?',
        a: 'Sakshi Forge, Kumbharwada, Mumbai, supplies Inconel 625 flanges to ASTM B564 (UNS N06625) in ASME B16.5 types such as weld neck, slip-on, blind and socket weld. Send the type, NPS, class, facing and quantity, and we quote within 30 minutes, 24×7.',
      },
      {
        q: 'Which ASTM specification covers Inconel 625 flanges?',
        a: 'ASTM B564 (ASME SB564), the specification for nickel alloy forgings, with UNS N06625 as the alloy. The dimensions follow ASME B16.5 for NPS 1/2 to 24.',
      },
      {
        q: 'What is the difference between Grade 1 and Grade 2 Inconel 625?',
        a: 'Grade 1 is annealed and is the usual choice for service up to about 593 °C (1,100 °F). Grade 2 is solution annealed and is used above that, where creep and rupture strength matter. If the order names no grade, ASTM B564 gives you Grade 1.',
      },
      {
        q: 'Which ASME B16.5 pressure group does UNS N06625 belong to?',
        a: 'Group 3.8, both as an ASTM B564 forging and as ASTM B443 plate. Hastelloy C-276 and Incoloy 825 share that group. The pressure itself depends on the class and the design temperature.',
      },
      {
        q: 'Is Inconel 625 the same as alloy 625 or 2.4856?',
        a: 'Yes. Inconel is a trade name; the same alloy is sold as alloy 625, UNS N06625 and W.Nr. 2.4856. The certificate names the UNS number and the specification, so check those rather than the trade name.',
      },
      {
        q: 'What documents come with Inconel 625 flanges?',
        a: 'An EN 10204 3.1 certificate traced to heat number, with chemical analysis from a NABL-accredited laboratory, and a PMI check on every piece to confirm the alloy.',
      },
    ],
    guide: {
      updated: '2026-12-26',
      sources: [
        'https://store.astm.org/b0564-25.html',
        'https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22',
        'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-625.pdf',
        'https://www.wermac.org/flanges/list_material_specifications_astm_asme.html',
      ],
      sections: [
        {
          h2: 'What Is the Pressure Rating of an Inconel 625 Flange?',
          paragraphs: [
            'It follows from the class, the design temperature and the material group. ASME B16.5 puts alloy 625 in Group 3.8, both the forging (ASTM B564) and the plate used for blind flanges (ASTM B443). So read your class in the Group 3.8 table, never in a stainless steel one.',
            '[Hastelloy C-276](/flanges/hastelloy-c276-flange/) and [Incoloy 825](/flanges/incoloy-825-flange/) are in the same group. If a line changes from one of them to 625, the class can stay. We read the group in a published list from an edition before 2020, so confirm it in the edition your contract names.',
          ],
        },
        {
          h2: 'Grade 1 or Grade 2: Choosing the Condition',
          paragraphs: [
            'ASTM B564 supplies alloy 625 forgings in two heat-treatment conditions. If the order names neither, you get Grade 1. So write the grade on the order when the line runs hot.',
          ],
          table: {
            caption: 'Inconel 625 (UNS N06625) flange grades. Normal use: ASTM B564. Last column: the highest temperature with an allowable stress in ASME Section VIII Division 1, from the Special Metals datasheet',
            compact: true,
            head: ['Grade', 'Normal use', 'ASME stress up to'],
            rows: [
              ['Grade 1, annealed', 'Up to 593 °C', '649 °C'],
              ['Grade 2, solution annealed', 'Above 593 °C', '871 °C'],
            ],
          },
          bullets: [
            'Grade 1 covers most corrosion duty. Grade 2 is for hot lines, where creep and rupture strength matter.',
            'The last column comes from the pressure vessel code. For a flange, also check at which temperature the Group 3.8 table of B16.5 ends.',
            'Long service at heat changes the metal. After 2,000 hours at 649 °C, Special Metals measured a yield strength of 872 MPa on annealed bar instead of 479 MPa, and an elongation of 30% instead of 54%. Expect an old hot flange to be harder and less ductile than a new one.',
          ],
        },
        {
          h2: 'Why 625 Instead of Stainless or Duplex',
          paragraphs: [
            'Alloy 625 is nickel-based, with about 21.5% chromium, 9% molybdenum and 3.6% niobium. Its PREN works out at about 51, against about 35 for [duplex 2205](/duplex-2205-f51-f60-flange/) and about 24 for 316L, so it holds out in chloride service that pits those grades.',
            'The high nickel content resists chloride stress corrosion cracking, and the molybdenum and niobium strengthen the alloy without an age-hardening treatment. Use 625 where stainless steel or duplex has failed or will not last.',
          ],
        },
        {
          h2: '625 or Another Nickel Alloy: Which One When?',
          bullets: [
            'Take 625 where chlorides pit stainless steel or duplex, or where the line is hot as well as corrosive.',
            'Take [Incoloy 825](/flanges/incoloy-825-flange/) for sulphuric or phosphoric acid with little chloride. It has about a third of the molybdenum of 625.',
            'Take [Hastelloy C-276](/flanges/hastelloy-c276-flange/) for hot acid that also carries chlorides, such as scrubber liquor. In the scrubber tests on that page 625 lost metal at the outlet and C-276 almost none. The [Hastelloy overview](/hastelloy-flanges/) compares the other grades.',
            'Take [Inconel 718](/flanges/inconel-718-flange/) only if the part itself must be much stronger. The B16.5 list we read has no group for it.',
            'Compare [Inconel 617](/flanges/inconel-617-flange/) for furnace heat above the limits in the table. It has no B16.5 group either.',
          ],
        },
        {
          h2: 'Practical Points Before You Order',
          bullets: [
            'Mating parts: pair the flanges with 625 pipe to ASTM B444 and fittings to ASTM B366, so the joint is not the weak point. Studs and nuts in the same alloy are on the [Inconel 625 fasteners](/inconel-625-fasteners/) page.',
            'Welding: weld with a matching nickel alloy filler such as ERNiCrMo-3 (AWS A5.14).',
            'Trade names: write UNS N06625 on the order; Inconel, alloy 625 and 2.4856 all mean the same alloy.',
            'Extra tests: if your specification asks for a corrosion test, an ultrasonic test or third-party inspection, name it in the RFQ so the quotation covers it.',
          ],
        },
        {
          h2: 'What to Send for an Inconel 625 Flange Quotation',
          paragraphs: [
            'Copy this line and change the figures: "24 weld neck flanges, NPS 4, ASME B16.5 Class 300, raised face, bore for Schedule 40S, ASTM B564 UNS N06625 Grade 1, EN 10204 3.1 certificate." It answers these points:',
          ],
          bullets: [
            'Type and NPS; class (150 to 2500) and facing (RF, FF or RTJ). The [flanges page](/flanges/) explains every type.',
            'Bore or pipe schedule for weld neck and socket weld flanges.',
            'Condition: Grade 1 (annealed) or Grade 2 (solution annealed).',
            'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, and every piece gets a PMI check.',
          ],
        },
        {
          h2: 'Checks on Arrival and Common Mistakes',
          bullets: [
            'Read molybdenum (8.0–10.0%) and niobium (3.15–4.15%, with tantalum) on the analyser. C-276 has 15–17% molybdenum, and 718 has 4.75–5.50% niobium.',
            'The certificate must name UNS N06625, ASTM B564 and the grade. An analyser cannot tell Grade 1 from Grade 2, because only the heat treatment differs.',
            'Mistake: "Inconel flange" with no number. 600, 601, 617, 625 and 718 are five different alloys.',
            'Mistake: no grade on the order for a line above 593 °C.',
            'Mistake: taking the pressure from a 316L table because the class number is the same.',
          ],
          cta: {
            label: 'Request an Inconel 625 flange quotation',
            href: '/contact-us/',
          },
        },
      ],
    },
  }
};

export const standardPages = {
  'asme-b16-11-forged-fittings': {
    slug: 'asme-b16-11-forged-fittings',
    title: 'ASME B16.11 Forged Pipe Fittings: Class 3000, 6000 & 9000',
    h1: 'ASME B16.11 Forged Pipe Fittings: Pressure Classes 2000 to 9000',
    standardCode: 'ASME B16.11',
    desc: 'Socket weld and NPT threaded forged fittings to ASME B16.11 in ASTM A182 F304, F304L, F316 and F316L: which class exists for which end, the pipe wall each class matches, and which standard covers unions, olets and bull plugs.',
    pressureClasses: [
      { class: 'Class 2000', desc: 'Threaded (NPT) fittings only. The lightest B16.11 class, for Sch 80 pipe walls.' },
      { class: 'Class 3000', desc: 'Made with both ends: socket weld (matches Sch 80 pipe) and threaded (matches Sch 160 pipe).' },
      { class: 'Class 6000', desc: 'Socket weld (matches Sch 160 pipe, up to NPS 2) and threaded (matches XXS pipe).' },
      { class: 'Class 9000', desc: 'Socket weld only, up to NPS 2, for XXS heavy-wall pipe.' }
    ],
    faqs: [
      { q: 'Which fittings does ASME B16.11 cover?', a: 'Forged 90° and 45° elbows, street elbows, tees, crosses, full and half couplings, caps, and threaded plugs and bushings, from NPS 1/8 to NPS 4 (DN 6 to DN 100). Unions are covered by MSS SP-83, swage nipples and bull plugs by MSS SP-95, and branch outlets (olets) by MSS SP-97.' },
      { q: 'Is a Class 3000 fitting rated for 3000 psi?', a: 'No. The class is a designation tied to the pipe wall the fitting matches, not a pressure in psi. The allowable pressure comes from the matching pipe, the material and the temperature under the piping code.' },
      { q: 'What is the difference between Class 3000 and Class 6000 fittings?', a: 'The wall they are made for. In socket weld ends Class 3000 matches Schedule 80 pipe and Class 6000 matches Schedule 160. In threaded ends Class 3000 matches Schedule 160 and Class 6000 matches XXS. A Class 6000 socket weld elbow also weighs about twice as much.' },
      { q: 'Which class do I need for Schedule 160 pipe?', a: 'Class 6000 for socket weld fittings, up to NPS 2, or Class 3000 for threaded fittings. Write the end type next to the class, because the number alone does not say which wall is meant.' },
      { q: 'Which grades do you supply B16.11 fittings in?', a: 'ASTM A182 F304, F304L, F316 and F316L. For any other grade, name it in the enquiry and we confirm in writing before quoting.' }
    ],
    guide: {
      updated: '2026-12-31',
      sources: [
        'https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html',
        'https://bonneyforge.com/assets/files/FSFU.pdf',
        'https://webstore.ansi.org/standards/mss/msssp832025',
        'https://webstore.ansi.org/standards/mss/msssp952024',
        'https://store.accuristech.com/mss/products/2932051',
      ],
      sections: [
        {
          h2: 'Which B16.11 Class Matches Which Pipe Wall?',
          id: 'class-and-schedule',
          paragraphs: [
            'Match the fitting class to the pipe schedule and to the end type, in that order. For Schedule 80 pipe use Class 3000 socket weld or Class 2000 threaded fittings. For Schedule 160 pipe use Class 6000 socket weld or Class 3000 threaded. For XXS pipe use Class 9000 socket weld or Class 6000 threaded.',
            'So "Class 3000" stands for two different walls. That is why an enquiry should always say SW 3000 or NPT 3000, never the number alone.',
          ],
          table: {
            caption: 'ASME B16.11 classes by end type, with the pipe wall each one is rated as (Engineering ToolBox; Bonney Forge catalogue)',
            head: ['Class', 'Socket weld (SW)', 'SW is rated as pipe', 'Threaded (NPT)', 'NPT is rated as pipe'],
            rows: [
              ['2000', 'Not made', '–', 'Yes', 'Sch 80 (XS)'],
              ['3000', 'Yes, NPS 1/8 to 4', 'Sch 80 (XS)', 'Yes', 'Sch 160'],
              ['6000', 'Yes, up to NPS 2', 'Sch 160', 'Yes', 'XXS'],
              ['9000', 'Yes, up to NPS 2', 'XXS', 'Not made', '–'],
            ],
          },
          bullets: [
            'Thinner pipe in the same fitting is fine. Bonney Forge states the rule for its own fittings: the nominal wall of the pipe must be less than or equal to the wall in the table.',
            'The other way round is the expensive mistake: a Class 3000 socket weld tee on a Schedule 160 line is the weakest part of that line.',
            'The walls in millimetres for every schedule are on the [pipe schedule chart](/pipe-schedule-chart/).',
          ],
        },
        {
          h2: 'Why Is the Class Not a Pressure in psi?',
          paragraphs: [
            'Supplier sheets often describe Class 3000 as "3000 psi". The standard does not work that way. A fitting is rated as if it were a piece of the straight pipe it matches, so its allowable pressure follows from that pipe wall, the A182 grade and the design temperature under ASME B31.3 or your plant code. Two Class 3000 elbows in F304 and F316L at different temperatures carry different ratings.',
          ],
        },
        {
          h2: 'When Is Class 6000 Worth It?',
          id: 'class-6000',
          paragraphs: [
            'Class 3000 socket weld is the usual choice for small-bore process and utility lines in Schedule 40 to 80 pipe. Step up to Class 6000 in three cases: the line list calls for Schedule 160, the design pressure at design temperature is more than Schedule 80 pipe may carry, or the designer wants extra wall as corrosion allowance.',
            'The step costs steel and space. The table shows one maker\'s 90° socket weld elbow in both classes.',
          ],
          table: {
            caption: '90° socket weld elbow, Class 3000 against Class 6000 (Bonney Forge catalogue, carbon steel A105; inches and pounds converted)',
            head: ['NPS', 'Centre to end, 3000', 'Centre to end, 6000', 'Weight, 3000', 'Weight, 6000'],
            rows: [
              ['1/2', '28.6 mm', '33.3 mm', '0.20 kg', '0.44 kg'],
              ['1', '38.1 mm', '44.5 mm', '0.48 kg', '1.06 kg'],
              ['1-1/2', '50.8 mm', '60.3 mm', '0.94 kg', '2.59 kg'],
              ['2', '60.3 mm', '63.5 mm', '1.53 kg', '2.91 kg'],
            ],
          },
          bullets: [
            'Because the centre-to-end length changes, a finished spool drawing for Class 3000 does not fit Class 6000 fittings. Decide the class before the spools are cut.',
          ],
        },
        {
          h2: 'Which Standard Covers Which Forged Fitting?',
          paragraphs: [
            'Not every small forged fitting is a B16.11 part. Naming the right standard on the purchase order avoids a quotation for the wrong item.',
          ],
          table: {
            caption: 'Forged fittings and the standard that governs each one',
            head: ['Fitting', 'Standard', 'Our page'],
            rows: [
              ['Elbows 90° and 45°, tees, crosses', 'ASME B16.11 (SW and NPT)', '[90° elbow](/forged-fittings/90-degree-elbow/), [equal tee](/forged-fittings/equal-tee/), [cross](/forged-fittings/cross/)'],
              ['Full and half couplings, caps', 'ASME B16.11 (SW and NPT)', '[Full coupling](/forged-fittings/full-coupling/), [half coupling](/forged-fittings/half-coupling/), [pipe cap](/forged-fittings/pipe-cap/)'],
              ['Street elbows, plugs, bushings', 'ASME B16.11 (threaded)', '[Street elbow](/forged-fittings/street-elbow/), [square head plug](/forged-fittings/square-head-plug/), [hex bushing](/forged-fittings/hex-bushing/)'],
              ['Unions', 'MSS SP-83, Class 3000 and 6000, SW and threaded', '[Union](/forged-fittings/union/)'],
              ['Swage nipples, bull plugs', 'MSS SP-95, NPS 1/8 to 12', '[Swage nipple](/forged-fittings/swage-nipple-concentric/), [bull plug](/forged-fittings/bull-plug/)'],
              ['Weldolet, sockolet, threadolet', 'MSS SP-97 branch outlets', '[Weldolet](/forged-fittings/weldolet/), [sockolet](/forged-fittings/sockolet/), [threadolet](/forged-fittings/threadolet/)'],
            ],
          },
        },
        {
          h2: 'Socket Weld or Threaded?',
          paragraphs: [
            'A socket weld joint is sealed by a fillet weld, so there is no thread to loosen or leak. It needs a qualified welder, a gap of about 1.6 mm under the pipe end before welding, and inspection of the weld; see [socket weld fittings](/forged-fittings/socket-weld-fittings/). Threaded joints are made with a wrench, so they suit areas where hot work is barred and lines that are taken apart; see [threaded fittings](/forged-fittings/threaded-fittings/).',
            'Neither belongs in product contact on hygienic pharma or food piping, where crevices are not allowed; those lines use [electropolished fittings](/electropolished-pipe-fittings/). The full side-by-side comparison is in [socket weld vs threaded fittings](/blog/socket-weld-vs-threaded-fittings/).',
          ],
        },
        {
          h2: 'Which A182 Grade Should the Fitting Be?',
          paragraphs: [
            'Stainless forged fittings are made to ASTM A182. Choose the grade of the pipe they join: F304L for welded 304L lines, F316L where chlorides or acids are present and the joint is welded, F304 or F316 for threaded, unwelded duty.',
          ],
        },
        {
          h2: 'What Should a B16.11 Enquiry Say?',
          paragraphs: [
            'A complete line reads: "90° elbow, NPS 1, SW Class 3000, ASME B16.11, ASTM A182 F316L, for Schedule 80S pipe, 200 pieces, EN 10204 3.1." Browse all types on the [forged fittings](/forged-fittings/) page. For larger lines, compare [buttweld and forged fittings](/blog/butt-weld-vs-forged-fittings-guide/).',
          ],
          bullets: [
            'Fitting type and size (NPS); both sizes for reducing tees, couplings and bushings.',
            'End type and class written together, such as SW 3000 or NPT 6000.',
            'The pipe schedule, so that class and wall can be checked against each other.',
            'A182 grade: F304, F304L, F316 or F316L.',
            'Quantity per item. Each lot ships with an EN 10204 3.1 certificate traced to heat number, and every piece is PMI tested.',
          ],
          cta: { label: 'Request a B16.11 fittings quotation', href: '/contact-us/' },
        },
      ],
    },
  },
  'asme-b16-5-flanges': {
    slug: 'asme-b16-5-flanges',
    title: 'ASME B16.5 Flanges Supplier Mumbai | Class 150 to 2500',
    h1: 'ASME B16.5 Flanges: What the Standard Covers and How to Order',
    standardCode: 'ASME B16.5 (NPS 1/2 to 24)',
    desc: 'Forged stainless flanges to ASME B16.5 in ASTM A182 F304, F304L, F316 and F316L: the classes and sizes the standard covers, the rating group of each flange steel, and what to put on the order.',
    pressureClasses: [
      { class: 'Class 150, 300, 400, 600, 900, 1500', desc: 'Flanges from NPS 1/2 to NPS 24.' },
      { class: 'Class 2500', desc: 'Flanges from NPS 1/2 to NPS 12 only.' },
      { class: 'Above NPS 24', desc: 'Not B16.5. Larger flanges are made to ASME B16.47, Series A or B.' }
    ],
    faqs: [
      { q: 'What size range does ASME B16.5 cover?', a: 'Flanges in Classes 150, 300, 400, 600, 900 and 1500 from NPS 1/2 to NPS 24, and Class 2500 from NPS 1/2 to NPS 12. Flanges above NPS 24 are made to ASME B16.47.' },
      { q: 'Is a Class 150 flange rated for 150 psi?', a: 'No. The class is a rating designation. The allowable pressure depends on the material group and the temperature. At ambient temperature a Class 150 flange in A182 F316 (Group 2.2) is rated 19.0 bar, and the same flange in F316L (Group 2.3) is rated 15.9 bar.' },
      { q: 'Which ASME B16.5 group is F316L in?', a: 'Group 2.3, together with F304L and F317L. F316 is in Group 2.2 and F304 in Group 2.1. The low-carbon group has the lower ratings, so do not read an F316L flange from the F316 table.' },
      { q: 'Can a B16.5 blind flange be made from plate?', a: 'Yes. B16.5 limits flanges to cast or forged material, but blind flanges and certain reducing flanges may also be made from plate. If your specification accepts a plate blind, say so in the enquiry; otherwise the blind is forged.' },
      { q: 'Which grades do you supply B16.5 flanges in?', a: 'Forged ASTM A182 F304, F304L, F316 and F316L, with nickel alloys to ASTM B564 on request. Every lot ships with an EN 10204 3.1 certificate traced to the heat number. For another grade, name it in the enquiry.' }
    ],
    guide: {
      updated: '2026-12-31',
      sources: [
        'https://www.asme.org/codes-standards/find-codes-standards/b16-5-pipe-flanges-flanged-fittings-nps-1-2-nps-24-metric-inch-standard',
        'https://www.wermac.org/flanges/list_material_specifications_astm_asme.html',
        'https://my.fike.com/phoenix/api/files/download/?did=6411',
        'https://www.wermac.org/flanges/flanges_pressure-temperature-ratings_astm_asme.html',
      ],
      sections: [
        {
          h2: 'What Does ASME B16.5 Cover?',
          paragraphs: [
            'ASME B16.5 sets the pressure-temperature ratings, materials, dimensions, tolerances, marking and testing of pipe flanges and flanged fittings. Requirements are given in metric and US customary units, but bolt and bolt-hole diameters are always in inches. The table sets out the coverage a buyer most often needs to check.',
          ],
          table: {
            caption: 'ASME B16.5 coverage by class and size',
            head: ['Item', 'Classes', 'Sizes'],
            rows: [
              ['Flanges', '150, 300, 400, 600, 900, 1500', 'NPS 1/2 to 24'],
              ['Flanges', '2500', 'NPS 1/2 to 12'],
              ['Flanged fittings', '150 and 300', 'NPS 1/2 to 24'],
              ['Flanges above NPS 24', 'Not in B16.5', '[ASME B16.47](/asme-b16-47-flange-dimensions/), Series A or B'],
            ],
          },
        },
        {
          h2: 'Which Rating Group Is Your Flange Steel In?',
          id: 'material-groups',
          paragraphs: [
            'B16.5 sorts flange steels into material groups, and each group has its own table of pressure against temperature. A change of steel inside one group keeps the class you have. A change to another group means the class must be checked again at your design temperature.',
          ],
          table: {
            caption: 'ASME B16.5 material groups of common flange forgings (list by Wermac, from an edition before 2020; check the group in the edition your order names)',
            head: ['Group', 'Forged grades', 'Our pages'],
            rows: [
              ['1.1', 'A105, A350 LF2', '[A105 flanges](/astm-a105-flanges/)'],
              ['1.9 and 1.10', 'F11 Class 2 (1.9), F22 Class 3 (1.10)', '[P11 and F11 flanges](/p11-flanges/)'],
              ['2.1', 'F304, F304H', '[304H flange](/flanges/ss-304h-flange/)'],
              ['2.2', 'F316, F316H, F317', '[316 flange](/316-stainless-steel-flange/), [317 flange](/flanges/ss-317-flange/)'],
              ['2.3', 'F304L, F316L, F317L', '[316L flange](/316l-stainless-steel-flange/)'],
              ['2.4 and 2.5', 'F321, F321H (2.4); F347, F347H (2.5)', '[321 flange](/321-stainless-steel-flange-1/), [347 flange](/347-stainless-steel-flange/), [347H flange](/347h-stainless-steel-flange/)'],
              ['2.8', 'F44 (254 SMO), F51 (2205), F53 (2507), F55 (S32760)', '[2205](/duplex-2205-f51-f60-flange/), [2507](/duplex-2507-f53-f55-flange/), [S32760](/flanges/super-duplex-s32760-flange/), [254 SMO](/flanges/254-smo-6mo-flange/)'],
              ['3.2 and 3.4', 'Nickel 200 (3.2), Monel 400 (3.4)', '[Nickel 200](/flanges/nickel-200-flange/), [Monel 400](/flanges/monel-400-flange/)'],
              ['3.5 and 3.6', 'Inconel 600 (3.5), Incoloy 800 (3.6)', '[Inconel 600](/flanges/inconel-600-flange/), [Incoloy 800](/flanges/incoloy-800-flange/)'],
              ['3.7', 'Hastelloy B-2 and B-3', '[B-2](/flanges/hastelloy-b2-flange/), [B-3](/flanges/hastelloy-b3-flange/)'],
              ['3.8', 'Hastelloy C-276, C-22 and C-2000, Inconel 625, Incoloy 825', '[Hastelloy flanges](/hastelloy-flanges/), [Inconel 625](/inconel-625-flanges/), [Incoloy 825](/flanges/incoloy-825-flange/)'],
              ['3.11 and 3.15', '904L (3.11), Incoloy 800H (3.15)', '[904L flange](/904l-stainless-steel-flange/), [Incoloy 800H](/flanges/incoloy-800h-flange/)'],
            ],
          },
          bullets: [
            'Example: 2205 and 2507 share Group 2.8, so the flange class stays the same when a line moves from one to the other.',
            'Example: 800 and 800H look alike on a drawing but sit in different groups, 3.6 and 3.15.',
          ],
        },
        {
          h2: 'Does a Class 150 Flange Carry the Same Pressure in F316 and F316L?',
          paragraphs: [
            'No. A B16.5 class is not a pressure. The allowable pressure is read from the table for the material group at the design temperature, and the L grades have the lower table. At ambient temperature a Class 150 flange is rated 19.0 bar in F316 and 15.9 bar in F316L; in Class 300 the figures are 49.6 and 41.4 bar.',
            'So swapping F316 for F316L on a drawing can push a line up one class, which changes the bolt circle, bolts and gasket. The full tables by temperature are on the [316 flange](/316-stainless-steel-flange/) and [316L flange](/316l-stainless-steel-flange/) pages.',
          ],
        },
        {
          h2: 'Must a B16.5 Flange Be Forged?',
          paragraphs: [
            'B16.5 flanges must be cast or forged. Blind flanges and certain reducing flanges are the exception and may also be cut from plate. For stainless steel that means forged ASTM A182 grades for every type, with ASTM A240 plate accepted for a [blind flange](/flanges/blind-flanges/) only where the project specification allows it.',
          ],
        },
        {
          h2: 'Which Flange Types and Facings Belong to B16.5?',
          paragraphs: [
            'The standard gives dimensions for the common flange types. Each page explains how that type joins the pipe and what extra detail its order needs: [weld neck](/flanges/weld-neck-flanges/), [slip-on](/flanges/slip-on-flanges/), [blind](/flanges/blind-flanges/), [socket weld](/flanges/socket-weld-flanges/), [threaded](/flanges/threaded-flanges/) and [lap joint flanges](/flanges/lap-joint-flanges/).',
            'Raised face, ring-type joint and flat face are compared, with face heights and finish, on the [stainless steel flanges](/stainless-steel-flanges/) page. Outside diameter, bolt circle and holes for Class 150 to 2500 are on the [flange dimension chart](/flange-dimension-chart/), weights on the [flange weight chart](/flange-weight-chart/) and bolt sizes on the [flange bolt chart](/flange-bolt-chart/).',
          ],
        },
        {
          h2: 'What Should a B16.5 Flange Enquiry Say?',
          paragraphs: [
            'A complete line reads: "Weld neck flange, NPS 4, Class 300, raised face, bore for Schedule 40S, ASME B16.5, ASTM A182 F316L, 60 pieces, EN 10204 3.1." For the ten flange types and where each fits, read the [industrial flanges guide](/blog/industrial-flanges-guide-types-faces-classes/).',
          ],
          bullets: [
            'Flange type and NPS, with the pipe schedule for weld neck and socket weld bores.',
            'Class and facing, for example Class 300 raised face or ring-type joint.',
            'Grade: ASTM A182 F304, F304L, F316 or F316L, or the nickel alloy to ASTM B564.',
            'Material form if a plate blind is acceptable.',
            'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, and every piece is PMI tested.',
          ],
          cta: { label: 'Request a B16.5 flange quotation', href: '/contact-us/' },
        },
      ],
    },
  },
  'astm-a105-flanges': {
    slug: 'astm-a105-flanges',
    title: 'ASTM A105 Flanges Supplier India | Carbon Steel, A105N',
    h1: 'ASTM A105 Carbon Steel Flanges',
    crumbs: [{ name: 'Flanges', url: '/flanges/' }, { name: 'ASTM A105 Flanges', url: '/astm-a105-flanges/' }],
    standardCode: 'ASTM A105',
    desc: 'A105 is the usual forged carbon steel for pipe flanges. It is strong and can be welded, but it rusts. Sakshi Forge, Mumbai, supplies ASTM A105 flanges to ASME B16.5 with an EN 10204 3.1 certificate traced to the heat number. This page shows what pressure each class takes, when A105 must be normalised and when you need another steel.',
    pressureClasses: [
      { class: 'Class 150 and 300', desc: 'ASTM A105 does not ask for heat treatment here. Write "normalised" if your specification wants it.' },
      { class: 'Above Class 300', desc: 'Heat treatment is compulsory: annealed, normalised, normalised and tempered, or quenched and tempered.' },
      { class: 'Sizes', desc: 'ASME B16.5 covers NPS 1/2 to 24, and Class 2500 up to NPS 12. Larger flanges follow ASME B16.47.' }
    ],
    guide: {
      updated: '2026-12-30',
      sources: [
        'https://standards.iteh.ai/catalog/standards/astm/2f4c1e51-777d-4e48-a566-599537ce82ec/astm-a105-a105m-24',
        'https://www.wermac.org/flanges/flanges_pressure-temperature-ratings_astm_asme.html',
        'https://www.wermac.org/flanges/astm_a105.html',
        'https://www.wermac.org/bolts/bolts_stud-bolts_for-flanged-connections.html'
      ],
      sections: [
        {
          h2: 'What Pressure Can an A105 Flange Take?',
          paragraphs: [
            'A105 stands in Group 1.1 of ASME B16.5. Up to 38 °C a Class 150 flange in A105 is rated for 19.6 bar, the same flange in 316L for 15.9 bar. In Class 150 this lead is gone at 325 °C. In Class 300 and above A105 stays ahead up to 425 °C.'
          ],
          table: {
            caption: 'Highest working pressure in bar to ASME B16.5, listed by Wermac',
            compact: true,
            head: ['Temperature', 'A105, Class 150', 'A105, Class 300', 'A105, Class 600', '316L, Class 150', '316L, Class 300'],
            rows: [
              ['−29 to 38 °C', '19.6', '51.1', '102.1', '15.9', '41.4'],
              ['100 °C', '17.7', '46.6', '93.2', '13.3', '34.8'],
              ['200 °C', '13.8', '43.8', '87.6', '11.2', '29.2'],
              ['300 °C', '10.2', '39.8', '79.6', '10.0', '26.1'],
              ['400 °C', '6.5', '34.7', '69.4', '6.5', '24.3'],
              ['425 °C', '5.5', '28.8', '57.5', '5.5', '23.9']
            ]
          },
          bullets: [
            'Example: 12 bar at 250 °C. A105 in Class 150 is rated for 12.1 bar there and just fits. 316L gets 10.5 bar and must go to Class 300.',
            'ASME B16.5 does not recommend long service above 425 °C. Over time the carbide in the steel can turn into graphite.'
          ]
        },
        {
          h2: 'A105 or A105N: Do You Need Normalised Flanges?',
          paragraphs: [
            'A105N is not a grade in the standard. It is the everyday name for A105 that has been normalised, which means heated again after forging and cooled in air. ASTM A105 asks for a heat treatment only in these cases:'
          ],
          bullets: [
            'Flanges above Class 300.',
            'Special flanges for more pressure than Class 300 allows, or with unknown pressure or temperature.',
            'Fittings and valves over NPS 4 and above Class 300.',
            'All other parts may stay as forged. If you want normalised steel in Class 150 or 300 too, write it in the order.'
          ]
        },
        {
          h2: 'What Must the A105 Certificate Show?',
          table: {
            caption: 'Limits of ASTM A105/A105M-24',
            compact: true,
            head: ['Item', 'Limit'],
            rows: [
              ['Carbon', '0.35% max'],
              ['Manganese', '0.60–1.05%'],
              ['Silicon', '0.10–0.35%'],
              ['Phosphorus', '0.035% max'],
              ['Sulphur', '0.040% max'],
              ['Copper, nickel, chromium, molybdenum and vanadium together', '1.00% max'],
              ['Tensile strength', '485 MPa min'],
              ['Yield strength', '250 MPa min'],
              ['Elongation, round test piece', '22% min'],
              ['Hardness', '197 HBW max']
            ]
          },
          bullets: [
            'More manganese is allowed when carbon is low: 0.06% more for each 0.01% less carbon, up to 1.65%.',
            'If your welding procedure sets a limit for the carbon equivalent, ask for that figure on the certificate.'
          ]
        },
        {
          h2: 'When Is A105 the Wrong Steel?',
          table: {
            caption: 'What to order instead of A105',
            head: ['Your line', 'Order', 'Reason'],
            rows: [
              ['Colder than −29 °C', 'ASTM A350 LF2', 'Forged steel for cold service with an impact test. Same pressure group as A105'],
              ['Long service above 425 °C', '[ASTM A182 F11](/p11-flanges/)', 'Chromium-molybdenum steel for hot steam'],
              ['The liquid must stay free of rust', '[304L](/ss-304-pipe-fittings-flanges/) or [316L](/316l-stainless-steel-flange/)', 'Stainless steel'],
              ['Pipe in stainless steel or nickel alloy', '[Loose flange](/flanges/lap-joint-flanges/) in A105 on a stub end', 'The carbon steel does not touch the liquid'],
              ['Larger than NPS 24', 'A105 to [ASME B16.47](/asme-b16-47-flange-dimensions/), Series A or B', 'ASME B16.5 ends at NPS 24']
            ]
          }
        },
        {
          h2: 'How Do You Order A105 Flanges?',
          paragraphs: [
            'Give type, material, standard, size, class, facing and bore. For carbon steel add the heat treatment and the rust protection. Two examples:'
          ],
          bullets: [
            '"36 weld neck flanges, ASTM A105 normalised, ASME B16.5, NPS 6 Class 300, raised face, bore for Sch 40, oiled, EN 10204 3.1 certificate."',
            '"20 slip-on flanges, ASTM A105, ASME B16.5, NPS 4 Class 150, raised face, painted, gasket face without paint, EN 10204 3.1 certificate."',
            'Weights for transport are in the [flange weight chart](/flange-weight-chart/), studs and nuts in the [flange bolt chart](/flange-bolt-chart/).'
          ],
          cta: { label: 'Request an A105 flange quotation', href: '/contact-us/' }
        },
        {
          h2: 'What Should You Check on Arrival?',
          bullets: [
            'Stamp: maker, A105, size, class and heat number. The heat number must also be on the certificate.',
            'Heat treatment on the certificate for every flange above Class 300, and for all flanges that you ordered normalised.',
            'Hardness 197 HBW or less.',
            'Gasket face without rust pits, dents and paint.',
            'Common mistake: A105 in a line that runs below −29 °C in winter or when gas expands. Read the lowest temperature, not only the highest.'
          ]
        }
      ],
      faqs: []
    },
    faqs: [
      { q: 'What is ASTM A105?', a: 'A standard for forged carbon steel parts in pressure pipework: flanges, fittings and valves. The steel must have at least 485 MPa tensile and 250 MPa yield strength.' },
      { q: 'Is A105 the same as SA-105?', a: 'SA-105 is the version of the specification in the ASME Boiler and Pressure Vessel Code. If your boiler or vessel is built to that code, write SA-105 in the order.' },
      { q: 'What is the temperature range of A105 flanges?', a: 'From −29 °C to 425 °C. Long service above that is not recommended.' },
      { q: 'What is the difference between A105 and A350 LF2?', a: 'LF2 is made for cold lines and must pass an impact test. In ASME B16.5 both stand in Group 1.1, so they take the same pressure.' },
      { q: 'Do A105 flanges rust?', a: 'Yes. A105 holds 0.30% chromium at most, so it has no protection of its own. Order the flanges oiled, painted or galvanised and store them dry.' },
      { q: 'What do you need for a quotation?', a: 'Type, size, class, facing, bore or schedule, heat treatment, surface protection and quantity. We quote within 30 minutes of a complete enquiry, 24×7.' }
    ]
  },
  'astm-a270-sanitary-tube': {
    slug: 'astm-a270-sanitary-tube',
    title: 'ASTM A270 Sanitary Tubes | EP & BA Finish | Sakshi Forge',
    h1: 'ASTM A270 Seamless & Welded Sanitary Stainless Steel Tubing',
    standardCode: 'ASTM A270 / DIN 11850 / 3A',
    desc: 'Electropolished (EP) and bright annealed (BA) sanitary tubing for pharmaceutical, biotechnology, dairy, and food processing applications. Mechanical Ra <= 0.4 um finish.',
    pressureClasses: [
      { class: 'Sanitary Finish Grades', desc: 'Ra <= 0.4 um electropolished finish, 100% eddy current tested.' }
    ],
    faqs: [
      { q: 'What surface roughness options exist for ASTM A270 tubes?', a: 'Sakshi Forge provides mechanically polished (Ra <= 0.6 um) and electro-polished (Ra <= 0.4 um / 15 micro-inch) finishes.' }
    ]
  }
};
