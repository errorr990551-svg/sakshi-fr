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

// Batch 2026-12-19 (Phase 3 batch 1): Wermac dim_thd_couplings.html re-opened 2026-12-19; Engineering ToolBox
// threaded-socket-welded-fittings-d_33 (class vs schedule), ASME's B16.11-2021 contents PDF (table and figure titles,
// issue date, next edition) and projectmaterials 'What is a coupling?' (half coupling uses), all opened 2026-12-19.
// Batch 2026-12-20 (Phase 3 batch 2): MSS press releases for SP-83-2025 (10 Mar 2025) and SP-97-2025 (19 Mar 2025),
// USA Industries bleed ring data sheet DS-BR-001, Engineering ToolBox d_33 and ASME's B16.11-2021 contents PDF, all
// opened 2026-12-19/20; Wermac bleed ring page saved 2026-12-11. Bleed ring Class 150 ODs checked against the
// B16.5 bolt circles and holes in chartGuides.js. psi x 0.0689 = bar; inches = mm / 25.4.
const CTA = { label: 'Request a plug quotation', href: '/contact-us/' };
const CTA_F = { label: 'Request a fitting quotation', href: '/contact-us/' };
const SRC = 'Dimensions as published by Wermac from ASME B16.11; confirm them against the edition named on your order.';

