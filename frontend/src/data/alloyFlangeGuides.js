// Page guides for the nickel-alloy flange pages, merged into FITTING_GUIDES and rendered by ProductPage.
// Each page's FAQs live in its FAQs field in products.json so the FAQPage schema matches the page.
// Chemistry, specs and service limits come only from the producer datasheets listed in each guide's sources,
// opened 2026-12-13. Where a datasheet names no forging spec, the guide says so instead of guessing one.
// Batch 2026-12-25 (K-500, 601, 617, 800HT, 925, Nickel 201, 317, alloy 28, duplex 2304, titanium Grade 2, Hastelloy overview): every figure comes
// from the producer datasheets, ASTM preview pages and the Wermac list of ASME B16.5 material groups named in each guide's sources, opened 2026-12-24
// and 2026-12-25. An alloy that is missing from that list is described as "no class rating". Weights of flanges and stub ends were worked out here from
// the B16.5 and B16.9 dimensions (method checked against Wermac's weight chart). Metric values are converted from ksi, °F and mpy.
// Second batch of 2026-12-25 (2101, S32707, S32760, 254 SMO, 303, 304H, 309S, 15-5 PH, C-276, 718, 825, 800H, 901, alloy 20, alloy 31, Monel 400,
// Nickel 200, titanium Grades 1, 5 and 7): figures come from the producer datasheets, ASTM preview pages and the Wermac list of ASME B16.5 groups named
// in each guide's sources, all opened on 2026-12-24 or 2026-12-25. Weights, ring cross sections and palladium figures were worked out here from the
// B16.5 dimensions. Metric values are converted from ksi, °F, ft-lb and mpy.

const CTA = { label: 'Request a flange quotation', href: '/contact-us/' };

const ZAPP_B3 = 'https://www.zapp.com/fileadmin/_documents/Downloads/materials/high_performance_alloys/en/HASTELLOY-B-3-alloy-Datasheet.pdf';
const ZAPP_C22 = 'https://www.zapp.com/fileadmin/user_upload/HASTELLOY_C-22-alloy-Datasheet.pdf';
const ZAPP_C2000 = 'https://www.zapp.com/fileadmin/_documents/Downloads/materials/high_performance_alloys/en/HASTELLOY_C-2000-alloy-Datasheet.pdf';
const SMC_686 = 'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-686.pdf';
const VDM_59 = 'https://vdm-metals.com/fileadmin/user_upload/Downloads/Data_Sheets/Data_Sheet_VDM_Alloy_59.pdf';
const UPM_X = 'https://www.upmet.com/sites/default/files/datasheets/alloy-x.pdf';
const RA_B2 = 'https://www.rolledalloys.ca/wp-content/uploads/HASTELLOY-B-2_Datasheet-rolled-alloys.pdf';

const SMC_600 = 'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-600.pdf';
const SMC_800 = 'https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-800.pdf';

const CHEM_HEAD = ['Element', 'Min %', 'Max %'];

