// Page guides for the nickel-alloy flange pages, merged into FITTING_GUIDES and rendered by ProductPage.
// Each page's FAQs live in its FAQs field in products.json so the FAQPage schema matches the page.
// Chemistry, specs and service limits come only from the producer datasheets listed in each guide's sources,
// opened 2026-12-13. Where a datasheet names no forging spec, the guide says so instead of guessing one.
// Batch 2026-12-25 (K-500, 601, 617, 800HT, 925, Nickel 201, 317, alloy 28, duplex 2304, titanium Grade 2, Hastelloy overview): every figure comes
// from the producer datasheets, ASTM preview pages and the Wermac list of ASME B16.5 material groups named in each guide's sources, opened 2026-12-24
// and 2026-12-25. An alloy that is missing from that list is described as "no class rating". Weights of flanges and stub ends were worked out here from
// the B16.5 and B16.9 dimensions (method checked against Wermac's weight chart). Metric values are converted from ksi, °F and mpy.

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
          'Other heat-resisting choices: [Inconel 600 flanges](/flanges/inconel-600-flange/), [Inconel 625 flanges](/flanges/inconel-625-flange/) and [SS 310S flanges](/flanges/ss-310s-flange/). For acid service, start with [Hastelloy C-276 flanges](/flanges/hastelloy-c276-flange/).',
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
          'Compare [Inconel 625 flanges](/flanges/inconel-625-flange/), [Hastelloy C-276 flanges](/flanges/hastelloy-c276-flange/), [Hastelloy C-22 flanges](/flanges/hastelloy-c22-flange/) and [alloy 59 flanges](/flanges/alloy-59-flange/). Flange types start at [weld neck flanges](/flanges/weld-neck-flanges/).',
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
          'Compare [Inconel 601 flanges](/flanges/inconel-601-flange/), [Inconel 617 flanges](/flanges/inconel-617-flange/), [Inconel 625 flanges](/flanges/inconel-625-flange/), [Inconel 690 flanges](/flanges/inconel-690-flange/) and [Incoloy 800 flanges](/flanges/incoloy-800-flange/). Flange types start at [weld neck flanges](/flanges/weld-neck-flanges/), and bolts and nuts in the same alloy are on the [Inconel 600 fasteners](/inconel-600-fasteners/) page.',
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
          "In a flanged joint the bolts are where that strength helps most. The thickness of an ASME B16.5 flange is already fixed by the table, whatever the alloy. ASME Code Case 1192 accepts K-500 as bolting up to 500 °F (260 °C). So ask for both options: K-500 flanges, or [Monel 400 flanges](/flanges/monel-400-flange/) with [K-500 studs and nuts](/monel-k500-fasteners/)."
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
          "Loaded, and the line needs an ASME class: [Incoloy 800HT](/flanges/incoloy-800ht-flange/), certified as 800H too.",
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
          "Mistake: ordering 617 because a line is corrosive. For cool, wet service compare [Inconel 625](/flanges/inconel-625-flange/), which has a B16.5 group.",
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
          "Up to 315 °C (600 °F) either grade works. Above it, the carbon in Nickel 200 slowly comes out along the grain boundaries as graphite and makes the metal brittle. Nickel 201 has too little carbon for that to happen."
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
    "updated": "2026-12-25",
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
          "Mistake: choosing 317L for seawater. Its pitting index of 28 is far below the 43 of super duplex 2507."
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
    "updated": "2026-12-25",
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
          "No. ASME B16.5 does not list S32304, so an F68 flange has no class table at all. (That is from a list older than the 2020 edition. If your contract names B16.5-2025, have it checked there.) Your engineer has to set the rating. The way round it is a listed grade on 2304 pipe: [2205 flanges](/duplex-2205-f51-f60-flange/) (F51, Group 2.8), or [316L](/316l-stainless-steel-flange/) where its corrosion resistance is enough.",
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
            ["NPS 2", "1.3", "0.4"],
            ["NPS 4", "3.7", "0.9"],
            ["NPS 6", "5.5", "1.9"],
            ["NPS 8", "9.1", "2.8"]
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
          "Hot, acidic brine: crevice corrosion can start under the gasket. It depends on temperature and pH. Compare [Grade 7](/flanges/titanium-grade-7-flange/), which holds 0.12–0.25% palladium, or [Grade 12](/flanges/titanium-grade-12-flange/).",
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
};
