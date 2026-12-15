// Page guides for the nickel-alloy flange pages, merged into FITTING_GUIDES and rendered by ProductPage.
// Each page's FAQs live in its FAQs field in products.json so the FAQPage schema matches the page.
// Chemistry, specs and service limits come only from the producer datasheets listed in each guide's sources,
// opened 2026-12-13. Where a datasheet names no forging spec, the guide says so instead of guessing one.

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
          'Compare [Inconel 601 flanges](/flanges/inconel-601-flange/), [Inconel 625 flanges](/flanges/inconel-625-flange/), [Inconel 690 flanges](/flanges/inconel-690-flange/) and [Incoloy 800 flanges](/flanges/incoloy-800-flange/). Flange types start at [weld neck flanges](/flanges/weld-neck-flanges/), and bolts and nuts in the same alloy are on the [Inconel 600 fasteners](/inconel-600-fasteners/) page.',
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
};
