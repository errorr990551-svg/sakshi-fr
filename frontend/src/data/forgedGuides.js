// Page-specific guides for forged-fitting pages, merged into FITTING_GUIDES and rendered by ProductPage.
// Each page's FAQs live in its FAQs field in products.json so the FAQPage schema matches the page.
// Plug dimensions: Wermac, "Dimensions of Hex head, Square head and Round head Plugs, NPS 1/2 to NPS 4, ASME B16.11"
// (https://www.wermac.org/fittings/dim_thd_plugs.html, opened 2026-12-04, values in mm). Head-type names:
// projectmaterials.com "What Is a Pipe Plug?" (opened 2026-12-04). Pipe ODs: ASME B36.19M, as on /pipe-schedule-chart/.
// Elbows, street elbows, tees/crosses, couplings and hex bushings: Wermac dim_thd_elbows.html, dim_thd_street_elbows.html,
// dim_thd_tees.html, dim_thd_couplings.html, dim_thd_bushings.html (opened 2026-12-04, values in mm).
// Batch 2026-12-05: Wermac dim_thd_tees.html, dim_sw_tee_cross.html, dim_thd_caps.html, dim_sw_caps.html, dim_thd_unions.html (MSS SP-83
// pressure-temperature table), dimensions_weldolet_size-on-size_std-wt.html, dimensions_sockolet_size-on-size_class-3000-6000.html and
// olets_general.html (Bonney Forge data, MSS SP-97), all under https://www.wermac.org/, opened 2026-12-05. Undefined letter columns are not used.
// The square-head NPS 4 row is left out: its published width (65 mm) does not follow the rest of the series.

const CTA = { label: 'Request a plug quotation', href: '/contact-us/' };
const CTA_F = { label: 'Request a fitting quotation', href: '/contact-us/' };
const SRC = 'Dimensions as published by Wermac from ASME B16.11; confirm them against the edition named on your order.';

