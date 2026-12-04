// Page-specific guides for forged-fitting pages, merged into FITTING_GUIDES and rendered by ProductPage.
// Each page's FAQs live in its FAQs field in products.json so the FAQPage schema matches the page.
// Plug dimensions: Wermac, "Dimensions of Hex head, Square head and Round head Plugs, NPS 1/2 to NPS 4, ASME B16.11"
// (https://www.wermac.org/fittings/dim_thd_plugs.html, opened 2026-12-04, values in mm). Head-type names:
// projectmaterials.com "What Is a Pipe Plug?" (opened 2026-12-04). Pipe ODs: ASME B36.19M, as on /pipe-schedule-chart/.
// Elbows, street elbows, tees/crosses, couplings and hex bushings: Wermac dim_thd_elbows.html, dim_thd_street_elbows.html,
// dim_thd_tees.html, dim_thd_couplings.html, dim_thd_bushings.html (opened 2026-12-04, values in mm).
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
          'The two are not interchangeable, so check which standard the drawing or data sheet names before you send the enquiry. This page covers the B16.11 round head plug. If your line calls for MSS SP-95, put that on the RFQ and send the drawing.',
        ],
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
    updated: '2026-12-04',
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
          'For a 45° change of direction see the [45° elbow](/forged-fittings/45-degree-elbow/); where one end should be male, the [street elbow](/forged-fittings/street-elbow/) saves a nipple.',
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
    updated: '2026-12-04',
    sections: [
      {
        h2: 'Where a 45° Elbow Earns Its Place',
        paragraphs: [
          'A 45° elbow turns the line through half a right angle. Two of them in series make an offset that gets a run past an obstacle with a gentler change of flow direction than a pair of 90° turns. In threaded ASME B16.11 form both ends are female NPT.',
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
};
