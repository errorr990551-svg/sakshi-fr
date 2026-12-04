// Page-specific guides for forged-fitting pages, merged into FITTING_GUIDES and rendered by ProductPage.
// Each page's FAQs live in its FAQs field in products.json so the FAQPage schema matches the page.
// Plug dimensions: Wermac, "Dimensions of Hex head, Square head and Round head Plugs, NPS 1/2 to NPS 4, ASME B16.11"
// (https://www.wermac.org/fittings/dim_thd_plugs.html, opened 2026-12-04, values in mm). Head-type names:
// projectmaterials.com "What Is a Pipe Plug?" (opened 2026-12-04). Pipe ODs: ASME B36.19M, as on /pipe-schedule-chart/.
// The square-head NPS 4 row is left out: its published width (65 mm) does not follow the rest of the series.

const CTA = { label: 'Request a plug quotation', href: '/contact-us/' };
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
};