export const FORGED_GUIDES = {
  'forged-fittings/bull-plug': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'Which Fitting Does "Bull Plug" Mean on Your Drawing?',
        paragraphs: [
          'The name is used for two different parts. In threaded small-bore piping it usually means the round head plug of ASME B16.11: a solid forged plug with a male NPT thread and a plain round head with no wrench flats. In larger lines it can mean a bull plug to MSS SP-95, a separate standard that covers swaged nipples and bull plugs.',
          'The two are not interchangeable, so check which standard the drawing or data sheet names before you send the enquiry. The table below sets out the types buyers ask for; the dimensions further down are for the B16.11 round head plug.',
        ],
      },
      {
        h2: 'Bull Plug Types: Round, Hex, Hollow and Threaded',
        paragraphs: [
          'Four closures are sold under this name or next to it. They differ in whether the body is solid or hollow, how the open end meets the line, and which standard governs them. MSS SP-95 covers swage nipples and bull plugs from NPS 1/8 to 12.',
        ],
        table: {
          caption: 'Bull plug and threaded plug types compared',
          head: ['Type', 'Body', 'End to the line', 'Standard', 'Use it for'],
          rows: [
            ['Round head (bull) plug', 'Solid', 'Male NPT thread', 'ASME B16.11', 'A threaded small-bore end meant to stay closed'],
            ['Hex head plug', 'Solid', 'Male NPT, hex for a spanner', 'ASME B16.11', 'A port opened often; see the [hex plug](/forged-fittings/hex-plug/)'],
            ['Hollow bull plug, bevel end', 'Hollow', 'Bevel, butt-welded to the pipe', 'MSS SP-95', 'Welded closure of a pipe end'],
            ['Hollow bull plug, threaded and tapped', 'Hollow, head drilled and threaded', 'Male thread; tapped hole for a gauge, vent or drain', 'MSS SP-95', 'A closure that also carries an instrument or drain connection'],
          ],
        },
      },
      {
        h2: 'Round Head (Bull) Plug Dimensions, ASME B16.11 (mm)',
        paragraphs: [
          'Two numbers define the part: the overall length A and the head diameter D. Compare D with the outside diameter of the pipe of the same size and the reason for the shape is clear: the head is almost exactly pipe OD, so a fitted plug looks like a short closed stub of pipe.',
        ],
        table: {
          caption: 'Round head plug minimum length A and nominal head diameter D, with the pipe OD for the same NPS (mm)',
          head: ['NPS', 'Min length A', 'Nominal head dia D', 'Pipe OD (B36.19M)'],
          rows: [
            ['1/2', '44', '21', '21.34'],
            ['3/4', '44', '27', '26.67'],
            ['1', '51', '33', '33.40'],
            ['1-1/4', '51', '43', '42.16'],
            ['1-1/2', '51', '48', '48.26'],
            ['2', '64', '60', '60.33'],
            ['2-1/2', '70', '73', '73.03'],
            ['3', '70', '89', '88.90'],
            ['4', '76', '114', '114.30'],
          ],
        },
      },
      {
        h2: 'What the Round Head Changes in Use',
        paragraphs: [
          SRC,
          'With no hex or square on the head there is nothing for a spanner to grip. That suits a closure that is meant to stay put, such as the end of a header or a drain stub, rather than a port opened at every shutdown. For a port that is opened often, a [hex plug](/forged-fittings/hex-plug/) is easier to remove without damage. The [round head plug](/forged-fittings/round-head-plug/) page compares all three head types side by side.',
        ],
      },
      {
        h2: 'Bull Plug RFQ Checklist',
        bullets: [
          'Standard: ASME B16.11 round head plug, or MSS SP-95 bull plug with the drawing.',
          'NPS and thread: NPT to ASME B1.20.1 unless the drawing states another thread.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L. For other grades, name them in your RFQ.',
          'Quantity per size, the line pressure and temperature, and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA,
      },
    ],
  },
  'forged-fittings/round-head-plug': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'Three Head Types, One Thread',
        paragraphs: [
          'ASME B16.11 threaded plugs come with a hex head, a square head or a round head. The male NPT thread is the same kind on all three; what changes is how the plug is gripped and how far it stands out from the fitting. The round head type is the one often called a [bull plug](/forged-fittings/bull-plug/). It is a solid plug with a plain round head, not a countersunk or flush plug.',
        ],
      },
      {
        h2: 'Head Size by Type, ASME B16.11 (mm)',
        paragraphs: [
          'The table sets the gripping dimension of each head side by side. The round head is much the largest, because its diameter follows the pipe OD; the square head is the most compact.',
        ],
        table: {
          caption: 'Hex nominal across flats F, square minimum width across flats B and round nominal head diameter D (mm)',
          head: ['NPS', 'Hex F', 'Square B', 'Round D'],
          rows: [
            ['1/2', '22', '14', '21'],
            ['3/4', '27', '16', '27'],
            ['1', '35', '21', '33'],
            ['1-1/4', '44.5', '24', '43'],
            ['1-1/2', '51', '28', '48'],
            ['2', '63.5', '32', '60'],
            ['2-1/2', '76', '36', '73'],
            ['3', '89', '41', '89'],
          ],
        },
      },
      {
        h2: 'Choosing Between Them',
        paragraphs: [
          SRC,
          'Pick the head for the tool and the space you have. A hex head takes a standard spanner or socket and is the easy choice for a port that is opened regularly. A square head is compact and suits tight spots and older systems built around square-head plugs. A round head has no flats and stands out furthest, so it is used where the plug should look and act like a closed pipe end. Dimension tables for each type are on the [hex plug](/forged-fittings/hex-plug/), [square head plug](/forged-fittings/square-head-plug/) and [bull plug](/forged-fittings/bull-plug/) pages.',
        ],
      },
      {
        h2: 'Round Head Plug RFQ Checklist',
        bullets: [
          'Head type (round, hex or square) and NPS.',
          'Thread: NPT to ASME B1.20.1, or the thread your drawing names.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades on request in your RFQ.',
          'Quantity, service conditions and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA,
      },
    ],
  },
  'forged-fittings/square-head-plug': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'Where a Square Head Plug Fits Best',
        paragraphs: [
          'A square head plug has a raised square on top of a male NPT thread. The square is small across its flats, so the plug suits a port where there is little room beside the fitting, and it can be turned with a square socket or a pipe wrench. Many older utility and process systems were built with square-head plugs, and like-for-like replacement keeps the same tools in use.',
        ],
      },
      {
        h2: 'Square Head Plug Dimensions, ASME B16.11 (mm)',
        paragraphs: [
          'E is the minimum thread length, C the minimum height of the square and B the minimum width across its flats.',
        ],
        table: {
          caption: 'Square head plug minimum thread length E, square height C and width across flats B (mm)',
          head: ['NPS', 'Min length E', 'Min square height C', 'Min width across flats B'],
          rows: [
            ['1/2', '14', '10', '14'],
            ['3/4', '16', '11', '16'],
            ['1', '19', '13', '21'],
            ['1-1/4', '21', '14', '24'],
            ['1-1/2', '21', '16', '28'],
            ['2', '22', '18', '32'],
            ['2-1/2', '27', '19', '36'],
            ['3', '28', '21', '41'],
          ],
        },
      },
      {
        h2: 'Same Thread Length as a Hex Plug',
        paragraphs: [
          SRC + ' NPS 4 is left out because the published width does not follow the series; check it in the standard.',
          'The minimum thread length E is the same for square and [hex plugs](/forged-fittings/hex-plug/) at every size in the table, so a change of head type does not change how deep the plug engages the fitting. What changes is the tool and the space around the head. The [round head plug](/forged-fittings/round-head-plug/) page compares all three heads.',
        ],
      },
      {
        h2: 'Square Head Plug RFQ Checklist',
        bullets: [
          'NPS and thread: NPT to ASME B1.20.1 unless stated otherwise.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; name any other grade in your RFQ.',
          'Quantity per size and the fitting or port each plug closes.',
          'EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA,
      },
    ],
  },
  'forged-fittings/hex-plug': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'Why Hex Plugs Are the Default Choice',
        paragraphs: [
          'A hex plug is a solid forged plug with a hexagon head and a male NPT thread. The hexagon takes an ordinary spanner or socket, so it can be tightened and removed without marking the plug, which is why it is the usual choice for vents, drains, test points and unused branch outlets that are opened during maintenance.',
        ],
      },
      {
        h2: 'Hex Plug Dimensions, ASME B16.11 (mm)',
        paragraphs: [
          'E is the minimum thread length, J the minimum height of the hexagon and F its nominal size across flats.',
        ],
        table: {
          caption: 'Hex plug minimum thread length E, minimum hex height J and nominal across flats F (mm)',
          head: ['NPS', 'Min length E', 'Min hex height J', 'Nominal across flats F'],
          rows: [
            ['1/2', '14', '8', '22'],
            ['3/4', '16', '10', '27'],
            ['1', '19', '10', '35'],
            ['1-1/4', '21', '14', '44.5'],
            ['1-1/2', '21', '16', '51'],
            ['2', '22', '18', '63.5'],
            ['2-1/2', '27', '19', '76'],
            ['3', '28', '21', '89'],
            ['4', '32', '25', '117.5'],
          ],
        },
      },
      {
        h2: 'Reading the Across-Flats Size',
        paragraphs: [
          SRC,
          'F is a nominal size, so check the spanner you plan to use before ordering larger sizes: from NPS 2 up the hexagon is well over 60 mm across. Where space beside the port is tight, a [square head plug](/forged-fittings/square-head-plug/) is much more compact at the same NPS. For a closure that should not be opened, see the [bull plug](/forged-fittings/bull-plug/).',
        ],
      },
      {
        h2: 'Hex Plug RFQ Checklist',
        bullets: [
          'NPS and thread: NPT to ASME B1.20.1 unless your drawing names another.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity per size, and whether plugs go into couplings, tees or equipment ports.',
          'EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA,
      },
    ],
  },
  'forged-fittings/cross': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'A Cross Is a Tee With a Fourth Outlet',
        paragraphs: [
          'A threaded forged cross has four female NPT outlets at 90° to each other. In ASME B16.11 it is listed with the tee, and the published figures show why: at the same class and NPS, a cross, a tee and a [90° elbow](/forged-fittings/90-degree-elbow/) share the same centre-to-end dimension A and the same band outside diameter D. If a layout already works with a tee, a cross of the same class drops into the same centreline spacing.',
        ],
      },
      {
        h2: 'Threaded Cross Centre-to-End A by Class, ASME B16.11 (mm)',
        paragraphs: [
          'A is measured from the centre of the fitting to the end of each outlet. The last column doubles the Class 3000 figure to give the face-to-face length across two opposite outlets, which is the number a piping designer needs for a spool drawing.',
        ],
        table: {
          caption: 'Threaded tee and cross centre-to-end A for Class 2000, 3000 and 6000, with Class 3000 face-to-face (2 × A), in mm',
          head: ['NPS', 'Class 2000 A', 'Class 3000 A', 'Class 6000 A', 'Class 3000 across two outlets'],
          rows: [
            ['1/2', '28', '33', '38', '66'],
            ['3/4', '33', '38', '44', '76'],
            ['1', '38', '44', '51', '88'],
            ['1-1/4', '44', '51', '60', '102'],
            ['1-1/2', '51', '60', '64', '120'],
            ['2', '60', '64', '83', '128'],
            ['2-1/2', '76', '83', '95', '166'],
            ['3', '86', '95', '106', '190'],
            ['4', '106', '114', '114', '228'],
          ],
        },
      },
      {
        h2: 'A Higher Class Uses the Next Size Body',
        paragraphs: [
          SRC,
          'Read the table across and down. From NPS 1/2 to 1-1/2, the Class 3000 A equals the Class 2000 A of the next larger size, and the Class 6000 A equals the Class 3000 A of the next larger size. The band diameter follows the same pattern. So moving a cross up a class makes it longer and fatter at the same thread size; check clearances before you change class on a site that is already built. For a two-way turn see the [street elbow](/forged-fittings/street-elbow/), and for a straight joint the [coupling](/forged-fittings/coupling/).',
        ],
      },
      {
        h2: 'Cross RFQ Checklist',
        bullets: [
          'NPS of each outlet (state it if the cross is reducing) and the B16.11 class: 2000, 3000 or 6000 for threaded.',
          'End type: female NPT to ASME B1.20.1, or the end your drawing names.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity, service pressure and temperature, and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/90-degree-elbow': {
    updated: '2026-12-09',
    sections: [
      {
        h2: 'What Changes Between Class 3000 and Class 6000',
        paragraphs: [
          'A threaded forged 90° elbow to ASME B16.11 turns the line through a right angle with a female NPT thread at each end. The class decides how heavy the body is. The table puts the two most specified classes side by side: centre-to-end A and the minimum wall G.',
        ],
        table: {
          caption: 'Threaded 90° elbow centre-to-end A and minimum wall thickness G, Class 3000 and Class 6000 (mm)',
          head: ['NPS', 'Class 3000 A', 'Class 3000 min wall G', 'Class 6000 A', 'Class 6000 min wall G'],
          rows: [
            ['1/2', '33', '4.09', '38', '8.15'],
            ['3/4', '38', '4.32', '44', '8.53'],
            ['1', '44', '4.98', '51', '9.93'],
            ['1-1/4', '51', '5.28', '60', '10.59'],
            ['1-1/2', '60', '5.56', '64', '11.07'],
            ['2', '64', '7.14', '83', '12.09'],
            ['2-1/2', '83', '7.65', '95', '15.29'],
            ['3', '95', '8.84', '106', '16.64'],
            ['4', '114', '11.18', '114', '18.67'],
          ],
        },
      },
      {
        h2: 'Twice the Wall, a Little More Length',
        paragraphs: [
          SRC,
          'Up to NPS 1-1/2 the Class 6000 minimum wall is about twice the Class 3000 figure, while A grows by only 4 to 9 mm. At NPS 4 the two classes have the same A, so only the wall differs. The minimum perfect thread length B is the same in both classes at each size (for example 14.7 mm at NPS 1), so the change of class does not change how far the pipe screws in.',
          'For a 45° change of direction see the [45° elbow](/forged-fittings/45-degree-elbow/); where one end should be male, the [street elbow](/forged-fittings/street-elbow/) saves a nipple. Lines above NPS 4, beyond the range of ASME B16.11, use [buttweld stainless steel elbows](/stainless-steel-elbow/) to ASME B16.9.',
        ],
      },
      {
        h2: '90° Elbow RFQ Checklist',
        bullets: [
          'NPS and class (2000, 3000 or 6000 for threaded B16.11 elbows).',
          'Ends: female NPT to ASME B1.20.1, or the end your drawing names.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity per size and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/45-degree-elbow': {
    updated: '2026-12-09',
    sections: [
      {
        h2: 'Where a 45° Elbow Earns Its Place',
        paragraphs: [
          'A 45° elbow turns the line through half a right angle. Two of them in series make an offset that gets a run past an obstacle with a gentler change of flow direction than a pair of 90° turns. In threaded ASME B16.11 form both ends are female NPT. Lines above NPS 4, beyond the range of ASME B16.11, use [buttweld stainless steel elbows](/stainless-steel-elbow/) to ASME B16.9.',
        ],
      },
      {
        h2: 'Threaded 45° Elbow Centre-to-End C, ASME B16.11 (mm)',
        paragraphs: [
          'C is measured from the point where the two centrelines meet to the end of each outlet.',
        ],
        table: {
          caption: 'Threaded 45° elbow centre-to-end C for Class 2000, 3000 and 6000 (mm)',
          head: ['NPS', 'Class 2000 C', 'Class 3000 C', 'Class 6000 C'],
          rows: [
            ['1/2', '22', '25', '28'],
            ['3/4', '25', '28', '33'],
            ['1', '28', '33', '35'],
            ['1-1/4', '33', '35', '43'],
            ['1-1/2', '35', '43', '44'],
            ['2', '43', '44', '52'],
            ['2-1/2', '52', '52', '64'],
            ['3', '64', '64', '79'],
            ['4', '79', '79', '79'],
          ],
        },
      },
      {
        h2: 'Laying Out an Offset',
        paragraphs: [
          SRC,
          'When you draw an offset with two 45° elbows, take C at each elbow plus the thread engagement into the nipple between them. At NPS 2-1/2 and above, Class 2000 and Class 3000 share the same C, and at NPS 4 all three classes do, so a change of class there does not move the offset. The [90° elbow](/forged-fittings/90-degree-elbow/) page compares Class 3000 and 6000 wall thickness.',
        ],
      },
      {
        h2: '45° Elbow RFQ Checklist',
        bullets: [
          'NPS and class (2000, 3000 or 6000).',
          'Ends: female NPT to ASME B1.20.1 unless the drawing names another end.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/street-elbow': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'One Male End Saves a Nipple',
        paragraphs: [
          'A street elbow is a 90° elbow with a female NPT thread at one end and a male NPT thread at the other. The male end screws straight into a fitting or valve, so the short nipple a standard elbow would need is left out, which saves one joint and some length in a tight corner. The Wermac B16.11 tables list threaded street elbows from NPS 1/2 to 2 in Class 3000 and Class 6000.',
        ],
      },
      {
        h2: 'Street Elbow Dimensions, ASME B16.11 (mm)',
        paragraphs: [
          'A is the centre to the female end and C the centre to the male end.',
        ],
        table: {
          caption: 'Threaded street elbow centre to female end A and centre to male end C, Class 3000 and Class 6000 (mm)',
          head: ['NPS', 'Class 3000 A', 'Class 3000 C', 'Class 6000 A', 'Class 6000 C'],
          rows: [
            ['1/2', '28', '41', '35', '48'],
            ['3/4', '35', '48', '44', '57'],
            ['1', '44', '57', '51', '66'],
            ['1-1/4', '51', '66', '54', '71'],
            ['1-1/2', '54', '71', '64', '84'],
            ['2', '64', '84', '83', '105'],
          ],
        },
      },
      {
        h2: 'Reading the Table',
        paragraphs: [
          SRC,
          'In Class 3000 the male side is 13 mm longer than the female side up to NPS 1, rising to 20 mm at NPS 2. Each Class 6000 street elbow from NPS 1/2 to 1-1/2 has the same A and C as the Class 3000 one size larger, so the heavier class takes up a size more space. The published minimum male thread length (14 mm at NPS 1/2, 22 mm at NPS 2) is the same figure given for the thread of a [hex plug](/forged-fittings/hex-plug/) of the same size.',
          'Wermac also gives a second minimum wall, G2, which it defines as the wall thickness before threading.',
        ],
      },
      {
        h2: 'Street Elbow RFQ Checklist',
        bullets: [
          'NPS (1/2 to 2 in B16.11) and class: 3000 or 6000.',
          'Threads: NPT to ASME B1.20.1 on both ends unless stated otherwise.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/coupling': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'Full, Half and Reducing: Which Coupling You Need',
        paragraphs: [
          'A threaded forged coupling is a short sleeve with a female NPT thread. A [full coupling](/forged-fittings/full-coupling/) joins two pipes of the same size end to end. A [half coupling](/forged-fittings/half-coupling/) is threaded at one end and is usually welded to a pipe or vessel to make a threaded outlet. A [reducing coupling](/forged-fittings/reducing-coupling/) joins two different sizes. This page compares the two classes ASME B16.11 lists for couplings.',
        ],
      },
      {
        h2: 'Coupling Length and Outside Diameter by Class, ASME B16.11 (mm)',
        table: {
          caption: 'Threaded coupling length A (same in both classes) and outside diameter D for Class 3000 and Class 6000 (mm)',
          head: ['NPS', 'Length A', 'Class 3000 OD D', 'Class 6000 OD D'],
          rows: [
            ['1/2', '48', '28', '38'],
            ['3/4', '51', '35', '44'],
            ['1', '60', '44', '57'],
            ['1-1/4', '67', '57', '64'],
            ['1-1/2', '79', '64', '76'],
            ['2', '86', '76', '92'],
            ['2-1/2', '92', '92', '108'],
            ['3', '108', '108', '127'],
            ['4', '121', '140', '159'],
          ],
        },
      },
      {
        h2: 'Same Length, Thicker Sleeve',
        paragraphs: [
          SRC,
          'The length A does not change with class, so a Class 6000 coupling fits the same gap as a Class 3000 one. Only the outside diameter grows: from NPS 3/4 to 2-1/2, a Class 6000 coupling has the OD of the Class 3000 coupling one size larger. Check the outside diameter where couplings sit close to a wall, a support or another fitting.',
        ],
      },
      {
        h2: 'Coupling RFQ Checklist',
        bullets: [
          'Type: full, half or reducing, with the NPS of each end.',
          'Class: 3000 or 6000.',
          'Thread: NPT to ASME B1.20.1 unless your drawing names another.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ. EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/full-coupling': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'A Straight Joint Between Two Threaded Pipes',
        paragraphs: [
          'A full coupling is threaded female NPT from both ends, so two pipes of the same size screw in from opposite sides and meet in the middle. It is the simplest way to extend a threaded line or to join two lengths without a union. Because the pipes are fixed in place by the threads, a full coupling cannot be taken apart without turning one of the pipes; where a joint has to be opened later, a union is the usual choice.',
        ],
      },
      {
        h2: 'Class 6000 Full Coupling Dimensions, ASME B16.11 (mm)',
        paragraphs: [
          'A is the overall length and D the outside diameter. B is the minimum length of perfect thread at each end; the useful thread (B plus the threads with fully formed roots and flat crests) must not be less than J.',
        ],
        table: {
          caption: 'Threaded Class 6000 coupling length A, outside diameter D, minimum perfect thread B and useful thread J (mm)',
          head: ['NPS', 'Length A', 'OD D', 'Min perfect thread B', 'Useful thread J'],
          rows: [
            ['1/2', '48', '38', '10.9', '13.6'],
            ['3/4', '51', '44', '12.7', '13.9'],
            ['1', '60', '57', '14.7', '17.3'],
            ['1-1/4', '67', '64', '17', '18'],
            ['1-1/2', '79', '76', '17.8', '18.4'],
            ['2', '86', '92', '19', '19.2'],
            ['2-1/2', '92', '108', '23.6', '28.9'],
            ['3', '108', '127', '25.9', '30.5'],
            ['4', '121', '159', '27.7', '33'],
          ],
        },
      },
      {
        h2: 'Using the Thread Figures',
        paragraphs: [
          SRC + ' The Class 3000 coupling has the same length and threads with a smaller OD; see the [coupling](/forged-fittings/coupling/) page for both classes.',
          'Twice J is the minimum useful thread across both ends: at NPS 1/2 that is 27.2 mm of a 48 mm coupling. When you check a coupling on arrival, gauge both ends: a thread that is short at one end is not made good by the other.',
        ],
      },
      {
        h2: 'Full Coupling RFQ Checklist',
        bullets: [
          'NPS and class (3000 or 6000).',
          'Thread: NPT to ASME B1.20.1 on both ends unless stated otherwise.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/half-coupling': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'A Threaded Outlet Welded Onto the Run',
        paragraphs: [
          'A half coupling is threaded female NPT at one end only. The plain end is usually welded onto a pipe, a header or a vessel wall, over a hole cut in it, so that a gauge, thermowell, vent, drain or small branch can be screwed in. It is a simple threaded outlet where a full branch tee is not wanted.',
        ],
      },
      {
        h2: 'Half Coupling Thread and Outside Diameter, ASME B16.11 (mm)',
        paragraphs: [
          'Wermac publishes one table for threaded full and half couplings. It gives no separate length for a half coupling, so the length should be taken from your drawing or confirmed on the quotation. The outside diameter and thread figures are shown here.',
        ],
        table: {
          caption: 'Threaded coupling outside diameter D for Class 3000 and 6000, minimum perfect thread B and useful thread J (mm)',
          head: ['NPS', 'Class 3000 OD D', 'Class 6000 OD D', 'Min perfect thread B', 'Useful thread J'],
          rows: [
            ['1/2', '28', '38', '10.9', '13.6'],
            ['3/4', '35', '44', '12.7', '13.9'],
            ['1', '44', '57', '14.7', '17.3'],
            ['1-1/4', '57', '64', '17', '18'],
            ['1-1/2', '64', '76', '17.8', '18.4'],
            ['2', '76', '92', '19', '19.2'],
            ['2-1/2', '92', '108', '23.6', '28.9'],
            ['3', '108', '127', '25.9', '30.5'],
            ['4', '140', '159', '27.7', '33'],
          ],
        },
      },
      {
        h2: 'What the OD Means for the Weld',
        paragraphs: [
          SRC,
          'D is the footprint that sits on the run pipe. On a small run pipe a large half coupling sits on a tight curve, so check the run size against D before ordering. When the thread is opened often, a [hex plug](/forged-fittings/hex-plug/) closes the outlet when it is not in use.',
        ],
      },
      {
        h2: 'Half Coupling RFQ Checklist',
        bullets: [
          'NPS, class (3000 or 6000) and the length from your drawing.',
          'Thread: NPT to ASME B1.20.1; state the weld end preparation if one is needed.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Run pipe or vessel material, and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/reducing-coupling': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'Two Thread Sizes in One Sleeve',
        paragraphs: [
          'A reducing coupling joins a larger threaded pipe to a smaller one in a straight line. One end is threaded female NPT for the large size, the other for the small size. Compared with a [hex bushing](/forged-fittings/hex-bushing/) screwed into a full coupling, it makes the change with one part and one fewer threaded joint.',
        ],
      },
      {
        h2: 'Thread Length at Each End (mm)',
        paragraphs: [
          'The Wermac B16.11 tables used on this site give no dimensions for reducing couplings, so the length and outside diameter are confirmed on the quotation against your drawing. What can be stated is the thread: the minimum perfect thread length B for a given NPS is the same on every B16.11 threaded fitting Wermac lists (elbows, tees, crosses and couplings). The table pairs each size with the size one step smaller.',
        ],
        table: {
          caption: 'Minimum perfect thread length B at the large and small end of a one-step reducing coupling, from the B16.11 threaded fitting tables (mm)',
          head: ['Large end NPS', 'Small end NPS', 'B at large end', 'B at small end'],
          rows: [
            ['3/4', '1/2', '12.7', '10.9'],
            ['1', '3/4', '14.7', '12.7'],
            ['1-1/4', '1', '17', '14.7'],
            ['1-1/2', '1-1/4', '17.8', '17'],
            ['2', '1-1/2', '19', '17.8'],
            ['2-1/2', '2', '23.6', '19'],
            ['3', '2-1/2', '25.9', '23.6'],
            ['4', '3', '27.7', '25.9'],
          ],
        },
      },
      {
        h2: 'Before You Order',
        paragraphs: [
          'Thread values as published by Wermac from ASME B16.11; confirm them against the edition named on your order. Reducing couplings are not limited to one step: state both sizes, for example 2 × 1, on the RFQ. Send the drawing if it fixes the length or the outside diameter. For same-size joints see the [full coupling](/forged-fittings/full-coupling/).',
        ],
      },
      {
        h2: 'Reducing Coupling RFQ Checklist',
        bullets: [
          'Large and small end NPS, class, and the length if your drawing fixes it.',
          'Thread: NPT to ASME B1.20.1 on both ends unless stated otherwise.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/bushing': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'A Bushing Is a Hex Plug With a Hole Through It',
        paragraphs: [
          'A threaded bushing has a male NPT thread outside and a smaller female NPT thread inside. It screws into a fitting to reduce the outlet to a smaller pipe. The hex head type in ASME B16.11 shares much with the [hex plug](/forged-fittings/hex-plug/): at each NPS in the Wermac tables, the minimum male thread length and the nominal size across flats are the same for both parts. Only the height of the hexagon differs.',
        ],
      },
      {
        h2: 'Hex Bushing vs Hex Plug, ASME B16.11 (mm)',
        table: {
          caption: 'Minimum male thread length, nominal across flats and minimum hex height for hex head bushings and hex plugs (mm)',
          head: ['NPS (male end)', 'Min thread length (both)', 'Across flats (both)', 'Bushing hex height C', 'Plug hex height J'],
          rows: [
            ['1/2', '14', '22', '5', '8'],
            ['3/4', '16', '27', '6', '10'],
            ['1', '19', '35', '6', '10'],
            ['1-1/4', '21', '44.5', '7', '14'],
            ['1-1/2', '21', '51', '8', '16'],
            ['2', '22', '63.5', '9', '18'],
            ['2-1/2', '27', '76', '10', '19'],
            ['3', '28', '89', '10', '21'],
            ['4', '32', '117.5', '13', '25'],
          ],
        },
      },
      {
        h2: 'Why the Lower Hexagon Matters',
        paragraphs: [
          SRC,
          'The same spanner fits a bushing and a plug of the same size, but the bushing hexagon is roughly half as tall, so there is less flat for the spanner to bite on. Use a spanner that fits the flats closely. A cautionary note on the Wermac bushing page says that hex head bushings of one-size reduction should not be used where they might be subject to harmful loads and forces other than internal pressure; the [reducing bushing](/forged-fittings/reducing-bushing/) page lists those size pairs.',
        ],
      },
      {
        h2: 'Bushing RFQ Checklist',
        bullets: [
          'Male end NPS and female end NPS, and the head type your drawing names.',
          'Thread: NPT to ASME B1.20.1 both inside and outside unless stated otherwise.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/hex-bushing': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'Hex Head Bushing at a Glance',
        paragraphs: [
          'A hex bushing is screwed into a female outlet by its hexagon head and reduces it to a smaller female thread. It is the quick way to fit a gauge, a small valve or a smaller pipe to a larger fitting already in the line.',
        ],
      },
      {
        h2: 'Hex Head Bushing Dimensions, ASME B16.11 (mm)',
        paragraphs: [
          'E is the minimum length of the male thread, C the minimum height of the hexagon and F its nominal size across flats. The NPS is read here as the size of the male end.',
        ],
        table: {
          caption: 'Hex head bushing minimum length E, minimum hex height C and nominal across flats F (mm)',
          head: ['NPS', 'Min length E', 'Min hex height C', 'Nominal across flats F'],
          rows: [
            ['1/2', '14', '5', '22'],
            ['3/4', '16', '6', '27'],
            ['1', '19', '6', '35'],
            ['1-1/4', '21', '7', '44.5'],
            ['1-1/2', '21', '8', '51'],
            ['2', '22', '9', '63.5'],
            ['2-1/2', '27', '10', '76'],
            ['3', '28', '10', '89'],
            ['4', '32', '13', '117.5'],
          ],
        },
      },
      {
        h2: 'Limits to Know',
        paragraphs: [
          SRC,
          'The Wermac bushing page carries this cautionary note: "Hex head bushings of one-size reduction should not be used in services where they might be subject to harmful loads and forces other than internal pressures." A one-step bushing has little metal between its outer and inner threads. Where the joint will see vibration or the weight of a hanging valve, a [reducing coupling](/forged-fittings/reducing-coupling/) or a larger reduction is the safer choice. The [bushing](/forged-fittings/bushing/) page compares the bushing hexagon with that of a hex plug.',
        ],
      },
      {
        h2: 'Checking Hex Bushings When They Arrive',
        paragraphs: [
          'Three quick checks catch most problems. Measure the hexagon height with a vernier: it should not be under C, which is only 6 mm at NPS 1 and 13 mm at NPS 4, so a worn or short head is easy to miss by eye. Fit a ring gauge or a mating fitting on the male thread and a plug gauge in the female thread, since both threads carry the joint. Then check that the heat number on the 3.1 certificate matches the lot you received before the bushings go to stores.',
        ],
      },
      {
        h2: 'Hex Bushing RFQ Checklist',
        bullets: [
          'Male and female NPS, for example 1 × 1/2.',
          'Thread: NPT to ASME B1.20.1 unless your drawing names another.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/reducing-bushing': {
    updated: '2026-12-04',
    sections: [
      {
        h2: 'Choosing the Reduction',
        paragraphs: [
          'A reducing bushing steps a female outlet down to a smaller thread. The question that matters most is how big the step is. A cautionary note on the Wermac B16.11 bushing page warns that hex head bushings of one-size reduction should not be used in services where they might be subject to harmful loads and forces other than internal pressures.',
        ],
      },
      {
        h2: 'One-Size Reductions and Their Male Thread (mm)',
        paragraphs: [
          'The page does not define one-size reduction. Read as one step down the size list, the pairs are these, with the minimum male thread length E of a hex head bushing at the male size.',
        ],
        table: {
          caption: 'One-step reducing bushing size pairs with the minimum male thread length E at the male end (mm)',
          head: ['Male end NPS', 'Female end NPS (one size down)', 'Min male thread E'],
          rows: [
            ['3/4', '1/2', '16'],
            ['1', '3/4', '19'],
            ['1-1/4', '1', '21'],
            ['1-1/2', '1-1/4', '21'],
            ['2', '1-1/2', '22'],
            ['2-1/2', '2', '27'],
            ['3', '2-1/2', '28'],
            ['4', '3', '32'],
          ],
        },
      },
      {
        h2: 'What to Use Instead Under Load',
        paragraphs: [
          SRC,
          'Where a one-step change must carry bending from a valve, a hose or vibration, a [reducing coupling](/forged-fittings/reducing-coupling/) puts both threads in a full sleeve rather than one inside the other. Larger reductions, such as 1 × 1/2, leave more metal between the threads. Full dimensions of the hex head are on the [hex bushing](/forged-fittings/hex-bushing/) page.',
        ],
      },
      {
        h2: 'Reducing Bushing RFQ Checklist',
        bullets: [
          'Male and female NPS, and what screws into the bushing.',
          'Whether the joint carries loads other than pressure (vibration, a hanging valve).',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/equal-tee': {
    updated: '2026-12-05',
    sections: [
      {
        h2: 'What an Equal Tee Is, and the Three Numbers That Size It',
        paragraphs: [
          'An equal tee has three outlets of the same NPS: two on the run and one branch at 90°. In a threaded ASME B16.11 tee the size is fixed by three published figures: the centre-to-end A from the middle of the fitting to the end of each outlet, the band outside diameter D around each end, and the minimum body wall G. A fourth pair, B and J, is the minimum length of thread that a pipe must engage.',
          'The class number (2000, 3000 or 6000) does not change the thread. It changes how much metal surrounds it, so a higher class gives a longer and thicker tee at the same NPS. For a fourth outlet see the [forged cross](/forged-fittings/cross/), which shares these figures.',
        ],
      },
      {
        h2: 'Threaded Equal Tee Dimensions by Class, ASME B16.11 (mm)',
        paragraphs: [
          'Read one class across. Minimum thread lengths B and J are the same for every class, so they appear once in the last column.',
        ],
        table: {
          caption: 'Threaded equal tee: centre-to-end A, band OD D and minimum wall G for Class 2000, 3000 and 6000, with minimum thread length B / J (mm)',
          head: ['NPS', 'Cl 2000 A / D / G', 'Cl 3000 A / D / G', 'Cl 6000 A / D / G', 'Thread B / J'],
          rows: [
            ['1/2', '28 / 33 / 3.18', '33 / 38 / 4.09', '38 / 46 / 8.15', '10.9 / 13.6'],
            ['3/4', '33 / 38 / 3.18', '38 / 46 / 4.32', '44 / 56 / 8.53', '12.7 / 13.9'],
            ['1', '38 / 46 / 3.68', '44 / 56 / 4.98', '51 / 62 / 9.93', '14.7 / 17.3'],
            ['1-1/4', '44 / 56 / 3.89', '51 / 62 / 5.28', '60 / 75 / 10.59', '17.0 / 18.0'],
            ['1-1/2', '51 / 62 / 4.01', '60 / 75 / 5.56', '64 / 84 / 11.07', '17.8 / 18.4'],
            ['2', '60 / 75 / 4.27', '64 / 84 / 7.14', '83 / 102 / 12.09', '19.0 / 19.2'],
            ['2-1/2', '76 / 92 / 5.61', '83 / 102 / 7.65', '95 / 121 / 15.29', '23.6 / 28.9'],
            ['3', '86 / 109 / 5.99', '95 / 121 / 8.84', '106 / 146 / 16.64', '25.9 / 30.5'],
            ['4', '106 / 146 / 6.55', '114 / 152 / 11.18', '114 / 152 / 18.67', '27.7 / 33.0'],
          ],
        },
      },
      {
        h2: 'Using the Table on a Layout',
        paragraphs: [
          SRC,
          'Run length across the tee is 2 × A: a 1 inch Class 3000 tee is 88 mm end to end before pipe goes in. The pipe then enters each outlet by at least the thread length, so the gap between two pipe ends is shorter than 2 × A by that engagement on each side. The band OD D tells you the clearance you need beside the tee for insulation or a neighbouring line.',
          'If a line already holds a [90° elbow](/forged-fittings/90-degree-elbow/) of the same class, an equal tee of that class sits on the same centreline spacing. If the branch must be smaller than the run, order a [reducing tee](/forged-fittings/reducing-tee/) instead of an equal tee with a [bushing](/forged-fittings/bushing/) in the branch, which adds a joint.',
        ],
      },
      {
        h2: 'Equal Tee RFQ Checklist',
        bullets: [
          'NPS (one size for all three outlets) and the B16.11 class: 2000, 3000 or 6000 for threaded.',
          'End type: female NPT to ASME B1.20.1, or socket weld with the pipe schedule, or the end your drawing names.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity per size, line pressure and temperature, and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/reducing-tee': {
    updated: '2026-12-05',
    sections: [
      {
        h2: 'How a Reducing Tee Size Is Written',
        paragraphs: [
          'A reducing tee has a branch smaller than the run. Write the size in the order run × run × branch: 2 × 2 × 1 means a 2 inch run with a 1 inch branch. If the two run ends also differ, give all three in the order of your drawing, for example 2 × 1-1/2 × 1, and mark which end is which.',
          'Most small-bore reducing tees are socket weld. The socket for each end follows its own NPS, so the run sockets and the branch socket are sized from different rows of the table below. The class follows the pipe wall: Class 3000 socket weld suits Schedule 80 pipe and Class 6000 suits Schedule 160, as the [ASME B16.11 guide](/blog/asme-b16-11-forged-fittings-guide/) explains.',
        ],
      },
      {
        h2: 'Socket Weld Tee Socket and Body Dimensions, ASME B16.11 (mm)',
        paragraphs: [
          'B is the socket bore that the pipe slides into, J the minimum socket depth, A the distance from the centre of the tee to the bottom of the socket, and G the minimum body wall. Class 6000 is published here up to NPS 2.',
        ],
        table: {
          caption: 'Socket weld tee per outlet size: socket bore B (max–min), minimum socket depth J, centre to socket bottom A and minimum body wall G for Class 3000 and 6000 (mm)',
          head: ['NPS', 'Socket bore B', 'Socket depth J', 'Cl 3000 A / G', 'Cl 6000 A / G'],
          rows: [
            ['1/2', '21.95–21.70', '10', '15.5 / 3.75', '19.5 / 4.80'],
            ['3/4', '27.30–27.05', '13', '19.5 / 3.90', '22.5 / 5.55'],
            ['1', '34.05–33.80', '13', '22 / 4.55', '27 / 6.35'],
            ['1-1/4', '42.80–42.55', '13', '27 / 4.85', '32 / 6.35'],
            ['1-1/2', '48.90–48.65', '13', '32 / 5.10', '38 / 7.15'],
            ['2', '61.35–61.10', '16', '38 / 5.55', '41 / 8.75'],
            ['2-1/2', '74.20–73.80', '16', '41.5 / 7.00', '–'],
            ['3', '90.15–89.80', '16', '57.5 / 7.60', '–'],
            ['4', '115.80–115.45', '19', '66.5 / 8.55', '–'],
          ],
        },
      },
      {
        h2: 'Reading a Reducing Size From the Table',
        paragraphs: [
          SRC,
          'Take a 2 × 2 × 1 Class 3000 tee. Each run socket has the NPS 2 bore of 61.10 to 61.35 mm and at least 16 mm depth; the branch socket has the NPS 1 bore of 33.80 to 34.05 mm and at least 13 mm depth. The socket bore is only slightly larger than the pipe OD (60.33 mm and 33.40 mm in ASME B36.19M), which is what lets the fillet weld close the joint. Before welding, pull the pipe back about 1.6 mm from the socket bottom so the weld does not crack as it cools.',
          'The overall centre-to-end of a reducing tee is set by the maker for each size combination, so ask for it on the quotation if your spool drawing depends on it. For a branch from a large header, a [socket weld outlet](/forged-fittings/sockolet/) on the run pipe is often the better choice than a reducing tee. For a threaded joint compare the [equal tee](/forged-fittings/equal-tee/) table.',
        ],
      },
      {
        h2: 'Reducing Tee RFQ Checklist',
        bullets: [
          'Size as run × run × branch (for example 2 × 2 × 1), the end type and the B16.11 class.',
          'Pipe schedule for each end: socket weld Class 3000 for Schedule 80, Class 6000 for Schedule 160.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity per size combination, design pressure and temperature, and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/union': {
    updated: '2026-12-05',
    sections: [
      {
        h2: 'Why a Union Instead of a Coupling',
        paragraphs: [
          'A union is a three-piece joint: two end pieces that go on the two pipes and a nut that draws them together. Undo the nut and the line comes apart without turning either pipe. A [coupling](/forged-fittings/coupling/) cannot do that, because unscrewing one end screws the other end in. So a union goes where a pump, a filter, a meter or a valve has to come out for service.',
          'Forged unions in small bores are made to MSS SP-83. That standard covers Class 3000 unions with threaded or socket weld ends, and it also publishes how much pressure the union may carry as the temperature rises.',
        ],
      },
      {
        h2: 'Class 3000 Union Working Pressure vs Temperature, MSS SP-83 (psi)',
        paragraphs: [
          'Non-shock working pressure for threaded-end Class 3000 unions, by grade. The °C column is the °F value converted. To get bar, multiply psi by 0.0689.',
        ],
        table: {
          caption: 'Non-shock working pressure of Class 3000 stainless unions with threaded ends, MSS SP-83, as published by Wermac (psi)',
          head: ['°F', '°C', 'F304', 'F316', 'F304L / F316L'],
          rows: [
            ['100', '38', '2915', '2915', '2430'],
            ['200', '93', '2430', '2510', '2050'],
            ['300', '149', '2140', '2265', '1835'],
            ['400', '204', '1905', '2080', '1670'],
            ['500', '260', '1770', '1935', '1545'],
            ['600', '316', '1680', '1830', '1460'],
            ['650', '343', '1650', '1800', '1420'],
            ['700', '371', '1630', '1750', '1390'],
            ['750', '399', '1610', '1710', '1360'],
            ['800', '427', '1595', '1680', '1330'],
            ['850', '454', '1575', '1645', '1300'],
            ['900', '482', '1555', '1595', '–'],
            ['950', '510', '1515', '1565', '–'],
            ['1000', '538', '1300', '1470', '–'],
          ],
        },
      },
      {
        h2: 'What the Pressure Table Tells a Buyer',
        paragraphs: [
          'Ratings as published by Wermac from MSS SP-83; confirm them against the edition named on your order.',
          'The low-carbon grades carry less. At 100 °F an F304L or F316L union is rated 2430 psi against 2915 psi for F304 or F316, because the L grades have a lower specified strength. They are chosen where the union will be welded, since low carbon resists corrosion next to the weld.',
          'Above 850 °F the table gives no figure for the L grades, so do not use them there. Every grade loses rating as it heats: F316 falls from 2915 psi at 100 °F to 1830 psi at 600 °F. Check your design point against the right column before you fix the grade. For a union with different end sizes see the [reducing union](/forged-fittings/reducing-union/).',
        ],
      },
      {
        h2: 'Union RFQ Checklist',
        bullets: [
          'NPS, Class 3000 to MSS SP-83, and the ends: female NPT to ASME B1.20.1, or socket weld with the pipe schedule.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Design pressure and temperature, so the rating can be checked against the table above.',
          'Quantity per size and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/weldolet': {
    updated: '2026-12-05',
    sections: [
      {
        h2: 'Weldolet or Welding Outlet: a Butt-Weld Branch on the Run Pipe',
        paragraphs: [
          'Weldolet® is a registered name of Bonney Forge; the generic name is welding outlet. It is a forged branch fitting that sits on a hole cut in the run pipe. Its base is shaped to the curve of the run and welded to it, and the top is bevelled to take a butt weld to the branch pipe. The design is covered by MSS SP-97, and the fitting carries its own reinforcement, so no separate pad is needed around the branch.',
          'Use it where the branch is too small for a full tee on a large header, or where a butt-welded branch is required. For a socket weld branch see the [socket weld outlet](/forged-fittings/sockolet/), and for a threaded one the [threaded outlet](/forged-fittings/threadolet/).',
        ],
      },
      {
        h2: 'Welding Outlet Height A, Size on Size, Standard Weight (mm)',
        paragraphs: [
          'A is the height of the fitting from its base to the branch weld end. The values below are for standard weight, size-on-size fittings, as published by Wermac from Bonney Forge data.',
        ],
        table: {
          caption: 'Weldolet (welding outlet) height A, standard weight, size on size, by branch NPS (mm)',
          head: ['Branch NPS', 'Height A', 'Branch NPS', 'Height A'],
          rows: [
            ['1/2', '19.05', '5', '57.15'],
            ['3/4', '22.23', '6', '60.30'],
            ['1', '26.99', '8', '69.85'],
            ['1-1/4', '31.75', '10', '77.79'],
            ['1-1/2', '33.34', '12', '85.73'],
            ['2', '38.10', '14', '88.90'],
            ['2-1/2', '41.28', '16', '93.66'],
            ['3', '44.45', '18', '103.19'],
            ['3-1/2', '50.80', '20', '117.48'],
            ['4', '50.80', '24', '136.53'],
          ],
        },
      },
      {
        h2: 'Branch Height on the Drawing, and the Root Gap',
        paragraphs: [
          'The fitting is raised off the run pipe before welding, using spacers such as welding rods, so the gap between the run and the base is even all round. That gap is the root gap X. The height of the branch weld end above the run centreline is then L = run pipe centreline to outside + X + A. Put that L on the isometric, not A alone.',
          'Example: a 2 inch size-on-size standard weight outlet has A = 38.10 mm. On a run pipe whose outside surface sits 30.2 mm above its centreline (NPS 2, 60.33 mm OD), with a 1.6 mm gap, the branch end sits at about 30.2 + 1.6 + 38.1 = 69.9 mm. Heights for reducing combinations differ, so ask for them on the quotation.',
        ],
      },
      {
        h2: 'Name Both Schedules When They Differ',
        paragraphs: [
          'When the run and branch have the same schedule, the outlet is named by branch size and schedule: a 16 inch standard weight header with a 6 inch standard weight branch takes a 6 inch standard weight fitting. When they differ, give both, for example 16 inch extra strong × 6 inch standard weight, because the run wall sets the reinforcement and the branch end must match the branch pipe wall.',
          'Do not treat Schedule 40 as the same as standard weight above NPS 10, or Schedule 80 as extra strong above NPS 8: in those sizes the scheduled pipe is heavier. Check walls on the [pipe schedule chart](/pipe-schedule-chart/).',
        ],
      },
      {
        h2: 'Welding Outlet RFQ Checklist',
        bullets: [
          'Run NPS and schedule × branch NPS and schedule (for example 16 XS × 6 STD).',
          'Standard: MSS SP-97, and the branch bevel your welding procedure needs.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity per combination, design pressure and temperature, and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/sockolet': {
    updated: '2026-12-05',
    sections: [
      {
        h2: 'Sockolet or Socket Weld Outlet: a Small Branch With a Socket',
        paragraphs: [
          'Sockolet® is a registered name of Bonney Forge; the generic name is socket weld outlet. Like a [welding outlet](/forged-fittings/weldolet/), it is welded on a hole in the run pipe, with a base shaped to the run. The difference is the top: a socket that takes the branch pipe and a fillet weld, sized to ASME B16.11, with the fitting design to MSS SP-97.',
          'It is the usual way to take a small vent, drain or instrument branch off a larger header, where a [reducing tee](/forged-fittings/reducing-tee/) would mean cutting the header and adding two butt welds. For a screwed branch use the [threaded outlet](/forged-fittings/threadolet/).',
        ],
      },
      {
        h2: 'Socket Weld Outlet Height A, Class 3000, Size on Size (mm)',
        paragraphs: [
          'A is the height of the fitting from its base to the top of the socket, as published by Wermac from Bonney Forge data. The socket itself, bore and depth, follows ASME B16.11 for the branch NPS.',
        ],
        table: {
          caption: 'Sockolet (socket weld outlet) Class 3000 height A by branch NPS, size on size (mm)',
          head: ['Branch NPS', 'Height A', 'Branch NPS', 'Height A'],
          rows: [
            ['1/2', '25.40', '2-1/2', '39.68'],
            ['3/4', '26.98', '3', '44.45'],
            ['1', '33.33', '3-1/2', '42.86'],
            ['1-1/4', '33.33', '4', '47.62'],
            ['1-1/2', '34.92', '5', '61.91'],
            ['2', '38.10', '6', '68.26'],
          ],
        },
      },
      {
        h2: 'Pull the Pipe Back Before You Weld',
        paragraphs: [
          'When the branch pipe goes into the socket, it should not touch the bottom. The published bottoming clearance is at least 1/16 inch (1.6 mm). It lowers the stress at the root of the fillet weld as the weld metal cools and leaves room for the pipe and fitting to expand differently. Mark the pipe at full insertion, then withdraw it by the clearance before tacking.',
          'Socket weld outlets are made in Class 3000 and 6000 (and 9000). Match the class to the branch pipe wall in the same way as other B16.11 socket weld fittings: Class 3000 with Schedule 80, Class 6000 with Schedule 160. The [ASME B16.11 guide](/blog/asme-b16-11-forged-fittings-guide/) has the full class table.',
        ],
      },
      {
        h2: 'Socket Weld Outlet RFQ Checklist',
        bullets: [
          'Run NPS and schedule × branch NPS, and the class: 3000 or 6000.',
          'Standard: MSS SP-97, with sockets to ASME B16.11.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity per combination and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
  'forged-fittings/pipe-cap': {
    updated: '2026-12-05',
    sections: [
      {
        h2: 'Cap or Plug: Which End Closure You Need',
        paragraphs: [
          'A forged cap closes a pipe end from the outside: it screws onto a male-threaded pipe end, or the pipe slides into its socket and is fillet welded. A [plug](/forged-fittings/hex-plug/) closes from the inside, screwing into a female thread in a fitting. So the choice is set by what you are closing: a bare pipe end takes a cap, an open fitting outlet takes a plug.',
          'ASME B16.11 publishes caps in Class 3000 and 6000 for both threaded and socket weld ends. A welded cap is permanent; a threaded cap can come off, which suits a line that will be extended later.',
        ],
      },
      {
        h2: 'Threaded Cap Dimensions, ASME B16.11 (mm)',
        paragraphs: [
          'A is the overall length, D the outside diameter and G the minimum wall of the closed end. The Class 3000 D values for NPS 1/2 and 3/4 are left out, because the published figures do not follow the rest of the series.',
        ],
        table: {
          caption: 'Threaded pipe cap length A, outside diameter D and minimum end wall G, Class 3000 and 6000 (mm)',
          head: ['NPS', 'Cl 3000 A / D / G', 'Cl 6000 A / D / G'],
          rows: [
            ['1/2', '32 / – / 6.4', '33 / 38 / 7.9'],
            ['3/4', '37 / – / 6.4', '38 / 44 / 7.9'],
            ['1', '41 / 44 / 9.7', '43 / 57 / 11.2'],
            ['1-1/4', '44 / 57 / 9.7', '46 / 64 / 11.2'],
            ['1-1/2', '44 / 64 / 11.2', '48 / 76 / 12.7'],
            ['2', '48 / 76 / 12.7', '51 / 92 / 15.7'],
            ['2-1/2', '60 / 92 / 15.7', '64 / 108 / 19.0'],
            ['3', '65 / 108 / 19.0', '68 / 127 / 22.4'],
            ['4', '68 / 140 / 22.4', '75 / 159 / 28.4'],
          ],
        },
      },
      {
        h2: 'Socket Weld Cap Dimensions, ASME B16.11 (mm)',
        paragraphs: [
          'J is the minimum socket depth, Q the cap length and R the cap diameter. Class 6000 is published up to NPS 2.',
        ],
        table: {
          caption: 'Socket weld pipe cap: minimum socket depth J, length Q and diameter R, Class 3000 and 6000 (mm)',
          head: ['NPS', 'Socket depth J', 'Cl 3000 Q / R', 'Cl 6000 Q / R'],
          rows: [
            ['1/2', '10', '19 / 32', '22 / 34'],
            ['3/4', '13', '23 / 38', '26 / 41'],
            ['1', '13', '26 / 45', '28 / 50'],
            ['1-1/4', '13', '28 / 55', '30 / 58'],
            ['1-1/2', '13', '30 / 65', '32 / 66.5'],
            ['2', '16', '36 / 75', '38 / 85'],
            ['2-1/2', '16', '38 / 92', '–'],
            ['3', '16', '42 / 110', '–'],
            ['4', '19', '48 / 140', '–'],
          ],
        },
      },
      {
        h2: 'Notes for the Drawing',
        paragraphs: [
          SRC,
          'The minimum thread length inside a threaded cap is the same as for other B16.11 threaded fittings of that NPS, for example 14.7 mm at NPS 1. A socket weld cap is shorter than a threaded one at the same size (26 mm against 41 mm at NPS 1, Class 3000), which can matter on a stub that has little room. As with every socket weld, leave about 1.6 mm between the pipe end and the socket bottom before welding. To join two pipes rather than close one, see the [coupling](/forged-fittings/coupling/).',
        ],
      },
      {
        h2: 'Pipe Cap RFQ Checklist',
        bullets: [
          'NPS, end type (female NPT to ASME B1.20.1, or socket weld) and the class: 3000 or 6000.',
          'For socket weld, the pipe schedule: Class 3000 for Schedule 80, Class 6000 for Schedule 160.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L; other grades: ask in your RFQ.',
          'Quantity per size and the EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA_F,
      },
    ],
  },
};
