// Master data for SEO workbook new pages (Grades, Standards, Export, Tools)

export const gradePages = {
  'ss-304-pipe-fittings-flanges': {
    slug: 'ss-304-pipe-fittings-flanges',
    title: 'SS 304/304L Pipes, Fittings & Flanges | Sakshi Forge',
    h1: 'Stainless Steel 304 / 304L Products (Flanges, Fittings & Pipes)',
    gradeCode: 'SS 304 / 304L (UNS S30400 / S30403)',
    category: 'Austenitic Stainless Steel',
    desc: 'ISO 9001:2015 certified manufacturer of SS 304 and 304L forged flanges, ASME B16.11 fittings, and ASTM A312 pipes. Complete chemistry, pressure-temperature ratings, and EN 10204 3.1 MTC.',
    chemistryTable: [
      { grade: 'SS 304 (UNS S30400)', c: '0.08 max', cr: '18.0 - 20.0', ni: '8.0 - 10.5', mo: '-', other: 'Si 0.75, Mn 2.0, P 0.045, S 0.03' },
      { grade: 'SS 304L (UNS S30403)', c: '0.03 max', cr: '18.0 - 20.0', ni: '8.0 - 12.0', mo: '-', other: 'Low Carbon for Carbide Weld Protection' }
    ],
    mechanicalTable: [
      { property: 'SS 304 Annealed', tensile: '515 min', yield: '205 min', elongation: '40% min', hardness: '201 HB max' },
      { property: 'SS 304L Annealed', tensile: '485 min', yield: '170 min', elongation: '40% min', hardness: '201 HB max' }
    ],
    applications: [
      { title: 'Food & Dairy Processing', desc: 'Hygienic WFI piping and tank flanges resistant to organic acids and sanitizing agents.' },
      { title: 'Chemical & Petrochemical', desc: 'Low-to-medium temperature nitric acid and general chemical transport.' },
      { title: 'Architectural & Heavy Engineering', desc: 'Structural forging rings, pressure vessel nozzles, and high-strength industrial flanges.' }
    ],
    faqs: [
      { q: 'What is the difference between SS 304 and SS 304L?', a: 'SS 304L has a lower carbon content (<=0.03%) which prevents intergranular chromium carbide precipitation during welding, making 304L superior for heavy welded flange assemblies.' },
      { q: 'What pressure classes do Sakshi Forge SS 304 flanges handle?', a: 'We manufacture ASME B16.5 SS 304 flanges in Class 150, 300, 600, 900, 1500, and 2500.' },
      { q: 'Do SS 304 products come with MTC?', a: 'Yes, every batch is supplied with an EN 10204 3.1 Mill Test Certificate including PMI chemistry reports and heat number traceability.' }
    ]
  },
  'ss-316-316l-pipe-fittings-flanges': {
    slug: 'ss-316-316l-pipe-fittings-flanges',
    title: 'SS 316/316L Pipes, Fittings & Flanges | Sakshi Forge',
    h1: 'Stainless Steel 316 / 316L Products (Marine & EP Grade)',
    gradeCode: 'SS 316 / 316L (UNS S31600 / S31603)',
    category: 'Austenitic Marine Stainless Steel',
    desc: 'High molybdenum austenitic steel flanges, fittings, and electropolished sanitary tubes. Superior chloride pitting resistance for marine, chemical, and pharmaceutical systems.',
    chemistryTable: [
      { grade: 'SS 316 (UNS S31600)', c: '0.08 max', cr: '16.0 - 18.0', ni: '10.0 - 14.0', mo: '2.0 - 3.0', other: 'Si 0.75, Mn 2.0' },
      { grade: 'SS 316L (UNS S31603)', c: '0.03 max', cr: '16.0 - 18.0', ni: '10.0 - 14.0', mo: '2.0 - 3.0', other: 'Low Carbon Marine Grade' }
    ],
    mechanicalTable: [
      { property: 'SS 316 Annealed', tensile: '515 min', yield: '205 min', elongation: '40% min', hardness: '217 HB max' },
      { property: 'SS 316L Annealed', tensile: '485 min', yield: '170 min', elongation: '40% min', hardness: '217 HB max' }
    ],
    applications: [
      { title: 'Pharmaceutical Cleanrooms', desc: 'Electropolished tubes (Ra <= 0.4 um) and BPE fittings for WFI and sterile fluids.' },
      { title: 'Marine & Offshore Piping', desc: 'Seawater handling, ballast systems, and coastal refinery piping.' }
    ],
    faqs: [
      { q: 'Why is SS 316L required for pharmaceutical electropolished tubes?', a: 'Its 2–3% molybdenum resists chloride pitting better than 304L (pitting index, PREN, about 24). That matters where lines are cleaned and sterilized in place (CIP/SIP).' }
    ]
  },
  'duplex-2205-products': {
    slug: 'duplex-2205-products',
    title: 'Duplex 2205 (S31803/S32205) Flanges & Fittings | India',
    h1: 'Duplex 2205 (S31803 / S32205) Flanges, Fittings & Bars',
    gradeCode: 'Duplex 2205 (UNS S31803 / S32205 / F51 / F60)',
    category: 'Duplex Stainless Steel (PREN >= 34)',
    desc: 'High-strength dual-phase austenitic-ferritic stainless steel flanges and forged fittings. Double the yield strength of 316L with high resistance to stress corrosion cracking.',
    chemistryTable: [
      { grade: 'Duplex 2205 (F51/F60)', c: '0.03 max', cr: '22.0 - 23.0', ni: '4.5 - 6.5', mo: '3.0 - 3.5', other: 'N 0.14 - 0.20 (PREN 34+)' }
    ],
    mechanicalTable: [
      { property: 'Duplex 2205 Annealed', tensile: '620 min', yield: '450 min', elongation: '25% min', hardness: '290 HB max' }
    ],
    applications: [
      { title: 'Oil & Gas Production', desc: 'High-pressure sour gas lines and offshore subsea manifold flanges.' }
    ],
    faqs: [
      { q: 'What is the yield strength advantage of Duplex 2205?', a: 'Duplex 2205 has a yield strength of 450 MPa, nearly double that of standard SS 316L (205 MPa).' }
    ]
  },
  'super-duplex-2507-products': {
    slug: 'super-duplex-2507-products',
    title: 'Super Duplex 2507 (F53/F55) Products | Sakshi Forge',
    h1: 'Super Duplex 2507 (UNS S32750 / S32760 / F53 / F55) Products',
    gradeCode: 'Super Duplex 2507 (UNS S32750 / F53)',
    category: 'Super Duplex Stainless Steel (PREN >= 42)',
    desc: 'Extreme-environment super duplex flanges and fittings engineered for high-salinity seawater desalination, offshore risers, and aggressive chemical plants.',
    chemistryTable: [
      { grade: 'Super Duplex 2507', c: '0.03 max', cr: '24.0 - 26.0', ni: '6.0 - 8.0', mo: '3.0 - 5.0', other: 'N 0.24 - 0.32, Cu 0.5 (PREN 42+)' }
    ],
    mechanicalTable: [
      { property: 'Super Duplex 2507', tensile: '750 min', yield: '550 min', elongation: '15% min', hardness: '310 HB max' }
    ],
    applications: [
      { title: 'Seawater Desalination', desc: 'High-pressure RO pump manifolds and marine intake flanges.' }
    ],
    faqs: [
      { q: 'What is the PREN rating of Super Duplex 2507?', a: 'Super Duplex 2507 achieves a PREN value >= 42, guaranteeing zero pitting corrosion in hot seawater.' }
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
    title: 'ASME B16.11 Forged Fittings Manufacturer | Class 2000–9000',
    h1: 'ASME B16.11 Forged Fittings (Socket Weld & Threaded)',
    standardCode: 'ASME B16.11',
    desc: 'Socket weld and NPT threaded forged fittings to ASME B16.11 in ASTM A182 F304, F304L, F316 and F316L: which class exists for which end, the pipe wall each class matches, and which standard covers unions, olets and bull plugs.',
    pressureClasses: [
      { class: 'Class 2000', desc: 'Threaded (NPT) fittings only. The lightest B16.11 class.' },
      { class: 'Class 3000', desc: 'Made with both ends: socket weld (matches Sch 80 pipe) and threaded. The default for small-bore process lines.' },
      { class: 'Class 6000', desc: 'Socket weld (matches Sch 160 pipe, up to NPS 2) and threaded. For heavier wall and higher pressure.' },
      { class: 'Class 9000', desc: 'Socket weld only, up to NPS 2, for XXS heavy-wall pipe.' }
    ],
    faqs: [
      { q: 'Which fittings does ASME B16.11 cover?', a: 'Forged 90° and 45° elbows, street elbows, tees, crosses, full and half couplings, caps, and threaded plugs and bushings, from NPS 1/8 to NPS 4. Unions are covered by MSS SP-83, swage nipples and bull plugs by MSS SP-95, and branch outlets (olets) by MSS SP-97.' },
      { q: 'Is a Class 3000 fitting rated for 3000 psi?', a: 'No. The class is a designation tied to the pipe wall the fitting matches, not a pressure in psi. The allowable pressure comes from the matching pipe, the material and the temperature under the piping code.' },
      { q: 'Which grades do you supply B16.11 fittings in?', a: 'ASTM A182 F304, F304L, F316 and F316L. For any other grade, name it in the enquiry and we confirm in writing before quoting.' }
    ],
    guide: {
      updated: '2026-12-04',
      sources: [
        'https://webstore.ansi.org/standards/mss/msssp832025',
        'https://webstore.ansi.org/standards/mss/msssp952024',
        'https://store.accuristech.com/mss/products/2932051',
      ],
      sections: [
        {
          h2: 'Class, End Type and the Pipe Wall It Matches',
          paragraphs: [
            'A B16.11 class is only available with certain end types, and for socket weld fittings it is tied to the wall of the pipe the fitting will meet. Read the table across: pick the class your piping specification names, then check that the end type exists in it.',
          ],
          table: {
            caption: 'ASME B16.11 classes by end type, with the pipe wall each socket weld class matches',
            head: ['Class', 'Socket weld (SW)', 'Threaded (NPT)', 'SW matches pipe wall'],
            rows: [
              ['2000', 'Not made', 'Yes', '–'],
              ['3000', 'Yes, NPS 1/8 to 4', 'Yes', 'Sch 80 / 80S'],
              ['6000', 'Yes, up to NPS 2', 'Yes', 'Sch 160'],
              ['9000', 'Yes, up to NPS 2', 'Not made', 'XXS'],
            ],
          },
        },
        {
          h2: 'Why the Class Is Not a Pressure in psi',
          paragraphs: [
            'Supplier sheets often describe Class 3000 as "3000 psi". The standard does not work that way. A fitting is rated as if it were a piece of the straight pipe it matches, so its allowable pressure follows from that pipe wall, the A182 grade and the design temperature under ASME B31.3 or your plant code. Two Class 3000 elbows in F304 and F316L at different temperatures carry different ratings.',
            'For threaded fittings the class-to-schedule pairing is printed in the B16.11 correlation table; published supplier guides do not agree on it, so take it from the standard and your piping class. Schedule walls are on our [pipe schedule chart](/pipe-schedule-chart/).',
          ],
        },
        {
          h2: 'Which Standard Covers Which Forged Fitting',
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
            'A socket weld joint is sealed by a fillet weld, so there is no thread to loosen or leak; it needs a qualified welder and inspection of that weld. Threaded joints are made with a wrench, so they suit areas where hot work is barred and lines that are taken apart. Neither belongs in product contact on hygienic pharma or food piping, where crevices are not allowed; those lines use [electropolished fittings](/electropolished-pipe-fittings/). The full side-by-side comparison is in [socket weld vs threaded fittings](/blog/socket-weld-vs-threaded-fittings/).',
          ],
        },
        {
          h2: 'Grades for B16.11 Fittings',
          paragraphs: [
            'Stainless forged fittings are made to ASTM A182. Choose the grade of the pipe they join: F304L for welded 304L lines, F316L where chlorides or acids are present and the joint is welded, F304 or F316 for threaded, unwelded duty.',
          ],
        },
        {
          h2: 'Send These Details for a B16.11 Quote',
          bullets: [
            'Fitting type and size (NPS); both sizes for reducing tees, couplings and bushings.',
            'End type and class written together, such as SW 3000 or NPT 6000.',
            'For socket weld fittings, the pipe schedule, so the bore matches the pipe.',
            'A182 grade: F304, F304L, F316 or F316L.',
            'Quantity per item. Each lot ships with an EN 10204 3.1 certificate traced to heat number, and every piece is PMI tested.',
          ],
          paragraphs: [
            'Background on every class and end is in our [ASME B16.11 forged fittings guide](/blog/asme-b16-11-forged-fittings-guide/). Browse all types on the [forged fittings](/forged-fittings/) page.',
          ],
          cta: { label: 'Request a B16.11 fittings quotation', href: '/contact-us/' },
        },
      ],
    },
  },
  'asme-b16-5-flanges': {
    slug: 'asme-b16-5-flanges',
    title: 'ASME B16.5 Flanges Manufacturer in Mumbai | Sakshi Forge',
    h1: 'ASME B16.5 Flanges: What the Standard Covers and How to Order',
    standardCode: 'ASME B16.5 (NPS 1/2 to 24)',
    desc: 'Forged stainless flanges to ASME B16.5 in ASTM A182 F304, F304L, F316 and F316L: the classes and sizes the standard covers, why the same class carries a different rating in F316 and F316L, and what to put on the order.',
    pressureClasses: [
      { class: 'Class 150, 300, 400, 600, 900, 1500', desc: 'Flanges from NPS 1/2 to NPS 24.' },
      { class: 'Class 2500', desc: 'Flanges from NPS 1/2 to NPS 12 only.' },
      { class: 'Above NPS 24', desc: 'Not B16.5. Larger flanges are made to ASME B16.47, Series A or B.' }
    ],
    faqs: [
      { q: 'What size range does ASME B16.5 cover?', a: 'Flanges in Classes 150, 300, 400, 600, 900 and 1500 from NPS 1/2 to NPS 24, and Class 2500 from NPS 1/2 to NPS 12. Flanges above NPS 24 are made to ASME B16.47.' },
      { q: 'Is a Class 150 flange rated for 150 psi?', a: 'No. The class is a rating designation. The allowable pressure depends on the material group and the temperature. At ambient temperature a Class 150 flange in A182 F316 (Group 2.2) is rated 19.0 bar, and the same flange in F316L (Group 2.3) is rated 15.9 bar.' },
      { q: 'Can a B16.5 blind flange be made from plate?', a: 'Yes. B16.5 limits flanges to cast or forged material, but blind flanges and certain reducing flanges may also be made from plate. If your specification accepts a plate blind, say so in the enquiry; otherwise the blind is forged.' },
      { q: 'Which grades do you supply B16.5 flanges in?', a: 'Forged ASTM A182 F304, F304L, F316 and F316L, with nickel alloys to ASTM B564 on request. Every lot ships with an EN 10204 3.1 certificate traced to the heat number. For another grade, name it in the enquiry.' }
    ],
    guide: {
      updated: '2026-12-13',
      sources: [
        'https://www.asme.org/codes-standards/find-codes-standards/b16-5-pipe-flanges-flanged-fittings-nps-1-2-nps-24-metric-inch-standard',
        'https://my.fike.com/phoenix/api/files/download/?did=6411',
        'https://www.wermac.org/flanges/flanges_pressure-temperature-ratings_astm_asme.html',
      ],
      sections: [
        {
          h2: 'What ASME B16.5 Covers',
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
              ['Flanges above NPS 24', 'Not in B16.5', 'ASME B16.47, Series A or B'],
            ],
          },
        },
        {
          h2: 'Same Class, Different Rating: F316 and F316L',
          paragraphs: [
            'A B16.5 class is not a pressure. The allowable pressure is read from the table for the material group at the design temperature. A182 F316 sits in Group 2.2; F304L, F316L and F317L sit together in Group 2.3, which carries lower ratings. At ambient temperature a Class 150 flange is rated 19.0 bar in F316 and 15.9 bar in F316L; in Class 300 the figures are 49.6 and 41.4 bar.',
            'So swapping F316 for F316L on a drawing can push a line up one class, which changes the bolt circle, bolts and gasket. The full tables by temperature are on the [316 flange](/316-stainless-steel-flange/) and [316L flange](/316l-stainless-steel-flange/) pages.',
          ],
        },
        {
          h2: 'Material Forms the Standard Allows',
          paragraphs: [
            'B16.5 flanges must be cast or forged. Blind flanges and certain reducing flanges are the exception and may also be cut from plate. For stainless steel that means forged ASTM A182 grades for every type, with ASTM A240 plate accepted for a [blind flange](/flanges/blind-flanges/) only where the project specification allows it.',
          ],
        },
        {
          h2: 'Flange Types Made to B16.5',
          paragraphs: [
            'The standard gives dimensions for the common flange types. Each page below explains how that type joins the pipe and what extra detail its order needs: [weld neck flanges](/flanges/weld-neck-flanges/), [slip-on flanges](/flanges/slip-on-flanges/), [blind flanges](/flanges/blind-flanges/), [socket weld flanges](/flanges/socket-weld-flanges/), [threaded flanges](/flanges/threaded-flanges/) and [lap joint flanges](/flanges/lap-joint-flanges/). Outside diameter, bolt circle and holes for Class 150 are on the [flange dimension chart](/flange-dimension-chart/), and bolt sizes on the [flange bolt chart](/flange-bolt-chart/).',
          ],
        },
        {
          h2: 'Send These Details for a B16.5 Flange Quote',
          bullets: [
            'Flange type and NPS, with the pipe schedule for weld neck and socket weld bores.',
            'Class and facing, for example Class 300 raised face or ring-type joint.',
            'Grade: ASTM A182 F304, F304L, F316 or F316L, or the nickel alloy to ASTM B564.',
            'Material form if a plate blind is acceptable.',
            'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, and every piece is PMI tested.',
          ],
          paragraphs: [
            'For background on faces and types, read the [industrial flanges guide](/blog/industrial-flanges-guide-types-faces-classes/); for the grade range, see [stainless steel flanges](/stainless-steel-flanges/).',
          ],
          cta: { label: 'Request a B16.5 flange quotation', href: '/contact-us/' },
        },
      ],
    },
  },
  'astm-a105-flanges': {
    slug: 'astm-a105-flanges',
    title: 'ASTM A105 Carbon Steel Flanges Manufacturer | India',
    h1: 'ASTM A105 Carbon Steel Forged Flanges',
    standardCode: 'ASTM A105 / ASME SA105',
    desc: 'High quality normalized carbon steel forged flanges for ambient and higher-temperature service in pressure systems. Available with NACE MR0175 and EN 10204 3.1 MTC.',
    pressureClasses: [
      { class: 'Class 150 to 2500', desc: 'Full range of pressure ratings in weld neck, slip-on, blind, and socket weld patterns.' }
    ],
    faqs: [
      { q: 'Is ASTM A105 carbon steel suitable for high temperature?', a: 'Yes, ASTM A105 forged flanges are rated for ambient and elevated temperature service up to 800°F (425°C).' }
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