export const FORGED_GUIDES = {
  'forged-fittings/bull-plug': {
    "updated": "2026-12-19",
    "sections": [
      {
        "h2": "Which Fitting Does \"Bull Plug\" Mean on Your Drawing?",
        "paragraphs": [
          "The name is used for two different parts. In threaded small-bore piping it usually means the round head plug of ASME B16.11: a solid forged plug with a male NPT thread and a plain round head with no wrench flats. In larger lines it can mean a bull plug to MSS SP-95, a separate standard that covers swaged nipples and bull plugs.",
          "The two are not interchangeable, so check which standard the drawing or data sheet names before you send the enquiry. The table below sets out the types buyers ask for; the dimensions further down are for the B16.11 round head plug."
        ]
      },
      {
        "h2": "Bull Plug Types: Round, Hex, Hollow and Threaded",
        "paragraphs": [
          "Four closures are sold under this name or next to it. They differ in whether the body is solid or hollow, how the open end meets the line, and which standard governs them. MSS SP-95 covers swage nipples and bull plugs from NPS 1/8 to 12."
        ],
        "table": {
          "caption": "Bull plug and threaded plug types compared",
          "head": ["Type", "Body", "End to the line", "Standard", "Use it for"],
          "rows": [
            ["Round head (bull) plug", "Solid", "Male NPT thread", "ASME B16.11", "A threaded small-bore end meant to stay closed"],
            ["Hex head plug", "Solid", "Male NPT, hex for a spanner", "ASME B16.11", "A port opened often; see the [hex plug](/forged-fittings/hex-plug/)"],
            ["Hollow bull plug, bevel end", "Hollow", "Bevel, butt-welded to the pipe", "MSS SP-95", "Welded closure of a pipe end"],
            [
              "Hollow bull plug, threaded and tapped",
              "Hollow, head drilled and threaded",
              "Male thread; tapped hole for a gauge, vent or drain",
              "MSS SP-95",
              "A closure that also carries an instrument or drain connection"
            ]
          ]
        }
      },
      {
        "h2": "Round Head (Bull) Plug Dimensions, ASME B16.11 (mm)",
        "paragraphs": [
          "Two numbers define the part: the overall length A and the head diameter D. Compare D with the outside diameter of the pipe of the same size and the reason for the shape is clear: the head is almost exactly pipe OD, so a fitted plug looks like a short closed stub of pipe."
        ],
        "table": {
          "caption": "Round head plug minimum length A and nominal head diameter D, with the pipe OD for the same NPS (mm)",
          "head": ["NPS", "Min length A", "Nominal head dia D", "Pipe OD (B36.19M)"],
          "rows": [
            ["1/2", "44", "21", "21.34"],
            ["3/4", "44", "27", "26.67"],
            ["1", "51", "33", "33.40"],
            ["1-1/4", "51", "43", "42.16"],
            ["1-1/2", "51", "48", "48.26"],
            ["2", "64", "60", "60.33"],
            ["2-1/2", "70", "73", "73.03"],
            ["3", "70", "89", "88.90"],
            ["4", "76", "114", "114.30"]
          ]
        }
      },
      {
        "h2": "What the Round Head Changes in Use",
        "paragraphs": [
          "Wermac publishes the A and D figures for the ASME B16.11 round head plug, and the pipe OD column follows ASME B36.19M. Where the B16.11 edition on your purchase order differs, that edition governs.",
          "With no hex or square on the head there is nothing for a spanner to grip. That suits a closure that is meant to stay put, such as the end of a header or a drain stub, rather than a port opened at every shutdown. For a port that is opened often, a [hex plug](/forged-fittings/hex-plug/) is easier to remove without damage. The [round head plug](/forged-fittings/round-head-plug/) page compares all three head types side by side."
        ]
      },
      {
        "h2": "Bull Plug, Hex Plug or Cap: a Quick Decision",
        "paragraphs": ["Start from two questions: is the opening you are closing male or female, and how often will someone open it?"],
        "bullets": [
          "Female outlet that stays closed for years: a round head (bull) plug.",
          "Female outlet that is opened to drain, vent or inspect: a [hex plug](/forged-fittings/hex-plug/), which takes a spanner.",
          "Male thread on the pipe itself: a [pipe cap](/forged-fittings/pipe-cap/) screws over it, which no plug can do.",
          "A pipe end to be closed by welding, or a closure that must carry a gauge: a hollow MSS SP-95 bull plug, bevelled or tapped."
        ]
      },
      {
        "h2": "Worked Example: One Line of a Bull Plug RFQ",
        "paragraphs": [
          "A complete line for a common case reads: \"Round head plug to ASME B16.11, NPS 1, thread NPT per ASME B1.20.1, material ASTM A182 F316L, 24 nos, EN 10204 3.1 certificate.\" Against the table, each plug should be at least 51 mm long, with a head close to 33 mm across.",
          "For an SP-95 plug the line changes: give the pipe schedule, say whether the open end is bevelled or threaded, give the tapping size if the head is drilled, and attach the drawing."
        ],
        "cta": {
          "label": "Request a plug quotation",
          "href": "/contact-us/"
        }
      },
      {
        "h2": "Checks When Bull Plugs Arrive",
        "bullets": [
          "Length: measure a sample from each size; none should be shorter than the minimum A.",
          "Head: round with no flats, and its diameter close to the pipe OD in the table.",
          "Thread: check each size with an NPT ring gauge, and look for dents or burrs on the crests.",
          "Certificate: it names the grade ordered, for example F316L and not plain F316.",
          "SP-95 plugs: the end preparation and any tapped hole match the drawing."
        ]
      },
      {
        "h2": "Common Bull Plug Ordering Mistakes",
        "bullets": [
          "Writing only \"bull plug\" when the drawing means a hollow SP-95 part, or the other way round.",
          "Choosing a round head for a drain that operators open often; they end up gripping the head with a pipe wrench.",
          "Ordering by the measured head: a head of about 33 mm marks an NPS 1 plug, not a 33 mm size.",
          "Putting an F304 plug into an F316L line whose grade was chosen for corrosion resistance."
        ]
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_thd_plugs.html",
      "https://webstore.ansi.org/standards/mss/msssp952024",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"
    ]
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
    "updated": "2026-12-19",
    "sections": [
      {
        "h2": "Where a Square Head Plug Is the Right Choice",
        "paragraphs": [
          "A square head plug has a raised square on top of a male NPT thread. The square is small across its flats, so the plug suits a port where there is little room beside the fitting, and it can be turned with a square socket or a pipe wrench. Many older utility and process systems were built with square-head plugs, and like-for-like replacement keeps the same tools in use."
        ]
      },
      {
        "h2": "Square Head Plug Dimensions, ASME B16.11 (mm)",
        "paragraphs": ["E is the minimum thread length, C the minimum height of the square and B the minimum width across its flats."],
        "table": {
          "caption": "Square head plug minimum thread length E, square height C and width across flats B (mm)",
          "head": ["NPS", "Min length E", "Min square height C", "Min width across flats B"],
          "rows": [
            ["1/2", "14", "10", "14"],
            ["3/4", "16", "11", "16"],
            ["1", "19", "13", "21"],
            ["1-1/4", "21", "14", "24"],
            ["1-1/2", "21", "16", "28"],
            ["2", "22", "18", "32"],
            ["2-1/2", "27", "19", "36"],
            ["3", "28", "21", "41"]
          ]
        }
      },
      {
        "h2": "Same Thread Length as a Hex Plug",
        "paragraphs": [
          "E, C and B are minimums from Wermac's table for ASME B16.11 square head plugs; treat the edition on your order as the final word. There is no NPS 4 row, because the width printed for that size breaks the pattern of the smaller ones; check it in the standard.",
          "The minimum thread length E is the same for square and [hex plugs](/forged-fittings/hex-plug/) at every size in the table, so a change of head type does not change how deep the plug engages the fitting. What changes is the tool and the space around the head. The [round head plug](/forged-fittings/round-head-plug/) page compares all three heads."
        ]
      },
      {
        "h2": "Square Head or Hex Head: How to Decide",
        "paragraphs": [
          "At NPS 1 the square is at least 21 mm across its flats; a hex plug of the same size measures 35 mm across flats. That gap is the main reason to choose a square head."
        ],
        "bullets": [
          "Little room beside the port, for example next to a valve body: square head.",
          "A plant that already runs square-head plugs and square sockets: square head, so tools and spares stay the same.",
          "A port opened often by different crews: [hex plug](/forged-fittings/hex-plug/), which suits a standard open-end spanner.",
          "A closure that should not be opened casually: [round head plug](/forged-fittings/round-head-plug/), which has no flats at all."
        ]
      },
      {
        "h2": "Worked RFQ Line: Square Head Plug",
        "paragraphs": [
          "Example: \"Square head plug, NPS 3/4, ASME B16.11, NPT male (ASME B1.20.1), A182 F304L, qty 60, certificate EN 10204 3.1.\" For NPS 3/4 the table gives a thread of at least 16 mm and a square at least 11 mm high and 16 mm across.",
          "If the plugs replace existing ones, say so and name the fitting or port each one closes, so the head and thread can be matched to what is already in the plant."
        ],
        "cta": {
          "label": "Request a plug quotation",
          "href": "/contact-us/"
        }
      },
      {
        "h2": "Receiving Checks for Square Head Plugs",
        "bullets": [
          "Across flats: callipers on the square should read at least B for the size.",
          "Square height: at least C.",
          "Thread: at least E of thread, checked with an NPT ring gauge.",
          "Corners: crisp enough for the socket to grip; rounded corners point to a damaged or undersize square."
        ]
      },
      {
        "h2": "Square Head Plug Mistakes to Avoid",
        "bullets": [
          "Assuming a square head plug engages less thread than a hex plug; at the sizes tabled, it does not.",
          "Ordering NPS 4 from this table instead of checking that size in the standard first.",
          "Turning the small square with an adjustable spanner, which rounds its corners."
        ]
      }
    ],
    "sources": ["https://www.wermac.org/fittings/dim_thd_plugs.html", "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"]
  },
  'forged-fittings/hex-plug': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "Why Hex Plugs Are the Default Choice",
        "paragraphs": [
          "A hex plug is a solid forged plug with a hexagon head and a male NPT thread. The hexagon takes an ordinary spanner or socket, so it can be tightened and removed without marking the plug, which is why it is the usual choice for vents, drains, test points and unused branch outlets that are opened during maintenance."
        ]
      },
      {
        "h2": "Hex Plug Dimensions, ASME B16.11 (mm)",
        "paragraphs": ["E is the minimum thread length, J the minimum height of the hexagon and F its nominal size across flats."],
        "table": {
          "caption": "Hex plug minimum thread length E, minimum hex height J and nominal across flats F (mm)",
          "head": ["NPS", "Min length E", "Min hex height J", "Nominal across flats F"],
          "rows": [
            ["1/2", "14", "8", "22"],
            ["3/4", "16", "10", "27"],
            ["1", "19", "10", "35"],
            ["1-1/4", "21", "14", "44.5"],
            ["1-1/2", "21", "16", "51"],
            ["2", "22", "18", "63.5"],
            ["2-1/2", "27", "19", "76"],
            ["3", "28", "21", "89"],
            ["4", "32", "25", "117.5"]
          ]
        }
      },
      {
        "h2": "Reading the Across-Flats Size",
        "paragraphs": [
          "E, J and F above are the figures Wermac publishes from ASME B16.11; if your purchase order names a different edition, that edition decides.",
          "F is a nominal size, so check the spanner you plan to use before ordering larger sizes: from NPS 2 up the hexagon is well over 60 mm across. Where space beside the port is tight, a [square head plug](/forged-fittings/square-head-plug/) is much more compact at the same NPS. For a closure that should not be opened, see the [bull plug](/forged-fittings/bull-plug/)."
        ]
      },
      {
        "h2": "Across Flats in Inches",
        "paragraphs": [
          "For crews with inch spanners: the inch column is F divided by 25.4 and rounded to two places. It is a conversion of the published millimetre value, not a separate figure from the standard."
        ],
        "table": {
          "caption": "Hex head plug across flats F: published millimetres and converted inches",
          "head": ["NPS", "F (mm)", "F (in), mm ÷ 25.4"],
          "rows": [
            ["1/2", "22", "0.87"],
            ["3/4", "27", "1.06"],
            ["1", "35", "1.38"],
            ["1-1/4", "44.5", "1.75"],
            ["1-1/2", "51", "2.01"],
            ["2", "63.5", "2.50"],
            ["2-1/2", "76", "2.99"],
            ["3", "89", "3.50"],
            ["4", "117.5", "4.63"]
          ]
        }
      },
      {
        "h2": "Where a Hex Plug Goes",
        "paragraphs": [
          "It closes any female NPT outlet of its own NPS. On this site those are the threaded [coupling](/forged-fittings/coupling/), [half coupling](/forged-fittings/half-coupling/), [equal tee](/forged-fittings/equal-tee/), [cross](/forged-fittings/cross/) and [threaded boss](/forged-fittings/threaded-boss/), along with tapped ports on pumps, vessels and valve bodies."
        ]
      },
      {
        "h2": "Worked RFQ: NPS 3/4 Drain Plugs",
        "paragraphs": [
          "\"Hex head plug to ASME B16.11, NPS 3/4, F316L (ASTM A182), male NPT thread per ASME B1.20.1, 40 pcs, for the drain outlets of Class 3000 threaded tees; EN 10204 3.1 certificate.\" From the table, these plugs have a 27 mm hexagon, at least 10 mm of hex height and at least 16 mm of thread."
        ],
        "bullets": ["Spanner: 27 mm, or 1-1/16 in (26.99 mm); try one on the first plug.", "Thread: at least 16 mm long, checked with an NPT ring gauge."]
      },
      {
        "h2": "Checks When the Plugs Arrive",
        "bullets": [
          "Across flats measured with a caliper on a few plugs per lot, close to F.",
          "Hex height at least J and thread at least E for the NPS.",
          "Thread tried in an NPT ring gauge.",
          "Heat number on the certificate traceable to the lot."
        ]
      },
      {
        "h2": "Hex Plug Mistakes",
        "bullets": [
          "Ordering by spanner size; the outlet NPS decides the plug, and F follows from it.",
          "Leaving no spanner room beside a port for the larger sizes.",
          "An NPT plug in a BSP-tapped port on equipment; the threads look alike but do not seal together."
        ],
        "cta": {
          "label": "Request a plug quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": ["https://www.wermac.org/fittings/dim_thd_plugs.html", "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"]
  },
  'forged-fittings/cross': {
    "updated": "2026-12-19",
    "sections": [
      {
        "h2": "A Cross Is a Tee With a Fourth Outlet",
        "paragraphs": [
          "A threaded forged cross has four female NPT outlets at 90° to each other. In ASME B16.11 it is listed with the tee, and the published figures show why: at the same class and NPS, a cross, a tee and a [90° elbow](/forged-fittings/90-degree-elbow/) share the same centre-to-end dimension A and the same band outside diameter D. If a layout already works with a tee, a cross of the same class drops into the same centreline spacing."
        ]
      },
      {
        "h2": "Threaded Cross Centre-to-End A by Class, ASME B16.11 (mm)",
        "paragraphs": [
          "A is measured from the centre of the fitting to the end of each outlet. The last column doubles the Class 3000 figure to give the face-to-face length across two opposite outlets, which is the number a piping designer needs for a spool drawing."
        ],
        "table": {
          "caption": "Threaded tee and cross centre-to-end A for Class 2000, 3000 and 6000, with Class 3000 face-to-face (2 × A), in mm",
          "head": ["NPS", "Class 2000 A", "Class 3000 A", "Class 6000 A", "Class 3000 across two outlets"],
          "rows": [
            ["1/2", "28", "33", "38", "66"],
            ["3/4", "33", "38", "44", "76"],
            ["1", "38", "44", "51", "88"],
            ["1-1/4", "44", "51", "60", "102"],
            ["1-1/2", "51", "60", "64", "120"],
            ["2", "60", "64", "83", "128"],
            ["2-1/2", "76", "83", "95", "166"],
            ["3", "86", "95", "106", "190"],
            ["4", "106", "114", "114", "228"]
          ]
        }
      },
      {
        "h2": "A Higher Class Uses the Next Size Body",
        "paragraphs": [
          "The A values are Wermac's, taken from the ASME B16.11 table for threaded tees and crosses; the right-hand column is simply twice the Class 3000 figure. The edition of the standard on your order overrides both.",
          "Read the table across and down. From NPS 1/2 to 1-1/2, the Class 3000 A equals the Class 2000 A of the next larger size, and the Class 6000 A equals the Class 3000 A of the next larger size. The band diameter follows the same pattern. So moving a cross up a class makes it longer and fatter at the same thread size; check clearances before you change class on a site that is already built. For a two-way turn see the [street elbow](/forged-fittings/street-elbow/), and for a straight joint the [coupling](/forged-fittings/coupling/)."
        ]
      },
      {
        "h2": "Picking the Class for a Threaded Cross",
        "paragraphs": [
          "For rating purposes the standard pairs every class with a pipe wall, in Table 2.1.1-1 of the 2021 edition. Engineering ToolBox lists the threaded pairs like this."
        ],
        "table": {
          "caption": "Threaded class and its rating pipe wall",
          "head": ["Class", "Pipe schedule or wall"],
          "rows": [
            ["2000", "Sch 80 or XS"],
            ["3000", "Sch 160"],
            ["6000", "XXS"]
          ]
        },
        "subsections": [
          {
            "h3": "What the pairing does not tell you",
            "paragraphs": [
              "The class on your piping class sheet comes first; the table shows which pipe each class is rated against, not which pipe you must use. Socket-weld crosses use a different set of classes, 3000, 6000 and 9000."
            ]
          }
        ]
      },
      {
        "h2": "Worked RFQ Line for a Cross",
        "paragraphs": [
          "Equal cross: \"Cross, threaded, Class 3000, NPS 1 x 1 x 1 x 1, female NPT to ASME B1.20.1, ASTM A182 F316, 12 nos, 3.1 certificate per EN 10204.\" From the table, A should be 44 mm on all four outlets and 88 mm across each opposite pair.",
          "Reducing cross: list every outlet size, and attach a sketch if there is any doubt about which outlet takes which size."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      },
      {
        "h2": "Checks When Crosses Arrive",
        "bullets": [
          "Centre-to-end on all four outlets, not just one; each outlet is threaded separately.",
          "Each opposite pair close to 2 x A from end to end.",
          "Every outlet tried with an NPT plug gauge, including the one that will be plugged.",
          "Body size right for the ordered class: at NPS 1, A is 38 mm in Class 2000, 44 mm in Class 3000 and 51 mm in Class 6000."
        ]
      },
      {
        "h2": "Common Cross Mistakes",
        "bullets": [
          "Changing class on an existing layout without re-checking clearances; the heavier class is longer at the same thread size.",
          "Listing a reducing cross without saying which outlet takes which size.",
          "Using a cross where a tee would do; every extra outlet is one more threaded joint to seal.",
          "Closing the spare outlet with a plug of a lower grade than the cross."
        ]
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_thd_tees.html",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"
    ]
  },
  'forged-fittings/90-degree-elbow': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "What Changes Between Class 3000 and Class 6000",
        "paragraphs": [
          "A threaded forged 90° elbow to ASME B16.11 turns the line through a right angle with a female NPT thread at each end. The class decides how heavy the body is. The table puts the two most specified classes side by side: centre-to-end A and the minimum wall G."
        ],
        "table": {
          "caption": "Threaded 90° elbow centre-to-end A and minimum wall thickness G, Class 3000 and Class 6000 (mm)",
          "head": ["NPS", "Class 3000 A", "Class 3000 min wall G", "Class 6000 A", "Class 6000 min wall G"],
          "rows": [
            ["1/2", "33", "4.09", "38", "8.15"],
            ["3/4", "38", "4.32", "44", "8.53"],
            ["1", "44", "4.98", "51", "9.93"],
            ["1-1/4", "51", "5.28", "60", "10.59"],
            ["1-1/2", "60", "5.56", "64", "11.07"],
            ["2", "64", "7.14", "83", "12.09"],
            ["2-1/2", "83", "7.65", "95", "15.29"],
            ["3", "95", "8.84", "106", "16.64"],
            ["4", "114", "11.18", "114", "18.67"]
          ]
        }
      },
      {
        "h2": "Twice the Wall, a Little More Length",
        "paragraphs": [
          "A and G are Wermac's figures from ASME B16.11. Where your order names another edition, use that edition's values.",
          "Up to NPS 1-1/2 the Class 6000 minimum wall is about twice the Class 3000 figure, while A grows by only 4 to 9 mm. At NPS 4 the two classes have the same A, so only the wall differs. The minimum perfect thread length B is the same in both classes at each size (for example 14.7 mm at NPS 1), so the change of class does not change how far the pipe screws in.",
          "For a 45° change of direction see the [45° elbow](/forged-fittings/45-degree-elbow/); where one end should be male, the [street elbow](/forged-fittings/street-elbow/) saves a nipple. Lines above NPS 4, beyond the range of ASME B16.11, use [buttweld stainless steel elbows](/stainless-steel-elbow/) to ASME B16.9."
        ]
      },
      {
        "h2": "Laying Out a Run: Take-Out",
        "paragraphs": [
          "On a threaded run the pipe never reaches the centre of the elbow; it stops inside the thread. The elbow therefore takes up A minus the length of pipe screwed into it. For a pipe between two elbows: cut length = centre-to-centre distance − (A − e) − (A − e), where e is how far the pipe screws into each elbow.",
          "B in the B16.11 tables sets how much perfect thread the elbow must have at least; it is not the screwed-in length, so measure e on a trial joint made with your own sealant and spanner. The two classes have the same B but a different A, so switching class alters the cut length."
        ]
      },
      {
        "h2": "Threaded or Socket Weld 90° Elbow",
        "table": {
          "caption": "Threaded and socket weld 90° elbows (table numbers from ASME's B16.11-2021 contents; classes from Engineering ToolBox)",
          "head": ["Point", "Threaded", "Socket weld"],
          "rows": [
            ["Dimension table", "6.1-3", "6.1-1"],
            ["Classes", "Class 2000, 3000 or 6000", "Class 3000, 6000 or 9000"],
            ["Joint made by", "Spanner and thread sealant", "Fillet weld round the pipe"],
            ["Layout figure", "Centre to end A", "Centre to socket bottom"]
          ]
        }
      },
      {
        "h2": "Worked RFQ: NPS 1-1/2, Class 3000",
        "paragraphs": [
          "\"90° elbow, threaded, ASME B16.11 Class 3000, NPS 1-1/2, ASTM A182 F304L, NPT threads per ASME B1.20.1, 24 pcs, EN 10204 3.1 certificate.\" From the table, A is 60 mm and the wall must be at least 5.56 mm; Class 6000 at the same size would be 64 mm and 11.07 mm."
        ],
        "bullets": ["For rating, Engineering ToolBox pairs threaded Class 3000 with Schedule 160 pipe; check that against your piping class."]
      },
      {
        "h2": "90° Elbow Checks on Arrival",
        "bullets": [
          "Centre-to-end on a sample close to A for the class ordered: at NPS 2, 64 mm means Class 3000 and 83 mm Class 6000.",
          "An NPT plug gauge tried in both threads.",
          "A straight edge along each end shows the turn is square.",
          "Class marked on the body agrees with the measured A."
        ]
      },
      {
        "h2": "90° Elbow Mistakes",
        "bullets": [
          "Cutting pipe to the centre-to-centre distance without taking off A minus the engagement at each elbow.",
          "Swapping Class 3000 for 6000 without redoing the cut lengths.",
          "Ordering a socket weld elbow from the threaded table, or the reverse; the dimensions differ.",
          "Treating a street elbow and a 90° elbow as the same part; a street elbow has one male end."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_thd_elbows.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html"
    ]
  },
  'forged-fittings/45-degree-elbow': {
    "updated": "2026-12-19",
    "sections": [
      {
        "h2": "Where a 45° Elbow Earns Its Place",
        "paragraphs": [
          "A 45° elbow turns the line through half a right angle. Two of them in series make an offset that gets a run past an obstacle with a gentler change of flow direction than a pair of 90° turns. In threaded ASME B16.11 form both ends are female NPT. Lines above NPS 4, beyond the range of ASME B16.11, use [buttweld stainless steel elbows](/stainless-steel-elbow/) to ASME B16.9."
        ]
      },
      {
        "h2": "Threaded 45° Elbow Centre-to-End C, ASME B16.11 (mm)",
        "paragraphs": ["C is measured from the point where the two centrelines meet to the end of each outlet."],
        "table": {
          "caption": "Threaded 45° elbow centre-to-end C for Class 2000, 3000 and 6000 (mm)",
          "head": ["NPS", "Class 2000 C", "Class 3000 C", "Class 6000 C"],
          "rows": [
            ["1/2", "22", "25", "28"],
            ["3/4", "25", "28", "33"],
            ["1", "28", "33", "35"],
            ["1-1/4", "33", "35", "43"],
            ["1-1/2", "35", "43", "44"],
            ["2", "43", "44", "52"],
            ["2-1/2", "52", "52", "64"],
            ["3", "64", "64", "79"],
            ["4", "79", "79", "79"]
          ]
        }
      },
      {
        "h2": "Laying Out an Offset",
        "paragraphs": [
          "Every C value is Wermac's, from its ASME B16.11 tables for threaded elbows; confirm against the edition your order names.",
          "When you draw an offset with two 45° elbows, the centre-to-centre distance along the sloping leg is C at each elbow plus the length of nipple left showing between them. At NPS 2-1/2 and above, Class 2000 and Class 3000 share the same C, and at NPS 4 all three classes do, so a change of class there does not move the offset. The [90° elbow](/forged-fittings/90-degree-elbow/) page compares Class 3000 and 6000 wall thickness."
        ]
      },
      {
        "h2": "Offset Arithmetic for Two 45° Elbows",
        "paragraphs": [
          "Pipefitters call the sideways shift the offset and the sloping centre-to-centre length the travel. With two 45° elbows, travel = offset x 1.414, because the sloping leg is the diagonal of a square.",
          "Example: Class 3000, NPS 1, where C = 33 mm. For an offset of 300 mm, the travel is about 424 mm. Take 2 x 33 = 66 mm for the elbows, which leaves about 358 mm of nipple showing between them; add the thread engaged at each end to get the nipple length to cut or order."
        ]
      },
      {
        "h2": "Worked RFQ Line for a 45° Elbow",
        "paragraphs": ["\"45° elbow, threaded, Class 3000, NPS 1, female NPT to ASME B1.20.1, ASTM A182 F304L, 50 nos, EN 10204 3.1 certificate.\" Expect C = 33 mm at each end."],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      },
      {
        "h2": "What to Check When 45° Elbows Arrive",
        "bullets": [
          "C at both ends against the table for the class ordered.",
          "Angle: an angle gauge laid across pipe stubs screwed into the two ends should read 45°.",
          "Both threads tried with an NPT plug gauge."
        ]
      },
      {
        "h2": "Common Mistakes With 45° Elbows",
        "bullets": [
          "Working out the nipple from the offset instead of the travel; the nipple sits on the sloping leg.",
          "Forgetting the thread engagement, which makes every nipple too short.",
          "Assuming a heavier class changes nothing below NPS 2-1/2, where it lengthens C.",
          "Specifying B16.11 threaded 45° elbows for a line above NPS 4."
        ]
      }
    ],
    "sources": ["https://www.wermac.org/fittings/dim_thd_elbows.html", "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"]
  },
  'forged-fittings/street-elbow': {
    "updated": "2026-12-19",
    "sections": [
      {
        "h2": "One Male End Saves a Nipple",
        "paragraphs": [
          "A street elbow is a 90° elbow with a female NPT thread at one end and a male NPT thread at the other. The male end screws straight into a fitting or valve, so the short nipple a standard elbow would need is left out, which saves one joint and some length in a tight corner. The Wermac B16.11 tables list threaded street elbows from NPS 1/2 to 2 in Class 3000 and Class 6000."
        ]
      },
      {
        "h2": "Street Elbow Dimensions, ASME B16.11 (mm)",
        "paragraphs": ["A is the centre to the female end and C the centre to the male end."],
        "table": {
          "caption": "Threaded street elbow centre to female end A and centre to male end C, Class 3000 and Class 6000 (mm)",
          "head": ["NPS", "Class 3000 A", "Class 3000 C", "Class 6000 A", "Class 6000 C"],
          "rows": [
            ["1/2", "28", "41", "35", "48"],
            ["3/4", "35", "48", "44", "57"],
            ["1", "44", "57", "51", "66"],
            ["1-1/4", "51", "66", "54", "71"],
            ["1-1/2", "54", "71", "64", "84"],
            ["2", "64", "84", "83", "105"]
          ]
        }
      },
      {
        "h2": "Reading the Table",
        "paragraphs": [
          "A and C are Wermac's figures for threaded street elbows to ASME B16.11; the edition of the standard named on your order is the one to check against.",
          "In Class 3000 the male side is 13 mm longer than the female side up to NPS 1, rising to 20 mm at NPS 2. Each Class 6000 street elbow from NPS 1/2 to 1-1/2 has the same A and C as the Class 3000 one size larger, so the heavier class takes up a size more space. The published minimum male thread length (14 mm at NPS 1/2, 22 mm at NPS 2) is the same figure given for the thread of a [hex plug](/forged-fittings/hex-plug/) of the same size.",
          "Wermac also gives a second minimum wall, G2, which it defines as the wall thickness before threading."
        ]
      },
      {
        "h2": "Street Elbow or Elbow Plus Nipple?",
        "paragraphs": [
          "The street elbow wins when the corner is short and one side is a female port, because the male end goes straight in. The elbow-and-nipple pair is still the right choice in two cases."
        ],
        "bullets": [
          "The line is larger than NPS 2, beyond the street elbow tables.",
          "The outlet must point in an exact direction after make-up: a tapered thread stops where it tightens, while an elbow and a nipple give two joints to bring the outlet round."
        ]
      },
      {
        "h2": "Worked RFQ Line for a Street Elbow",
        "paragraphs": [
          "\"Street elbow 90°, male x female, Class 6000, NPS 3/4, NPT to ASME B1.20.1, ASTM A182 F316L, 40 pieces, EN 10204 3.1 certificate.\" In Class 6000 at NPS 3/4 the table gives 44 mm to the female end and 57 mm to the male end, the same as a Class 3000 street elbow at NPS 1."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      },
      {
        "h2": "Street Elbow Checks on Arrival",
        "bullets": [
          "Male end: NPT ring gauge, and a look along the thread for dents from handling.",
          "Female end: NPT plug gauge.",
          "A and C against the table; the male side should be the longer one.",
          "The two ends at a right angle: screw a short pipe stub into each end and check with a square."
        ]
      },
      {
        "h2": "Common Street Elbow Mistakes",
        "bullets": [
          "Swapping A and C on a drawing, which puts the male side on the wrong leg.",
          "Calling for a B16.11 street elbow above NPS 2, a size its tables do not list.",
          "Forcing the male end extra turns to line up the outlet; over-tightening can gall stainless threads."
        ]
      }
    ],
    "sources": ["https://www.wermac.org/fittings/dim_thd_street_elbows.html", "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"]
  },
  'forged-fittings/coupling': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "Full, Half and Reducing: Which Coupling You Need",
        "paragraphs": [
          "A threaded forged coupling is a short sleeve with a female NPT thread. A [full coupling](/forged-fittings/full-coupling/) joins two pipes of the same size end to end. A [half coupling](/forged-fittings/half-coupling/) is threaded at one end and is usually welded to a pipe or vessel to make a threaded outlet. A [reducing coupling](/forged-fittings/reducing-coupling/) joins two different sizes. This page compares the two classes ASME B16.11 lists for couplings."
        ]
      },
      {
        "h2": "Coupling Length and Outside Diameter by Class, ASME B16.11 (mm)",
        "table": {
          "caption": "Threaded coupling length A (same in both classes) and outside diameter D for Class 3000 and Class 6000 (mm)",
          "head": ["NPS", "Length A", "Class 3000 OD D", "Class 6000 OD D"],
          "rows": [
            ["1/2", "48", "28", "38"],
            ["3/4", "51", "35", "44"],
            ["1", "60", "44", "57"],
            ["1-1/4", "67", "57", "64"],
            ["1-1/2", "79", "64", "76"],
            ["2", "86", "76", "92"],
            ["2-1/2", "92", "92", "108"],
            ["3", "108", "108", "127"],
            ["4", "121", "140", "159"]
          ]
        }
      },
      {
        "h2": "Same Length, Thicker Sleeve",
        "paragraphs": [
          "Length and OD are Wermac's values from the ASME B16.11 threaded coupling table; if your order names another edition, that edition takes over.",
          "The length A does not change with class, so a Class 6000 coupling fits the same gap as a Class 3000 one. Only the outside diameter grows: from NPS 3/4 to 2-1/2, a Class 6000 coupling has the OD of the Class 3000 coupling one size larger. Check the outside diameter where couplings sit close to a wall, a support or another fitting."
        ]
      },
      {
        "h2": "Threaded or Socket Weld Coupling",
        "table": {
          "caption": "Threaded and socket weld couplings (table numbers from ASME's B16.11-2021 contents; classes from Engineering ToolBox)",
          "head": ["Point", "Threaded coupling", "Socket weld coupling"],
          "rows": [
            ["Table in the 2021 edition", "6.1-5", "6.1-2"],
            ["Class family", "Class 2000, 3000 or 6000", "Class 3000, 6000 or 9000"],
            ["Pipe end", "Male NPT, screwed in", "Plain end, set in the socket and fillet-welded"],
            ["Opened later by", "Unscrewing a pipe from it", "Cutting the weld"]
          ]
        }
      },
      {
        "h2": "Reading the Class From the Outside Diameter",
        "paragraphs": [
          "Because A does not change with class, the outside diameter is the quick way to tell a Class 3000 coupling from a Class 6000 one on the shelf. At NPS 2 a Class 3000 coupling measures 76 mm across and a Class 6000 coupling 92 mm, while both are 86 mm long."
        ],
        "bullets": ["At NPS 1/2 the two are 28 mm and 38 mm across; at NPS 4, 140 mm and 159 mm."]
      },
      {
        "h2": "NPT Couplings and IS 1239 Sockets",
        "paragraphs": [
          "In IS 1239 (Part 2) the fitting that joins two tubes is called a socket. It is a mild steel part for IS 1239 tubes, threaded to IS 554, which is a BSP thread. A B16.11 coupling is threaded NPT to ASME B1.20.1. The two thread forms do not mate, so check which one the drawing means before ordering."
        ]
      },
      {
        "h2": "Worked RFQ: NPS 2 Threaded Couplings",
        "paragraphs": [
          "\"Full coupling, threaded, NPS 2, Class 3000 to ASME B16.11, F304L to ASTM A182, NPT threads per ASME B1.20.1, 50 pcs, EN 10204 3.1 certificate.\" Expect an 86 mm long sleeve, 76 mm across; parts that measure 92 mm across are Class 6000."
        ]
      },
      {
        "h2": "Coupling Receiving Checks",
        "bullets": [
          "Outside diameter and length against the table for the class ordered.",
          "Both threads gauged; on socket weld couplings, a pipe offcut tried in each socket.",
          "Right type: a half coupling has one threaded end only.",
          "Grade and heat number on the certificate as ordered."
        ]
      },
      {
        "h2": "Coupling Mistakes",
        "bullets": [
          "Ordering a \"socket\" from an IS 1239 drawing as a B16.11 coupling, or the reverse.",
          "Changing class without checking the larger OD near walls or supports.",
          "A coupling where the joint must come apart; that needs a [union](/forged-fittings/union/).",
          "Leaving out the type: full, half or reducing."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_thd_couplings.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html"
    ]
  },
  'forged-fittings/full-coupling': {
    "updated": "2026-12-19",
    "sections": [
      {
        "h2": "A Straight Joint Between Two Threaded Pipes",
        "paragraphs": [
          "A full coupling is threaded female NPT from both ends, so two pipes of the same size screw in from opposite sides and meet in the middle. It is the simplest way to extend a threaded line or to join two lengths without a union. Because the pipes are fixed in place by the threads, a full coupling cannot be taken apart without turning one of the pipes; where a joint has to be opened later, a union is the usual choice."
        ]
      },
      {
        "h2": "Class 6000 Full Coupling Dimensions, ASME B16.11 (mm)",
        "paragraphs": [
          "A is the overall length and D the outside diameter. B is the minimum length of perfect thread at each end; the useful thread (B plus the threads with fully formed roots and flat crests) must not be less than J."
        ],
        "table": {
          "caption": "Threaded Class 6000 coupling length A, outside diameter D, minimum perfect thread B and useful thread J (mm)",
          "head": ["NPS", "Length A", "OD D", "Min perfect thread B", "Useful thread J"],
          "rows": [
            ["1/2", "48", "38", "10.9", "13.6"],
            ["3/4", "51", "44", "12.7", "13.9"],
            ["1", "60", "57", "14.7", "17.3"],
            ["1-1/4", "67", "64", "17", "18"],
            ["1-1/2", "79", "76", "17.8", "18.4"],
            ["2", "86", "92", "19", "19.2"],
            ["2-1/2", "92", "108", "23.6", "28.9"],
            ["3", "108", "127", "25.9", "30.5"],
            ["4", "121", "159", "27.7", "33"]
          ]
        }
      },
      {
        "h2": "Using the Thread Figures",
        "paragraphs": [
          "All four columns come from Wermac's table for threaded full and half couplings to ASME B16.11; if the edition on your order differs, it governs. The Class 3000 coupling has the same length and threads with a smaller OD; see the [coupling](/forged-fittings/coupling/) page for both classes.",
          "Twice J is the minimum useful thread across both ends: at NPS 1/2 that is 27.2 mm of a 48 mm coupling. When you check a coupling on arrival, gauge both ends: a thread that is short at one end is not made good by the other."
        ]
      },
      {
        "h2": "Full Coupling, Union or Reducing Coupling?",
        "bullets": [
          "Same NPS on both sides and a joint that stays made: full coupling.",
          "A joint that has to be opened for maintenance: a [union](/forged-fittings/union/), which comes apart without turning the pipe.",
          "A different NPS on each side: a [reducing coupling](/forged-fittings/reducing-coupling/).",
          "A threaded outlet on a run or vessel: a [half coupling](/forged-fittings/half-coupling/), welded at its plain end."
        ],
        "paragraphs": [
          "On class: for threaded fittings, ASME B16.11 rates Class 3000 on Schedule 160 pipe and Class 6000 on XXS pipe (Table 2.1.1-1, as listed by Engineering ToolBox)."
        ]
      },
      {
        "h2": "Worked RFQ Line for a Full Coupling",
        "paragraphs": [
          "\"Full coupling, Class 6000, NPS 1, NPT both ends to ASME B1.20.1, A182 F304L, 30 pcs, EN 10204 3.1 certificate.\" Expect a coupling 60 mm long and 57 mm across, with at least 17.3 mm of useful thread at each end."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      },
      {
        "h2": "Arrival Checks for Full Couplings",
        "bullets": [
          "Both ends gauged with an NPT plug gauge; one good end proves nothing about the other.",
          "Length and OD against the table for the class ordered: an OD of 44 mm at NPS 1 means Class 3000, 57 mm means Class 6000.",
          "Bore clear of chips and thread burrs, which would otherwise end up in the line."
        ]
      },
      {
        "h2": "Mistakes With Full Couplings",
        "bullets": [
          "Fitting a full coupling in a joint that will need opening; getting it apart later means turning a whole pipe run.",
          "Checking the OD only and missing a short thread at one end.",
          "Mixing Class 3000 and 6000 couplings in one line because they are the same length."
        ]
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_thd_couplings.html",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"
    ]
  },
  'forged-fittings/half-coupling': {
    "updated": "2026-12-19",
    "sections": [
      {
        "h2": "A Threaded Outlet Welded Onto the Run",
        "paragraphs": [
          "A half coupling is threaded female NPT at one end only. The plain end is usually welded onto a pipe, a header or a vessel wall, over a hole cut in it, so that a gauge, thermowell, vent, drain or small branch can be screwed in. It is a simple threaded outlet where a full branch tee is not wanted."
        ]
      },
      {
        "h2": "Half Coupling Thread and Outside Diameter, ASME B16.11 (mm)",
        "paragraphs": [
          "Wermac publishes one table for threaded full and half couplings. It gives no separate length for a half coupling, so the length should be taken from your drawing or confirmed on the quotation. The outside diameter and thread figures are shown here."
        ],
        "table": {
          "caption": "Threaded coupling outside diameter D for Class 3000 and 6000, minimum perfect thread B and useful thread J (mm)",
          "head": ["NPS", "Class 3000 OD D", "Class 6000 OD D", "Min perfect thread B", "Useful thread J"],
          "rows": [
            ["1/2", "28", "38", "10.9", "13.6"],
            ["3/4", "35", "44", "12.7", "13.9"],
            ["1", "44", "57", "14.7", "17.3"],
            ["1-1/4", "57", "64", "17", "18"],
            ["1-1/2", "64", "76", "17.8", "18.4"],
            ["2", "76", "92", "19", "19.2"],
            ["2-1/2", "92", "108", "23.6", "28.9"],
            ["3", "108", "127", "25.9", "30.5"],
            ["4", "140", "159", "27.7", "33"]
          ]
        }
      },
      {
        "h2": "What the OD Means for the Weld",
        "paragraphs": [
          "OD and thread values are Wermac's, from its ASME B16.11 table for threaded full and half couplings; where your order names an edition, measure against that one.",
          "D is the footprint that sits on the run pipe. On a small run pipe a large half coupling sits on a tight curve, so check the run size against D before ordering. When the thread is opened often, a [hex plug](/forged-fittings/hex-plug/) closes the outlet when it is not in use."
        ]
      },
      {
        "h2": "Half Coupling, Boss or Olet?",
        "paragraphs": ["Three parts give a threaded outlet on a run. Pick by run size and by how much reinforcement the branch needs."],
        "bullets": [
          "Half coupling: a plain forged sleeve, set on the run and welded round its base. Simple, and suited to smaller headers.",
          "[Threaded boss](/forged-fittings/threaded-boss/): dimensioned in the same ASME B16.11 table as couplings; order it when the drawing names a boss.",
          "[Threadolet](/forged-fittings/threadolet/): a contoured branch outlet built like a weldolet, with the thread just inside its top; projectmaterials notes that on larger headers such shaped bases spread stress better."
        ]
      },
      {
        "h2": "Worked RFQ Line for a Half Coupling",
        "paragraphs": [
          "\"Half coupling, threaded, Class 3000, NPS 3/4, female NPT to ASME B1.20.1, length per drawing, A182 F304L, 25 nos, for welding to an NPS 4 header in 304L, EN 10204 3.1 certificate.\" The table puts the OD at 35 mm for Class 3000."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      },
      {
        "h2": "Half Coupling Checks on Arrival",
        "bullets": [
          "Threaded end: NPT plug gauge, with useful thread of at least J for the size.",
          "OD against the class ordered: 35 mm at NPS 3/4 is Class 3000, 44 mm is Class 6000.",
          "Length against the drawing, and the plain end square and clean for welding.",
          "Thread kept covered during welding; spatter on the first turns stops the plug or gauge from starting cleanly."
        ]
      },
      {
        "h2": "Mistakes With Half Couplings",
        "bullets": [
          "Leaving the length off the RFQ; the coupling table does not supply one.",
          "Setting a large half coupling on a small run, where its base no longer sits well on the curve.",
          "Welding with the thread unprotected.",
          "Choosing a half coupling where the drawing asks for a reinforced branch outlet."
        ]
      }
    ],
    "sources": ["https://www.wermac.org/fittings/dim_thd_couplings.html", "https://www.blog.projectmaterials.com/quick-answers/pipe-fittings/what-is-coupling/"]
  },
  'forged-fittings/reducing-coupling': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "Two Thread Sizes in One Sleeve",
        "paragraphs": [
          "A reducing coupling joins a larger threaded pipe to a smaller one in a straight line. One end is threaded female NPT for the large size, the other for the small size. Compared with a [hex bushing](/forged-fittings/hex-bushing/) screwed into a full coupling, it makes the change with one part and one fewer threaded joint."
        ]
      },
      {
        "h2": "Thread Length at Each End (mm)",
        "paragraphs": [
          "The Wermac B16.11 tables used on this site give no dimensions for reducing couplings, so the length and outside diameter are confirmed on the quotation against your drawing. What can be stated is the thread: the minimum perfect thread length B for a given NPS is the same on every B16.11 threaded fitting Wermac lists (elbows, tees, crosses and couplings). The table pairs each size with the size one step smaller."
        ],
        "table": {
          "caption": "Minimum perfect thread length B at the large and small end of a one-step reducing coupling, from the B16.11 threaded fitting tables (mm)",
          "head": ["Large end NPS", "Small end NPS", "B at large end", "B at small end"],
          "rows": [
            ["3/4", "1/2", "12.7", "10.9"],
            ["1", "3/4", "14.7", "12.7"],
            ["1-1/4", "1", "17", "14.7"],
            ["1-1/2", "1-1/4", "17.8", "17"],
            ["2", "1-1/2", "19", "17.8"],
            ["2-1/2", "2", "23.6", "19"],
            ["3", "2-1/2", "25.9", "23.6"],
            ["4", "3", "27.7", "25.9"]
          ]
        }
      },
      {
        "h2": "Before You Order",
        "paragraphs": [
          "The B values are Wermac's, read from the ASME B16.11 threaded fitting tables; check them against the edition on your order. A reducing coupling need not step down by one size only: write both sizes, such as 2 × 1. If a drawing sets the length or outside diameter, attach it. Joints between equal sizes take a [full coupling](/forged-fittings/full-coupling/)."
        ]
      },
      {
        "h2": "Reducing Coupling, Bushing or Reducing Nipple",
        "table": {
          "caption": "Three ways to change size in a threaded line",
          "head": ["Part", "Ends", "Fits", "Choose it when"],
          "rows": [
            ["Reducing coupling", "Female × female", "Between two pipes", "Pipes of two sizes meet in line and the joint may carry bending"],
            ["Reducing bushing", "Male thread outside, female thread inside", "Inside a female outlet", "An existing outlet has to take a smaller pipe or plug"],
            ["Reducing nipple", "Male × male", "Between two female fittings", "Two fittings of different sizes join directly"]
          ]
        },
        "bullets": ["Bushing details: [reducing bushing](/forged-fittings/reducing-bushing/). Nipple details: [reducing nipple](/forged-fittings/reducing-nipple/)."]
      },
      {
        "h2": "Worked RFQ: 2 × 1 Reducing Coupling",
        "paragraphs": [
          "\"Reducing coupling, forged, 2 × 1, Class 3000, F316L to ASTM A182, NPT female threads per ASME B1.20.1, 30 pcs, length to drawing, EN 10204 3.1 certificate.\" From the B16.11 threaded tables, the NPS 2 end needs 19 mm or more of perfect thread and the NPS 1 end 14.7 mm or more."
        ]
      },
      {
        "h2": "Reducing Coupling Receiving Checks",
        "bullets": [
          "An NPT plug gauge of the right size tried in each end.",
          "Perfect thread at least B for each size.",
          "Length and outside diameter against the drawing.",
          "Grade and heat number on the certificate as ordered."
        ]
      },
      {
        "h2": "Reducing Coupling Mistakes",
        "bullets": [
          "Writing one size only, or the small size first.",
          "A bushing inside a full coupling where the joint carries a valve or hose load.",
          "Expecting a table length; reducing couplings are dimensioned on the drawing, not in the Wermac tables used here.",
          "Mixing NPT and BSP at the two ends without saying so."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": ["https://www.wermac.org/fittings/dim_thd_couplings.html", "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"]
  },
  'forged-fittings/bushing': {
    "updated": "2026-12-19",
    "sections": [
      {
        "h2": "A Bushing Is a Hex Plug With a Hole Through It",
        "paragraphs": [
          "A threaded bushing has a male NPT thread outside and a smaller female NPT thread inside. It screws into a fitting to reduce the outlet to a smaller pipe. The hex head type in ASME B16.11 shares much with the [hex plug](/forged-fittings/hex-plug/): at each NPS in the Wermac tables, the minimum male thread length and the nominal size across flats are the same for both parts. Only the height of the hexagon differs."
        ]
      },
      {
        "h2": "Hex Bushing vs Hex Plug, ASME B16.11 (mm)",
        "table": {
          "caption": "Minimum male thread length, nominal across flats and minimum hex height for hex head bushings and hex plugs (mm)",
          "head": ["NPS (male end)", "Min thread length (both)", "Across flats (both)", "Bushing hex height C", "Plug hex height J"],
          "rows": [
            ["1/2", "14", "22", "5", "8"],
            ["3/4", "16", "27", "6", "10"],
            ["1", "19", "35", "6", "10"],
            ["1-1/4", "21", "44.5", "7", "14"],
            ["1-1/2", "21", "51", "8", "16"],
            ["2", "22", "63.5", "9", "18"],
            ["2-1/2", "27", "76", "10", "19"],
            ["3", "28", "89", "10", "21"],
            ["4", "32", "117.5", "13", "25"]
          ]
        }
      },
      {
        "h2": "Why the Lower Hexagon Matters",
        "paragraphs": [
          "Both parts' figures are from Wermac's ASME B16.11 tables for hex head bushings and plugs; on an order, the edition named there decides.",
          "The same spanner fits a bushing and a plug of the same size, but the bushing hexagon is roughly half as tall, so there is less flat for the spanner to bite on. Use a spanner that fits the flats closely. Wermac's bushing page also warns against one-size hex bushings in joints that may take damaging loads beyond internal pressure; the [reducing bushing](/forged-fittings/reducing-bushing/) page lists those size pairs."
        ]
      },
      {
        "h2": "Choosing a Bushing for the Outlet",
        "bullets": [
          "Name the male end from the fitting it screws into, and the female end from what screws into it.",
          "Load mostly pressure and room tight: a hex bushing.",
          "Bending from a hanging valve or vibration on a one-size step: a [reducing coupling](/forged-fittings/reducing-coupling/) instead.",
          "Two threads that are far apart in size leave a thicker wall between them than a single-size step does."
        ]
      },
      {
        "h2": "Worked RFQ Line for a Hex Bushing",
        "paragraphs": [
          "\"Hex head bushing, ASME B16.11, 1 x 1/2, male and female NPT to ASME B1.20.1, A182 F316, 36 pcs, EN 10204 3.1 certificate.\" At the 1 inch male end, expect 35 mm across flats, a hex at least 6 mm high and at least 19 mm of male thread."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      },
      {
        "h2": "Bushing Checks on Arrival",
        "bullets": [
          "Both threads: an NPT ring gauge on the outside and a plug gauge on the inside.",
          "Hex: the tabled size across flats, and at least the tabled height C.",
          "Bore clean, with no burrs where the inner thread runs out."
        ]
      },
      {
        "h2": "Bushing Mistakes",
        "bullets": [
          "Gripping the low hex with an adjustable spanner, which slips and rounds the corners.",
          "Using a one-size bushing to carry a heavy valve.",
          "Stacking two bushings instead of ordering one with the full reduction."
        ]
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_thd_bushings.html",
      "https://www.wermac.org/fittings/dim_thd_plugs.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"
    ]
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
    "updated": "2026-12-19",
    "sections": [
      {
        "h2": "Choosing the Reduction",
        "paragraphs": [
          "A reducing bushing steps a female outlet down to a smaller thread, and the size of that step matters most. Wermac's B16.11 bushing table adds a warning note: hex head bushings that reduce by a single size should not go where damaging forces other than internal pressure could load them."
        ]
      },
      {
        "h2": "One-Size Reductions and Their Male Thread (mm)",
        "paragraphs": [
          "The page does not define one-size reduction. Read as one step down the size list, the pairs are these, with the minimum male thread length E of a hex head bushing at the male size."
        ],
        "table": {
          "caption": "One-step reducing bushing size pairs with the minimum male thread length E at the male end (mm)",
          "head": ["Male end NPS", "Female end NPS (one size down)", "Min male thread E"],
          "rows": [
            ["3/4", "1/2", "16"],
            ["1", "3/4", "19"],
            ["1-1/4", "1", "21"],
            ["1-1/2", "1-1/4", "21"],
            ["2", "1-1/2", "22"],
            ["2-1/2", "2", "27"],
            ["3", "2-1/2", "28"],
            ["4", "3", "32"]
          ]
        }
      },
      {
        "h2": "What to Use Instead Under Load",
        "paragraphs": [
          "E values are Wermac's minimum male thread lengths for hex head bushings to ASME B16.11; your order's edition of the standard takes precedence.",
          "Where a one-step change must carry bending from a valve, a hose or vibration, a [reducing coupling](/forged-fittings/reducing-coupling/) puts both threads in a full sleeve rather than one inside the other. Larger reductions, such as 1 × 1/2, leave more metal between the threads. Full dimensions of the hex head are on the [hex bushing](/forged-fittings/hex-bushing/) page."
        ]
      },
      {
        "h2": "A Simple Rule for the Step Size",
        "bullets": [
          "Pressure only, with the pipe or gauge supported elsewhere: a one-step bushing stays within the caution.",
          "A valve, hose or instrument hanging off the bushing, or a vibrating line: use a two-step or larger reduction, or a [reducing coupling](/forged-fittings/reducing-coupling/).",
          "Not sure what loads the joint will see: treat it as loaded.",
          "Male threads needed on both sides: a [reducing nipple](/forged-fittings/reducing-nipple/) rather than a bushing."
        ]
      },
      {
        "h2": "Worked RFQ Line for a Reducing Bushing",
        "paragraphs": [
          "\"Reducing bushing, hex head, ASME B16.11, 1-1/2 x 1/2, NPT male and female (ASME B1.20.1), A182 F316L, 18 pcs, EN 10204 3.1 certificate; joint carries a hanging needle valve.\" The step is more than one size, so it falls outside the one-size caution, and the male thread should be at least 21 mm."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      },
      {
        "h2": "Reducing Bushing Checks on Arrival",
        "bullets": [
          "Male end gauged with a ring gauge, and the female end with a plug gauge of the smaller size.",
          "Male thread at least E for the male size.",
          "Wall between the threads looked over for cracks or thin spots, above all on one-step pairs."
        ]
      },
      {
        "h2": "Reducing Bushing Mistakes",
        "bullets": [
          "Ordering by the female size alone; the male size decides which outlet it fits.",
          "Hanging a valve on a one-step bushing.",
          "Mixing up a reducing bushing and a reducing coupling on the RFQ; one fits inside an outlet, the other joins two pipes."
        ]
      }
    ],
    "sources": ["https://www.wermac.org/fittings/dim_thd_bushings.html", "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"]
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
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "How a Reducing Tee Size Is Written",
        "paragraphs": [
          "A reducing tee has a branch smaller than the run. Write the size in the order run × run × branch: 2 × 2 × 1 means a 2 inch run with a 1 inch branch. If the two run ends also differ, give all three in the order of your drawing, for example 2 × 1-1/2 × 1, and mark which end is which.",
          "Most small-bore reducing tees are socket weld. The socket for each end follows its own NPS, so the run sockets and the branch socket are sized from different rows of the table below. The class follows the pipe wall: Class 3000 socket weld suits Schedule 80 pipe and Class 6000 suits Schedule 160, as the [ASME B16.11 guide](/blog/asme-b16-11-forged-fittings-guide/) explains."
        ]
      },
      {
        "h2": "Socket Weld Tee Socket and Body Dimensions, ASME B16.11 (mm)",
        "paragraphs": [
          "B is the socket bore that the pipe slides into, J the minimum socket depth, A the distance from the centre of the tee to the bottom of the socket, and G the minimum body wall. Class 6000 is published here up to NPS 2."
        ],
        "table": {
          "caption": "Socket weld tee per outlet size: socket bore B (max–min), minimum socket depth J, centre to socket bottom A and minimum body wall G for Class 3000 and 6000 (mm)",
          "head": ["NPS", "Socket bore B", "Socket depth J", "Cl 3000 A / G", "Cl 6000 A / G"],
          "rows": [
            ["1/2", "21.95–21.70", "10", "15.5 / 3.75", "19.5 / 4.80"],
            ["3/4", "27.30–27.05", "13", "19.5 / 3.90", "22.5 / 5.55"],
            ["1", "34.05–33.80", "13", "22 / 4.55", "27 / 6.35"],
            ["1-1/4", "42.80–42.55", "13", "27 / 4.85", "32 / 6.35"],
            ["1-1/2", "48.90–48.65", "13", "32 / 5.10", "38 / 7.15"],
            ["2", "61.35–61.10", "16", "38 / 5.55", "41 / 8.75"],
            ["2-1/2", "74.20–73.80", "16", "41.5 / 7.00", "–"],
            ["3", "90.15–89.80", "16", "57.5 / 7.60", "–"],
            ["4", "115.80–115.45", "19", "66.5 / 8.55", "–"]
          ]
        }
      },
      {
        "h2": "Reading a Reducing Size From the Table",
        "paragraphs": [
          "Socket bores, depths and the A and G values are the figures Wermac gives from ASME B16.11; the edition your order names takes precedence.",
          "Take a 2 × 2 × 1 Class 3000 tee. Each run socket has the NPS 2 bore of 61.10 to 61.35 mm and at least 16 mm depth; the branch socket has the NPS 1 bore of 33.80 to 34.05 mm and at least 13 mm depth. The socket bore is only slightly larger than the pipe OD (60.33 mm and 33.40 mm in ASME B36.19M), which is what lets the fillet weld close the joint. Before welding, pull the pipe back about 1.6 mm from the socket bottom so the weld does not crack as it cools.",
          "The overall centre-to-end of a reducing tee is set by the maker for each size combination, so ask for it on the quotation if your spool drawing depends on it. For a branch from a large header, a [socket weld outlet](/forged-fittings/sockolet/) on the run pipe is often the better choice than a reducing tee. For a threaded joint compare the [equal tee](/forged-fittings/equal-tee/) table."
        ]
      },
      {
        "h2": "Worked RFQ: 1-1/2 × 1-1/2 × 1/2, Class 6000",
        "paragraphs": [
          "\"Reducing tee, socket weld, ASME B16.11 Class 6000, 1-1/2 × 1-1/2 × 1/2, for Schedule 160 pipe, ASTM A182 F316L, 8 pcs, EN 10204 3.1 certificate.\" The two run sockets come from the NPS 1-1/2 row of the table, the branch socket from the NPS 1/2 row."
        ],
        "table": {
          "caption": "Sockets of a 1-1/2 × 1-1/2 × 1/2 socket weld tee, read from the table above (mm)",
          "head": ["End", "NPS", "Socket bore B (max–min)", "Min socket depth J"],
          "rows": [
            ["Run, each end", "1-1/2", "48.90–48.65", "13"],
            ["Branch", "1/2", "21.95–21.70", "10"]
          ]
        },
        "bullets": [
          "Class 6000 because the pipe is Schedule 160; Schedule 80 pipe would call for Class 3000.",
          "Run sockets and branch socket are read from different rows; do not take the branch bore from the run row."
        ]
      },
      {
        "h2": "Reducing Tee or Another Branch?",
        "bullets": [
          "Branch one or two sizes below the run, in a small-bore line: a reducing tee.",
          "Branch the same size as the run: an [equal tee](/forged-fittings/equal-tee/).",
          "Small branch off a much larger header: a [sockolet](/forged-fittings/sockolet/) or [weldolet](/forged-fittings/weldolet/) welded onto the run.",
          "Branches on both sides of the run: a [cross](/forged-fittings/cross/)."
        ]
      },
      {
        "h2": "Checks on a Delivered Reducing Tee",
        "bullets": [
          "Each socket takes an offcut of its own pipe size, and the branch stands at 90° to the run.",
          "Socket depth at least J for that end.",
          "Class and size marked on the body as ordered.",
          "Grade and heat number on the certificate match the parts."
        ]
      },
      {
        "h2": "Reducing Tee Mistakes",
        "bullets": [
          "Writing the branch first, such as 1 × 2 × 2, which reads as a different fitting.",
          "Choosing the class from line pressure alone instead of from the pipe schedule.",
          "Leaving out the end type: socket weld and threaded tees are dimensioned in different B16.11 tables."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html"
    ]
  },
  'forged-fittings/union': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "Why a Union Instead of a Coupling",
        "paragraphs": [
          "A union is a three-piece joint: two end pieces that go on the two pipes and a nut that draws them together. Undo the nut and the line comes apart without turning either pipe. A [coupling](/forged-fittings/coupling/) cannot do that, because unscrewing one end screws the other end in. So a union goes where a pump, a filter, a meter or a valve has to come out for service.",
          "Forged unions are made to MSS SP-83. The 2025 edition, SP-83-2025, published in March 2025, covers Class 3000 and Class 6000 unions, threaded or socket welding, in carbon, alloy and stainless steels and nickel alloys. It sets envelope dimensions, finish, tolerances, testing, marking, material and minimum performance requirements."
        ]
      },
      {
        "h2": "Class 3000 Union Working Pressure vs Temperature, MSS SP-83 (psi)",
        "paragraphs": ["Non-shock working pressure for threaded-end Class 3000 unions, by grade. The °C column is the °F value converted. To get bar, multiply psi by 0.0689."],
        "table": {
          "caption": "Non-shock working pressure of Class 3000 stainless unions with threaded ends, MSS SP-83, as published by Wermac (psi)",
          "head": ["°F", "°C", "F304", "F316", "F304L / F316L"],
          "rows": [
            ["100", "38", "2915", "2915", "2430"],
            ["200", "93", "2430", "2510", "2050"],
            ["300", "149", "2140", "2265", "1835"],
            ["400", "204", "1905", "2080", "1670"],
            ["500", "260", "1770", "1935", "1545"],
            ["600", "316", "1680", "1830", "1460"],
            ["650", "343", "1650", "1800", "1420"],
            ["700", "371", "1630", "1750", "1390"],
            ["750", "399", "1610", "1710", "1360"],
            ["800", "427", "1595", "1680", "1330"],
            ["850", "454", "1575", "1645", "1300"],
            ["900", "482", "1555", "1595", "–"],
            ["950", "510", "1515", "1565", "–"],
            ["1000", "538", "1300", "1470", "–"]
          ]
        }
      },
      {
        "h2": "What the Pressure Table Tells a Buyer",
        "paragraphs": [
          "The ratings are Wermac's, taken from MSS SP-83. If your order names SP-83-2025, check the figures against that edition before you fix the grade.",
          "The low-carbon grades carry less. At 100 °F an F304L or F316L union is rated 2430 psi against 2915 psi for F304 or F316, because the L grades have a lower specified strength. They are chosen where the union will be welded, since low carbon resists corrosion next to the weld.",
          "Above 850 °F the table gives no figure for the L grades, so do not use them there. Every grade loses rating as it heats: F316 falls from 2915 psi at 100 °F to 1830 psi at 600 °F. Check your design point against the right column before you fix the grade. For a union with different end sizes see the [reducing union](/forged-fittings/reducing-union/)."
        ]
      },
      {
        "h2": "Worked Check: 120 bar at 200 °C",
        "paragraphs": ["The table has no 200 °C row. The next row up is 400 °F (204 °C), and ratings only fall as the temperature rises, so reading that row is the cautious choice."],
        "table": {
          "caption": "Class 3000 threaded union at 400 °F (204 °C) against a 120 bar design pressure (psi × 0.0689 = bar)",
          "head": ["Grade", "Rating at 400 °F (psi)", "In bar", "Against 120 bar"],
          "rows": [
            ["F304", "1905", "131.3", "Passes"],
            ["F316", "2080", "143.3", "Passes"],
            ["F304L / F316L", "1670", "115.1", "Fails"]
          ]
        },
        "bullets": [
          "F304 or F316 clears 120 bar at this temperature; F304L and F316L do not.",
          "If the line needs a low-carbon grade, the class or the design point has to change; ask about Class 6000 in your RFQ."
        ]
      },
      {
        "h2": "Threaded or Socket Weld Ends",
        "paragraphs": [
          "SP-83 unions come with either end. Threaded ends need no welding at the union itself. Socket weld ends are welded to the pipes, and only the joint at the nut opens afterwards."
        ],
        "bullets": [
          "Threaded: female NPT to ASME B1.20.1; say so, so that a BSP thread is not assumed.",
          "Socket weld: give the pipe schedule, so that socket and bore suit the pipe."
        ]
      },
      {
        "h2": "Union Checks on Delivery",
        "bullets": [
          "The nut runs onto its thread by hand before any spanner touches it.",
          "Seating faces of both ends clean, without dents or scratches.",
          "Marks on each piece agree with the order; SP-83 includes marking rules.",
          "Grade on the certificate as ordered: an F316L union marked F316 is a different part."
        ]
      },
      {
        "h2": "Union Selection Mistakes",
        "bullets": [
          "Reading the 100 °F row for a hot line.",
          "An L-grade union above 850 °F (454 °C), where the table gives it no rating.",
          "Asking only for \"Class 3000\": SP-83-2025 has Class 6000 too, and the end type must be stated as well.",
          "A coupling beside a pump or meter that will need taking out."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": ["https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-83-2025_mar2025.pdf"]
  },
  'forged-fittings/weldolet': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "Weldolet or Welding Outlet: a Butt-Weld Branch on the Run Pipe",
        "paragraphs": [
          "Weldolet® is a registered name of Bonney Forge; the generic name is welding outlet. It is a forged branch fitting that sits on a hole cut in the run pipe. Its base is shaped to the curve of the run and welded to it, and the top is bevelled to take a butt weld to the branch pipe. The design is covered by MSS SP-97, and the fitting carries its own reinforcement, so no separate pad is needed around the branch.",
          "Use it where the branch is too small for a full tee on a large header, or where a butt-welded branch is required. For a socket weld branch see the [socket weld outlet](/forged-fittings/sockolet/), and for a threaded one the [threaded outlet](/forged-fittings/threadolet/)."
        ]
      },
      {
        "h2": "Welding Outlet Height A, Size on Size, Standard Weight (mm)",
        "paragraphs": [
          "A is the height of the fitting from its base to the branch weld end. The values below are for standard weight, size-on-size fittings, as published by Wermac from Bonney Forge data."
        ],
        "table": {
          "caption": "Weldolet (welding outlet) height A, standard weight, size on size, by branch NPS (mm)",
          "head": ["Branch NPS", "Height A", "Branch NPS", "Height A"],
          "rows": [
            ["1/2", "19.05", "5", "57.15"],
            ["3/4", "22.23", "6", "60.30"],
            ["1", "26.99", "8", "69.85"],
            ["1-1/4", "31.75", "10", "77.79"],
            ["1-1/2", "33.34", "12", "85.73"],
            ["2", "38.10", "14", "88.90"],
            ["2-1/2", "41.28", "16", "93.66"],
            ["3", "44.45", "18", "103.19"],
            ["3-1/2", "50.80", "20", "117.48"],
            ["4", "50.80", "24", "136.53"]
          ]
        }
      },
      {
        "h2": "Branch Height on the Drawing, and the Root Gap",
        "paragraphs": [
          "The fitting is raised off the run pipe before welding, using spacers such as welding rods, so the gap between the run and the base is even all round. That gap is the root gap X. The height of the branch weld end above the run centreline is then L = run pipe centreline to outside + X + A. Put that L on the isometric, not A alone.",
          "Example: a 2 inch size-on-size standard weight outlet has A = 38.10 mm. On a run pipe whose outside surface sits 30.2 mm above its centreline (NPS 2, 60.33 mm OD), with a 1.6 mm gap, the branch end sits at about 30.2 + 1.6 + 38.1 = 69.9 mm. Heights for reducing combinations differ, so ask for them on the quotation."
        ]
      },
      {
        "h2": "Name Both Schedules When They Differ",
        "paragraphs": [
          "When the run and branch have the same schedule, the outlet is named by branch size and schedule: a 16 inch standard weight header with a 6 inch standard weight branch takes a 6 inch standard weight fitting. When they differ, give both, for example 16 inch extra strong × 6 inch standard weight, because the run wall sets the reinforcement and the branch end must match the branch pipe wall.",
          "Do not treat Schedule 40 as the same as standard weight above NPS 10, or Schedule 80 as extra strong above NPS 8: in those sizes the scheduled pipe is heavier. Check walls on the [pipe schedule chart](/pipe-schedule-chart/)."
        ]
      },
      {
        "h2": "Weldolet Within MSS SP-97",
        "paragraphs": [
          "MSS revised SP-97 in 2025. Of the three end types it covers, the weldolet is the butt-weld one: the [sockolet](/forged-fittings/sockolet/) has a socket and the [threadolet](/forged-fittings/threadolet/) a female thread. The same standard takes in outlets set at 45°, the [latrolet](/forged-fittings/latrolet/) type."
        ]
      },
      {
        "h2": "Worked RFQ: 12 in STD Header, 3 in XS Branch",
        "paragraphs": [
          "\"Welding outlet, MSS SP-97, run 12 in STD × branch 3 in XS, ASTM A182 F316L, 6 nos, EN 10204 3.1 certificate, branch bevel to our welding procedure.\" The walls differ, so both are named. The 44.45 mm figure in the table is for a standard weight 3 in outlet on a 3 in run; for an extra strong branch on a 12 in run, the height comes from the maker."
        ],
        "bullets": [
          "Branch height on the isometric: 12 in run centreline to outside, plus the root gap, plus the A the maker gives.",
          "Bevel: the branch end must suit the 3 in XS wall; state the bevel your welding procedure uses."
        ]
      },
      {
        "h2": "Weldolet Checks Before Fit-Up",
        "bullets": [
          "Base contour offered to the run pipe shows an even gap all round.",
          "Branch bevel and bore suit the branch pipe schedule.",
          "Size, schedules and material marked; SP-97 includes marking.",
          "Certificate grade as ordered."
        ]
      },
      {
        "h2": "Weldolet Mistakes",
        "bullets": [
          "Using the standard weight heights for an extra strong or heavier outlet; the table covers standard weight only.",
          "Putting A alone on the isometric instead of the branch height L.",
          "Naming one schedule when the run and branch walls differ."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-97-2025_mar2025.pdf",
      "https://www.wermac.org/fittings/olets_general.html"
    ]
  },
  'forged-fittings/sockolet': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "Sockolet or Socket Weld Outlet: a Small Branch With a Socket",
        "paragraphs": [
          "Sockolet® is a registered name of Bonney Forge; the generic name is socket weld outlet. Like a [welding outlet](/forged-fittings/weldolet/), it is welded on a hole in the run pipe, with a base shaped to the run. The difference is the top: a socket that takes the branch pipe and a fillet weld, sized to ASME B16.11, with the fitting design to MSS SP-97.",
          "It is the usual way to take a small vent, drain or instrument branch off a larger header, where a [reducing tee](/forged-fittings/reducing-tee/) would mean cutting the header and adding two butt welds. For a screwed branch use the [threaded outlet](/forged-fittings/threadolet/)."
        ]
      },
      {
        "h2": "Socket Weld Outlet Height A, Class 3000, Size on Size (mm)",
        "paragraphs": [
          "A is the height of the fitting from its base to the top of the socket, as published by Wermac from Bonney Forge data. The socket itself, bore and depth, follows ASME B16.11 for the branch NPS."
        ],
        "table": {
          "caption": "Sockolet (socket weld outlet) Class 3000 height A by branch NPS, size on size (mm)",
          "head": ["Branch NPS", "Height A", "Branch NPS", "Height A"],
          "rows": [
            ["1/2", "25.40", "2-1/2", "39.68"],
            ["3/4", "26.98", "3", "44.45"],
            ["1", "33.33", "3-1/2", "42.86"],
            ["1-1/4", "33.33", "4", "47.62"],
            ["1-1/2", "34.92", "5", "61.91"],
            ["2", "38.10", "6", "68.26"]
          ]
        }
      },
      {
        "h2": "Pull the Pipe Back Before You Weld",
        "paragraphs": [
          "When the branch pipe goes into the socket, it should not touch the bottom. The published bottoming clearance is at least 1/16 inch (1.6 mm). It lowers the stress at the root of the fillet weld as the weld metal cools and leaves room for the pipe and fitting to expand differently. Mark the pipe at full insertion, then withdraw it by the clearance before tacking.",
          "Socket weld outlets are made in Class 3000 and 6000 (and 9000). Match the class to the branch pipe wall in the same way as other B16.11 socket weld fittings: Class 3000 with Schedule 80, Class 6000 with Schedule 160. The [ASME B16.11 guide](/blog/asme-b16-11-forged-fittings-guide/) has the full class table."
        ]
      },
      {
        "h2": "What MSS SP-97-2025 Covers",
        "paragraphs": [
          "MSS published the 2025 edition of SP-97 in March 2025. It sets dimensions, finish, tolerances, testing, marking, material and minimum strength for 90° and 45° integrally reinforced forged branch outlets, whether butt-welding, socket-welding or threaded. The sockolet is the socket weld member of that family; the [weldolet](/forged-fittings/weldolet/) and [threadolet](/forged-fittings/threadolet/) are the other two."
        ]
      },
      {
        "h2": "Worked RFQ: 3/4 in Branch on a 6 in Header",
        "paragraphs": [
          "\"Socket weld outlet, MSS SP-97, Class 3000, run 6 in Sch 40 × branch 3/4 in for Sch 80 pipe, ASTM A182 F316L, 10 nos, EN 10204 3.1 certificate.\" The run size fixes the curve of the base; the branch size fixes the socket."
        ],
        "bullets": [
          "Socket: the B16.11 bore for NPS 3/4 is 27.05–27.30 mm, at least 13 mm deep (Wermac).",
          "Run size: the base contour is made for the run, so name it with its schedule.",
          "The height of a reducing pair such as 6 × 3/4 is the maker's figure, not the size-on-size value in the table."
        ]
      },
      {
        "h2": "Sockolet or Another Outlet",
        "bullets": [
          "Butt-welded branch: [weldolet](/forged-fittings/weldolet/).",
          "Branch taken off the outside of an elbow: [elbolet](/forged-fittings/elbolet/).",
          "Branch leaving the run at 45°: [latrolet](/forged-fittings/latrolet/); the 2025 edition covers 45° outlets as well as 90°."
        ]
      },
      {
        "h2": "Sockolet Checks Before Welding",
        "bullets": [
          "Base sits on an offcut of the run pipe without rocking.",
          "An offcut of branch pipe enters the socket; depth at least the B16.11 figure.",
          "Class, size and material marked; SP-97 includes marking.",
          "Certificate grade the same as the run and branch material on the order."
        ]
      },
      {
        "h2": "Sockolet Mistakes",
        "bullets": [
          "Giving the branch size only; the base cannot be shaped without the run size.",
          "Putting the size-on-size height for a reducing outlet on the isometric.",
          "Picking the class from the line pressure instead of from the branch pipe wall."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-97-2025_mar2025.pdf",
      "https://www.wermac.org/fittings/olets_general.html",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html"
    ]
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
  'forged-fittings/threaded-boss': {
    "updated": "2026-12-19",
    "sections": [
      {
        "h2": "What a Threaded Boss Does",
        "paragraphs": [
          "A threaded boss is welded onto a run pipe or a vessel wall over a hole, and its female thread takes an instrument, a vent or drain valve, a plug or a small branch nipple. It is one of the outlet fittings in ASME B16.11, the standard for forged socket-welding and threaded fittings.",
          "The name causes mix-ups because three different parts give the same kind of outlet: a boss, a [half coupling](/forged-fittings/half-coupling/) or a [threadolet](/forged-fittings/threadolet/). The sections below set out where each one is defined and what the RFQ has to say."
        ]
      },
      {
        "h2": "Where Bosses Sit in ASME B16.11-2021",
        "paragraphs": [
          "The 2021 edition, issued on 19 September 2022, groups fittings into tables by end type. ASME's published contents list these tables for bosses and their neighbours."
        ],
        "table": {
          "caption": "ASME B16.11-2021 tables that cover bosses, from ASME's published contents",
          "head": ["Table", "Title in the standard", "What it means for a boss order"],
          "rows": [
            ["1.1.1-1", "Types of Fittings by Class Designation and NPS Size Range", "Check that the class and NPS you want exist for a boss"],
            [
              "2.1.1-1",
              "Correlation of Fittings Class With Schedule Number or Wall Designation of Pipe for Calculation of Ratings",
              "Shows which pipe wall each class is rated against"
            ],
            ["6.1-2", "Socket-Welding Couplings, Bosses, Caps, and Couplets", "Socket-weld boss dimensions"],
            ["6.1-5", "Threaded Couplings, Bosses, Caps, and Couplets", "Threaded boss dimensions"]
          ]
        },
        "subsections": [
          {
            "h3": "Classes and editions",
            "paragraphs": [
              "ASME gives the threaded classes as 2000, 3000 and 6000 and the socket-weld classes as 3000, 6000 and 9000; Table 1.1.1-1 says which of them apply to a boss. ASME has scheduled the next edition for 2026, so name the edition on the order."
            ]
          }
        ]
      },
      {
        "h2": "Boss, Half Coupling or Threadolet?",
        "table": {
          "caption": "Three threaded outlet fittings compared",
          "head": ["Fitting", "Standard", "How it meets the run", "Order it when"],
          "rows": [
            ["Threaded boss", "ASME B16.11, Table 6.1-5", "Welded to the run or vessel over a hole", "The drawing names a boss"],
            [
              "Half coupling",
              "ASME B16.11, Table 6.1-5",
              "Plain end welded on, usually with a fillet weld round the base",
              "A simple threaded outlet on a smaller header is wanted"
            ],
            ["Threadolet", "MSS SP-97", "Contoured base welded to the run; thread just inside the top", "A reinforced branch outlet is specified, often on a larger header"]
          ]
        },
        "paragraphs": [
          "The [boss](/forged-fittings/boss/) page covers the part in general, and the [socket weld boss](/forged-fittings/socket-weld-boss/) page the socket-weld version."
        ]
      },
      {
        "h2": "What a Threaded Boss RFQ Must Say",
        "bullets": [
          "The word boss, so that it is not read as a half coupling.",
          "NPS of the outlet, and the class from your piping class sheet.",
          "Thread: female NPT to ASME B1.20.1, unless the drawing names another.",
          "Grade: ASTM A182 F304, F304L, F316 or F316L, chosen to suit the run pipe or vessel material.",
          "The drawing, if the base is shaped to the run or the height is set by insulation or a valve."
        ],
        "paragraphs": ["Example: \"Threaded boss, ASME B16.11, NPS 1/2, Class 3000, female NPT (ASME B1.20.1), A182 F316L, 20 nos, drawing attached, EN 10204 3.1 certificate.\""],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      },
      {
        "h2": "Checks When Threaded Bosses Arrive",
        "bullets": [
          "Outlet thread tried with an NPT plug gauge.",
          "Dimensions against the drawing, or against Table 6.1-5 of the edition on the order.",
          "If the drawing shows a shaped base, offer it up to a short length of the run pipe; it should sit without rocking.",
          "Grade on the 3.1 certificate the same as the order."
        ]
      },
      {
        "h2": "Common Threaded Boss Mistakes",
        "bullets": [
          "Ordering a boss from a drawing that shows a threadolet, or the reverse; the two follow different standards.",
          "Leaving out the class, which B16.11 needs to fix the dimensions.",
          "Assuming a BSPT thread: B16.11 threaded fittings are cut to ASME B1.20.1 (NPT), so any other thread must be named and agreed in writing."
        ]
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_thd_couplings.html",
      "https://www.blog.projectmaterials.com/quick-answers/pipe-fittings/what-is-coupling/",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"
    ]
  },
  'forged-fittings/boss': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "Threaded Boss or Socket Weld Boss",
        "paragraphs": [
          "Both are short forged outlets welded onto the run, and both are dimensioned in ASME B16.11; each type is covered on a separate page: [threaded boss](/forged-fittings/threaded-boss/) and [socket weld boss](/forged-fittings/socket-weld-boss/). What differs is how the branch joins them: a threaded boss takes a male NPT part screwed into it, and a socket weld boss takes the branch pipe in a socket that is closed with a fillet weld."
        ],
        "table": {
          "caption": "Threaded and socket weld bosses side by side (rating walls from Engineering ToolBox; table numbers from the ASME B16.11-2021 contents)",
          "head": ["Point", "Threaded boss", "Socket weld boss"],
          "rows": [
            ["Branch joint", "Male NPT part screwed into the outlet", "Branch pipe set in a socket and fillet-welded"],
            ["A Class 3000 rating assumes", "Schedule 160 pipe", "Schedule 80 pipe"],
            ["Dimension table, B16.11-2021", "6.1-5", "6.1-2"],
            ["Taking the branch off later", "Unscrew it", "Cut the weld out"]
          ]
        }
      },
      {
        "h2": "One Class Number, Two Pipe Walls",
        "paragraphs": [
          "ASME B16.11 rates each class against a pipe wall, in Table 2.1.1-1 of the 2021 edition, and the pairing moves one step between the two end types. Engineering ToolBox sets it out for B16.11 fittings in general as below; which classes a boss itself is made in is a matter for Table 1.1.1-1."
        ],
        "table": {
          "caption": "Pipe wall each B16.11 class is rated against, by end type (Engineering ToolBox)",
          "head": ["Rating pipe wall", "Threaded fitting class", "Socket weld fitting class"],
          "rows": [
            ["Schedule 80 / XS", "2000", "3000"],
            ["Schedule 160", "3000", "6000"],
            ["XXS", "6000", "9000"]
          ]
        },
        "bullets": [
          "Read the table from the branch pipe wall, not from the class number.",
          "A Schedule 160 branch calls for Class 3000 on a threaded boss, but Class 6000 on a socket weld boss.",
          "So \"Class 3000 boss\" on its own has two readings; settle the end type before the enquiry goes out."
        ]
      },
      {
        "h2": "When a Boss Is the Wrong Part",
        "bullets": [
          "The branch calculation asks for a reinforced connection: order the MSS SP-97 outlet the drawing shows, a [weldolet](/forged-fittings/weldolet/), [sockolet](/forged-fittings/sockolet/) or [threadolet](/forged-fittings/threadolet/).",
          "The drawing shows a half coupling: B16.11 lists half couplings as their own item, so do not swap in a boss without the designer agreeing.",
          "The branch must come apart for maintenance: put a union or a flanged joint in the branch line; the boss itself stays welded to the run."
        ]
      },
      {
        "h2": "Making Up a Socket Weld Boss",
        "paragraphs": [
          "Before the fillet weld, the branch pipe is pushed to the socket bottom, marked, and drawn back about 1.6 mm so that it does not bottom out. The 2021 edition of B16.11 has a figure on this, Figure 6.2.7-1, Welding Gap and Minimum Flat Dimensions for Socket-Welding Fittings.",
          "On a threaded boss the outlet thread is NPT to ASME B1.20.1. Weld the boss to the run first and gauge the thread after it has cooled, before anything is screwed in."
        ]
      },
      {
        "h2": "Writing the Boss Enquiry",
        "paragraphs": [
          "Example: \"Boss, socket weld, ASME B16.11, NPS 3/4 outlet, Class 3000 for a Schedule 80 branch, ASTM A182 F316L, 12 pieces, drawing attached, 3.1 certificate to EN 10204.\" Each item answers a question the quotation would otherwise come back with."
        ],
        "bullets": [
          "End type, threaded or socket weld; without it the class is ambiguous.",
          "Outlet NPS and class, with the branch pipe schedule as a cross-check.",
          "Run pipe or vessel size and wall, plus a drawing if the base must follow the curve.",
          "Grade to suit the run material."
        ]
      },
      {
        "h2": "Receiving Checks for Bosses",
        "bullets": [
          "Marks on the part: B16.11 has its own marking section (Section 4), so compare the size and class stamped on it with the order.",
          "Socket weld boss: an offcut of the branch pipe slides into the socket; depth against the drawing or Table 6.1-2.",
          "Threaded boss: an NPT plug gauge enters the outlet within its tolerance.",
          "Certificate: grade, heat number and quantity agree with the order and the parts."
        ]
      },
      {
        "h2": "Boss Ordering Mistakes",
        "bullets": [
          "\"Class 3000 boss\" with no end type, when the two end types pair Class 3000 with different walls.",
          "A boss where the branch calculation asked for an SP-97 outlet.",
          "Choosing the end type without the piping class sheet, which may rule out threaded or socket weld joints for that service."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-97-2025_mar2025.pdf"
    ]
  },
  'forged-fittings/bleed-ring': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "How a Bleed Ring Works",
        "paragraphs": [
          "A bleed ring is a short, thick ring placed between two pipe flanges, with a gasket on each side. One or more ports are drilled radially through its edge, so the joint gains a permanent tapping for a drain, a vent, a sample point or an instrument, with no cutting or welding on the pipe. Drip ring and vent ring are other names for it.",
          "Paired with a valve or a blind flange, it lets the crew release and drain the pressure held in a section before the flange is opened, which is how it helps when a leaking valve has to be changed."
        ]
      },
      {
        "h2": "Bleed Ring Bore and Outside Diameter by Class (mm)",
        "paragraphs": [
          "Wermac publishes these sizes for NPS 1 to 12. The bore is one figure per size, while the outside diameter changes with the flange class, because the ring has to fit inside the bolts."
        ],
        "table": {
          "caption": "Bleed ring bore (ID) and outside diameter (OD) by ASME pressure class, as published by Wermac (mm)",
          "head": ["NPS", "ID", "OD Class 150", "OD Class 300", "OD Class 600", "OD Class 900", "OD Class 1500"],
          "rows": [
            ["1", "28.6", "63.5", "69.9", "69.9", "76.2", "76.2"],
            ["1-1/2", "41.3", "82.6", "92.1", "92.1", "95.3", "95.3"],
            ["2", "54", "101.6", "108", "108", "139.7", "139.7"],
            ["2-1/2", "63.5", "120.7", "127", "127", "161.9", "161.9"],
            ["3", "79.4", "133.4", "146.1", "146.1", "165.1", "171.5"],
            ["4", "104.8", "171.5", "177.8", "190.5", "203.2", "206.4"],
            ["6", "155.6", "219.1", "247.7", "263.5", "285.8", "279.4"],
            ["8", "203.2", "276.2", "304.8", "317.5", "355.6", "349.3"],
            ["10", "257.2", "336.6", "358.8", "396.9", "431.8", "431.8"],
            ["12", "304.8", "406.4", "419.1", "450.9", "492.1", "514.4"]
          ]
        },
        "bullets": [
          "Wermac notes that the bore depends on the inside diameter of the pipe or fitting, so state your bore on the order.",
          "Its standard gasket face finish is machined serrated, 125–250; any other finish has to be specified."
        ]
      },
      {
        "h2": "Why the OD Changes With Class",
        "paragraphs": [
          "For Class 150, every OD in the table equals the flange bolt circle minus one bolt-hole diameter, to within 0.1 mm, using the ASME B16.5 Class 150 values on our [flange dimension chart](/flange-dimension-chart/). At NPS 2 that is 120.6 − 19.0 = 101.6 mm; at NPS 6, 241.3 − 22.2 = 219.1 mm. In other words, the ring reaches out to the inner edge of the bolt holes; on a Class 300 flange of the same NPS the bolt pattern is bigger, so the ring grows too, to 108 mm against 101.6 mm at NPS 2."
        ]
      },
      {
        "h2": "Ports, Faces and Thickness",
        "bullets": [
          "Ports: 1/2 in or 3/4 in, threaded NPT or socket weld, are the usual sizes. One port is standard and more can be added; Wermac notes that the buyer must give the position of each port.",
          "Larger ports: possible, but the ring may need to be thicker to take them.",
          "Thickness: USA Industries gives 1-1/2 in (38.1 mm) as typical. Add it, and the second gasket, to the stud length; the [flange bolt chart](/flange-bolt-chart/) covers the bolting of the flange pair itself.",
          "Faces: flat or raised to match the flanges, or a ring-joint groove. USA Industries lists flat and raised faces from Class 150 to 1500, and ring joint up to Class 2500."
        ]
      },
      {
        "h2": "Bleed Ring or Something Else?",
        "bullets": [
          "Access to drain, vent, sample or measure at a joint: a bleed ring.",
          "Shutting the line off: a [spectacle blind](/flanges/spectacle-blind-flanges/) or a [blind flange](/flanges/blind-flanges/). A bleed ring alone does not isolate, because its bore is open.",
          "Filling a gap between flanges, with no port: a [spacer ring](/forged-fittings/spacer-ring/).",
          "A permanent small branch rather than a tapping at a joint: an outlet welded on the pipe, such as a [sockolet](/forged-fittings/sockolet/)."
        ]
      },
      {
        "h2": "Writing the Bleed Ring Enquiry",
        "paragraphs": [
          "Example: \"Bleed ring for NPS 2 Class 300 raised-face flanges, bore 54 mm, one 3/4 in NPT port at 12 o'clock, 316L, serrated 125–250 finish on both faces, 6 nos.\" Ask for the ring thickness in the quotation, so that the stud length can be worked out before the shutdown."
        ],
        "bullets": [
          "Flange NPS, class and face type, for both mating flanges.",
          "Bore, from the inside diameter of the pipe or fitting.",
          "Ports: number, size, NPT or socket weld, and where each one points.",
          "Material, matching the line."
        ]
      },
      {
        "h2": "Checks Before Fitting",
        "bullets": [
          "Outside diameter clears the bolts: offered up to a flange, the ring sits inside the holes.",
          "Bore checked against the pipe inside diameter given on the order.",
          "Port threads gauged; socket weld ports clean and to size.",
          "Both faces free of scratches across the serrations.",
          "Studs long enough for the ring, two gaskets and both flanges."
        ]
      },
      {
        "h2": "Bleed Ring Mistakes",
        "bullets": [
          "Ordering by pipe size alone; without the class, the OD cannot be fixed.",
          "Re-using the old studs; the extra ring and gasket need longer ones.",
          "Treating the ring as an isolation device.",
          "Leaving the port position to the maker when a valve or gauge has to clear a support."
        ],
        "cta": {
          "label": "Request a bleed ring quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": ["https://www.wermac.org/flanges/flanges_bleed-ring_drip-ring.html", "https://usaindustries.com/bleed-rings-drip-rings-vent-rings/"]
  },
};
