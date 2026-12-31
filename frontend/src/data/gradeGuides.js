// Grade pages for stainless flanges and forged fittings, merged into FITTING_GUIDES and rendered by ProductPage.
// Each page's FAQs live in its FAQs field in products.json so the FAQPage schema matches the page.
// Sources, all opened 2026-12-12:
// - F316 (Group 2.2) flange ratings in bar: Fike Technical Bulletin TB8106 (May 2019), which reproduces the ASME B16.5 (2017)
//   tables for 316 SST per ASTM A182 (Group 2.2) and 304 SST (Group 2.1): https://my.fike.com/phoenix/api/files/download/?did=6411
// - F316L (Group 2.3) flange ratings in bar, the Group 2.3 material list, the 304L 425 °C note and the rules on interpolation,
//   shell temperature, temperatures below -29 °C and bolting/gaskets: Wermac,
//   https://www.wermac.org/flanges/flanges_pressure-temperature-ratings_astm_asme.html
// - B16.5 flange marking and B16.11 fitting marking: Wermac,
//   https://www.wermac.org/flanges/marking_requirements_flanges_fittings_pipes_valves_fasteners.html
// - A182 chemistry and strength limits: ASTM A182/A182M-24 preview (iTeh), as already cited on /stainless-steel-flange/.
// - MSS SP-83 union ratings: Wermac dim_thd_unions.html, as already cited on /forged-fittings/union/.
// - Socket weld Class 3000 = Sch 80 and Class 6000 = Sch 160: as already cited on /blog/asme-b16-11-forged-fittings-guide/.
// - 304 pipe fittings (2026-12-25): ASTM A403/A403M-22b preview pages (iTeh) and ASME B16.9-2003 (law.resource.org).

const CTA = { label: 'Request a flange quotation', href: '/contact-us/' };
const CTA_F = { label: 'Request a fitting quotation', href: '/contact-us/' };
const FIKE = 'https://my.fike.com/phoenix/api/files/download/?did=6411';
const WERMAC_PT = 'https://www.wermac.org/flanges/flanges_pressure-temperature-ratings_astm_asme.html';
const WERMAC_MARK = 'https://www.wermac.org/flanges/marking_requirements_flanges_fittings_pipes_valves_fasteners.html';
const A182 = 'https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24';
const SP83 = 'https://webstore.ansi.org/standards/mss/msssp832025';