export const ALLOY_FLANGE_GUIDES = {
  'flanges/hastelloy-b2-flange': {
    updated: '2026-12-13',
    sources: [RA_B2, ZAPP_B3, ZAPP_C22],
    sections: [
      {
        h2: 'Hastelloy B-2 Is a Nickel-Molybdenum Alloy for Hydrochloric Acid',
        paragraphs: [
          'B-2 (UNS N10665, W.Nr. 2.4617) is mostly nickel with 26–30% molybdenum and almost no chromium. Rolled Alloys describes it as resisting hydrochloric acid at all concentrations and temperatures, and wet HCl gas, sulfuric, acetic and phosphoric acids. The same datasheet says it resists grain-boundary carbides in the weld heat-affected zone, so most chemical duty can use it as welded.',
        ],
        table: {
          caption: 'Hastelloy B-2 (N10665) chemistry, Rolled Alloys datasheet',
          head: CHEM_HEAD,
          rows: [
            ['Molybdenum', '26.0', '30.0'],
            ['Chromium', '–', '1.0'],
            ['Iron', '–', '2.0'],
            ['Cobalt', '–', '1.0'],
            ['Manganese', '–', '1.0'],
            ['Silicon', '–', '0.1'],
            ['Carbon', '–', '0.02'],
            ['Nickel', 'balance', ''],
          ],
        },
      },
      {
        h2: 'Four Conditions That Rule B-2 Out',
        bullets: [
          'Oxidizing media. With no real chromium, B-2 must not see oxidizing acids or oxidizing salts.',
          'Ferric or cupric salts. These form when iron or copper is present in a hydrochloric acid system, so a carbon-steel or copper part upstream can attack a B-2 flange.',
          'Wet chlorine gas or hypochlorite bleach. The datasheet says B-2 does not withstand either.',
          'Heat between 1,000 and 1,600 °F (about 540–870 °C). Exposure in this band causes a severe loss of ductility.',
        ],
        paragraphs: [
          'If any of these may occur, even during upsets or cleaning, B-2 is the wrong grade. For comparison, Zapp recommends its C-22 alloy where strong oxidizers such as iron (III) and copper (II) chlorides are present.',
        ],
      },
      {
        h2: 'B-2 or B-3 for a New Flange?',
        paragraphs: [
          'B-3 (N10675) was developed from B-2. Zapp states that in roughly 500–820 °C, B-3 has a considerably lower tendency to precipitate, which improves its processing behaviour and corrosion properties compared with B-2. Where your drawing allows either grade, ask us to quote both.',
        ],
      },
      {
        h2: 'Specifications on the Order',
        paragraphs: [
          'The Rolled Alloys datasheet lists B-2 under ASTM B 333, B 335, B 619, B 622, B 626 and B 366 (ASME SB- equivalents), plus NACE MR0175. It names no forging specification such as B 564. State the forging or bar specification your piping specification calls for; the 3.1 certificate then names the specification the flange was made to.',
        ],
      },
      {
        h2: 'What to Send for a Hastelloy B-2 Flange Quotation',
        bullets: [
          'Grade by UNS number, N10665, so the certificate cannot show a different nickel alloy.',
          'Flange type, NPS and pressure class, with RF, FF or RTJ facing.',
          'Bore or pipe schedule for weld neck and socket weld flanges.',
          'Material specification from your piping specification.',
          'Quantity per size. Each lot comes with an EN 10204 3.1 certificate traced to the heat number and a PMI check on every piece.',
        ],
        paragraphs: [
          'Compare: [Hastelloy B-3 flanges](/flanges/hastelloy-b3-flange/), [Hastelloy C-276 flanges](/flanges/hastelloy-c276-flange/) and [Hastelloy C-22 flanges](/flanges/hastelloy-c22-flange/). All Hastelloy grades are on the [Hastelloy flanges](/hastelloy-flanges/) page, and the type guide starts with [weld neck flanges](/flanges/weld-neck-flanges/).',
        ],
        cta: CTA,
      },
    ],
  },

  'flanges/hastelloy-b3-flange': {
    updated: '2026-12-15',
    sources: [ZAPP_B3, RA_B2, ZAPP_C2000],
    sections: [
      {
        h2: 'What B-3 Changes Compared with B-2',
        paragraphs: [
          'HASTELLOY B-3 (UNS N10675, 2.4600, NiMo29Cr) keeps the high molybdenum of the B family for reducing acids. The Zapp datasheet gives the reason it exists: between about 500 and 820 °C it is far less prone to precipitation than B-2. Welding and hot forming pass through that band, so B-3 holds its properties better after fabrication.',
          'Zapp also lists good resistance to pitting, crevice corrosion, chlorine-induced stress-crack corrosion, knife-edge corrosion, wear corrosion and corrosion in the heat-affected zone.',
        ],
        table: {
          caption: 'HASTELLOY B-3 (N10675) chemistry, Zapp datasheet',
          head: CHEM_HEAD,
          rows: [
            ['Molybdenum', '27.0', '32.0'],
            ['Chromium', '1.0', '3.0'],
            ['Iron', '1.0', '3.0'],
            ['Manganese', '–', '3.0'],
            ['Cobalt', '–', '3.0'],
            ['Tungsten', '–', '3.0'],
            ['Silicon', '–', '0.10'],
            ['Carbon', '–', '0.01'],
            ['Nickel', 'balance', ''],
          ],
        },
      },
      {
        h2: 'Where B-3 Is Used, and What It Cannot Take',
        paragraphs: [
          'Zapp lists plants that make or process hydrochloric, sulfuric, acetic and phosphoric acids, ethylbenzene plants, chloroprene pressure vessels, phenol production from isopropyl benzene and acetic anhydride pyrolysis.',
          'The limit is the same as for B-2: Zapp says iron or copper salts with an oxidizing effect restrict its use. Rolled Alloys explains, for B-2, that such ferric or cupric salts can form when iron or copper is present in a hydrochloric acid system. So check what else in the line is made of carbon steel or copper. Where oxidizing ions cannot be ruled out, Zapp describes its C-2000 alloy as highly resistant in oxidizing media with iron (III) ions.',
        ],
      },
      {
        h2: 'Forging Specification',
        paragraphs: [
          'Zapp lists B-3 under ASTM B333, B335, B564, B619, B622 and B626. B564 is the forging specification, so a forged B-3 flange is normally ordered as ASTM B564 UNS N10675. Name the class and facing; check in your piping specification that a pressure rating exists for this alloy at your design temperature.',
        ],
      },
      {
        h2: 'Common Mix-Ups on B-3 Enquiries',
        bullets: [
          '"Hastelloy B" without a number. B-2 and B-3 are different UNS numbers; write N10675 if you mean B-3.',
          'Treating B-3 as a chromium alloy. Its 1–3% chromium does not make it suitable for oxidizing acids.',
          'Copying an old B-2 line item. If the drawing still says N10665, confirm with your engineer whether B-3 is acceptable before ordering.',
        ],
      },
      {
        h2: 'What to Send for a Hastelloy B-3 Flange Quotation',
        bullets: [
          'ASTM B564 UNS N10675, or the specification on your drawing.',
          'Type, NPS, class and facing; bore or schedule for weld neck and socket weld.',
          'Process fluid, if you want us to flag oxidizing-salt risk.',
          'Quantity per size. Supply includes an EN 10204 3.1 certificate traced to heat, with chemistry from a NABL-accredited laboratory.',
        ],
        paragraphs: [
          'Related pages: [Hastelloy B-2 flanges](/flanges/hastelloy-b2-flange/), [Hastelloy C-2000 flanges](/flanges/hastelloy-c2000-flange/), [Hastelloy C-276 flanges](/flanges/hastelloy-c276-flange/) and the [Hastelloy flanges](/hastelloy-flanges/) overview.',
        ],
        cta: CTA,
      },
    ],
  },

  'flanges/hastelloy-c22-flange': {
    updated: '2026-12-13',
    sources: [ZAPP_C22, SMC_686],
    sections: [
      {
        h2: 'C-22: A Ni-Cr-Mo-W Alloy for Oxidizing and Reducing Media',
        paragraphs: [
          'HASTELLOY C-22 (UNS N06022, 2.4602, NiCr21Mo14W) is a nickel-chromium-molybdenum alloy with tungsten. Zapp describes excellent resistance to both oxidizing and reducing media, even at elevated temperature, and recommends it where strong oxidizers are present: iron (III) and copper (II) chlorides, chlorine, formic and acetic acid, seawater and other salt solutions.',
        ],
        table: {
          caption: 'HASTELLOY C-22 (N06022) chemistry, Zapp datasheet',
          head: CHEM_HEAD,
          rows: [
            ['Chromium', '20.0', '22.5'],
            ['Molybdenum', '12.5', '14.5'],
            ['Tungsten', '2.5', '3.5'],
            ['Iron', '2.0', '6.0'],
            ['Cobalt', '–', '2.5'],
            ['Vanadium', '–', '0.35'],
            ['Manganese', '–', '0.50'],
            ['Silicon', '–', '0.08'],
            ['Carbon', '–', '0.010'],
            ['Nickel', 'balance', ''],
          ],
        },
      },
      {
        h2: 'Why C-22 Suits Welded Flanges',
        paragraphs: [
          'Zapp notes that thanks to its good thermal stability, C-22 can usually be used in the welded condition without later heat treatment. That suits a weld neck flange butt-welded to C-22 pipe at site. Zapp also lists high resistance to crevice, pitting and stress corrosion cracking at elevated temperature, under both oxidizing and reducing conditions.',
        ],
      },
      {
        h2: 'C-22 Against Its Neighbours',
        paragraphs: [
          'Special Metals publishes typical compositions for four Ni-Cr-Mo alloys and notes that resistance to general, pitting and crevice corrosion increases with the chromium + molybdenum + tungsten content:',
        ],
        table: {
          caption: 'Typical Cr + Mo + W, % (Special Metals alloy 686 bulletin)',
          head: ['Alloy', 'UNS', 'Cr + Mo + W'],
          rows: [
            ['Inconel 625', 'N06625', '30.8'],
            ['C-276', 'N10276', '35.4'],
            ['C-22', 'N06022', '37.9'],
            ['Inconel 686', 'N06686', '40.7'],
          ],
        },
        bullets: [
          'The totals are typical values, not specification limits, and only a rough guide.',
          'The choice between these grades belongs to your corrosion data or licensor, and the flange should match the pipe it is welded to.',
        ],
      },
      {
        h2: 'Forging Specification',
        paragraphs: [
          'Zapp lists ASTM B 564 for forged parts of C-22, beside B 575 (sheet and strip), B 574 (bar), B 619, B 622 and B 626 (tube) and B 366 and B 462 (tube accessories). Write ASTM B564 UNS N06022 unless your piping specification says otherwise.',
        ],
      },
      {
        h2: 'What to Send for a Hastelloy C-22 Flange Quotation',
        bullets: [
          'Specification and UNS: for example ASTM B564 N06022.',
          'Flange type, NPS, class, facing, and the pipe schedule for weld neck bores.',
          'Bolting grade if you want matching fasteners quoted.',
          'Quantity per size. Every piece is PMI-checked and the lot ships with a 3.1 certificate traced to heat number.',
        ],
        paragraphs: [
          'See also [Hastelloy C-276 flanges](/flanges/hastelloy-c276-flange/), [Inconel 686 flanges](/flanges/inconel-686-flange/), [alloy 59 flanges](/flanges/alloy-59-flange/), [Hastelloy C-2000 flanges](/flanges/hastelloy-c2000-flange/) and [Hastelloy C-22 fasteners](/hastelloy-c22-fasteners/).',
        ],
        cta: CTA,
      },
    ],
  },

  'flanges/hastelloy-c2000-flange': {
    updated: '2026-12-13',
    sources: [ZAPP_C2000, ZAPP_C22],
    sections: [
      {
        h2: 'C-2000: High Chromium Plus a Small Copper Addition',
        paragraphs: [
          'HASTELLOY C-2000 (UNS N06200, 2.4675, NiCr23Mo16Cu) is a Ni-Cr-Mo alloy with 1.3–1.9% copper. Zapp describes the copper content as low yet effective, added without reducing the alloy\'s thermal structural stability. It lists very good resistance to sulfuric, hydrofluoric and dilute hydrochloric acid over the broadest range of concentrations and temperatures.',
          'The high chromium keeps resistance very high in oxidizing media with iron (III) ions or other oxidizers, so one grade covers both sides of many acid processes.',
        ],
        table: {
          caption: 'HASTELLOY C-2000 (N06200) chemistry, Zapp datasheet',
          head: CHEM_HEAD,
          rows: [
            ['Chromium', '22.0', '24.0'],
            ['Molybdenum', '15.0', '17.0'],
            ['Copper', '1.3', '1.9'],
            ['Iron', '–', '3.0'],
            ['Cobalt', '–', '2.0'],
            ['Aluminium', '–', '0.50'],
            ['Manganese', '–', '0.50'],
            ['Silicon', '–', '0.08'],
            ['Carbon', '–', '0.010'],
            ['Nickel', 'balance', ''],
          ],
        },
      },
      {
        h2: 'Where C-2000 Is Used',
        bullets: [
          'Sulfuric acid production and processing.',
          'Pharmaceutical manufacture: piping, process reactors, heat exchangers, centrifuges, valves, vessels, agitators and mixers.',
          'Environmental engineering: acid conditioning, flue gas purification, evaporation plants and waste incineration.',
        ],
        paragraphs: [
          'Zapp states that C-2000 is used in the as-welded state without subsequent heat treatment, and that its susceptibility to crevice corrosion, pitting and stress-crack corrosion is very low.',
        ],
      },
      {
        h2: 'C-2000 or C-22?',
        paragraphs: [
          'Both are Zapp Ni-Cr-Mo alloys and both are listed under ASTM B 564 for forgings. In Zapp\'s datasheets, C-2000 is the one with copper and is described for sulfuric, hydrofluoric and dilute hydrochloric acid; C-22 carries tungsten and is recommended where strong oxidizers such as iron (III) and copper (II) chlorides or chlorine are present. Your corrosion data or licensor\'s material table should decide. A flange should not be the place to try a new grade alone, because it must match the pipe and fittings it is welded to.',
        ],
      },
      {
        h2: 'Forging Specification',
        paragraphs: [
          'Zapp lists C-2000 under ASTM B366 (fittings), B564 (forgings), B574 (bar), B619, B622 and B626 (pipe and tube). A forged flange is ordered as ASTM B564 UNS N06200.',
        ],
      },
      {
        h2: 'What to Send for a Hastelloy C-2000 Flange Quotation',
        bullets: [
          'ASTM B564 N06200, or the specification on your drawing.',
          'Type, NPS, class, facing and, for weld neck flanges, the matching pipe schedule.',
          'Any extra tests your specification requires, so we can confirm them before quoting.',
          'Quantity per size. Supply includes an EN 10204 3.1 certificate tied to the heat number and PMI on each piece.',
        ],
        paragraphs: [
          'Compare [Hastelloy C-22 flanges](/flanges/hastelloy-c22-flange/), [Hastelloy C-276 flanges](/flanges/hastelloy-c276-flange/), [alloy 59 flanges](/flanges/alloy-59-flange/) and [Hastelloy B-3 flanges](/flanges/hastelloy-b3-flange/), or browse the [Hastelloy flanges](/hastelloy-flanges/) range.',
        ],
        cta: CTA,
      },
    ],
  },

  'flanges/hastelloy-x-flange': {
    updated: '2026-12-13',
    sources: [UPM_X],
    sections: [
      {
        h2: 'Hastelloy X Is a Heat-Resisting Alloy',
        paragraphs: [
          'Hastelloy X (UNS N06002, EN 2.4665) is a nickel-chromium-iron-molybdenum alloy strengthened by solid solution. United Performance Metals gives oxidation resistance up to 2200 °F (1204 °C), with good resistance to carburization and nitriding and stability in oxidizing, reducing and neutral furnace atmospheres.',
          'That makes X a different kind of grade from the C and B Hastelloys. It is chosen for hot gas and furnace service, not for wet acid corrosion.',
        ],
        table: {
          caption: 'Alloy X (N06002) chemistry, United Performance Metals datasheet',
          head: CHEM_HEAD,
          rows: [
            ['Chromium', '20.50', '23.00'],
            ['Iron', '17.00', '20.00'],
            ['Molybdenum', '8.00', '10.00'],
            ['Cobalt', '0.50', '2.50'],
            ['Tungsten', '0.20', '1.00'],
            ['Carbon', '0.05', '0.15'],
            ['Manganese', '–', '1.00'],
            ['Silicon', '–', '1.00'],
            ['Boron', '–', '0.01'],
            ['Nickel', 'balance', ''],
          ],
        },
      },
      {
        h2: 'An Oxidation Limit Is Not a Flange Rating',
        paragraphs: [
          'The 1204 °C figure is about oxidation, meaning how the surface holds up in hot gas. It says nothing about the pressure a flange can hold at that temperature. Strength falls as temperature rises, so the bolted joint, gasket and bolts usually decide the real limit. Give us the design pressure and temperature, and check the rating basis in your piping specification before ordering.',
        ],
      },
      {
        h2: 'Where X Flanges Are Used',
        bullets: [
          'Gas turbine and jet engine parts, such as afterburners and tailpipes.',
          'Industrial furnace and flash drier components.',
          'Petrochemical equipment.',
        ],
      },
      {
        h2: 'Specification: Name It in Your RFQ',
        paragraphs: [
          'The datasheet lists AMS 5536 and AMS 5754, ASME SB 435 and aero-engine maker specifications, but no ASTM forging specification for flanges. Tell us which specification your drawing or piping class calls for. The EN 10204 3.1 certificate then states the specification and heat.',
          'Common mistakes: ordering X for hydrochloric or sulfuric acid lines (that is a C- or B-grade job), and writing "Hastelloy" without the letter, which leaves the grade open.',
        ],
      },
      {
        h2: 'What to Send for a Hastelloy X Flange Quotation',
        bullets: [
          'UNS N06002 and the material specification you need.',
          'Type, NPS, class and facing; bore or schedule for weld neck flanges.',
          'Design temperature and pressure.',
          'Quantity per size. Each lot includes a 3.1 certificate traced to heat number, with PMI on every piece.',
        ],
        paragraphs: [
          'Other heat-resisting choices: [Inconel 600 flanges](/flanges/inconel-600-flange/), [Inconel 625 flanges](/inconel-625-flanges/) and [SS 310S flanges](/flanges/ss-310s-flange/). For acid service, start with [Hastelloy C-276 flanges](/flanges/hastelloy-c276-flange/).',
        ],
        cta: CTA,
      },
    ],
  },

  'flanges/alloy-59-flange': {
    updated: '2026-12-13',
    sources: [VDM_59, SMC_686],
    sections: [
      {
        h2: 'Alloy 59: Very Low Carbon and Silicon, High Chromium and Molybdenum',
        paragraphs: [
          'Alloy 59 (UNS N06059, 2.4605, NiCr23Mo16Al) was developed by VDM Metals. Its datasheet stresses very low carbon and silicon. Because of this, VDM says the alloy has no propensity for grain-boundary precipitation in hot forming or welding, and it lists it as very resistant to sensitization.',
          'VDM lists outstanding resistance to chloride-induced pitting and crevice corrosion, resistance to stress corrosion cracking, and excellent resistance in mineral acids such as nitric, phosphoric, sulfuric and hydrochloric acid, also when contaminated.',
        ],
        table: {
          caption: 'Alloy 59 (N06059) chemistry, VDM Data Sheet 4130',
          head: CHEM_HEAD,
          rows: [
            ['Chromium', '22.0', '24.0'],
            ['Molybdenum', '15.0', '16.5'],
            ['Iron', '–', '1.5'],
            ['Aluminium', '0.1', '0.4'],
            ['Copper', '–', '0.5'],
            ['Manganese', '–', '0.5'],
            ['Cobalt', '–', '0.3'],
            ['Silicon', '–', '0.1'],
            ['Carbon', '–', '0.01'],
            ['Nickel', 'balance', ''],
          ],
        },
      },
      {
        h2: 'Alloy 59, C-22 or 686?',
        paragraphs: [
          'These are the highest-alloyed Ni-Cr-Mo grades. Alloy 59 has no tungsten and the tightest iron limit of the group (1.5% max). C-22 and 686 use tungsten instead. In practice the choice usually follows what the pipe and fittings in the line are made of, and what your licensor or corrosion engineer approved; a flange should match its pipe.',
        ],
        bullets: [
          'VDM also names alloy 59 in ISO 15156 / NACE MR0175 for sour service.',
          'Typical uses in the datasheet include multi-purpose chemical plants, pharmaceutical plant parts, flue gas desulfurization, sulfuric acid coolers, and geothermal and acid gas equipment.',
        ],
      },
      {
        h2: 'Forging Specification',
        paragraphs: [
          'VDM lists bar to ASTM B574 / ASME SB574 and ASTM B564 / ASME SB564. A forged alloy 59 flange is ordered as ASTM B564 UNS N06059. Name the pressure class and check the rating basis for this alloy in your piping specification.',
        ],
      },
      {
        h2: 'What to Send for an Alloy 59 Flange Quotation',
        bullets: [
          'ASTM B564 UNS N06059. Trade names differ by producer, so the UNS number is what fixes the grade.',
          'Type, NPS, class, facing and weld neck bore.',
          'Sour-service requirement, if your specification calls for MR0175 / ISO 15156.',
          'Quantity per size. A 3.1 certificate traced to heat and a PMI check on every piece come with each lot.',
        ],
        paragraphs: [
          'Related grades: [Hastelloy C-22 flanges](/flanges/hastelloy-c22-flange/), [Inconel 686 flanges](/flanges/inconel-686-flange/), [Hastelloy C-276 flanges](/flanges/hastelloy-c276-flange/) and [alloy 31 flanges](/flanges/alloy-31-flange/).',
        ],
        cta: CTA,
      },
    ],
  },

  'flanges/inconel-686-flange': {
    updated: '2026-12-13',
    sources: [SMC_686],
    sections: [
      {
        h2: 'Inconel 686: The Most Highly Alloyed of the Common Ni-Cr-Mo Grades',
        paragraphs: [
          'INCONEL alloy 686 (UNS N06686, W.Nr. 2.4606, NiCr21Mo16W) is a Special Metals alloy for aggressive media in chemical processing, pollution control, pulp and paper, and waste management. Its typical chromium + molybdenum + tungsten is higher than that of 625, C-276 or C-22, which is why it is chosen for severe chloride and mixed-acid duty.',
        ],
        table: {
          caption: 'INCONEL 686 (N06686) limiting chemistry, Special Metals bulletin',
          head: CHEM_HEAD,
          rows: [
            ['Chromium', '19.0', '23.0'],
            ['Molybdenum', '15.0', '17.0'],
            ['Tungsten', '3.0', '4.4'],
            ['Titanium', '0.02', '0.25'],
            ['Iron', '–', '2.0'],
            ['Manganese', '–', '0.75'],
            ['Silicon', '–', '0.08'],
            ['Carbon', '–', '0.01'],
            ['Nickel', 'balance', ''],
          ],
        },
      },
      {
        h2: '686 Against 625, C-276 and C-22',
        table: {
          caption: 'Typical composition, % (Special Metals comparison table)',
          head: ['Alloy', 'Cr', 'Mo', 'W', 'Cr + Mo + W'],
          rows: [
            ['625 (N06625)', '22', '8.8', '–', '30.8'],
            ['C-276 (N10276)', '15.5', '16', '3.9', '35.4'],
            ['C-22 (N06022)', '20.5', '14.2', '3.2', '37.9'],
            ['686 (N06686)', '20.5', '16.3', '3.9', '40.7'],
          ],
        },
        paragraphs: [
          'These are typical values, not specification limits. A higher total does not make 686 the right choice for every line. If 625 or C-276 already serves the pipe, a 686 flange alone adds cost without protecting the rest of the system.',
        ],
      },
      {
        h2: 'Code Status and Forging Specification',
        bullets: [
          'Forging stock: ASTM B462 and ASTM B564 / ASME SB564. A forged flange is ordered as B564 or B462 UNS N06686, as your specification states.',
          'ASME Section VIII, Division 1: allowable stresses for service up to 800 °F are given in Code Case 2198 and Table 1B of Section II, Part D.',
          'VdTÜV approval for use up to 400 °C (Werkstoffblatt 515/12.97).',
          'ASME welding classification: P-No. 43.',
          'Sour service: Special Metals states the alloy is approved under NACE MR0175 for oil and gas service.',
        ],
      },
      {
        h2: 'What to Send for an Inconel 686 Flange Quotation',
        bullets: [
          'Specification and UNS N06686.',
          'Type, NPS, class, facing; bore or schedule for weld neck and socket weld types.',
          'Design temperature, if it is near or above the Code Case limit.',
          'Quantity per size. Every piece gets PMI, and the lot comes with an EN 10204 3.1 certificate traced to heat number.',
        ],
        paragraphs: [
          'Compare [Inconel 625 flanges](/inconel-625-flanges/), [Hastelloy C-276 flanges](/flanges/hastelloy-c276-flange/), [Hastelloy C-22 flanges](/flanges/hastelloy-c22-flange/) and [alloy 59 flanges](/flanges/alloy-59-flange/). Flange types start at [weld neck flanges](/flanges/weld-neck-flanges/).',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/inconel-600-flange': {
    updated: '2026-12-15',
    sources: [
      SMC_600,
      'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-601.pdf',
      'https://www.specialmetals.com/documents/nickel-alloy-handbook.pdf',
    ],
    sections: [
      {
        h2: 'Inconel 600 Is a Nickel-Chromium Alloy for Heat and Chlorides',
        paragraphs: [
          'Inconel 600 (UNS N06600, W.Nr. 2.4816) has at least 72% nickel and 14–17% chromium. Special Metals says the high nickel makes it virtually immune to chloride-ion stress-corrosion cracking, while the chromium resists sulfur compounds and oxidizing conditions at high temperature. The datasheet lists uses from cryogenic temperatures to above 2000 °F (1095 °C).',
        ],
        table: {
          caption: 'Inconel 600 (N06600) limiting chemistry, Special Metals datasheet',
          head: CHEM_HEAD,
          rows: [
            ['Nickel (plus cobalt)', '72.0', '–'],
            ['Chromium', '14.0', '17.0'],
            ['Iron', '6.00', '10.00'],
            ['Carbon', '–', '0.15'],
            ['Manganese', '–', '1.00'],
            ['Silicon', '–', '0.50'],
            ['Copper', '–', '0.50'],
            ['Sulfur', '–', '0.015'],
          ],
        },
      },
      {
        h2: 'Where Engineers Pick Inconel 600 Flanges',
        bullets: [
          'Lines where 300-series stainless may crack from chlorides under stress. Nickel content is the reason 600 resists this.',
          'Oxidizing conditions at high temperature, and sulfur compounds at moderate temperatures, where chromium gives the protection. Hot sulfur-bearing gas is a different case: see the limits below.',
          'Chemical plant duty named in the datasheet: fatty-acid stills and condensers, sodium sulfide evaporators, and abietic acid handling in paper pulp.',
          'Pressure equipment: the datasheet notes ASME Boiler and Pressure Vessel Code approval under Sections I, III and VIII.',
        ],
        paragraphs: [
          'Inconel 600 is not precipitation hardenable. Special Metals states it is strengthened only by cold work, so the flange is normally supplied annealed.',
        ],
      },
      {
        h2: 'Specifications on the Order',
        paragraphs: [
          'Special Metals lists ASTM B 564 / ASME SB 564 for forgings and ASTM B 166 / ASME SB 166 for rod and bar. Name ASTM B564 UNS N06600 on the purchase order, plus ASME B16.5 for dimensions. The EN 10204 3.1 certificate then shows the heat chemistry against the table above.',
        ],
      },
      {
        h2: '600, 601 or 625: Choosing the Nickel Alloy',
        paragraphs: [
          'All three are nickel-chromium alloys, but each carries a different addition for a different job. The table compares Special Metals\' limits for the elements that separate them.',
        ],
        table: {
          caption: 'Alloys 600, 601 and 625: the composition differences that decide the choice (%)',
          head: ['Alloy (UNS)', 'Nickel', 'Chromium', 'Key addition', 'Choose it for'],
          rows: [
            ['600 (N06600)', '72.0 min (with cobalt)', '14.0–17.0', 'None; iron 6.00–10.00', 'Heat and oxidation resistance, and resistance to chloride stress corrosion cracking'],
            ['601 (N06601)', '58.0–63.0', '21.0–25.0', 'Aluminum 1.0–1.7', 'Oxidation at higher temperatures: Special Metals cites resistance up to 1,200 °C (2,200 °F)'],
            ['625 (N06625)', '58.0 min', '20.0–23.0', 'Molybdenum 8.0–10.0; niobium plus tantalum 3.15–4.15', 'Pitting and crevice corrosion in chlorides and acids'],
          ],
        },
      },
      {
        h2: 'Limits of Alloy 600',
        paragraphs: [
          'Its 72% minimum nickel makes alloy 600 virtually immune to chloride stress corrosion cracking, but it still has weak points. Check these against your process before you order:',
        ],
        bullets: [
          'Pressure at temperature: resistance to heat is not a pressure rating. The allowable pressure for the class at your design temperature comes from ASME B16.5, and it falls as the temperature rises.',
          'Sulfur: the chromium resists sulfur compounds at moderate temperatures, but in hot, sulfur-bearing atmospheres the alloy is subject to sulfidation.',
          'Chloride pitting: immunity to chloride cracking is not immunity to pitting. Special Metals notes that alloy 600 can pit in strong neutral and acid chlorides; for pitting and crevice duty choose Inconel 625, whose molybdenum resists both.',
          'Caustic: alloy 600 resists caustic corrosion, but Special Metals warns that it can suffer stress corrosion cracking in high-temperature, high-strength caustic alkalies.',
          'Reactor primary water: in pressurized-water reactors alloy 600 proved susceptible to primary water stress corrosion cracking, and it has largely been replaced there by Inconel 690, a 30% chromium alloy.',
        ],
      },
      {
        h2: 'What to Send for an Inconel 600 Flange Quotation',
        bullets: [
          'Grade by UNS number, N06600, so the certificate cannot show Inconel 601 or 625 instead.',
          'Flange type, NPS and pressure class, with RF, FF or RTJ facing.',
          'Bore or pipe schedule for weld neck and socket weld flanges.',
          'Forging specification (ASTM B564) and any extra tests your specification calls for.',
          'Quantity per size. Each lot comes with an EN 10204 3.1 certificate traced to the heat number, with chemistry from a NABL-accredited laboratory.',
        ],
        paragraphs: [
          'Compare [Inconel 601 flanges](/flanges/inconel-601-flange/), [Inconel 617 flanges](/flanges/inconel-617-flange/), [Inconel 625 flanges](/inconel-625-flanges/), [Inconel 690 flanges](/flanges/inconel-690-flange/) and [Incoloy 800 flanges](/flanges/incoloy-800-flange/). Flange types start at [weld neck flanges](/flanges/weld-neck-flanges/), and bolts and nuts in the same alloy are on the [Inconel 600 fasteners](/inconel-600-fasteners/) page.',
        ],
        cta: CTA,
      },
    ],
  },

  'flanges/incoloy-800-flange': {
    updated: '2026-12-14',
    sources: [SMC_800],
    sections: [
      {
        h2: 'Incoloy 800 Is a Nickel-Iron-Chromium Alloy for Service up to 816 °C',
        paragraphs: [
          'Incoloy 800 (UNS N08800, W.Nr. 1.4876) has 30–35% nickel, 19–23% chromium and at least 39.5% iron. Special Metals describes it for equipment needing corrosion resistance, heat resistance, strength and stability up to 1500 °F (816 °C). Its nickel resists stress-corrosion cracking, and at high temperature it resists oxidation, carburization and sulfidation.',
        ],
      },
      {
        h2: '800, 800H or 800HT: Pick the Right One for the Temperature',
        paragraphs: [
          'The three grades share the same nickel, chromium and iron. They differ in carbon, aluminium plus titanium and grain size. Special Metals says that above 1500 °F (816 °C), where creep and stress-rupture strength matter, 800H and 800HT are used instead of 800.',
        ],
        table: {
          caption: 'Incoloy 800 / 800H / 800HT limiting chemistry, Special Metals Table 1',
          head: ['Element, %', '800 (N08800)', '800H (N08810)', '800HT (N08811)'],
          rows: [
            ['Nickel', '30.0–35.0', '30.0–35.0', '30.0–35.0'],
            ['Chromium', '19.0–23.0', '19.0–23.0', '19.0–23.0'],
            ['Iron', '39.5 min', '39.5 min', '39.5 min'],
            ['Carbon', '0.10 max', '0.05–0.10', '0.06–0.10'],
            ['Aluminium', '0.15–0.60', '0.15–0.60', '0.25–0.60'],
            ['Titanium', '0.15–0.60', '0.15–0.60', '0.25–0.60'],
            ['Aluminium + titanium', '0.30–1.20', '0.30–1.20', '0.85–1.20'],
            ['ASTM grain size', 'Not specified', '5 or coarser', '5 or coarser'],
          ],
        },
      },
      {
        h2: 'A Common Mistake: Ordering "800" for a High-Temperature Line',
        paragraphs: [
          'A flange certified only as N08800 may not meet the carbon and grain-size limits that an 800H or 800HT design relies on. Special Metals notes that material cannot be certified as N08811 unless it meets that grade\'s chemistry and heat treatment, which is at least 2100 °F (1149 °C). Copy the UNS number from your piping specification exactly.',
        ],
      },
      {
        h2: 'What to Send for an Incoloy 800 Flange Quotation',
        bullets: [
          'Grade by UNS number: N08800, N08810 or N08811.',
          'Forging specification: Special Metals lists ASTM B 564 / ASME SB 564 for forgings.',
          'Flange type, NPS and pressure class, with RF, FF or RTJ facing.',
          'Bore or pipe schedule for weld neck and socket weld flanges.',
          'Quantity per size. Each lot comes with an EN 10204 3.1 certificate traced to the heat number and a PMI check on every piece.',
        ],
        paragraphs: [
          'For high-temperature lines see [Incoloy 800H flanges](/flanges/incoloy-800h-flange/) and [Incoloy 800HT flanges](/flanges/incoloy-800ht-flange/). Compare [Incoloy 825 flanges](/flanges/incoloy-825-flange/) and [Inconel 600 flanges](/flanges/inconel-600-flange/). Flange types start at [weld neck flanges](/flanges/weld-neck-flanges/).',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/monel-k500-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Do You Need K-500 Flanges, or Monel 400 Flanges With K-500 Bolts?",
        "paragraphs": [
          "Corrosion rarely decides it. Special Metals calls the two alloys substantially equal, except that aged K-500 is more likely to crack from stress corrosion in some environments. What K-500 adds is strength.",
          "In a flanged joint the bolts are where that strength helps most. The thickness of an ASME B16.5 flange is already fixed by the table, whatever the alloy. ASME Code Case 1192 accepts K-500 as bolting up to 500 °F (260 °C). So ask for both options: K-500 flanges, or [Monel 400 flanges](/flanges/monel-400-flange/) with [K-500 studs and nuts](/monel-400-fasteners/#k500)."
        ],
        "table": {
          "caption": "Monel 400 and K-500 on a flange order. Scopes of ASTM B564 and B865, material groups of ASME B16.5",
          "head": ["Point", "Monel 400", "Monel K-500"],
          "rows": [
            ["UNS number", "N04400", "N05500"],
            ["Forging standard", "ASTM B564", "ASTM B865"],
            ["Class table in ASME B16.5", "Yes, Group 3.4", "None"],
            ["Hardens by ageing", "No", "Yes"],
            ["Added to the nickel-copper base", "Nothing", "Aluminium and titanium"]
          ]
        }
      },
      {
        "h2": "How Strong Is K-500 in Each Condition?",
        "paragraphs": [
          "The condition matters more than the grade name. Annealed K-500 can yield at 276 MPa. The same alloy, hot-finished and aged, starts at 690 MPa. Ageing costs some stretch before breaking: elongation is 20–30% there, against 25–45% annealed."
        ],
        "table": {
          "caption": "Monel K-500 rod and bar: nominal ranges by condition, from Special Metals. They are not specification limits",
          "compact": true,
          "head": ["Condition", "Tensile, MPa", "Yield, MPa", "Hardness"],
          "rows": [
            ["Annealed", "621–758", "276–414", "75–90 HRB"],
            ["Hot-finished, not aged", "621–1069", "276–758", "75 HRB to 35 HRC"],
            ["Annealed, then aged", "896–1138", "586–827", "24–35 HRC"],
            ["Hot-finished, then aged", "965–1310", "690–1034", "27–38 HRC"]
          ]
        }
      },
      {
        "h2": "Why Has a K-500 Flange No Class Rating?",
        "paragraphs": [
          "ASME B16.5 rates flanges by material group, and N05500 is not in any of its groups. \"Class 600\" on a K-500 flange therefore tells you the thickness and the bolt holes, and nothing about pressure. Your engineer has to calculate the allowed pressure from the strength of the condition you order. Send the design pressure and temperature with the enquiry, so the drawing shows them too.",
          "We read that list in an edition from before 2020. The current one is B16.5-2025, so have your engineer check the edition your contract names."
        ]
      },
      {
        "h2": "Does a K-500 Weld Neck Make Sense?",
        "paragraphs": [
          "Seldom, because the weld gives the strength away. The usual filler for K-500, Filler Metal 60, does not age-harden, so the weld stays weaker than an aged flange beside it.",
          "[Blind flanges](/flanges/blind-flanges/) and the loose ring of a [lap joint flange](/flanges/lap-joint-flanges/) need no pressure weld. Those are the types where aged K-500 keeps its full strength."
        ]
      },
      {
        "h2": "What Should the Ageing Record Show?",
        "bullets": [
          "Temperature and time: for forgings Special Metals gives 16 hours at 593–607 °C (1100–1125 °F).",
          "Slow cooling: 8–14 °C an hour in the furnace, down to 482 °C (900 °F).",
          "The order of work: age first, then finish the gasket face. K-500 shrinks by about 0.02% while it ages, which is 0.08 mm across a 400 mm flange.",
          "One hardness reading for each furnace charge, so every batch in a large order is covered."
        ]
      },
      {
        "h2": "RFQ Lines for a Bulk Order",
        "paragraphs": [
          "K-500 line: \"24 blind flanges, NPS 4, raised face, dimensions to ASME B16.5 Class 600, ASTM B865 UNS N05500, hot-finished and aged, 27 HRC minimum, design 80 bar at 60 °C, rating by purchaser, EN 10204 3.1 certificate with ageing chart.\"",
          "The other route: \"24 blind flanges, NPS 4, ASME B16.5 Class 600, raised face, ASTM B564 UNS N04400\", and a second line for 192 K-500 studs with nuts, eight to a flange. With both in one RFQ you can compare them at the same quantity."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Test the hardness first. Annealed K-500 reads 75–90 HRB and hot-finished aged K-500 reads 27–38 HRC, so one reading tells you which one you have.",
          "Look for aluminium (2.30–3.15%) and titanium (0.35–0.85%) on the certificate. Without them the metal is alloy 400.",
          "K-500 is virtually non-magnetic. A weak pull can come from a thin surface film left by heating, so check the chemistry before you reject a piece.",
          "Mistake: writing ASTM B564 for K-500. That standard lists N04400, not N05500.",
          "Mistake: leaving out the condition. The certificate can be correct and the flange still too soft."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/monel-alloy-k-500.pdf",
      "https://store.astm.org/b0865-25.html",
      "https://store.astm.org/b0564-25.html",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/inconel-601-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Which Specification Covers an Inconel 601 Flange?",
        "paragraphs": [
          "Not ASTM B564, although that is the standard most people write for nickel alloy flanges. Its scope names alloys 600, 603, 617, 625 and 690, but not 601. An order for \"ASTM B564 N06601\" asks for a certificate that nobody can issue correctly.",
          "ASTM does cover 601 in other forms. For forgings, Special Metals names a German and an international standard instead."
        ],
        "table": {
          "caption": "Standards for UNS N06601 by product form. Special Metals bulletin and ASTM scopes",
          "head": ["Form", "Standard to write", "Use it for"],
          "rows": [
            ["Forgings", "ISO 9725 or DIN 17754", "Weld neck and slip-on flanges"],
            ["Plate, sheet, strip", "ASTM B168", "Flat rings and blinds cut from plate"],
            ["Rod, bar, wire", "ASTM B166", "Studs and small turned parts"],
            ["Forgings to ASTM B564", "N06601 is not listed", "Do not use"]
          ]
        }
      },
      {
        "h2": "482, 899 or 1200 °C: Which Limit Is Yours?",
        "paragraphs": [
          "All three figures are published for 601, and all three are right. They answer different questions."
        ],
        "table": {
          "caption": "Temperature limits published for alloy 601, and what each one means for a flange",
          "head": ["Limit", "Where it comes from", "What it tells you"],
          "rows": [
            ["482 °C (900 °F)", "ASME Section I, Code Case 1500", "Highest design temperature for a boiler part"],
            ["899 °C (1650 °F)", "ASME Section VIII Division 1, Code Case 1500", "Highest design temperature for a pressure vessel part"],
            ["1200 °C (2200 °F)", "Oxidation tests by Special Metals", "How hot the surface can run in air. It says nothing about pressure"]
          ]
        }
      },
      {
        "h2": "How Much Strength Is Left at 500 °C?",
        "paragraphs": [
          "About 70% of the room-temperature yield strength. ASME B16.5 has no group for 601, so there is no class table to look the pressure up in, and your engineer starts from strength figures like these. (We checked a list from before 2020. If your contract names the 2025 edition, have that one checked too.)"
        ],
        "table": {
          "caption": "Typical strength of hot-finished 601 rod, annealed at 1093 °C (2000 °F). Special Metals bulletin, Table 9",
          "head": ["Temperature, °C", "Tensile, MPa", "Yield, MPa", "Yield against 20 °C"],
          "rows": [
            ["20", "741", "290", "100%"],
            ["100", "701", "250", "86%"],
            ["200", "687", "236", "81%"],
            ["300", "674", "221", "76%"],
            ["400", "654", "219", "76%"],
            ["500", "640", "203", "70%"]
          ]
        }
      },
      {
        "h2": "Annealed or Solution Treated?",
        "paragraphs": [
          "Put it on the order, because both are sold as 601. Special Metals uses the solution-treated condition, about 1150 °C (2100 °F), for service from about 540 °C upwards, where parts fail slowly by creep. The annealed condition suits cooler parts that need tensile strength. For a furnace flange, ask for solution treated."
        ]
      },
      {
        "h2": "601, 600 or 617 for a Furnace Flange?",
        "bullets": [
          "Air or burner gas, with frequent heating and cooling: 601. Its chromium (21–25%) and aluminium (1.0–1.7%) hold the scale on.",
          "Carburising gas: [Inconel 600](/flanges/inconel-600-flange/) took up less carbon. After 100 hours at 1095 °C in hydrogen with methane, 600 gained 12.3 mg/cm², 601 gained 16.2 and 800H gained 21.6.",
          "A pressure line that needs an ASME class: 600 again. It is in B564 and in Group 3.5 of ASME B16.5.",
          "Real load above 900 °C: [Inconel 617](/flanges/inconel-617-flange/), which ASME allows up to 982 °C."
        ]
      },
      {
        "h2": "Writing the RFQ for a Furnace Rebuild",
        "paragraphs": [
          "Example: \"40 slip-on flanges, NPS 3, flat face, drilled to ASME B16.5 Class 150, forged alloy 601 (UNS N06601, 2.4851) to ISO 9725, solution treated, for burner gas at 1000 °C and 30 mbar, EN 10204 3.1 certificate.\"",
          "Give the pressure even when it is close to zero. A duct or burner flange with almost no pressure may not need a forging at all: a ring cut from ASTM B168 plate can do the job, if your engineer agrees."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Read the chromium. 601 has 21.0–25.0%, against 14.0–17.0% in alloy 600, so a handheld analyser separates the two on the dock.",
          "Then read the aluminium: 1.0–1.7% on the certificate.",
          "Find the heat treatment line. It should say solution treated or annealed, with the temperature.",
          "Mistake: taking 1200 °C as a pressure limit. That figure is about scale, not strength.",
          "Mistake: accepting \"Class 150\" as a rating. For 601 it describes the bolt holes only."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-601.pdf",
      "https://store.astm.org/b0564-25.html",
      "https://store.astm.org/standards/b166",
      "https://store.astm.org/standards/b168",
      "https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-800h-800ht.pdf",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/inconel-617-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "How Fast Does the Allowable Stress of 617 Fall?",
        "paragraphs": [
          "Slowly at first, then very fast. The ASME figure hardly moves between 538 and 649 °C. At 816 °C only a quarter of it is left, and at 982 °C one twentieth."
        ],
        "table": {
          "caption": "ASME Section VIII Division 1 allowable stress for alloys 617 and 230, converted from ksi. 2005 edition, as printed by Special Metals; use the edition your code stamp names",
          "head": ["Temperature, °C (°F)", "617, MPa", "617 against 538 °C", "Alloy 230, MPa"],
          "rows": [
            ["538 (1000)", "107", "100%", "144"],
            ["649 (1200)", "105", "99%", "108"],
            ["704 (1300)", "77", "72%", "73"],
            ["760 (1400)", "46", "43%", "46"],
            ["816 (1500)", "27", "25%", "28"],
            ["871 (1600)", "16", "15%", "14"],
            ["927 (1700)", "9.7", "9%", "7.6"],
            ["982 (1800)", "5.0", "5%", "3.1"]
          ]
        },
        "bullets": [
          "Between 871 and 927 °C the figure drops by about 40%. \"About 900 °C\" is not good enough for an enquiry, so give the metal temperature.",
          "Alloy 230 is the stronger of the two up to about 650 °C, and from 704 to 816 °C they are nearly level. From about 870 °C upwards 617 leads, and at 982 °C it is allowed some 60% more."
        ]
      },
      {
        "h2": "Is There a Class 300 Rating for Inconel 617?",
        "paragraphs": [
          "No. ASME B16.5 does not list N06617 in its material groups, so there is no pressure–temperature table to read. A flange can be drilled and sized as Class 300, but its pressure comes from a calculation with the stresses above.",
          "If your piping class insists on a listed material, two high-temperature nickel alloys are on the list as B564 forgings: 800H (N08810, Group 3.15) and alloy 230 (N06230, Group 3.19).",
          "Our list is from an edition before 2020, and ASME's contents pages for 2020 show the same group numbers. B16.5-2025 is newer still, so check the edition your project uses."
        ]
      },
      {
        "h2": "617, 601 or 800HT?",
        "bullets": [
          "Very hot but carrying almost no load, such as a burner or a muffle: [Inconel 601](/flanges/inconel-601-flange/).",
          "Loaded, and the line needs an ASME class: [Incoloy 800HT](/flanges/incoloy-800ht-flange/), certified as [800H](/flanges/incoloy-800h-flange/) too.",
          "Loaded and close to 982 °C: 617. ASME allows it 5.0 MPa there, about the stress that breaks 800HT after 100,000 hours (5.5 MPa at 980 °C).",
          "In carburising gas: 617 again. After 25 hours at 1093 °C in hydrogen with 2% methane it had gained 10 g/m². Alloy 600 gained 28, 625 gained 37 and 800 gained 53.",
          "Cooler than about 650 °C: probably none of them. Special Metals says 617 is normally used only at high temperatures."
        ]
      },
      {
        "h2": "What Must the 617 Certificate Show?",
        "paragraphs": [
          "These are the limits of ASTM B564 for N06617. Check cobalt before you order: if your plant restricts it, 617 cannot comply, because the alloy needs at least 10%."
        ],
        "table": {
          "caption": "ASTM B564-22 limits for UNS N06617 forgings",
          "head": ["Item", "Limit"],
          "rows": [
            ["Nickel", "44.5% min"],
            ["Chromium", "20.0–24.0%"],
            ["Cobalt", "10.0–15.0%"],
            ["Molybdenum", "8.0–10.0%"],
            ["Aluminium", "0.8–1.5%"],
            ["Carbon", "0.05–0.15%"],
            ["Iron", "3.0% max"],
            ["Tensile strength", "655 MPa (95 ksi) min"],
            ["Yield strength", "241 MPa (35 ksi) min"],
            ["Elongation", "35% min"]
          ]
        }
      },
      {
        "h2": "Does 617 Change After Years at Temperature?",
        "paragraphs": [
          "Yes, and mostly around 650 °C. Special Metals held samples at 649 °C for 12,000 hours, about 16 months. The yield strength rose from 319 to 534 MPa, while the impact strength fell from 232 to 52 J. The metal was stronger and much less tough.",
          "Remember that at a shutdown. Tighten and loosen a cold joint evenly after years in service, and never with a hammer."
        ]
      },
      {
        "h2": "How Do You Plan a Bulk Order of 617?",
        "paragraphs": [
          "Group the sizes. B564 wants one tension test per lot, and a lot is one heat, one size and one condition, processed together. Forty flanges in one size can be one lot. The same forty in eight sizes make eight.",
          "RFQ line: \"40 weld neck flanges, NPS 6, dimensions to ASME B16.5 Class 300, bore for 7.11 mm wall, ASTM B564 UNS N06617, solution annealed, metal temperature 900 °C, design pressure 6 bar, rating by purchaser, EN 10204 3.1 certificate for each lot.\""
        ]
      },
      {
        "h2": "Checks and Mistakes With 617 Flanges",
        "bullets": [
          "Check that the heat treatment is a solution anneal at about 1175 °C (2150 °F), cooled in water or fast air. That gives the coarse grain that creep strength needs.",
          "Weld with Filler Metal 617 or Electrode 117. Their composition matches the flange, and the weld is about as strong.",
          "Mistake: ordering 617 because a line is corrosive. For cool, wet service compare [Inconel 625](/inconel-625-flanges/), which has a B16.5 group.",
          "Mistake: a drawing with a class but no metal temperature. Nobody can check the flange without it."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-617.pdf",
      "https://store.astm.org/b0564-25.html",
      "https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html",
      "https://www.asme.org/getmedia/5cc627a0-d379-4186-89b4-4f552381a98f/b16-5_pipe-flanges-and-flanged-fittings-2020.pdf",
      "https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-800h-800ht.pdf"
    ]
  },
  'flanges/incoloy-800ht-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Why Should the Certificate Show Two UNS Numbers?",
        "paragraphs": [
          "Because each number does a different job. N08811 tells your designer that the forging has the higher creep strength of 800HT. N08810, which is 800H, is the number in ASME B16.5 (Group 3.15), and it brings the class table with it. N08811 is not in the list we checked, which is from an edition before 2020. Newer editions may differ, so look in the one your contract names.",
          "The metal does not change. Special Metals says all 800HT meets the 800H rules and can carry either number or both. The reverse does not hold: 800H becomes N08811 only if it meets the tighter limits. Our [Incoloy 800 page](/flanges/incoloy-800-flange/) shows the chemistry of the three grades side by side."
        ]
      },
      {
        "h2": "How Much Load Can 800HT Carry for Ten Years?",
        "paragraphs": [
          "At these temperatures metal stretches slowly and breaks in the end, even under a steady load. The table shows the stress that breaks 800HT after 10,000 hours, a little over a year, and after 100,000 hours, a little over eleven years."
        ],
        "table": {
          "caption": "Typical rupture stress of Incoloy 800HT. Special Metals bulletin; design stresses are lower",
          "head": ["Temperature, °C", "10,000 h, MPa", "100,000 h, MPa", "Left after ten times longer"],
          "rows": [
            ["650", "121", "90", "74%"],
            ["705", "76", "55", "72%"],
            ["760", "50", "37", "74%"],
            ["815", "36", "26", "72%"],
            ["870", "24", "17", "71%"],
            ["925", "13", "8.3", "64%"],
            ["980", "8.3", "5.5", "66%"]
          ]
        },
        "bullets": [
          "Life: ten times longer costs a little over a quarter of the strength up to 870 °C, and about a third above it.",
          "Temperature: every extra 55 °C costs about a third, or more.",
          "So send the metal temperature and the design life with the enquiry. The class alone says little here."
        ]
      },
      {
        "h2": "800, 800H or 800HT: Where Are the Lines?",
        "bullets": [
          "Up to 593 °C (1100 °F): plain [Incoloy 800](/flanges/incoloy-800-flange/), N08800. ASTM B564 puts its normal service there.",
          "Above 593 °C: [800H](/flanges/incoloy-800h-flange/) or 800HT, both with a controlled coarse grain.",
          "800HT instead of 800H: when the designer has used its higher ASME stresses. They apply from 593 to 899 °C (1100–1650 °F).",
          "Upper limits in the ASME code: 816 °C for boilers (Section I) and 982 °C for pressure vessels (Section VIII Division 1)."
        ]
      },
      {
        "h2": "ASTM B564 or ASTM A182?",
        "paragraphs": [
          "Both now cover it. B564 lists N08811 among the nickel alloy forgings. The 2024 edition of A182, the stainless flange standard, lists the same alloy as grade FNIC11, solution treated at 1149–1177 °C. Copy the one your piping class names. The certificate has to repeat it, and the UNS number is the same in both."
        ]
      },
      {
        "h2": "Which Filler Joins 800HT?",
        "paragraphs": [
          "It depends on the temperature again. Special Metals gives Filler Metal 82 or INCO-WELD A electrode for service up to 790 °C (1450 °F). Above that it gives Filler Metal 617 or Electrode 117. Tell the welder the service temperature, not only the grade."
        ]
      },
      {
        "h2": "What Does a Bulk Order of 800HT Need?",
        "paragraphs": [
          "One grain size test per lot, besides the tension test. B564 asks for it on N08810 and N08811, because the coarse grain is what gives the creep strength. Each size counts as a lot of its own.",
          "RFQ line: \"32 weld neck flanges, NPS 8, ASME B16.5 Class 600, raised face, bore for Schedule 80, ASTM B564, dual certified UNS N08810 / N08811, solution annealed at 1149 °C minimum, grain size reported per lot, metal temperature 760 °C, design life 100,000 hours, EN 10204 3.1 certificate.\""
        ]
      },
      {
        "h2": "Reading the 800HT Certificate, and Common Mistakes",
        "bullets": [
          "Both UNS numbers must be on it.",
          "Carbon 0.06–0.10%. Add aluminium and titanium yourself: the sum must be 0.85–1.20%.",
          "Grain size 5 or coarser. ASTM numbers run backwards, so 4 and 3 are coarser and pass, while 6 fails.",
          "Annealing at 1149 °C (2100 °F) or hotter.",
          "Mistake: a certificate with N08811 alone. The piping engineer may then have no B16.5 group to use.",
          "Mistake: taking 800H where 800HT was specified. The drawing may rely on stresses that 800H does not have."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-800h-800ht.pdf",
      "https://store.astm.org/b0564-25.html",
      "https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/incoloy-925-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Which Standard Do You Write for a 925 Flange?",
        "paragraphs": [
          "ASTM B637 for a forging. It covers age-hardening nickel alloys, and N09925 is in its Table 1. ASTM B564, the usual nickel flange standard, does not list it, and B805 is for bar and wire. In a sour line, add NACE MR0175 / ISO 15156 as a line of its own."
        ],
        "table": {
          "caption": "Chemistry of UNS N09925 in ASTM B637-23, Table 1, in %",
          "head": ["Element", "Limit"],
          "rows": [
            ["Nickel", "42.0–46.0"],
            ["Chromium", "19.5–22.5"],
            ["Iron", "22.0 min"],
            ["Molybdenum", "2.5–3.5"],
            ["Copper", "1.5–3.0"],
            ["Titanium", "1.9–2.4"],
            ["Aluminium", "0.1–0.5"],
            ["Carbon", "0.03 max"]
          ]
        }
      },
      {
        "h2": "Annealed or Aged: How Big Is the Difference?",
        "paragraphs": [
          "About three times in yield strength. That is why the condition belongs in the first line of the order, next to the UNS number. Typical elongation falls from 56% to 27%, and the maker's own specification asks for at least 18%."
        ],
        "table": {
          "caption": "Incoloy 925 round bar at room temperature: typical values, and the minimum in Special Metals' own specification HA 46",
          "compact": true,
          "head": ["Condition", "Tensile, MPa", "Yield, MPa", "Hardness"],
          "rows": [
            ["Solution annealed", "685", "271", "76 HRB"],
            ["Solution annealed and aged", "1154", "832", "32 HRC"],
            ["Aged, minimum in SMC spec HA 46", "965", "758", "26–38 HRC"]
          ]
        }
      },
      {
        "h2": "925 or 825 for a Sour Line?",
        "paragraphs": [
          "The two alloys are relatives. 925 is close to 825, with more titanium so that it hardens by ageing. The choice usually comes down to how the flange gets its rating."
        ],
        "bullets": [
          "The flange follows an ASME class: take [Incoloy 825](/flanges/incoloy-825-flange/). It is a B564 forging in Group 3.8 of ASME B16.5, so the class table applies.",
          "The part is designed for its own strength, such as a hanger, a tool joint or a valve part: take 925 in the aged condition.",
          "The drawing asks for more strength than aged 925 has: compare [Inconel 718](/flanges/inconel-718-flange/).",
          "A 925 flange with B16.5 dimensions is possible, but N09925 is in no group of the B16.5 list we checked (from before 2020). Your engineer has to look at the current edition and sign off the rating."
        ]
      },
      {
        "h2": "How Does Aged 925 Behave in H2S?",
        "paragraphs": [
          "In a test by Special Metals, aged 925 at 38 HRC was loaded to its full yield strength of 786 MPa. It sat for 42 days in salt water with acetic acid, saturated with hydrogen sulphide and coupled to steel. It did not crack.",
          "That is a laboratory test on small samples at room temperature. The limits for your line are in NACE MR0175 / ISO 15156, so give the H2S partial pressure, the chloride content and the temperature in the enquiry."
        ]
      },
      {
        "h2": "What Heat Treatment Should the Certificate Show?",
        "bullets": [
          "Step 1, solution anneal: 996–1024 °C (1825–1875 °F) for 30 minutes to 4 hours.",
          "Step 2, ageing: 740 ±14 °C (1365 ±25 °F) for 6 to 9 hours, then furnace cooling to 621 °C (1150 °F). The whole ageing cycle takes 18 hours.",
          "Hardness after ageing: 26–38 HRC in Special Metals' specification. A reading in HRB means the ageing was missed."
        ]
      },
      {
        "h2": "RFQ Line for 925 Flanges in Quantity",
        "paragraphs": [
          "\"16 weld neck flanges, NPS 4, RTJ, dimensions to ASME B16.5 Class 600, ASTM B637 UNS N09925, solution annealed and aged, 26–38 HRC on every piece, NACE MR0175, H2S 0.5 bar, chlorides 60,000 mg/l, 120 °C, rating by purchaser, EN 10204 3.1 certificate with both heat treatment charts.\"",
          "If the flange will be welded, say so before it is aged. Special Metals recommends filler metal 725NDUR with TIG or MIG welding, and advises against stick and submerged arc welding."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Test the hardness of each piece. It takes a minute and catches the worst error, a flange that was never aged.",
          "Read titanium with an analyser: 1.9–2.4% in 925 and 0.6–1.2% in 825. That tells the two apart.",
          "Mistake: \"ASTM B564 N09925\" on the order. The right number is B637.",
          "Mistake: treating the bar minimum as a promise for every forging. Agree the test position and the values for your size.",
          "Mistake: writing \"NACE\" without the service conditions. The limits depend on them."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-925.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/9ba7b77d-4451-4939-bebe-69a3b2d7fd09/astm-b637-23",
      "https://store.astm.org/b0564-25.html",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/nickel-201-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Nickel 200 or 201: Which Side of 315 °C Are You On?",
        "paragraphs": [
          "Up to 315 °C (600 °F) either grade works, and [Nickel 200](/flanges/nickel-200-flange/) has a forging standard of its own. Above 315 °C, the carbon in Nickel 200 slowly comes out along the grain boundaries as graphite and makes the metal brittle. Nickel 201 has too little carbon for that to happen."
        ],
        "table": {
          "caption": "Nickel 200 and 201 for flanges. Special Metals bulletin, ASTM B564 and the ASME B16.5 material groups",
          "head": ["Point", "Nickel 200", "Nickel 201"],
          "rows": [
            ["UNS number", "N02200", "N02201"],
            ["Carbon, max", "0.15%", "0.02%"],
            ["ASME Section VIII limit", "315 °C", "677 °C"],
            ["Forging in ASTM B564", "Yes", "Not listed"],
            ["ASME B16.5 group", "3.2, forging and plate", "3.3, plate only"],
            ["Yield strength, annealed", "105 MPa min in B564", "70–170 MPa, typical range"]
          ]
        }
      },
      {
        "h2": "How Do You Order a 201 Flange if B564 Leaves It Out?",
        "paragraphs": [
          "Pick the route by flange type, and write it on the order. A quotation that says \"ASTM B564 N02201\" needs a question back, because that line does not exist."
        ],
        "bullets": [
          "Blind flange: cut from plate to ASTM B162 N02201. It is the only form of 201 in the ASME B16.5 list we checked, which is from an edition before 2020. The standard allows plate for blind flanges and for reducing flanges without a hub.",
          "Weld neck or slip-on: a forging to ISO 9725 or DIN 17754, the two forging standards Special Metals names for 201. Your engineer approves the rating.",
          "[Lap joint](/flanges/lap-joint-flanges/): a 201 stub end with a loose steel flange behind it. The caustic touches only nickel, and the steel flange has a normal class rating."
        ]
      },
      {
        "h2": "Can One Forging Be Certified as Both 200 and 201?",
        "paragraphs": [
          "Sometimes. The other chemical limits are the same, so nickel with 0.02% carbon also fits Nickel 200. Strength is the hurdle. B564 asks Nickel 200 forgings for 380 MPa tensile and 105 MPa yield, and annealed low-carbon nickel can fall short of both.",
          "If you want the dual certificate, agree it before forging starts. Nobody can add the strength later."
        ]
      },
      {
        "h2": "Why Do Caustic Soda Plants Use Nickel?",
        "paragraphs": [
          "Nickel resists caustic soda at every strength, up to the molten salt. Below 50% the attack is negligible, even at the boiling point. Where the metal runs above 315 °C, 201 takes over from 200.",
          "Ask your process team about chlorates. Special Metals warns that chlorates in the caustic raise the corrosion rate, so put the figure in the enquiry."
        ]
      },
      {
        "h2": "What Harms a Nickel 201 Flange?",
        "bullets": [
          "Sulphur. Above 315 °C it makes nickel brittle along the grain boundaries. For hot gas with sulphur, compare [Inconel 600](/flanges/inconel-600-flange/).",
          "Lead, tin and zinc, when the nickel is heated. Clean off marking paint, cutting oil and shop dirt before welding, and do not put galvanised steel flanges on a hot nickel line.",
          "Ammonia solutions stronger than about 1%.",
          "Dry chlorine above 540 °C and dry hydrogen chloride above 510 °C. Below those figures nickel handles both in continuous service."
        ]
      },
      {
        "h2": "RFQ Lines for a Caustic Plant",
        "paragraphs": [
          "Blinds: \"30 blind flanges, NPS 3, ASME B16.5 Class 150, raised face, cut from plate to ASTM B162 UNS N02201, annealed, EN 10204 3.1 certificate.\"",
          "Loose flange sets: \"60 sets, NPS 4: stub end, Schedule 10S, ASTM B366 UNS N02201, with lap joint flange, ASME B16.5 Class 150, ASTM A105, zinc-free paint.\" Order in sets, so the stub ends and the flanges arrive in equal numbers."
        ]
      },
      {
        "h2": "How Do You Tell 201 From 200 on Arrival?",
        "paragraphs": [
          "Not with a handheld XRF analyser. The two grades differ only in carbon, and XRF cannot measure carbon. Use the certificate, and check that the heat number stamped on the flange is the one on the paper."
        ],
        "bullets": [
          "The carbon line must read 0.02% or less. \"Nickel 99.0% min\" alone proves nothing, since both grades have it.",
          "Handle the gasket face with care. Annealed nickel is soft, and a scratch across the face can become a leak path.",
          "Mistake: ordering \"pure nickel flanges\" with no UNS number. The supplier can then send 200 and still be right.",
          "Mistake: using 200 for a spare on a line that runs at 350 °C."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/nickel-200.pdf",
      "https://store.astm.org/b0564-25.html",
      "https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/ss-317-flange': {
    "updated": "2026-12-26",
    "sections": [
      {
        "h2": "317 or 317L: Which One Is on Your Drawing?",
        "paragraphs": [
          "They are two grades with two class tables. 317 is stronger on paper and sits in Group 2.2 of ASME B16.5. 317L has less carbon, so it is the safer one to weld, and it sits in Group 2.3 with 316L. The same Class 150 flange is allowed less pressure in 317L."
        ],
        "table": {
          "caption": "317 and 317L next to 316L. ASTM A182-24 limits and the ASME B16.5 material groups",
          "compact": true,
          "head": ["Point", "316L", "317", "317L"],
          "rows": [
            ["A182 grade", "F316L", "F317", "F317L"],
            ["UNS number", "S31603", "S31700", "S31703"],
            ["Molybdenum, %", "2.0–3.0", "3.0–4.0", "3.0–4.0"],
            ["Carbon, max %", "0.030", "0.08", "0.030"],
            ["Tensile, min MPa", "485", "515", "485"],
            ["Yield, min MPa", "170", "205", "170"],
            ["B16.5 group", "2.3", "2.2", "2.3"]
          ]
        },
        "bullets": [
          "One forging can meet both. Rolled Alloys says a little nitrogen commonly brings 317L up to the strength of 317. If your drawing says 317 and the joint is welded, ask for F317 / F317L on one certificate."
        ]
      },
      {
        "h2": "How Much Better Than 316L Is It?",
        "paragraphs": [
          "Only a little. Outokumpu describes the gain in pitting and crevice corrosion as \"slightly higher\". The pitting index (PRE) shows the size of the step: 24 for 316L, 28 for 317L, 34 for 904L and 35 for duplex 2205.",
          "So 317L suits a line where 316L almost lasts. If your 316L flanges pitted badly, moving to 317L may only buy time. Compare [904L](/904l-stainless-steel-flange/) or [duplex 2205](/duplex-2205-f51-f60-flange/) before you place a large order."
        ]
      },
      {
        "h2": "Where Is 317 Used?",
        "paragraphs": [
          "Rolled Alloys lists pulp and paper plants and power station condensers among its uses. Outokumpu says the grade is used mainly in the USA and Asia. A European drawing may never mention it, or may call it 1.4438, which is the EN number of 317L."
        ]
      },
      {
        "h2": "Can You Put 317L Flanges in a 316L Line?",
        "paragraphs": [
          "Yes, if your engineer accepts it. 317L and 316L share the same B16.5 group, so the class rating stays as it was. Ask your welding engineer for a filler with at least the molybdenum of 317L, so the weld is not the weak spot.",
          "The other direction is a downgrade. Do not let a 316L flange replace one of 317L because the stamp looks similar."
        ]
      },
      {
        "h2": "Do 317L Flanges Have Their Own Dimensions?",
        "paragraphs": [
          "No. ASME B16.5 sets the dimensions by size, class and type, not by grade. So a 317L flange bolts to a 316L flange of the same size and class. The figures for every class are in the [flange dimension chart](/flange-dimension-chart/), and the [flange weight chart](/flange-weight-chart/) helps you plan the freight."
        ]
      },
      {
        "h2": "How Should a Bulk Order Be Split?",
        "paragraphs": [
          "By grade first, then by size. A182 asks for one tension test per heat on austenitic grades, so a hundred flanges from two heats need two test results. Ask the supplier how many heats the order will use, and get the list with the packing slip.",
          "RFQ line: \"100 slip-on flanges, NPS 6, ASME B16.5 Class 150, raised face, ASTM A182 F317 / F317L dual certified, solution annealed, heat numbers listed per piece, EN 10204 3.1 certificate.\""
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Read molybdenum with an analyser: 3.0% or more. A reading near 2% means the flange is 316.",
          "316 ends at 3.0% molybdenum and 317 starts there. On a borderline reading look at chromium too: 16–18% in 316, 18–20% in 317.",
          "Carbon needs the certificate. XRF cannot see it.",
          "Mistake: taking the 317 class table for an L-grade flange.",
          "Mistake: choosing 317L for seawater. Its pitting index of 28 is far below the 43 of [super duplex 2507](/duplex-2507-f53-f55-flange/) and [254 SMO](/flanges/254-smo-6mo-flange/)."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.outokumpu.com/en/products/product-ranges/ultra",
      "https://www.rolledalloys.com/wp-content/uploads/317L_DS_USA_English.pdf",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html",
      "https://www.outokumpu.com/en/products/product-ranges/forta"
    ]
  },
  'flanges/alloy-28-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Which Standards Cover Alloy 28?",
        "paragraphs": [
          "Pipe, plate, bar and fittings, but not flanges. Alleima, which makes the alloy as Sanicro 28, lists the standards below and names none for a flange forging. (Its VdTÜV data sheet 483 does cover rolled and forged steel, which helps on European projects.) ASTM B462, the standard for forged nickel alloy pipe flanges, lists alloy 31 but not alloy 28."
        ],
        "table": {
          "caption": "Standards for UNS N08028 (1.4563) by product form, from the Alleima datasheet",
          "head": ["Form", "Standard"],
          "rows": [
            ["Seamless pipe and tube", "ASTM B668, EN 10216-5"],
            ["Plate, sheet and strip", "ASTM B709, EN 10088-2"],
            ["Bar", "EN 10088-3, EN 10272"],
            ["Butt weld fittings, stub ends", "ASTM A403, with the strength of B668"],
            ["Forged flange", "None named: agree the terms on the order"]
          ]
        }
      },
      {
        "h2": "Solid Alloy 28 Flange, or a Stub End Behind a Steel Flange?",
        "paragraphs": [
          "For most lines, look at the stub end first. Only the stub touches the acid. At NPS 4, Class 150, that is about 1.6 kg of alloy 28 instead of 6.6 kg in a solid weld neck. The loose [lap joint flange](/flanges/lap-joint-flanges/) behind it can be carbon steel or 304 with a normal ASME B16.5 rating. That matters, because the B16.5 list we checked, from an edition before 2020, has no group for N08028."
        ],
        "figure": {
          "src": "/diagrams/stub-end-or-solid-flange.svg",
          "alt": "Sections of a solid alloy 28 weld neck flange, about 6.6 kg, and an alloy 28 stub end of about 1.6 kg with a loose steel flange",
          "width": 640,
          "height": 480,
          "caption": "NPS 4, Class 150, drawn to scale. Finished weights worked out by us from the ASME B16.5 and B16.9 dimensions for Schedule 10S and 8.0 g/cm³."
        },
        "bullets": [
          "Take the stub end and loose flange for steady lines that are opened often. The flange turns, so the bolt holes always line up.",
          "Do not take it where the line vibrates or cycles. Wermac puts the fatigue life of a lap joint at about one tenth of a weld neck.",
          "Take a solid alloy 28 flange when the outside gets wet with acid too, or the loads are high. Agree four things in writing: chemistry of N08028, strength as B668, solution annealing at 1100–1160 °C with a water quench, and who approves the rating."
        ]
      },
      {
        "h2": "How Does It Compare With 904L and Alloy 20?",
        "paragraphs": [
          "In hot, dirty phosphoric acid and in hot caustic it corrodes at a fraction of the rate. That is what it was developed for."
        ],
        "table": {
          "caption": "Corrosion rates in mm per year, laboratory tests published by Alleima for Sanicro 28",
          "head": ["Medium", "Alloy 28", "904L", "Third alloy"],
          "rows": [
            ["95% superphosphoric acid, 200 °C", "0.03", "0.10", "0.23 (alloy 20)"],
            ["43% caustic soda, 135 °C", "0.074", "0.301", "0.397 (alloy 800)"],
            ["43% caustic soda with 6.7% salt, 135 °C", "0.045", "0.349", "0.283 (alloy 800)"]
          ]
        },
        "bullets": [
          "Cracking: in boiling 43% caustic with 6.7% salt, alloy 28 had no cracks after 500 hours. 904L and alloy 800 had both cracked."
        ]
      },
      {
        "h2": "When Is Another Alloy the Better Choice?",
        "bullets": [
          "You need a forged flange with an ASTM standard and a B16.5 class: [alloy 31](/flanges/alloy-31-flange/) (N08031) has both. It is in B564 and in Group 3.13.",
          "Seawater: Alleima itself rates [super duplex 2507](/duplex-2507-f53-f55-flange/) above alloy 28 there.",
          "Strong hydrochloric acid: look at the [Hastelloy B and C grades](/hastelloy-flanges/).",
          "Metal temperatures near 600 °C for long periods: alloy 28 is not meant for them. ASME Section VIII stops at 455 °C (850 °F)."
        ]
      },
      {
        "h2": "RFQ for a Phosphoric Acid Line",
        "paragraphs": [
          "\"80 sets, NPS 4, Class 150. Stub end: alloy 28, UNS N08028, ASTM A403, Schedule 10S, long pattern to ASME B16.9. Lap joint flange: ASME B16.5, ASTM A105, painted. EN 10204 3.1 certificate for both parts.\"",
          "Add the acid details, because they decide the alloy: concentration, temperature, chlorides, fluorides and solids. Say how many spare sets you want too, so that they can come from the same heats."
        ]
      },
      {
        "h2": "Checks and Mistakes With Alloy 28",
        "bullets": [
          "Analyser readings to expect, as nominal values: chromium 27%, nickel 31%, molybdenum 3.5%, copper 1.0%. 904L has less chromium and nickel.",
          "Carbon 0.020% or less, from the certificate.",
          "Mistake: \"ASTM B462 N08028\" or \"ASTM B564 N08028\" on a quotation. Neither standard lists it.",
          "Mistake: reading \"28\" as a grade of duplex. Alloy 28 is fully austenitic, with 31% nickel.",
          "Mistake: ordering stub ends without the matching flanges. The bore of the flange has to clear the radius of the stub."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/sanicro-28/",
      "https://store.astm.org/standards/b462",
      "https://store.astm.org/b0564-25.html",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html",
      "https://www.wermac.org/flanges/flanges_welding-neck_socket-weld_lap-joint_screwed_blind.html",
      "https://www.wermac.org/flanges/dimensions_welding-neck-flanges_asme-b16-5.html",
      "https://law.resource.org/pub/us/cfr/ibr/002/asme.b16.9.2003.pdf"
    ]
  },
  'flanges/duplex-2304-flange': {
    "updated": "2026-12-27",
    "sections": [
      {
        "h2": "F68 or F60: Which Grade Is Duplex 2304?",
        "paragraphs": [
          "F68. ASTM A182 lists UNS S32304 as grade F68. F60 is a different steel: it is duplex 2205 (S32205). The two are easy to mix up on a quotation, so read the certificate. If it says F60, you are holding 2205."
        ],
        "table": {
          "caption": "F68 (2304) and F60 (2205) in ASTM A182-24, in %",
          "head": ["Element", "F68, duplex 2304", "F60, duplex 2205"],
          "rows": [
            ["UNS number", "S32304", "S32205"],
            ["Chromium", "21.5–24.5", "22.0–23.0"],
            ["Nickel", "3.0–5.5", "4.5–6.5"],
            ["Molybdenum", "0.05–0.60", "3.0–3.5"],
            ["Nitrogen", "0.05–0.20", "0.14–0.20"]
          ]
        },
        "bullets": ["Molybdenum separates them at once: about 0.3% in 2304 and at least 3% in 2205."]
      },
      {
        "h2": "Does 2304 Replace 316L?",
        "paragraphs": [
          "In many lines, yes. It resists pitting about as well (PRE 26 against 24) and has more than twice the yield strength: 400 MPa against 170 for plate to ASTM A240. The clear gain is in stress corrosion cracking. In dilute, oxygen-bearing chloride water Alleima stops 304L and 316L at 60 °C, and takes 2304 to about 125 °C."
        ],
        "table": {
          "caption": "Corrosion in mm per year, laboratory tests by Alleima on SAF 2304 and 316L",
          "head": ["Acid", "2304", "316L"],
          "rows": [
            ["10% sulphuric, 60 °C", "0.10", "0.66"],
            ["10% sulphuric, 80 °C", "0.20", "7.9"],
            ["10% formic, boiling", "0.04", "0.19"],
            ["50% phosphoric, 100 °C", "0.04", "0.21"],
            ["30% phosphoric, boiling", "0.10", "0.07"],
            ["20% sulphuric, 30 °C", "0.20", "0.02"]
          ]
        },
        "bullets": [
          "The last two rows show the limit: 316L does better in some acids. Match the row to your medium, not to the grade name."
        ]
      },
      {
        "h2": "Does the Extra Strength Give a Higher Class?",
        "paragraphs": [
          "No. ASME B16.5 does not list S32304, so an F68 flange has no class table at all. (That is from a list older than the 2020 edition. If your contract names B16.5-2025, have it checked there.) Your engineer has to set the rating. The way round it is a listed grade on [2304 pipe](/seamless-pipes/duplex-2304-seamless-pipe/): [2205 flanges](/duplex-2205-f51-f60-flange/) (F51, Group 2.8), or [316L](/316l-stainless-steel-flange/) where its corrosion resistance is enough.",
          "Ask which one your project allows before you send the RFQ. It changes the grade, the quantity and the bolting on the order."
        ]
      },
      {
        "h2": "How Hot Can 2304 Run?",
        "paragraphs": [
          "Stay below 280 °C. Long exposure above that lowers the impact strength. VdTÜV sets 280 °C as the maximum for pressure vessels, and Outokumpu gives these minimum yield strengths for plate to EN 10028-7:"
        ],
        "table": {
          "caption": "Minimum yield strength (Rp0.2) at temperature, plate to EN 10028-7. Outokumpu Forta datasheet",
          "head": ["Temperature", "2304, MPa", "2205, MPa"],
          "rows": [
            ["100 °C", "330", "360"],
            ["150 °C", "300", "335"],
            ["200 °C", "280", "315"],
            ["250 °C", "265", "300"]
          ]
        }
      },
      {
        "h2": "RFQ Line and Bulk Notes for 2304 Flanges",
        "paragraphs": [
          "\"60 weld neck flanges, NPS 8, dimensions to ASME B16.5 Class 150, raised face, bore for Schedule 10S, ASTM A182 F68 (UNS S32304), solution annealed and water quenched, design 12 bar at 90 °C, rating by purchaser, EN 10204 3.1 certificate.\"",
          "A182 wants one tension test per heat on duplex grades, so ask how many heats the order will use. If 2205 flanges are on the same order, have the two packed in separate crates. After pickling they look the same."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Read the stamp: F68 and S32304. Then check molybdenum with an analyser.",
          "The heat treatment line should show 925–1050 °C and a quench in water or another liquid.",
          "Mistake: \"Duplex 2304, A182 F60\". The two halves of that line contradict each other.",
          "Mistake: using 2304 for seawater because it is a duplex. With a PRE of 26 it is a neighbour of 316L.",
          "Mistake: comparing it with [lean duplex 2101](/flanges/lean-duplex-2101-flange/) by strength alone. Compare the corrosion data for your fluid."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-2304/",
      "https://www.outokumpu.com/en/products/product-ranges/forta",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/titanium-grade-2-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Does ASME B16.5 Cover Titanium Flanges?",
        "paragraphs": [
          "Up to the 2020 edition, only in their shape. You can have a Grade 2 flange with Class 150 thickness and bolt holes. But the material groups hold steels, stainless steels and nickel alloys, and no titanium, so there is no pressure table. Your engineer calculates the rating.",
          "The current edition is B16.5-2025. Some suppliers write that it adds titanium Grades 2 and 5. We could not confirm that from the pages ASME publishes, so have your engineer look in the edition your contract names before the rating is fixed.",
          "Two things make that calculation different from steel. Titanium loses strength fast as it warms up (see the table). It is also about half as stiff: 105 GPa against 200 GPa for 317L stainless. A flange with steel dimensions therefore bends more under the same bolt load."
        ]
      },
      {
        "h2": "How Fast Does Grade 2 Lose Strength?",
        "paragraphs": ["At 200 °C a little over half of the yield strength is left, and at 300 °C about a third."],
        "table": {
          "caption": "Typical strength of titanium Grade 2 by temperature, converted from the Rolled Alloys datasheet",
          "head": ["Temperature, °C", "Tensile, MPa", "Yield, MPa", "Yield against 20 °C"],
          "rows": [
            ["20", "483", "345", "100%"],
            ["100", "386", "255", "74%"],
            ["200", "283", "193", "56%"],
            ["300", "228", "124", "36%"],
            ["400", "186", "90", "26%"]
          ]
        }
      },
      {
        "h2": "F-2 or F-2H: What Is the Difference?",
        "paragraphs": [
          "One number on paper. Forged Grade 2 is ordered to ASTM B381 as F-2. F-2H is the same titanium with a higher guaranteed tensile strength: 58 ksi (400 MPa) instead of 50 ksi (345 MPa). ASTM says H material may always be certified as the plain grade too, and that it is meant mainly for pressure vessels.",
          "For a pressure flange, ask for F-2 / F-2H on one certificate. Your engineer can then use the higher figure, and the flange still fits a drawing that says Grade 2."
        ]
      },
      {
        "h2": "Solid Titanium, or a Titanium Stub End With a Steel Flange?",
        "paragraphs": [
          "A [lap joint](/flanges/lap-joint-flanges/) set is worth a look for larger sizes. The titanium stub end touches the fluid, and a loose steel flange behind it carries the bolts. The steel flange has an ordinary B16.5 rating, and the set needs only about a quarter to a third of the titanium."
        ],
        "table": {
          "caption": "Titanium in one finished piece, in kg. Class 150, Schedule 10S, stub end in the long pattern. Worked out by us from the ASME B16.5 and B16.9 dimensions at 4.51 g/cm³",
          "head": ["Size", "Solid weld neck", "Stub end"],
          "rows": [
            ["NPS 2", "1.4", "0.4"],
            ["NPS 4", "3.8", "0.9"],
            ["NPS 6", "5.6", "1.9"],
            ["NPS 8", "9.2", "2.8"]
          ]
        },
        "bullets": [
          "Choose the lap joint set for steady pressure, sizes that are opened often, and big orders.",
          "Choose solid titanium flanges for lines that vibrate or cycle, and where the outside also sits in seawater or acid.",
          "Keep the steel flange dry, or coat it. Wet contact between steel and titanium speeds up rust on the steel."
        ]
      },
      {
        "h2": "Chlorine and Brine: When Is Grade 2 Wrong?",
        "bullets": [
          "Dry chlorine gas: never. At 30 °C Rolled Alloys reports rapid attack and ignition. Titanium needs some moisture to keep its oxide film.",
          "Wet chlorine, 10–88 °C: excellent, below 0.001 mm a year.",
          "Hot, acidic brine: crevice corrosion can start under the gasket. It depends on temperature and pH. Compare [Grade 7](/flanges/titanium-grade-7-flange/), which holds 0.12–0.25% palladium, or [Grade 12](/flanges/titanium-grade-12-flange/). For more strength compare [Grade 5](/flanges/titanium-grade-5-flange/), and for softer stub ends [Grade 1](/flanges/titanium-grade-1-flange/).",
          "Boiling 90% nitric acid: Grade 2 lost 0.03–0.17 mm a year, where 304L lost about 4 mm or more."
        ]
      },
      {
        "h2": "RFQ Lines for Titanium Flanges in Quantity",
        "paragraphs": [
          "Solid: \"20 weld neck flanges, NPS 6, dimensions to ASME B16.5 Class 150, flat face, ASTM B381 F-2 / F-2H (UNS R50400), annealed, design 8 bar at 80 °C, rating by purchaser, EN 10204 3.1 certificate.\"",
          "Lap joint: \"20 sets, NPS 6, Class 150: stub end in titanium Grade 2, with lap joint flange to ASME B16.5 in ASTM A105, painted.\"",
          "Compare offers by the piece. Titanium weighs 4.5 g/cm³ against about 8 for stainless, so a comparison by the kilogram misleads."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Weigh one piece. It should come to a little over half of the same flange in stainless steel.",
          "Check oxygen (0.25% max) and iron (0.30% max) on the certificate. They set the strength of pure titanium.",
          "Look at the colour of any weld on a stub end. Ask your welding engineer which colours your specification accepts.",
          "Mistake: writing ASTM B265 for a forged flange. B265 is for sheet and plate, and B381 is for forgings.",
          "Mistake: ordering \"Class 150, B16.5\" and reading the pressure from a steel table."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/a4e1494c-76aa-4149-b65b-87ad47e46fbf/astm-b381-21",
      "https://www.rolledalloys.com/wp-content/uploads/TiGrade2_DS_USA-1.pdf",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html",
      "https://www.asme.org/getmedia/5cc627a0-d379-4186-89b4-4f552381a98f/b16-5_pipe-flanges-and-flanged-fittings-2020.pdf",
      "https://www.rolledalloys.com/wp-content/uploads/317L_DS_USA_English.pdf",
      "https://www.wermac.org/flanges/flanges_welding-neck_socket-weld_lap-joint_screwed_blind.html",
      "https://www.wermac.org/flanges/dimensions_welding-neck-flanges_asme-b16-5.html",
      "https://law.resource.org/pub/us/cfr/ibr/002/asme.b16.9.2003.pdf"
    ]
  },
  'hastelloy-flanges': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Which Hastelloy Grade Fits Your Medium?",
        "paragraphs": [
          "Start with one question: is the acid oxidising or reducing? The B grades have almost no chromium and handle reducing hydrochloric acid. The C grades have chromium and take oxidisers. X is not for acid at all: it is a furnace alloy."
        ],
        "table": {
          "caption": "Hastelloy grades for flanges, by service. Uses from the producer datasheets cited on each grade page; groups from the ASME B16.5 material list",
          "head": ["Medium or service", "Grade and UNS number", "B16.5 group"],
          "rows": [
            [
              "Hydrochloric acid with no oxidiser",
              "[B-3](/flanges/hastelloy-b3-flange/), N10675. On older drawings [B-2](/flanges/hastelloy-b2-flange/), N10665",
              "3.7"
            ],
            ["Mixed acids, general chemical duty", "[C-276](/flanges/hastelloy-c276-flange/), N10276", "3.8"],
            ["Ferric or cupric salts, chlorine, strong oxidisers", "[C-22](/flanges/hastelloy-c22-flange/), N06022", "3.8"],
            ["Sulphuric, hydrofluoric and dilute hydrochloric acid", "[C-2000](/flanges/hastelloy-c2000-flange/), N06200", "3.8"],
            ["Hot gas and furnaces, no wet acid", "[X](/flanges/hastelloy-x-flange/), N06002", "3.9, plate only"]
          ]
        }
      },
      {
        "h2": "What Do You Write: Hastelloy, UNS or ASTM?",
        "paragraphs": [
          "Write the UNS number and the standard. Hastelloy is a trade name of Haynes International, so other mills cannot print it on their certificate even when the alloy is the same. \"Hastelloy flange\" with no letter or number is not an order anyone can fill.",
          "Two ASTM standards cover these forgings. B564 is for nickel alloy forgings in general. B462 is for forged pipe flanges and fittings in corrosive service, and it is the one ASME B16.5 pairs with B-2, B-3, C-276, C-22 and C-2000. Copy the number from your piping class, and check that the certificate shows the same one."
        ]
      },
      {
        "h2": "Do All Hastelloy Flanges Share One Pressure Table?",
        "paragraphs": [
          "No, there are three. The B grades follow Group 3.7, the C grades Group 3.8, and X follows Group 3.9. C-276, C-22 and C-2000 are in the same group, so changing between them does not change the class. Moving from C-276 to B-3 does move you to another table."
        ]
      },
      {
        "h2": "How Do You Order Several Grades in One RFQ?",
        "paragraphs": [
          "Give each grade its own line, even at the same size and class. After machining they look alike, and a mixed crate is the expensive mistake of this family. Ask for the UNS number to be stamped on every flange and written on the crate."
        ],
        "bullets": [
          "Line 1: \"12 weld neck flanges, NPS 3, ASME B16.5 Class 300, raised face, Schedule 40S bore, ASTM B564 UNS N10276, EN 10204 3.1.\"",
          "Line 2: \"12 weld neck flanges, NPS 3, ASME B16.5 Class 300, raised face, Schedule 40S bore, ASTM B564 UNS N10675, EN 10204 3.1.\"",
          "Tests: B564 counts one heat, one size and one condition as a lot, with one tension test each. Fewer sizes and fewer heats mean fewer tests to review.",
          "Add the bolts and gaskets at the same time. [C-22 fasteners](/hastelloy-c22-fasteners/) are on their own page."
        ]
      },
      {
        "h2": "Where Does Money Get Wasted on Hastelloy Flanges?",
        "bullets": [
          "Solid alloy where only the inside gets wet. With a C-276 stub end and a loose steel flange, the fluid touches alloy and the steel stays outside. See [lap joint flanges](/flanges/lap-joint-flanges/).",
          "Higher class than needed. Check the real pressure against Group 3.7 or 3.8 before you copy a class from the old steel line.",
          "C-276 in a line that 904L can handle. For cool sulphuric acid compare [904L flanges](/904l-stainless-steel-flange/) first.",
          "B-2 on a repeat order. B-3 is the newer alloy and keeps its properties better after welding and hot forming. Ask your engineer to approve the change once, for all later orders."
        ]
      },
      {
        "h2": "Checks on Arrival for Mixed Alloy Lots",
        "bullets": [
          "Run an analyser over every piece and read molybdenum first: about 28% in the B grades, 12–17% in the C grades and about 9% in X.",
          "Then read chromium. It is 1–3% in B-3, about 16% in C-276 and 20–24% in C-22 and C-2000.",
          "Match the heat number on the flange to the certificate before the crates are split between sites.",
          "Keep the pieces apart from carbon steel in the store. Rust and grinding dust leave iron on the face, and iron salts are what the B grades cannot stand."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://store.astm.org/b0564-25.html",
      "https://store.astm.org/standards/b462",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html",
      "https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22"
    ]
  },
  'flanges/lean-duplex-2101-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "What Do You Write on a 2101 Flange Order?",
        "paragraphs": [
          "ASTM A182 F69, UNS S32101. In European orders the same steel is 1.4162. LDX 2101 is an Outokumpu trade name, so do not make it a condition. A quotation that says only \"2101\" leaves the standard open. Ask for F69 on the certificate and on the stamp.",
          "The recipe is unusual, and that helps you on arrival. Most of the nickel is replaced by manganese and nitrogen:"
        ],
        "table": {
          "caption": "F69 next to the two grades it is compared with. ASTM A182-24, in %",
          "compact": true,
          "head": ["Element", "F69", "F304L", "F316L"],
          "rows": [
            ["Chromium", "21–22", "18–20", "16–18"],
            ["Nickel", "1.35–1.70", "8–13", "10–15"],
            ["Molybdenum", "0.10–0.80", "None", "2–3"],
            ["Manganese", "4–6", "2 max", "2 max"],
            ["Nitrogen", "0.20–0.25", "0.10 max", "0.10 max"]
          ]
        }
      },
      {
        "h2": "Can 2101 Replace 304L or 316L?",
        "paragraphs": [
          "It can replace 304L in most lines, and 316L only in some. Do not decide by the pitting index. 2101 scores 26 and 316L scores 24, yet Outokumpu, which makes both, puts the real pitting resistance of 2101 between 304L and 316L. The index is a rough guide, and here it points the wrong way.",
          "Where it clearly wins is strength and chloride cracking:"
        ],
        "table": {
          "caption": "2101 against 316L and 2205. Outokumpu datasheets; yield is the ASTM A240 minimum for plate over 5 mm",
          "compact": true,
          "head": ["Test or value", "316L", "2101", "2205"],
          "rows": [
            ["Pitting index (PRE)", "24", "26", "35"],
            ["Yield strength", "170 MPa", "450 MPa", "450 MPa"],
            ["25% salt water, 106 °C, 1,000 h", "Cracked", "No crack", "No crack"],
            ["40% calcium chloride, 100 °C, 500 h", "Cracked", "No crack", "No crack"],
            ["45% magnesium chloride, 155 °C, 24 h", "Cracked", "Cracked", "Cracked"]
          ]
        }
      },
      {
        "h2": "Where Does 2101 Do Better Than 316L?",
        "paragraphs": [
          "In hot alkaline liquor, for example in a pulp mill. Outokumpu reports from working digesters and liquor heaters that chromium helps there and that molybdenum is harmful in hot alkali. So 2101 and 2304, with little molybdenum, generally do better than both the standard and the higher-alloyed austenitic grades.",
          "The maker's list of uses fits that picture: storage tanks, water heaters, floodgates and bridges, paper machines, digesters, and flanges and valves. Seawater is not on it. For seawater go to [super duplex 2507](/duplex-2507-f53-f55-flange/). [2205](/duplex-2205-f51-f60-flange/) is the step between the two."
        ]
      },
      {
        "h2": "What Are the Temperature Limits of 2101?",
        "paragraphs": [
          "Take care above 250 °C, and keep it away from 350–500 °C, where duplex steels turn brittle. Inside those limits it stays strong. At 250 °C the minimum yield of 2101 plate is still higher than the 300 MPa of 2205."
        ],
        "table": {
          "caption": "Minimum strength of 2101 plate when hot, EN 10028-7 values from the Outokumpu Forta datasheet",
          "head": ["Temperature", "Yield, MPa", "Tensile, MPa"],
          "rows": [
            ["100 °C", "380", "590"],
            ["150 °C", "350", "560"],
            ["200 °C", "330", "540"],
            ["250 °C", "320", "540"]
          ]
        },
        "bullets": [
          "In the cold: plate must absorb 40 J at 20 °C and 27 J at −40 °C. For 2205 plate it is 100 J and 40 J. If your line sees frost, ask for an impact test on the forging."
        ]
      },
      {
        "h2": "Which Pressure Class Does an F69 Flange Have?",
        "paragraphs": [
          "None in the list we checked. ASME B16.5 puts F51, F53 and F55 in Group 2.8, but F69 is not there. Our copy of the list is older than the 2020 edition, so ask your engineer to look at the edition in your contract. Without a group, \"Class 150\" gives you the size and the bolt holes, and your engineer sets the pressure.",
          "If the project needs a listed grade, put an F51 flange on the 2101 pipe. It is in Group 2.8, and Outokumpu names the same filler, 22 9 3 NL, for both steels. If you are still choosing between the lean grades, read [duplex 2304 (F68)](/flanges/duplex-2304-flange/) too."
        ]
      },
      {
        "h2": "How Is F69 Welded to Pipe?",
        "paragraphs": [
          "With a duplex filler, 23 7 NL or 22 9 3 NL, and no preheat. Let the joint cool below 150 °C between passes. After welding with filler no heat treatment is normally needed, but the heat tint has to come off, for example by pickling.",
          "2101 can also be welded to carbon steel. Outokumpu recommends a duplex filler there and names a 23Cr-13Ni-2Mo filler as the alternative."
        ]
      },
      {
        "h2": "Bulk RFQ Line for 2101 Flanges",
        "paragraphs": [
          "\"100 slip-on flanges, NPS 6, dimensions to ASME B16.5 Class 150, flat face, ASTM A182 F69 (UNS S32101), solution annealed at 1020 °C or higher and water quenched, rating by purchaser, EN 10204 3.1 certificate.\"",
          "For tank nozzles and water lines, say which flanges sit under water and which stay dry. That decides whether the whole order needs 2101."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Read manganese and nickel with an analyser. About 5% manganese and 1.5% nickel is correct for F69. Goods inwards often takes it for a wrong alloy.",
          "A magnet holds on it, as on every duplex steel. That separates it from 304L and 316L in one second.",
          "Mistake: ordering \"duplex flanges\" with no grade. 2101, 2304, 2205 and 2507 are all duplex.",
          "Mistake: sending 2101 where the drawing says 2205. They look the same, but 2205 has at least 2.5% molybdenum.",
          "Mistake: comparing the price per kilogram only. In a designed flange the higher strength can save weight, but a flange to B16.5 dimensions weighs the same in any duplex."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.outokumpu.com/en/products/product-ranges/forta",
      "https://www.outokumpu.com/en/products/product-ranges/supra",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/hyper-duplex-s32707-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Is There a Standard for S32707 Flanges?",
        "paragraphs": [
          "Not in ASTM A182, the usual flange standard. S32707 is a tube alloy. Alleima sells it as SAF 2707 HD in seamless tube and names ASTM A789 and A790, both for tube and pipe. The A182-24 grade list has no S32707, so nobody can certify a flange as \"A182 S32707\"."
        ],
        "table": {
          "caption": "What exists in each steel. ASTM A182-24, Alleima datasheets and the ASME B16.5 group list",
          "compact": true,
          "head": ["Point", "S32707 (hyper duplex)", "S32750 (2507)"],
          "rows": [
            ["EN number", "1.4658", "1.4410"],
            ["Tube and pipe standard", "ASTM A789, A790", "ASTM A789, A790"],
            ["Forged flange standard", "None in ASTM", "ASTM A182, grade F53"],
            ["Group in ASME B16.5", "None", "2.8"],
            ["Pitting index, minimum", "48", "42.5"],
            ["Tube yield, thin wall", "700 MPa", "550 MPa"]
          ]
        }
      },
      {
        "h2": "What Do You Bolt to S32707 Pipe?",
        "paragraphs": [
          "In most cases a [super duplex 2507 flange](/duplex-2507-f53-f55-flange/) in F53. The maker did the same thing in its own test: the S32707 tubes were welded into tube sheets of S32750, which is 2507. F53 has an ASTM grade, a pressure class and a known welding procedure. [Super duplex S32760](/flanges/super-duplex-s32760-flange/), grade F55, is the other ASTM option at this strength.",
          "It is a trade-off, so get it approved. The flange then resists less than the pipe, and the face under the gasket is the first place to look at. Ask the pipe supplier which filler they accept for the joint between the two steels. The pipe itself is on our page for [S32707 seamless pipe](/seamless-pipes/hyper-duplex-s32707-seamless-pipe/)."
        ],
        "figure": {
          "src": "/diagrams/s32707-pipe-f53-flange.svg",
          "alt": "Weld neck flange in super duplex 2507, ASTM A182 F53, welded to hyper duplex S32707 pipe. The gasket face of the flange is marked as the first place to look at",
          "width": 640,
          "height": 549,
          "caption": "Two steels in one line. The flange has the lower pitting index, so its gasket face is inspected first."
        }
      },
      {
        "h2": "What Does Hyper Duplex Resist That 2507 Does Not?",
        "paragraphs": [
          "Hot, chlorinated seawater. Alleima ran model heat exchangers for six months at each temperature, with natural seawater at 35 °C, 0.5 ppm of residual chlorine and a flow of 1 m/s:"
        ],
        "table": {
          "caption": "Tubes in chlorinated seawater after six months. Alleima datasheet for SAF 2707 HD",
          "compact": true,
          "head": ["Tube", "Wall at 50 °C", "Wall at 70 °C"],
          "rows": [
            ["S32707", "No attack", "No attack"],
            ["2507", "No attack", "Pitted"],
            ["2205", "Pitted", "Pitted"]
          ]
        },
        "bullets": [
          "The temperature is that of the tube wall on the water side. The water itself entered at 35 °C.",
          "So at a wall temperature of 50 °C this test shows no gain over 2507. These tubes were heated from outside. A flange is not, so its face stays close to the temperature of the water.",
          "In neutral chloride solutions the maker found no stress corrosion cracking up to 1,000 ppm chloride at 300 °C and 10,000 ppm at 250 °C."
        ]
      },
      {
        "h2": "How Hot Can S32707 Run?",
        "paragraphs": [
          "Up to 250 °C for long periods. Above that the structure changes and the impact strength drops. The strength itself holds up well:"
        ],
        "table": {
          "caption": "Minimum yield strength (Rp0.2) of S32707 tube, from the Alleima datasheet",
          "compact": true,
          "head": ["Temperature", "Yield, MPa"],
          "rows": [
            ["20 °C", "700"],
            ["100 °C", "600"],
            ["150 °C", "560"],
            ["200 °C", "540"],
            ["250 °C", "510"]
          ]
        },
        "bullets": [
          "These values are for thin tube walls. No maker we found publishes them for a thick forging."
        ]
      },
      {
        "h2": "What If the Project Insists on a Solid S32707 Flange?",
        "paragraphs": [
          "Then it is a special forging, and the order has to replace the missing standard. Agree these points in writing before anyone cuts a billet:"
        ],
        "bullets": [
          "The chemistry of S32707, with chromium, molybdenum and nitrogen on the certificate.",
          "Strength, impact and a corrosion test such as ASTM G48, all taken from the thickest part of the forging and not from a thin test bar.",
          "Solution annealing and water quenching, with the furnace chart. Thick duplex cools slowly in the middle, and that is where brittle phases form.",
          "Who calculates the pressure rating, because B16.5 gives none.",
          "What happens if the test fails. Settle that on the first day."
        ]
      },
      {
        "h2": "Bulk RFQ for a Hyper Duplex Line",
        "paragraphs": [
          "Send two lines, so the two materials cannot be mixed up:",
          "\"Line 1: 24 weld neck flanges, NPS 4, ASME B16.5 Class 300, raised face, ASTM A182 F53 (UNS S32750), bore to match S32707 pipe, wall ___ mm, ferrite and ASTM A923 results per heat, EN 10204 3.1 certificate.\"",
          "\"Line 2: gaskets and bolts for the same 12 joints, material to be proposed for chlorinated seawater at ___ °C.\""
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Chromium separates the two steels: about 27% in S32707 and 24–26% in F53.",
          "Molybdenum is about 4.8% in S32707. F53 allows 3–5%.",
          "Mistake: \"ASTM A182 S32707\" on a quotation. Ask which edition lists it.",
          "Mistake: a pitting index of \"over 49\" as a guarantee. The maker's minimum is 48.",
          "Mistake: paying for hyper duplex pipe and then leaving a tight crevice at every joint. For high chloride service Alleima advises welding the tubes to the tube sheet to avoid that gap."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-2707-hd/",
      "https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-2507/",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/super-duplex-s32760-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "F55, 1.4501 and Zeron 100: One Steel or Three?",
        "paragraphs": [
          "One steel, with different promises. UNS S32760 is grade F55 in ASTM A182 and 1.4501 in EN standards. ZERON 100 is the registered brand of Rolled Alloys for S32760 made to a tighter recipe. So every ZERON 100 flange is F55, but an F55 flange is not ZERON 100 unless the certificate says so.",
          "The brand also has acceptance tests of its own. Its seller prints them next to those for 2507:"
        ],
        "table": {
          "caption": "Acceptance tests for plate, ZERON 100 next to 2507. Rolled Alloys comparison sheet",
          "compact": true,
          "head": ["Acceptance test", "ZERON 100", "2507"],
          "rows": [
            ["Pitting test", "50 °C, G48 A", "40 °C, A923 C"],
            ["Charpy impact test", "70 J at −50 °C", "No value at −40 °C"],
            ["Elongation, min", "25%", "15%"]
          ]
        },
        "bullets": [
          "For the pitting index you do not need the brand. ASTM A182-24 already asks for at least 41 in F55, with half the tungsten counted, and at least 41 in F53.",
          "If your piping class names the brand, write it on the RFQ. If it says F55, you may ask for the same tests by name and leave the brand out."
        ]
      },
      {
        "h2": "When Is S32760 the Better Choice Over 2507?",
        "paragraphs": [
          "In two cases: thick forgings and mineral acids. ASTM A182 lowers the strength of 2507 forgings at two inches and above. S32760 keeps the same minimum in every thickness."
        ],
        "table": {
          "caption": "Minimum tensile / yield of A182 forgings, MPa. Converted from the ksi values in the Rolled Alloys sheet",
          "compact": true,
          "head": ["Thickness", "F53 (2507)", "F55 (S32760)"],
          "rows": [
            ["Under 2 in (51 mm)", "800 / 550", "750 / 550"],
            ["2 in and over", "730 / 515", "750 / 550"]
          ]
        },
        "bullets": [
          "Acids: S32760 contains 0.50–1.00% copper, and copper helps in sulphuric and other mineral acids.",
          "Seawater: if crevice corrosion starts in a hot spell, the seller says S32760 heals more readily than 2507 once the water is cool again.",
          "Swapping one for the other in a running project is a separate question. We answer it on the [F53/F55 page](/duplex-2507-f53-f55-flange/)."
        ]
      },
      {
        "h2": "How Much Strength Is Left in a Thick, Hot Flange?",
        "paragraphs": [
          "Less than in a thin one. The published yield values show the difference, and large high-pressure flanges are closer to the right-hand column:"
        ],
        "table": {
          "caption": "Typical yield strength of ZERON 100 (S32760), MPa. Left: forgings, bar and plate to 1.2 in. Right: plate 1.2–2.75 in. Converted from ksi",
          "compact": true,
          "head": ["Temperature", "To 30 mm", "30–70 mm"],
          "rows": [
            ["20 °C", "552", "552"],
            ["100 °C", "469", "427"],
            ["150 °C", "448", "400"],
            ["200 °C", "427", "379"],
            ["250 °C", "400", "372"],
            ["300 °C", "386", "359"]
          ]
        },
        "bullets": [
          "Stop at 316 °C (600 °F) for long exposure. Above it the toughness falls sharply. Outokumpu is stricter and asks for care from 250 °C.",
          "The class pressures come from Group 2.8 of ASME B16.5, the same table as 2205 and 2507."
        ]
      },
      {
        "h2": "Is F55 Accepted in Sour Service?",
        "paragraphs": [
          "Yes, up to 232 °C and 0.2 bar of hydrogen sulphide, in the solution annealed condition. That is the limit in ISO 15156-3 as Outokumpu prints it. Duplex 2205 stops at 0.1 bar. If your gas is more sour than that, look at annealed [Incoloy 825](/flanges/incoloy-825-flange/). The same standard sets no single limit for it, though some combinations can still be refused."
        ]
      },
      {
        "h2": "Where Are S32760 Flanges Used?",
        "paragraphs": [
          "Rolled Alloys names subsea manifolds and pipework, reverse osmosis desalination, flue gas desulphurisation and sulphuric acid plants. The alloy was developed for seawater pumps in the North Sea.",
          "For warm seawater without high pressure, [254 SMO](/flanges/254-smo-6mo-flange/) is the austenitic rival. It has about half the strength but stays tough at −196 °C."
        ]
      },
      {
        "h2": "RFQ Line for Super Duplex F55 Flanges",
        "paragraphs": [
          "\"30 weld neck flanges, NPS 12, ASME B16.5 Class 900, ring joint face, bore for Schedule 100, ASTM A182 F55 (UNS S32760), solution annealed at 1100–1140 °C and water quenched, ASTM G48 Method A at 50 °C on each heat, ferrite count, hardness 28 HRC maximum, EN 10204 3.1 certificate.\"",
          "Take the hardness and test lines out if your specification does not ask for them. Each one adds a sample and a report to every heat."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Tungsten 0.50–1.00% and copper 0.50–1.00% on the analyser. 2507 has no tungsten limit, and its copper stays at 0.50% or less.",
          "The quench: water or another liquid, from 1100–1140 °C. F53 may be annealed at a lower temperature, so a copied F53 heat-treatment line on an F55 certificate is a warning sign.",
          "Mistake: matching the filler to the brand name. Outokumpu lists 25 9 4 NL for S32760, and the welding procedure has to name one filler.",
          "Mistake: ordering \"super duplex\" bolts and flanges on one line. They come under different standards. See [S32760 fasteners](/super-duplex-s32760-fasteners/)."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.rolledalloys.com/wp-content/uploads/2022/07/ZERON-100-V-S-2507_AC_rolled-alloys.pdf",
      "https://www.rolledalloys.com/wp-content/uploads/2022/07/ZERON-100_data-sheet-rolled-alloys.pdf",
      "https://www.rolledalloys.com/products/duplex-stainless/zeron-100/",
      "https://www.outokumpu.com/en/products/product-ranges/forta",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/254-smo-6mo-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "254 SMO, 6Mo or F44: What Do You Order?",
        "paragraphs": [
          "ASTM A182 F44, UNS S31254. \"6Mo\" is not one grade. It is a family of steels with about 6% molybdenum, and A182 lists four of them. They are welded and rated differently, so a piping class that says only \"6Mo\" needs one more word."
        ],
        "table": {
          "caption": "The 6Mo flange grades in ASTM A182-24, in %",
          "compact": true,
          "head": ["Grade", "Nickel", "Molybdenum", "Copper"],
          "rows": [
            ["F44 (UNS S31254)", "17.5–18.5", "6.0–6.5", "0.5–1.0"],
            ["F62 (UNS N08367)", "23.5–25.5", "6.0–7.0", "≤0.75"],
            ["F1925 (UNS N08925)", "24.0–26.0", "6.0–7.0", "0.8–1.5"],
            ["F1925N (UNS N08926)", "24.0–26.0", "6.0–7.0", "0.5–1.5"]
          ]
        },
        "bullets": ["254 SMO is the Outokumpu name for S31254, EN 1.4547. AL-6XN is a trade name for N08367.", "An analyser tells F44 from the others by nickel: about 18% against 24–26%."]
      },
      {
        "h2": "Is a 254 SMO Flange Safe in Seawater?",
        "paragraphs": [
          "The pipe usually is. The flange face is the weak point, because the gap under a gasket is a crevice. The makers' advice depends on two things: is the water chlorinated, and how warm is it?"
        ],
        "table": {
          "caption": "254 SMO in seawater, from the Outokumpu Ultra and Alleima datasheets",
          "head": ["Water", "Advice for the joint"],
          "rows": [
            ["Natural seawater, no chlorine", "Risk of crevice corrosion considerably lower. No crevice corrosion in long tests at 60 °C"],
            ["Chlorinated, up to 1 ppm, below 30 °C", "F44 faces can be used"],
            [
              "Chlorinated, up to 1 ppm, 30–45 °C",
              "Pipe and welds still fine. Overlay the sealing face with a Ni-Cr-Mo filler of the 25% Cr, 16% Mo type, or use 654 SMO flanges"
            ],
            ["Chlorinated, above about 45 °C", "Outside the maker's range for 254 SMO"]
          ]
        },
        "bullets": [
          "In a seawater crevice test by the LaQue Center, 6% of the sites on 254 SMO were attacked, against 75% on 316 and none on [C-276](/flanges/hastelloy-c276-flange/)."
        ]
      },
      {
        "h2": "F44 or Super Duplex: Which Fits Better?",
        "paragraphs": [
          "Take [super duplex](/duplex-2507-f53-f55-flange/) for strength and F44 for a wide temperature range. Both have a pitting index of about 43 and both sit in Group 2.8 of ASME B16.5, so the class pressures are the same."
        ],
        "table": {
          "caption": "F44 against F53. ASTM A182-24, Outokumpu, Alleima and Rolled Alloys datasheets",
          "head": ["Point", "F44 (254 SMO)", "F53 (2507)"],
          "rows": [
            ["Yield, forging, min", "300 MPa", "550 MPa"],
            ["Upper limit, long service", "371–400 °C", "250 °C"],
            ["Lower limit", "−196 °C", "Impact test at −40 °C"],
            ["Magnetic", "No", "Yes"]
          ]
        },
        "bullets": [
          "The two upper limits for F44: 371 °C (700 °F) in the ASME stress tables, 400 °C in the pressure vessel approvals that Outokumpu lists."
        ]
      },
      {
        "h2": "What Can Go Wrong at the Weld?",
        "paragraphs": [
          "Matching filler. Molybdenum spreads unevenly in the weld metal as it freezes, so a weld in 254 SMO filler would resist chlorides less than the flange. The makers ask for a nickel filler with more molybdenum: ERNiCrMo-3 (625 type) or ERNiCrMo-13 (alloy 59 type).",
          "Keep the heat input below 1.5 kJ/mm and cool to 100 °C between passes. Keep copper and brass tools away from the bevel. Alleima warns that rubbed-in copper can cause cracks during later welding."
        ]
      },
      {
        "h2": "What Happens Next to Bronze or Titanium?",
        "paragraphs": [
          "Bronze suffers and titanium does not mind. Outokumpu shows that copper alloys joined to 254 SMO in slow seawater corrode faster, and more so when the steel area is large. So isolate the flange that meets a bronze valve or a copper-nickel line. Connected to titanium, 254 SMO is not affected."
        ]
      },
      {
        "h2": "Does F44 Suit Sour Gas?",
        "paragraphs": [
          "Within limits. ISO 15156-3 accepts it solution annealed up to 60 °C with hydrogen sulphide up to 1 bar. If the chlorides stay at or below 5,000 ppm, the temperature limit rises to 171 °C or the hydrogen sulphide limit to 7 bar. Those are Outokumpu's figures, so let your corrosion engineer read the standard for your case."
        ]
      },
      {
        "h2": "Bulk RFQ Line for 254 SMO Flanges",
        "paragraphs": [
          "\"60 weld neck flanges, NPS 8, ASME B16.5 Class 150, raised face, bore for Schedule 10S, ASTM A182 F44 (UNS S31254), solution annealed at 1150 °C or higher and water quenched, seawater service at ___ °C with ___ ppm chlorine, EN 10204 3.1 certificate.\"",
          "The two blanks matter most. With them we can say whether a plain face is enough or whether you should ask for an overlay. For cooling water packages, order flanges, bolts and gaskets for the same joints together."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Molybdenum 6.0–6.5%, nitrogen 0.18–0.25% and carbon 0.020% or less.",
          "Tensile 650 MPa and yield 300 MPa, minimum. 316L asks for 485 and 170.",
          "Mistake: mixing F44 and F62 in one line of a piping class. They need separate approval.",
          "Mistake: copying the 316L procedure to site, with 316L filler.",
          "Mistake: choosing 6Mo for wet-process phosphoric acid only by name. Compare the corrosion rates on the [904L page](/904l-stainless-steel-flange/) first."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.outokumpu.com/en/products/product-ranges/ultra",
      "https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-254-smo/",
      "https://www.rolledalloys.com/wp-content/uploads/2022/07/AL-6XN-V-S-254-SMO_AC_rolled-alloys.pdf",
      "https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-2507/",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/ss-303-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Can You Order a 303 Flange for a Pipeline?",
        "paragraphs": [
          "No. ASTM A182, the standard for forged stainless flanges, does not allow grades with lead, selenium or other elements added to make them easier to machine (clause 8.2). 303 is that kind of steel: 304 with at least 0.15% sulphur. For a pipe flange order F304 or F304L. Use 303 only for machined parts that hold no pressure."
        ],
        "table": {
          "caption": "303 next to the two pipe flange grades, sulphur, carbon and nickel in %. ASTM A182-24, Rolled Alloys 303 datasheet and the ASME B16.5 material list",
          "compact": true,
          "head": ["Point", "303", "F304", "F304L"],
          "rows": [
            ["UNS", "S30300", "S30400", "S30403"],
            ["Sulphur", "0.15 min", "0.030 max", "0.030 max"],
            ["Carbon", "0.15 max", "0.08 max", "0.030 max"],
            ["Nickel", "8–10", "8–11", "8–13"],
            ["ASTM", "A582 bar", "A182", "A182"],
            ["Group in ASME B16.5", "None", "2.1", "2.3"]
          ]
        }
      },
      {
        "h2": "Why Is Sulphur a Problem in a Flange?",
        "paragraphs": [
          "Because a flange is welded, loaded and wetted, and sulphur is bad for all three. Carpenter, which makes 303 bar, says so in its own datasheet:"
        ],
        "bullets": [
          "Welding: not recommended. The sulphur can crack the weld while it is hot. Joined to a steel with less sulphur, the weld can also move off centre.",
          "Pressure: not recommended for vessels that hold gases or liquids under high pressure.",
          "Salt: \"restricted\" in sea water, the lowest of its four ratings, and only \"moderate\" in salt spray and in sulphuric, phosphoric and acetic acid."
        ]
      },
      {
        "h2": "When Is 303 the Right Steel?",
        "paragraphs": [
          "When the part is a flange only in shape: a motor adaptor, a bearing plate, a sensor mount or a guard. It is drilled and tapped in many places, it is bolted on, and nobody welds it.",
          "There 303 earns its place. In automatic lathes it runs at about 70% of the speed of C1212 free-cutting steel, and Carpenter also credits it with non-galling behaviour, so parts come apart again without scoring. The maker names shafts, valve trim and fittings as typical uses."
        ]
      },
      {
        "h2": "Which Grade Should Replace 303 on Your Drawing?",
        "paragraphs": ["Start from what the flange has to do:"],
        "bullets": [
          "Welded to pipe, clean service: F304L. The low carbon protects the metal beside the weld.",
          "Bolted or threaded, no welding: F304.",
          "Salt spray, chlorides or a coastal site: F316L. All four common grades are compared on the [stainless steel flange page](/stainless-steel-flanges/).",
          "Hot above about 540 °C for years: [304H](/flanges/ss-304h-flange/).",
          "High strength and a hard surface: [17-4 PH](/17-4-ph-steel-flange/), which has its own ordering rules."
        ]
      },
      {
        "h2": "What If 303 Flanges Are Already on Site?",
        "paragraphs": [
          "Do not weld them. Keep them apart, mark them, and let the engineer who owns the line decide. If a 303 part without pressure duty has to be welded, Carpenter points to 312 filler with narrow stringer beads, the least possible heat and little mixing with the 303.",
          "Watch slow heating as well. Between 427 and 899 °C, or when it cools slowly through that range, 303 can start to corrode along its grains."
        ]
      },
      {
        "h2": "How Do You Tell 303 From 304?",
        "paragraphs": [
          "Only by sulphur. Both are bright and non-magnetic, and their nickel and chromium ranges overlap, so a quick analyser reading of those two proves nothing. Look at the certificate: 0.15% sulphur or more is 303, and 0.030% or less is 304.",
          "The drill gives a hint too. 303 breaks into short, brittle chips."
        ]
      },
      {
        "h2": "RFQ Lines That Keep the Two Apart",
        "paragraphs": [
          "Put machined parts and pipe flanges on separate lines, so that no 303 piece reaches the welder:",
          "\"Line 1: 300 machined flanges to drawing ___, from round bar ASTM A582 (UNS S30300), annealed, no welding, not for pressure piping, sulphur on the certificate, EN 10204 3.1.\"",
          "\"Line 2: 150 slip-on flanges, NPS 2, ASME B16.5 Class 150, raised face, ASTM A182 F304L, EN 10204 3.1.\""
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "\"A182 F303\" on a stamp or a certificate: stop. The standard has no such grade.",
          "Mark 303 parts with a paint colour as soon as they arrive. On the shelf nobody can see the difference.",
          "Mistake: a drawing that says \"SS 303/304\". The workshop will take the one that cuts faster.",
          "Mistake: a class number on a 303 flange. ASME B16.5 lists no pressure for it.",
          "Mistake: threading 303 into a pressure line because no welding is involved. The advice against high pressure still stands."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.carpentertechnology.com/hubfs/7407324/Material%20Saftey%20Data%20Sheets/303.pdf",
      "https://www.rolledalloys.com/wp-content/uploads/303_stainless-steel-data-sheet-rolled-alloys.pdf",
      "https://www.rolledalloys.com/products/stainless-steel/stainless-303/",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/ss-304h-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "304, 304L or 304H: Which Flange Do You Need?",
        "paragraphs": [
          "304H, if the metal stays hot for years. 304L, if you weld the line and it stays cool. 304H is 304 with one promise added: at least 0.04% carbon. That carbon keeps hot steel from stretching slowly under load. 304L has 0.030% at most, so it can never pass as 304H."
        ],
        "table": {
          "caption": "Three grades in ASTM A182-24",
          "compact": true,
          "head": ["Point", "F304", "F304L", "F304H"],
          "rows": [
            ["Carbon, %", "0.08 max", "0.030 max", "0.04–0.10"],
            ["Tensile strength, min MPa", "515", "485", "515"],
            ["Yield strength, min MPa", "205", "170", "205"],
            ["Quench straight from forging allowed", "Yes", "Yes", "No"],
            ["Grain size test needed", "No", "No", "Yes"],
            ["Group in ASME B16.5", "2.1", "2.3", "2.1"]
          ]
        }
      },
      {
        "h2": "Can a Dual Certified 304/304L Flange Do the Job?",
        "paragraphs": [
          "No. Many flanges are sold as \"304/304L\". Their carbon is 0.030% or less, so they fail the 304H minimum, and the stamp looks almost the same.",
          "The other pair does work. With 0.04–0.08% carbon, a separate furnace treatment and a grain size test, one forging meets F304 and F304H together. Rolled Alloys sells its plate as 304/304H for this reason. Read the pair of grades on the certificate, not just the first one."
        ],
        "figure": {
          "src": "/diagrams/304-304h-carbon-window.svg",
          "alt": "Carbon scale from 0 to 0.10%: F304L up to 0.030%, F304 up to 0.08%, F304H from 0.04 to 0.10%. The pair 304/304L fits up to 0.030%, the pair 304/304H from 0.04 to 0.08%",
          "width": 640,
          "height": 379,
          "caption": "Carbon limits of ASTM A182-24. No heat can be 304L and 304H at the same time."
        }
      },
      {
        "h2": "How Much Stress Can 304H Carry When Hot?",
        "paragraphs": [
          "About 70% of the cold value is left at 538 °C, and then it drops fast. From 538 to 649 °C more than half is gone:"
        ],
        "table": {
          "caption": "Highest stress that ASME Section VIII Division 1 allows for 304/304H plate. Rolled Alloys datasheet, converted from ksi",
          "compact": true,
          "head": ["Metal temperature", "Stress, MPa"],
          "rows": [
            ["93 °C", "138"],
            ["204 °C", "126"],
            ["316 °C", "114"],
            ["427 °C", "105"],
            ["538 °C", "97"],
            ["649 °C", "42"],
            ["760 °C", "16"],
            ["816 °C", "9.7"]
          ]
        },
        "bullets": [
          "These are stresses for the designer, not flange pressures. The pressure for each class comes from the Group 2.1 table of ASME B16.5."
        ]
      },
      {
        "h2": "304H, 321H or 347H: Which Lasts Longest?",
        "paragraphs": [
          "347H. The table shows the stress that breaks each steel after 100,000 hours, a little over eleven years. 347H carries about 20% more than 304H at 600 °C. 321H carries less than 304H."
        ],
        "table": {
          "caption": "Stress for rupture after 100,000 hours, mean values in MPa. Outokumpu Therma datasheet; the 347H figures are those of EN 10222-5 for 1.4550",
          "compact": true,
          "head": ["Temperature", "304H", "321H", "347H"],
          "rows": [
            ["550 °C", "140", "–", "161"],
            ["600 °C", "89", "65", "107"],
            ["650 °C", "52", "36", "58"],
            ["700 °C", "28", "22", "–"],
            ["750 °C", "15", "14", "–"]
          ]
        },
        "bullets": [
          "So choose [321](/321-stainless-steel-flange-1/) for its welds, not for more strength. Choose [347H](/347h-stainless-steel-flange/) when you need both."
        ]
      },
      {
        "h2": "What Happens Beside the Weld?",
        "paragraphs": [
          "Chromium carbides form there, because of the same carbon that makes 304H strong. They do not reduce the strength when hot. But when the line is cold and wet, that strip can corrode in oxidising acids, and polythionic acid can crack it.",
          "So 304H fits hot, dry gas and steam. If the line also sees acid or sulphur compounds during a shutdown, talk to your engineer about 347H or 321.",
          "Weld with 308 filler, and with 308H where the weld carries the same heat. Most hot service needs no heat treatment after welding."
        ]
      },
      {
        "h2": "How Hot Is Too Hot for 304H?",
        "paragraphs": [
          "Around 800 °C. Light scale starts near 650 °C. Outokumpu estimates 800 °C in air as the limit, and Rolled Alloys names 816 °C. As the stress table shows, very little strength is left long before that. For hotter metal compare [309S](/flanges/ss-309s-flange/) and [Incoloy 800H](/flanges/incoloy-800h-flange/)."
        ]
      },
      {
        "h2": "RFQ Line for 304H Flanges",
        "paragraphs": [
          "\"16 weld neck flanges, NPS 10, ASME B16.5 Class 900, raised face, bore for Schedule 100, ASTM A182 F304 / F304H, dual certified, solution annealed at 1040 °C minimum in a separate furnace treatment and quenched in liquid, grain size reported, EN 10204 3.1 certificate.\"",
          "On a large order list the hot lines first and mark them. A 304/304L flange that slips into a hot line looks perfect and cannot be found by eye."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Carbon between 0.04 and 0.10%, read from the certificate. A handheld analyser does not show carbon.",
          "A furnace treatment on the certificate. For F304H the standard does not accept a quench straight from the forging heat.",
          "The grain size result. Rolled Alloys names ASTM No. 7 or coarser for its 304/304H plate.",
          "Mistake: \"304H equivalent\" as a remark on a 304 certificate. Ask for the carbon and the grain size instead.",
          "Mistake: 304H for a cold, welded acid line. There the extra carbon only does harm. Take F304L."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.rolledalloys.com/wp-content/uploads/304-304H_stainless-steel-data-sheet-rolled-alloys.pdf",
      "https://www.rolledalloys.com/products/stainless-steel/304-304h/",
      "https://www.outokumpu.com/en/products/product-ranges/therma",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/ss-309s-flange': {
    "updated": "2026-12-26",
    "sections": [
      {
        "h2": "Is There an ASTM A182 F309 or F309S?",
        "paragraphs": [
          "No. The 2024 edition lists one 309 grade, F309H (UNS S30909), with 0.04–0.10% carbon. 309S (UNS S30908, 0.08% carbon at most) is made as plate, bar and pipe. So you can buy a 309S flange cut from plate or bar, or a forged flange in F309H. With 0.04–0.08% carbon one heat can meet both."
        ],
        "table": {
          "caption": "Three ways to get a 309 flange. ASTM A182, ASME B16.5 material list and Rolled Alloys datasheet",
          "compact": true,
          "head": ["Made from", "Order it as", "B16.5 group"],
          "rows": [
            ["Plate", "A240 309S", "2.9"],
            ["Plate", "A240 309H", "2.6"],
            ["Forging", "A182 F309H", "Not listed"],
            ["Bar", "A479 309S", "Not listed"]
          ]
        },
        "bullets": [
          "ASME B16.5 accepts plate only for blind flanges and for reducing flanges without a hub. So a 309S blind has a pressure table, and a forged weld neck in F309H had none in the list we read. That list is from before 2020, so check the current edition."
        ]
      },
      {
        "h2": "Is SS 309 the Same as 309S?",
        "paragraphs": [
          "Nearly. Chromium (22–24%) and nickel (12–15%) are the same. The carbon is not: plain 309 may have up to 0.20%, 309S 0.08% at most.",
          "If you order \"SS 309\", expect 309S or 309H. The Rolled Alloys datasheet is headed \"309 Stainless Steel\", and the two UNS numbers on it are those of 309S and 309H."
        ],
        "table": {
          "caption": "Plain 309, 309S and 309H. Limits from ASTM A403, ASTM A182 and the Rolled Alloys datasheet",
          "compact": true,
          "head": ["Name", "UNS", "Carbon", "Example"],
          "rows": [
            ["309", "S30900", "0.20% max", "A403 WP309 fitting"],
            ["309S", "S30908", "0.08% max", "A240 309S plate"],
            ["309H", "S30909", "0.04–0.10%", "A182 F309H flange"]
          ]
        },
        "bullets": [
          "If the drawing says only \"SS 309\", let your engineer approve 309S plate or an F309H forging in writing before you order.",
          "Check the fittings too. The ASTM A403 list we read (2022) has WP309 with up to 0.20% carbon, and no WP309S. If the whole line must stay at 0.08%, write that limit on the fitting order."
        ]
      },
      {
        "h2": "309S or 310S: Is the Extra Nickel Worth It?",
        "paragraphs": [
          "Only for scale and carbon, not for strength. Under load the two are nearly the same, and the ASME code gives 309H and 310H identical stresses from 593 to 816 °C."
        ],
        "table": {
          "caption": "309S against 310S. Outokumpu Therma datasheet; more stars are better",
          "compact": true,
          "head": ["Point", "309S", "310S"],
          "rows": [
            ["Nickel, typical", "12.3%", "19.1%"],
            ["Limit in air", "1000 °C", "1050 °C"],
            ["Rupture, 650 °C, 100,000 h", "35 MPa", "33 MPa"],
            ["Rupture, 700 °C, 100,000 h", "16 MPa", "18 MPa"],
            ["Structure stays stable", "★★★", "★★"],
            ["Resists carbon pick-up", "★★", "★★★"]
          ]
        },
        "bullets": [
          "Choose [310S](/flanges/ss-310s-flange/) for furnaces that run above 1000 °C or in carburising gas. Below that 309S is usually enough."
        ]
      },
      {
        "h2": "How Much Load Can a Hot 309S Flange Take?",
        "paragraphs": [
          "Very little at furnace heat. A flange can survive 1000 °C as metal and still not hold pressure there. Nine tenths of the allowed stress is lost between 593 and 816 °C:"
        ],
        "table": {
          "caption": "ASME Section VIII Division 1 stress for 309H, the same as for 310H. Rolled Alloys, converted from ksi",
          "compact": true,
          "head": ["Temperature", "Stress, MPa"],
          "rows": [
            ["593 °C", "52.4"],
            ["649 °C", "27.6"],
            ["732 °C", "11.7"],
            ["816 °C", "5.2"]
          ]
        },
        "bullets": [
          "For a hot joint that has to hold pressure, compare [Incoloy 800H](/flanges/incoloy-800h-flange/). It has a forging standard and a class table.",
          "Where the metal stays below about 650 °C, [304H](/flanges/ss-304h-flange/) is often enough. It has both as well."
        ]
      },
      {
        "h2": "Why Do Old 309S Flanges Crack When They Are Cold?",
        "paragraphs": [
          "Sigma phase. After a long time between 593 and 871 °C a hard, brittle phase forms in 309S. While the furnace is hot you notice nothing. Cold, the flange has lost much of its ductility and impact strength.",
          "So plan the shutdown. Do not hammer the joint open and do not drop the flange. Rolled Alloys warns against heavy impact at room temperature once sigma can be expected."
        ]
      },
      {
        "h2": "Which Furnace Gases Suit 309S?",
        "bullets": [
          "Air and flue gas: up to 1038 °C steady, or about 1010 °C when the furnace heats and cools often. That is the Rolled Alloys figure; Outokumpu stops at 1000 °C.",
          "Sulphur: Outokumpu gives three stars when the gas contains oxygen and one star when it does not. Tell us which one you have.",
          "Carbon: only moderate. Rolled Alloys does not suggest 309 for strongly carburising gas.",
          "Typical parts: annealing covers, incinerators, kilns, thermowells and paper mill equipment."
        ]
      },
      {
        "h2": "RFQ Lines for 309S Flanges",
        "paragraphs": [
          "\"12 blind flanges, NPS 8, ASME B16.5 Class 150, flat face, from plate ASTM A240 309S (UNS S30908), solution annealed, for a furnace door at ___ °C, EN 10204 3.1 certificate.\"",
          "\"8 weld neck flanges, NPS 8, dimensions to ASME B16.5 Class 150, ASTM A182 F309H (UNS S30909), solution annealed at 1040 °C minimum and quenched, rating by purchaser, EN 10204 3.1 certificate.\"",
          "Weld both with 309 filler. Rolled Alloys names E309-16 electrodes and ER309 wire."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Chromium 22–24% and nickel 12–15% on the analyser. 310S has 24–26% and 19–22%.",
          "Carbon from the certificate: 0.08% or less for 309S, 0.04% or more for F309H.",
          "Mistake: accepting \"A182 F309\" or \"A182 F309S\" on a certificate. Ask which edition of the standard lists it.",
          "Mistake: ordering \"F309L\". A182 has no such flange grade. 309L is best known as a welding filler.",
          "Mistake: reading the 1000 °C scaling limit as a pressure rating."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.rolledalloys.com/wp-content/uploads/309_stainless-steel-data-sheet-rolled-alloys.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/8c369558-499b-483a-b4e1-61d32779e7cb/astm-a403-a403m-22b",
      "https://www.rolledalloys.com/wp-content/uploads/309_vs_310_Data-Sheet-Rolled-Alloys.pdf",
      "https://www.outokumpu.com/en/products/product-ranges/therma",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/15-5-ph-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "15-5 or 17-4: When Is 15-5 Worth It?",
        "paragraphs": [
          "When the part is loaded across the grain. 15-5 is a refined 17-4. It is remelted, so it contains almost no delta ferrite, and it was designed to be tougher. A flange cut from round bar is a good example: the grain runs along the pipe, and the bolts bend the ring across it."
        ],
        "table": {
          "caption": "15-5 PH next to 17-4 PH. Rolled Alloys datasheets",
          "compact": true,
          "head": ["Point", "15-5 PH", "17-4 PH"],
          "rows": [
            ["UNS number", "S15500", "S17400"],
            ["ASTM type", "XM-12", "630"],
            ["Chromium", "14.0–15.5%", "15.0–17.5%"],
            ["Nickel", "3.5–5.5%", "3.0–5.0%"],
            ["Copper", "2.5–4.5%", "3.0–5.0%"],
            ["Used up to", "316 °C", "316 °C"]
          ]
        },
        "bullets": [
          "If the flange is small and simply loaded, [17-4 PH](/17-4-ph-steel-flange/) does the same work."
        ]
      },
      {
        "h2": "Which Standard Covers a 15-5 Flange?",
        "paragraphs": [
          "ASTM A705, type XM-12, for a forging. ASTM A564 covers bar and ASTM A693 plate. AMS 5659 and AMS 5862 are the aerospace specifications. ASTM A182 does not list the grade, and the ASME B16.5 list has no pressure class for it.",
          "So a 15-5 flange is a machined part with flange dimensions, and your engineer gives the pressure. The 17-4 page explains the same rule in more detail."
        ]
      },
      {
        "h2": "What Strength Does Each Condition Promise?",
        "paragraphs": ["Here are the minimums, not typical values, so you can write them on the order:"],
        "table": {
          "caption": "Minimum strength of 15-5 PH to ASTM A564, as printed by Rolled Alloys and converted from ksi",
          "compact": true,
          "head": ["Condition", "Tensile, MPa", "Yield, MPa", "Hardness, HB"],
          "rows": [
            ["H900", "1310", "1172", "388"],
            ["H1025", "1069", "1000", "331"],
            ["H1075", "1000", "862", "311"],
            ["H1150", "931", "724", "277"],
            ["H1150-M", "793", "517", "255"]
          ]
        },
        "bullets": [
          "Now the detail that causes disputes. For H900 one supplier prints 10% elongation and another prints 6%, with the same strength. Values change with the direction of the test bar. So write on the order whether the bar is taken along the grain or across it."
        ]
      },
      {
        "h2": "Why Not Simply Order H900, the Strongest?",
        "paragraphs": [
          "Because it is the most brittle one. Rolled Alloys calls H900 low in toughness and sensitive to stress corrosion cracking. Four hours of ageing instead of one helps, and costs only about 28 MPa of strength.",
          "H1025 is the usual middle. It gives up under a fifth of the tensile strength and bends further before it breaks. Go to H1150 when toughness matters more than strength."
        ]
      },
      {
        "h2": "Where Do Buyers Use 15-5 Flanges?",
        "paragraphs": [
          "On equipment more than on pipelines: valve ends, pump covers, actuator plates and test adaptors. Suppliers name aerospace, oil and gas, power generation, chemical plants, paper mills and food machinery for the grade.",
          "It is stainless, but only moderately so. In sea water or strong chlorides look at [super duplex](/duplex-2507-f53-f55-flange/) first. For similar strength with more corrosion resistance and more heat compare [Inconel 718](/flanges/inconel-718-flange/). Keep 15-5 below about 316 °C (600 °F)."
        ]
      },
      {
        "h2": "RFQ Line for 15-5 PH Flanges",
        "paragraphs": [
          "\"20 blind flanges to drawing ___, ASTM A705 type XM-12 (UNS S15500), condition H1025, aged four hours and air cooled, tensile and impact test bars taken across the grain, hardness on every piece, rating by purchaser, EN 10204 3.1 certificate.\"",
          "For repeat orders keep the condition and the test direction the same each time. Then you can compare one batch with the next."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Hardness against the table: 331 HB for H1025, 277 HB for H1150.",
          "The word \"aged\", with temperature and hours. A flange that is only solution treated is not finished.",
          "The UNS number on the stamp. Chromium of 15.0–15.5% fits 15-5 and 17-4 alike, so an analyser cannot always decide.",
          "Mistake: \"15-5 / 17-4\" on one order line. Then the supplier decides, not you.",
          "Mistake: paying for 15-5 and testing only along the grain. Its gain is across the grain.",
          "Mistake: \"A182 15-5\" or a class number without your engineer's rating."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.rolledalloys.com/wp-content/uploads/15-5_Data-Sheet-rolled-alloys.pdf",
      "https://www.rolledalloys.com/products/stainless-steel/15-5-ph/",
      "https://www.upmet.com/sites/default/files/datasheets/15-5ph.pdf",
      "https://www.atimaterials.com/Products/Pages/ati-15-5.aspx",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/hastelloy-c276-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "What Should a C-276 Flange Order Say?",
        "paragraphs": [
          "UNS N10276 and one standard, ASTM B564 or ASTM B462. In Europe the number is 2.4819. Hastelloy C-276 and Inconel C-276 are two trade names for the same UNS number, so accept either name on the certificate. What must match is N10276, the standard and the heat number on the flange.",
          "Both standards are correct. Copy the one in your piping class. If it leaves the choice open, take B462, because the B16.5 list we checked names that one. The class pressure comes from Group 3.8 of ASME B16.5, and the [Hastelloy overview](/hastelloy-flanges/) shows which other grades share that group."
        ]
      },
      {
        "h2": "Which Acids Stop C-276?",
        "paragraphs": [
          "It is at its best in reducing acids that contain chlorides. It is not the best choice when nitric acid is in the mix. Compare the last row with the others:"
        ],
        "table": {
          "caption": "Corrosion in mm a year, one-week laboratory tests. Special Metals bulletin for alloy C-276",
          "compact": true,
          "head": ["Acid", "C-276", "C-22", "625"],
          "rows": [
            ["10% sulphuric + 1% hydrochloric, boiling", "1.78", "5.11", "11.68"],
            ["20% hydrochloric, 100 °C", "3.91", "6.83", "9.78"],
            ["5% hydrochloric + 2% hydrofluoric, 70 °C", "0.46", "1.02", "2.59"],
            ["85% phosphoric, boiling", "0.25", "0.33", "Over 4.57"],
            ["10% nitric + 3% hydrofluoric, boiling", "2.41", "0.61", "0.71"]
          ]
        },
        "bullets": [
          "\"Best of three\" is not the same as \"good\". In the first two rows even C-276 loses more than 1 mm a year.",
          "Hydrofluoric acid alone: 0.05 mm a year in 10% acid at 24 °C, but 0.71 mm at 80 °C. For hot HF compare [Monel 400](/flanges/monel-400-flange/)."
        ]
      },
      {
        "h2": "How Does C-276 Hold Up in a Flue Gas Scrubber?",
        "paragraphs": [
          "Almost untouched, where stainless steel was eaten through. Samples hung for six months in real scrubber slurry at 52 °C, pH 5.5 and 5,000 ppm chloride. This is the deepest attack that was found:"
        ],
        "table": {
          "caption": "Deepest pit or crevice after six months in a scrubber, in mm. Special Metals bulletin for alloy C-276",
          "compact": true,
          "head": ["Alloy", "Absorber outlet", "Outlet duct"],
          "rows": [
            ["316L", "0.89", "0.89"],
            ["317LM", "0.74", "0.84"],
            ["Alloy 825", "0.99", "1.27"],
            ["Alloy 625", "0.28", "0.18"],
            ["C-276", "Under 0.05", "None"]
          ]
        },
        "bullets": [
          "In a second scrubber, with 10,000 ppm chloride for three months, 625 lost up to 0.66 mm at the outlet and C-276 nothing."
        ]
      },
      {
        "h2": "Where Is the Weak Point of the Joint?",
        "paragraphs": [
          "Under the gasket. In acid ferric chloride the open surface of C-276 stayed free of pits up to 85 °C. In a tight gap attack began at 50 °C. A gasket face is that gap.",
          "So for hot, acid chloride water ask your engineer about a flange with a higher crevice temperature. In the same test [C-22](/flanges/hastelloy-c22-flange/) reached 75 °C and [Inconel 686](/flanges/inconel-686-flange/) more than 85 °C. C-22 uses the same class table. 686 is not in the B16.5 list we checked, so your engineer sets its pressure."
        ],
        "figure": {
          "src": "/diagrams/c276-gasket-crevice.svg",
          "alt": "One side of a flanged joint in section: the open bore wall of alloy C-276 has no pits up to 85 °C, and the tight gap beside the gasket is attacked from 50 °C",
          "width": 640,
          "height": 467,
          "caption": "Test results of Special Metals for alloy C-276 in acid ferric chloride."
        }
      },
      {
        "h2": "Does the Weld Resist as Well as the Flange?",
        "paragraphs": [
          "Not always, and hardly any quotation mentions it. Special Metals welded C-276 plate and boiled it for 72 hours in a hot oxidising chloride mix called Green Death. With matching C-276 filler the weld was pitted 6.2 mm deep after TIG welding. The plate beside it had no pits. With 686CPT filler there were no pits at all.",
          "In another test (ASTM G48 C) both fillers passed. So ask what the line carries: for most services the matching filler ERNiCrMo-4 is fine, and for hot chlorides with an oxidiser, overmatch."
        ]
      },
      {
        "h2": "Sour Gas, Heat and Magnets",
        "bullets": [
          "Sour gas: the alloy is listed in NACE MR0175, and the maker calls it one of the premier materials for sour natural gas.",
          "Heat: ASME Section VIII Division 1 allows it up to 677 °C (1250 °F).",
          "Magnet: C-276 is not magnetic. If a magnet holds, it is the wrong metal."
        ]
      },
      {
        "h2": "RFQ Line for C-276 Flanges in Quantity",
        "paragraphs": [
          "\"50 weld neck flanges, NPS 3, ASME B16.5 Class 300, raised face, bore for Schedule 40S, ASTM B462 UNS N10276, solution annealed and water quenched, PMI on every piece, EN 10204 3.1 certificate. Medium: scrubber liquor, ___ °C, pH ___, ___ ppm chloride.\"",
          "The three blanks decide the filler and the gasket. For large bores and low pressure ask for stub ends with [lap joint flanges](/flanges/lap-joint-flanges/) on the same sheet, so that you can compare the weight of alloy."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Molybdenum 15–17% and tungsten 3.0–4.5% on the analyser. C-22 has 12.5–14.5% molybdenum and more chromium.",
          "Iron 4–7%. Carbon 0.010% or less, from the certificate.",
          "Annealing at about 1150–1175 °C and a fast quench on the certificate.",
          "Mistake: \"C-276\" with no UNS number, or \"Hastelloy C\" copied from an old drawing. Ask which grade is meant.",
          "Mistake: swapping to alloy 625 to save money in a scrubber. Look at the outlet duct in the table first."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-c-276.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22",
      "https://store.astm.org/standards/b462",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/inconel-718-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Which Standard Do You Write for a 718 Flange?",
        "paragraphs": [
          "ASTM B637, UNS N07718, plus the heat-treated condition. B637 is the standard for age-hardening nickel alloy forgings. The usual nickel flange standard, B564, does not cover 718, and the ASME B16.5 list has no pressure group for it. So a class number on a 718 flange gives the dimensions, and your engineer gives the pressure.",
          "If the drawing asks for a class table, look at [Inconel 625 flanges](/inconel-625-flanges/) first. 625 is in B564 and in Group 3.8."
        ]
      },
      {
        "h2": "AMS 5663 or the Oilfield Condition?",
        "paragraphs": [
          "This is the question that decides the order. Both are \"aged 718\", and they are not the same product. The aerospace version is stronger. The oilfield version is softer on purpose, so that hydrogen sulphide does not crack it."
        ],
        "table": {
          "caption": "Two ways to age 718. Rolled Alloys comparison sheet, minimums converted from ksi and °F",
          "compact": true,
          "head": ["Point", "AMS 5663", "API 6A / NACE type"],
          "rows": [
            ["Tensile, min", "1276 MPa", "1034 MPa"],
            ["Yield", "1034 MPa min", "827–1000 MPa"],
            ["Elongation, min", "12%", "20%"],
            ["Hardness", "32–40 HRC", "40 HRC max"],
            ["Solution anneal", "941–1010 °C", "1021–1052 °C"],
            ["Ageing", "Two steps, 8 h + 8 h", "One step, 6–8 h at 774–802 °C"],
            ["Ultrasonic test", "Not required", "ASTM A388"]
          ]
        },
        "bullets": [
          "On this page \"API 6A\" describes a condition of the metal. It does not mean that a flange carries an API monogram."
        ]
      },
      {
        "h2": "Can Annealed Stock Be Aged to Either Condition Later?",
        "paragraphs": [
          "To AMS 5663, yes. Annealed bar to AMS 5662 is tested at the mill to prove that it can reach it. To the oilfield condition, seldom. That version has tighter chemistry, for example carbon of 0.045% at most instead of 0.08%, and its own melting route. Rolled Alloys calls a full conversion rare.",
          "So settle the condition before anyone buys bar. Changing it later usually means new material."
        ]
      },
      {
        "h2": "How Strong Is a 718 Flange When Hot?",
        "paragraphs": ["It keeps about 80% of its tensile strength up to 649 °C. Above that it falls away quickly:"],
        "table": {
          "caption": "Average strength of 718 bar, annealed at 982 °C and aged in two steps. Rolled Alloys datasheet, converted from ksi",
          "compact": true,
          "head": ["Temperature", "Tensile, MPa", "Yield, MPa"],
          "rows": [
            ["21 °C", "1448", "1207"],
            ["204 °C", "1365", "1124"],
            ["427 °C", "1317", "1076"],
            ["538 °C", "1276", "1069"],
            ["649 °C", "1158", "1027"],
            ["760 °C", "765", "758"]
          ]
        },
        "bullets": [
          "Time matters too. After 1,000 hours the breaking stress is 896 MPa at 593 °C, but only 172 MPa at 760 °C.",
          "In the cold there is no such limit. Special Metals gives −253 °C as the lower end of use."
        ]
      },
      {
        "h2": "When Is 718 the Wrong Choice?",
        "bullets": [
          "The joint only connects two pipes. Then the strength is wasted. Take 625 or [Incoloy 825](/flanges/incoloy-825-flange/) with a class table.",
          "You need stronger bolts, not a stronger flange. See [Inconel 718 fasteners](/inconel-718-fasteners/).",
          "The metal runs above about 650 °C for years. Compare [Inconel 617](/flanges/inconel-617-flange/).",
          "718 fits where the flange is one end of a machine part: a valve body, a test head, a turbine casing or a cryogenic connection."
        ]
      },
      {
        "h2": "Welding and Final Machining",
        "paragraphs": [
          "718 can be welded annealed or aged, with 718 filler (ERNiFeCr-2). Special Metals gets the better properties when the weld is annealed again before ageing.",
          "Ageing also shrinks the metal by about 0.08%. On a 400 mm flange that is 0.3 mm. So age first and cut the ring groove and the sealing face last."
        ]
      },
      {
        "h2": "RFQ Line for 718 Flanges",
        "paragraphs": [
          "\"12 blind flanges to drawing ___, dimensions to ASME B16.5 NPS 4 Class 1500, ring joint face, ASTM B637 UNS N07718, condition AMS 5663 (or: 827–1000 MPa yield, 40 HRC maximum, NACE MR0175), ultrasonic test, hardness on every piece, rating by purchaser, EN 10204 3.1 certificate with ageing chart.\"",
          "Cross out one of the two conditions. If both stay on the order, you may get either."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Read the certificate with care. Rolled Alloys points out that a certificate for annealed AMS 5662 bar shows only the hardness of the bar as shipped. All other strength figures on it come from test pieces that were aged.",
          "So test the hardness of each flange. Under 29 HRC is annealed, 32 HRC and more is aged.",
          "Niobium 4.75–5.50% on the analyser. 625 has less niobium and far more molybdenum.",
          "Mistake: the stronger AMS 5663 for a sour well, because the figures look better.",
          "Mistake: \"718, aged\" as the whole description."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.rolledalloys.com/wp-content/uploads/718vsAMSvsAPI-6A_USA.pdf",
      "https://www.rolledalloys.com/wp-content/uploads/2022/07/718_nickel-rolled-alloys-data-sheet.pdf",
      "https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/9ba7b77d-4451-4939-bebe-69a3b2d7fd09/astm-b637-23",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/incoloy-825-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Which Standard and Pressure Class Does 825 Have?",
        "paragraphs": [
          "ASTM B564, UNS N08825 (2.4858 in Europe), and Group 3.8 of ASME B16.5. That is a full set: a forging standard, a class table and matching pipe (ASTM B423), plate (B424) and fittings (B366). It shares the group with 625 and C-276, so changing between them does not change the class."
        ]
      },
      {
        "h2": "825 or 625: What Do You Give Up?",
        "paragraphs": [
          "Resistance to chlorides under a gasket. 825 has 2.5–3.5% molybdenum and 625 has 8–10%. In the maker's own test the difference is large:"
        ],
        "table": {
          "caption": "Temperature at which attack starts in acid ferric chloride, ASTM G48 C and D. Special Metals",
          "compact": true,
          "head": ["Alloy", "Open surface", "Under a crevice"],
          "rows": [
            ["Alloy 825", "30 °C", "5 °C"],
            ["Alloy 625", "Over 85 °C", "35 °C"],
            ["C-276", "Over 85 °C", "50 °C"]
          ]
        },
        "bullets": [
          "The test solution is very harsh, so these are not limits for your line. They show the order.",
          "In a real flue gas scrubber 825 was eaten through at the outlet, 1.24 mm in three months.",
          "Choose 825 for sulphuric and phosphoric acid with little chloride. Choose [625](/inconel-625-flanges/) or [C-276](/flanges/hastelloy-c276-flange/) when the chlorides are high and warm."
        ]
      },
      {
        "h2": "Why Do Gas Fields Use 825?",
        "paragraphs": [
          "Because the sour service standard sets no single limit for it. According to Outokumpu, ISO 15156-3 accepts annealed 825 without a restriction on temperature, hydrogen sulphide, chlorides or pH. It adds one warning: some combinations of these may still not be acceptable.",
          "Cold worked 825 is different. There the limits are 232 °C and 2 bar of hydrogen sulphide. A forged and annealed flange is on the safe side, so the certificate must say \"annealed\"."
        ]
      },
      {
        "h2": "What Is a Stabilising Anneal, and Who Needs It?",
        "paragraphs": [
          "Heating to 930–980 °C, then fast cooling. Titanium in the alloy ties up the carbon at that temperature, and the metal beside the weld keeps its resistance.",
          "Special Metals says that heavy sections can become sensitive while they cool from forging. If the part will be welded and then sees an aggressive medium, the anneal should be done in any case. Large weld neck flanges are both thick and welded, so write it on the order."
        ]
      },
      {
        "h2": "How Cold and How Hot Can 825 Go?",
        "paragraphs": [
          "Cold is no problem: the maker tested it down to −253 °C and it stayed tough. At high temperature it is not a creep alloy: above about 540 °C phases form that make it less ductile."
        ],
        "table": {
          "caption": "Impact strength of 825 plate, Charpy keyhole test. Special Metals bulletin",
          "compact": true,
          "head": ["Temperature", "Along the grain", "Across it"],
          "rows": [
            ["Room", "107 J", "113 J"],
            ["−196 °C", "91 J", "97 J"],
            ["−253 °C", "92 J", "92 J"]
          ]
        },
        "bullets": [
          "For hot gas above 540 °C look at [Incoloy 800H](/flanges/incoloy-800h-flange/). The names are close, but the alloys do different jobs."
        ]
      },
      {
        "h2": "825 or Alloy 20 for Sulphuric Acid?",
        "paragraphs": [
          "Special Metals, which has made both, calls their uses in wet corrosion essentially the same. So let the paper decide. 825 has the B564 forging and its class table without questions. For [alloy 20](/flanges/alloy-20-flange/) the forging standard has changed in recent years, and old orders name the wrong one."
        ]
      },
      {
        "h2": "RFQ Line for 825 Flanges",
        "paragraphs": [
          "\"36 weld neck flanges, NPS 8, ASME B16.5 Class 600, ring joint face, bore for Schedule 80, ASTM B564 UNS N08825, stabilising anneal at 930–980 °C after forging, NACE MR0175 / ISO 15156, EN 10204 3.1 certificate.\"",
          "Add temperature, chlorides and hydrogen sulphide for a sour line. Weld with 625 filler, or with 686CPT filler where the weld needs the highest resistance."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Analyser: nickel 38–46%, chromium 19.5–23.5%, molybdenum 2.5–3.5%, copper 1.5–3.0% and titanium 0.6–1.2%.",
          "Titanium is the quick test. Alloy 20 has none in its limits, and it has more copper.",
          "A magnet does not hold. 825 stays non-magnetic even at −196 °C.",
          "Mistake: \"Incoloy flange\" with no number. 800, 800H, 825 and 925 are four different alloys.",
          "Mistake: a cold worked bar turned into a flange for a sour line."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-825.pdf",
      "https://www.outokumpu.com/en/products/product-ranges/ultra",
      "https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-c-276.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/incoloy-800h-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "When Does a Flange Have to Be 800H?",
        "paragraphs": [
          "When the metal stays above about 593 °C (1100 °F) and carries load. ASTM B564 says that plain 800 is normally used up to that temperature and 800H above it. 800H, UNS N08810, has 0.05–0.10% carbon and a coarse grain, ASTM No. 5 or coarser. Order it to ASTM B564. The class table is Group 3.15 of ASME B16.5.",
          "The maker, Special Metals, even names flanges in its list of uses: inlet and outlet flanges for cracking tubes in vinyl chloride plants."
        ]
      },
      {
        "h2": "800H, 310 or 309: Which One Lasts in Your Gas?",
        "paragraphs": ["In hot air 310 comes close to 800H. In carburising gas and in ammonia it does not:"],
        "table": {
          "caption": "Attack on hot metal in three furnaces. Special Metals bulletin for 800H and 800HT",
          "compact": true,
          "head": ["Alloy", "Oxidation, mm a year", "Carbon gain, mg/cm²", "Nitrided depth, mm"],
          "rows": [
            ["800H", "0.15", "5.3", "0.135"],
            ["310", "0.23", "18.4", "0.234"],
            ["309", "2.15", "18.9", "0.244"],
            ["304", "Burnt through", "–", "1.118"]
          ]
        },
        "bullets": [
          "Oxidation: three months in a refinery furnace at 870–1150 °C.",
          "Carbon: 25 hours at 1095 °C in hydrogen with 2% methane.",
          "Nitriding: three years in an ammonia converter at 540 °C.",
          "Sulphur is the exception. In hydrogen with 1.5% hydrogen sulphide at 700 °C 800H did no better than [310](/flanges/ss-310s-flange/)."
        ]
      },
      {
        "h2": "Is the Weld as Strong as the Flange?",
        "paragraphs": [
          "Up to about 760 °C, yes. At 870 °C the weld has only half the strength of the flange beside it:"
        ],
        "table": {
          "caption": "Stress for rupture after 10,000 hours, in MPa. Special Metals bulletin",
          "compact": true,
          "head": ["Temperature", "800H flange", "Filler 82 weld"],
          "rows": [
            ["650 °C", "121", "141"],
            ["760 °C", "50", "57"],
            ["870 °C", "24", "12"],
            ["980 °C", "8.3", "4"]
          ]
        },
        "bullets": [
          "That is why the maker changes the filler above 790 °C to Filler Metal 617 or Electrode 117. Give the welder the metal temperature."
        ]
      },
      {
        "h2": "Why Do Some 800H Welds Crack After Start-Up?",
        "paragraphs": [
          "Stress left by welding relaxes when the metal first gets hot, and the grain boundaries can crack. Rolled Alloys describes this for N08811 above 538 °C (1000 °F). Its remedy is to heat the finished weld to 899 °C (1650 °F) for about one hour per inch of thickness, at least 30 minutes, and cool it in air.",
          "Much 800H is sold with both numbers, N08810 and N08811, so ask your engineer whether the step belongs in your procedure. It is easy in the shop and very hard on a hot reactor."
        ]
      },
      {
        "h2": "Can You Certify 800H as 800HT?",
        "paragraphs": [
          "Only if the heat meets the tighter limits. 800HT needs 0.06–0.10% carbon and 0.85–1.20% aluminium plus titanium. 800H may have as little as 0.30%. Our [800HT page](/flanges/incoloy-800ht-flange/) shows when the extra number pays, and the [Incoloy 800 page](/flanges/incoloy-800-flange/) compares the chemistry."
        ]
      },
      {
        "h2": "RFQ Line for 800H Flanges",
        "paragraphs": [
          "\"20 weld neck flanges, NPS 6, ASME B16.5 Class 900, raised face, bore for Schedule 120, ASTM B564 UNS N08810, solution annealed at 1149 °C minimum, grain size per lot, metal temperature ___ °C, gas ___, EN 10204 3.1 certificate.\"",
          "Name the gas. Reformer gas, ammonia and air ask for different things, as the table shows. Order spare flanges with the first lot, because every new heat needs its own grain size test."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Grain size 5 or a lower number. 6 and higher is too fine.",
          "Carbon 0.05–0.10%, from the certificate.",
          "Annealing temperature: 1149 °C (2100 °F) or more.",
          "Mistake: taking plain 800 for a hot line because 800H was hard to find. An analyser cannot tell them apart.",
          "Mistake: leaving wet acid in a line after years at 540–760 °C. The alloy can then be sensitive to attack along its grains.",
          "Mistake: hot bending at 650–870 °C. Special Metals advises against working in that range."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-800h-800ht.pdf",
      "https://www.rolledalloys.com/products/nickel/800h-at/",
      "https://www.rolledalloys.com/wp-content/uploads/2022/07/800H-AT-data-specs-rolled-alloys.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/incoloy-901-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Incoloy 901, Inconel 901 or Nimonic 901?",
        "paragraphs": [
          "They are one alloy, UNS N09901 (2.4662 in Europe). Special Metals publishes it as NIMONIC alloy 901, and dealers still sell it as Incoloy 901 or Inconel 901. Do not order by the trade name. Write UNS N09901 and an AMS or ISO number, and the certificate will match whoever melted it."
        ]
      },
      {
        "h2": "How Hot Can 901 Really Run?",
        "paragraphs": [
          "Plan with about 600 °C for a part that has to last. You will find three figures, and they answer three different questions:"
        ],
        "table": {
          "caption": "Published temperature figures for alloy 901",
          "compact": true,
          "head": ["Figure", "Who says it", "What it means"],
          "rows": [
            ["About 600 °C", "Special Metals", "Highest service temperature for discs, shafts, rings and casings"],
            ["538–760 °C", "Carpenter", "Range in which the alloy is strong"],
            ["871 °C", "United Performance Metals", "Oxidation of the surface, not strength"]
          ]
        }
      },
      {
        "h2": "Why 600 °C and Not 760 °C?",
        "paragraphs": [
          "Because the alloy turns brittle with time. Special Metals kept samples hot and then broke them at room temperature. After 10,000 hours, a little over a year, this is what was left:"
        ],
        "table": {
          "caption": "Impact energy of 901 at room temperature after heating, Charpy V-notch, in J. Special Metals bulletin",
          "compact": true,
          "head": ["Heated at", "30 hours", "1,000 hours", "10,000 hours"],
          "rows": [
            ["550 °C", "58", "41", "41"],
            ["600 °C", "44", "38", "15"],
            ["650 °C", "49", "14", "12"],
            ["700 °C", "41", "12", "5"],
            ["750 °C", "50", "5", "5"]
          ]
        },
        "bullets": [
          "At 550 °C nothing much happens. At 650 °C and above the loss comes within the first 1,000 hours.",
          "Tested hot, the samples kept more: 22 J at 600 °C after 10,000 hours. So the risk is greatest when the machine is cold, for example when a joint is opened."
        ]
      },
      {
        "h2": "Is There a Flange Standard for 901?",
        "paragraphs": [
          "Not from ASTM or ASME. The maker names AMS 5660 and AMS 5661 for bar and forging stock and ISO 9725 for forgings. ASTM B637-23, the standard for age-hardening nickel forgings, does not list N09901, and the ASME B16.5 list has no group for it.",
          "So a 901 flange is an engineered part. Your drawing gives the size, and your engineer gives the pressure."
        ]
      },
      {
        "h2": "901, 718 or a Class-Rated Alloy?",
        "bullets": [
          "The drawing or the machine maker names 901: stay with 901, and copy the AMS number.",
          "A new design up to about 650 °C: ask for [Inconel 718](/flanges/inconel-718-flange/) as well. It has an ASTM forging standard.",
          "A pipe flange with a class table for hot gas: [Incoloy 800H](/flanges/incoloy-800h-flange/).",
          "Real load well above 650 °C: compare [Inconel 617](/flanges/inconel-617-flange/).",
          "901 belongs in turbines: discs, shafts, rings, casings, seals and hot bolting."
        ]
      },
      {
        "h2": "What Should the Heat Treatment Record Show?",
        "paragraphs": [
          "Three steps for forged bar, as Special Metals recommends them. Without the two ageing steps the alloy stays soft:"
        ],
        "bullets": [
          "Solution treatment: 3 hours at 1090 °C, water quench.",
          "First ageing: 4 hours at 775 °C, air cool.",
          "Second ageing: 24 hours at 705–720 °C, air cool.",
          "Machining: United Performance Metals suggests rough machining in the annealed state and finishing after the heat treatment."
        ]
      },
      {
        "h2": "RFQ Line for 901 Flanges",
        "paragraphs": [
          "\"8 flanges to drawing ___, forged alloy 901 (UNS N09901) to ISO 9725, solution treated and double aged, chemistry to AMS 5660, hardness and one tensile test per heat treatment lot, impact test at room temperature, rating by purchaser, EN 10204 3.1 certificate with furnace charts.\"",
          "Say if the parts are spares, and send a photo of the old stamp if you have one. It often shows the AMS number that the drawing has lost."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Analyser: nickel about 43%, chromium 12.5%, molybdenum 6% and titanium 2.9%. 718 has far more chromium and has niobium.",
          "A magnet should not hold. 901 is non-magnetic.",
          "Mistake: \"ASTM B637 901\" on a quotation.",
          "Mistake: taking the oxidation figure as a design temperature.",
          "Mistake: a class number on the drawing without a calculated pressure."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/nimonic-alloy-901.pdf",
      "https://www.upmet.com/sites/default/files/datasheets/901.pdf",
      "https://www.carpentertechnology.com/alloy-finder/901",
      "https://standards.iteh.ai/catalog/standards/astm/9ba7b77d-4451-4939-bebe-69a3b2d7fd09/astm-b637-23",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/alloy-20-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "ASTM B462 or A182 F20: Which One Do You Write?",
        "paragraphs": [
          "Write ASTM A182 F20, UNS N08020 (2.4660 in Europe). Many old orders say ASTM B462. The 2018 edition of B462 listed this alloy and the current one does not. A182 still has it as grade F20, with at least 550 MPa tensile and 240 MPa yield.",
          "One point is left for your engineer. The ASME B16.5 list we checked is older than the 2020 edition. It puts alloy 20 in Group 3.1 and pairs it with B462. So ask before you order: \"Do you accept A182 F20 forgings on the Group 3.1 table?\" That answer is easy now and hard at the final inspection."
        ]
      },
      {
        "h2": "How Hot and How Strong Can the Sulphuric Acid Be?",
        "paragraphs": [
          "Up to about 60 °C alloy 20 is at ease at every strength that was tested. At 85 °C it already loses 0.18 to 0.46 mm a year."
        ],
        "table": {
          "caption": "Corrosion of alloy 20 in clean sulphuric acid, mm a year, one-week tests. Special Metals bulletin",
          "compact": true,
          "head": ["Acid", "20%", "70%", "90%"],
          "rows": [
            ["50 °C", "–", "0.05", "–"],
            ["60 °C", "0", "0.08", "0.10"],
            ["75 °C", "–", "0.13", "–"],
            ["85 °C", "0.46", "0.18", "0.38"],
            ["95 °C", "–", "–", "0.69"],
            ["Boiling", "0.43", "–", "–"]
          ]
        },
        "bullets": [
          "A dash means that the maker shows no test for that point. Do not guess between two values when the temperature is high. Ask for a coupon test."
        ]
      },
      {
        "h2": "What Changes When the Acid Contains Chlorides?",
        "paragraphs": [
          "Then alloy 20 is no longer the obvious choice. Rolled Alloys, which sells it, writes that it may not be the best option for sulphuric acid with raised chlorides, because it has little molybdenum. The pitting index shows the gap: 28 for alloy 20, 36 for 904L and 45 for a 6% molybdenum grade."
        ],
        "bullets": [
          "Look at [254 SMO](/flanges/254-smo-6mo-flange/) or [alloy 31](/flanges/alloy-31-flange/) for that service.",
          "Rolled Alloys also sells Zeron 100, a [super duplex S32760](/flanges/super-duplex-s32760-flange/), and says that it beats alloy 20 in sulphuric acid at most strengths. Treat that as a good reason for a test, not as proof for your line.",
          "Cracking is another matter. With 33% nickel alloy 20 is practically immune to chloride stress cracking, so it is often chosen where 316L has cracked."
        ]
      },
      {
        "h2": "Alloy 20, 825 or 904L?",
        "bullets": [
          "Clean sulphuric acid, pickling lines, or a plant that already runs on alloy 20: stay with alloy 20.",
          "The same acid, but the project wants an ASTM B564 forging and a class table without discussion: [Incoloy 825](/flanges/incoloy-825-flange/). Special Metals puts both alloys in the same uses.",
          "Mild acid, where 316L is only just too weak: [904L](/904l-stainless-steel-flange/). It has 25% nickel instead of 33%."
        ]
      },
      {
        "h2": "Does Alloy 20 Need Heat Treatment After Welding?",
        "paragraphs": [
          "Normally not. The carbon is low, and niobium (at least eight times the carbon) ties up what is left. So the metal beside the weld keeps its resistance as welded. For the weld itself Special Metals recommends filler 625, 622 or 686CPT."
        ]
      },
      {
        "h2": "Why Do Two Datasheets Show Different Design Stresses?",
        "paragraphs": [
          "We found this while checking. Two sheets from the same seller print the ASME stress for alloy 20 at 260 °C (500 °F). One says 18.2 ksi (125 MPa), the other 22.1 ksi (152 MPa). That is a gap of 21%.",
          "So do not size a flange from a datasheet, ours included. Let your engineer read the value in the ASME code itself, for the edition and the type of part."
        ]
      },
      {
        "h2": "RFQ Line for Alloy 20 Flanges",
        "paragraphs": [
          "\"60 slip-on flanges, NPS 2, ASME B16.5 Class 150, raised face, ASTM A182 F20 (UNS N08020), annealed at 925–1010 °C, niobium and copper on the certificate, EN 10204 3.1. Medium: 70% sulphuric acid at 50 °C, chlorides ___ ppm.\"",
          "If the piping class still says B462, write \"B462 or A182 F20\" and tell us. Order [alloy 20 fasteners](/alloy-20-fasteners/) on the same sheet if the outside gets wet with acid too."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Analyser: copper 3.0–4.0%, nickel 32–38%, chromium 19–21% and molybdenum 2–3%, with some niobium.",
          "Furnace chart: A182 asks for 925–1010 °C for F20. That is below the 1040 °C minimum of F304 and F316, so a chart copied from a stainless lot is wrong.",
          "Mistake: matching the flange to a cast valve by name. Cast grade CN7M has its own class table, Group 3.17. The flange is in Group 3.1.",
          "Mistake: choosing alloy 20 because the sheet says \"acid\". It was made for sulphuric acid. For hydrochloric acid start with [Hastelloy C-276](/flanges/hastelloy-c276-flange/)."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-020.pdf",
      "https://www.rolledalloys.com/wp-content/uploads/2022/07/Alloy-20_data-shee-specifications-rolled-alloys-1.pdf",
      "https://www.rolledalloys.com/wp-content/uploads/2022/07/ALLOY-20-V-S-AL-6XN-904L_rolled-alloys.pdf",
      "https://www.rolledalloys.com/wp-content/uploads/2022/07/ZERON-100-V-S-ALLOY-20_rolled-alloys.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://store.astm.org/b0462-18e01.html",
      "https://store.astm.org/standards/b462",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/alloy-31-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Which Standard Covers an Alloy 31 Flange?",
        "paragraphs": [
          "ASTM B564 or ASTM B462, UNS N08031 (1.4562 in Europe). Both standards for nickel alloy forgings list it, and ASME B16.5 has a class table for it, Group 3.13. The B16.5 list we checked names B564 for the forging, so write B564 if you need a pressure class. It asks for at least 650 MPa tensile, 276 MPa yield and 40% elongation. (The list is older than the 2020 edition, so have the group checked for the edition in your contract.)",
          "That is more than its close relative can offer. [Alloy 28](/flanges/alloy-28-flange/) has neither a flange standard nor a class table."
        ]
      },
      {
        "h2": "What Does Alloy 31 Add to 904L?",
        "paragraphs": [
          "More of everything that stops pits: 27% chromium instead of 21%, and 6.5% molybdenum instead of 4.5%. In the standard ferric chloride test it stays free of pits up to 85 °C, and 904L up to 45 °C."
        ],
        "table": {
          "caption": "Pitting index and pitting temperature, ASTM G48 method A. ATI datasheet for ATI 31",
          "compact": true,
          "head": ["Alloy", "Pitting index", "Pits start at"],
          "rows": [
            ["316", "24", "15 °C"],
            ["317", "30", "25 °C"],
            ["904L", "36", "45 °C"],
            ["AL-6XN (6% Mo)", "45", "75 °C"],
            ["Alloy 31", "53", "85 °C"]
          ]
        },
        "bullets": [
          "Compare index numbers only inside one table. ATI counts nitrogen 30 times and Outokumpu counts it 16 times. The same steel can therefore carry two different numbers."
        ]
      },
      {
        "h2": "How Does It Do in Boiling Acids?",
        "paragraphs": ["It comes closer to a nickel alloy than most buyers expect, but it is not untouched:"],
        "table": {
          "caption": "Boiling acids, loss in mm a year. ATI tests for alloy 31 (ten days), Special Metals tests for C-276 (seven or eight days)",
          "compact": true,
          "head": ["Boiling acid", "Alloy 31", "C-276"],
          "rows": [
            ["10% sulphuric", "0.73", "0.51"],
            ["1% hydrochloric", "0.24", "0.17"],
            ["65% nitric", "0.27", "Not tested"]
          ]
        },
        "bullets": [
          "Two laboratories made these tests, so read them as an indication and not as a race.",
          "The first two acids attack in a reducing way, and nitric acid oxidises. An alloy that takes all three is worth a look where the acid changes from batch to batch."
        ]
      },
      {
        "h2": "Alloy 31 or Hastelloy C-276?",
        "bullets": [
          "Alloy 31: flue gas cleaning, process water with chlorides, and acids that change between reducing and oxidising. ATI names chemical plants, oil and gas production and scrubbers at power plants and on ships.",
          "[C-276](/flanges/hastelloy-c276-flange/): hydrochloric acid, and sulphuric acid that contains chlorides.",
          "Alloy 31 has a little over half the nickel of C-276. When both would last, ask for both on one quotation and let the difference decide."
        ]
      },
      {
        "h2": "How Much Strength Does It Keep When Hot?",
        "paragraphs": [
          "At 204 °C it may carry about two thirds of its cold design stress. Above that it falls slowly:"
        ],
        "table": {
          "caption": "Maximum allowable stress for alloy 31, ASME Section VIII Division 1. As printed in the ATI datasheet",
          "compact": true,
          "head": ["Temperature", "Stress, MPa", "Share"],
          "rows": [
            ["38 °C", "184", "100%"],
            ["93 °C", "152", "83%"],
            ["149 °C", "137", "74%"],
            ["204 °C", "126", "68%"],
            ["316 °C", "113", "61%"],
            ["427 °C", "105", "57%"]
          ]
        },
        "bullets": [
          "For a standard flange use the class table of Group 3.13. These figures are for special flanges that your engineer calculates."
        ]
      },
      {
        "h2": "Which Filler Goes Into the Weld?",
        "paragraphs": [
          "Matching filler exists. Where the weld must resist as well as the flange, ATI suggests a stronger one, alloy 59, and says that scrubber builders often do this. See also [alloy 59 flanges](/flanges/alloy-59-flange/).",
          "ATI lists plate up to 12.7 mm thick as standard. A Class 150 flange of NPS 2 is already 17.5 mm thick. So plan forgings for [blind flanges](/flanges/blind-flanges/) too, and not plate."
        ]
      },
      {
        "h2": "RFQ Line for Alloy 31 Flanges",
        "paragraphs": [
          "\"30 weld neck flanges, NPS 4, and 10 blind flanges, NPS 4, ASME B16.5 Class 150, raised face, bore for Schedule 40S, ASTM B564 UNS N08031, solution annealed at 1149–1177 °C and quenched, PMI on every piece, EN 10204 3.1 certificate. Medium: ___, ___ °C, chlorides ___ ppm.\"",
          "Put pipe, fittings and flanges in one enquiry. One missing elbow can hold up a whole line."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Analyser: chromium 26–28%, nickel 30–32%, molybdenum 6.0–7.0% and copper 1.0–1.4%.",
          "Molybdenum is the one to read twice. Alloy 28 has the same chromium and nickel, but only about 3.5% molybdenum.",
          "The European numbers differ by one digit: alloy 31 is 1.4562 and alloy 28 is 1.4563. Write the UNS number next to it.",
          "Nitrogen 0.15–0.25% and carbon 0.015% or less, from the certificate.",
          "Mistake: putting it in the pressure table of 904L. The groups are 3.13 and 3.11."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/superaustenitic/ATI%2031%20Data%20Sheet.pdf",
      "https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-c-276.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22",
      "https://store.astm.org/standards/b462",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html",
      "https://www.wermac.org/flanges/dimensions_welding-neck-flanges_asme-b16-5.html"
    ]
  },
  'flanges/monel-400-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "What Should a Monel 400 Flange Order Say?",
        "paragraphs": [
          "ASTM B564, UNS N04400 (2.4360 in Europe). The class table is Group 3.4 of ASME B16.5. Monel is a trade name of Special Metals, and other mills sell the same metal as alloy 400. So order by the UNS number, and do not accept R-405 in its place. That is the free-machining version, and B564 does not list it."
        ]
      },
      {
        "h2": "Is Monel 400 Magnetic?",
        "paragraphs": [
          "Sometimes, and both answers are normal. The alloy changes from magnetic to non-magnetic somewhere between 21 and 49 °C, depending on the heat. So one flange can hold a magnet while the next one does not. The same flange can even pull on a cold morning and let go in the sun.",
          "That makes the magnet test useless for sorting Monel. If your parts must be non-magnetic, Special Metals says to look at another Monel alloy. [K-500](/flanges/monel-k500-flange/) is virtually non-magnetic."
        ]
      },
      {
        "h2": "Why Is It the First Choice for Hydrofluoric Acid?",
        "paragraphs": [
          "Because it is the one alloy on the maker's chart that stays below 0.51 mm a year at every HF strength, right up to the boiling point. C-276, 625, 825 and 316L all reach that rate at lower temperatures. Many forms of sulphuric and hydrochloric acid are fine too, as long as the conditions are reducing. Tell your engineer if air, oxygen or an oxidising salt gets into the acid.",
          "One step belongs on the order. The maker strongly recommends a stress relief of one hour at 538–649 °C with slow cooling, as a precaution against stress cracking in certain environments. Ask your process licensor if your HF service is one of them, and if the welds need it as well."
        ]
      },
      {
        "h2": "Is Monel 400 Good for Seawater?",
        "paragraphs": [
          "For water that flows, very good. For water that stands still, be careful: the maker reports pits and crevice attack in stagnant seawater. Its C-276 bulletin even lists Monel 400 among the metals that are attacked in seawater crevices. A gasket is a crevice."
        ],
        "bullets": [
          "Pump discharge, cooling water that runs day and night: Monel 400 fits.",
          "Fire water, ballast and standby lines that stay full: compare [254 SMO](/flanges/254-smo-6mo-flange/) or [super duplex](/duplex-2507-f53-f55-flange/)."
        ]
      },
      {
        "h2": "Does It Stay Tough in the Cold?",
        "paragraphs": [
          "Yes. It gets stronger as it cools and still stretches before it breaks. The maker found no brittle fracture in impact tests, even in liquid helium."
        ],
        "table": {
          "caption": "Monel 400 at low temperature. Special Metals bulletin, converted from ksi and °F",
          "compact": true,
          "head": ["Condition", "Tensile, MPa", "Yield, MPa", "Stretch"],
          "rows": [
            ["Forged, 21 °C", "634", "462", "31%"],
            ["Forged, −183 °C", "884", "631", "44.5%"],
            ["Forged, −253 °C", "979", "665", "38.5%"],
            ["Annealed, 21 °C", "542", "216", "51.5%"],
            ["Annealed, −183 °C", "795", "341", "49.5%"]
          ]
        },
        "bullets": [
          "At the hot end ASME Section VIII Division 1 stops at 482 °C. In air the maker calls it useful up to 538 °C."
        ]
      },
      {
        "h2": "Can You Weld a Monel Flange to Steel Pipe?",
        "paragraphs": [
          "Yes, with nickel-copper consumables. Special Metals butt-welded 32 mm Monel 400 to steel with Electrode 190. The joint broke in the weld at 538 MPa. Annealed Monel 400 plate itself has 482–586 MPa, so the joint is as strong as the flange.",
          "For Monel to Monel the filler wire is Filler Metal 60 (ERNiCu-7). Heat treatment does not harden this alloy. Only cold work does."
        ]
      },
      {
        "h2": "RFQ Line for Monel 400 Flanges",
        "paragraphs": [
          "\"40 weld neck flanges, NPS 3, ASME B16.5 Class 300, raised face, bore for Schedule 40, ASTM B564 UNS N04400, annealed, stress relief 1 hour at 538–649 °C (HF service), NACE MR0175 if the line is sour, EN 10204 3.1.\"",
          "Add the studs. [Monel 400 fasteners](/monel-400-fasteners/) match the flange, and [K-500 studs](/monel-400-fasteners/#k500) are the stronger choice."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Analyser: nickel 63% or more, copper 28–34% and iron 2.5% at most. Titanium means K-500.",
          "Weigh one piece. At 8.8 g/cm³ it is about 10% heavier than the same flange in 316L.",
          "Mistake: rejecting a lot because the magnet holds.",
          "Mistake: \"Monel flange\" with no number. 400, R-405 and K-500 are all Monel.",
          "Mistake: welding over cutting oil or marking paint. Clean the metal first."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/monel-alloy-400.pdf",
      "https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-c-276.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/nickel-200-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "When Is Nickel 200 the Right Flange?",
        "paragraphs": [
          "For caustic soda, and for products that must stay clean, as long as the metal stays at or below 315 °C. Order it to ASTM B564, UNS N02200 (2.4060 or 2.4066 in Europe). The class table is Group 3.2 of ASME B16.5. Above 315 °C the answer is [Nickel 201](/flanges/nickel-201-flange/), and that page explains why."
        ]
      },
      {
        "h2": "How Slowly Does Caustic Soda Attack It?",
        "paragraphs": ["Very slowly. Even at 75% strength and 205 °C the loss was 0.02 mm a year:"],
        "table": {
          "caption": "Nickel 200 in caustic soda, mm a year. Laboratory and plant tests published by Special Metals",
          "compact": true,
          "head": ["Caustic soda", "Temperature", "Loss"],
          "rows": [
            ["4%", "Room", "0.001"],
            ["14%, evaporator", "90 °C", "0.0005"],
            ["50%, storage tank", "55–75 °C", "0.0005"],
            ["50%", "130 °C", "0.028"],
            ["50%", "150 °C", "0.010"],
            ["75%", "120 °C", "0.025"],
            ["75%", "205 °C", "0.02"]
          ]
        },
        "bullets": [
          "The longer tests often show less loss than the short ones, because a black oxide film grows on the metal and protects it.",
          "Chlorates and some sulphur compounds in the caustic speed the attack up. Give both figures with the enquiry."
        ]
      },
      {
        "h2": "Can Nickel 200 Take Bleach, Salt and Acids?",
        "paragraphs": [
          "Salt yes, bleach only when it is weak. With acids, heat and air decide: both speed the attack up."
        ],
        "bullets": [
          "Salt: no stress cracking in any chloride salt. That is its great advantage over 304L and 316L.",
          "Bleach: 0.02 mm a year at 500 ppm chlorine and 25 °C. The maker sets 500 ppm as the limit for continuous contact, and about 3 g/l if the line is rinsed afterwards.",
          "Ferric, cupric and mercuric chloride: very corrosive. Special Metals accepts them only in low concentrations.",
          "Acetic acid with air in it: 1 mm a year at 5% strength and 10 mm at 85%, at room temperature.",
          "Ammonia water above 1%: can attack fast. Dry ammonia does no harm.",
          "Seawater: excellent when it flows, local attack when it stands still."
        ]
      },
      {
        "h2": "Why Do Food, Fibre and Phenol Plants Use It?",
        "paragraphs": [
          "For the product, not for the pipe. Special Metals names foods, synthetic fibres and caustic as cases where nickel keeps the product pure. Phenol is often stored and shipped in nickel-clad tanks, because the nickel keeps it clean and stops discoloration.",
          "If that is your reason, look at the gasket and the bolts too. A steel bolt or a loose flange that drips into the open joint can spoil what the nickel has protected."
        ]
      },
      {
        "h2": "Is Nickel 200 Magnetic?",
        "paragraphs": [
          "Yes, up to 360 °C. So a magnet cannot tell a nickel flange from a painted steel one. Use an analyser. It shows 99% nickel, or it shows iron."
        ]
      },
      {
        "h2": "How Strong Is a Nickel Flange?",
        "paragraphs": [
          "Not very. ASTM B564 asks for 380 MPa tensile and only 105 MPa yield. For F304L the yield minimum is 170 MPa. Nickel 200 has its own pressure table for that reason, Group 3.2. Do not carry a class over from a stainless line without a check.",
          "Two habits help: a soft gasket that seals at low bolt load, and a torque that is set for nickel. If you need more strength, compare [Inconel 600](/flanges/inconel-600-flange/)."
        ]
      },
      {
        "h2": "RFQ Line for Nickel 200 Flanges",
        "paragraphs": [
          "\"40 weld neck flanges, NPS 3, ASME B16.5 Class 150, raised face, bore for Schedule 40, ASTM B564 UNS N02200, annealed, nickel 99.0% minimum, EN 10204 3.1 certificate. Medium: 50% caustic soda, 90 °C, chlorates ___ ppm.\"",
          "For sizes above NPS 6 ask for a second price: nickel stub ends with [lap joint flanges](/flanges/lap-joint-flanges/) in steel. Only the stub then needs to be nickel."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Nickel 99.0% or more, iron 0.40% or less, copper 0.25% or less.",
          "Carbon up to 0.15% is correct for 200. If you need 0.02%, you need 201.",
          "Joint to steel: Nickel Filler Metal 61 or Electrode 141. Put it in the welding procedure before the flanges arrive.",
          "Mistake: writing ASTM B160 for a forged flange. B160 is the standard for rod and bar.",
          "Mistake: \"pure nickel\" with no UNS number.",
          "Mistake: a grinding disc that was used on steel. The iron stays in the soft surface and rusts."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.specialmetals.com/documents/technical-bulletins/nickel-200.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/titanium-grade-1-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Who Needs a Titanium Grade 1 Flange?",
        "paragraphs": [
          "Very few lines need a solid one. Grade 1 is the softest pure titanium, with half the yield strength of Grade 2, and it is not more corrosion resistant. Its strong point is that it can be formed. So it belongs in stub ends, flared laps and linings, with a stronger metal behind it.",
          "If your drawing does ask for a solid flange, order it to ASTM B381 F-1, UNS R50250, and let your engineer check the thickness. For most pipe flanges [titanium Grade 2](/flanges/titanium-grade-2-flange/) is the better start."
        ]
      },
      {
        "h2": "What Does Half the Yield Strength Mean?",
        "paragraphs": [
          "A Grade 1 flange starts to bend for good at about half the load. ASME B16.5 will not warn you. The list we checked, from an edition before 2020, has no titanium in it at all:"
        ],
        "table": {
          "caption": "Minimum strength of titanium forgings, ASTM B381-21",
          "compact": true,
          "head": ["Grade", "Tensile, MPa", "Yield, MPa", "Stretch"],
          "rows": [
            ["F-1", "240", "138", "24%"],
            ["F-2", "345", "275", "20%"],
            ["F-12", "483", "345", "18%"],
            ["F-5", "895", "828", "10%"]
          ]
        },
        "bullets": [
          "[Grade 12](/flanges/titanium-grade-12-flange/) and [Grade 5](/flanges/titanium-grade-5-flange/) are in the table for scale. They are different metals with other uses."
        ]
      },
      {
        "h2": "Where Is the Softness an Advantage?",
        "bullets": [
          "Stub ends and laps: ATI ranks Grades 1, 11 and 17 as the easiest titanium to form. That is what a lap needs when it is turned over.",
          "Linings: thin Grade 1 sheet over a steel flange face, where only the wetted side has to be titanium.",
          "The other side of softness: a gasket face in Grade 1 takes scratches easily. Keep the covers on until the joint is made."
        ]
      },
      {
        "h2": "Does Grade 1 Resist Salt Water Better Than Grade 2?",
        "paragraphs": [
          "No. ATI gives one limit for Grades 1 to 4: normally no crevice corrosion below 80 °C, at any pH. Above that the answer is palladium. Grade 11 is Grade 1 with 0.12–0.25% palladium, and it holds up to 250 °C if the pH stays above 1. The stronger version with palladium is [Grade 7](/flanges/titanium-grade-7-flange/).",
          "There is one small plus. Soft titanium suffers less from hydrogen. ATI says that hydrogen is usually picked up above 80 °C, when the titanium touches an active metal or the pH is below 3 or above 12."
        ]
      },
      {
        "h2": "Can One Certificate Cover Grade 1 and Grade 2?",
        "paragraphs": [
          "Sometimes. The chemical limits of Grade 1 are the tighter ones: oxygen 0.18% and iron 0.20%, against 0.25% and 0.30% for Grade 2. So every Grade 1 heat passes the Grade 2 chemistry. Strength decides: the heat must also reach 345 MPa tensile and 275 MPa yield.",
          "Ask the mill before it starts. A dual certificate lets you use one stock for laps and for solid flanges."
        ]
      },
      {
        "h2": "RFQ Line for Grade 1 Stub End Sets",
        "paragraphs": [
          "\"200 sets, NPS 3, Class 150: stub end in titanium Grade 1 to ASTM B363, Schedule 10S, long pattern to ASME B16.9, gasket face machined, with lap joint flange to ASME B16.5, ASTM A105, painted. EN 10204 3.1 certificate for both parts.\"",
          "The loose steel flange carries the bolts and has a normal class rating. See [lap joint flanges](/flanges/lap-joint-flanges/) for the fit between the two parts."
        ]
      },
      {
        "h2": "Welding a Titanium Stub End",
        "paragraphs": [
          "TIG with pure argon, also behind the torch: ATI recommends a trailing shield. The metal must be free of oil and grease. It needs no preheating and no heat treatment afterwards. Titanium also sticks to other metals more easily than stainless steel does, so do not let a steel clamp slide over the lap."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Oxygen 0.18% and iron 0.20% at most, from the certificate.",
          "A handheld analyser cannot separate Grade 1 from Grade 2. Both read as titanium, and the difference is oxygen. Match the heat numbers instead.",
          "Mistake: writing \"F1\" without B381. ASTM A182 F1 is a carbon-molybdenum steel.",
          "Mistake: taking the bolt load or the thickness from a Grade 2 calculation.",
          "Mistake: \"pure titanium\" as the whole material line. Grades 1 to 4 are all pure titanium."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/a4e1494c-76aa-4149-b65b-87ad47e46fbf/astm-b381-21",
      "https://www.atimaterials.com/Products/Documents/datasheets/titanium/alloyed/ati_corrosion_resistant_titanium%20_alloys_tds_en5.pdf",
      "https://www.rolledalloys.com/articles/titanium-grades-and-relative-properties/",
      "https://store.astm.org/standards/b363",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/titanium-grade-5-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Is Grade 5 a Normal Material for Pipe Flanges?",
        "paragraphs": [
          "No. For a pipeline Grade 2 is the usual titanium. Grade 5, also written \"titanium Gr 5\" or Ti-6Al-4V (UNS R56400), is an alloy for parts where every kilogram counts. Rolled Alloys names turbine discs and rings, aircraft parts, fasteners and chemical process equipment. Order forgings to ASTM B381 F-5. ASME B16.5 has no group for it, so a class number gives you the dimensions and your engineer gives the pressure."
        ]
      },
      {
        "h2": "How Strong Is It for Its Weight?",
        "paragraphs": [
          "Divide the yield strength by the density and Grade 5 leads every other flange metal on this list:"
        ],
        "table": {
          "caption": "Minimum yield strength against weight. Worked out by us from ASTM and AMS minimums and the makers' densities",
          "compact": true,
          "head": ["Metal", "Yield, MPa", "Density", "Ratio"],
          "rows": [
            ["Titanium Grade 5", "828", "4.43", "187"],
            ["Inconel 718, aged", "1034", "8.19", "126"],
            ["Super duplex F55", "550", "7.8", "71"],
            ["Titanium Grade 2", "275", "4.51", "61"],
            ["F316L", "170", "8.0", "21"]
          ]
        },
        "bullets": [
          "Density is in g/cm³. The ratio only compares strength with weight. It says nothing about corrosion or stiffness: titanium is about half as stiff as steel."
        ]
      },
      {
        "h2": "Does ASTM B381 Guarantee This Strength for Every Size?",
        "paragraphs": [
          "No, and that is easy to miss. The strength table of B381 applies to forgings with a cross section of up to 1,935 mm² (3 square inches). Above that, the figures have to be agreed between buyer and maker. Many flanges are above it:"
        ],
        "figure": {
          "src": "/diagrams/titanium-grade-5-ring-section.svg",
          "alt": "Sections through one side of NPS 4 weld neck flanges: the Class 150 ring has 1,470 mm² and is within the limit of 1,935 mm²; Class 300 with 2,350 mm² and Class 600 with 3,470 mm² are above it",
          "width": 640,
          "height": 392,
          "caption": "The square shows 1,935 mm² at the same scale as the flanges."
        },
        "table": {
          "caption": "Cross section of the flange ring in mm², with the raised face and without the hub. Weld neck, Schedule 40 bore. Worked out by us from the ASME B16.5 dimensions and rounded",
          "compact": true,
          "head": ["Size", "Class 150", "Class 300", "Class 600"],
          "rows": [
            ["NPS 2", "880", "1,200", "1,550"],
            ["NPS 4", "1,470", "2,350", "3,470"],
            ["NPS 6", "1,550", "2,950", "5,010"],
            ["NPS 8", "1,970", "3,570", "6,260"]
          ]
        },
        "bullets": [
          "In Class 150 the limit is passed at NPS 8, and in Classes 300 and 600 at NPS 4. The rough forging is larger still.",
          "So write the strength you need into the order, and say where the test piece comes from: the thickest part of the flange."
        ]
      },
      {
        "h2": "Annealed, or Solution Treated and Aged?",
        "paragraphs": [
          "Annealed. The B381 figures are for annealed forgings, and the gain from ageing is small: typical bar goes from 951–1069 MPa to 1034–1186 MPa tensile. Rolled Alloys adds that sections over 25 mm may not reach the full properties, because the alloy does not harden deep enough. In Class 300 the ring of an NPS 4 flange is already 32 mm thick."
        ]
      },
      {
        "h2": "Which Fluids Attack or Crack Grade 5?",
        "bullets": [
          "Attack, sometimes quickly: hydrofluoric, hydrochloric, sulphuric and phosphoric acid.",
          "Cracking: methanol, and red fuming nitric acid. In hot chlorides Grade 5 can crack too, although Rolled Alloys places it among the better titanium alloys.",
          "Hydrogen: strong titanium alloys are more sensitive to it than Grades 1 and 2. Take care above 80 °C where the flange touches an active metal or is under cathodic protection.",
          "For acids and brine in a plant compare [Grade 2](/flanges/titanium-grade-2-flange/) and [Grade 7](/flanges/titanium-grade-7-flange/) first."
        ]
      },
      {
        "h2": "How Hot Can It Run, and What About Grade 23?",
        "paragraphs": [
          "Grade 5 keeps high strength up to 316 °C and is used up to 399 °C. For more heat you need a nickel alloy such as [Inconel 718](/flanges/inconel-718-flange/) or, for turbine rings, [alloy 901](/flanges/incoloy-901-flange/).",
          "Grade 23 is the same alloy with less oxygen (0.13% instead of 0.20%) and a little less strength: 828 MPa tensile and 759 MPa yield. Rolled Alloys names medical implants as its main use. For a flange take it only if the drawing asks for it."
        ]
      },
      {
        "h2": "RFQ Line for Grade 5 Flanges",
        "paragraphs": [
          "\"10 blind flanges to drawing ___, dimensions to ASME B16.5 NPS 4 Class 600, ASTM B381 F-5 (UNS R56400), annealed, 895 MPa tensile and 828 MPa yield minimum in the full section, tested from the thickest part, ultrasonic test, rating by purchaser, EN 10204 3.1 certificate.\"",
          "Bolts are part of the same calculation. [Grade 5 fasteners](/titanium-grade-2-fasteners/) save weight, but they stretch more than steel bolts under the same load."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Analyser: aluminium 5.5–6.75% and vanadium 3.5–4.5%. Pure titanium has neither.",
          "Oxygen 0.20% and iron 0.40% at most, from the certificate.",
          "Mistake: writing \"F5\" without B381. ASTM A182 F5 is a steel with 5% chromium, and that is what you may get.",
          "Mistake: silver-plated bolts in a marine joint. Rolled Alloys warns that silver bonds with chlorine there.",
          "Mistake: a methanol test or flush through Grade 5 parts."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/a4e1494c-76aa-4149-b65b-87ad47e46fbf/astm-b381-21",
      "https://www.rolledalloys.com/wp-content/uploads/6AL4V_Data-sheet.pdf",
      "https://www.rolledalloys.com/articles/titanium-grades-and-relative-properties/",
      "https://www.atimaterials.com/Products/Documents/datasheets/titanium/alloyed/ati_corrosion_resistant_titanium%20_alloys_tds_en5.pdf",
      "https://www.rolledalloys.com/wp-content/uploads/718vsAMSvsAPI-6A_USA.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.wermac.org/flanges/dimensions_welding-neck-flanges_asme-b16-5.html",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'flanges/titanium-grade-7-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "When Do You Need Grade 7 and Not Grade 2?",
        "paragraphs": [
          "When hot salt water or acid brine sits under the gasket. Pure titanium is normally safe there below 80 °C. Titanium with palladium is normally safe up to 250 °C, as long as the pH stays above 1. The strength is the same, so Grade 7 buys corrosion resistance and nothing else.",
          "Order it to ASTM B381 F-7, UNS R52400. Like all titanium it has no pressure group in the ASME B16.5 list we checked, so the rating comes from your engineer."
        ]
      },
      {
        "h2": "Grade 7, 11, 16 or 17?",
        "paragraphs": [
          "Four grades hold palladium, and ATI gives all four the same temperature limit. They differ in strength and in the amount of palladium:"
        ],
        "table": {
          "caption": "Titanium with palladium against Grade 2. ASTM B381-21 minimums, crevice limits from ATI",
          "compact": true,
          "head": ["Grade", "Palladium", "Yield, MPa", "Crevice limit"],
          "rows": [
            ["F-2", "None", "275", "80 °C, any pH"],
            ["F-7", "0.12–0.25%", "275", "250 °C, pH > 1"],
            ["F-16", "0.04–0.08%", "275", "250 °C, pH > 1"],
            ["F-11", "0.12–0.25%", "138", "250 °C, pH > 1"],
            ["F-17", "0.04–0.08%", "138", "250 °C, pH > 1"]
          ]
        },
        "bullets": [
          "Grade 16 has the strength of Grade 7 with about a third of the palladium. If your specification allows it, ask for both on one quotation.",
          "[Grade 12](/flanges/titanium-grade-12-flange/) goes another way, with nickel and molybdenum instead of palladium."
        ]
      },
      {
        "h2": "How Much Palladium Is in One Flange?",
        "paragraphs": [
          "Only a few grams, but it is a precious metal. The design changes that figure more than the grade does:"
        ],
        "table": {
          "caption": "Palladium in one finished piece, Class 150, Schedule 10S. Worked out by us from the weights and the ASTM limits",
          "compact": true,
          "head": ["Piece", "NPS 4", "NPS 8"],
          "rows": [
            ["Solid weld neck, Grade 7", "4.5–9.4 g", "11.0–22.9 g"],
            ["Stub end, Grade 7", "1.1–2.3 g", "3.3–6.9 g"],
            ["Stub end, Grade 16", "0.4–0.7 g", "1.1–2.2 g"]
          ]
        },
        "bullets": [
          "A stub end with a steel [lap joint flange](/flanges/lap-joint-flanges/) puts the palladium only where the brine is."
        ]
      },
      {
        "h2": "Does the Whole Line Have to Be Grade 7?",
        "paragraphs": [
          "Ask your engineer. Crevice corrosion needs a tight gap, and in a pipeline the gaps are at the gaskets, the threads and under deposits. A plain pipe wall has none. So a line can have [Grade 2](/flanges/titanium-grade-2-flange/) pipe with Grade 7 flanges or stub ends, if the welding procedure covers the mix.",
          "The weld is part of the answer. Welded with plain Grade 2 filler, it holds less palladium than the flange. State the filler on the order."
        ]
      },
      {
        "h2": "Does Grade 7 Resist Reducing Acids?",
        "paragraphs": [
          "Better than Grade 2, says Rolled Alloys, but do not read that as a free pass. ATI still rules titanium out for fluorides, strong reducing acids, very strong caustic and dry chlorine, and for pure oxygen, where it can burn. Send the acid, its strength and the highest temperature with the enquiry. If the acid is new to your plant, run a coupon test first."
        ]
      },
      {
        "h2": "RFQ Line for Grade 7 Flanges",
        "paragraphs": [
          "\"24 weld neck flanges, NPS 4, dimensions to ASME B16.5 Class 150, raised face, bore for Schedule 10S, ASTM B381 F-7 / F-7H (UNS R52400), annealed, palladium on the certificate, design ___ bar at ___ °C, rating by purchaser, EN 10204 3.1. Medium: brine, ___ °C, pH ___.\"",
          "F-7H is the same metal with 400 MPa guaranteed tensile strength instead of 345. Asking for both on one certificate gives your engineer the higher figure."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Palladium 0.12–0.25% on the certificate, for every heat. It is the only thing you are paying extra for.",
          "Mark Grade 7 pieces as soon as they arrive. They look and weigh the same as Grade 2, and nobody can sort them by eye later.",
          "Ask for palladium in the PMI report. \"Titanium\" alone proves nothing.",
          "Mistake: buying Grade 7 because it sounds stronger.",
          "Mistake: \"F7\" or \"Gr. 7\" without ASTM B381. In ASTM A193 and A194, B7 and 7 are steel bolts and nuts."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/a4e1494c-76aa-4149-b65b-87ad47e46fbf/astm-b381-21",
      "https://www.atimaterials.com/Products/Documents/datasheets/titanium/alloyed/ati_corrosion_resistant_titanium%20_alloys_tds_en5.pdf",
      "https://www.rolledalloys.com/articles/titanium-grades-and-relative-properties/",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
};
