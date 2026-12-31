// Page-specific guides for the 15 special-alloy pages under /seamless-pipes/, merged into FITTING_GUIDES and rendered by ProductPage.
// Each page's FAQs live in its FAQs field in products.json so the FAQPage schema matches the page.
// Every figure was read on 26 Dec 2026 in the source named in the caption or in `sources`. Weights: kg/m = π × t × (OD − t) × density.
// Mill test pressures: ASTM A999, P = 2St/D with S = half the minimum yield strength, rounded and capped as A999 says.

const U = '2026-12-27';
const CTA = (what) => ({ label: `Request a ${what} quotation`, href: '/contact-us/' });
const A312 = 'https://standards.iteh.ai/catalog/standards/astm/c7ab4aa9-55f6-4170-863d-7cbdc6036084/astm-a312-a312m-24';
const A376 = 'https://standards.iteh.ai/catalog/standards/astm/5ed441dc-786c-44f7-854e-80dc562461aa/astm-a376-a376m-06-2011';
const A999 = 'https://standards.iteh.ai/catalog/standards/astm/71fb4cdb-9728-4f91-b1a7-44252406ab14/astm-a999-a999m-23';
const A790 = 'https://standards.iteh.ai/catalog/standards/astm/9c76769c-2f94-4140-b11b-b411a559b487/astm-a790-a790m-24';
const AL = (n) => `https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/${n}/`;
const ATI347 = 'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/austenitic/ati_321_347_348_tds_en3_v1.pdf';
const ULTRA = 'https://www.outokumpu.com/en/products/product-ranges/ultra';
const FORTA = 'https://www.outokumpu.com/en/products/product-ranges/forta';
const ANSI = 'https://www.alleima.com/en/products/tube-pipe/tubular-products/ansiasme-pipe/';
const A511 = 'https://standards.iteh.ai/catalog/standards/astm/b23dc572-1de9-4ff9-a616-64642a20d1bd/astm-a511-a511m-21a';
const SUPRA = 'https://www.outokumpu.com/en/products/product-ranges/supra';
const B36 = 'https://www.engineeringtoolbox.com/asme-steel-pipes-sizes-d_42.html';
const A0110 = 'https://standards.iteh.ai/catalog/tc/astm/236dfb40-5a75-473a-b5c9-eeeea4d762ff/a01-10';