export const GRADE_GUIDES = {
  '316-stainless-steel-flange': {
    updated: '2026-12-12',
    sources: [FIKE, WERMAC_PT, A182],
    sections: [
      {
        h2: 'F316 or F316L: The Choice Can Change Your Flange Class',
        paragraphs: [
          'Most buyers pick between 316 and 316L on carbon content alone. On a flange there is a second effect. ASME B16.5 puts A182 F316 in material Group 2.2 and F316L in Group 2.3, and the two groups carry different pressure ratings. At ambient temperature a Class 150 F316 flange is rated 19.0 bar; the same flange in F316L is rated 15.9 bar.',
          'So a line that just fits Class 150 in F316 may need Class 300 in F316L. Check the rating before you switch grades on a drawing, not after the flanges arrive.',
        ],
      },
      {
        h2: 'F316 vs F316L Flange Ratings, ASME B16.5 (bar)',
        id: 'ratings',
        paragraphs: [
          'Maximum working pressure in bar at the shell temperature. F316 values are from the Group 2.2 table as reproduced in Fike bulletin TB8106; F316L values are from the Group 2.3 table as published by Wermac. Read the edition your project names before you fix the class.',
        ],
        table: {
          caption: 'ASME B16.5 pressure–temperature ratings, A182 F316 (Group 2.2) and F316L (Group 2.3), bar',
          head: ['Temperature', 'Class 150: F316 / F316L', 'Class 300: F316 / F316L', 'Class 600: F316 / F316L'],
          rows: [
            ['-29 to 38 °C', '19.0 / 15.9', '49.6 / 41.4', '99.3 / 82.7'],
            ['100 °C', '16.2 / 13.3', '42.2 / 34.8', '84.4 / 69.6'],
            ['150 °C', '14.8 / 12.0', '38.5 / 31.4', '77.0 / 62.8'],
            ['200 °C', '13.7 / 11.2', '35.7 / 29.2', '71.3 / 58.3'],
            ['300 °C', '10.2 / 10.0', '31.6 / 26.1', '63.2 / 52.1'],
            ['400 °C', '6.5 / 6.5', '29.4 / 24.3', '58.9 / 48.6'],
          ],
        },
      },
      {
        h2: 'Reading the Table: Three Things Buyers Miss',
        bullets: [
          'In Class 300 and Class 600, F316L stays between 16% and 19% below F316 at every temperature in the table. In Class 150 the gap closes as the line heats: from 325 °C up the two grades carry the same rating.',
          'Interpolation is allowed between temperatures, not between classes. A design point of 125 °C may be read between the 100 °C and 150 °C rows; a pressure between two classes takes the higher class.',
          'The rating assumes bolting and gaskets that meet the standard and a joint assembled with good alignment. A correct flange with the wrong gasket is not a rated joint.',
        ],
      },
      {
        h2: 'Worked Examples: Picking the Class',
        subsections: [
          {
            h3: 'Design 14 bar at 100 °C',
            paragraphs: [
              'F316, Class 150: rated 16.2 bar, so Class 150 works. F316L, Class 150: rated 13.3 bar, which is below 14 bar, so the F316L flange must go to Class 300 (34.8 bar). Changing the grade moved the class, and with it the bolt circle, the bolts and the gasket.',
            ],
          },
          {
            h3: 'Design 20 bar at 150 °C',
            paragraphs: [
              'Class 150 fails in both grades (14.8 and 12.0 bar). Class 300 passes in both (38.5 and 31.4 bar). Here the grade choice does not move the class, so choose it on welding and corrosion alone.',
            ],
          },
        ],
      },
      {
        h2: 'When to Order F316 and When F316L',
        paragraphs: [
          'Order F316L where the flange is welded and the joint must resist corrosion next to the weld: weld neck and slip-on flanges on lines that see chlorides or acids. ASTM A182 holds F316L to 0.030% carbon against 0.08% for F316, which limits carbide formation in the weld zone. Order F316 for blind flanges and bolted-only duty, and where its higher rating saves a class. Both grades carry 2.00 to 3.00% molybdenum.',
          'If your specification accepts dual-certified 316/316L, say so in the enquiry, and ask your design engineer which rating column your code lets you use for it. For the full A182 limits of all four common grades see the [stainless steel flange page](/stainless-steel-flanges/); for the F316L table across all classes see the [316L flange page](/316l-stainless-steel-flange/).',
        ],
      },
      {
        h2: 'What to Send for a 316 Flange Quotation',
        bullets: [
          'Type, NPS and class, with the design pressure and temperature so the class can be checked against the table above.',
          'Facing (RF, FF or RTJ) and, for weld neck and socket weld flanges, the pipe schedule.',
          'Grade: F316, F316L or dual-certified 316/316L if your specification accepts it.',
          'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, with a PMI check on every piece.',
        ],
        paragraphs: [
          'For 3 to 4% molybdenum in the same pressure group, see [SS 317 flanges](/flanges/ss-317-flange/). Matching pipe: [316 stainless steel pipe](/316-stainless-steel-pipe/). Sizes stand in the [flange dimension chart](/flange-dimension-chart/). What the standard covers is on the [ASME B16.5 page](/asme-b16-5-flanges/).',
        ],
        cta: CTA,
      },
    ],
  },

  '316l-stainless-steel-flange': {
    updated: '2026-12-12',
    sources: [WERMAC_PT, WERMAC_MARK, A182],
    sections: [
      {
        h2: 'Which Rating Table a 316L Flange Uses',
        paragraphs: [
          'ASME B16.5 rates flanges by material group, not by grade name. A182 F316L sits in Group 2.3, together with F304L and F317L. F316 is in a different group with higher ratings, so a 316L flange cannot borrow the 316 numbers.',
          'The reason is strength. ASTM A182 sets F316L at 485 MPa tensile and 170 MPa yield minimum, against 515 and 205 MPa for F316, because its carbon is held to 0.030%. Lower specified strength means lower allowable pressure.',
        ],
      },
      {
        h2: 'Group 2.3 (F316L) Pressure Ratings, All Classes (bar)',
        paragraphs: [
          'Maximum working pressure in bar for A182 F316L, Group 2.3, as published by Wermac from ASME B16.5. Confirm the values against the edition your project names.',
        ],
        table: {
          caption: 'ASME B16.5 Group 2.3 (A182 F316L) pressure–temperature ratings, bar',
          head: ['°C', '150', '300', '400', '600', '900', '1500', '2500'],
          rows: [
            ['-29 to 38', '15.9', '41.4', '55.2', '82.7', '124.1', '206.8', '344.7'],
            ['50', '15.3', '40.0', '53.4', '80.0', '120.1', '200.1', '333.5'],
            ['100', '13.3', '34.8', '46.4', '69.6', '104.4', '173.9', '289.9'],
            ['150', '12.0', '31.4', '41.9', '62.8', '94.2', '157.0', '261.6'],
            ['200', '11.2', '29.2', '38.9', '58.3', '87.5', '145.8', '243.0'],
            ['250', '10.5', '27.5', '36.6', '54.9', '82.4', '137.3', '228.9'],
            ['300', '10.0', '26.1', '34.8', '52.1', '78.2', '130.3', '217.2'],
            ['350', '8.4', '25.1', '33.4', '50.1', '75.2', '125.4', '208.9'],
            ['400', '6.5', '24.3', '32.4', '48.6', '72.9', '121.5', '202.5'],
            ['450', '4.6', '23.4', '31.2', '46.8', '70.2', '117.1', '195.1'],
          ],
        },
      },
      {
        h2: 'Rules That Come With the Table',
        bullets: [
          'The temperature is that of the pressure-containing shell, which is normally the temperature of the fluid.',
          'Below -29 °C the rating is no higher than the -29 °C value.',
          'Straight-line interpolation is allowed between two temperatures in the table. It is not allowed between classes.',
          'The ratings hold for joints made with bolting and gaskets that meet the standard. Other bolting or gaskets put the rating on the user.',
          'Group 2.3 also covers F304L, and Wermac notes that F304L is not to be used above 425 °C. That note is for 304L; this page is about 316L.',
        ],
      },
      {
        h2: 'Example: A Utility Header at 150 °C',
        paragraphs: [
          'A steam-side header is designed for 10 bar at 150 °C and the flanges are welded, so F316L is chosen. Class 150 gives 12.0 bar at 150 °C: it passes, with 2 bar to spare. If the design temperature were raised to 300 °C, Class 150 would give 10.0 bar, exactly the design pressure, so most designers would move to Class 300 (26.1 bar). Always check the highest temperature the line will see, including cleaning and sterilising cycles.',
        ],
      },
      {
        h2: 'Receiving Check: What the Flange Should Show',
        paragraphs: [
          'ASME B16.5 sets what goes on a flange. Check each piece against the order and the EN 10204 3.1 certificate before it goes to the store.',
        ],
        table: {
          caption: 'ASME B16.5 flange marking, as summarised by Wermac, and what to check',
          head: ['Marking', 'What to check'],
          rows: [
            ['Manufacturer name or trademark', 'Present and legible'],
            ['ASTM specification and grade, e.g. A182 F316L', 'Matches the order and the grade on the 3.1 certificate'],
            ['Class number, e.g. 150 or 300', 'Matches the class you ordered, not just the size'],
            ['B16 or B16.5', 'Shows the flange is made to the standard'],
            ['NPS (both sizes on a reducing flange)', 'Matches the line size'],
            ['RTJ only: letter R and ring groove number on the edge', 'Matches the ring gasket you hold'],
          ],
        },
      },
      {
        h2: 'What to Send for a 316L Flange Quotation',
        bullets: [
          'Type, NPS, class and facing; the pipe schedule for weld neck and socket weld flanges.',
          'Design pressure and temperature, including cleaning or sterilising temperatures, so the class can be checked against the Group 2.3 table.',
          'Grade F316L, or dual-certified 316/316L if your specification accepts it.',
          'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, with a PMI check on every piece.',
        ],
        paragraphs: [
          'If the drawing names 1.4571 or 316Ti, read [316Ti flanges](/316ti-stainless-steel-flange/) first: ASME B16.5 does not list that grade. Comparing with F316 at the same class: [316 flange ratings](/316-stainless-steel-flange/). Matching pipe: [316L stainless steel pipe](/316l-stainless-steel-pipe/). Flange sizes in mm: [flange dimension chart](/flange-dimension-chart/).',
        ],
        cta: CTA,
      },
    ],
  },

  'stainless-steel-forged-fittings': {
    updated: '2026-12-12',
    sources: [WERMAC_MARK, A182, SP83],
    sections: [
      {
        h2: 'Which Forged Fitting Does the Job',
        paragraphs: [
          'Forged fittings join small-bore pipe with socket weld or threaded ends. Most are made to ASME B16.11; unions follow MSS SP-83, and branch outlets (olets) follow MSS SP-97. Start from the job the fitting must do, then open its page for the dimensions.',
        ],
        table: {
          caption: 'Stainless forged fittings by job',
          head: ['Job in the line', 'Fitting', 'Notes'],
          rows: [
            ['Turn 90° or 45°', '[90° elbow](/forged-fittings/90-degree-elbow/), [45° elbow](/forged-fittings/45-degree-elbow/)', 'Socket weld or threaded'],
            ['Turn where one side screws straight into a fitting', '[Street elbow](/forged-fittings/street-elbow/)', 'Male thread on one end, female on the other'],
            ['Take a branch', '[Equal tee](/forged-fittings/equal-tee/), [reducing tee](/forged-fittings/reducing-tee/), [cross](/forged-fittings/cross/)', 'Name run × run × branch for a reducing tee'],
            ['Branch off a larger run pipe', '[Weldolet](/forged-fittings/weldolet/), [sockolet](/forged-fittings/sockolet/), [threadolet](/forged-fittings/threadolet/)', 'Welded onto the run; MSS SP-97'],
            ['Join two pipes', '[Full coupling](/forged-fittings/full-coupling/), [reducing coupling](/forged-fittings/reducing-coupling/), [half coupling](/forged-fittings/half-coupling/)', 'A half coupling is welded to a pipe or vessel wall'],
            ['Join that must come apart for service', '[Union](/forged-fittings/union/)', 'MSS SP-83; three pieces'],
            ['Close a pipe end', '[Pipe cap](/forged-fittings/pipe-cap/)', 'Socket weld or female thread'],
            ['Close a threaded opening', '[Hex plug](/forged-fittings/hex-plug/), [square head plug](/forged-fittings/square-head-plug/), [round head plug](/forged-fittings/round-head-plug/)', 'Male NPT'],
            ['Step down a threaded opening', '[Hex bushing](/forged-fittings/hex-bushing/), [reducing bushing](/forged-fittings/reducing-bushing/)', 'Male outside, female inside'],
          ],
        },
      },
      {
        h2: 'Grade by Joint and Service',
        paragraphs: [
          'Two questions settle the grade: is the fitting welded, and does the fluid or the air carry chlorides? A welded fitting is better in a low-carbon L grade, which ASTM A182 holds to 0.030% carbon. Chlorides call for 316 or 316L, whose 2.00 to 3.00% molybdenum resists pitting.',
        ],
        table: {
          caption: 'Choosing the A182 grade for a stainless forged fitting',
          head: ['Ends', 'Chlorides present?', 'Grade to order', 'Page'],
          rows: [
            ['Threaded (not welded)', 'No', 'F304', '[304 forged fittings](/304-stainless-steel-forged-fittings/)'],
            ['Threaded (not welded)', 'Yes', 'F316', '[316 forged fittings](/316-stainless-steel-forge-fittings/)'],
            ['Socket weld, or an olet welded to the run', 'No', 'F304L', '[304 forged fittings](/304-stainless-steel-forged-fittings/)'],
            ['Socket weld, or an olet welded to the run', 'Yes', 'F316L', '[316L forged fittings](/316l-stainless-steel-forge-fittings/)'],
          ],
        },
      },
      {
        h2: 'Class Is Not Pressure',
        paragraphs: [
          'A B16.11 class (2000, 3000, 6000 or 9000) does not mean psi. The fitting is rated as if it were the straight pipe it matches: a Class 3000 socket weld fitting goes with Sch 80 pipe and Class 6000 with Sch 160. The [ASME B16.11 page](/asme-b16-11-forged-fittings/#class-and-schedule) explains the pairing. Unions are the exception: MSS SP-83 publishes their own pressure–temperature table, shown on the [union page](/forged-fittings/union/).',
        ],
      },
      {
        h2: 'Receiving Check for Forged Fittings',
        paragraphs: [
          'ASME B16.11 asks for four marks: the manufacturer name or trademark, the ASTM material grade, the conformance symbol "WP" or "B16", and the class (2000, 3000, 6000 or 9000). On a small fitting where all four do not fit, marks may be left off in reverse order, so the class goes first. A small fitting with no class mark can still be correct; check its class against the order and the EN 10204 3.1 certificate, matched by heat number.',
        ],
      },
      {
        h2: 'What to Send for a Forged Fitting Quotation',
        bullets: [
          'Fitting type and NPS; for reducing fittings, every size in order (run × run × branch for a tee).',
          'Ends: socket weld with the pipe schedule, or female NPT to ASME B1.20.1.',
          'Class to ASME B16.11 (for example 3000 or 6000), or the pipe schedule it must match.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, with a PMI check on every piece.',
        ],
        paragraphs: [
          'Socket weld or threaded? See [socket weld vs threaded fittings](/blog/socket-weld-vs-threaded-fittings/). Larger lines usually go to [butt weld fittings](/blog/butt-weld-vs-forged-fittings-guide/). All types are listed under [forged fittings](/forged-fittings/).',
        ],
        cta: CTA_F,
      },
    ],
  },

  '304-stainless-steel-forged-fittings': {
    updated: '2026-12-12',
    sources: [A182, SP83],
    sections: [
      {
        h2: '304 or 304L: Decide by the Fitting, Not the Line',
        paragraphs: [
          'One line often needs both grades. A threaded fitting is never welded, so plain F304 is fine. A socket weld fitting or a branch outlet is welded in place, and the weld zone of plain 304 can lose corrosion resistance when chromium carbides form there. F304L holds carbon to 0.030% against 0.08% for F304 (ASTM A182), which limits that effect.',
          'The table below sorts the common forged fittings by how they are joined, so you can mark the grade on each line of the take-off.',
        ],
        table: {
          caption: 'Grade to order for 304-family forged fittings, by joint',
          head: ['Fitting', 'How it is joined', 'Order'],
          rows: [
            ['Threaded elbow, tee, cross, coupling, cap', 'Screwed on, no welding', 'F304'],
            ['Hex plug, bushing, threaded union', 'Screwed in, no welding', 'F304'],
            ['Socket weld elbow, tee, coupling, cap', 'Fillet weld at the socket', 'F304L'],
            ['Socket weld union', 'Fillet weld at each end', 'F304L'],
            ['Weldolet, sockolet', 'Welded to the run pipe; outlet welded too', 'F304L'],
            ['Threadolet', 'Welded to the run pipe; threaded outlet', 'F304L'],
            ['Half coupling', 'Welded to a pipe or vessel wall', 'F304L'],
          ],
        },
      },
      {
        h2: 'What 304L Costs You in Rating',
        paragraphs: [
          'F304L has a lower specified strength than F304 (485 / 170 MPa tensile / yield minimum against 515 / 205 MPa in ASTM A182), and where a standard publishes ratings by grade the L grade is rated lower. MSS SP-83 is an example: a Class 3000 threaded union at 100 °F is rated 2915 psi in F304 and 2430 psi in F304L. The full table is on the [union page](/forged-fittings/union/). B16.11 fittings themselves take the rating of the pipe they match, so check the pipe, not the fitting class.',
        ],
      },
      {
        h2: 'When 304 Is the Wrong Grade',
        bullets: [
          'Chlorides in the fluid or the air: seawater, brine, coastal sites, chloride cleaners. Use [316 forged fittings](/316-stainless-steel-forge-fittings/) or [316L forged fittings](/316l-stainless-steel-forge-fittings/).',
          'A 316 or 316L line: a 304 fitting in it becomes the first part to pit. Order the fitting in the grade of the pipe.',
          'Mixed grades in one store: 304 and 316 fittings look the same. Check the grade stamp and the certificate before issue.',
        ],
      },
      {
        h2: 'What to Send for a 304 Forged Fitting Quotation',
        bullets: [
          'Fitting type, NPS and ends: socket weld with the pipe schedule, or female NPT to ASME B1.20.1.',
          'Class to ASME B16.11 (for example 3000 or 6000), or the pipe schedule it must match.',
          'Grade per line: F304 for threaded, F304L for welded, as in the table above.',
          'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, with a PMI check on every piece.',
        ],
        paragraphs: [
          'Butt weld elbows, tees and reducers in 304: [304 stainless steel pipe fittings](/304-stainless-steel-pipe-fittings/). Matching pipe: [304 pipe](/304-stainless-steel-pipe/) and [304L pipe](/304l-stainless-steel-pipe/). All fitting types: [stainless forged fittings](/stainless-steel-forged-fittings/).',
        ],
        cta: CTA_F,
      },
    ],
  },

  '316-stainless-steel-forge-fittings': {
    updated: '2026-12-12',
    sources: [A182, SP83],
    sections: [
      {
        h2: 'Why Buyers Move From 304 to 316',
        paragraphs: [
          'F316 adds 2.00 to 3.00% molybdenum to the 304 base (ASTM A182), and that is what resists the chloride pitting that attacks 304. Order 316 where the fluid or the air carries chlorides: brine, seawater cooling, coastal plants, chloride-bearing chemicals and cleaners.',
          'There is a second, less known reason. Where a standard rates by grade, F316 keeps more of its rating as it heats. MSS SP-83 shows it for Class 3000 unions.',
        ],
        table: {
          caption: 'Class 3000 threaded union, MSS SP-83, F304 vs F316 working pressure (psi), as published by Wermac; the last column is our calculation',
          head: ['Temperature', 'F304', 'F316', 'F316 above F304'],
          rows: [
            ['100 °F (38 °C)', '2915', '2915', 'same'],
            ['300 °F (149 °C)', '2140', '2265', '+6%'],
            ['500 °F (260 °C)', '1770', '1935', '+9%'],
            ['700 °F (371 °C)', '1630', '1750', '+7%'],
            ['900 °F (482 °C)', '1555', '1595', '+3%'],
            ['1000 °F (538 °C)', '1300', '1470', '+13%'],
          ],
        },
      },
      {
        h2: 'What the Union Table Does and Does Not Tell You',
        paragraphs: [
          'These are union ratings only. A B16.11 elbow, tee or coupling has no table of its own: it is rated as the straight pipe it matches, so for those fittings check the pipe rating at your temperature. The union table is still useful as a sign of how the two grades compare when hot. The full SP-83 table, with the L grades, is on the [union page](/forged-fittings/union/).',
        ],
      },
      {
        h2: '316 or 316L for Forged Fittings',
        paragraphs: [
          'Threaded fittings are not welded, so F316 is the usual choice and keeps the higher rating. Socket weld fittings and olets are welded in place; order F316L there, which ASTM A182 holds to 0.030% carbon. If your specification accepts dual-certified 316/316L, say so in the enquiry. The [316L forged fittings page](/316l-stainless-steel-forge-fittings/) covers socket weld duty in detail.',
        ],
      },
      {
        h2: 'What to Send for a 316 Forged Fitting Quotation',
        bullets: [
          'Fitting type and NPS; every size for reducing fittings.',
          'Ends and class: female NPT to ASME B1.20.1, or socket weld with the pipe schedule; the B16.11 class, for example 3000 or 6000.',
          'Grade: F316 for threaded, F316L for welded, or dual-certified if accepted.',
          'Design temperature for unions, so the SP-83 rating can be checked.',
          'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, with a PMI check on every piece.',
        ],
        paragraphs: [
          'Matching pipe: [316 stainless steel pipe](/316-stainless-steel-pipe/). Pitting resistance compared across grades: [PREN guide](/blog/pren-corrosion-resistance-stainless-grades/). All fitting types: [stainless forged fittings](/stainless-steel-forged-fittings/).',
        ],
        cta: CTA_F,
      },
    ],
  },

  '316l-stainless-steel-forge-fittings': {
    updated: '2026-12-12',
    sources: [A182, WERMAC_MARK],
    sections: [
      {
        h2: 'Where 316L Forged Fittings Belong',
        paragraphs: [
          'F316L is the grade for forged fittings that are welded into a chloride-bearing or corrosive line: socket weld elbows, tees, couplings and caps, socket weld unions, and olets welded to the run. Its carbon limit of 0.030% (ASTM A182) protects the weld zone; its 2.00 to 3.00% molybdenum resists pitting.',
          'A socket weld joint leaves a small gap at the bottom of the socket, and that gap is a crevice. For product-contact lines that must be cleaned in place, hygienic plants normally use butt-welded tube and fittings instead, such as [electropolished 316L tube](/ss-316l-electropolished-tubes/). Forged 316L socket weld fittings serve the utility, instrument and process lines around them.',
        ],
      },
      {
        h2: 'Socket Weld Class and Pipe Schedule',
        paragraphs: [
          'Order the class that matches the pipe wall. The pairing below is the one ASME B16.11 uses for socket weld fittings; the [B16.11 page](/asme-b16-11-forged-fittings/#class-and-schedule) explains it.',
        ],
        table: {
          caption: 'ASME B16.11 socket weld class and matching pipe schedule',
          head: ['Socket weld class', 'Matching pipe', 'What to write on the RFQ'],
          rows: [
            ['3000', 'Sch 80', '"Class 3000 SW, for Sch 80 pipe"'],
            ['6000', 'Sch 160', '"Class 6000 SW, for Sch 160 pipe"'],
          ],
        },
      },
      {
        h2: 'Why a 316L Fitting Is Rated Lower Than 316',
        paragraphs: [
          'ASTM A182 sets F316L at 485 MPa tensile and 170 MPa yield minimum, against 515 and 205 MPa for F316. Where a standard rates by grade, the L grade carries less: a Class 3000 threaded union to MSS SP-83 is rated 2430 psi in F316L and 2915 psi in F316 at 100 °F, and the SP-83 table gives no L-grade rating above 850 °F. See the [union page](/forged-fittings/union/) for the full table. For B16.11 fittings, check the rating of the matching 316L pipe at your temperature.',
        ],
      },
      {
        h2: 'Receiving Check for 316L Fittings',
        bullets: [
          'Grade stamp reads F316L (or a dual marking that includes it), not F316 or F304.',
          'Conformance mark "WP" or "B16", and the class, where the size allows. ASME B16.11 lets small fittings drop the class first.',
          'Heat number on the fitting or its tag matches the EN 10204 3.1 certificate, and the certificate shows carbon at 0.030% or less.',
          'Fitting class matches the pipe schedule on the order (Class 3000 for Sch 80, Class 6000 for Sch 160).',
        ],
      },
      {
        h2: 'What to Send for a 316L Forged Fitting Quotation',
        bullets: [
          'Fitting type and NPS; every size for reducing fittings.',
          'Ends: socket weld with the pipe schedule, or female NPT to ASME B1.20.1.',
          'Class 3000 or 6000, or the class your specification names.',
          'Grade F316L, or dual-certified 316/316L if accepted.',
          'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, with a PMI check on every piece.',
        ],
        paragraphs: [
          'Matching pipe: [316L stainless steel pipe](/316l-stainless-steel-pipe/). Socket weld or threaded: [comparison](/blog/socket-weld-vs-threaded-fittings/). Sulphur and orbital welds on 316L: [316L sulphur content](/blog/316l-sulfur-content-orbital-welding/).',
        ],
        cta: CTA_F,
      },
    ],
  },
  '304-stainless-steel-pipe-fittings': {
    "updated": "2026-12-31",
    "sections": [
      {
        "h2": "How Do You Read the Stamp on a 304 Fitting?",
        "paragraphs": [
          "Start with the letters. WP means the fitting follows an ASME standard and can carry pipe pressure. CR means it follows MSS SP-43, a lighter type with no weld examination. The letter after the grade tells you if it was made from seamless or welded pipe."
        ],
        "figure": {
          "src": "/diagrams/304-fitting-stamp.svg",
          "alt": "Equal tee stamped MAKER WP304L-S NPS 4 SCH 10S HEAT 12345, with the meaning of each mark",
          "width": 640,
          "height": 520,
          "caption": "An example of a stamp. The maker's name and the heat number are made up."
        },
        "table": {
          "caption": "Marks on 304 butt weld fittings, from ASTM A403-22b",
          "head": ["Mark", "Made from", "Weld examination"],
          "rows": [
            ["WP304-S", "Seamless", "No weld"],
            ["WP304-W", "Welded", "X-ray or ultrasonic, with two exceptions for seams made without filler metal"],
            ["WP304-WX", "Welded", "All welds by X-ray"],
            ["WP304-WU", "Welded", "All welds by ultrasonic test"],
            ["CR304", "Either", "None"]
          ]
        }
      },
      {
        "h2": "304, 304L or 304H?",
        "paragraphs": [
          "Take 304L when the fitting will be welded, and that means nearly every butt weld fitting. Plain 304 may have 0.08% carbon, which can cost it corrosion resistance beside the weld. 304H is for hot lines."
        ],
        "table": {
          "caption": "The three 304 grades in ASTM A403-22b",
          "compact": true,
          "head": ["Grade", "UNS", "Carbon, %", "Use it for"],
          "rows": [
            ["WP304", "S30400", "0.08 max", "Lines that match 304 pipe on the drawing"],
            ["WP304L", "S30403", "0.030 max", "Welded lines at normal temperature"],
            ["WP304H", "S30409", "0.04–0.10", "Hot lines designed for the H grade"]
          ]
        },
        "bullets": [
          "One fitting can be both 304 and 304L if the carbon is 0.030% or less and the strength reaches the 304 minimum. Ask for \"WP304 / WP304L\" and one stock covers both."
        ]
      },
      {
        "h2": "How Much Pressure Can a 304 Fitting Take?",
        "paragraphs": [
          "As much as straight seamless pipe of the same size, wall and material. That is how ASME B16.9 rates butt weld fittings, so there is no separate pressure table. Tell the supplier the schedule of your pipe and the fitting follows it.",
          "CR304 fittings to MSS SP-43 are different. They are light fittings for thin pipe and low pressure, with ratings of their own. Never mix them into a WP order."
        ]
      },
      {
        "h2": "304 Pipe Fitting Dimensions: Elbow and Tee (mm)",
        "paragraphs": [
          "The outside diameter and the lengths below are the same for every schedule and for 304, 304L and 304H. Only the wall changes."
        ],
        "table": {
          "caption": "Butt weld elbow and tee to ASME B16.9 (2003 edition) with the matching pipe walls from ASME B36.19M, a choice of sizes in mm",
          "compact": true,
          "head": ["NPS", "Outside diameter", "Wall Sch 10S", "Wall Sch 40S", "90° long radius elbow, centre to end", "Equal tee, centre to end"],
          "rows": [
            ["1/2", "21.3", "2.11", "2.77", "38", "25"],
            ["1", "33.4", "2.77", "3.38", "38", "38"],
            ["1-1/2", "48.3", "2.77", "3.68", "57", "57"],
            ["2", "60.3", "2.77", "3.91", "76", "64"],
            ["3", "88.9", "3.05", "5.49", "114", "86"],
            ["4", "114.3", "3.05", "6.02", "152", "105"],
            ["6", "168.3", "3.40", "7.11", "229", "143"],
            ["8", "219.1", "3.76", "8.18", "305", "178"],
            ["10", "273.0", "4.19", "9.27", "381", "216"],
            ["12", "323.8", "4.57", "9.53", "457", "254"]
          ]
        },
        "bullets": [
          "Example: an NPS 4 elbow welded straight onto an NPS 4 tee puts the two centres 257 mm apart (152 + 105).",
          "Reducers, caps and stub ends are in the table on the [butt weld fittings page](/buttweld-fittings/)."
        ]
      },
      {
        "h2": "Where Are 304 Pipe Fittings Used?",
        "bullets": [
          "Treated water and cooling water with little salt: butt weld fittings in 304L.",
          "Compressed air, nitrogen and other dry gases: butt weld for the main line, [threaded or socket weld](/forged-fittings/) for small branches.",
          "Food and drink plants: 304L on service lines. Product lines use [hygienic electropolished fittings](/electropolished-pipe-fittings/).",
          "Steam and condensate: 304L, or 304H when the design temperature asks for it.",
          "Not for sea water, brine or salty air. There 304 pits; look at 316L or duplex."
        ]
      },
      {
        "h2": "Which Standard for Which Fitting?",
        "paragraphs": [
          "\"304 pipe fittings\" covers three families. The way the pipe is joined decides which one you need."
        ],
        "bullets": [
          "Butt weld, ASME B16.9: elbows, tees, reducers, caps and stub ends. Ordered by pipe schedule. See [elbows](/stainless-steel-elbow/) and the [other types](/buttweld-fittings/).",
          "Socket weld and threaded, ASME B16.11: small sizes, ordered by Class 3000 or 6000 in [ASTM A182 F304](/forged-fittings/).",
          "Light-wall butt weld, MSS SP-43: Schedule 5S and 10S lines at low pressure."
        ]
      },
      {
        "h2": "RFQ for a Full Set of 304 Fittings",
        "paragraphs": [
          "Send one table with a line for each size, not a sentence. Here is a line set for a 4-inch water system:"
        ],
        "table": {
          "caption": "Worked example of a bulk enquiry. All parts ASTM A403 WP304 / WP304L-S, ASME B16.9, Schedule 10S",
          "head": ["Item", "Size", "Quantity"],
          "rows": [
            ["90° elbow, long radius", "NPS 4", "120"],
            ["45° elbow, long radius", "NPS 4", "30"],
            ["Equal tee", "NPS 4", "40"],
            ["Reducing tee", "NPS 4 × 2", "25"],
            ["Concentric reducer", "NPS 4 × 3", "20"],
            ["Cap", "NPS 4", "15"]
          ]
        },
        "bullets": [
          "Add once for the whole order: surface (pickled and passivated), end bevel, certificate EN 10204 3.1, and packing by size."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Count the stamps: maker, WP304 or WP304L with its class letter, size, schedule and heat number.",
          "Look at the bevel. ASME B16.9 gives 37.5° ± 2.5° with a root face of 1.5 ± 1.0 mm.",
          "Measure the wall at the back of an elbow, where the metal is stretched in forming.",
          "Run an analyser over a few pieces. Molybdenum near 2% means 316 has slipped into the box.",
          "Mistake: ordering \"SS 304 fittings\" without a schedule. Sch 10S and Sch 40S have the same outside diameter, so the error shows only at the weld.",
          "Mistake: using 304 near the sea or with salty water. Compare [316 pipe fittings](/316-stainless-steel-pipe-fittings/)."
        ],
        "cta": {
          "label": "Request a fittings quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/8c369558-499b-483a-b4e1-61d32779e7cb/astm-a403-a403m-22b",
      "https://law.resource.org/pub/us/cfr/ibr/002/asme.b16.9.2003.pdf"
    ]
  },
};