export const SEAMLESS_PIPE_GUIDES = {
  'seamless-pipes/ss-321-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'Which Grade Do You Write: TP321 or TP321H?',
        paragraphs: [
          'Write ASTM A312 TP321 for welded lines, and TP321H where the design counts on creep strength. The maker\'s creep table for this steel begins at 550 °C. Above that temperature, ask the designer which of the two the calculation used.',
        ],
        table: {
          caption: 'TP321 and TP321H seamless pipe in ASTM A312-24',
          compact: true,
          head: ['Property', 'TP321', 'TP321H'],
          rows: [
            ['UNS number', 'S32100', 'S32109'],
            ['Carbon', '0.08% max', '0.04 to 0.10%'],
            ['Titanium', '5 × (C+N) to 0.70%', '4 × (C+N) to 0.70%'],
            ['Chromium, nickel', '17–19%, 9–12%', 'The same'],
            ['Anneal, cold-finished pipe', '1040 °C or hotter', '1100 °C or hotter'],
            ['Anneal, hot-finished pipe', '1040 °C or hotter', '1050 °C or hotter'],
          ],
        },
        bullets: [
          'One heat can meet both columns: carbon of 0.04 to 0.08%, enough titanium and the hotter anneal. Ask for dual marking before you split an order into two lots.',
          'The hotter anneal has a drawback. ASTM A376, the sister standard for high-temperature pipe, warns that annealing above 1065 °C can weaken the resistance to grain-boundary corrosion later. If your line runs hot and also collects acid condensate, ask for its supplementary requirement S9, a second anneal at lower temperature.',
        ],
      },
      {
        h2: 'Why Does 321 Pipe Have Two Strength Values?',
        paragraphs: [
          'Because thick walls are allowed to be weaker. The scope of ASTM A312 says it directly: seamless TP321 and TP321H with a nominal wall over 9.5 mm (3/8 in) have lower strength requirements. ASTM A376 prints the numbers:',
        ],
        table: {
          caption: 'Minimum strength of seamless pipe at room temperature, ASTM A376 Table 2',
          compact: true,
          head: ['Grade and wall', 'Tensile', 'Yield'],
          rows: [
            ['TP321, up to 9.5 mm', '515 MPa', '205 MPa'],
            ['TP321, over 9.5 mm', '480 MPa', '170 MPa'],
            ['TP347, any wall', '515 MPa', '205 MPa'],
          ],
        },
        bullets: [
          'The yield strength falls by 17%. A wall calculated with 205 MPa is too thin when the pipe belongs in the second line.',
          'Old drawings are a trap. Before its 1988 edition, A376 gave thick 321 pipe the full value.',
        ],
      },
      {
        h2: 'Which Pipe Sizes Are Over the 9.5 mm Limit?',
        paragraphs: [
          'From NPS 6 upward, common schedules cross the line. At NPS 12 two walls with nearly the same name fall on different sides: Sch 40S is exactly 3/8 in, Sch 40 is thicker.',
        ],
        table: {
          caption: 'Nominal walls on both sides of the limit, from the ASME B36.10M and B36.19M size tables',
          head: ['NPS', 'Full strength', 'Lower strength'],
          rows: [
            ['2', 'Up to Sch 160 (8.74 mm)', 'XXS (11.07 mm)'],
            ['3', 'Up to Sch 80S (7.62 mm)', 'Sch 160 (11.13 mm)'],
            ['4', 'Up to Sch 80S (8.56 mm)', 'Sch 120 (11.1 mm) and up'],
            ['6', 'Up to Sch 40S (7.11 mm)', 'Sch 80S (10.97 mm) and up'],
            ['8', 'Up to Sch 40S (8.18 mm)', 'Sch 60 (10.31 mm) and up'],
            ['10', 'Up to Sch 40S (9.27 mm)', 'Sch 80S (12.70 mm) and up'],
            ['12', 'Up to Sch 40S (9.53 mm)', 'Sch 40 (10.31 mm) and up'],
          ],
        },
      },
      {
        h2: 'How Hot Can 321 Pipe Run?',
        paragraphs: [
          'Up to about 850 °C in air, and less in most process gases. The table comes from Alleima, a maker of 321 pipe. It is about scaling and gas attack, not about pressure. The allowed stress comes from your design code: ATI, another maker, notes that 321 is used up to 816 °C under the ASME code, and 304L only up to 426 °C.',
        ],
        table: {
          caption: 'Highest temperature for 321 by medium, Alleima 6R35 datasheet',
          head: ['Medium', 'Limit'],
          rows: [
            ['Air', '850 °C'],
            ['Steam', '750 °C'],
            ['Ammonia synthesis gas', 'About 550 °C'],
            ['Flue gas with sulphur', '600 to 750 °C, depending on oxygen, sodium and vanadium'],
          ],
        },
        subsections: [
          {
            h3: 'Yield strength when hot',
            table: {
              caption: 'Minimum 0.2% proof strength of 321 tube and pipe, Alleima 6R35 datasheet',
              compact: true,
              head: ['Temperature', 'Yield, MPa'],
              rows: [['100 °C', '180'], ['200 °C', '160'], ['300 °C', '140'], ['400 °C', '130'], ['500 °C', '125'], ['600 °C', '120']],
            },
            bullets: [
              'For extruded pipe with more than 10 mm wall, Alleima warns that these values can be 20 MPa lower at 100 °C and 10 MPa lower from 200 to 600 °C.',
            ],
          },
        ],
      },
      {
        h2: '321, 304L, 347 or Duplex: Which One When?',
        paragraphs: ['Decide by the temperature in service, not by the welding alone.'],
        bullets: [
          'Welded, but never hot in service: 304L. ATI writes that it has replaced the stabilised grades where only welding or short heating is involved.',
          'Welded and working between 427 and 816 °C: 321.',
          'The same heat with a wall over 9.5 mm: compare [347 pipe](/seamless-pipes/ss-347-seamless-pipe/), which keeps its full strength.',
          'Long service under pressure from 600 °C: [347H pipe](/seamless-pipes/ss-347h-seamless-pipe/) holds more stress over the years.',
          'Water with chlorides above about 60 °C: none of these, because they can crack. Alleima points to [duplex 2304](/seamless-pipes/duplex-2304-seamless-pipe/) for that case.',
        ],
      },
      {
        h2: 'What Should the Welder and the Bender Know?',
        paragraphs: [
          'Use filler ER347, not a 321 wire, because 321 loses part of its titanium in the arc. No preheat, heat input below 1.5 kJ/mm, and below 150 °C between passes. Heat treatment after welding is normally not needed.',
        ],
        bullets: [
          'Cold bends normally stay as they are. The degree of bending and the service decide.',
          'Hot bending is done between 1100 and 850 °C, and a solution anneal must follow.',
          'For long heating followed by an aggressive liquid, ATI describes a stabilising anneal at 843 to 899 °C for up to five hours.',
        ],
      },
      {
        h2: 'Bulk RFQ Line for SS 321 Seamless Pipe',
        paragraphs: [
          '"ASTM A312 TP321, seamless, NPS 6 Sch 80S (10.97 mm), 240 m in 6 m cut lengths (40 pieces), solution annealed and pickled, bevelled ends, 170 MPa minimum yield accepted for this wall, EN 10204 3.1 certificate showing C, N and Ti, PMI on every length."',
          'This lot weighs about 10.3 tonnes. For other sizes use the [weight calculator](/weight-calculator/); 321 weighs practically the same as 304. If you order the flanges with it, see [321 flanges](/321-stainless-steel-flange-1/).',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With SS 321 Pipe',
        bullets: [
          'The analyser must show titanium. 304 and 321 look the same, and 304 has none added.',
          'For TP321H, read the carbon (at least 0.04%) and the anneal temperature on the certificate. Pipe ordered to A376 must also show a grain size of No. 7 or coarser.',
          'Measure the wall at both ends. It may be up to 12.5% under nominal.',
          'Mistake: changing to 316L because it "is better". Molybdenum helps in wet chlorides. It does not protect a weld that stays at 600 °C.',
          'Mistake: asking for "SS 321 pipe" only. Without TP321 or TP321H, the wall and the word seamless, two suppliers will quote two different products.',
        ],
        cta: CTA('321 pipe'),
      },
    ],
    faqs: [],
    sources: [A312, A376, AL('alleima-6r35'), ATI347, B36],
  },

  'seamless-pipes/ss-347-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'What Do You Write on an SS 347 Pipe Order?',
        paragraphs: [
          'ASTM A312 TP347, UNS S34700, seamless. In European papers the same steel is 1.4550, X6CrNiNb18-10. It is an 18-10 chromium-nickel steel with niobium, at least ten times the carbon content and up to 1.00%. The names around it cause most of the wrong orders:',
        ],
        table: {
          caption: 'Names you may meet on a 347 quotation, and what each one means',
          head: ['On paper', 'Meaning'],
          rows: [
            ['TP347', 'The pipe grade in ASTM A312, carbon up to 0.08%'],
            ['TP347H', 'Carbon 0.04 to 0.10% and a hotter anneal, for creep service'],
            ['TP348', 'Like 347, with limits on tantalum and cobalt for nuclear use'],
            ['Cb', 'Columbium, the older American name for niobium (Nb)'],
            ['1.4550', 'The European number, pipe standard EN 10216-5'],
          ],
        },
      },
      {
        h2: 'Why Do Buyers Choose 347 for Thick-Wall Pipe?',
        paragraphs: [
          'Because its minimum strength does not fall with the wall. Seamless 321 pipe over 9.5 mm needs only 170 MPa yield strength. 347 keeps 205 MPa in every wall (ASTM A376). You can see the gap in the pressure test at the mill:',
        ],
        table: {
          caption: 'Hydrostatic test pressure for Sch 80S pipe, calculated by the ASTM A999 formula P = 2St/D with half the minimum yield strength',
          compact: true,
          head: ['Pipe', 'Wall', '321', '347'],
          rows: [
            ['NPS 6', '10.97 mm', '11 MPa', '13 MPa'],
            ['NPS 8', '12.70 mm', '10 MPa', '12 MPa'],
            ['NPS 10', '12.70 mm', '8 MPa', '10 MPa'],
            ['NPS 12', '12.70 mm', '6.5 MPa', '8 MPa'],
          ],
        },
        bullets: [
          'These are test pressures at the mill, not working pressures.',
          'Alleima, a maker of 347 pipe, notes that its own values can also fall by about 10 MPa when the wall is over 10 mm. The ASTM minimum stays the same.',
        ],
      },
      {
        h2: 'Where Is 347 Pipe Used?',
        paragraphs: [
          'Mostly in lines above 500 °C, where dry gas and strength decide and wet corrosion does not. Alleima names these uses for its 347 tube and pipe:',
        ],
        bullets: [
          'Superheater tubes in steam power plants.',
          'Cooling tubes in ammonia converters, because the steel takes up little nitrogen.',
          'Furnace tubes in refineries, for hot strength together with resistance to hydrogen sulphide.',
          'Furnace tubes in vinyl chloride production.',
          'Not for salty water. ATI gives about 100 ppm chloride as the usual limit for 304, 321 and 347 alike.',
        ],
      },
      {
        h2: 'Is 347 Stronger Than 321 When Hot?',
        paragraphs: [
          'Not in a short test. The maker\'s values for both grades are nearly equal there. The difference appears when the stress stays on for years.',
        ],
        table: {
          caption: 'Alleima datasheets 6R35 (321) and 8R40 (347), values in MPa. Rupture values are approximate',
          compact: true,
          head: ['Property', '321', '347'],
          rows: [
            ['Yield at 200 °C', '160', '155'],
            ['Yield at 400 °C', '130', '129'],
            ['Yield at 550 °C', '125', '118'],
            ['Rupture, 10,000 h at 600 °C', '143', '166'],
            ['Rupture, 10,000 h at 650 °C', '90', '112'],
            ['Rupture, 10,000 h at 700 °C', '59', '74'],
          ],
        },
        bullets: [
          'So do not buy 347 for a higher hot yield strength. Buy it for long service from 600 °C, for thick walls, or because the weld must keep its stabiliser.',
          'For design on 100,000 hours, go to the [347H pipe page](/seamless-pipes/ss-347h-seamless-pipe/).',
        ],
      },
      {
        h2: 'What Must the Welder Watch With 347?',
        paragraphs: [
          'Hot cracking. ATI states that niobium grades crack more easily during welding than titanium grades, and that a small amount of ferrite in the weld metal keeps the risk low. The usual filler is ER347 or ER347Si.',
        ],
        bullets: [
          'Heat input below 1.5 kJ/mm, below 150 °C between passes, no preheat, and normally no heat treatment afterwards.',
          'Clean off oil and grease before welding. Carbon from dirt uses up the niobium that should protect the weld.',
          'If your drawing asks for stress relief, Alleima gives 850 to 950 °C for 10 to 15 minutes, then cooling in air.',
        ],
      },
      {
        h2: 'When Do You Step Up to 347H?',
        paragraphs: [
          'When the design is based on creep. TP347 has no lower limit for carbon, so a heat with 0.02% is still correct pipe, but it may not give the long-term strength your calculation assumes. TP347H guarantees at least 0.04%. For a welded line without creep design, plain TP347 is enough. For walls up to 9.5 mm, compare [321 pipe](/seamless-pipes/ss-321-seamless-pipe/), which has the same minimum strength there.',
        ],
      },
      {
        h2: 'Bulk RFQ Line for SS 347 Seamless Pipe',
        paragraphs: [
          '"ASTM A312 TP347, seamless, NPS 8 Sch 80S (12.70 mm), 180 m in 6 m cut lengths (30 pieces), solution annealed and pickled, bevelled ends, EN 10204 3.1 certificate showing C and Nb, hydrostatic test pressure stated, PMI on every length."',
          'This lot weighs about 11.7 tonnes. Matching [347 flanges](/347-stainless-steel-flange/) and [347 fittings](/stainless-steel-pipe-fittings/#ss-347) can go in the same enquiry, so that the whole line has one certificate set.',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With SS 347 Pipe',
        bullets: [
          'Compare niobium with carbon on the certificate. With 0.05% carbon there must be at least 0.50% niobium.',
          'Let the analyser confirm niobium on each length. By eye, 347 cannot be told from 304.',
          'Mistake: accepting 304H as "the same for heat". It has no stabiliser for the welds.',
          'Mistake: taking the wall limit of 321 for 347. The 9.5 mm rule belongs to 321 only.',
          'Mistake: ordering "347/347H" without saying which carbon range and which anneal temperature you need.',
        ],
        cta: CTA('347 pipe'),
      },
    ],
    faqs: [],
    sources: [A312, A376, A999, AL('alleima-8r40'), AL('alleima-6r35'), ATI347],
  },

  'seamless-pipes/ss-347h-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'What Is the Difference Between 347 and 347H Pipe?',
        paragraphs: [
          'The carbon has a lower limit, and the pipe is annealed hotter. Both changes serve one purpose: resistance to creep, the slow stretching of steel under load at high temperature. At room temperature the two are equal, 515 MPa tensile and 205 MPa yield strength.',
        ],
        table: {
          caption: 'TP347 and TP347H seamless pipe. Composition and anneal: ASTM A312-24. Grain size: ASTM A376',
          head: ['Property', 'TP347', 'TP347H'],
          rows: [
            ['UNS number', 'S34700', 'S34709'],
            ['Carbon', '0.08% max', '0.04 to 0.10%'],
            ['Niobium', '10 × C to 1.00%', '8 × C to 1.00%'],
            ['Anneal, cold-finished pipe', '1040 °C or hotter', '1100 °C or hotter'],
            ['Anneal, hot-finished pipe', '1040 °C or hotter', '1050 °C or hotter'],
            ['Grain size', 'No limit', 'No. 7 or coarser'],
          ],
        },
      },
      {
        h2: 'How Much Stress Does 347H Hold for 100,000 Hours?',
        paragraphs: [
          'About 115 MPa at 600 °C and 48 MPa at 700 °C. 100,000 hours are eleven years without a stop. The table puts 347 next to 321, the grade it usually competes with:',
        ],
        table: {
          caption: 'Stress that breaks the steel after 100,000 hours, in MPa. Approximate values from the Alleima datasheets 6R35 (TP321/321H) and 8R40 (TP347/347H)',
          compact: true,
          head: ['Temperature', '321', '347'],
          rows: [
            ['550 °C', '184', '172'],
            ['600 °C', '94', '115'],
            ['650 °C', '58', '74'],
            ['700 °C', '39', '48'],
            ['750 °C', '16', 'Not given'],
            ['800 °C', 'Not given', '16'],
          ],
        },
        bullets: [
          'At 550 °C there is nothing to gain. From 600 to 700 °C, 347 holds 22 to 28% more.',
          '321 is down to 16 MPa at 750 °C, 347 only at 800 °C. That is a margin of 50 °C.',
          'These are breaking stresses. Your design code gives the lower stress that is allowed.',
        ],
      },
      {
        h2: 'Is 1.4961 the European Number for 347H?',
        paragraphs: [
          'No. 347H is 1.4912, X7CrNiNb18-10. The number 1.4961 belongs to X8CrNiNb16-13, a separate high-temperature steel with less chromium and more nickel. The two numbers are easy to mix up. Compare the nickel on the certificate:',
        ],
        table: {
          caption: 'Typical composition from the Alleima datasheets 8R40 and 8R41, in %',
          compact: true,
          head: ['Number', 'Cr', 'Ni', 'Nb'],
          rows: [
            ['1.4912 (347H)', '17.5', '11', '10 × C'],
            ['1.4961', '16.5', '13', '0.70'],
          ],
        },
      },
      {
        h2: 'Hot or Cold Finished: Why Name It in the Order?',
        paragraphs: [
          'Because the anneal temperature depends on it. ASTM A312 asks for at least 1100 °C after cold work and 1050 °C after hot finishing. The hotter anneal lets the grain grow, and a coarse grain creeps less.',
          'There is a cost to it. ASTM A376 warns that annealing above 1065 °C may reduce the resistance to grain-boundary corrosion later. Refinery lines that run hot and then stand wet during a shutdown are the typical case. For those, ask for supplementary requirement S9: a second anneal at lower temperature after the first one.',
        ],
      },
      {
        h2: 'Where Does 347H Pipe Fit, and Where Not?',
        bullets: [
          'It fits superheater lines, refinery furnace tubes and other pressure lines that stay above 550 °C.',
          'In air it scales little up to about 850 °C, in steam up to 750 °C. In ammonia synthesis gas the limit is about 550 °C.',
          'Hotter than that, look at [253 MA pipe](/seamless-pipes/253-ma-seamless-pipe/), which Alleima offers for air up to 1150 °C.',
          'Below 500 °C the extra carbon brings no benefit. Take [TP347](/seamless-pipes/ss-347-seamless-pipe/) or 304L.',
          'In water with chlorides it can crack above about 60 °C. Watch the condensate during shutdowns too.',
        ],
      },
      {
        h2: 'What Must Be Agreed for Welding and Bending?',
        paragraphs: [
          'Filler ER347, heat input below 1.5 kJ/mm, below 150 °C between passes, no preheat. Alleima normally asks for no heat treatment after welding. If your specification wants one, 850 to 950 °C for 10 to 15 minutes is the stress-relief range.',
          'After hot bending at 1100 to 850 °C a solution anneal has to follow. For TP347H write its temperature into the bending order as well, or the bend will no longer meet the H grade.',
        ],
      },
      {
        h2: 'Bulk RFQ Line for SS 347H Seamless Pipe',
        paragraphs: [
          '"ASTM A312 TP347H, seamless, cold finished, NPS 4 Sch 80S (8.56 mm), 120 m in 6 m cut lengths (20 pieces), solution annealed at 1100 °C or hotter, grain size No. 7 or coarser, EN 10204 3.1 certificate showing C, Nb, anneal temperature and grain size, PMI on every length."',
          'This lot weighs about 2.7 tonnes. The same four values belong on the certificate of the [347H flanges](/347h-stainless-steel-flange/) in the line.',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With SS 347H Pipe',
        bullets: [
          'Read the carbon first. Under 0.04% the pipe is TP347, whatever the stamp says.',
          'Look for the anneal temperature and the grain size. Without them nobody can prove the H.',
          'An XRF analyser finds niobium but does not measure carbon. For carbon you need the certificate or a laboratory test.',
          'Mistake: putting in 316L pipe from stock "for a few weeks". 316L is a low-carbon grade. For creep, ASTM A312 has the H grades.',
          'Mistake: mixing up 347H and 1.4961 in a European project.',
        ],
        cta: CTA('347H pipe'),
      },
    ],
    faqs: [],
    sources: [A312, A376, AL('alleima-8r40'), AL('alleima-6r35'), AL('alleima-8r41'), AL('alleima-253-ma')],
  },

  'seamless-pipes/ss-904l-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'Which Standard Covers 904L Seamless Pipe?',
        paragraphs: [
          'ASTM A312 for pipe and ASTM A269 for tube, with the grade written as UNS N08904. Many drawings still ask for ASTM B677. That standard passed 904L on to A312 and A269 years ago, and its 2023 edition no longer lists the grade.',
        ],
        table: {
          caption: 'Names you may find in old papers for 904L, and what to write today',
          head: ['In your papers', 'Write today'],
          rows: [
            ['ASTM B677, N08904', 'ASTM A312 for pipe, A269 for tube'],
            ['A312 TP904L', 'ASTM A312, UNS N08904. The standard gives this steel no TP name'],
            ['WP904L or CR904L', 'Keep it for butt-weld fittings to ASTM A403'],
            ['F904L', 'Keep it for flanges to ASTM A182'],
            ['1.4539', 'Correct in Europe: X1NiCrMoCu25-20-5, pipe to EN 10216-5'],
          ],
        },
      },
      {
        h2: '904L or 316L in Hot Organic Acid?',
        paragraphs: [
          'In pure acetic acid at normal pressure you do not need 904L, because 316L resists it fully. Formic acid in the mixture changes that. Then 316L corrodes about three to five times as fast.',
        ],
        table: {
          caption: 'Corrosion in boiling acid mixtures, mm per year. Laboratory tests in the Alleima 2RK65 (904L) datasheet',
          head: ['Acetic + formic acid', '904L', '316L'],
          rows: [
            ['10% + 10%', '0.09', '0.35'],
            ['25% + 10%', '0.07', '0.33'],
            ['30% + 10%', '0.10', '0.29'],
            ['50% + 10%', '0.10', '0.27'],
          ],
        },
        bullets: [
          'At these rates, 1 mm of wall lasts 10 to 14 years in 904L and 3 to 4 years in 316L. This is arithmetic from a laboratory test, not a promise for your plant.',
          'For sulphuric acid, see the test figures on our [904L electropolished pipe page](/ss-904l-electropolished-pipes/).',
        ],
      },
      {
        h2: 'What Happens Under Deposits in Salt Water?',
        paragraphs: [
          '316L starts to corrode there, and 904L did not in the maker\'s test. The samples stood for 58 days in still salt water with covered spots, which is worse than flowing water.',
        ],
        table: {
          caption: 'Crevice test in still salt water with 1.8% chloride, 58 days, Alleima. Share of covered spots that were attacked',
          compact: true,
          head: ['Water', '316L', '904L'],
          rows: [
            ['50 °C', '38%', 'Not tested'],
            ['60 °C', '21%', '0%'],
            ['70 °C', 'Not tested', '0%'],
          ],
        },
        bullets: [
          'Cracking is the second reason. 304 and 316 can crack in chloride water above about 60 °C, and the stress left beside a weld is already enough for it. Alleima writes that 25% nickel, as in 904L, gives very good resistance under practical conditions.',
          'For warm seawater with many flanges, look one step higher: [254 SMO pipe](/seamless-pipes/254-smo-6mo-seamless-pipe/) has a pitting index of about 43 against 34.',
        ],
      },
      {
        h2: 'Which Service Is Wrong for 904L Pipe?',
        bullets: [
          'Nitric acid. Molybdenum is a drawback there, and 304L is less attacked.',
          'The dirtiest wet-process phosphoric acid. For that case the maker of 904L pipe itself recommends alloy 28.',
          'Hydrochloric acid as the main medium. Small amounts in a process stream are acceptable, but watch for pitting.',
          'Long service above 550 °C. Hard phases form, and both toughness and corrosion resistance suffer.',
        ],
      },
      {
        h2: 'How Strong Is 904L Compared With Duplex 2205?',
        paragraphs: [
          'About half as strong. So if duplex resists your medium and pressure sets the wall, duplex needs less steel. Choose 904L when the acid demands it.',
        ],
        table: {
          caption: 'Minimum 0.2% proof strength of seamless tube and pipe in MPa, Alleima datasheets',
          compact: true,
          head: ['Temperature', '904L', '2205'],
          rows: [
            ['20 °C', '230', '485'],
            ['100 °C', '176', '360'],
            ['200 °C', '155', '310'],
            ['300 °C', '136', 'Limit 280 °C'],
            ['400 °C', '125', 'Not suitable'],
          ],
        },
        bullets: [
          'Walls above 20 mm may be slightly weaker than the table says.',
          'Alleima makes seamless 904L up to 230 mm outside diameter, which covers NPS 8. For larger sizes, ask whether the offer is for seamless or welded pipe.',
        ],
      },
      {
        h2: 'What Changes at the Weld and the Bend?',
        paragraphs: [
          'Filler ER385 (20 25 5 Cu L), stringer beads, less than 1.0 kJ/mm of heat and below 100 °C between passes. That is less heat than 321 or duplex 2205 may take. No preheat, and normally no heat treatment afterwards.',
        ],
        bullets: [
          '904L conducts heat badly and expands a lot. Fix the weld sequence before you start, or the spool will pull out of shape.',
          'Cold bends can stay as they are. Only a severe bend in a line with hot chlorides needs a solution anneal at 1080 to 1150 °C.',
        ],
      },
      {
        h2: 'Bulk RFQ Line for 904L Seamless Pipe',
        paragraphs: [
          '"ASTM A312 UNS N08904, seamless, NPS 3 Sch 10S (3.05 mm), 300 m in 6 m cut lengths (50 pieces), solution annealed and pickled, bevelled ends, EN 10204 3.1 certificate showing Ni, Mo and Cu, PMI on every length."',
          'This lot weighs about 2.0 tonnes. Add the acid, its strength, the temperature and the chlorides in ppm. Then we can say if the grade looks right before you order. [904L flanges](/904l-stainless-steel-flange/) can go in the same enquiry.',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With 904L Pipe',
        bullets: [
          'The analyser must show nickel 23 to 28%, molybdenum 4 to 5% and copper 1 to 2%. Nickel near 18% with 6% molybdenum is 254 SMO.',
          'On the certificate: carbon 0.020% or less and an anneal at 1100 °C or hotter.',
          'Mistake: sending good pipe back because the certificate says N08904 and not TP904L.',
          'Mistake: one 316L elbow or one 316L weld in a 904L line. The weakest part decides how long the line lasts.',
          'Mistake: buying 904L for strength. It is an acid grade.',
        ],
        cta: CTA('904L pipe'),
      },
    ],
    faqs: [],
    sources: [A312, 'https://standards.iteh.ai/catalog/standards/astm/3dea1f12-8ba1-46a4-a447-278d09acae1b/astm-b677-23', AL('alleima-2rk65'), AL('saf-2205'), ULTRA],
  },

  'seamless-pipes/254-smo-6mo-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'Which 6Mo Pipe Grade Do You Order?',
        paragraphs: [
          'For 254 SMO write ASTM A312, UNS S31254. If your specification only says "6Mo pipe", at least four steels fit. In A312-24 their molybdenum range starts at 6.0%, and each has its own nickel content and anneal temperature.',
        ],
        table: {
          caption: 'Steels in ASTM A312-24 whose molybdenum range starts at 6.0%: nickel and nitrogen in %, lowest anneal temperature',
          compact: true,
          head: ['UNS', 'Nickel', 'Nitrogen', 'Anneal'],
          rows: [
            ['S31254', '17.5–18.5', '0.18–0.25', '1150 °C'],
            ['N08367', '23.5–25.5', '0.18–0.25', '1110 °C'],
            ['N08925', '24.0–26.0', '0.10–0.20', '1100 °C'],
            ['N08926', '24.0–26.0', '0.15–0.25', '1100 °C'],
          ],
        },
        bullets: [
          'There is no name "TP254SMO" in A312. 254 SMO is the trade name that Outokumpu owns for S31254, EN 1.4547.',
          'N08925 and N08926 also have a pipe standard of their own, ASTM B677.',
          'Do not mix two of these steels in one line without the approval of the owner of the piping class.',
        ],
      },
      {
        h2: 'Seamless or Welded: Where Is the Border?',
        paragraphs: [
          'Around NPS 8. Alleima makes seamless 254 SMO up to 230 mm outside diameter, and NPS 8 is 219.1 mm. Larger lines are therefore usually welded pipe. A312 covers both, so write the word "seamless" or "welded" in the order.',
        ],
        bullets: [
          'Small instrument and hydraulic lines: seamless tube to ASTM A269 or A213.',
          'Process and firewater lines up to NPS 8: seamless pipe to A312.',
          'Larger headers: welded pipe to A312 or A358. Ask then for the weld filler and the X-ray level.',
        ],
      },
      {
        h2: 'How Much More Pressure Does It Take Than 316L?',
        paragraphs: [
          'Its minimum yield strength is 310 MPa, against 170 MPa for 316L. That is 82% more, so a thinner schedule can be enough. The water test at the mill shows the difference:',
        ],
        table: {
          caption: 'Mill test pressure by the ASTM A999 formula (half the minimum yield strength), and weight of 254 SMO at 8.0 g/cm³',
          compact: true,
          head: ['Sch 10S pipe', '316L', '254 SMO', 'kg/m'],
          rows: [
            ['NPS 2', '8 MPa', '14 MPa', '4.01'],
            ['NPS 3', '6 MPa', '11 MPa', '6.58'],
            ['NPS 4', '4.5 MPa', '8 MPa', '8.53'],
            ['NPS 6', '3.5 MPa', '6.5 MPa', '14.09'],
            ['NPS 8', '3 MPa', '5.5 MPa', '20.35'],
          ],
        },
        bullets: [
          'These are test pressures, not working pressures. Your engineer sets the wall by the design code.',
          'The minimum tensile strength depends on the wall: 675 MPa up to 5 mm, 655 MPa above.',
        ],
      },
      {
        h2: 'Does 254 SMO Pipe Crack in Hot Salt Water?',
        paragraphs: [
          'It holds much longer than 316, and it stayed clean where 904L showed crevice corrosion. These are two hard laboratory tests from the maker:',
        ],
        table: {
          caption: 'Stress corrosion tests in the Alleima 254 SMO datasheet',
          head: ['Steel', 'Boiling 25% salt water, pH 1.5', 'Salt water dripped on hot metal, 300 °C'],
          rows: [
            ['316', 'Failed before 150 h, pitting', 'Failed after 105 h'],
            ['904L', 'No failure in 1000 h, crevice corrosion', 'Failed after 225 h'],
            ['254 SMO', 'No failure in 1000 h, no attack', 'Failed after 425 h'],
          ],
        },
        bullets: [
          'The second test shows the limit: salt water that dries on hot metal can crack this steel too. Think of wet insulation on a hot pipe.',
          'In sulphuric acid with 2000 ppm chloride, 254 SMO is also ahead of [904L](/seamless-pipes/ss-904l-seamless-pipe/).',
        ],
      },
      {
        h2: 'What Must the Pipe Shop Know?',
        paragraphs: [
          'Weld with a nickel filler, ERNiCrMo-3 or ERNiCrMo-13, never with 316L wire. Use stringer beads, less than 1.5 kJ/mm of heat, and stay below 100 °C between passes.',
        ],
        bullets: [
          'Between 600 and 1000 °C hard phases form. That band is only for passing through quickly.',
          'After hot work: solution anneal at 1150 to 1200 °C and quench in water.',
          'Cold bending to tight radii is possible and normally needs no anneal.',
          'No copper or brass shims and clamps: metal rubbed off them can crack the weld.',
          'It is slower to cut than 316L. Plan more machine time for threads and bevels.',
        ],
      },
      {
        h2: 'Which Extra Tests Do Offshore Orders Ask For?',
        paragraphs: [
          'Often a material data sheet (MDS) on top of ASTM A312. Alleima lists NORSOK MDS R11 and R18 and the IOGP S-563 sheets for its 254 SMO pipe. Such a sheet fixes extra tests and limits, for example for corrosion and microstructure. Send us the sheet number and its revision with the enquiry. Added later, it changes the price and the documents.',
        ],
      },
      {
        h2: 'Bulk RFQ Line for 254 SMO Pipe',
        paragraphs: [
          '"ASTM A312 UNS S31254, seamless, NPS 6 Sch 10S (3.40 mm), 180 m in 6 m cut lengths (30 pieces), solution annealed at 1150 °C or hotter and water quenched, pickled, bevelled ends, seawater at ___ °C with ___ ppm chlorine, EN 10204 3.1 certificate, PMI on every length."',
          'This lot weighs about 2.5 tonnes. The temperature and the chlorine decide whether plain flange faces are enough; the limits are on our [254 SMO flange page](/flanges/254-smo-6mo-flange/).',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With 254 SMO Pipe',
        bullets: [
          'Analyser: molybdenum 6.0 to 6.5% with nickel near 18%. Nickel near 25% means one of the other 6Mo steels.',
          'Certificate: nitrogen 0.18 to 0.25%, carbon 0.020% or less, anneal at 1150 °C or hotter.',
          'Mistake: ordering only "6Mo" and accepting whichever of these steels arrives.',
          'Mistake: taking 254 SMO where strength decides. [Super duplex 2507](/seamless-pipes/super-duplex-2507-seamless-pipe/) has a similar pitting index and 550 MPa yield strength.',
          'Mistake: ordering pipe in 254 SMO and vent or drain nipples in 316L.',
        ],
        cta: CTA('254 SMO pipe'),
      },
    ],
    faqs: [],
    sources: [A312, A999, 'https://standards.iteh.ai/catalog/standards/astm/3dea1f12-8ba1-46a4-a447-278d09acae1b/astm-b677-23', AL('alleima-254-smo'), AL('saf-2507')],
  },

  'seamless-pipes/253-ma-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'What Is 253 MA Pipe, and How Do You Order It?',
        paragraphs: [
          'A heat-resisting stainless steel with 21% chromium, 11% nickel, silicon, nitrogen and a trace of cerium. Order it as ASTM A312, UNS S30815. The name 253 MA is a trademark of Outokumpu. Its maker offers it in place of 25-20 steels such as 310S, with about half the nickel.',
        ],
        table: {
          caption: 'S30815 seamless pipe in ASTM A312-24, and what each element is there for',
          head: ['Element', 'Limit', 'Purpose'],
          rows: [
            ['Chromium', '20.0–22.0%', 'Builds the oxide skin'],
            ['Silicon', '1.40–2.00%', 'Helps the skin in air and in carburising gas'],
            ['Cerium', '0.03–0.08%', 'Keeps the skin on when the temperature goes up and down'],
            ['Carbon', '0.05–0.10%', 'Creep strength'],
            ['Nitrogen', '0.14–0.20%', 'Strength: 310 MPa yield, 600 MPa tensile minimum'],
          ],
        },
      },
      {
        h2: 'How Much Load Does 253 MA Carry When Red Hot?',
        paragraphs: [
          'Little, and that is true for every steel. At 900 °C it holds about 7.5 MPa for 100,000 hours, at 1000 °C about 4.3 MPa. From about 550 °C upward the design must use these long-term values, not the yield strength.',
        ],
        table: {
          caption: 'Creep strength of 253 MA in MPa, mean values from the Alleima datasheet',
          compact: true,
          head: ['Temperature', '1% stretch in 10,000 h', 'Break after 10,000 h', 'Break after 100,000 h'],
          rows: [
            ['600 °C', '117', '138', '82'],
            ['700 °C', '46', '62', '33'],
            ['800 °C', '20', '27', '15'],
            ['900 °C', '10', '13', '7.5'],
            ['1000 °C', '5.4', '7.0', '4.3'],
            ['1100 °C', 'Not given', '4.3', '2.6'],
          ],
        },
      },
      {
        h2: '253 MA or 347H: Which One at 650 °C?',
        paragraphs: [
          '347H, if the line is under pressure. Many buyers expect the opposite. Below 800 °C the maker\'s own tables give 347H the higher long-term strength, and 253 MA only wins when scaling decides.',
        ],
        table: {
          caption: 'Stress that breaks the steel after 100,000 hours, in MPa, Alleima datasheets 253 MA and 8R40',
          compact: true,
          head: ['Temperature', '253 MA', '347 / 347H'],
          rows: [
            ['600 °C', '82', '115'],
            ['650 °C', '52', '74'],
            ['700 °C', '33', '48'],
            ['800 °C', '15', '16'],
            ['Limit in air', '1150 °C', '850 °C'],
          ],
        },
        bullets: [
          'Pressure line up to about 750 °C: [347H pipe](/seamless-pipes/ss-347h-seamless-pipe/).',
          'Furnace part above 850 °C with little load: 253 MA.',
          'Heating and cooling every day: 253 MA. In the maker\'s cycle test it lost less metal than 309 and 310 types.',
        ],
      },
      {
        h2: 'Which Furnace Gas Is Safe for It?',
        bullets: [
          'Good: air, also with frequent cooling, up to about 1150 °C.',
          'Good: combustion gas, also with sulphur, as long as there is oxygen for the oxide skin.',
          'Good: gas that carburises all the time. In a test with 10% methane it took up less carbon than 310 and alloy 800H.',
          'Weaker: gas that switches between oxidising and carburising. Steels with more chromium or nickel do a little better.',
          'Wrong: nitrogen or cracked ammonia with little or no oxygen. Alleima advises against it for muffle tubes in cracked ammonia.',
          'Wrong: wet corrosion. It behaves about like 316 against chloride cracking, and it is not meant for acids.',
        ],
      },
      {
        h2: 'Where Is 253 MA Pipe and Tube Used?',
        bullets: [
          'Heat recovery: recuperator tubes and air preheaters.',
          'Heat treatment furnaces: radiant tubes, thermocouple protection tubes, rollers and burner parts.',
          'Steel plants: lances that blow coal dust into the blast furnace.',
          'Boilers and incinerators: tubes in fluidised beds and sludge incineration.',
          'Chemical plants: styrene reactor tubes, cracking tubes and convection sections.',
          'Tubes for the glass and cement industries.',
        ],
      },
      {
        h2: 'What Changes in Bending and Welding?',
        paragraphs: [
          'Bends need a decision. If a cold bend stretched the pipe by more than 10 to 20% and it will run above about 800 °C, solution anneal it at 1050 to 1150 °C. Otherwise the bend creeps faster than the straight pipe.',
        ],
        bullets: [
          'Weld with filler 21 10 N (EN 1.4829), below 1.5 kJ/mm and below 150 °C between passes. An ordinary 18-8 filler would scale first.',
          'Leave room for expansion. A 3 m radiant tube grows by about 5 cm on the way to 900 °C.',
        ],
      },
      {
        h2: 'Bulk RFQ Line for 253 MA Seamless Pipe',
        paragraphs: [
          '"ASTM A312 UNS S30815, seamless, NPS 4 Sch 40S (6.02 mm), 90 m in 3 m cut lengths (30 pieces), solution annealed and pickled, plain ends, EN 10204 3.1 certificate showing Si, N and Ce, PMI on every length. Service: ___ °C, furnace gas ___, heated and cooled ___ times a week."',
          'This lot weighs about 1.4 tonnes. The three blanks help us to check the grade before we quote.',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With 253 MA Pipe',
        bullets: [
          'Cerium must be on the certificate, 0.03 to 0.08%. Without it the steel is not S30815.',
          'The analyser should show chromium 20 to 22% and nickel 10 to 12%. 310S has 24 to 26% and 19 to 22%.',
          'Mistake: welding 304 supports or thermowells to the hot end. They scale first.',
          'Mistake: calculating a pressure line at 700 °C with the room temperature yield strength.',
          'Mistake: choosing it for a wet scrubber because it is "better than 316". It is not a corrosion grade.',
        ],
        cta: CTA('253 MA pipe'),
      },
    ],
    faqs: [],
    sources: [A312, AL('alleima-253-ma'), AL('alleima-8r40')],
  },

  'seamless-pipes/duplex-2205-seamless-pipe': {
    updated: '2026-12-31',
    sections: [
      {
        h2: 'S31803 or S32205: What Do You Write for 2205 Pipe?',
        paragraphs: [
          'Write ASTM A790, UNS S32205, seamless. S31803 is the older number with wider limits. The name "2205" alone allows both, and the difference is real: it sets the lowest chromium, molybdenum and nitrogen that a mill may deliver.',
        ],
        table: {
          caption: 'The two 2205 pipe grades in ASTM A790-24. The lowest pitting index is worked out from the lowest permitted values: Cr + 3.3 × Mo + 16 × N',
          head: ['Property', 'S31803', 'S32205'],
          rows: [
            ['Chromium', '21.0–23.0%', '22.0–23.0%'],
            ['Molybdenum', '2.5–3.5%', '3.0–3.5%'],
            ['Nitrogen', '0.08–0.20%', '0.14–0.20%'],
            ['Lowest pitting index', '30.5', '34.1'],
            ['Tensile, min', '620 MPa', '655 MPa'],
            ['Yield, min', '450 MPa', '450 MPa'],
          ],
        },
        bullets: [
          'Every S32205 heat also fits the S31803 limits, so one pipe can be certified to both.',
          'A pitting index of 35 is not in the standard. If your specification needs 35, write it in the order.',
        ],
      },
      {
        h2: 'How Much Steel Does 2205 Save Against 316L?',
        paragraphs: [
          'About half from NPS 4 upward, if your engineer accepts the thinner schedule. The water test at the mill shows why: 2205 in Sch 10S is tested at a higher pressure than 316L in Sch 40S.',
        ],
        table: {
          caption: 'Weight per metre and mill test pressure by the ASTM A999 formula. 2205 at 7.8 g/cm³, 316L at 8.0 g/cm³',
          head: ['Pipe', '2205, Sch 10S', '316L, Sch 40S'],
          rows: [
            ['NPS 2', '3.9 kg, 17 MPa', '5.5 kg, 11 MPa'],
            ['NPS 3', '6.4 kg, 15 MPa', '11.5 kg, 10 MPa'],
            ['NPS 4', '8.3 kg, 12 MPa', '16.4 kg, 9 MPa'],
            ['NPS 6', '13.7 kg, 9 MPa', '28.8 kg, 7 MPa'],
            ['NPS 8', '19.8 kg, 8 MPa', '43.4 kg, 6.5 MPa'],
            ['NPS 10', '27.6 kg, 7 MPa', '61.5 kg, 6 MPa'],
          ],
        },
        bullets: [
          'So compare quotations per metre of line, not per kilogram.',
          'Thin pipe dents more easily and needs closer supports. The test pressure is not a working pressure either. The wall stays your engineer\'s decision.',
        ],
      },
      {
        h2: 'What Else Is Better Than in 316L?',
        table: {
          caption: '2205 against 316L, Alleima SAF 2205 datasheet',
          head: ['Property', '2205', '316L'],
          rows: [
            ['Pitting index', 'Above 35 (SAF 2205)', '24'],
            ['Cracking in chloride water', 'Far less likely', 'Possible above 60 °C'],
            ['Fatigue strength in 3% salt water', '430 MPa', '260 MPa'],
            ['Growth, 30–100 °C, per °C', '13.0 × 10⁻⁶', '16.5 × 10⁻⁶'],
          ],
        },
        bullets: [
          'Growth: a 6 m length heated by 70 °C becomes 5.5 mm longer in 2205 and 6.9 mm longer in 316L. Carbon steel, with 12.5, is close to 2205.',
          'Fast water with sand wears 316 away. 2205 is harder and holds out better.',
        ],
      },
      {
        h2: 'Where Should 2205 Pipe Not Be Used?',
        bullets: [
          'Long service above 280 °C. The structure changes and the steel loses toughness.',
          'Sour gas beyond the limits of NACE MR0175: for solution annealed pipe 232 °C and 0.1 bar of hydrogen sulphide.',
          'Hot chlorinated seawater. In a six-month test by Alleima, 2205 tubes pitted at a wall temperature of 50 °C. Take [super duplex 2507](/seamless-pipes/super-duplex-2507-seamless-pipe/) there.',
          'Acids with impurities that attack it actively. The maker then points to 904L, alloy 28 or super duplex.',
        ],
      },
      {
        h2: 'Which Extra Tests Are Worth Asking For?',
        paragraphs: [
          'ASTM A790 asks for a tension test, a flattening test and either a water test or an electric test. It does not prove that the pipe was cooled fast enough after annealing. These tests look at exactly that:',
        ],
        bullets: [
          'ASTM G48 Method A for 24 hours. Alleima tests its 2205 pipe this way at 25 °C.',
          'ASTM A923, which looks for brittle phases from slow cooling.',
          'A ferrite count, which shows the balance between the two phases.',
          'NORSOK MDS D-41, a complete test package for offshore pipe in 2205.',
          'Name them in the enquiry, not after the order. Then they are in the quotation.',
        ],
      },
      {
        h2: 'What Must the Bending and Welding Shop Know?',
        paragraphs: [
          'Weld with ER2209, 0.5 to 2.5 kJ/mm of heat, below 150 °C between passes, no preheat. Too little heat is a fault too: a weld that cools too fast has too much ferrite.',
        ],
        bullets: [
          'Open the bevel about 10° wider than for 316L, with a slightly smaller land. That is Outokumpu\'s advice for its duplex steels.',
          'Cold bends up to 25% stretch need no heat treatment. One exception: a line near 150 °C with oxygen and about 100 ppm chloride. Then anneal even moderate bends.',
          'After hot bending, a solution anneal at 1020 to 1100 °C must follow.',
        ],
      },
      {
        h2: 'Bulk RFQ Line for Duplex 2205 Seamless Pipe',
        paragraphs: [
          '"ASTM A790 UNS S32205, seamless, NPS 6 Sch 10S (3.40 mm), 480 m in 6 m cut lengths (80 pieces), solution annealed and pickled, bevelled ends, ASTM G48 Method A at 25 °C and ferrite count per heat, EN 10204 3.1 certificate, PMI on every length."',
          'This lot weighs about 6.6 tonnes. Without a fixed length you get mill lengths, normally 4.6 to 7.3 m up to NPS 8 in A790. [2205 flanges](/duplex-2205-f51-f60-flange/) and [2205 butt-weld fittings](/duplex-pipe-fittings/) can go in the same enquiry.',
        ],
      },
      {
        h2: 'Does Duplex Pipe Have to Be Seamless?',
        id: 'welded-duplex-pipe',
        paragraphs: [
          'Not always. ASTM A790 covers seamless pipe and also pipe that a machine welds without filler metal. Pipe made from plate, with filler metal in the seam, belongs to another standard: ASTM A928. It has five classes. They tell you how the seam was welded and how much of it was X-rayed.',
        ],
        table: {
          caption: 'The five classes of welded duplex pipe in ASTM A928-14 (2021)',
          compact: true,
          head: ['Class', 'Seam welded from', 'X-ray of the seam'],
          rows: [
            ['1', 'Both sides', 'All of it'],
            ['2', 'Both sides', 'None'],
            ['3', 'One side', 'All of it'],
            ['4', 'One side; inner pass may be without filler', 'All of it'],
            ['5', 'Both sides', 'Spots only'],
          ],
        },
        bullets: [
          'Always write the class. Offers for "duplex pipe to A928" without a class cannot be compared.',
          'Your piping code may ask for a thicker wall on welded pipe. Let your engineer check before you change from seamless.',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With 2205 Pipe',
        bullets: [
          'A magnet holds on 2205. On annealed 316L it does not.',
          'Analyser: chromium 22 to 23%, molybdenum 3.0 to 3.5%. Chromium near 25% means super duplex.',
          'Hardness not above 290 HBW or 30 HRC.',
          'Mistake: ordering duplex pipe to ASTM A312. That standard is for austenitic pipe.',
          'Mistake: keeping Sch 40S out of habit and paying for twice the steel.',
          'Mistake: a certificate that says only "2205". It must name the UNS number.',
        ],
        cta: CTA('duplex 2205 pipe'),
      },
    ],
    faqs: [],
    sources: [A790, A999, AL('saf-2205'), FORTA, ANSI, B36, A0110],
  },

  'seamless-pipes/duplex-2304-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'What Is 2304 Pipe, and Where Does It Stand?',
        paragraphs: [
          'A duplex pipe with 23% chromium, 4% nickel and almost no molybdenum. The order line is ASTM A790, UNS S32304. In Europe the number is 1.4362. Among the common duplex pipes it has the lowest minimum strength:',
        ],
        table: {
          caption: 'Minimum strength in ASTM A790-24, with typical pitting index from the Outokumpu Forta datasheet',
          compact: true,
          head: ['Grade', 'Tensile', 'Yield', 'Index'],
          rows: [
            ['2304', '600 MPa', '400 MPa', '26'],
            ['2101, over 5 mm', '650 MPa', '450 MPa', '26'],
            ['2205', '655 MPa', '450 MPa', '35'],
            ['2507', '800 MPa', '550 MPa', '43'],
          ],
        },
        bullets: [
          '400 MPa is still more than twice the 170 MPa of 316L pipe.',
          'Against pitting it is on the level of 316L, which has an index of 24. Buyers take 2304 against cracking, not against pits.',
        ],
      },
      {
        h2: 'How Hot May the Water Be Before 2304 Cracks?',
        paragraphs: [
          'About 125 °C, against 60 °C for 304 and 316. That is the main reason to change. Alleima gives these limits for water that contains chlorides and oxygen:',
        ],
        table: {
          caption: 'Limits against stress corrosion cracking in water with chlorides and oxygen, Alleima SAF 2304 datasheet',
          head: ['Steel', 'Safe range'],
          rows: [
            ['304, 304L, 316, 316L', 'Not above 60 °C'],
            ['2304', 'Dilute chlorides up to about 125 °C'],
            ['2304 above 125 °C', 'Only up to about 10 ppm chloride'],
          ],
        },
        bullets: [
          'With little oxygen, as in many process and power plants, 2304 stands much more chloride and heat.',
          'Beyond these limits the maker recommends [2205](/seamless-pipes/duplex-2205-seamless-pipe/) or [2507](/seamless-pipes/super-duplex-2507-seamless-pipe/).',
          'Typical lines: steam tracing, instrument tubing, evaporators, feed water heaters and offshore coolers.',
        ],
      },
      {
        h2: 'Why Is Thin 2304 Pipe Stronger?',
        paragraphs: [
          'Because the maker guarantees 50 MPa more when the wall is below 4 mm. ASTM A790 does not make this difference. It asks for 400 MPa in every wall, so agree on the higher value in the order if you want to calculate with it.',
        ],
        table: {
          caption: 'Minimum 0.2% proof strength of seamless 2304 in MPa, Alleima SAF 2304 datasheet',
          compact: true,
          head: ['Temperature', 'Under 4 mm', 'Over 4 mm'],
          rows: [
            ['20 °C', '450', '400'],
            ['100 °C', '380', '330'],
            ['150 °C', '360', '310'],
            ['200 °C', '340', '290'],
            ['250 °C', '330', '280'],
          ],
        },
        bullets: [
          'Under 4 mm are Sch 10S up to NPS 8 (3.76 mm) and Sch 40S up to NPS 2 (3.91 mm).',
          'For long service the limit is 280 °C.',
        ],
      },
      {
        h2: 'Why Does 2304 Suit Tubes in a Carbon Steel Shell?',
        paragraphs: [
          'Because both grow almost equally when heated. In a tubular reactor or a heat exchanger, 316L tubes grow more than the shell and pull at the tube sheets. The table shows a 6 m tube:',
        ],
        table: {
          caption: 'Growth of a 6 m tube heated from 30 to 200 °C, worked out from the mean expansion values in the Alleima datasheets',
          compact: true,
          head: ['Material', 'Growth'],
          rows: [
            ['Carbon steel', '13.3 mm'],
            ['2205', '13.8 mm'],
            ['2304', '14.3 mm'],
            ['316L', '17.3 mm'],
          ],
        },
        bullets: [
          'So the 316L tube ends up 4 mm longer than the shell, and the 2304 tube 1 mm.',
          'This compares the materials at equal temperature. In service the tubes and the shell have different temperatures, so your designer has to calculate the real case.',
        ],
      },
      {
        h2: '2304, 2101 or 2205: Which One When?',
        bullets: [
          'Warm chloride water, no deposits, you fear cracking: 2304.',
          'You want strength with little nickel: [2101](/seamless-pipes/lean-duplex-2101-seamless-pipe/). Check first if seamless pipe can be offered.',
          'Deposits, brackish water, sour gas: 2205.',
          'Cold, clean water: stay with 304L or 316L.',
          'Seamless 2304 is made up to 260 mm outside diameter, but it is not in Alleima\'s programme of standard ANSI pipe. Ask early if your size can be offered.',
        ],
      },
      {
        h2: 'What Changes at the Bend and the Weld?',
        paragraphs: [
          'Filler 23 7 N L, or ER2209 if you want one filler for 2304 and 2205. Shielding gas with 1 to 2% nitrogen is recommended for TIG.',
        ],
        bullets: [
          'Cold bends up to 25% stretch need no heat treatment. In a line near 125 °C with oxygen and about 100 ppm chloride, anneal even moderate bends.',
          'Solution anneal at 930 to 1050 °C. That is cooler than for 2205, so the two must not share one furnace charge without a check.',
          'Cutting speed about 25% lower than for 304L.',
        ],
      },
      {
        h2: 'Bulk RFQ Line for Duplex 2304 Pipe',
        paragraphs: [
          '"ASTM A790 UNS S32304, seamless, NPS 4 Sch 10S (3.05 mm), 360 m in 6 m cut lengths (60 pieces), solution annealed and pickled, bevelled ends, EN 10204 3.1 certificate showing Cr, Ni, Mo and N, PMI on every length."',
          'This lot weighs about 3.0 tonnes. By the ASTM A999 formula the mill tests it at 11 MPa. The same pipe in 316L is tested at 4.5 MPa. For heat exchanger tube write ASTM A789 instead of A790, with outside diameter and wall. The matching flange is [F68](/flanges/duplex-2304-flange/).',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With 2304 Pipe',
        bullets: [
          'Analyser: chromium 21.5 to 24.5%, molybdenum not above 0.60%. Molybdenum near 3% is 2205, manganese of 4 to 6% is 2101.',
          'The anneal on the certificate must lie between 925 and 1050 °C.',
          'Mistake: reading "duplex" as "seawater-proof". 2304 is not.',
          'Mistake: replacing 316L with 2304 because of pits. The index is 26 against 24.',
          'Mistake: calculating with 450 MPa when the order only names ASTM A790.',
        ],
        cta: CTA('duplex 2304 pipe'),
      },
    ],
    faqs: [],
    sources: [A790, A999, AL('saf-2304'), AL('saf-2205'), FORTA, B36],
  },

  'seamless-pipes/lean-duplex-2101-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'What Do You Write for Lean Duplex 2101 Pipe?',
        paragraphs: [
          'ASTM A790, UNS S32101, plus the word "seamless" or "welded", because A790 covers both. The European number is 1.4162, and LDX 2101 is Outokumpu\'s trade name. The steel saves nickel: it has only 1.35 to 1.70%, with 4 to 6% manganese and much nitrogen in its place.',
        ],
      },
      {
        h2: 'Why Does the Schedule Change the Strength of 2101 Pipe?',
        paragraphs: [
          'Because A790 gives S32101 two sets of minimum values, and the border is a wall of 5 mm. Thin pipe must be stronger. This table shows on which side your size is:',
        ],
        table: {
          caption: 'Which minimum applies to which pipe up to NPS 12. ASTM A790-24, walls from the ASME B36.19M size table',
          head: ['Schedule', '530 MPa yield, 700 MPa tensile', '450 MPa yield, 650 MPa tensile'],
          rows: [
            ['Sch 5S', 'All sizes', 'None'],
            ['Sch 10S', 'All sizes (up to 4.57 mm)', 'None'],
            ['Sch 40S', 'Up to NPS 2 (3.91 mm)', 'From NPS 2½ (5.16 mm)'],
            ['Sch 80S', 'Up to NPS 1¼ (4.85 mm)', 'From NPS 1½ (5.08 mm)'],
          ],
        },
        bullets: [
          'With 530 MPa, thin 2101 pipe is close to super duplex 2507 (550 MPa) and above 2205 (450 MPa).',
          'From Sch 10S to Sch 40S in NPS 4 the weight almost doubles, and the minimum yield strength drops by 15%. A thin schedule is the natural choice for this steel.',
        ],
      },
      {
        h2: 'Can 2101 in Sch 5S Replace 304L in Sch 10S?',
        paragraphs: [
          'By strength, yes. The thinner 2101 pipe passes a test pressure about twice as high and weighs 20 to 40% less.',
        ],
        table: {
          caption: 'Weight per metre and mill test pressure by the ASTM A999 formula. 2101 at 7.7 g/cm³, 304L at 7.9 g/cm³',
          head: ['Pipe', '2101, Sch 5S', '304L, Sch 10S'],
          rows: [
            ['NPS 2', '2.3 kg, 14 MPa', '4.0 kg, 8 MPa'],
            ['NPS 3', '4.4 kg, 13 MPa', '6.5 kg, 6 MPa'],
            ['NPS 4', '5.7 kg, 10 MPa', '8.4 kg, 4.5 MPa'],
            ['NPS 6', '11.1 kg, 9 MPa', '13.9 kg, 3.5 MPa'],
            ['NPS 8', '14.5 kg, 6.5 MPa', '20.1 kg, 3 MPa'],
          ],
        },
        bullets: [
          'These walls are only 1.65 to 2.77 mm. The line needs closer supports and a careful welder, and no corrosion allowance is left.',
          'Compare the medium as well. Against pits 2101 sits between 304L and 316L. Against cracking in hot chloride water it is far better than both.',
        ],
      },
      {
        h2: 'Seamless or Welded: What Can You Really Get?',
        paragraphs: [
          'Ask before you design. Outokumpu sells LDX 2101 as coil, sheet, plate, bar and wire rod. Pipe rolled from coil or plate has a weld. Alleima\'s programme of seamless ANSI pipe has two duplex grades, 2205 and 2507, and 2101 is not in it.',
          'So put both lines in your enquiry: seamless first, and welded pipe to the same A790 as the alternative. If only seamless is allowed, compare [2205](/seamless-pipes/duplex-2205-seamless-pipe/).',
        ],
      },
      {
        h2: 'Where Does 2101 Pipe Pay Off?',
        bullets: [
          'Pipework around tanks, water heaters, digesters and paper machines. These are uses that the maker names.',
          'Warm water with chlorides, where 304L and 316L can crack.',
          'Long low-pressure lines, where the thin wall saves weight on every metre.',
          'Not for seawater and not where 316L already gets pits.',
        ],
      },
      {
        h2: 'What Is Special About Welding 2101?',
        paragraphs: [
          'It is the only steel in Outokumpu\'s duplex range that may, in some cases, be welded without filler. That can suit thin pipe. The other grades need a duplex filler.',
        ],
        bullets: [
          'With filler: 23 7 N L or 22 9 3 N L (ER2209).',
          'Add 1 to 2% nitrogen to the shielding and purging gas.',
          'Below 150 °C between passes, no preheat, and remove the heat tint afterwards.',
          'The temperature limits are on our [2101 flange page](/flanges/lean-duplex-2101-flange/).',
        ],
      },
      {
        h2: 'Bulk RFQ Line for 2101 Pipe',
        paragraphs: [
          '"ASTM A790 UNS S32101, seamless, alternative welded, NPS 3 Sch 10S (3.05 mm), 600 m in 6 m cut lengths (100 pieces), solution annealed at 1020 °C or hotter and quenched, pickled, bevelled ends, EN 10204 3.1 certificate showing Mn, Ni and N, PMI on every length."',
          'This lot weighs about 3.8 tonnes. Add the medium, its chlorides in ppm and the highest temperature, so that the grade can be checked together with the price.',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With 2101 Pipe',
        bullets: [
          'Manganese of 4 to 6% is the fingerprint. 2304, 2205 and 2507 stay at 2.5% or less.',
          'Nickel 1.35 to 1.70%. A reading near 4% is 2304.',
          'A magnet must hold, as on every duplex steel.',
          'Mistake: writing only "lean duplex". 2304 is sold under that name too.',
          'Mistake: calculating a 6 mm wall with 530 MPa. Above 5 mm the minimum is 450 MPa.',
          'Mistake: joining it to carbon steel pipe with carbon steel filler. Use a duplex filler.',
        ],
        cta: CTA('duplex 2101 pipe'),
      },
    ],
    faqs: [],
    sources: [A790, A999, FORTA, ANSI, B36],
  },

  'seamless-pipes/super-duplex-2507-seamless-pipe': {
    updated: '2026-12-31',
    sections: [
      {
        h2: 'What Do You Write for Super Duplex 2507 Pipe?',
        paragraphs: [
          'ASTM A790, UNS S32750, seamless. The European number is 1.4410. "Super duplex pipe" is not enough, because S32760 also goes by that name and does not have the same limits. ASTM A790 fixes these points for S32750:',
        ],
        table: {
          caption: 'S32750 pipe in ASTM A790-24',
          head: ['Property', 'Requirement'],
          rows: [
            ['Chromium, molybdenum', '24.0–26.0%, 3.0–5.0%'],
            ['Nitrogen', '0.24–0.32%'],
            ['Pitting index', '41 or more, by Cr + 3.3 × Mo + 16 × N'],
            ['Tensile and yield', '800 MPa and 550 MPa minimum'],
            ['Hardness', '300 HBW or 32 HRC maximum'],
            ['Anneal', '1025–1125 °C, then a fast quench'],
          ],
        },
        bullets: [
          'Welded 2507 pipe: ASTM A790 covers it when the seam has no filler metal. With filler metal it is ASTM A928, which comes in [five classes](/seamless-pipes/duplex-2205-seamless-pipe/#welded-duplex-pipe).',
        ],
      },
      {
        h2: 'How Much Thinner Can the Wall Be Than in 2205?',
        paragraphs: [
          'About a fifth, if pressure decides. ASME B31.3 allows a higher stress for 2507 at every temperature:',
        ],
        table: {
          caption: 'Design stress for pipe in MPa. ASME B31.3 values as printed in the Alleima datasheets',
          compact: true,
          head: ['Temperature', '2507', '2205'],
          rows: [
            ['38 °C', '267', '207'],
            ['93 °C', '265', '207'],
            ['149 °C', '251', '199'],
            ['204 °C', '244', '192'],
            ['260 °C', '238', '188'],
          ],
        },
        bullets: [
          'For long service the maker stops at 250 °C, whatever the code allows.',
          'Add the mill tolerance: a seamless wall may be 12.5% under nominal.',
          'In small sizes a thin wall is often needed for handling anyway. Then 2507 saves nothing and only corrosion decides.',
        ],
      },
      {
        h2: 'Why Do So Many Certificates Show 17 or 19 MPa?',
        paragraphs: [
          'Because ASTM A999 caps the water test. The mill need not go above 17.0 MPa for pipe up to 88.9 mm outside diameter, or above 19.0 MPa for larger pipe. Super duplex reaches this cap early:',
        ],
        table: {
          caption: 'Test pressure for S32750 pipe: result of the ASTM A999 formula, and what the mill has to apply',
          compact: true,
          head: ['Pipe', 'Formula', 'Applied'],
          rows: [
            ['NPS 2 Sch 10S', '25.3 MPa', '17 MPa'],
            ['NPS 2 Sch 40S', '35.6 MPa', '17 MPa'],
            ['NPS 4 Sch 10S', '14.7 MPa', '15 MPa'],
            ['NPS 4 Sch 40S', '29.0 MPa', '19 MPa'],
            ['NPS 6 Sch 40S', '23.2 MPa', '19 MPa'],
            ['NPS 8 Sch 10S', '9.4 MPa', '9 MPa'],
          ],
        },
        bullets: [
          'So the same figure on two very different pipes is not a copying error.',
          'If your project needs a higher test, write the pressure and the holding time in the order. The standard asks for at least 5 seconds.',
          'The mill may use an electric test in place of water. If you want water, say so.',
        ],
      },
      {
        h2: 'What Can Hot Salt Water Do to 2507?',
        paragraphs: [
          'Little, as long as there are no tight gaps. In Alleima\'s tests it did not crack with 1,000 ppm chloride at 300 °C, with 10,000 ppm at 250 °C, or in 25% salt brine at 108 °C.',
        ],
        bullets: [
          'Gaps are the weak point. In a test in natural seawater, attack in a gap began at 64 °C on 2507 and at 61 °C on a 6Mo steel.',
          'Once it had started, it grew about ten times more slowly on 2507 than on the 6Mo steel.',
          'Hot tube walls in chlorinated seawater: 2507 passed at 50 °C and pitted at 70 °C. For such exchangers look at [hyper duplex S32707](/seamless-pipes/hyper-duplex-s32707-seamless-pipe/).',
        ],
      },
      {
        h2: 'Where Is 2507 Pipe Used?',
        bullets: [
          'Desalination: high-pressure seawater pipe and pressure vessels for reverse osmosis.',
          'Oil and gas: seawater handling, process lines and umbilical tubes.',
          'Refineries and chemical plants: coolers with seawater or chlorinated water.',
          'Salt evaporation, geothermal brine and bleaching lines.',
          'Flue gas desulphurisation: reheater tubes.',
        ],
      },
      {
        h2: 'Which Tests, Weld Data and Bends Should You Fix?',
        bullets: [
          'ASTM G48 Method A for 24 hours. Alleima tests its 2507 pipe at 50 °C. For 2205 it is 25 °C.',
          'Offshore: NORSOK MDS D-51 covers the test package.',
          'Welding: ER2594 with 0.2 to 1.5 kJ/mm. Between passes Outokumpu wants less than 100 °C, Alleima less than 150 °C. Take the lower one.',
          'Hot bends: 1125 to 1025 °C, then a solution anneal. Cold bends need one only when the service is at the limit for cracking.',
          'Subsea pipe under cathodic protection: ask your engineer about hydrogen cracking (HISC). A fine grain structure reduces the risk.',
        ],
      },
      {
        h2: 'Bulk RFQ Line for Super Duplex 2507 Pipe',
        paragraphs: [
          '"ASTM A790 UNS S32750, seamless, NPS 8 Sch 10S (3.76 mm), 240 m in 6 m cut lengths (40 pieces), solution annealed and quenched, pickled, bevelled ends, ASTM G48 Method A at 50 °C and ferrite count per heat, hardness 32 HRC maximum, EN 10204 3.1 certificate, PMI on every length."',
          'This lot weighs about 4.8 tonnes. Order the [F53 flanges](/duplex-2507-f53-f55-flange/) and the [2507 bolts](/super-duplex-s32760-fasteners/#s32750) with it, so that nobody fills the gap with 2205.',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With 2507 Pipe',
        bullets: [
          'Analyser: chromium 24 to 26%, copper not above 0.50% and no tungsten. With tungsten it is S32760.',
          'Work out the pitting index from the certificate. It must reach 41.',
          'Mistake: accepting "S32750/S32760" on one certificate. The copper limits exclude each other.',
          'Mistake: using super duplex for a hot dry line. Above 250 °C it loses toughness.',
          'Mistake: a grinder that has cut carbon steel. The iron left behind starts pits.',
        ],
        cta: CTA('super duplex 2507 pipe'),
      },
    ],
    faqs: [],
    sources: [A790, A999, AL('saf-2507'), AL('saf-2205'), FORTA, ANSI],
  },

  'seamless-pipes/super-duplex-s32760-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'S32760 or S32750: Can One Pipe Be Both?',
        paragraphs: [
          'Practically no. Both are super duplex steels in ASTM A790, but the copper limits exclude each other: S32750 allows 0.50% at most, S32760 asks for 0.50% at least. So a certificate for "S32750/S32760" deserves a question.',
        ],
        table: {
          caption: 'The two super duplex pipe grades in ASTM A790-24',
          head: ['Property', 'S32760', 'S32750 (2507)'],
          rows: [
            ['Copper', '0.50–1.00%', '0.50% max'],
            ['Tungsten', '0.50–1.00%', 'No limit given'],
            ['Molybdenum', '3.0–4.0%', '3.0–5.0%'],
            ['Tensile, min', '750 MPa', '800 MPa'],
            ['Yield, min', '550 MPa', '550 MPa'],
            ['Elongation, min', '25%', '15%'],
            ['Anneal', '1070–1140 °C', '1025–1125 °C'],
          ],
        },
        bullets: [
          'Both must reach a pitting index of 41. For S32760 half of the tungsten counts like molybdenum: Cr + 3.3 × (Mo + 0.5 × W) + 16 × N.',
          'The European number is 1.4501. ZERON 100 is the brand of Rolled Alloys for S32760 made to tighter limits. Write the brand only if your specification names it.',
        ],
      },
      {
        h2: 'Which Design Stress Applies to S32760 Pipe?',
        paragraphs: [
          'A slightly lower one than for 2507, because its minimum tensile strength is lower. The gap closes with heat: 6% at 38 °C, 2% at 260 °C.',
        ],
        table: {
          caption: 'Highest design stress in ASME Section VIII Division 1, MPa. Converted from the ksi values in the Rolled Alloys comparison sheet',
          compact: true,
          head: ['Temperature', 'S32760', 'S32750'],
          rows: [
            ['38 °C', '214', '228'],
            ['93 °C', '214', '228'],
            ['149 °C', '203', '215'],
            ['204 °C', '200', '208'],
            ['260 °C', '200', '204'],
          ],
        },
        bullets: [
          'For S32760 the sheet names ASME Code Case 2245-1. Let your engineer check the current code before the wall is fixed.',
          'Never copy a wall calculation from 2507 to S32760. Recalculate it.',
        ],
      },
      {
        h2: 'What Does Heavy-Wall Super Duplex Pipe Weigh?',
        paragraphs: [
          'More than one person can lift, already at NPS 2. Manifolds and high-pressure lines are often Sch 160. The weights help you plan cranes, trucks and unloading:',
        ],
        table: {
          caption: 'S32760 pipe in Sch 160 (ASME B36.10M), calculated at 7.8 g/cm³',
          compact: true,
          head: ['Pipe', 'Wall', 'kg per metre', '6 m piece'],
          rows: [
            ['NPS 2', '8.74 mm', '11.0', '66 kg'],
            ['NPS 3', '11.13 mm', '21.2', '127 kg'],
            ['NPS 4', '13.49 mm', '33.3', '200 kg'],
            ['NPS 6', '18.26 mm', '67.1', '403 kg'],
            ['NPS 8', '23.01 mm', '110.6', '663 kg'],
          ],
        },
        bullets: [
          'Thick super duplex must be quenched fast. If the middle of the wall cools slowly, brittle phases form. Ask for ASTM G48 and a ferrite count on heavy walls.',
        ],
      },
      {
        h2: 'When Is the Copper Worth It?',
        bullets: [
          'Sulphuric and other mineral acids: copper helps there. Rolled Alloys names sulphuric acid plants among the uses.',
          'Strong alkalis: the same maker calls it highly resistant.',
          'Seawater: the two steels are close, so copper alone is no reason to change.',
          'Cold bending: the higher elongation of 25% gives more room before the pipe cracks.',
        ],
      },
      {
        h2: 'Where Is S32760 Pipe Used?',
        paragraphs: [
          'Rolled Alloys lists process, seawater, firewater and subsea pipework with its risers and manifolds. On land it names flue gas desulphurisation, reverse osmosis desalination, pulp and paper, power stations and mining. The steel was first cast for pumps in North Sea seawater.',
        ],
      },
      {
        h2: 'How Do You Weld and Join It?',
        paragraphs: [
          'With an over-alloyed super duplex filler of the ER2594 type. Below 100 °C between passes, no preheat, and nitrogen in the shielding gas. In ASME Section IX, S32760 and 2507 share P-number 10H, Group 1. That helps when both steels meet in one project.',
        ],
        bullets: [
          'Not above 316 °C (600 °F) for long periods, says Rolled Alloys. Outokumpu asks for care from 250 °C.',
          'Flanges: ASTM A182 F55, see [S32760 flanges](/flanges/super-duplex-s32760-flange/). Bolts: see [S32760 fasteners](/super-duplex-s32760-fasteners/).',
        ],
      },
      {
        h2: 'Bulk RFQ Line for S32760 Seamless Pipe',
        paragraphs: [
          '"ASTM A790 UNS S32760, seamless, NPS 6 Sch 80S (10.97 mm), 120 m in 6 m cut lengths (20 pieces), solution annealed at 1070 to 1140 °C and water quenched, pickled, bevelled ends, ASTM G48 Method A at 50 °C and ferrite count per heat, EN 10204 3.1 certificate showing Cu, W and the pitting index, PMI on every length."',
          'This lot weighs about 5.1 tonnes. If your line also accepts S32750, say so. Two permitted grades give you more offers to compare.',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With S32760 Pipe',
        bullets: [
          'The analyser must show copper and tungsten, both 0.50 to 1.00%. Without tungsten the pipe is 2507.',
          'Hardness not above 310 HBW or 32 HRC.',
          'Mistake: "25Cr pipe" as the only description. It fits at least two UNS numbers.',
          'Mistake: calculating the pitting index without tungsten and rejecting good pipe.',
          'Mistake: ordering seawater pipe in S32760 and drains in 316L.',
        ],
        cta: CTA('S32760 pipe'),
      },
    ],
    faqs: [],
    sources: [A790, 'https://www.rolledalloys.com/wp-content/uploads/2022/07/ZERON-100-V-S-2507_AC_rolled-alloys.pdf', 'https://www.rolledalloys.com/wp-content/uploads/2022/07/ZERON-100_data-sheet-rolled-alloys.pdf', 'https://www.rolledalloys.com/products/duplex-stainless/zeron-100/', FORTA, B36],
  },

  'seamless-pipes/hyper-duplex-s32707-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'Is S32707 Sold as Pipe or as Tube?',
        paragraphs: [
          'Mostly as heat exchanger tube. ASTM lists S32707 for pipe (A790) and for tube (A789), so both can be ordered. But Alleima, which sells it as SAF 2707 HD, supplies seamless tube in typical heat exchanger sizes and prints strength values only for walls up to 4 mm. Ask for tube sizes first. NPS pipe is a question for each single size.',
        ],
        table: {
          caption: 'S32707 and S32750 (2507) in ASTM A790-24',
          compact: true,
          head: ['Property', 'S32707', 'S32750'],
          rows: [
            ['Chromium', '26.0–29.0%', '24.0–26.0%'],
            ['Molybdenum', '4.0–5.0%', '3.0–5.0%'],
            ['Nitrogen', '0.30–0.50%', '0.24–0.32%'],
            ['Cobalt', '0.5–2.0%', 'No limit given'],
            ['Tensile, min', '920 MPa', '800 MPa'],
            ['Yield, min', '700 MPa', '550 MPa'],
            ['Hardness, max', '34 HRC', '32 HRC'],
            ['Anneal', '1080–1120 °C', '1025–1125 °C'],
          ],
        },
      },
      {
        h2: 'How Thin Can a Hyper Duplex Tube Be?',
        paragraphs: [
          'About a fifth thinner than 2507 at the same strength. Take a 19.05 mm (¾ in) exchanger tube:',
        ],
        table: {
          caption: 'One tube, two steels: 19.05 mm outside diameter, minimum yield strength from ASTM A790-24, weight at 7.8 g/cm³',
          head: ['Property', '2507', 'S32707'],
          rows: [
            ['Wall', '2.11 mm', '1.65 mm'],
            ['Wall × yield strength', '1,161', '1,155'],
            ['Weight', '0.88 kg/m', '0.70 kg/m'],
            ['Inside diameter', '14.83 mm', '15.75 mm'],
          ],
        },
        bullets: [
          'The thin tube carries practically the same pressure with 20% less steel, and the bore is 13% larger in area.',
          'A thin wall also passes heat better. But it leaves no corrosion allowance, so the steel must really resist the medium.',
        ],
      },
      {
        h2: 'When Is Hyper Duplex Worth the Step From 2507?',
        bullets: [
          'Coolers with chlorinated seawater and hot tube walls. In Alleima\'s six-month test, 2507 pitted at 70 °C on the tube wall and S32707 did not. The [S32707 flange page](/flanges/hyper-duplex-s32707-flange/) shows the test.',
          'Formic and acetic acid, also when contaminated. The maker offers it there as an alternative to high-alloy austenitic steels and nickel alloys.',
          'Sulphuric acid up to 50%: more resistant than 2507 and 316L in the maker\'s diagram.',
          'Not worth it in cool, clean seawater. At 50 °C on the tube wall 2507 passed the same test.',
        ],
      },
      {
        h2: 'What Are the Limits of S32707?',
        bullets: [
          'Temperature: 250 °C for long periods. Then the impact strength drops.',
          'Cracking: no stress corrosion cracking up to 1,000 ppm chloride at 300 °C and 10,000 ppm at 250 °C in the maker\'s tests.',
          'Flanges: there is no S32707 grade in ASTM A182, so the joint is usually super duplex.',
          'Supply: we found only one maker that publishes data for it. Ask before you freeze the design, and name a second grade that you would accept.',
        ],
      },
      {
        h2: 'How Is the Tube Fixed in the Tube Sheet?',
        paragraphs: [
          'Expand it in one step and with more force than an austenitic tube, because it is much stronger. If the water contains much chloride, weld the joint too. An expanded joint alone leaves a gap, and gaps are where corrosion starts.',
        ],
        bullets: [
          'Tube sheets in S32750 worked in the maker\'s own test exchangers.',
          'TIG welding with argon and 2% nitrogen, for tube to tube sheet 3%. Filler 27.7.5.L.',
          '0.2 to 1.5 kJ/mm of heat, below 100 °C between passes, no preheat.',
          'Tight U-bends are possible and normally need no heat treatment. For pressure vessels your code may set a smallest radius.',
        ],
      },
      {
        h2: 'Bulk RFQ Line for S32707 Tube or Pipe',
        paragraphs: [
          '"ASTM A789 UNS S32707, seamless tube, 19.05 mm outside diameter × 1.65 mm wall, 1,000 tubes of 6.0 m, straight, solution annealed and pickled, eddy current or hydrostatic test on every tube, EN 10204 3.1 certificate showing Cr, Mo, N, Co and the pitting index. Service: seawater, ___ ppm chlorine, tube wall ___ °C."',
          'This lot weighs about 4.2 tonnes. For pipe write A790 and the NPS size. Add [2507](/seamless-pipes/super-duplex-2507-seamless-pipe/) as a second line, and you will see what the step really costs.',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With S32707',
        bullets: [
          'Analyser: chromium 26 to 29%, against 24 to 26% in 2507. Cobalt of 0.5 to 2.0% confirms it.',
          'The maker\'s minimum pitting index is 48. ASTM sets 41 for 2507.',
          'Look for the anneal between 1080 and 1120 °C and for the quench.',
          'Mistake: calling S32760 "hyper duplex". That is a super duplex steel.',
          'Mistake: choosing it for sour gas by its strength. The hardness goes up to 34 HRC, so check the limits of NACE MR0175 for this UNS number first.',
        ],
        cta: CTA('hyper duplex S32707'),
      },
    ],
    faqs: [],
    sources: [A790, AL('saf-2707-hd'), AL('saf-2507')],
  },

  'seamless-pipes/17-4-ph-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'Is There a Pipe Standard for 17-4 PH?',
        paragraphs: [
          'No. ASTM A312 and A790, the usual standards for stainless pipe, do not list 17-4 PH (UNS S17400). The grade tables of ASTM A511 for mechanical tubing do not name it either. So a 17-4 "pipe" is bought as tube or as a machined part, and the order has to say which:',
        ],
        table: {
          caption: 'What to write for each form of 17-4 PH tube',
          head: ['Form', 'Write', 'Good for'],
          rows: [
            ['Seamless tube', 'AMS 5643', 'Longer pieces with an even wall'],
            ['Tube bored from bar', 'ASTM A564 Type 630', 'Short parts with a thick wall'],
            ['Forged ring or sleeve', 'ASTM A705 Type 630', 'Large diameter, short length'],
          ],
        },
        bullets: [
          'NPS and Sch 80S only describe a size here. They promise no pressure.',
          'A quotation for "17-4 pipe to ASTM A312" names a line that the standard does not have.',
        ],
      },
      {
        h2: 'How Much Steel Is Lost When a Tube Is Bored From Bar?',
        paragraphs: [
          'More than half. The core becomes chips, but you still pay for it in the bar:',
        ],
        table: {
          caption: 'Tubes bored from round bar, per metre, at 7.82 g/cm³. The bar sizes are examples',
          compact: true,
          head: ['Tube, mm', 'Bar', 'Tube, kg', 'Chips'],
          rows: [
            ['33.4 × 6.35', '38 mm, 8.9 kg', '4.2', '52%'],
            ['60.3 × 8.74', '65 mm, 25.9 kg', '11.1', '57%'],
            ['88.9 × 11.13', '95 mm, 55.4 kg', '21.3', '62%'],
            ['114.3 × 13.49', '120 mm, 88.4 kg', '33.4', '62%'],
          ],
        },
        bullets: [
          'So for many equal pieces ask for both, seamless tube and bored bar, and compare the price per finished piece.',
          'The deeper the bore, the harder it is to keep it in the centre. Fix the thinnest wall that you accept.',
        ],
      },
      {
        h2: 'How Much Does the Bore Shrink in Ageing?',
        paragraphs: [
          'A little, and always in the same direction. The heat treatment that hardens 17-4 makes the whole part smaller:',
        ],
        table: {
          caption: 'Shrinkage from condition A, worked out from the Carpenter datasheet for Custom 630 (17-4)',
          compact: true,
          head: ['Before ageing', 'H900', 'H1150'],
          rows: [
            ['Bore 50 mm', '0.02–0.03 mm', '0.05–0.06 mm'],
            ['Bore 100 mm', '0.04–0.06 mm', '0.09–0.12 mm'],
            ['Length 1 m', '0.4–0.6 mm', '0.9–1.2 mm'],
            ['Length 3 m', '1.2–1.8 mm', '2.7–3.6 mm'],
          ],
        },
        bullets: [
          'Finish a close-fitting bore after ageing, or give the workshop this allowance.',
          'The sheet says nothing about bending. Check the straightness again after the furnace.',
        ],
      },
      {
        h2: 'Why Does 32 °C Matter in an Indian Workshop?',
        paragraphs: [
          'Because 17-4 has to cool below 32 °C after the solution anneal, before it is aged. Only then has the whole wall changed to the structure that can be hardened. On a hot day the shop floor is warmer than that, and the part never gets there by itself.',
          'Bar in condition A normally has this step behind it, because the mill does it. The point comes back when a workshop repeats the solution anneal, for example after hot forming. Then ask how the part was cooled, and have the lowest temperature written next to the ageing step.',
        ],
      },
      {
        h2: 'What May Flow Through a 17-4 Tube?',
        table: {
          caption: 'Carpenter\'s rating for Custom 630 (17-4). It serves to compare steels, and the maker recommends a test for the real medium',
          head: ['Rating', 'Medium'],
          rows: [
            ['Excellent', 'Humid air'],
            ['Good', 'Nitric acid, salt spray'],
            ['Moderate', 'Acetic acid, caustic soda'],
            ['Restricted', 'Sea water, sulphuric and phosphoric acid, sour oil and gas'],
          ],
        },
        bullets: [
          'For sea water take [super duplex 2507 pipe](/seamless-pipes/super-duplex-2507-seamless-pipe/). It is an ASTM pipe grade and still has 550 MPa of yield strength.',
          'For sulphuric acid compare [904L pipe](/seamless-pipes/ss-904l-seamless-pipe/).',
        ],
      },
      {
        h2: 'Is 17-4 Tough Enough in the Cold?',
        paragraphs: [
          'In H1150, yes, down to about −40 °C. In the hard conditions it turns brittle much earlier:',
        ],
        table: {
          caption: 'Typical impact energy (Charpy V) in joules. 25 mm round bar tested lengthwise, Carpenter datasheet',
          compact: true,
          head: ['Temperature', 'H925', 'H1025', 'H1150'],
          rows: [
            ['24 °C', '41', '102', '129'],
            ['−12 °C', '22', '79', '126'],
            ['−40 °C', '12', '54', '103'],
            ['−79 °C', '7', '20', '65'],
          ],
        },
        bullets: [
          'These bars were good ones. As a typical value for H1150 the same sheet gives 75 J. Write your own minimum and the test temperature in the order.',
          'What each condition means for strength and hardness is on our [17-4 flange page](/17-4-ph-steel-flange/).',
        ],
      },
      {
        h2: 'Bulk RFQ Line for 17-4 PH Tube',
        paragraphs: [
          '"17-4 PH, UNS S17400, seamless tube to AMS 5643, alternative bored from bar to ASTM A564 Type 630, 88.9 mm outside diameter × 11.13 mm wall, 20 pieces of 2,000 mm, condition H1150, bore finished after ageing, straightness ___ mm per metre, hardness on every piece, ultrasonic test, EN 10204 3.1 certificate with ageing temperature and hours."',
          'These 20 pieces weigh about 850 kg. Say what the tube does and at which pressure, so that the right form can be offered with the price. If the bar is enough, see [17-4 PH round bar](/17-4-ph-stainless-steel-round-bar/).',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With 17-4 PH Tube',
        bullets: [
          'Hardness at both ends and in the middle. H1025 is about 38 HRC, H1150 about 33 HRC.',
          'Copper of 3 to 5% on the analyser. It is what hardens the steel.',
          'The wall at four points on each end, above all on bored tube.',
          'Mistake: planning a long welded line in 17-4. Each weld needs heat treatment afterwards to regain the strength.',
          'Mistake: cutting it with a torch or plasma. Rolled Alloys advises cold cutting with a saw, water jet or shear.',
          'Mistake: changing from 316L to 17-4 because of pits. Its corrosion resistance is close to 304.',
        ],
        cta: CTA('17-4 PH tube'),
      },
    ],
    faqs: [],
    sources: ['https://www.carpentertechnology.com/hubfs/7407324/Material%20Saftey%20Data%20Sheets/Custom%20630%20(17-4%20PH).pdf', 'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/precipitationhardening/ati_17-4_tds_en_v1.pdf', 'https://www.rolledalloys.com/articles/17-4-ph-vs-15-5-ph-vs-13-8-ph-stainless-steel/', A511, A312, A790],
  },

  'seamless-pipes/15-5-ph-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'What Do You Ask For When You Need 15-5 PH Pipe?',
        paragraphs: [
          'Ask for hollow bar. ASTM A312 and A790 do not list 15-5 PH (UNS S15500), and the aerospace specification AMS 5659 names bars, wire, forgings, rings and extrusions, but no tube. Hollow bar is a thick round tube that is meant to be machined. Carpenter lists it among the forms of 15-5.',
        ],
        bullets: [
          'Material: UNS S15500, properties to ASTM A564 Type XM-12.',
          'Size: the smallest outside diameter and the largest bore that still allow your finished size. ASTM A511 specifies hollow bar in this way.',
          'Straightness: A511 allows hollow bar to be up to 2 mm out in one metre. Say so if you need less.',
          'If hollow bar cannot be offered in your size, solid bar is bored instead.',
        ],
      },
      {
        h2: 'How Much Weight Does Hollow Bar Save?',
        paragraphs: [
          'For a finished tube of 110 mm outside and 65 mm inside you buy 58 kg per metre in place of 81 kg:',
        ],
        table: {
          caption: 'Steel needed per metre for a finished 110 × 65 mm tube, at 7.81 g/cm³',
          head: ['Start from', 'Weight', 'Lost as chips'],
          rows: [
            ['Solid bar, 115 mm', '81.1 kg', '40%'],
            ['Hollow bar, 114.3 mm outside, 60 mm bore', '58.1 kg', '17%'],
            ['Finished tube', '48.3 kg', 'None'],
          ],
        },
      },
      {
        h2: 'Why Does a Pressure Tube Need Toughness Across the Grain?',
        paragraphs: [
          'Because inside pressure pulls the wall around the circle, and in a closed tube this pull is twice as large as the pull along it. In bar and tube the grain runs along the length. So the hardest work is done across the grain, and there 15-5 was made to be better than 17-4.',
        ],
        table: {
          caption: 'Typical values for 15-5 PH at room temperature. Impact energy (Charpy V) along and across the grain, Carpenter datasheet',
          head: ['Condition', 'Yield', 'Along', 'Across'],
          rows: [
            ['H900', '1276 MPa', '20 J', '10 J'],
            ['H925', '1207 MPa', '34 J', '23 J'],
            ['H1025', '1138 MPa', '48 J', '37 J'],
            ['H1075', '1035 MPa', '54 J', '41 J'],
            ['H1100', '931 MPa', '61 J', '41 J'],
            ['H1150-M', '584 MPa', '138 J', '136 J'],
          ],
        },
        bullets: [
          'Yield and tensile strength are the same in both directions. Only toughness and stretch change.',
          'H900 keeps only half of its toughness across the grain. That makes it a poor choice under pressure.',
          'H1150 is missing because the sheet prints two values for it that do not fit together. Along the grain it reaches 68 J.',
        ],
      },
      {
        h2: 'Why Does a Stronger Tube Still Bend?',
        paragraphs: [
          'Because stiffness has nothing to do with the strength. 15-5 in H900 has a modulus of about 197 GPa, and soft 316L has 200 GPa. Take a 60.3 mm tube: with half the wall, 2.77 in place of 5.54 mm, it bends 1.7 times as far under the same load, however hard it is.',
        ],
        bullets: [
          'For hollow shafts, rods and masts calculate the bending first and the strength second.',
          'With heat the tube gets softer to bend: about 95% of the stiffness is left at 204 °C and 91% at 316 °C.',
        ],
      },
      {
        h2: 'Does 15-5 Resist Cracking Better Than 17-4?',
        paragraphs: [
          'In Carpenter\'s tests, yes. It was substantially better in boiling magnesium chloride and slightly better in an acid salt solution with hydrogen sulphide. The condition counts just as much: good resistance starts at H1025.',
        ],
        bullets: [
          'It is still no steel for sea water, sulphuric or phosphoric acid. The maker rates it "restricted" there.',
          'In humid air it is rated excellent, in salt spray good.',
        ],
      },
      {
        h2: '15-5, 17-4 or 13-8: Which One for a Tube?',
        bullets: [
          '[17-4 PH](/seamless-pipes/17-4-ph-seamless-pipe/) for sleeves, bushings and hollow shafts. It is the easiest to get as tube, because AMS 5643 covers tubing.',
          '15-5 PH for thick-walled parts under inside pressure or with side loads.',
          '[13-8 Mo](/seamless-pipes/13-8-mo-seamless-pipe/) when H1025 of 15-5 is not strong enough.',
          'None of them for a plain pipeline. Take [duplex 2205](/seamless-pipes/duplex-2205-seamless-pipe/) or 316L, which are real pipe grades.',
        ],
      },
      {
        h2: 'RFQ Line for 15-5 PH Hollow Bar',
        paragraphs: [
          '"15-5 PH, UNS S15500, hollow bar, properties to ASTM A564 Type XM-12, outside diameter 114.3 mm minimum, bore 60 mm maximum, for machining to 110 × 65 mm, 12 pieces of 1,500 mm, condition H1025, impact test across the grain, ultrasonic test, hardness on every piece, EN 10204 3.1 certificate."',
          'These 12 pieces weigh about 1.0 tonne before machining. For discs and rings with bolt holes see [15-5 PH flanges](/flanges/15-5-ph-flange/).',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With 15-5 PH',
        bullets: [
          'Wall thickness at four points on each end. If the bore is off centre, one side becomes too thin after machining.',
          'Hardness of about 38 HRC for H1025 and 33 HRC for H1150.',
          'The certificate must say S15500 or XM-12. "PH stainless" is not a grade.',
          'Mistake: ordering the finished bore as the bore of the hollow bar. Nothing is left to machine.',
          'Mistake: a tensile bar along the tube as the only test of a pressure part.',
          'Mistake: a thinner wall because 15-5 is strong, without a look at the bending.',
        ],
        cta: CTA('15-5 PH hollow bar'),
      },
    ],
    faqs: [],
    sources: ['https://www.carpentertechnology.com/hubfs/20231212--CT_15Cr-5Ni_Datasheet_F.pdf', A511, 'https://saemobilus.sae.org/standards/ams5659g-steel-bars-wire-forgings-rings-extrusions-corrosion-resistant-15cr-45ni-030-cb-ta-35cu-consumable-electrode-melted-solution-heat-treated-precipitation-hardenable', SUPRA, A312, A790],
  },

  'seamless-pipes/13-8-mo-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'Can You Buy 13-8 Mo as Seamless Pipe?',
        paragraphs: [
          'Hardly. ASTM A312 and A790 do not list 13-8 Mo (UNS S13800). Carpenter offers bar, forged bar, plate, strip and wire, but no tube, and AMS 5629 names bars, wire, forgings, rings and extrusions. So plan with a tube that is bored from bar.',
        ],
        bullets: [
          'Write the bar specification: AMS 5629 or ASTM A564, UNS S13800.',
          'Give the finished outside diameter, bore and length. A schedule number does not help here.',
          'For a large series ask for an extrusion as well. AMS 5629 covers it.',
        ],
      },
      {
        h2: 'What Strength Can You Order?',
        paragraphs: [
          'From 620 to 1,415 MPa of yield strength, in one and the same steel. The condition decides:',
        ],
        table: {
          caption: 'Minimum values for 13-8 Mo up to 300 mm diameter, as Carpenter prints them from the AMS specification. Hardness from the same sheet',
          compact: true,
          head: ['Condition', 'Yield', 'Tensile', 'Hardness'],
          rows: [
            ['H950', '1415 MPa', '1515 MPa', '430 HBW'],
            ['H1000', '1310 MPa', '1415 MPa', '400 HBW'],
            ['H1025', '1205 MPa', '1275 MPa', 'Not given'],
            ['H1050', '1140 MPa', '1205 MPa', '372 HBW'],
            ['H1100', '931 MPa', '1035 MPa', '313 HBW'],
            ['H1150', '620 MPa', '931 MPa', '283 HBW'],
          ],
        },
        bullets: [
          'The number is the ageing temperature in °F. All conditions are held for four hours.',
        ],
      },
      {
        h2: 'Is It Weaker Across the Grain?',
        paragraphs: [
          'No, and that is the best reason to make a pressure tube from it. Yield strength, tensile strength and elongation have the same minimum along and across the bar. Only the reduction of area is lower across the grain: 35 in place of 45% in H950, and equal from H1100 on.',
          'The melting makes the difference. 13-8 Mo is melted in vacuum and then remelted in vacuum (VIM-VAR). That keeps gas and inclusions low. Ask for both steps on the certificate.',
        ],
      },
      {
        h2: 'Why Can a Tube Shrink by 3 mm per Metre?',
        paragraphs: [
          'Because 13-8 Mo contracts far more in H1150 than the other two hardenable steels:',
        ],
        table: {
          caption: 'Shrinkage in ageing, in mm per metre of length. Carpenter datasheets',
          head: ['Steel', 'Hardest condition', 'H1150'],
          rows: [
            ['17-4 PH', '0.4–0.6 (H900)', '0.9–1.2'],
            ['15-5 PH', '0.4–0.6 (H900)', '0.8–1.0'],
            ['13-8 Mo', '0.4–0.6 (H950)', 'Up to 3.0'],
          ],
        },
        bullets: [
          'A tube of 1.5 m can end up 4.5 mm shorter in H1150, and a 100 mm bore 0.3 mm smaller.',
          'So fix the condition before the first cut, and finish the bore after ageing.',
        ],
      },
      {
        h2: 'Why Must It Cool Below 16 °C?',
        paragraphs: [
          'Because the steel is only ready for ageing when its structure has changed completely. After the solution anneal at 927 °C this change starts near 121 °C and is practically finished at 16 °C. In most of India a workshop is warmer than that for most of the year, so the part needs a cold room or chilled water.',
          'For annealed bar the mill should already have done this. It matters again when the part is welded. For the best properties the maker recommends a new solution anneal and ageing after welding, and then the 16 °C count once more.',
        ],
      },
      {
        h2: 'When Is 13-8 Worth It Over 15-5 or 17-4?',
        bullets: [
          'When you need more than 1,000 MPa of guaranteed yield strength and toughness as well. [15-5 PH](/seamless-pipes/15-5-ph-seamless-pipe/) gives 1,000 MPa in H1025. For more it has to go towards H900, where it is brittle.',
          'When the wall is loaded from the side or from inside.',
          'Not because of corrosion. It comes close to 304 in most media, like [17-4 PH](/seamless-pipes/17-4-ph-seamless-pipe/).',
          'Typical parts: aircraft and nuclear components, jet engine parts, valves, gears, fasteners and injection moulds.',
          'For corrosive media under pressure compare [super duplex 2507 pipe](/seamless-pipes/super-duplex-2507-seamless-pipe/) first.',
        ],
      },
      {
        h2: 'RFQ Line for 13-8 Mo Tube',
        paragraphs: [
          '"13-8 Mo, UNS S13800, VIM-VAR, bar to AMS 5629, bored and machined to 60.3 mm outside and 38.2 mm inside diameter, 30 pieces of 800 mm, condition H1000, finish machining after ageing, ultrasonic test, hardness on every piece, EN 10204 3.1 certificate."',
          'The finished pieces weigh about 320 kg. The 65 mm bar for them weighs about 620 kg, so half of the steel becomes chips. A larger bore does not change that, because the bar stays the same. Only a smaller outside diameter saves steel.',
        ],
      },
      {
        h2: 'Checks on Arrival and Common Mistakes With 13-8 Mo',
        bullets: [
          'Analyser: molybdenum 2.0 to 2.5% and nickel 7.5 to 8.5%. 17-4 and 15-5 have less nickel and contain copper.',
          'Hardness of 400 HBW or more for H1000.',
          'VIM-VAR on the certificate, not only "vacuum melted".',
          'Mistake: asking for "13-8 pipe, Sch 80S, 6 m". We found no maker that lists it.',
          'Mistake: bending it in a hard condition. For strong cold forming the maker recommends H1150 or H1150-M.',
          'Mistake: machining to the final size first and ageing to H1150 afterwards.',
        ],
        cta: CTA('13-8 Mo tube'),
      },
    ],
    faqs: [],
    sources: ['https://www.carpentertechnology.com/hubfs/Data%20Sheets/13-8Mo_Datasheet.pdf', 'https://www.rolledalloys.com/wp-content/uploads/13-8_stainless-steel-data-sheet-rolled-alloys.pdf', 'https://saemobilus.sae.org/standards/ams5629j-steel-corrosion-resistant-bars-wire-forgings-rings-extrusions-13cr-80ni-22mo-11al-vacuum-induction-plus-consumable-electrode-melted-solution-heat-treated-precipitation-hardenable', 'https://www.carpentertechnology.com/hubfs/7407324/Material%20Saftey%20Data%20Sheets/Custom%20630%20(17-4%20PH).pdf', 'https://www.carpentertechnology.com/hubfs/20231212--CT_15Cr-5Ni_Datasheet_F.pdf', 'https://www.rolledalloys.com/wp-content/uploads/15-5_Data-Sheet-rolled-alloys.pdf', A312],
  },
};
