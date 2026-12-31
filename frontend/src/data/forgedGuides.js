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
// Batch 2026-12-20 (Phase 3 batch 3): ASME's B16.11-2021 contents PDF, MSS press release for SP-97-2025 (19 Mar 2025)
// and Engineering ToolBox d_33 and d_750 (NPT), opened 2026-12-19/20; Wermac olet, thredolet, sockolet, latrolet,
// elbolet, socket weld tee/cross, socket weld cap and threaded tee pages saved 2026-12-05. Class 150 flange values from
// chartGuides.js. mm = inches x 25.4; socket clearance = bore - pipe OD; depth after the gap = J - 1.6 mm;
// 45 degree branch length = 1.414 x rise.
// Batch 2026-12-24 (thin pages, batch B): coupolet, nipolet, sweepolet, barrel nipple, close nipple, spacer ring. All opened 2026-12-24:
// Bonney Forge catalogue W-4-2020 (sizes in inches x 25.4), its product pages and the WFI product brochure (Vesselet heights, ordering data);
// IS 1239 (Part 2):2011 Table 2, IS 554:1999 Table 1 and IS 15105:2002 clauses 10.1.9, 10.2.2-10.2.4 (law.resource.org); ASTM A733-25 store page;
// Bluefin stainless nipple sheet 2026; Engineering ToolBox NPT and class/schedule pages; Wermac spade and ring spacer pages (ASME B16.48);
// ASME contents lists of B16.11-2021, B16.48-2015, B31J-2023 and B31.3-2022. Worked out here: plain centre = length - two useful threads;
// gap = length - two make-ups; wall under thread = (IS 554 minor diameter - bore) / 2; ring weight at 7.93 g/cm3. Drawings in public/diagrams are ours.
// Batch 2026-12-24 (pages that named the wrong standard): hex nipple, reducing nipple, both swage nipples, 180 degree return bend, adapter,
// male adapter. ASME's contents list of B16.11-2021 has none of them. All opened 2026-12-24: IS 1239 (Part 2):2011 Tables 5, 28 and 29 and IS 554:1999
// (law.resource.org); ISO 4144:2003 preview pages, Tables 1 to 3 (standards.iteh.ai); ASTM store pages A182-26b, A403-26b, A479-26; Wermac swage nipple
// (MSS SP-95), reducer and return bend (ASME B16.9) charts, end codes and TF/BF text; Engineering ToolBox NPT, class/schedule and pipe size pages.
// Worked out here: bore = pipe OD - 2 walls; open area = (small bore / large bore) squared; offset = (large OD - small OD) / 2; gap between legs =
// centres - pipe OD; thread still showing = thread length - make-up. IS 1239 Table 28 prints the 25 NB hexagon as 20 mm; only 10 fits its length.
// Drawings in public/diagrams are ours.
// Batch 2026-12-25 (Phase 3 batch 4): hex union and reducing union from the Bonney Forge unions page (re-checked 2026-12-25),
// Engineering ToolBox d_750 (NPT) and the Wermac dim_thd_unions page saved 2026-12-05.
// The hex bushing, equal tee, pipe cap and round head plug tables are unchanged. mm = inches x 25.4.
const CTA = { label: 'Request a plug quotation', href: '/contact-us/' };
const CTA_F = { label: 'Request a fitting quotation', href: '/contact-us/' };
const SRC = 'Dimensions as published by Wermac from ASME B16.11; confirm them against the edition named on your order.';

export const FORGED_GUIDES = {
  'forged-fittings/bull-plug': {
    "updated": "2026-12-31",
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
        "h2": "Which Class Do You Order for a Bull Plug?",
        "paragraphs": [
          "The published B16.11 plug table has one length and one head diameter for each NPS. It has no separate columns for Class 3000 and Class 6000, as elbows and couplings have. So the plug line on your order gives the standard, the NPS, the thread and the grade, and you add the class of the fitting the plug goes into.",
          "Material is ASTM A182 F304, F304L, F316 or F316L. Take the same grade as the fitting around it."
        ]
      },
      {
        "h2": "Where Are Bull Plugs Used?",
        "bullets": [
          "The closed end of a small header or manifold.",
          "Drain and vent stubs that are opened only at a long shutdown.",
          "The free outlet of a tee, cross or [half coupling](/forged-fittings/half-coupling/) kept for a later branch.",
          "Test points that are closed for good after the pressure test.",
          "Spare tappings on skids and vessels, so that dirt stays out until they are used."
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
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Three Head Types, One Thread",
        "paragraphs": [
          "B16.11 threaded plugs come with three heads: hex, square or round. Under each head is the same male NPT thread; the head decides how you grip the plug and how far it stands out. The round head type is the one many buyers call a [bull plug](/forged-fittings/bull-plug/): a solid plug, plain round head, and nothing like a countersunk or flush plug."
        ]
      },
      {
        "h2": "Head Size by Type, ASME B16.11 (mm)",
        "paragraphs": ["Each column is the dimension you grip by. The round head is far the biggest, since its diameter follows the pipe OD; the square head is the smallest."],
        "table": {
          "caption": "Plug heads compared (Wermac's ASME B16.11 figures, mm): hex flats F, square least flats B, round head diameter D",
          "head": ["NPS", "Hex, F", "Square, B", "Round, D"],
          "rows": [
            ["1/2", "22", "14", "21"],
            ["3/4", "27", "16", "27"],
            ["1", "35", "21", "33"],
            ["1-1/4", "44.5", "24", "43"],
            ["1-1/2", "51", "28", "48"],
            ["2", "63.5", "32", "60"],
            ["2-1/2", "76", "36", "73"],
            ["3", "89", "41", "89"]
          ]
        }
      },
      {
        "h2": "Choosing Between Them",
        "paragraphs": [
          "The head sizes come from Wermac, which takes them from ASME B16.11; confirm them in whichever edition your order specifies.",
          "Choose the head for the tool you will use and the room around the port. A hex head suits a port opened often, since any spanner fits it. A square head is compact, for tight corners and older plant built around square-head plugs. A round head has no flats and stands out furthest; it is chosen when the plug should look and behave like a closed pipe end. The [hex plug](/forged-fittings/hex-plug/), [square head plug](/forged-fittings/square-head-plug/) and [bull plug](/forged-fittings/bull-plug/) pages each give the dimension table for their own head."
        ]
      },
      {
        "h2": "Round Head Plug RFQ Checklist",
        "bullets": [
          "Head (round, hex or square) and NPS.",
          "Thread: NPT to ASME B1.20.1, or the form your drawing calls for.",
          "Material: ASTM A182 F316L, F316, F304L or F304; other grades can be quoted from your RFQ.",
          "Quantity, the service conditions, and a 3.1 certificate (EN 10204) with each lot."
        ],
        "cta": {
          "label": "Request round head plugs",
          "href": "/contact-us/"
        }
      }
    ]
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
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Hex Head Bushing at a Glance",
        "paragraphs": [
          "A hex bushing goes into a female outlet that is bigger than the part you want to fit there. A spanner on its hexagon drives the male thread home, and its own female thread then takes the smaller part: a gauge, a small valve or a smaller pipe. It steps a threaded outlet down inside the outlet itself, instead of adding a reducing fitting to the line."
        ]
      },
      {
        "h2": "Hex Head Bushing Dimensions, ASME B16.11 (mm)",
        "paragraphs": [
          "Column E gives the shortest male thread allowed; column C, the lowest the hexagon may be; column F, the spanner size across its flats. Each row is read by the size of the male end."
        ],
        "table": {
          "caption": "Hex bushings to ASME B16.11 by male-end NPS: shortest thread E, lowest hex C and flats F, in mm (Wermac's figures)",
          "head": ["NPS (male end)", "E, thread", "C, hex", "F, flats"],
          "rows": [
            ["1/2", "14", "5", "22"],
            ["3/4", "16", "6", "27"],
            ["1", "19", "6", "35"],
            ["1-1/4", "21", "7", "44.5"],
            ["1-1/2", "21", "8", "51"],
            ["2", "22", "9", "63.5"],
            ["2-1/2", "27", "10", "76"],
            ["3", "28", "10", "89"],
            ["4", "32", "13", "117.5"]
          ]
        }
      },
      {
        "h2": "The One-Size Caution",
        "paragraphs": [
          "Wermac is the source of these figures, which come from ASME B16.11. Compare them with the B16.11 edition named in your order before they go on a drawing.",
          "Wermac's bushing page adds a warning: a hex head bushing of one-size reduction is not meant for service where harmful loads and forces work on it on top of internal pressure. A one-step bushing leaves little metal between its outer and inner threads. If the joint will carry vibration or the weight of a hanging valve, choose a [reducing coupling](/forged-fittings/reducing-coupling/) or a bigger reduction. The [bushing](/forged-fittings/bushing/) page sets the bushing hexagon beside that of a hex plug."
        ]
      },
      {
        "h2": "Checking Hex Bushings When They Arrive",
        "paragraphs": [
          "Three checks on arrival catch most faults. Put a vernier on the hexagon: it must be at least C high, which is only 6 mm at NPS 1 and 13 mm at NPS 4, so a short head is easy to miss by eye. Try a ring gauge or a mating fitting on the outer thread and a plug gauge in the bore thread, since both carry the joint. Last, compare the heat on the 3.1 certificate with the lot in hand before the bushings go into stores."
        ]
      },
      {
        "h2": "Hex Bushing RFQ Checklist",
        "bullets": [
          "Both sizes, male end first: for example 1 × 1/2.",
          "Thread form: NPT (ASME B1.20.1) if the drawing names no other.",
          "Grade: F316L, F316, F304L or F304 to ASTM A182; for anything else, ask in the RFQ.",
          "How many of each size, with a 3.1 certificate (EN 10204) for every lot."
        ],
        "cta": {
          "label": "Ask for a hex bushing quote",
          "href": "/contact-us/"
        }
      }
    ]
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
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "What an Equal Tee Is, and the Three Numbers That Size It",
        "paragraphs": [
          "Three outlets of one NPS make an equal tee: two in line on the run and a branch at 90°. For a threaded tee, ASME B16.11 fixes its size with three published figures: A, how far each outlet face sits from the middle of the tee; D, the outside diameter of the band round each end; and G, the least body wall. B and J, the least thread lengths a pipe must engage, complete the set.",
          "Moving up from Class 2000 to 3000 or 6000 leaves the thread alone. It adds metal around the thread, which makes the tee longer and thicker at the same NPS. The [forged cross](/forged-fittings/cross/) uses the same figures for its fourth outlet."
        ]
      },
      {
        "h2": "Threaded Equal Tee Dimensions by Class, ASME B16.11 (mm)",
        "paragraphs": ["Read along one class. B and J are the same in every class, so they appear once, in the final column."],
        "table": {
          "caption": "Threaded equal tees, ASME B16.11 (Wermac's figures, mm): A centre to outlet face, D band diameter, G least wall for each class, then least thread B / J",
          "head": ["NPS", "Class 2000: A, D, G", "Class 3000: A, D, G", "Class 6000: A, D, G", "Thread B / J"],
          "rows": [
            ["1/2", "28 / 33 / 3.18", "33 / 38 / 4.09", "38 / 46 / 8.15", "10.9 / 13.6"],
            ["3/4", "33 / 38 / 3.18", "38 / 46 / 4.32", "44 / 56 / 8.53", "12.7 / 13.9"],
            ["1", "38 / 46 / 3.68", "44 / 56 / 4.98", "51 / 62 / 9.93", "14.7 / 17.3"],
            ["1-1/4", "44 / 56 / 3.89", "51 / 62 / 5.28", "60 / 75 / 10.59", "17.0 / 18.0"],
            ["1-1/2", "51 / 62 / 4.01", "60 / 75 / 5.56", "64 / 84 / 11.07", "17.8 / 18.4"],
            ["2", "60 / 75 / 4.27", "64 / 84 / 7.14", "83 / 102 / 12.09", "19.0 / 19.2"],
            ["2-1/2", "76 / 92 / 5.61", "83 / 102 / 7.65", "95 / 121 / 15.29", "23.6 / 28.9"],
            ["3", "86 / 109 / 5.99", "95 / 121 / 8.84", "106 / 146 / 16.64", "25.9 / 30.5"],
            ["4", "106 / 146 / 6.55", "114 / 152 / 11.18", "114 / 152 / 18.67", "27.7 / 33.0"]
          ]
        }
      },
      {
        "h2": "Using the Table on a Layout",
        "paragraphs": [
          "Wermac took these figures from ASME B16.11. Confirm them in the particular edition your order calls up.",
          "Across the run a tee measures 2 × A, so a 1 inch Class 3000 tee is 88 mm long before any pipe goes in. Each pipe then screws in by at least its thread length, which shortens the gap between the two pipe ends by that much at each side. D is the figure for side clearance, beside insulation or a neighbouring line.",
          "Where the line already has a [90° elbow](/forged-fittings/90-degree-elbow/) in this class, the tee sits on the same centreline spacing. For a smaller branch, one [reducing tee](/forged-fittings/reducing-tee/) is enough; a [bushing](/forged-fittings/bushing/) screwed into the side outlet of an equal tee would add a joint."
        ]
      },
      {
        "h2": "Equal Tee RFQ Checklist",
        "bullets": [
          "One NPS for all three outlets, and the B16.11 class (2000, 3000 or 6000 for threaded ends).",
          "Ends: female NPT (ASME B1.20.1); for socket weld ends, the pipe schedule too; or the end on your drawing.",
          "Material: ASTM A182 F316L, F316, F304L or F304; ask about other grades in the RFQ.",
          "How many of each size, the design conditions (pressure and temperature), and a 3.1 certificate to EN 10204 per lot."
        ],
        "cta": {
          "label": "Send an equal tee RFQ",
          "href": "/contact-us/"
        }
      }
    ]
  },
  'forged-fittings/reducing-tee': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "How a Reducing Tee Size Is Written",
        "paragraphs": [
          "A reducing tee has a branch smaller than the run. Write the size in the order run × run × branch: 2 × 2 × 1 means a 2 inch run with a 1 inch branch. If the two run ends also differ, give all three in the order of your drawing, for example 2 × 1-1/2 × 1, and mark which end is which.",
          "Most small-bore reducing tees are socket weld. The socket for each end follows its own NPS, so the run sockets and the branch socket are sized from different rows of the table below. The class follows the pipe wall: Class 3000 socket weld suits Schedule 80 pipe and Class 6000 suits Schedule 160, as the [ASME B16.11 page](/asme-b16-11-forged-fittings/#class-and-schedule) explains."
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
          "Use it where the branch is too small for a full tee on a large header, or where a butt-welded branch is required. For a socket weld branch see the [socket weld outlet](/forged-fittings/sockolet/), and for a threaded one the [threaded outlet](/forged-fittings/threadolet/). Where the branch weld must be radiographed, or the line vibrates, compare the [sweepolet](/forged-fittings/sweepolet/), which is set into the run wall."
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
          "Socket weld outlets are made in Class 3000 and 6000 (and 9000). Match the class to the branch pipe wall in the same way as other B16.11 socket weld fittings: Class 3000 with Schedule 80, Class 6000 with Schedule 160. The [ASME B16.11 page](/asme-b16-11-forged-fittings/#class-and-schedule) has the full class table."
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
          "Drain, vent or valve take-off with the nipple built in, one weld less: [nipolet](/forged-fittings/nipolet/).",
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
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Cap or Plug: Which End Closure You Need",
        "paragraphs": [
          "A forged cap closes a pipe end from outside. The threaded type screws onto the male thread of the pipe; the socket weld type receives the pipe in its socket and is sealed by a single fillet weld at the outside. A [plug](/forged-fittings/hex-plug/) works the other way, screwing into a female thread in a fitting. So look at what is open: a bare pipe end needs a cap, an open fitting outlet needs a plug.",
          "Both kinds, threaded and socket weld, are listed in ASME B16.11 for Classes 3000 and 6000. Weld one on and it stays; screw one on and it can come off again, which suits a line due for extension."
        ]
      },
      {
        "h2": "Threaded Cap Dimensions, ASME B16.11 (mm)",
        "paragraphs": [
          "In this table A stands for the cap's overall length, D for its outside diameter and G for the least thickness of the closed end. The Class 3000 D figures for NPS 1/2 and 3/4 are left out, because the published values break the pattern of the rest."
        ],
        "table": {
          "caption": "Threaded caps by class (Wermac's ASME B16.11 figures, mm): length A, diameter D, closed-end wall G",
          "head": ["NPS", "Class 3000 cap: A / D / G", "Class 6000 cap: A / D / G"],
          "rows": [
            ["1/2", "32 / – / 6.4", "33 / 38 / 7.9"],
            ["3/4", "37 / – / 6.4", "38 / 44 / 7.9"],
            ["1", "41 / 44 / 9.7", "43 / 57 / 11.2"],
            ["1-1/4", "44 / 57 / 9.7", "46 / 64 / 11.2"],
            ["1-1/2", "44 / 64 / 11.2", "48 / 76 / 12.7"],
            ["2", "48 / 76 / 12.7", "51 / 92 / 15.7"],
            ["2-1/2", "60 / 92 / 15.7", "64 / 108 / 19.0"],
            ["3", "65 / 108 / 19.0", "68 / 127 / 22.4"],
            ["4", "68 / 140 / 22.4", "75 / 159 / 28.4"]
          ]
        }
      },
      {
        "h2": "Socket Weld Cap Dimensions, ASME B16.11 (mm)",
        "paragraphs": ["J is the least depth of the socket, Q the length of the cap and R its diameter. Class 6000 figures stop at NPS 2."],
        "table": {
          "caption": "Socket weld caps (Wermac's ASME B16.11 figures, mm): least socket depth J, then cap length Q and diameter R by class",
          "head": ["NPS", "Least depth J", "Class 3000: Q / R", "Class 6000: Q / R"],
          "rows": [
            ["1/2", "10", "19 / 32", "22 / 34"],
            ["3/4", "13", "23 / 38", "26 / 41"],
            ["1", "13", "26 / 45", "28 / 50"],
            ["1-1/4", "13", "28 / 55", "30 / 58"],
            ["1-1/2", "13", "30 / 65", "32 / 66.5"],
            ["2", "16", "36 / 75", "38 / 85"],
            ["2-1/2", "16", "38 / 92", "–"],
            ["3", "16", "42 / 110", "–"],
            ["4", "19", "48 / 140", "–"]
          ]
        }
      },
      {
        "h2": "Notes for the Drawing",
        "paragraphs": [
          "Wermac published every figure here from ASME B16.11; check each one with the edition cited in your order.",
          "Inside a threaded cap the least thread length matches other B16.11 threaded fittings of the same NPS: NPS 1 has 14.7 mm. At equal size a socket weld cap is shorter, 26 mm against 41 mm for NPS 1 in Class 3000, which helps on a short stub. As with any socket weld, the pipe goes fully in, then comes back about 1.6 mm, and only then is the joint welded. To join two pipes instead of closing one, use a [coupling](/forged-fittings/coupling/)."
        ]
      },
      {
        "h2": "Pipe Cap RFQ Checklist",
        "bullets": [
          "Size (NPS); class, either 3000 or 6000; end, female NPT to ASME B1.20.1 or a socket for welding.",
          "Socket weld caps: name the pipe schedule too. Schedule 80 pipe pairs with Class 3000; for Schedule 160 the cap is Class 6000.",
          "Material: ASTM A182 F316L, F316, F304L or F304, or ask for another grade in the RFQ.",
          "Quantity per size, with an EN 10204 3.1 certificate for every lot."
        ],
        "cta": {
          "label": "Get a pipe cap quotation",
          "href": "/contact-us/"
        }
      }
    ]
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
          "For Class 150, every OD in the table equals the flange bolt circle minus one bolt-hole diameter, to within 0.2 mm, using the ASME B16.5 Class 150 values on our [flange dimension chart](/flange-dimension-chart/). At NPS 2 that is 120.6 − 19.1 = 101.5 mm; at NPS 6, 241.3 − 22.2 = 219.1 mm. In other words, the ring reaches out to the inner edge of the bolt holes; on a Class 300 flange of the same NPS the bolt pattern is bigger, so the ring grows too, to 108 mm against 101.6 mm at NPS 2."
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
  'forged-fittings/socket-weld-boss': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "Where a Socket Weld Boss Fits",
        "paragraphs": [
          "A socket weld boss gives a welded line a permanent small connection. The base is welded to the header or shell around a drilled opening, and the branch pipe, set into the socket on top, is joined by a fillet weld. Each boss therefore adds two welds, and both need a place in the weld log and the inspection plan.",
          "Choose it where the piping class does not allow threaded joints, or where the branch will never come off. When a gauge or plug has to be removed again, the [threaded boss](/forged-fittings/threaded-boss/) is the better fit, and the [boss](/forged-fittings/boss/) page sets the two versions side by side."
        ]
      },
      {
        "h2": "Socket Depth and the Length Left After the Gap (mm)",
        "paragraphs": [
          "ASME B16.11-2021 puts socket weld bosses in Table 6.1-2 with couplings, caps and couplets. Wermac's B16.11 tables for socket weld tees and for caps carry identical socket bores and minimum depths, so the depth J below holds for a boss socket as well. The last column takes off the 1.6 mm withdrawal made before welding."
        ],
        "table": {
          "caption": "Minimum socket depth J by NPS from Wermac's B16.11 socket weld tables, J in inches (mm / 25.4), and pipe engagement left after a 1.6 mm withdrawal (mm)",
          "head": ["NPS", "Min socket depth J", "J in inches", "Engaged after the gap"],
          "rows": [
            ["1/2", "10", "0.39", "8.4"],
            ["3/4", "13", "0.51", "11.4"],
            ["1", "13", "0.51", "11.4"],
            ["1-1/4", "13", "0.51", "11.4"],
            ["1-1/2", "13", "0.51", "11.4"],
            ["2", "16", "0.63", "14.4"],
            ["2-1/2", "16", "0.63", "14.4"],
            ["3", "16", "0.63", "14.4"],
            ["4", "19", "0.75", "17.4"]
          ]
        },
        "bullets": [
          "Four sizes, NPS 3/4 to 1-1/2, share one 13 mm minimum, so the engaged length does not grow with the pipe across that range.",
          "B16.11 Table 1.1.1-1 says which classes and sizes exist for each fitting type; look a boss size up there before asking for it."
        ]
      },
      {
        "h2": "Branch Wall First, Then the Class",
        "paragraphs": [
          "A socket weld boss is ordered by class, and each class stands for a wall of branch pipe. In the B16.11 pairing that Engineering ToolBox sets out for socket welding, extra strong (Schedule 80) pipe takes Class 3000, Schedule 160 takes Class 6000 and double extra strong takes Class 9000. Look up the branch schedule in the line list first, then read the class across.",
          "Threaded fittings pair the same walls with lower class numbers, so a class copied from a threaded line list leaves a socket weld boss one wall step light. The [socket weld fittings](/forged-fittings/socket-weld-fittings/) overview deals with the other fittings in the family."
        ]
      },
      {
        "h2": "Fit-Up Sequence for the Branch Pipe",
        "bullets": [
          "Complete the base weld on the header first, let it cool, then clear scale and spatter out of the socket.",
          "Square-cut the branch pipe and take off the burr, so it slides in without force.",
          "Push the pipe in until it stops, mark it at the socket face, draw it out about 1.6 mm and check the mark has moved.",
          "Tack, look at the gap once more, and lay the fillet weld round the socket face.",
          "In B16.11-2021 this gap is drawn in Figure 6.2.7-1."
        ]
      },
      {
        "h2": "Boss or Sockolet on a Socket Weld Branch",
        "table": {
          "caption": "Socket weld boss against sockolet (standards as named in ASME's B16.11-2021 contents and the MSS SP-97-2025 press release)",
          "head": ["Point", "Socket weld boss", "Sockolet"],
          "rows": [
            ["Standard", "ASME B16.11, Table 6.1-2", "MSS SP-97"],
            ["Base", "Seated over a hole; shaped to a drawing if needed", "Contoured to the run pipe size"],
            ["Choose it when", "The isometric or line list calls for a boss", "An integrally reinforced outlet is specified"]
          ]
        }
      },
      {
        "h2": "Worked RFQ: Socket Weld Boss on a Header",
        "paragraphs": [
          "Example line: \"Socket weld boss to ASME B16.11, Class 6000, NPS 1 socket for a Schedule 160 branch, ASTM A182 F316L, 6 pieces, for welding onto an NPS 6 Schedule 40S header (base sketch enclosed), with EN 10204 3.1 certificate.\"",
          "From the depth table, the NPS 1 socket has a minimum depth of 13 mm, so about 11.4 mm of pipe stays engaged once the gap is set. If the line list shows Schedule 80 for that branch instead, the same line should read Class 3000."
        ]
      },
      {
        "h2": "Checks Before the Boss Goes On",
        "bullets": [
          "Depth: a depth gauge shows no less than the J value for that NPS, for example 16 mm at NPS 2.",
          "Bore: a short spare piece of branch pipe goes in by hand without forcing.",
          "Marking: the class and NPS stamped on the boss match the order.",
          "Certificate: the ASTM A182 grade and heat number agree with the marking."
        ]
      },
      {
        "h2": "Socket Weld Boss Mistakes",
        "bullets": [
          "Taking the class from a threaded line, which leaves the boss one wall step light.",
          "Letting the pipe bottom in the socket because the withdrawal mark was skipped.",
          "Buying a boss where the reinforcement check calls for an MSS SP-97 outlet such as a [sockolet](/forged-fittings/sockolet/).",
          "Leaving out the run size and wall, so the base cannot be matched to the pipe or shell."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_sw_tee_cross.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://www.wermac.org/fittings/dim_sw_caps.html",
      "https://www.wermac.org/fittings/dimensions_sockolet_size-on-size_class-3000-6000.html",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html"
    ]
  },
  'forged-fittings/threadolet': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "A Welded Base With a Female NPT Branch",
        "paragraphs": [
          "Like any other O'let, the threadolet is attached to its run pipe by a full weld at the base; the difference is the branch end, which is a female NPT thread. Whatever goes into it, a nipple, plug, valve or gauge, is screwed in, so the branch joint itself carries no weld. Wermac lists it in two ratings, Class 3000 and Class 6000.",
          "MSS SP-97 defines the family, and its outlet names are registered names of Bonney Forge, which is why many enquiries simply say \"threaded outlet to MSS SP-97\". The [branch outlet](/forged-fittings/branch-outlet/) page lists the other members. For a sprinkler or other low-pressure line rated 300 lb, the threaded outlet is the [coupolet](/forged-fittings/coupolet/)."
        ]
      },
      {
        "h2": "Class 3000 Heights With Branch Equal to Run",
        "paragraphs": [
          "Height A is the height of the outlet itself, as Wermac publishes it from Bonney Forge data for a branch equal in size to the run. The table adds the NPT threads per inch for each branch size, from Engineering ToolBox, and the socket weld outlet height for comparison."
        ],
        "table": {
          "caption": "Threaded outlet (threadolet), Class 3000, branch equal to run: height A (Wermac, from Bonney Forge data), socket weld outlet height for the same size (Wermac) and NPT threads per inch (Engineering ToolBox)",
          "head": ["Branch NPS", "Height A (in)", "Height A (mm)", "Sockolet A (mm)", "NPT threads per inch"],
          "rows": [
            ["1/2", "1", "25.40", "25.40", "14"],
            ["3/4", "1-1/16", "26.98", "26.98", "14"],
            ["1", "1-5/16", "33.33", "33.33", "11-1/2"],
            ["1-1/4", "1-5/16", "33.33", "33.33", "11-1/2"],
            ["1-1/2", "1-3/8", "34.92", "34.92", "11-1/2"],
            ["2", "1-1/2", "38.10", "38.10", "11-1/2"],
            ["2-1/2", "1-29/32", "48.41", "39.68", "8"],
            ["3", "2", "50.80", "44.45", "8"],
            ["3-1/2", "2-1/8", "53.97", "42.86", "8"],
            ["4", "2-1/4", "57.15", "47.62", "8"],
            ["5", "2-7/16", "61.91", "61.91", "8"],
            ["6", "2-3/4", "69.85", "68.26", "8"]
          ]
        }
      },
      {
        "h2": "Changing a Sockolet for a Threadolet",
        "paragraphs": [
          "Up to NPS 2 the two Class 3000 outlets stand the same height, so changing the branch joint from socket weld to threaded leaves the branch end where it was. Above that the threaded outlet is taller at every size except NPS 5: by 8.73 mm at NPS 2-1/2, 6.35 mm at NPS 3, 11.11 mm at NPS 3-1/2, 9.53 mm at NPS 4 and 1.59 mm at NPS 6. On a tight layout, shift the branch end on the isometric by that amount before the spools are cut."
        ]
      },
      {
        "h2": "Where the Outlet Top Sits on the Isometric",
        "paragraphs": [
          "Where the approved drawing takes A from the run pipe surface, the outlet top stands above the run centreline by half the run OD, then the root gap, then A. For an NPS 1-1/2 outlet on an NPS 1-1/2 run, half the OD is 24.13 mm (1.900 in pipe), so the top is 24.13 + 34.92 = 59.05 mm above the centreline, plus the gap.",
          "The gap is set by resting the base on short pieces of welding rod before tacking, so it stays even all the way round the saddle. Once the base is welded, the thread position is fixed, so check the height before the root pass."
        ]
      },
      {
        "h2": "Reducing Threaded Outlets",
        "paragraphs": [
          "Most threadolets are reducing: a small NPT branch on a larger header. Wermac notes that the reducing threadolet is built on the basic weldolet body, the branch attaching by a thread that starts just inside the top opening of the outlet. The size-on-size heights above do not apply to it; take A for the actual run and branch pair from the quotation drawing."
        ]
      },
      {
        "h2": "Worked RFQ: 1/2 in Gauge Point on a 4 in Header",
        "paragraphs": [
          "Example line: \"Threaded outlet (threadolet type) to MSS SP-97, Class 3000, 1/2 in NPT outlet, for an NPS 4 Schedule 40S run, ASTM A182 F316L, 10 pieces, with EN 10204 3.1 certificate, height of the outlet on this run size to be stated in the offer.\"",
          "The 1/2 in outlet thread has 14 threads per inch, a quick check on receipt, and the gauge it will carry needs a 1/2 in NPT male end to match."
        ]
      },
      {
        "h2": "Thread Checks Before and After Welding",
        "bullets": [
          "Gauge the female thread with an NPT plug gauge to ASME B1.20.1 when the outlets arrive.",
          "Cover the thread while the base is welded, so spatter cannot land in it.",
          "Gauge the thread a second time after the outlet cools and before any part is threaded in.",
          "Check the stamped class and size on the outlet, and the certificate heat number, against the order."
        ]
      },
      {
        "h2": "Threadolet Mistakes",
        "bullets": [
          "Taking an equal-size height from the table for a reducing outlet.",
          "Mixing NPT with ISO 7-1 taper threads: Engineering ToolBox gives ISO threads a 55° angle against 60° for NPT, so never join one to the other.",
          "Leaving the sealant off an NPT joint; only dryseal NPTF threads seal dry.",
          "Ordering by the brand name alone, without the run size, branch NPS and class."
        ],
        "cta": {
          "label": "Request an outlet quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dimensions_thredolet_size-on-size_class-3000.html",
      "https://www.wermac.org/fittings/dimensions_sockolet_size-on-size_class-3000-6000.html",
      "https://www.wermac.org/fittings/olets_general.html",
      "https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-97-2025_mar2025.pdf",
      "https://www.engineeringtoolbox.com/npt-national-pipe-taper-threads-d_750.html"
    ]
  },
  'forged-fittings/latrolet': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "A Branch Outlet Set at 45°",
        "paragraphs": [
          "Most O'lets put the branch square to the run. A latrolet tilts it to 45°, so the branch meets the run at a slant, pointing along the flow. Wermac lists it with butt weld ends for STD, XS, Schedule 160 and XXS pipe, and with socket weld and threaded ends rated Class 3000 or 6000, the threads being NPT per ASME B1.20.1.",
          "MSS SP-97 in its 2025 edition includes 45° outlets, not only 90° ones. Latrolet is a Bonney Forge registered name, so an enquiry can also say \"45° lateral outlet to MSS SP-97\"."
        ]
      },
      {
        "h2": "Butt Weld Latrolet Sizes, STD and XS (mm)",
        "paragraphs": [
          "Wermac publishes the letters A, B, C and E for each branch size. They refer to its dimension sketch, so read them against the drawing the supplier sends rather than guessing which faces each one runs between."
        ],
        "table": {
          "caption": "Butt weld latrolet for STD and XS pipe: dimensions A, B, C and E by branch NPS, in mm, from Wermac's table",
          "head": ["Branch NPS", "A", "B", "C", "E"],
          "rows": [
            ["1/4 and 3/8", "33.34", "53.18", "36.51", "39.69"],
            ["1/2", "34.93", "54.77", "36.51", "39.69"],
            ["3/4", "42.86", "64.29", "44.45", "48.42"],
            ["1", "50.01", "76.20", "53.98", "55.56"],
            ["1-1/4", "57.94", "91.28", "66.68", "62.71"],
            ["1-1/2", "62.71", "100.81", "76.99", "66.68"],
            ["2", "80.96", "133.35", "104.78", "86.52"],
            ["2-1/2", "80.17", "131.76", "104.78", "80.17"],
            ["3", "96.84", "158.75", "126.21", "96.04"],
            ["4", "120.65", "198.44", "163.51", "115.89"]
          ]
        },
        "bullets": [
          "For Schedule 160 and XXS the butt weld latrolet is longer in the small sizes: A reaches 63.50 mm at NPS 1, against 50.01 mm for STD and XS.",
          "From NPS 2 to 4, the Schedule 160 and XXS sizes repeat the STD ones."
        ]
      },
      {
        "h2": "Class 3000 and Class 6000, Threaded and Socket Weld (mm)",
        "table": {
          "caption": "Socket weld and threaded latrolet A, B and C, Class 3000 against Class 6000, by branch NPS, from Wermac (mm)",
          "head": ["Branch NPS", "Cl 3000 A / B / C", "Cl 6000 A / B / C"],
          "rows": [
            ["1/4 and 3/8", "39.69 / 59.53 / 36.51", "39.69 / 59.53 / 36.51"],
            ["1/2", "39.69 / 59.53 / 36.51", "47.63 / 69.85 / 44.45"],
            ["3/4", "47.63 / 69.85 / 44.45", "55.56 / 82.55 / 53.98"],
            ["1", "55.56 / 82.55 / 53.98", "63.50 / 92.87 / 66.68"],
            ["1-1/4", "63.50 / 97.63 / 66.68", "69.85 / 107.16 / 76.99"],
            ["1-1/2", "69.85 / 107.16 / 76.99", "85.73 / 138.11 / 104.78"],
            ["2", "85.73 / 138.11 / 104.78", "85.73 / 138.11 / 104.78"]
          ]
        }
      },
      {
        "h2": "Reading the Pattern in the Class Tables",
        "bullets": [
          "At NPS 1/2, 3/4, 1-1/4 and 1-1/2, a Class 6000 latrolet carries exactly the dimensions of the Class 3000 latrolet one size up. NPS 1 is the exception: its Class 6000 B is 92.87 mm, against 97.63 mm for Class 3000 at NPS 1-1/4.",
          "Class 6000 stops growing at NPS 1-1/2; the NPS 2 entry repeats it.",
          "NPS 1/4 and 3/8 share one body in every group, whether butt weld or class rated.",
          "A move up to Class 6000 therefore takes more room on the run, so allow for the larger body in the layout."
        ]
      },
      {
        "h2": "Latrolet, Lateral Tee or Tee and Elbow",
        "paragraphs": ["The [lateral tee](/forged-fittings/lateral-tee/) page covers the one-piece fitting in more detail."],
        "table": {
          "caption": "Three ways to take a 45° branch (MSS SP-97-2025 press release; ASME B16.11-2021 contents)",
          "head": ["Option", "What is installed", "Where the sizes come from"],
          "rows": [
            ["Latrolet", "An outlet welded onto the existing run pipe", "MSS SP-97 and the maker's dimension table"],
            ["Lateral tee", "One fitting holding the run and the 45° branch", "The supplier's drawing; B16.11-2021 lists no lateral"],
            ["Tee plus 45° elbow", "A square branch turned through 45°", "ASME B16.11 tee and elbow tables"]
          ]
        }
      },
      {
        "h2": "Worked RFQ: 1 in Socket Weld Latrolet",
        "paragraphs": [
          "Example line: \"45° lateral outlet (latrolet type) to MSS SP-97, socket weld, Class 3000, 1 in branch on an NPS 4 Schedule 40S run, ASTM A182 F304L, 4 pieces, branch pointing downstream as shown on the attached isometric, EN 10204 3.1 certificate.\"",
          "From the class table, that Class 3000 outlet has A 55.56, B 82.55 and C 53.98 mm. Moving the same line to Class 6000 brings A to 63.50 mm, so check the clearance to nearby supports before changing class."
        ]
      },
      {
        "h2": "Latrolet Checks Before Fit-Up",
        "bullets": [
          "The branch axis makes 45° with the run axis, and the base suits the run size on the order.",
          "The branch points the way the isometric shows; once welded facing the wrong way, it cannot be turned round.",
          "Ends: socket depth or NPT thread for the class ordered, or bevel and wall for a butt weld branch.",
          "Marking and certificate: class or wall, size, grade and heat number agree with the order."
        ]
      },
      {
        "h2": "Latrolet Mistakes",
        "bullets": [
          "Ordering by branch size alone, without the run size the base must fit.",
          "Assuming a Class 6000 outlet fits where a Class 3000 one was drawn.",
          "Writing only the trademark, when \"45° lateral outlet to MSS SP-97\" says what is meant.",
          "Choosing a latrolet where the run pipe does not exist yet and a one-piece [lateral tee](/forged-fittings/lateral-tee/) would do the job."
        ],
        "cta": {
          "label": "Request an outlet quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_latrolet.html",
      "https://www.wermac.org/fittings/olets_general.html",
      "https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-97-2025_mar2025.pdf",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"
    ]
  },
  'forged-fittings/lateral-tee': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "A Tee With the Branch at 45°",
        "paragraphs": [
          "In a lateral tee the branch leaves the run at 45° rather than square to it. Liquid coming in from the branch merges at a slant instead of meeting the run flow square on, which is why laterals turn up on drain headers, bypass returns and blowdown lines. In small-bore forged form, the ends are female NPT threads or sockets for fillet-welded pipe.",
          "Size it as any tee is sized, run ends before branch: 1 × 1 × 1/2 is a 1 in run with a 1/2 in branch."
        ]
      },
      {
        "h2": "No Lateral Table in ASME B16.11-2021",
        "paragraphs": [
          "ASME's published contents for B16.11-2021 give dimension tables for elbows, tees and crosses, for street elbows, and for couplings, caps, plugs, bushings and similar items. Laterals are not among them. A forged lateral tee is therefore drawn by the supplier, and the drawing becomes part of the order.",
          "That has two effects. Dimensions vary between suppliers, so a replacement lateral may not drop into an existing gap. And the class has to be shown some other way than by pointing to a table, which the class section below deals with."
        ]
      },
      {
        "h2": "Three Ways to Get a 45° Branch",
        "paragraphs": ["The [latrolet](/forged-fittings/latrolet/) page gives the outlet sizes, and the [45° elbow](/forged-fittings/45-degree-elbow/) page the elbow dimensions."],
        "table": {
          "caption": "Ways to make a 45° branch in a small-bore line, and what governs each (ASME B16.11-2021 contents; MSS SP-97-2025 press release)",
          "head": ["Arrangement", "What changes in the line", "Governing document"],
          "rows": [
            ["Forged lateral tee", "A length of run replaced by one body", "The agreed drawing"],
            ["Latrolet on a straight run", "An outlet welded to the existing pipe", "MSS SP-97, which covers 45° outlets"],
            ["90° tee with a 45° elbow", "More joints; the branch leaves square, then turns", "ASME B16.11 tee and elbow tables"]
          ]
        }
      },
      {
        "h2": "Setting Out the 45° Branch",
        "paragraphs": [
          "At 45° the branch climbs exactly as fast as it travels along the run, because tan 45° = 1. A point on the branch axis 250 mm above the run axis is therefore 250 mm along the run from where the two axes cross, and 250 × 1.414 = 353.6 mm from that crossing point along the branch axis."
        ],
        "table": {
          "caption": "Position along a 45° branch axis for a given height above the run axis (length = height × 1.414, rounded to 0.1 mm)",
          "head": ["Height above run axis (mm)", "Distance along the run (mm)", "Length along branch axis (mm)"],
          "rows": [
            ["100", "100", "141.4"],
            ["150", "150", "212.1"],
            ["250", "250", "353.6"],
            ["400", "400", "565.7"],
            ["600", "600", "848.5"]
          ]
        },
        "bullets": ["Subtract the fitting's own branch centre-to-end length, taken from the approved drawing, before cutting the branch pipe."]
      },
      {
        "h2": "What the Lateral Drawing Should Show",
        "bullets": [
          "Centre-to-end length of each run end and of the branch end, all taken from the crossing point of the run and branch axes.",
          "End type at each end: NPT thread size, or socket bore and depth for the pipe used.",
          "Minimum wall, including where the branch meets the run on the acute (45°) side.",
          "Grade, marking and the class it is rated for."
        ]
      },
      {
        "h2": "How the Class Is Established",
        "paragraphs": [
          "A B16.11 fitting takes its class straight from the standard. Engineering ToolBox pairs threaded fittings rated 2000, 3000 and 6000 with Schedule 80, 160 and XXS pipe, and socket weld fittings rated 3000, 6000 and 9000 with the same three walls. A lateral has no such entry, so ask the supplier how its rating was reached. B16.11 itself has a section on proof testing, Section 8 in the 2021 edition; a calculation or a proof test record is the evidence to request."
        ]
      },
      {
        "h2": "Worked RFQ: Socket Weld Lateral Tee",
        "paragraphs": [
          "Example line: \"Lateral tee, 45°, socket weld, 1 × 1 × 1, for Schedule 80 pipe, to be rated as Class 3000 socket weld, ASTM A182 F316L, 4 pieces, dimensions to supplier drawing for approval before production, rating basis to be stated, with EN 10204 3.1 certificate.\""
        ],
        "bullets": [
          "Receiving check: the 45° angle, the three centre-to-end lengths against the approved drawing, the socket depths, the marking, and the certificate heat number."
        ]
      },
      {
        "h2": "Lateral Tee Mistakes",
        "bullets": [
          "Ordering \"as per B16.11\" when the standard has no lateral table.",
          "Approving a drawing without centre-to-end lengths measured from the axis crossing point.",
          "Putting another supplier's lateral into an existing gap without checking its lengths.",
          "Using a 90° tee where the branch was drawn at 45° to suit the flow."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html",
      "https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-97-2025_mar2025.pdf",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"
    ]
  },
  'forged-fittings/elbolet': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "An Outlet Made to Sit on an Elbow",
        "paragraphs": [
          "A standard weldolet is shaped for a straight run. On a bend the surface curves two ways at once, so a branch there needs a base cut to the elbow: that is the elbolet. Wermac describes it for 90° long-radius elbows, with short-radius versions possible, and for thermowell and instrument connections.",
          "Elbolet is a Bonney Forge registered name. The outlet end can be butt weld, socket weld or threaded, and the class tells you which wall or rating each end is made for."
        ]
      },
      {
        "h2": "Elbolet Sizes by Outlet and Elbow (mm)",
        "paragraphs": [
          "Wermac publishes the letters C and E against each outlet size, together with the elbow sizes that outlet fits. The letters belong to its sketch; confirm on the supplier's drawing which faces they run between."
        ],
        "table": {
          "caption": "Elbolet dimensions C and E by outlet NPS, with the elbow sizes each outlet fits, Class 3000 and Class 6000 (mm, Wermac)",
          "head": ["Outlet NPS", "Elbow NPS", "Cl 3000 C / E", "Cl 6000 C / E"],
          "rows": [
            ["1/4", "3/4 to 36", "38.10 / 40.48", "38.10 / 40.48"],
            ["3/8", "3/4 to 36", "38.10 / 40.48", "38.10 / 40.48"],
            ["1/2", "3/4 to 36", "38.10 / 40.48", "43.65 / 47.63"],
            ["3/4", "1 to 36", "43.65 / 47.63", "57.15 / 57.15"],
            ["1", "2 to 36", "57.15 / 57.15", "73.03 / 63.50"],
            ["1-1/4", "2 to 36", "73.03 / 63.50", "79.38 / 68.26"],
            ["1-1/2", "2 to 36", "79.38 / 68.26", "106.36 / 82.55"],
            ["2", "3 to 36", "106.36 / 95.25", "not listed"]
          ]
        }
      },
      {
        "h2": "What the Two Classes Cover",
        "paragraphs": [
          "On Wermac's table the class also fixes the butt weld wall. Class 3000 is the threaded and socket weld outlet, and the butt weld outlet for STD and XS pipe; Class 6000 is the threaded and socket weld outlet, and the butt weld outlet for Schedule 160 and XXS. Dimensions follow ASME B16.9, ASME B16.25 and MSS SP-97, with tolerances to ASME B16.11."
        ],
        "bullets": [
          "Up to the 1-1/4 in outlet, a Class 6000 elbolet has the C and E of the Class 3000 elbolet one outlet size up.",
          "At the 1-1/2 in outlet the Class 6000 C equals the Class 3000 value for 2 in, 106.36 mm, but its E is 82.55 mm against 95.25 mm.",
          "No Class 6000 entry is listed for the 2 in outlet."
        ]
      },
      {
        "h2": "Long Radius, Short Radius and the Elbow Itself",
        "paragraphs": [
          "The base is cut to the elbow, so the elbow has to be specified too. Give its size, its wall, and whether it is long radius, the case Wermac's data is for, or short radius, which has to be asked for. A base cut for one radius will not seat properly on the other.",
          "The root gap is set as on other outlets: the fitting is lifted off the elbow on packing pieces, such as short lengths of welding rod, so the weld gap stays even round the curve. Long-radius [buttweld elbows](/stainless-steel-elbow/) are listed on their own page."
        ]
      },
      {
        "h2": "Worked RFQ: Thermowell Point on a 3 in Elbow",
        "paragraphs": [
          "Example line: \"Branch outlet for 90° long-radius elbow (elbolet type) to MSS SP-97, Class 3000, 3/4 in NPT outlet, for an NPS 3 Schedule 40S long-radius elbow, ASTM A182 F316L, 2 pieces, outlet position as per sketch, EN 10204 3.1 certificate.\"",
          "Its 3/4 in outlet fits elbows from NPS 1 upward, so NPS 3 is inside its range; Wermac's Class 3000 C and E for it are 43.65 and 47.63 mm."
        ]
      },
      {
        "h2": "Checks When Elbolets Arrive",
        "bullets": [
          "Base contour: the outlet seats on an offcut or a spare elbow of the size and radius ordered, without rocking.",
          "Outlet end: NPT thread (ASME B1.20.1) gauged, socket depth measured, or bevel and wall checked for butt weld outlets.",
          "Marking: class and outlet size match the order.",
          "Certificate: grade and heat number match the marking."
        ]
      },
      {
        "h2": "Elbolet Mistakes",
        "bullets": [
          "Ordering for a short-radius elbow without saying so, when the standard design is long radius.",
          "Picking an outlet too large for the elbow: a 2 in outlet starts at NPS 3 elbows.",
          "Assuming the Class 6000 part has the Class 3000 dimensions.",
          "Leaving the outlet position off the sketch."
        ],
        "cta": {
          "label": "Request an outlet quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/olets_general.html",
      "https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-97-2025_mar2025.pdf",
      "https://www.wermac.org/fittings/dim_elbolet.html"
    ]
  },
  'forged-fittings/socket-weld-fittings': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "How a Socket Weld Joint Is Made",
        "paragraphs": [
          "The pipe end slides into a socket bored in the fitting, stops just short of the bottom, and is held by one fillet weld round the socket face. Nothing is threaded and the pipe end needs no bevel, which keeps small-bore welding simple. ASME B16.11 gives the socket and body dimensions and the pressure classes.",
          "This page is the family overview: where each fitting sits in the standard, how the socket fits the pipe, and how the class is chosen. Single fittings have their own pages, linked in the table below."
        ]
      },
      {
        "h2": "Which B16.11-2021 Table Covers Each Fitting",
        "paragraphs": ["ASME's contents page for B16.11-2021 lists two dimension tables for socket weld fittings, each with a companion table marked C."],
        "table": {
          "caption": "ASME B16.11-2021 socket weld dimension tables (from ASME's contents) and the pages on this site that cover each fitting",
          "head": ["B16.11-2021 table", "Fittings in it", "On this site"],
          "rows": [
            ["6.1-1 and 6.1-1C", "Socket weld elbows, tees and crosses", "[Reducing tee](/forged-fittings/reducing-tee/), [90° elbow](/forged-fittings/90-degree-elbow/)"],
            [
              "6.1-2 and 6.1-2C",
              "Socket weld couplings, caps, couplets and bosses",
              "[Coupling](/forged-fittings/coupling/), [socket weld boss](/forged-fittings/socket-weld-boss/), [pipe cap](/forged-fittings/pipe-cap/)"
            ],
            ["Figure 6.2.7-1", "The gap to leave at the socket bottom", "See the fit-up section below"]
          ]
        }
      },
      {
        "h2": "Clearance Between Pipe and Socket (mm)",
        "paragraphs": [
          "The socket is bored a little larger than the pipe so the pipe can slide in. Taking Wermac's B16.11 socket bore limits and the nominal pipe OD from Engineering ToolBox (inches × 25.4), the clearance on diameter works out as below. It roughly doubles from NPS 2, so the larger sockets leave noticeably more room round the pipe before the fillet weld closes the joint."
        ],
        "table": {
          "caption": "Socket weld fittings, in mm: nominal pipe OD, socket bore from minimum to maximum (Wermac, ASME B16.11) and the diametral clearance between them",
          "head": ["NPS", "Pipe OD", "Socket bore, min to max", "Clearance on diameter"],
          "rows": [
            ["1/2", "21.34", "21.70 to 21.95", "0.36 to 0.61"],
            ["3/4", "26.67", "27.05 to 27.30", "0.38 to 0.63"],
            ["1", "33.40", "33.80 to 34.05", "0.40 to 0.65"],
            ["1-1/4", "42.16", "42.55 to 42.80", "0.39 to 0.64"],
            ["1-1/2", "48.26", "48.65 to 48.90", "0.39 to 0.64"],
            ["2", "60.33", "61.10 to 61.35", "0.77 to 1.02"],
            ["2-1/2", "73.03", "73.80 to 74.20", "0.77 to 1.17"],
            ["3", "88.90", "89.80 to 90.15", "0.90 to 1.25"],
            ["4", "114.30", "115.45 to 115.80", "1.15 to 1.50"]
          ]
        }
      },
      {
        "h2": "Leave a Gap Before Welding",
        "paragraphs": [
          "Push the pipe fully in, mark where the socket face meets it, then withdraw it about 1.6 mm before tacking. Wermac's reasons for this gap: less residual stress where the weld root solidifies, and room for pipe and fitting to grow by unequal amounts without straining the weld. B16.11-2021 draws the gap in Figure 6.2.7-1.",
          "The gap costs a little engagement. Minimum socket depths, and the engagement left once the gap is taken off, are tabled size by size in the [socket weld boss](/forged-fittings/socket-weld-boss/) guide."
        ]
      },
      {
        "h2": "Class and Pipe Wall for Socket Weld Fittings",
        "paragraphs": [
          "Rating a socket weld fitting starts with the pipe it joins. The class pairs in B16.11, as Engineering ToolBox sets them out, are 3000 with Schedule 80 or XS, 6000 with Schedule 160 and 9000 with XXS. Threaded fittings put the same three walls at 2000, 3000 and 6000. That is why a class number is never enough without the end type; the [threaded fittings](/forged-fittings/threaded-fittings/) page has their side.",
          "For the full class tables and a walk through the standard, see the [ASME B16.11 page](/asme-b16-11-forged-fittings/)."
        ]
      },
      {
        "h2": "Socket Weld or Threaded?",
        "bullets": [
          "Socket weld: permanent joints, piping classes that do not allow threads, lines that are being welded anyway.",
          "Threaded: joints that must come apart, places where site welding is not wanted, gauges and plugs.",
          "Read the [socket weld vs threaded](/blog/socket-weld-vs-threaded-fittings/) comparison before fixing the piping class."
        ]
      },
      {
        "h2": "Worked RFQ: Small Socket Weld Package",
        "paragraphs": [
          "Example lines for a Schedule 80 line in ASTM A182 F316L, all ASME B16.11 Class 3000 socket weld, EN 10204 3.1 certificate per lot. Class 3000 follows from the Schedule 80 pipe; on Schedule 160 every item would move to Class 6000."
        ],
        "bullets": ["90° elbow, NPS 1, 12 pieces.", "Reducing tee, NPS 1 × 1 × 1/2, 4 pieces.", "Coupling, NPS 1, 8 pieces.", "Cap, NPS 1/2, 4 pieces."]
      },
      {
        "h2": "Socket Weld Checks and Common Mistakes",
        "bullets": [
          "On arrival, try a pipe offcut in each socket; it should enter freely with the clearance shown above.",
          "Measure socket depth against B16.11 for the size.",
          "Do not let the pipe bottom out: mark it and withdraw it before tacking.",
          "Do not take the class number from a threaded line list.",
          "Check grade, size, class and heat number on the marking and on the 3.1 certificate."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_sw_tee_cross.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://www.engineeringtoolbox.com/npt-national-pipe-taper-threads-d_750.html",
      "https://www.wermac.org/fittings/dimensions_sockolet_size-on-size_class-3000-6000.html",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html"
    ]
  },
  'forged-fittings/threaded-fittings': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "Threaded Fittings in Brief",
        "paragraphs": [
          "Each end of a threaded forged fitting carries a female NPT thread made to ASME B1.20.1, and the body is dimensioned to ASME B16.11. The pipe is screwed in with sealant, so no welding is needed and the connection can be opened again. Engineering ToolBox pairs each of its three classes with a pipe wall for rating: 2000 with Schedule 80 or XS, 3000 with Schedule 160, 6000 with XXS."
        ]
      },
      {
        "h2": "Which B16.11-2021 Table Covers Each Threaded Fitting",
        "paragraphs": ["ASME's contents for the 2021 edition list four threaded dimension tables, each with a companion C table. Use them to find the right page for a fitting.", "Nipples are in none of these tables. They are cut from pipe, so order a [barrel nipple](/forged-fittings/barrel-nipple/) or a [close nipple](/forged-fittings/close-nipple/) by pipe schedule, not by class."],
        "table": {
          "caption": "ASME B16.11-2021 threaded dimension tables (from ASME's contents) and the pages on this site that cover each fitting",
          "head": ["B16.11-2021 table", "Fittings in it", "On this site"],
          "rows": [
            [
              "6.1-3",
              "Elbows, tees and crosses, threaded",
              "[45° elbow](/forged-fittings/45-degree-elbow/), [equal tee](/forged-fittings/equal-tee/), [cross](/forged-fittings/cross/)"
            ],
            ["6.1-4", "Threaded street elbows", "[Street elbow](/forged-fittings/street-elbow/)"],
            [
              "6.1-5",
              "Threaded couplings, caps, couplets and bosses",
              "[Full coupling](/forged-fittings/full-coupling/), [half coupling](/forged-fittings/half-coupling/), [threaded boss](/forged-fittings/threaded-boss/)"
            ],
            [
              "6.1-6",
              "Plugs and bushings",
              "[Hex plug](/forged-fittings/hex-plug/), [bull plug](/forged-fittings/bull-plug/), [hex bushing](/forged-fittings/hex-bushing/)"
            ]
          ]
        }
      },
      {
        "h2": "Thread Taken Up Against Thread Required (mm)",
        "paragraphs": [
          "Engineering ToolBox gives the approximate total make-up, hand tight plus wrench, for each NPT size. B16.11 asks each threaded fitting for a minimum useful thread J, which Wermac lists. Side by side, J is longer at every size, so a fitting made to the standard has thread to spare beyond a normal joint."
        ],
        "table": {
          "caption": "NPT threads per inch and approximate hand-plus-wrench make-up (Engineering ToolBox, inches × 25.4) against the minimum useful thread J of ASME B16.11 threaded fittings (Wermac), in mm",
          "head": ["NPS", "Threads per inch", "Make-up", "Min useful thread J"],
          "rows": [
            ["1/2", "14", "11.1", "13.6"],
            ["3/4", "14", "12.7", "13.9"],
            ["1", "11-1/2", "14.3", "17.3"],
            ["1-1/4", "11-1/2", "14.3", "18"],
            ["1-1/2", "11-1/2", "14.3", "18.4"],
            ["2", "11-1/2", "15.9", "19.2"],
            ["2-1/2", "8", "22.2", "28.9"],
            ["3", "8", "25.4", "30.5"],
            ["4", "8", "27.0", "33"]
          ]
        },
        "bullets": [
          "The margin is smallest at NPS 3/4, about 1.2 mm, and largest at NPS 2-1/2, about 6.7 mm.",
          "If the thread in a fitting is shorter than J for its size, the fitting falls short of B16.11, however well a pipe screws in."
        ]
      },
      {
        "h2": "Reading an NPT Thread",
        "bullets": [
          "Taper: 1 in 16, which is 3/4 in per foot or 62.5 mm per metre; the angle to the axis is 1° 47' 24\".",
          "Size is not a measurement: identify a thread by its OD and threads per inch together. A 3/4 in NPT thread has a 1.050 in OD and 14 threads per inch.",
          "A full designation looks like 1/8 – 27 NPT: nominal size, threads per inch, thread series.",
          "Sealing: NPT joints need a sealant compound or PTFE tape; dryseal NPTF to ASME B1.20.3 seals without it.",
          "No mixing: NPT does not interchange with NPS straight threads, and ISO 7-1 taper threads use a 55° angle against 60° for NPT."
        ]
      },
      {
        "h2": "Class and Pipe Wall for Threaded Fittings",
        "paragraphs": [
          "The class of a threaded fitting is read from the pipe it joins: Class 2000 for Schedule 80 or XS, 3000 for Schedule 160, 6000 for XXS. Socket weld fittings shift the same walls up one class number, so \"Class 3000\" means Schedule 160 on a threaded fitting but Schedule 80 on a socket weld one. Always write the end type with the class; the [socket weld fittings](/forged-fittings/socket-weld-fittings/) page covers the other side."
        ]
      },
      {
        "h2": "Worked RFQ: Threaded Instrument Hook-Up",
        "paragraphs": [
          "Example lines for a Schedule 160 nipple hook-up, with fittings in ASTM A182 F316, all ASME B16.11 Class 3000 threaded with NPT ends (ASME B1.20.1), each lot with an EN 10204 3.1 certificate:"
        ],
        "bullets": ["Equal tee, NPS 1/2, 6 pieces.", "Street elbow, NPS 1/2, 6 pieces.", "Hex head plug, NPS 1/2, 6 pieces.", "Hex head bushing, NPS 1 × 1/2, 2 pieces."]
      },
      {
        "h2": "Threaded Fitting Checks and Common Mistakes",
        "bullets": [
          "Gauge each female thread with an NPT plug gauge on arrival.",
          "Compare class, size, grade and heat number on the part and on the 3.1 certificate.",
          "Do not buy by class alone: Class 3000 threaded and Class 3000 socket weld suit different walls.",
          "Do not screw ISO 7-1 or BSP parts into NPT fittings.",
          "Do not skip the sealant on NPT joints."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.engineeringtoolbox.com/npt-national-pipe-taper-threads-d_750.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://www.wermac.org/fittings/dim_thd_caps.html",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html"
    ]
  },
  'forged-fittings/flangeolet': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "A Branch Outlet That Ends in a Flange",
        "paragraphs": [
          "A flangeolet is welded to the run pipe like a weldolet, but instead of a butt weld end, a socket or a thread, its outlet finishes in a flange. A valve, a relief device, an instrument or a short spool bolts straight on, so the branch can come off without cutting anything. Compared with a weldolet and a separate flange, it saves one butt weld on the branch."
        ]
      },
      {
        "h2": "What MSS SP-97-2025 Names, and What It Leaves Out",
        "paragraphs": [
          "MSS's March 2025 press release on SP-97-2025 lists the ends it covers as butt welding, socket welding and threaded, for integrally reinforced forged outlets. A flanged end is not in that list. When a flangeolet is ordered, the order itself has to say which flange standard and class the outlet end follows, and on what basis the body is reinforced.",
          "Wermac's general advice on outlets is to make sure the supplier has a design approval. For a flangeolet, ask for it together with the dimension drawing for your run size."
        ]
      },
      {
        "h2": "Matching the Flange End to the Line",
        "paragraphs": [
          "If the outlet flange is to ASME B16.5, it must carry the same outside diameter, bolt circle and holes as any other B16.5 flange of that size and class; our [flange dimension chart](/flange-dimension-chart/) notes that these are common to the weld neck, slip-on, blind and socket weld types. Some Class 150 values from that chart follow."
        ],
        "table": {
          "caption": "Flange end checks for common flangeolet outlet sizes, ASME B16.5 Class 150, from our flange dimension chart (mm; bolt size in inches)",
          "head": ["Outlet NPS", "Flange OD", "Holes × diameter", "Bolt circle", "Bolt size"],
          "rows": [
            ["1/2", "89", "4 × 15.9", "60.5", "1/2"],
            ["1", "108", "4 × 15.9", "79.2", "1/2"],
            ["2", "152", "4 × 19.1", "120.6", "5/8"],
            ["3", "190", "4 × 19.1", "152.4", "5/8"],
            ["4", "229", "8 × 19.1", "190.5", "5/8"],
            ["6", "279", "8 × 22.2", "241.3", "3/4"]
          ]
        },
        "bullets": [
          "Name the facing type, flat or raised, and the gasket surface finish, as for any flange.",
          "For other classes, read the same columns from the [flange bolt chart](/flange-bolt-chart/) and the dimension chart."
        ]
      },
      {
        "h2": "Bolt Hole Orientation Is an Order Item",
        "paragraphs": [
          "Once the outlet is welded, the flange cannot be turned. Show on the drawing how the bolt holes are to sit relative to the run pipe axis, so that a valve handle, an actuator or an instrument head on the branch ends up where the layout puts it. Check the holes against that drawing before the fitting is tacked."
        ]
      },
      {
        "h2": "Run Pipe and Outlet Size on the Order",
        "paragraphs": [
          "As with every outlet in this family, the base and the reinforcement are made for a particular run size and wall, so give both, along with the outlet NPS. Wermac's naming rule for olets, where reinforcement follows the run wall and the branch end follows the branch, is set out on the [weldolet](/forged-fittings/weldolet/) page; for a flangeolet the branch end is the flange itself, described by its standard, class and facing."
        ]
      },
      {
        "h2": "Worked RFQ: NPS 2 Class 150 Valve Take-Off",
        "paragraphs": [
          "Example line: \"Flanged branch outlet (flangeolet type), NPS 2 outlet, flange end to ASME B16.5 Class 150 raised face, for an NPS 8 Schedule 40S run, ASTM A182 F316L, 2 pieces, bolt holes to straddle the run axis as drawn, dimension drawing and design basis to be submitted for approval, EN 10204 3.1 certificate.\"",
          "When it arrives, the outlet flange should measure 152 mm across, with four 19.1 mm holes spaced on a 120.6 mm circle to suit the valve it carries."
        ]
      },
      {
        "h2": "Flangeolet Checks and Mistakes",
        "bullets": [
          "Check OD, bolt circle, hole size and count, facing and finish against the flange standard named.",
          "Confirm the base fits the run size and wall on the order.",
          "Mistake: ordering by name only, without the flange standard, class and facing.",
          "Mistake: assuming SP-97 alone defines the flanged end.",
          "Mistake: leaving bolt-hole orientation to chance."
        ],
        "cta": {
          "label": "Request an outlet quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/olets_general.html",
      "https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-97-2025_mar2025.pdf"
    ]
  },
  'forged-fittings/branch-outlet': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "The Pad a Branch Outlet Replaces",
        "paragraphs": [
          "Cutting a branch straight into a header takes metal out of the run wall at the opening, which is why a cut-in branch often needs a reinforcing pad. A branch outlet carries that reinforcement in its own forged body: it is welded over the hole and puts back the metal the opening took out. Wermac credits Bonney Forge with introducing this \"shape of reinforcement\" approach in 1943.",
          "Bonney Forge states that its designs meet the full reinforcement requirement of ASME B31.1, B31.3, B31.4 and B31.8 and of the 2001 edition of MSS SP-97, as Wermac reports; confirm the design basis for any outlet you buy."
        ]
      },
      {
        "h2": "The Outlet Family by Branch End and Position",
        "table": {
          "caption": "Branch outlet types by branch end and position, as described in Wermac's general olet and elbolet pages (flangeolet and coupolet from this site's own pages)",
          "head": ["Type", "Branch end", "Where it goes", "Page"],
          "rows": [
            ["Weldolet (welding outlet)", "Butt weld", "90° on a straight run", "[Weldolet](/forged-fittings/weldolet/)"],
            ["Sockolet (socket weld outlet)", "Socket, Class 3000, 6000 or 9000", "90° on a straight run", "[Sockolet](/forged-fittings/sockolet/)"],
            ["Threadolet (threaded outlet)", "Female NPT, Class 3000 or 6000", "90° on a straight run", "[Threadolet](/forged-fittings/threadolet/)"],
            ["Coupolet", "Female NPT, 300 lb", "90° on a low-pressure run", "[Coupolet](/forged-fittings/coupolet/)"],
            ["Latrolet", "Butt weld, socket weld or threaded", "45° lateral", "[Latrolet](/forged-fittings/latrolet/)"],
            ["Elbolet", "Butt weld, socket weld or threaded", "On a 90° elbow", "[Elbolet](/forged-fittings/elbolet/)"],
            ["Nipolet", "Integral nipple, male socket weld or male thread", "Valve take-offs, drains and vents", "[Nipolet](/forged-fittings/nipolet/)"],
            ["Sweepolet", "Contoured butt weld, low stress intensification", "90° on a straight run", "[Sweepolet](/forged-fittings/sweepolet/)"],
            ["Flangeolet", "Flange", "Bolted branch", "[Flangeolet](/forged-fittings/flangeolet/)"]
          ]
        }
      },
      {
        "h2": "Writing Both Walls on the Order",
        "paragraphs": [
          "The reinforcement in an outlet is sized for the run pipe wall, and the branch end is sized for the branch pipe wall. Where run and branch share one schedule, it can be written once with the branch size. Where they differ, write both, for example 16 in STD × 6 in XS, so the supplier can match each side.",
          "The run size still matters when the schedules match. Wermac's example: an 18 in Schedule 80 × 4 in Schedule 80 outlet is a considerably heavier fitting than an 8 in Schedule 80 × 4 in Schedule 80 one, because it is reinforced for an 18 in Schedule 80 wall of about 1 in. Standard weldolet designs cover run walls up to 3-1/2 in thick and branch walls up to XXS; heavier designs are developed on request."
        ]
      },
      {
        "h2": "Choosing the Outlet Type",
        "bullets": [
          "Butt-welded branch: weldolet; where fatigue governs, a sweepolet.",
          "Small-bore socket-welded branch: sockolet.",
          "Branch that a gauge, plug or valve screws into: threadolet.",
          "Threaded branch rated 300 lb, on a sprinkler or other low-pressure line: coupolet.",
          "Branch at 45° to the flow: latrolet.",
          "Connection on a bend, such as a thermowell: elbolet.",
          "Valve take-off, drain or vent with a nipple built in: nipolet.",
          "Branch that bolts on: flangeolet."
        ]
      },
      {
        "h2": "Design Approval, Trademarks and SP-97-2025",
        "paragraphs": [
          "MSS SP-97 dimensions are based on Bonney Forge designs, and the olet names are Bonney Forge registered names, as Wermac notes; that is why many specifications use generic terms such as welding outlet or threaded outlet. Wermac also advises making sure any supplier of these outlets has a design approval.",
          "The current edition, SP-97-2025, was announced by MSS on 19 March 2025. It covers dimensions and tolerances, finish, marking, material, testing and minimum strength for outlets at 90° and 45° with butt welding, socket welding and threaded ends, and it is sold in PDF and book form."
        ]
      },
      {
        "h2": "Worked RFQ: Three Outlets on One Header",
        "paragraphs": [
          "Example lines for an NPS 10 Schedule 40S header in ASTM A182 F316L, each with an EN 10204 3.1 certificate. Every line repeats the run, so the supplier can match the base, even where the schedules are the same."
        ],
        "bullets": [
          "Welding outlet (weldolet type), MSS SP-97, 10 in Sch 40S run × 2 in Sch 40S branch, 2 pieces.",
          "Sockolet-type outlet for socket welding, Class 3000, 10 in Sch 40S run × 3/4 in branch, 3 pieces.",
          "Threaded outlet (threadolet type), Class 3000, 10 in Sch 40S run × 1/2 in NPT branch, 4 pieces."
        ]
      },
      {
        "h2": "Branch Outlet Checks and Mistakes",
        "bullets": [
          "Check the base against the run size, the branch end against the branch pipe or class, and the marking against the order.",
          "Ask for the dimension drawing for each run and branch pair; reducing combinations do not follow the size-on-size tables.",
          "Mistake: naming only the branch when the run wall differs.",
          "Mistake: ordering by trademark alone, with no run size, class or wall.",
          "Mistake: assuming one outlet type covers every end; each type has its own branch end."
        ],
        "cta": {
          "label": "Request an outlet quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/olets_general.html",
      "https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-97-2025_mar2025.pdf",
      "https://www.wermac.org/fittings/dim_elbolet.html"
    ]
  },
  'forged-fittings/female-adapter': {
    "updated": "2026-12-20",
    "sections": [
      {
        "h2": "Female Thread on One Side, Weld End on the Other",
        "paragraphs": [
          "A female adapter connects a threaded part to a welded line. Its female thread takes a male-threaded valve, gauge, nipple or pipe, and its other end joins the line by welding, either as a socket weld or as a butt weld. It belongs wherever a welded system has to end in, or pass through, a threaded component; the [male adapter](/forged-fittings/male-adapter/) is the same idea with the thread on the outside."
        ]
      },
      {
        "h2": "No B16.11 Table for Adapters",
        "paragraphs": [
          "The dimension tables in B16.11-2021, as ASME's contents list them, cover elbows, tees, crosses, street elbows, couplings, bosses, caps, couplets, plugs and bushings, but no adapters. The overall length and body diameter of a forged female adapter therefore come from the supplier's drawing. What the standard does give is a way to judge each end: the minimum thread length for threaded fittings and the minimum socket depth for socket weld ones."
        ]
      },
      {
        "h2": "Each End Against the B16.11 Minimums (mm)",
        "table": {
          "caption": "Minimum socket depth of ASME B16.11 socket weld fittings and minimum useful thread J of threaded fittings, as listed by Wermac, with the difference (mm)",
          "head": ["NPS", "Socket end: min depth", "Threaded end: min useful thread J", "Thread longer by"],
          "rows": [
            ["1/2", "10", "13.6", "3.6"],
            ["3/4", "13", "13.9", "0.9"],
            ["1", "13", "17.3", "4.3"],
            ["1-1/4", "13", "18", "5.0"],
            ["1-1/2", "13", "18.4", "5.4"],
            ["2", "16", "19.2", "3.2"],
            ["2-1/2", "16", "28.9", "12.9"],
            ["3", "16", "30.5", "14.5"],
            ["4", "19", "33", "14.0"]
          ]
        },
        "bullets": [
          "From NPS 2-1/2 the thread needs nearly twice the length of the socket, so a female adapter is not a symmetric part.",
          "Ask for both figures on the drawing as minimums."
        ]
      },
      {
        "h2": "Naming the Ends Correctly",
        "paragraphs": [
          "Write the threaded end as NPT(F) or FNPT with its size, and the welded end as socket weld with the pipe size, or butt weld with the pipe schedule so the bore and end match the pipe. Engineering ToolBox points out that MPT and FPT, though widely used, are not designations the ANSI standard authorizes. NPT threads need sealant or PTFE tape at assembly; only dryseal NPTF threads seal without it."
        ]
      },
      {
        "h2": "Female Adapter, Union or Half Coupling",
        "bullets": [
          "Female adapter: an in-line change from a welded pipe to a threaded part.",
          "[Union](/forged-fittings/union/): where the threaded part must come out without turning the pipe; unions are made with threaded or socket weld ends.",
          "[Half coupling](/forged-fittings/half-coupling/): for a threaded branch on the side of a pipe, not at its end."
        ]
      },
      {
        "h2": "Worked RFQ: Gauge Adapter, 3/4 in, on a Welded Line",
        "paragraphs": [
          "Example line: \"Female adapter, 3/4 in NPT(F) × 3/4 in socket weld to suit Schedule 80 pipe, material ASTM A182 F316L, 10 pieces, length to supplier drawing for approval, female thread with no less than 13.9 mm useful length, socket depth no less than 13 mm, EN 10204 3.1 certificate.\"",
          "Here the two minimums are close, 13.9 mm of thread against 13 mm of socket, so a short adapter is possible; at NPS 3 the thread needs 30.5 mm against a 16 mm socket."
        ]
      },
      {
        "h2": "Female Adapter Checks and Mistakes",
        "bullets": [
          "Gauge the female thread with an NPT plug gauge; measure the socket depth, or check the butt weld end against the pipe.",
          "Confirm the length and diameters against the approved drawing, and the grade and heat number against the certificate.",
          "Mistake: ordering \"female adapter, NPS 1\" without saying what the other end is.",
          "Mistake: a BSP or ISO 7-1 female thread where the mating part is NPT. An [adapter](/forged-fittings/adapter/) with one thread of each kind joins the two.",
          "Mistake: fitting an adapter where a union is needed because the joint will be opened."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_sw_tee_cross.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://www.wermac.org/fittings/dim_thd_caps.html",
      "https://www.engineeringtoolbox.com/npt-national-pipe-taper-threads-d_750.html"
    ]
  },
  'forged-fittings/coupolet': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "What Is a Coupolet Used For?",
        "paragraphs": [
          "Threaded outlets are normally forged for Class 3000 or 6000. The coupolet is the light one: a plain round body with a straight bore and a female NPT thread, rated 300 lb. Bonney Forge, which owns the name, describes it as made for fire sprinkler systems and other low-pressure piping.",
          "It is still a welded outlet. The base is shaped to the run pipe and welded over a hole in it, and only the branch joint is threaded. The [branch outlet](/forged-fittings/branch-outlet/) page compares the rest of the family."
        ]
      },
      {
        "h2": "Coupolet Dimensions, NPS 1/2 to 4",
        "paragraphs": [
          "A is the height of the fitting above the root gap, B the outside diameter of its body and C the opening at the base. The last column gives the Class 3000 threaded outlet for the same branch, so you can see what moves if one is swapped for the other."
        ],
        "figure": {
          "src": "/diagrams/coupolet-section.svg",
          "alt": "Section of an NPS 2 coupolet on a run pipe: height A, body diameter B, base opening C, female NPT thread and weld",
          "width": 640,
          "height": 435,
          "caption": "What A, B and C measure, drawn to scale for NPS 2. The weld and the root gap only show the position."
        },
        "table": {
          "caption": "Coupolet (300 lb) dimensions, and the height of a reducing Class 3000 threaded outlet, in mm, converted from the inch sizes in Bonney Forge catalogue W-4-2020",
          "head": ["Branch NPS", "Height A", "Body OD B", "Base opening C", "Threadolet height A"],
          "rows": [
            ["1/2", "23.8", "30.2", "19.3", "25.4"],
            ["3/4", "25.4", "36.6", "24.4", "27.0"],
            ["1", "30.2", "39.7", "31.8", "33.3"],
            ["1-1/4", "33.3", "48.4", "41.0", "33.3"],
            ["1-1/2", "39.7", "55.6", "46.8", "34.9"],
            ["2", "42.9", "69.9", "59.0", "38.1"],
            ["2-1/2", "46.0", "86.0", "75.0", "46.0"],
            ["3", "63.5", "101.6", "88.0", "50.8"],
            ["4", "76.2", "127.0", "113.0", "57.2"]
          ]
        },
        "bullets": [
          "Up to NPS 1 the coupolet is the shorter of the two, by 2 to 3 mm.",
          "At NPS 1-1/4 and 2-1/2 the heights are the same.",
          "At NPS 1-1/2 and 2 the coupolet is about 5 mm taller, at NPS 3 about 13 mm and at NPS 4 about 19 mm, so a swap moves the branch end."
        ]
      },
      {
        "h2": "Which Run Pipes Does One Coupolet Fit?",
        "paragraphs": [
          "The base is cut to a curve, and that curve has to sit on the run pipe with only a small gap. MSS SP-97 allows 1/16 in at the skirt and the crotch, as the maker's catalogue explains, so one fitting can serve several run sizes. In the table, a semicolon separates runs that need different fittings."
        ],
        "table": {
          "caption": "Run pipe sizes (NPS) that share one coupolet base, from Bonney Forge catalogue W-4-2020",
          "head": ["Branch NPS", "Run sizes, grouped by base"],
          "rows": [
            ["1/2", "1/2; 3/4; 1 to 1-1/4; 1-1/2 to 2-1/2; 3 to 8; 10 to 36"],
            ["3/4", "3/4; 1; 1-1/4 to 2; 2-1/2 to 6; 8 to 36"],
            ["1", "1; 1-1/4; 1-1/2 to 2; 2-1/2 to 4; 5 to 8; 10 to 36"],
            ["1-1/4", "1-1/4; 1-1/2; 2 to 2-1/2; 3 to 4; 5 to 8; 10 to 36"],
            ["1-1/2", "1-1/2; 2; 2-1/2; 3 to 4; 5 to 8; 10 to 16; 18 to 36"],
            ["2", "2; 2-1/2; 3; 3-1/2; 4; 5; 6; 8; 10; 12 to 16; 18 to 36"]
          ]
        }
      },
      {
        "h2": "Coupolet or Threadolet: Which One Do You Need?",
        "bullets": [
          "The piping spec asks for 300 lb threaded fittings on a sprinkler or other low-pressure line: coupolet.",
          "The spec asks for Class 3000 or Class 6000: [threadolet](/forged-fittings/threadolet/).",
          "The branch pipe is to be socket-welded, with no thread: [sockolet](/forged-fittings/sockolet/).",
          "The thread is needed on a tank or vessel wall: [half coupling](/forged-fittings/half-coupling/)."
        ]
      },
      {
        "h2": "Does the Indian Sprinkler Code Allow the Weld?",
        "paragraphs": [
          "Check this before you order small sizes. Clause 10.1.9 of IS 15105:2002, the code of practice for automatic sprinkler systems, does not permit welded joints on pipes under 50 mm, and clause 10.2.4 says they should not be permitted for fittings under 50 mm. That could rule out a 1 in coupolet even on a 4 in main.",
          "Where welding is allowed, the same edition asks for a set welding procedure and for welded parts to be galvanised or coated afterwards (10.2.3). Fittings must withstand at least 150% of the maximum working pressure (10.2.2). A revised edition, IS 15105:2021, has been issued, so ask your fire consultant which wording applies.",
          "Approval is a separate question. Bonney Forge states that its own Coupolet is UL Listed and FM approved. That covers its product, not every fitting sold under the name. If your insurer or fire officer needs a listed fitting, say so in the RFQ."
        ]
      },
      {
        "h2": "Cut the Hole Before Welding",
        "paragraphs": [
          "The maker prints one warning under its size table: cut the hole before welding, to rule out \"blind holes\". A blind hole is an outlet welded onto a pipe that was never opened. From outside it looks finished, but no water can reach the branch."
        ],
        "bullets": [
          "Trace the inside of the outlet on the run, cut the hole, and take the loose disc and burrs out of the pipe.",
          "Set the root gap, tack at four points, fill the groove weld, then add the cover fillet.",
          "Keep the cut discs and count them: one disc for every outlet on the spool."
        ]
      },
      {
        "h2": "Worked RFQ: 2 in Outlets on a 6 in Header",
        "paragraphs": [
          "Example line: \"Threaded outlet, coupolet type, 300 lb, 2 in NPT female, for an NPS 6 Schedule 10S run, ASTM A182 F316L, 12 pieces, EN 10204 3.1 certificate, height and body diameter to be stated in the offer.\"",
          "From the tables, each one should stand 42.9 mm above the root gap with a 69.9 mm body. A 2 in outlet for an NPS 6 run is also its own part: NPS 5 and NPS 8 runs take different ones."
        ]
      },
      {
        "h2": "Coupolet Checks and Mistakes",
        "bullets": [
          "Check the thread with an NPT plug gauge. Pipe threaded to IS 554 has the BSPT form and does not match it.",
          "Set a loose outlet on a piece of the run pipe. The gap should look even all round.",
          "Match branch size, run size, grade and heat number with the certificate.",
          "Mistake: writing \"coupolet, Class 3000\". That line asks for two different parts at once.",
          "Mistake: giving the branch size only. Without the run size nobody can pick the base.",
          "Mistake: taking a UL or FM approval for granted because the name is the same."
        ],
        "cta": {
          "label": "Request an outlet quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://bonneyforge.com/assets/files/BC_min.pdf",
      "https://bonneyforge.com/products/olets-pipets/coupolet.php",
      "https://law.resource.org/pub/in/bis/S03/is.15105.2002.pdf"
    ]
  },
  'forged-fittings/nipolet': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "What Is a Nipolet Used For?",
        "paragraphs": [
          "Valve take-offs, drains and vents. The usual way to build one is in three parts: a sockolet on the header, a cut nipple welded into it, and the valve on the end. A nipolet makes the first two in one forging. With a socket weld valve the welds drop from three to two; with a threaded valve, from two to one.",
          "The base is shaped to the run pipe and welded over a hole, like any other [branch outlet](/forged-fittings/branch-outlet/). The difference is the long neck. Bonney Forge, which owns the name, sells it in extra strong and double extra strong walls."
        ]
      },
      {
        "h2": "Nipolet Dimensions: Wall, Bore and Base Width",
        "paragraphs": [
          "The maker's catalogue lists branch sizes NPS 1/2 to 2 in two walls, XS and XXS. The wall sets the bore, so look at both before choosing."
        ],
        "table": {
          "caption": "Nipolet by branch size, in mm. Wall: ASME B36.10M, as on our pipe schedule chart. Bore: pipe OD minus two walls. Base width: B in Bonney Forge catalogue W-4-2020, converted from inches",
          "head": ["Branch NPS", "XS wall", "XS bore", "XS base", "XXS wall", "XXS bore", "XXS base"],
          "rows": [
            ["1/2", "3.73", "13.9", "34.9", "7.47", "6.4", "34.9"],
            ["3/4", "3.91", "18.9", "44.5", "7.82", "11.0", "44.5"],
            ["1", "4.55", "24.3", "54.0", "9.09", "15.2", "50.8"],
            ["1-1/4", "4.85", "32.5", "65.1", "9.70", "22.8", "61.9"],
            ["1-1/2", "5.08", "38.1", "73.0", "10.16", "27.9", "69.9"],
            ["2", "5.54", "49.3", "88.9", "11.07", "38.2", "82.6"]
          ]
        },
        "bullets": [
          "On drains, the bore is the figure to watch. A 1/2 in XXS nipolet leaves 6.4 mm, less than half of the 13.9 mm in XS.",
          "The bore is tapered, so it opens out towards the header: 15/16 in (23.8 mm) at the base of a 1/2 in XS nipolet."
        ]
      },
      {
        "h2": "XS or XXS: Matching the Fitting Class",
        "paragraphs": [
          "Nipolets are listed by wall, but the fittings they join are listed by class. ASME B16.11 pairs each class with a pipe wall, and the [boss](/forged-fittings/boss/) page shows the full table. For a nipolet it comes down to this:"
        ],
        "bullets": [
          "Plain end into a Class 3000 socket weld fitting: XS.",
          "Plain end into Class 6000: the pair is Schedule 160, which lies between the two standard walls, so XXS covers it.",
          "Male thread into a Class 3000 threaded fitting: again Schedule 160, so XXS. With a thread, XS pairs with Class 2000 only.",
          "Plain end into Class 9000, or male thread into Class 6000: XXS."
        ]
      },
      {
        "h2": "Which Length Clears Your Insulation?",
        "paragraphs": [
          "Four lengths are standard: 3-1/2, 4-1/2, 5-1/2 and 6-1/2 in, which is 88.9, 114.3, 139.7 and 165.1 mm. The length runs from the crown of the run pipe, above the root gap, to the end of the neck. Other lengths are made to order.",
          "Insulation usually decides. With 50 mm of insulation, the 88.9 mm length leaves 38.9 mm showing for the valve end. With 75 mm it leaves only 13.9 mm, so take 114.3 mm, which leaves 39.3 mm."
        ],
        "figure": {
          "src": "/diagrams/nipolet-lengths.svg",
          "alt": "Four nipolets, 88.9, 114.3, 139.7 and 165.1 mm long, on a run pipe with lines at 50 mm and 75 mm of insulation",
          "width": 640,
          "height": 539,
          "caption": "The four standard lengths of a 3/4 in XS nipolet, to scale, against 50 mm and 75 mm of insulation."
        }
      },
      {
        "h2": "Plain End or Male Thread?",
        "bullets": [
          "Plain end, which the maker calls male socket weld: it slides into the valve socket and is welded there. Nothing to seal, but the valve has to be cut off to change it.",
          "Male NPT thread: the valve screws on and can come off again. The thread needs sealant, and it is cut into the wall.",
          "The branch should end in a socket, a female thread or a butt weld instead: [sockolet](/forged-fittings/sockolet/), [threadolet](/forged-fittings/threadolet/) or [weldolet](/forged-fittings/weldolet/)."
        ]
      },
      {
        "h2": "Run Sizes Change With the Wall",
        "paragraphs": [
          "One base fits a group of run sizes, and the groups are not the same for XS and XXS. For a 3/4 in nipolet the maker lists these, with a semicolon between runs that need different fittings:"
        ],
        "bullets": [
          "XS: 3/4; 1; 1-1/4 to 1-1/2; 2 to 2-1/2; 3 to 5; 6 to 12; 14 to 36; flat.",
          "XXS: 3/4 to 1; 1-1/4 to 2; 2-1/2 to 6; 8 to 36; flat.",
          "So give the run size and the wall together. For a 5 in run, the XS and XXS nipolets come from different groups."
        ]
      },
      {
        "h2": "Worked RFQ: Drain Points on a 6 in Header",
        "paragraphs": [
          "Example line: \"Nipple outlet, nipolet type, 3/4 in XS, plain end, length 4-1/2 in, for an NPS 6 Schedule 40S run, ASTM A182 F316L, 20 pieces, EN 10204 3.1 certificate, dimension drawing with the offer.\"",
          "Every part of that line fixes something. 3/4 in XS gives an 18.9 mm bore and a 44.5 mm base. 4-1/2 in puts the end 114.3 mm above the pipe. The NPS 6 run picks the base made for NPS 6 to 12."
        ]
      },
      {
        "h2": "Nipolet Checks and Mistakes",
        "bullets": [
          "Measure the length at the crown of the base. A loose nipolet measures longer overall, because the sides of the saddle hang below the crown.",
          "Measure the neck. For 3/4 in XS, expect 26.67 mm outside and about 18.9 mm inside.",
          "Mistake: ordering a \"Class 3000 nipolet\". The right wall differs for plain and threaded ends, so name the wall.",
          "Mistake: choosing XXS for a dirty drain without looking at the bore.",
          "Mistake: leaving out the end type. Plain and threaded nipolets share the same name and size."
        ],
        "cta": {
          "label": "Request an outlet quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://bonneyforge.com/assets/files/BC_min.pdf",
      "https://bonneyforge.com/products/olets-pipets/nipolet.php",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html"
    ]
  },
  'forged-fittings/sweepolet': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "Sweepolet or Weldolet: Where Does the Weld Go?",
        "paragraphs": [
          "A [weldolet](/forged-fittings/weldolet/) sits on top of the run pipe, so its weld fills a corner. A sweepolet is set into the wall of the run pipe, edge to edge, so its weld is a butt weld in line with the wall. Most of the other differences follow from that one."
        ],
        "figure": {
          "src": "/diagrams/sweepolet-weld.svg",
          "alt": "Sections of a weldolet and a sweepolet on a run pipe with the welds marked",
          "width": 640,
          "height": 389,
          "caption": "Sections along the run pipe, not to scale. The weldolet weld fills a corner; the sweepolet weld joins two edges face to face."
        },
        "table": {
          "caption": "Weldolet and sweepolet compared, from the catalogue and product pages of Bonney Forge, which owns both names",
          "head": ["Point", "Weldolet", "Sweepolet"],
          "rows": [
            ["Position", "On the run, over the hole", "Set into the run wall"],
            ["Hole traced from", "The inside of the outlet", "The outer edge of the fitting"],
            ["Weld to the run", "Groove weld plus cover fillet", "Full-penetration butt weld"],
            ["Sizes", "Listed in the catalogue", "Engineered to order"],
            ["Weld examination", "Agree the method with your NDT team", "Radiography, ultrasonic and other standard methods"],
            ["Chosen for", "General branches", "Vibration, load cycles, critical lines"]
          ]
        }
      },
      {
        "h2": "When Is a Sweepolet Worth It?",
        "paragraphs": [
          "It needs more engineering and a more careful hole, so there should be a reason. The maker points to three:"
        ],
        "bullets": [
          "Flow-induced or acoustic-induced vibration at the branch.",
          "Many load cycles: the contour gives a low stress intensification factor and a long fatigue life.",
          "A branch weld that has to be radiographed. ASME B31.3-2022 gives such branches their own drawing, Fig. 328.5.4E, \"Acceptable Details for Branch Attachments Suitable for 100% Radiography\".",
          "If none of these applies, a weldolet does the job. If the branch is nearly as large as the run, compare a [reducing tee](/buttweld-fittings/#tees)."
        ]
      },
      {
        "h2": "What to Ask About the SIF",
        "paragraphs": [
          "The stress intensification factor, SIF or i-factor, is the multiplier a stress engineer puts on bending stress at a fitting. The lower it is, the more load cycles the joint can take. A supplier who offers a \"low SIF\" should be able to say how low and where the figure comes from.",
          "The ASME document on the subject is B31J-2023. Its Table 1-1 lists stress intensification and flexibility factors, and its Appendix A gives the test procedure for finding one. So ask two things: is the figure from the table or from a test, and for which run and branch walls?"
        ]
      },
      {
        "h2": "Insert Outlet Heights for a First Layout",
        "paragraphs": [
          "The maker prints no size table for the Sweepolet, because each one is engineered for its job. For a first layout you can use the Vesselet, a contoured insert outlet in the WFI brochure on the same maker's site. Replace these figures with the height on your approval drawing."
        ],
        "table": {
          "caption": "Butt weld Vesselet by branch size: nominal dimension A for STD × STD and XS × XS, read here as the outlet height, and approximate weight, from the WFI product brochure; mm and kg converted",
          "head": ["Branch NPS", "Height A (in)", "Height A (mm)", "Weight (kg)"],
          "rows": [
            ["1", "1-1/4", "31.8", "0.5"],
            ["1-1/2", "1-3/4", "44.5", "0.8"],
            ["2", "1-1/2", "38.1", "1.4"],
            ["3", "1-11/16", "42.9", "3.1"],
            ["4", "2-1/16", "52.4", "5.5"],
            ["6", "2-11/16", "68.3", "11.1"],
            ["8", "3", "76.2", "20.0"],
            ["10", "3-1/8", "79.4", "28.7"],
            ["12", "3-5/16", "84.1", "44.6"],
            ["16", "3-3/4", "95.3", "64.4"],
            ["20", "5-1/8", "130.2", "94.3"],
            ["24", "5-5/8", "142.9", "142.0"]
          ]
        }
      },
      {
        "h2": "What to Send for Each Design Code",
        "paragraphs": [
          "Every enquiry needs the run size and wall, the branch size and wall, the material and the quantity. The design code decides the rest, as the WFI brochure sets out for its insert outlets."
        ],
        "table": {
          "caption": "Ordering data for a contoured insert outlet by design code, from the WFI product brochure",
          "head": ["Design code", "How strength is shown", "Also send"],
          "rows": [
            ["ASME B31.1, B31.3, Section III", "Burst tests of the product line", "Nothing more, unless your specification asks"],
            ["ASME B31.4, B31.8, Section I, Section VIII", "Area replacement, worked out for the job", "Design pressure, design temperature, corrosion allowance"]
          ]
        },
        "bullets": [
          "For gas lines to ASME B31.8, ask which route the supplier will use. The brochure works by area replacement, while the Bonney Forge catalogue quotes paragraph 831.3.6 of the code, which also accepts a proof test, a measured stress analysis or engineering calculations."
        ]
      },
      {
        "h2": "How the Fitting Is Cut In",
        "paragraphs": [
          "Do not cut the hole until the fitting is on site. The line comes from the fitting's own edge, not from a catalogue figure. A hole traced from the inside of the outlet, as for a weldolet, is far too small. The maker's order of work is:"
        ],
        "bullets": [
          "Set the fitting on the run and scribe round its outermost edge.",
          "Cut to that line, parallel to the axis of the branch.",
          "Make a second cut for the weld bevel in your procedure.",
          "Brace the fitting, line up the centres and tack at four points.",
          "Complete the full-penetration weld all round."
        ]
      },
      {
        "h2": "Worked RFQ: 4 in Branch on a 10 in Line",
        "paragraphs": [
          "Example line: \"Contoured insert outlet, sweepolet type, run NPS 10, 9.27 mm wall × branch NPS 4, 6.02 mm wall, ASTM A182 F316L, butt weld ends to ASME B16.25, design code ASME B31.3, 4 pieces, approval drawing before manufacture, basis of the SIF to be stated, EN 10204 3.1 certificate.\"",
          "Both walls are Schedule 40S here, read from the [pipe schedule chart](/pipe-schedule-chart/). Written in mm, they leave no doubt about the wall the insert has to meet."
        ]
      },
      {
        "h2": "Sweepolet Checks and Mistakes",
        "bullets": [
          "Check both bevels, both walls and the contour against the approved drawing.",
          "Keep the radiograph or ultrasonic report of each attachment weld. It is what the fitting was bought for.",
          "Mistake: calling it a full-encirclement fitting. A sweepolet covers only the area around the branch and does not wrap round the pipe.",
          "Mistake: ordering by Class 3000 or 6000. A butt weld outlet goes by wall thickness.",
          "Mistake: leaving out the run wall. The insert takes the place of part of that wall.",
          "Mistake: sending ASME B31.8 or Section VIII work without pressure, temperature and corrosion allowance."
        ],
        "cta": {
          "label": "Request an outlet quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://bonneyforge.com/assets/files/BC_min.pdf",
      "https://bonneyforge.com/products/olets-pipets/sweepolet.php",
      "https://bonneyforge.com/assets/files/20140331WFIProduct.pdf",
      "https://www.asme.org/getmedia/6514398f-744e-445f-9ed6-2d6ef046707e/toc_b31j_2023.pdf",
      "https://www.asme.org/getmedia/2d6bec7b-1177-4ee1-82ea-e5d5a86abab7/B31-3_2022_ToC.pdf"
    ]
  },
  'forged-fittings/barrel-nipple': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "What Makes It a Barrel Nipple?",
        "paragraphs": [
          "In India the name has a fixed meaning. IS 1239 (Part 2):2011 draws three nipples: a running nipple with parallel threads, a close taper nipple whose two taper threads meet in the middle, and a barrel nipple with a taper thread at each end and a plain centre. Only the barrel nipple leaves bare pipe for a wrench.",
          "Elsewhere the same part is simply a pipe nipple, ordered by length, as in ASTM A733. It is cut from pipe and threaded. It is not a forging, and it has no class of its own: the pipe schedule sets its strength."
        ],
        "figure": {
          "src": "/diagrams/is1239-nipples.svg",
          "alt": "Running, close taper and barrel nipples at 25 NB, 33, 46 and 60 mm long",
          "width": 640,
          "height": 357,
          "caption": "The three nipples of IS 1239 (Part 2) at 25 NB in their shortest lengths, to scale."
        }
      },
      {
        "h2": "Barrel Nipple Size Chart: Lengths to IS 1239",
        "paragraphs": [
          "These are the shortest lengths the standard allows for a barrel nipple. The last column shows what is left between the threads."
        ],
        "table": {
          "caption": "Barrel nipple length from IS 1239 (Part 2):2011, Table 2; BSPT threads per inch from IS 554:1999, Table 1. Plain centre is worked out here and rounded: length minus two useful threads of IS 554, before the thread run-out",
          "head": ["Nominal bore (mm)", "NPS", "Shortest length (mm)", "Threads per inch", "Plain centre (mm)"],
          "rows": [
            ["6", "1/8", "32", "28", "19"],
            ["8", "1/4", "38", "19", "19"],
            ["10", "3/8", "38", "19", "18"],
            ["15", "1/2", "51", "14", "25"],
            ["20", "3/4", "54", "14", "25"],
            ["25", "1", "60", "11", "26"],
            ["32", "1-1/4", "70", "11", "32"],
            ["40", "1-1/2", "70", "11", "32"],
            ["50", "2", "79", "11", "32"],
            ["65", "2-1/2", "89", "11", "36"],
            ["80", "3", "102", "11", "42"],
            ["100", "4", "114", "11", "42"],
            ["125", "5", "124", "11", "44"],
            ["150", "6", "127", "11", "47"]
          ]
        },
        "bullets": [
          "The lengths are minimums. The standard lets them run over by 3 mm up to 10 NB, 4.5 mm at 15 to 25 NB, 6 mm at 32 to 50 NB and 8 mm from 65 NB.",
          "Need a longer one? Give the overall length, end to end."
        ]
      },
      {
        "h2": "NPT Nipples: the First Length With a Plain Centre",
        "paragraphs": [
          "NPT nipples come in inch lengths. One stainless range published in 2026 starts with the close nipple, goes up to 6 in by half inches and then to 12 in by whole inches. The shortest ones have no bare pipe. At NPS 1/2 the two threads take up 1-1/2 in, so a nipple of that length is thread from end to end."
        ],
        "table": {
          "caption": "First listed NPT nipple length that leaves a plain centre. Thread length (approximate): Engineering ToolBox. Listed lengths: Bluefin stainless nipple sheet, 2026. Plain centre = length minus two threads, rounded",
          "head": ["NPS", "Thread per end (in)", "First length with plain centre (in)", "Plain centre (mm)"],
          "rows": [
            ["1/8", "3/8", "1-1/2", "19"],
            ["1/4", "5/8", "1-1/2", "6"],
            ["3/8", "5/8", "1-1/2", "6"],
            ["1/2", "3/4", "2", "13"],
            ["3/4", "3/4", "2", "13"],
            ["1", "7/8", "2", "6"],
            ["1-1/4", "1", "2-1/2", "13"],
            ["1-1/2", "1", "2-1/2", "13"],
            ["2", "1", "2-1/2", "13"],
            ["2-1/2", "1-1/2", "3-1/2", "13"],
            ["3", "1-1/2", "3-1/2", "13"],
            ["4", "1-5/8", "3-1/2", "6"],
            ["5", "1-3/4", "4", "13"],
            ["6", "1-3/4", "4", "13"]
          ]
        }
      },
      {
        "h2": "Can a Stainless Nipple Be Ordered to IS 1239?",
        "paragraphs": [
          "Not as it stands. IS 1239 (Part 2) says barrel nipples are made from medium or heavy tube to IS 1239 (Part 1), and that is carbon steel tube for water, non-hazardous gas, air and steam. A stainless nipple can borrow the lengths and the IS 554 thread, but not the material.",
          "So write it in two parts: lengths and threads as IS 1239 (Part 2), pipe to ASTM A312 TP304L or TP316L. Or order to ASTM A733, which covers both welded and seamless nipples in carbon steel and austenitic stainless steel, NPS 1/8 to 12, with NPT threads."
        ]
      },
      {
        "h2": "Which Nipple Should You Order?",
        "bullets": [
          "There is room for a pipe wrench between the fittings: barrel nipple.",
          "The fittings have to sit as close as the threads allow: [close nipple](/forged-fittings/close-nipple/).",
          "You want to tighten it with a spanner: [hex nipple](/forged-fittings/hex-nipple/).",
          "The two ends are different sizes: [reducing nipple](/forged-fittings/reducing-nipple/).",
          "The bore has to be polished for a clean utility: [electropolished barrel nipple](/electropolished-pipe-fittings/electropolished-barrel-nipple/)."
        ]
      },
      {
        "h2": "Worked RFQ: 25 NB, 100 mm Long",
        "paragraphs": [
          "Example line: \"Barrel nipple, 25 NB (NPS 1), overall length 100 mm, R 1 taper thread both ends to IS 554, pipe ASTM A312 TP316L Schedule 80S, 50 pieces, EN 10204 3.1 certificate.\"",
          "R is the IS 554 mark for a taper external thread, so \"R 1\" says BSPT and not NPT. Two useful threads of 16.8 mm leave about 66 mm of plain centre."
        ]
      },
      {
        "h2": "Barrel Nipple Checks and Mistakes",
        "bullets": [
          "Measure the overall length, then count the threads in one inch. The [NPT and BSPT table](/electropolished-pipe-fittings/electropolished-hex-nipple/) lists both by size; at NPS 1/2 and 3/4 the count is the same, so gauge those.",
          "Measure the wall at the end face against the schedule ordered.",
          "The pressure test clause of IS 1239 (Part 2), clause 11.1, names fittings and sockets, not nipples. If you want nipples tested, write it in the order.",
          "Mistake: ordering a nipple to ASME B16.11. The contents list of its 2021 edition names elbows, tees, couplings, caps, plugs and bushings, but no nipples.",
          "Mistake: writing \"BSP\" alone. It does not say taper or parallel.",
          "Mistake: giving the gap between two fittings as the nipple length. The threads go inside the fittings, so add the make-up at both ends."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://law.resource.org/pub/in/bis/S10/is.1239.2.2011.pdf",
      "https://law.resource.org/pub/in/bis/S01/is.554.1999.pdf",
      "https://store.astm.org/a0733-25.html",
      "https://s3.amazonaws.com/s3.supplyhouse.com/product_files/Bluefin_Stainless_Steel_Pipe_Nipple_SpecSheet_Rev26.pdf",
      "https://www.engineeringtoolbox.com/npt-national-pipe-taper-threads-d_750.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"
    ]
  },
  'forged-fittings/close-nipple': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "Three Short Nipples, Three Different Parts",
        "paragraphs": [
          "\"Close nipple\" on a drawing can mean any of three parts, and they are not the same length. Here they are at 15 NB (NPS 1/2)."
        ],
        "table": {
          "caption": "Three short nipples at 15 NB, from a 2026 stainless nipple sheet with ASTM A733 dimensions and from IS 1239 (Part 2):2011, Table 2",
          "head": ["Name and standard", "Threads", "Length"],
          "rows": [
            ["Close nipple, ASTM A733", "NPT taper, full length", "28.6 mm"],
            ["Close taper nipple, IS 1239 (Part 2)", "BSPT taper from each end, meeting in the middle", "37 mm minimum"],
            ["Running nipple, IS 1239 (Part 2)", "Parallel, full length", "27 mm minimum"]
          ]
        },
        "bullets": [
          "A running nipple does not seal on its own thread. IS 554 says parallel external pipe threads are not suitable as jointing threads.",
          "None of the three has a hexagon. A nipple with one in the middle is a [hex nipple](/forged-fittings/hex-nipple/)."
        ]
      },
      {
        "h2": "Close Nipple Length Chart and the Gap It Leaves",
        "paragraphs": [
          "On an isometric the useful figure is not the length but the gap between the two fittings once both threads are made up. The table works it out for each size."
        ],
        "figure": {
          "src": "/diagrams/close-nipple-gap.svg",
          "alt": "Section of an NPS 1 close nipple screwed 14.3 mm into a fitting at each end, with a gap of 9.5 mm between the fittings",
          "width": 640,
          "height": 512,
          "caption": "NPS 1 close nipple after make-up, to scale: 38.1 mm long, 14.3 mm inside each fitting, 9.5 mm between them."
        },
        "table": {
          "caption": "NPT close nipple: length from the 2026 Bluefin stainless nipple sheet (dimensions per ASTM A733), make-up by hand and wrench from Engineering ToolBox. Gap = length minus two make-ups, rounded to 1 mm",
          "head": ["NPS", "Length (in)", "Length (mm)", "Make-up per end (mm)", "Gap (mm)"],
          "rows": [
            ["1/8", "3/4", "19.1", "6.4", "6"],
            ["1/4", "7/8", "22.2", "9.5", "3"],
            ["3/8", "1", "25.4", "9.5", "6"],
            ["1/2", "1-1/8", "28.6", "11.1", "6"],
            ["3/4", "1-3/8", "34.9", "12.7", "10"],
            ["1", "1-1/2", "38.1", "14.3", "10"],
            ["1-1/4", "1-5/8", "41.3", "14.3", "13"],
            ["1-1/2", "1-3/4", "44.5", "14.3", "16"],
            ["2", "2", "50.8", "15.9", "19"],
            ["2-1/2", "2-1/2", "63.5", "22.2", "19"],
            ["3", "2-5/8", "66.7", "25.4", "16"],
            ["4", "2-7/8", "73.0", "27.0", "19"],
            ["5", "3", "76.2", "30.2", "16"],
            ["6", "3-1/8", "79.4", "30.2", "19"]
          ]
        },
        "bullets": ["The make-up is approximate. Use the gap to plan the layout, not as a tolerance."]
      },
      {
        "h2": "Close Taper and Running Nipples: IS 1239 Lengths",
        "paragraphs": [
          "For BSPT lines the Indian standard gives its own lengths, in mm. Both kinds may be made from heavy tube only (clause 8.2). The next section shows why the wall matters so much here."
        ],
        "table": {
          "caption": "Shortest lengths of close taper and running nipples from IS 1239 (Part 2):2011, Table 2",
          "head": ["Nominal bore (mm)", "NPS", "Running nipple (mm)", "Close taper nipple (mm)"],
          "rows": [
            ["6", "1/8", "13", "19"],
            ["8", "1/4", "19", "27"],
            ["10", "3/8", "21", "28"],
            ["15", "1/2", "27", "37"],
            ["20", "3/4", "30", "39"],
            ["25", "1", "33", "46"],
            ["32", "1-1/4", "38", "51"],
            ["40", "1-1/2", "38", "51"],
            ["50", "2", "48", "60"],
            ["65", "2-1/2", "51", "69"],
            ["80", "3", "57", "75"],
            ["100", "4", "70", "87"]
          ]
        }
      },
      {
        "h2": "Schedule 40 or 80? Look Under the Thread",
        "paragraphs": [
          "A close nipple is threaded from end to end, so no part of it has the full wall. What counts is the metal between the root of the thread and the bore. At NPS 1/2 the thread takes about half of a Schedule 40S wall; Schedule 80S leaves two-thirds more.",
          "The end of the nipple is thinner still, because the thread is tapered. That is a good reason to order Schedule 80S close nipples even where the rest of the line is Schedule 40S."
        ],
        "table": {
          "caption": "Wall left under a BSPT thread on stainless pipe, in mm, worked out at the gauge plane: (IS 554 minor diameter minus pipe bore) divided by two. Pipe sizes from our pipe schedule chart",
          "head": ["NPS", "Sch 40S wall", "40S under thread", "Sch 80S wall", "80S under thread"],
          "rows": [
            ["1/2", "2.77", "1.4", "3.73", "2.4"],
            ["3/4", "2.87", "1.6", "3.91", "2.6"],
            ["1", "3.38", "1.8", "4.55", "3.0"],
            ["1-1/4", "3.56", "2.0", "4.85", "3.2"],
            ["1-1/2", "3.68", "2.0", "5.08", "3.4"],
            ["2", "3.91", "2.1", "5.54", "3.7"]
          ]
        }
      },
      {
        "h2": "How Do You Tighten It?",
        "paragraphs": [
          "There is no bare pipe for a wrench and no flat for a spanner, and a wrench on the thread ruins it. Fitters use a nipple chuck, or screw a spare coupling onto the free end and turn that. If the joint will be opened often, order a hex nipple, or a [barrel nipple](/forged-fittings/barrel-nipple/) if there is room for one."
        ]
      },
      {
        "h2": "Worked RFQ: NPS 1 Close Nipples",
        "paragraphs": [
          "Example line: \"Close nipple, NPS 1, 1-1/2 in long, NPT to ASME B1.20.1, threaded full length, dimensions to ASTM A733, pipe ASTM A312 TP304L Schedule 80S, 40 pieces, EN 10204 3.1 certificate.\"",
          "Two NPS 1 fittings joined this way sit about 10 mm apart. For a BSPT line the same need reads: \"close taper nipple, 25 NB, 46 mm, R 1 thread to IS 554\"."
        ]
      },
      {
        "h2": "Close Nipple Checks and Mistakes",
        "bullets": [
          "Measure the length first. At NPS 1/2, 28.6 mm is the NPT close nipple; 37 mm or a little more is the IS 1239 close taper nipple.",
          "Gauge the thread at both ends, and check the wall at the end face.",
          "Mistake: ordering Schedule 40S because the welded line is Schedule 40S. The line has no thread cut into it.",
          "Mistake: writing \"running nipple\" for a joint that has to seal on the thread.",
          "Mistake: naming ASME B16.11. It is a standard for forged fittings, and its contents list has no nipples."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://s3.amazonaws.com/s3.supplyhouse.com/product_files/Bluefin_Stainless_Steel_Pipe_Nipple_SpecSheet_Rev26.pdf",
      "https://store.astm.org/a0733-25.html",
      "https://law.resource.org/pub/in/bis/S10/is.1239.2.2011.pdf",
      "https://law.resource.org/pub/in/bis/S01/is.554.1999.pdf",
      "https://www.engineeringtoolbox.com/npt-national-pipe-taper-threads-d_750.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf"
    ]
  },
  'forged-fittings/spacer-ring': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "What Is a Spacer Ring Used For?",
        "paragraphs": [
          "To keep a space. The ring sits between two flanges with a gasket on each side, and flow passes through its bore. When the line has to be isolated, the ring comes out and a solid blank of the same thickness goes in, without pulling the pipes apart.",
          "It has no bolt holes: it sits inside the bolts. On drawings it is also called a ring spacer or paddle spacer. The solid half of the pair is a paddle blank, or spade, and the [paddle blank and spacer](/flanges/paddle-blind-spacer-flanges/) page covers ordering the two as a set."
        ]
      },
      {
        "h2": "Spacer Ring Dimensions: Class 150, 300 and 600",
        "paragraphs": [
          "Read the size from the flange NPS and the pressure class together. Each cell gives outside diameter × bore × thickness."
        ],
        "table": {
          "caption": "Ring spacer outside diameter × bore × thickness in mm, for raised face flanges, ASME B16.48 sizes as published by Wermac",
          "head": ["NPS", "Class 150", "Class 300", "Class 600"],
          "rows": [
            ["1/2", "45×16×3", "51×16×6.4", "51×16×6.4"],
            ["3/4", "54×21×3", "64×21×6.4", "64×21×6.4"],
            ["1", "64×27×3", "70×27×6.4", "70×27×6.4"],
            ["1-1/2", "83×48×6.4", "92×48×6.4", "92×43×9.7"],
            ["2", "102×61×6.4", "108×61×9.7", "108×55×9.7"],
            ["3", "133×89×6.4", "146×89×9.7", "146×83×12.7"],
            ["4", "172×114×9.7", "178×114×12.7", "191×108×15.7"],
            ["6", "219×168×12.7", "248×168×15.7", "264×162×22.4"],
            ["8", "276×219×12.7", "305×219×22.4", "318×212×28.4"],
            ["10", "337×273×15.7", "359×273×25.4", "397×265×35.1"],
            ["12", "406×324×19.1", "419×324×28.4", "454×315×41.1"],
            ["16", "511×406×22.4", "536×406×38.1", "562×397×50.8"],
            ["20", "603×508×28.4", "651×508×44.5", "679×497×63.5"],
            ["24", "714×610×31.8", "772×610×50.8", "787×597×73.2"]
          ]
        },
        "bullets": [
          "Classes 900, 1500 and 2500 have their own tables in ASME B16.48.",
          "From NPS 1-1/2 up, the bore in Class 150 and 300 is the outside diameter of the pipe, so the ring does not narrow the line.",
          "For ring-joint flanges, the contents list of B16.48-2015 shows sizes for figure-8 blanks only. A ring-joint spacer needs a drawing."
        ]
      },
      {
        "h2": "Why the Class Matters",
        "paragraphs": [
          "At NPS 6, going from Class 150 to Class 600 changes all three figures. The outside diameter grows from 219 to 264 mm, the thickness from 12.7 to 22.4 mm, and the bore shrinks from 168 to 162 mm.",
          "So a Class 150 ring in a Class 600 joint would sit loose inside the bolts. It would also hold a gap 9.7 mm too small for the Class 600 blank that has to go in later."
        ]
      },
      {
        "h2": "How Much Longer Must the Studs Be?",
        "paragraphs": [
          "Longer by the ring thickness plus one more gasket, because the joint now has two. With a 3 mm gasket that is 12.7 + 3 = 15.7 mm at NPS 6 Class 150, and 28.4 + 3 = 31.4 mm at NPS 12 Class 300.",
          "Order the [stud bolts](/fasteners/stud-bolts/) with the ring. If the old studs turn out too short on the day of the shutdown, the joint cannot be closed."
        ]
      },
      {
        "h2": "The Hole in the Handle",
        "paragraphs": [
          "Once the joint is bolted up, nobody can see whether a ring or a solid blank is inside. ASME B16.48 has a section on telling them apart. As Wermac reports it, the handle of a ring spacer has one through hole of at least 12 mm near its end, and the handle of a blank is solid. The flange size and class should be marked on the handle as well.",
          "So a hole should mean open and a solid handle blocked. Do not rely on the hole alone. The same page warns that heavy blanks are often given a lifting hole, and that many companies have their own handle rules. Read the marking too, and tell us your plant's rule when you order."
        ],
        "figure": {
          "src": "/diagrams/spacer-ring-handle.svg",
          "alt": "Front view of a spacer ring with a hole in its handle and a blank with a solid handle, both inside the flange bolts",
          "width": 640,
          "height": 509,
          "caption": "NPS 6 Class 150 spacer ring and blank, to scale, inside the eight 3/4 in bolts of the flange."
        }
      },
      {
        "h2": "How Heavy Is a Spacer Ring?",
        "paragraphs": [
          "Worked out from the table for 304 stainless at 7.93 g/cm³, without the handle, a ring weighs about 1.6 kg at NPS 6 Class 150, 7 kg at NPS 12 Class 150 and 27 kg at NPS 24 Class 150. In Class 600 the NPS 24 ring weighs about 120 kg, so plan the lifting before the joint is opened."
        ]
      },
      {
        "h2": "Spacer Ring, Spectacle Blind or Bleed Ring?",
        "bullets": [
          "The line is blanked rarely, or the pipe is large: spacer ring with a separate paddle blank.",
          "The line is blanked often and there is room to swing the plate: [spectacle blind](/flanges/spectacle-blind-flanges/).",
          "You need a drain, vent or gauge point at the joint: [bleed ring](/forged-fittings/bleed-ring/).",
          "You only have to fill a length, and no blank will ever go in: a plain ring to your drawing, without a handle."
        ]
      },
      {
        "h2": "Worked RFQ: NPS 8 Class 300",
        "paragraphs": [
          "Example line: \"Ring spacer to ASME B16.48, NPS 8, Class 300, for raised face flanges to ASME B16.5, 316L plate or forging, handle with 12 mm indicator hole, size and class marked on the handle, 2 pieces, EN 10204 3.1 certificate.\" The part to expect is 305 × 219 × 22.4 mm.",
          "Flat faces are the usual form; a raised face is the buyer's option, so write it if you want one. For a plain ring, send the outside diameter, bore, thickness, tolerance and face finish, and the NPS and class of the flanges it goes between."
        ]
      },
      {
        "h2": "Spacer Ring Checks and Mistakes",
        "bullets": [
          "Lay the ring on the flange. Wermac's rule is that it is slightly larger than the raised face, with the bolts just not touching it.",
          "Measure the thickness at several points. It has to match the blank it will be swapped with.",
          "Fit new gaskets every time the ring and the blank change places.",
          "Mistake: asking for a ring that matches the bolt circle. It has no holes and must stay inside the bolts.",
          "Mistake: ordering by NPS alone.",
          "Mistake: treating the ring as isolation. Its bore is open, so only the solid blank shuts the line."
        ],
        "cta": {
          "label": "Request a spacer ring quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/flanges/dimensions_spades_ring-spacer_paddle-blind_paddle-spacer.html",
      "https://www.wermac.org/flanges/flanges_special_spectacle-blinds_spades_ring-spacers_paddle-spacers.html",
      "https://www.asme.org/getmedia/29d40f25-33c4-4107-b9f3-e60843c219b6/35834.pdf"
    ]
  },
  'forged-fittings/hex-nipple': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "Which Standard Covers a Hex Nipple?",
        "paragraphs": [
          "Not ASME B16.11. The contents list of its 2021 edition names elbows, tees, couplings, caps, plugs and bushings, but no nipples. What you can name depends on the thread."
        ],
        "bullets": [
          "BSPT in stainless: ISO 4144. It lists hexagon nipples as type N1 (equal) and N2 (reducing), with threads to ISO 7-1.",
          "BSPT in Indian sizes: IS 1239 (Part 2), Table 28, shown below. That standard never mentions stainless steel, so give the grade and its ASTM standard on a line of their own.",
          "NPT: the thread is ASME B1.20.1. B16.11 has no sizes to go with it, so write the overall length and the bore."
        ]
      },
      {
        "h2": "Hex Nipple Size Chart in mm",
        "paragraphs": [
          "These are the equal hexagon nipples of IS 1239 (Part 2), from 1/8 to 4 in. The length is the least the standard allows, and the bore is the largest."
        ],
        "figure": {
          "src": "/diagrams/hex-nipple-dimensions.svg",
          "alt": "Side and end view of a 25 NB hex nipple: two 21 mm threads and a 10 mm hexagon make 52 mm, 35.3 mm across the flats, 25 mm bore",
          "width": 640,
          "height": 404,
          "caption": "25 NB hex nipple to IS 1239 (Part 2), to scale: length A, width across flats B and bore C."
        },
        "table": {
          "caption": "Equal hexagon nipples in mm: shortest overall length A, width across flats B and largest bore C. IS 1239 (Part 2):2011, Table 28",
          "head": ["Nominal bore", "NPS", "Length A", "Across flats B", "Bore C"],
          "rows": [
            ["6", "1/8", "25", "13.1", "5.5"],
            ["8", "1/4", "31", "15.5", "6.5"],
            ["10", "3/8", "33", "17.9", "9.5"],
            ["15", "1/2", "43", "23", "12.5"],
            ["20", "3/4", "48", "27.8", "19"],
            ["25", "1", "52", "35.3", "25"],
            ["32", "1-1/4", "59", "47.2", "32"],
            ["40", "1-1/2", "61", "52", "38"],
            ["50", "2", "68", "61.1", "51"],
            ["65", "2-1/2", "80", "79", "64"],
            ["80", "3", "89", "92", "76"],
            ["100", "4", "102", "117", "100"]
          ]
        },
        "bullets": [
          "Length A is two threads plus the hexagon. At 25 NB that is 21 + 10 + 21 = 52 mm.",
          "The printed table gives the hexagon at 25 NB as 20 mm thick. Every other row adds up to A, and this one only does with 10, so we read the 20 as a misprint."
        ]
      },
      {
        "h2": "Is There a Class 3000 Hex Nipple?",
        "paragraphs": [
          "Catalogues offer them, and some put ASME B16.11 or BS 3799 next to the class. But B16.11 has no dimensions for a nipple, so the class alone does not say how thick the wall will be. The bore does. If an offer names BS 3799, ask for the dimension table that goes with it.",
          "Engineering ToolBox pairs threaded Class 2000 with Schedule 80 pipe, Class 3000 with Schedule 160 and Class 6000 with XXS. The table turns that into a bore you can write on the order."
        ],
        "table": {
          "caption": "Bore in mm of the pipe that goes with each class of threaded fitting: outside diameter minus two walls. Class and schedule pairs from Engineering ToolBox, pipe sizes from our pipe schedule chart",
          "head": ["NPS", "Class 2000 (Sch 80)", "Class 3000 (Sch 160)", "Class 6000 (XXS)"],
          "rows": [
            ["1/2", "13.9", "11.8", "6.4"],
            ["3/4", "18.9", "15.6", "11.0"],
            ["1", "24.3", "20.7", "15.2"],
            ["1-1/4", "32.5", "29.5", "22.8"],
            ["1-1/2", "38.1", "34.0", "27.9"],
            ["2", "49.3", "42.9", "38.2"],
            ["2-1/2", "59.0", "54.0", "45.0"],
            ["3", "73.7", "66.6", "58.4"],
            ["4", "97.2", "87.3", "80.1"]
          ]
        },
        "bullets": [
          "An IS 1239 nipple may be bored out to 25 mm at NPS 1, against 20.7 mm for Schedule 160. Do not fit one in a Class 3000 line."
        ]
      },
      {
        "h2": "Forged or Machined From Bar?",
        "paragraphs": [
          "Ask, because the material standard changes with the answer. A forged nipple is ordered to ASTM A182. For a nipple machined straight from bar, A182 itself points to the bar standards (clause 1.2). For stainless bar that is ASTM A479, and it covers hexagons. The 3.1 certificate should name the same standard as your order."
        ]
      },
      {
        "h2": "How Much Pressure Can It Take?",
        "paragraphs": [
          "ISO 4144 gives one rating for all its stainless fittings: 20 bar from −20 to 40 °C, 16.5 bar at 100 °C, 15 bar at 150 °C and 14 bar at 200 °C. These are non-shock pressures, and they leave out the loads from the piping.",
          "B16.11 gives no rating for an NPT nipple. Its strength is the wall left [under the thread](/forged-fittings/close-nipple/), so your engineer has to check the bore and the grade against the design pressure."
        ]
      },
      {
        "h2": "When Is a Hex Nipple the Wrong Part?",
        "bullets": [
          "Neither fitting can turn. A nipple screws into both, so one side has to rotate. Use a [union](/forged-fittings/union/).",
          "One port only needs a smaller thread. A [hex bushing](/forged-fittings/hex-bushing/) does that inside the port.",
          "The two ports differ in size. Use a [reducing nipple](/forged-fittings/reducing-nipple/).",
          "The fittings must stand further apart. A [barrel nipple](/forged-fittings/barrel-nipple/) comes in longer lengths.",
          "One side is a welded pipe. A [male adapter](/forged-fittings/male-adapter/) does it with one thread instead of two."
        ]
      },
      {
        "h2": "Worked RFQ: NPS 1 in NPT or BSPT",
        "paragraphs": [
          "NPT line: \"Hex nipple, NPS 1, NPT both ends to ASME B1.20.1, bore 20.7 mm (Schedule 160), machined from hexagon bar to ASTM A479 316L, 50 pieces, EN 10204 3.1 certificate.\"",
          "BSPT line: \"Hexagon nipple, equal, size 1, ISO 4144 type N1, R thread to ISO 7-1, stainless steel 316, 50 pieces, EN 10204 3.1 certificate.\" If the two ends differ, write each one, such as R 1 × 1 NPT."
        ]
      },
      {
        "h2": "Hex Nipple Checks and Mistakes",
        "bullets": [
          "Measure the bore first. At NPS 1 it is 24.3 mm for Schedule 80 and 20.7 mm for Schedule 160, and a caliper shows that at once.",
          "Gauge both threads. The [NPT and BSPT table](/electropolished-pipe-fittings/electropolished-hex-nipple/) shows how close the two are at each size.",
          "Compare the certificate with the order: grade, heat number, and A479 or A182.",
          "Mistake: writing Class 3000 and no bore.",
          "Mistake: writing \"IS 1239, SS 316\" as if one standard covered both.",
          "Mistake: turning the nipple with a pipe wrench on its thread. The hexagon is there for the spanner."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://law.resource.org/pub/in/bis/S10/is.1239.2.2011.pdf",
      "https://cdn.standards.iteh.ai/samples/30111/a50ac69221c24896b091e41bc60a11df/ISO-4144-2003.pdf",
      "https://store.astm.org/a0182_a0182m-26b.html",
      "https://store.astm.org/a0479_a0479m-26.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html",
      "https://www.engineeringtoolbox.com/steel-pipes-dimensions-d_43.html"
    ]
  },
  'forged-fittings/reducing-nipple': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "How Much Flow Does the Small End Leave?",
        "paragraphs": [
          "Less than the sizes suggest, because area goes with the square of the bore. The small end of a 1 × 1/2 nipple is half the nominal size of the large end, and it has a third of the area."
        ],
        "figure": {
          "src": "/diagrams/reducing-nipple-bore.svg",
          "alt": "Four pairs of circles to scale, the small bore inside the large one: 1 × 3/4 62% open, 1 × 1/2 33%, 2 × 1-1/2 62%, 2 × 1 26%",
          "width": 640,
          "height": 357,
          "caption": "Yellow is the bore of the small end, inside the bore of the large end. All four are drawn to the same scale."
        },
        "table": {
          "caption": "Largest bore of a male taper end from ISO 4144:2003, Table 3, and the share of the area the small end leaves open: small bore divided by large bore, squared",
          "head": ["NPS", "Large end bore (mm)", "Small end bore (mm)", "Area left open"],
          "rows": [
            ["1/2 × 1/4", "15.0", "8.0", "28%"],
            ["1/2 × 3/8", "15.0", "11.5", "59%"],
            ["3/4 × 1/2", "20.5", "15.0", "54%"],
            ["1 × 1/2", "26.0", "15.0", "33%"],
            ["1 × 3/4", "26.0", "20.5", "62%"],
            ["1-1/2 × 3/4", "40.0", "20.5", "26%"],
            ["1-1/2 × 1", "40.0", "26.0", "42%"],
            ["2 × 1", "51.0", "26.0", "26%"],
            ["2 × 1-1/2", "51.0", "40.0", "62%"],
            ["3 × 2", "77.5", "51.0", "43%"],
            ["4 × 3", "101.5", "77.5", "58%"]
          ]
        },
        "bullets": [
          "One size down leaves 47 to 74% of the area. Two sizes down leaves 23 to 46%.",
          "ISO 4144 allows a thinner wall on fittings that are not cast, so a machined nipple can have a slightly larger bore.",
          "On a gauge or instrument line almost nothing flows, so the step does not matter. On a drain, a pump or a filling line it does."
        ]
      },
      {
        "h2": "Reducing Hex Nipple or Swage Nipple?",
        "paragraphs": [
          "Both step from one pipe size to a smaller one, and both have male ends. A reducing hex nipple is short, threaded at each end, with a hexagon for the spanner. A swage nipple is made from seamless pipe or bar, is much longer, and can have plain, bevelled or threaded ends."
        ],
        "bullets": [
          "Two female threads of different size, close together: reducing hex nipple.",
          "One end has to be welded: [concentric swage nipple](/forged-fittings/swage-nipple-concentric/).",
          "A horizontal line that must drain or vent: [eccentric swage nipple](/forged-fittings/swage-nipple-eccentric/).",
          "One of the two ends is a male pipe: see the [three ways to change size](/forged-fittings/reducing-coupling/) on the reducing coupling page."
        ]
      },
      {
        "h2": "Which Standard Do You Write?",
        "paragraphs": [
          "For BSPT in stainless, write ISO 4144 type N2: hexagon nipple, reducing. The Indian standard does not help here. IS 1239 (Part 2) has a hexagon nipple in Table 28, but only with equal ends. ASME B16.11-2021 lists no nipples of any kind.",
          "So an NPT reducing nipple is ordered by description: both sizes, the thread at each end to ASME B1.20.1, the bore and the length."
        ]
      },
      {
        "h2": "Which Bore Should You Ask For?",
        "paragraphs": [
          "Let the small end decide. It has the least metal, so it sets both the wall and the flow. The pipe that goes with threaded Class 3000 is Schedule 160, which has a bore of 11.8 mm at NPS 1/2. The [hex nipple page](/forged-fittings/hex-nipple/) lists the bore for each size and class.",
          "A straight hole of that size through a 1 × 1/2 nipple leaves extra metal at the large end, which does no harm. If you want each end bored to suit its own pipe, write \"stepped bore\" and give both figures."
        ]
      },
      {
        "h2": "Worked RFQ: 1 × 1/2 in NPT",
        "paragraphs": [
          "Example line: \"Reducing hex nipple, NPS 1 × 1/2, NPT both ends to ASME B1.20.1, straight bore 11.8 mm, machined from hexagon bar to ASTM A479 316L, 25 pieces, EN 10204 3.1 certificate.\"",
          "Write the larger size first. If the threads differ, name each one beside its size: 1 NPT × R 1/2."
        ]
      },
      {
        "h2": "Reducing Nipple Checks and Mistakes",
        "bullets": [
          "Gauge both ends, and look at the small thread for dents: it has less metal behind it.",
          "Measure the bore from the small end and compare it with the order.",
          "With a stepped bore, look through it against the light. The two holes should share one centre.",
          "Mistake: writing one size only, or the small size first.",
          "Mistake: making a big step out of two reducing nipples and a coupling. Every extra thread is one more place to leak.",
          "Mistake: using one on a horizontal pump suction, where the step can hold a pocket of gas."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://cdn.standards.iteh.ai/samples/30111/a50ac69221c24896b091e41bc60a11df/ISO-4144-2003.pdf",
      "https://law.resource.org/pub/in/bis/S10/is.1239.2.2011.pdf",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html",
      "https://store.astm.org/a0479_a0479m-26.html",
      "https://www.wermac.org/fittings/buttweld_fittings_part4.html"
    ]
  },
  'forged-fittings/swage-nipple-concentric': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "Swage Nipple or Butt Weld Reducer?",
        "paragraphs": [
          "Take the swage nipple when one end has to be threaded or has to go into a socket. A reducer to ASME B16.9 is bevelled at both ends, so it can only be butt welded.",
          "It is also the longer part. At NPS 2 × 1 a swage nipple is 165.1 mm long and a reducer is 76 mm. The extra length is straight pipe at each end, which is what a thread or a socket needs."
        ],
        "figure": {
          "src": "/diagrams/swage-nipple-reducer.svg",
          "alt": "Sections of an NPS 2 × 1 swage nipple, 165.1 mm long with one bevelled and one threaded end, and of a 76 mm butt weld reducer",
          "width": 640,
          "height": 649,
          "caption": "NPS 2 × 1 as a swage nipple and as a butt weld reducer, in section and to the same scale. The shape of the taper is only an example."
        },
        "table": {
          "caption": "End-to-end length of swage nipples to MSS SP-95 and of butt weld reducers to ASME B16.9, as published by Wermac",
          "head": ["Large end (NPS)", "Swage nipple (in)", "Swage nipple (mm)", "B16.9 reducer (mm)"],
          "rows": [
            ["1/2", "2-3/4", "69.9", "none listed"],
            ["3/4", "3", "76.2", "38"],
            ["1", "3-1/2", "88.9", "51"],
            ["1-1/4", "4", "101.6", "51"],
            ["1-1/2", "4-1/2", "114.3", "64"],
            ["2", "6-1/2", "165.1", "76"],
            ["2-1/2", "7", "177.8", "89"],
            ["3", "8", "203.2", "89"],
            ["4", "9", "228.6", "102"]
          ]
        },
        "bullets": [
          "Only the large end sets the length. A 2 × 1-1/2 and a 2 × 1/2 swage nipple are both 165.1 mm long."
        ]
      },
      {
        "h2": "What Do BLE, PSE and TSE Mean?",
        "paragraphs": [
          "The first letter is the type of end: P for plain, B for bevelled, T for threaded. The other two say where it is: LE is the large end, SE the small end and BE both ends. Unless both ends are the same, a swage nipple needs two codes."
        ],
        "table": {
          "caption": "End codes as explained by Wermac, with the joint each pair makes",
          "head": ["Code", "Large end", "Small end", "Joins"],
          "rows": [
            ["BLE/TSE", "Bevelled", "Threaded", "Butt welded line to a threaded valve"],
            ["BLE/PSE", "Bevelled", "Plain", "Butt welded line to a socket"],
            ["PLE/TSE", "Plain", "Threaded", "Socket welded line to a threaded port"],
            ["TBE", "Threaded", "Threaded", "Two female threads"],
            ["PBE", "Plain", "Plain", "Two sockets"],
            ["BBE", "Bevelled", "Bevelled", "Two butt welds"]
          ]
        },
        "bullets": [
          "PLE/TLE is a slip to look for. Both codes name the large end; PLE/TSE is the form that makes sense."
        ]
      },
      {
        "h2": "How Do You Choose the Wall?",
        "paragraphs": [
          "By schedule, not by class. Wermac gives swage nipples the working pressure of straight seamless pipe with the same wall, and lists STD, XS, Schedule 160 and XXS.",
          "Each end should match the pipe it joins, so one swage nipple can carry two schedules, large end first: Schedule 40S × 80S. A threaded small end is the usual reason for the heavier wall, because [the thread is cut into it](/forged-fittings/close-nipple/)."
        ]
      },
      {
        "h2": "What Goes on the Material Line?",
        "paragraphs": [
          "It depends on how the part is made. If it starts as seamless pipe, the base material is ASTM A312. If it is machined from bar, it is ASTM A479. A finished fitting can also be certified to ASTM A403, which covers wrought stainless fittings for pressure piping. Ask which one is offered, and check that your piping class accepts it."
        ]
      },
      {
        "h2": "When Is Concentric the Wrong Choice?",
        "paragraphs": [
          "On a horizontal line that has to vent or drain. The small pipe sits in the middle of the large one, so gas can collect above it and liquid below it. Wermac gives the usual rule for reducers: concentric in vertical lines, eccentric in horizontal ones. So on a level line, use an [eccentric swage nipple](/forged-fittings/swage-nipple-eccentric/)."
        ],
        "bullets": [
          "Both ends butt welded and little space: a [butt weld reducer](/buttweld-fittings/#reducers) is shorter.",
          "Both ends threaded and little space: a [reducing nipple](/forged-fittings/reducing-nipple/)."
        ]
      },
      {
        "h2": "Worked RFQ: NPS 2 × 1 From Weld to Thread",
        "paragraphs": [
          "Example line: \"Swage nipple, concentric, MSS SP-95, NPS 2 × 1, BLE/TSE, Schedule 40S × 80S, NPT to ASME B1.20.1, 316L from seamless pipe to ASTM A312, 12 pieces, EN 10204 3.1 certificate.\"",
          "The part to expect is 165.1 mm long, with an outside diameter of 60.3 mm at the large end and 33.4 mm at the small end."
        ]
      },
      {
        "h2": "Concentric Swage Nipple Checks and Mistakes",
        "bullets": [
          "Length: within about 1.5 mm of the chart, up to NPS 1-1/2.",
          "Wall at both ends: at least 87.5% of nominal. On NPS 2 Schedule 40S that is 3.42 mm.",
          "Thread gauged, and the bevelled end held against the pipe it will be welded to.",
          "Mistake: naming ASME B16.11 or B16.9. The standard is MSS SP-95.",
          "Mistake: asking for Class 3000. Give a schedule.",
          "Mistake: leaving out the end codes. The same two sizes can be any of the six parts in the table above."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_swage_nipples_millimeters.html",
      "https://www.wermac.org/fittings/dim_reducers.html",
      "https://www.wermac.org/pipes/te_be_pe.html",
      "https://www.wermac.org/fittings/buttweld_fittings_part4.html",
      "https://webstore.ansi.org/standards/mss/msssp952024",
      "https://store.astm.org/a0403_a0403m-26b.html",
      "https://store.astm.org/a0479_a0479m-26.html"
    ]
  },
  'forged-fittings/swage-nipple-eccentric': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "How Far Does the Centre Line Move?",
        "paragraphs": [
          "By half the difference between the two outside diameters. That is 13.5 mm at NPS 2 × 1 and 27 mm at NPS 4 × 2. Put the figure on the isometric, because the smaller pipe runs on a new centre line from there on."
        ],
        "figure": {
          "src": "/diagrams/eccentric-swage-offset.svg",
          "alt": "An NPS 2 × 1 eccentric swage nipple drawn twice, with the flat side up and with the flat side down; the centre line moves 13.5 mm",
          "width": 640,
          "height": 616,
          "caption": "The same NPS 2 × 1 part fitted both ways, to scale. The shape of the taper is only an example."
        },
        "table": {
          "caption": "Offset and step in mm, worked out from the pipe outside diameters; overall length to MSS SP-95 as published by Wermac",
          "head": ["NPS", "Centre line offset", "Step on the sloping side", "Overall length"],
          "rows": [
            ["1/2 × 1/4", "3.8", "7.6", "69.9"],
            ["3/4 × 1/2", "2.7", "5.3", "76.2"],
            ["1 × 1/2", "6.0", "12.1", "88.9"],
            ["1 × 3/4", "3.4", "6.7", "88.9"],
            ["1-1/2 × 3/4", "10.8", "21.6", "114.3"],
            ["1-1/2 × 1", "7.4", "14.9", "114.3"],
            ["2 × 1", "13.5", "26.9", "165.1"],
            ["2 × 1-1/2", "6.0", "12.1", "165.1"],
            ["3 × 1-1/2", "20.3", "40.6", "203.2"],
            ["3 × 2", "14.3", "28.6", "203.2"],
            ["4 × 2", "27.0", "54.0", "228.6"]
          ]
        },
        "bullets": ["The schedule changes the bore, not the offset."]
      },
      {
        "h2": "Flat Side Up or Flat Side Down?",
        "paragraphs": [
          "That depends on what must not be trapped. The part is the same either way; the fitter turns it. So TF or BF belongs on the isometric, and the order only has to say eccentric."
        ],
        "bullets": [
          "Flat side up, marked TF for top flat: a horizontal pump suction. The step leaves no high spot where gas can collect.",
          "Flat side down, marked BF for bottom flat: pipe racks, so the pipe stays at one level on its supports, and lines that have to drain."
        ]
      },
      {
        "h2": "Can an Eccentric Swage Have Threaded Ends?",
        "paragraphs": [
          "Yes, but think about which end sets the position. A taper thread stops where it gets tight, so a threaded end leaves the flat side wherever it happens to stop. Turning it back to line it up loosens the seal.",
          "The way round it is to make one end plain or bevelled and weld that end with the flat side where the drawing wants it. The other end can then be threaded. In end codes that is BLE/TSE or PLE/TSE; the [concentric swage nipple](/forged-fittings/swage-nipple-concentric/) page explains the codes."
        ]
      },
      {
        "h2": "Is It Flat on the Inside Too?",
        "paragraphs": [
          "Only if both ends have the same wall. The flat is on the outside, so a thicker small end makes a small step on the inside. Schedule 40S at NPS 2 is 3.91 mm and Schedule 80S at NPS 1 is 4.55 mm, which leaves a step of 0.64 mm in the bottom of a draining line. If that matters to you, ask for walls that match."
        ]
      },
      {
        "h2": "Eccentric Swage, Eccentric Reducer or Concentric Swage?",
        "bullets": [
          "Horizontal line with a threaded or socket weld end: eccentric swage nipple.",
          "Horizontal line, butt welded at both ends: eccentric [butt weld reducer](/buttweld-fittings/#reducers). At NPS 2 it is less than half as long.",
          "Vertical line: [concentric swage nipple](/forged-fittings/swage-nipple-concentric/).",
          "Threaded at both ends and short: [reducing nipple](/forged-fittings/reducing-nipple/), but that has no flat side."
        ]
      },
      {
        "h2": "Worked RFQ: NPS 3 × 2 for a Pump Suction",
        "paragraphs": [
          "Example line: \"Swage nipple, eccentric, MSS SP-95, NPS 3 × 2, BLE/PSE, Schedule 40S both ends, 316L from seamless pipe to ASTM A312, 4 pieces, EN 10204 3.1 certificate.\"",
          "It is 203.2 mm long. On the isometric, write TF and show the NPS 2 centre line 14.3 mm above the NPS 3 one."
        ]
      },
      {
        "h2": "Eccentric Swage Nipple Checks and Mistakes",
        "bullets": [
          "Lay the flat side on a level plate. It should touch at both ends without rocking.",
          "Measure the step on the other side: 28.6 mm at NPS 3 × 2.",
          "Wall at both ends: at least 87.5% of nominal.",
          "Mistake: one centre line on the drawing for both pipe sizes.",
          "Mistake: copying BF from the pipe rack drawing to the pump suction.",
          "Mistake: fitting a concentric swage because one was already on the shelf. The gas pocket then stays for the life of the line."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_swage_nipples_millimeters.html",
      "https://www.wermac.org/fittings/buttweld_fittings_part4.html",
      "https://www.wermac.org/pipes/te_be_pe.html",
      "https://www.wermac.org/fittings/dim_reducers.html",
      "https://webstore.ansi.org/standards/mss/msssp952024",
      "https://www.engineeringtoolbox.com/steel-pipes-dimensions-d_43.html"
    ]
  },
  'forged-fittings/180-degree-return-bend': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "Return Bend Dimensions: Centres and Height",
        "paragraphs": [
          "Start with the centre distance, because it has to match the spacing of your two pipes. The same pipe size comes in three versions, and they are far apart: 51, 76 or 114 mm at NPS 1."
        ],
        "figure": {
          "src": "/diagrams/return-bend-sizes.svg",
          "alt": "Three NPS 1 return bends to the same scale: threaded 114 mm between centres and 140 mm high, long radius 76 and 56 mm, short radius 51 and 41 mm",
          "width": 640,
          "height": 413,
          "caption": "Three return bends for the same NPS 1 pipe. Below: centre-to-centre. At the side: back-to-face."
        },
        "table": {
          "caption": "Centre-to-centre / back-to-face in mm. Threaded: IS 1239 (Part 2):2011, Table 5, approximate dimensions. Butt weld: ASME B16.9 sizes as published by Wermac",
          "head": ["NPS", "Threaded, IS 1239", "Long radius, B16.9", "Short radius, B16.9"],
          "rows": [
            ["1/2", "89 / 102", "76 / 48", "not listed"],
            ["3/4", "102 / 121", "76 / 51", "not listed"],
            ["1", "114 / 140", "76 / 56", "51 / 41"],
            ["1-1/4", "127 / 152", "95 / 70", "64 / 52"],
            ["1-1/2", "165 / 178", "114 / 83", "76 / 62"],
            ["2", "190 / 210", "152 / 106", "102 / 81"],
            ["2-1/2", "305 / 292", "190 / 132", "127 / 100"],
            ["3", "356 / 330", "229 / 159", "152 / 121"],
            ["4", "457 / 400", "305 / 210", "203 / 159"]
          ]
        }
      },
      {
        "h2": "How Much Room Is Left Between the Legs?",
        "paragraphs": [
          "Take one outside diameter off the centre distance. What remains has to hold the insulation, the clamps and the spanner."
        ],
        "table": {
          "caption": "Clear distance between the two legs in mm: centre distance minus pipe outside diameter, worked out here and rounded",
          "head": ["NPS", "Threaded", "Long radius", "Short radius"],
          "rows": [
            ["1/2", "68", "55", "not listed"],
            ["3/4", "75", "49", "not listed"],
            ["1", "81", "43", "18"],
            ["1-1/4", "85", "53", "22"],
            ["1-1/2", "117", "66", "28"],
            ["2", "130", "92", "42"],
            ["2-1/2", "232", "117", "54"],
            ["3", "267", "140", "63"],
            ["4", "343", "191", "89"]
          ]
        },
        "bullets": [
          "A short radius bend at NPS 1 leaves 18 mm. That is 9 mm of insulation for each leg, and nothing between them."
        ]
      },
      {
        "h2": "Which Return Bend Do You Need?",
        "bullets": [
          "Screwed pipes: a threaded return bend, with the centre distance written on the order.",
          "Welded coil with normal spacing: butt weld, long radius.",
          "Welded coil with tight spacing: butt weld, short radius. Wermac lists none at NPS 1/2 and 3/4.",
          "A spacing the table does not have: two [butt weld elbows](/stainless-steel-elbow/) with a cut length of pipe between them."
        ]
      },
      {
        "h2": "What Standard and Material Do You Write?",
        "paragraphs": [
          "Not ASME B16.11, which lists no return bends. And not MSS SP-79, which is a standard for reducer inserts. Use the line that fits your ends."
        ],
        "bullets": [
          "Threaded: centres and height as IS 1239 (Part 2), Table 5. That standard makes them from heavy steel tube and never mentions stainless, so name the pipe instead, such as ASTM A312 TP316L, Schedule 80S.",
          "Butt weld: ASME B16.9, with ASTM A403 WP316L and the schedule of your pipe. An old drawing may name ASME B16.28 for a short radius bend; those sizes are now in B16.9.",
          "Socket weld: there is no table to name, so agree a drawing."
        ]
      },
      {
        "h2": "Will Both Ends Line Up?",
        "paragraphs": [
          "Not perfectly, so plan for it. IS 1239 lets the two ends be 1.5° out of parallel, which is about 26 mm over a leg of 1 m. ASME B16.9 allows 6 mm either way on the centre distance, up to NPS 8.",
          "A threaded bend has a second problem. Once it is tight on one pipe, it cannot be turned onto the other. One leg needs a [union](/forged-fittings/union/) close to the bend."
        ]
      },
      {
        "h2": "Worked RFQ: Butt Weld and Threaded",
        "paragraphs": [
          "Butt weld: \"180° return, long radius, ASME B16.9, NPS 2, Schedule 10S, ASTM A403 WP316L-S, 8 pieces, EN 10204 3.1 certificate.\" Expect 152 mm between centres and 106 mm from back to face.",
          "Threaded: \"Return bend, 180°, 25 NB, 114 mm centres, R 1 taper thread both ends to IS 554, pipe ASTM A312 TP304L Schedule 80S, 8 pieces, EN 10204 3.1 certificate.\""
        ]
      },
      {
        "h2": "Return Bend Checks and Mistakes",
        "bullets": [
          "Measure the centre distance at the end faces and again near the curve. If the two differ, the legs are not parallel.",
          "Check the wall on the outside of the curve, where bending thins it.",
          "Lay the bend flat. Both ends should sit on the table.",
          "Mistake: ordering by pipe size alone. At NPS 1, three different bends answer to it.",
          "Mistake: taking long radius for the widest spacing. In every size of the table the threaded bend is wider.",
          "Mistake: mixing threaded and butt weld bends in one row of a coil. The pipes will not stay in line."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://law.resource.org/pub/in/bis/S10/is.1239.2.2011.pdf",
      "https://www.wermac.org/fittings/dim_elbows_c.html",
      "https://www.engineeringtoolbox.com/butt-weld-fittings-dimensions-d_1127.html",
      "https://law.resource.org/pub/in/bis/S01/is.554.1999.pdf",
      "https://store.astm.org/a0403_a0403m-26b.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://bonneyforge.com/products/forged-fittings/reducer-inserts.php"
    ]
  },
  'forged-fittings/adapter': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "Which Adapter Do You Need?",
        "paragraphs": [
          "Look at the two ends you already have, not at the name of the part. This table goes from the pair of ends to what you should order."
        ],
        "table": {
          "caption": "Common pairs of ends and the part that joins them",
          "head": ["On one side", "On the other side", "Part to order"],
          "rows": [
            ["Welded pipe", "Female thread in a valve or pump", "[Male adapter](/forged-fittings/male-adapter/)"],
            ["Welded pipe", "Male thread on a gauge or nipple", "[Female adapter](/forged-fittings/female-adapter/)"],
            ["Female NPT", "Female BSPT", "Adapter, male NPT × male BSPT"],
            ["Male NPT", "Female BSPT", "Adapter, female NPT × male BSPT"],
            ["Female thread", "Smaller male thread", "[Reducing bushing](/forged-fittings/reducing-bushing/)"],
            ["Clamp ferrule", "Any pipe thread", "[Electropolished adapter](/electropolished-pipe-fittings/electropolished-adapter/)"],
            ["Flange", "Male pipe thread", "[Threaded flange](/flanges/threaded-flanges/)"]
          ]
        }
      },
      {
        "h2": "How Do You Describe Each End?",
        "paragraphs": [
          "ASME B16.11 has no table for adapters, so the order has to carry the design. Give each end a line of its own, in these words."
        ],
        "figure": {
          "src": "/diagrams/adapter-end-types.svg",
          "alt": "Sections of four pipe ends: male thread, female thread, socket weld with the pipe inside, and bevelled butt weld end",
          "width": 640,
          "height": 373,
          "caption": "The four end types you will name most often, in section."
        },
        "table": {
          "caption": "What to write for each end of an adapter, the standard that end follows, and what to check",
          "head": ["End", "Write", "Standard", "Check"],
          "rows": [
            ["NPT thread", "1 NPT, male or female", "ASME B1.20.1", "Thread gauge"],
            ["BSPT thread", "R 1 (male) or Rc 1 (female)", "ISO 7-1", "Thread gauge"],
            ["Socket weld", "NPS 1 SW, Class 3000", "ASME B16.11", "Bore and depth"],
            ["Butt weld", "NPS 1 BW, Schedule 40S", "ASME B16.25", "Wall and bevel"],
            ["Plain end", "NPS 1 plain, Schedule 80S", "The pipe standard", "Outside diameter"]
          ]
        },
        "bullets": [
          "A thread marked G is parallel. It seals on a washer or a ring, not on the thread, and the [thread designation table](/electropolished-pipe-fittings/electropolished-male-adapter/) explains the marks."
        ]
      },
      {
        "h2": "Can One Class Cover Both Ends?",
        "paragraphs": [
          "Not always. Engineering ToolBox pairs Class 3000 with Schedule 160 pipe at a threaded end, but with Schedule 80 pipe at a socket weld end. On one adapter that gives two bores: at NPS 1, 20.7 mm behind the thread and 24.3 mm behind the socket.",
          "So write the pipe schedule beside the class at each end. The smaller bore sets the flow, and the drawing should show where it changes."
        ]
      },
      {
        "h2": "Why Not Screw NPT Into BSPT?",
        "paragraphs": [
          "Because it starts to go in and then leaks. NPT has a 60° thread angle and BSPT has 55°. At NPS 1/2 and 3/4 both have 14 threads per inch, so the first turns feel right. An adapter gives each side its own thread. The electropolished hex nipple page lists the [threads per inch by size](/electropolished-pipe-fittings/electropolished-hex-nipple/)."
        ]
      },
      {
        "h2": "When Is an Adapter the Wrong Answer?",
        "bullets": [
          "The joint will be opened for service: fit a [union](/forged-fittings/union/).",
          "The port only needs a smaller thread: a [hex bushing](/forged-fittings/hex-bushing/) takes less room.",
          "The valve or pump is not bought yet: order it with the end you need, and save a joint.",
          "The line is cleaned in place: threads hold product, so use a clamp or an orbital weld there."
        ]
      },
      {
        "h2": "Worked RFQ: Two Adapters",
        "paragraphs": [
          "NPT to BSPT: \"Adapter, end 1: 1 NPT male to ASME B1.20.1; end 2: R 1 male to ISO 7-1; bore 20.7 mm; machined from hexagon bar to ASTM A479 316L; 10 pieces; EN 10204 3.1 certificate.\"",
          "Thread to weld: \"Adapter, end 1: 3/4 NPT female; end 2: NPS 3/4 butt weld, Schedule 40S, bevelled to ASME B16.25; ASTM A182 F316L; length to the supplier's drawing for approval; 10 pieces; EN 10204 3.1 certificate.\""
        ]
      },
      {
        "h2": "Adapter Checks and Mistakes",
        "bullets": [
          "Gauge each thread with its own gauge. An NPT gauge says nothing about a BSPT end.",
          "Measure the bore at both ends and compare it with the approved drawing.",
          "Match the grade and the heat number with the certificate.",
          "Mistake: ordering \"adapter, 1 inch\". It gives one size and no ends.",
          "Mistake: writing BSP without R, Rc, Rp or G beside it.",
          "Mistake: writing ASME B16.11 for the whole part. It can describe the socket, but not the adapter."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html",
      "https://www.engineeringtoolbox.com/npt-national-pipe-taper-threads-d_750.html",
      "https://law.resource.org/pub/in/bis/S01/is.554.1999.pdf",
      "https://store.astm.org/a0479_a0479m-26.html",
      "https://store.astm.org/a0182_a0182m-26b.html"
    ]
  },
  'forged-fittings/male-adapter': {
    "updated": "2026-12-24",
    "sections": [
      {
        "h2": "Four Ways to End a Welded Line in a Male Thread",
        "paragraphs": [
          "A male adapter is one of four parts that do this job. They differ in how many threaded joints you end up with, and in how they weld on."
        ],
        "table": {
          "caption": "Ways to give a welded pipe a male thread",
          "head": ["Part", "Threaded joints", "Choose it when", "Welds on by"],
          "rows": [
            ["Male adapter", "1", "Space is short and a spanner must hold the body", "Socket or butt weld"],
            ["Pipe nipple threaded at one end", "1", "The port also needs some length of pipe", "Butt weld, or plain end in a socket"],
            ["[Swage nipple](/forged-fittings/swage-nipple-concentric/) BLE/TSE", "1", "The port is smaller than the line", "Butt weld"],
            [
              "[Female adapter](/forged-fittings/female-adapter/) and [hex nipple](/forged-fittings/hex-nipple/)",
              "2",
              "A female adapter is already on the line",
              "Socket or butt weld"
            ]
          ]
        }
      },
      {
        "h2": "How Much Thread Should Still Show?",
        "paragraphs": [
          "Some of it. An NPS 1 male thread is about 22.2 mm long, and about 14.3 mm of it goes into the valve by hand and wrench. So some 8 mm stays in view, and that is normal."
        ],
        "figure": {
          "src": "/diagrams/male-adapter-makeup.svg",
          "alt": "Section of an NPS 1 male adapter tightened into a valve: 14.3 mm of thread inside, 7.9 mm showing before the hexagon",
          "width": 640,
          "height": 525,
          "caption": "NPS 1 male NPT end after tightening by hand and wrench. The lengths along the thread are to scale; the body is only an example."
        },
        "table": {
          "caption": "Male NPT thread in mm: thread length and make-up by hand and wrench from Engineering ToolBox (approximate, inches × 25.4). The last column is the difference, worked out before rounding",
          "head": ["NPS", "Thread length", "Goes in", "Still showing"],
          "rows": [
            ["1/2", "19.1", "11.1", "7.9"],
            ["3/4", "19.1", "12.7", "6.4"],
            ["1", "22.2", "14.3", "7.9"],
            ["1-1/4", "25.4", "14.3", "11.1"],
            ["1-1/2", "25.4", "14.3", "11.1"],
            ["2", "25.4", "15.9", "9.5"],
            ["2-1/2", "38.1", "22.2", "15.9"],
            ["3", "38.1", "25.4", "12.7"],
            ["4", "41.3", "27.0", "14.3"]
          ]
        },
        "bullets": [
          "If the hexagon reaches the valve, stop and gauge both parts. Either the male thread is cut too small or the port is too large."
        ]
      },
      {
        "h2": "Weld First or Screw First?",
        "paragraphs": [
          "Weld first. Let the adapter cool, then put sealant on the thread and screw it in. The other way round, the heat runs into the sealed thread and into the valve seat.",
          "Then ask what can still turn. If the pipe is fixed at its far end and the valve is bolted down, neither side can rotate, and the thread cannot be made up at all. Put a [union](/forged-fittings/union/) between them, or use a flanged valve."
        ]
      },
      {
        "h2": "Socket Weld or Butt Weld on the Other End?",
        "paragraphs": [
          "Follow the line. A socket suits small pipe that is already joined with socket weld fittings: the pipe slides in and needs no bevel. The [socket weld fittings](/forged-fittings/socket-weld-fittings/) page covers the gap to leave at the bottom of the socket.",
          "A butt weld end leaves no gap in the bore, but its wall has to match the pipe, so give the schedule."
        ]
      },
      {
        "h2": "Male or Female Adapter?",
        "paragraphs": [
          "Look at the part you are joining. A valve, pump or instrument with a threaded hole needs the male adapter. A gauge or a nipple with a thread on the outside needs the [female adapter](/forged-fittings/female-adapter/). For a clean line with clamps, see the [electropolished male adapter](/electropolished-pipe-fittings/electropolished-male-adapter/)."
        ]
      },
      {
        "h2": "Worked RFQ: NPS 1 Valve on a Socket Welded Line",
        "paragraphs": [
          "Example line: \"Male adapter, end 1: 1 NPT male to ASME B1.20.1; end 2: NPS 1 socket weld, Class 3000, for Schedule 80S pipe; hexagon body; ASTM A182 F316L; length to the supplier's drawing for approval; 20 pieces; EN 10204 3.1 certificate.\"",
          "Ask for the bore on the drawing as well. Class 3000 does not mean the same wall at a thread and at a socket, as the [adapter page](/forged-fittings/adapter/) shows."
        ]
      },
      {
        "h2": "Male Adapter Checks and Mistakes",
        "bullets": [
          "Try a ring gauge on the male thread, and measure the bore and depth of the socket.",
          "Measure the thread length against the table before the parts go to site.",
          "Mistake: \"male adapter, 1 inch\" with no word about the weld end.",
          "Mistake: BSPT on the adapter and NPT in the valve. At NPS 1/2 and 3/4 they start to screw together, so nobody notices until the leak test.",
          "Mistake: tightening until the hexagon touches the valve.",
          "Mistake: writing ASME B16.11 as the standard of the part. Its contents list has no adapters."
        ],
        "cta": {
          "label": "Request a fitting quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.engineeringtoolbox.com/npt-national-pipe-taper-threads-d_750.html",
      "https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf",
      "https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html",
      "https://www.wermac.org/pipes/te_be_pe.html",
      "https://store.astm.org/a0182_a0182m-26b.html",
      "https://law.resource.org/pub/in/bis/S01/is.554.1999.pdf"
    ]
  },
  'forged-fittings/hex-union': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Hex Union: What Sets It Apart",
        "paragraphs": [
          "Like every union, a hex union has three parts: an end for each pipe and a nut that pulls the two ends together on a ground, metal-to-metal seat. Once the nut is slackened, the line parts with neither pipe rotated.",
          "What the name adds is the shape outside. The body is a hexagon, so an open-ended spanner can grip and tighten it in a confined space with little room to work. The joint itself does the same job as any other three-piece union."
        ]
      },
      {
        "h2": "Standards on a Union Order",
        "paragraphs": [
          "Bonney Forge, which makes forged unions to MSS SP-83, lists the first four standards below; the last row is the forging specification for the grades we supply. Its threaded and socket weld unions come in Classes 3000 and 6000; its lug nut unions in Class 3000."
        ],
        "table": {
          "caption": "Standards on a hex union order and what each controls: four from the Bonney Forge list for forged unions, plus the forging specification",
          "head": ["Standard", "What it controls"],
          "rows": [
            ["MSS SP-83", "Design, inspection and testing, and the face-to-face dimension"],
            ["MSS SP-25", "Marking on each piece"],
            ["ASME B16.11", "Socket weld ends"],
            ["ASME B1.20.1", "NPT (screwed) ends"],
            ["ASTM A182", "Forged grade: F304, F304L, F316 or F316L here"]
          ]
        }
      },
      {
        "h2": "Which NPT Size Is It? NPS 1/8 to 3",
        "paragraphs": [
          "A union often replaces one already in a line, and the pipe it must take has to be identified first. As Engineering ToolBox notes, a pipe size is a name, not a measurement: the thread is identified by its threads per inch together with its outside diameter, because several sizes share one thread count. The table gives both from its NPT table, with the OD in mm. It spans NPS 1/8 to 3, the sizes in the MSS SP-83 threaded union table that Wermac publishes."
        ],
        "table": {
          "caption": "Identifying an NPT pipe thread, NPS 1/8 to 3: threads per inch and pipe OD (Engineering ToolBox, inches × 25.4), with the other sizes in this table that share the thread count",
          "head": ["NPS", "TPI", "OD, in", "OD, mm", "Same TPI as"],
          "rows": [
            ["1/8", "27", "0.405", "10.29", "None"],
            ["1/4", "18", "0.540", "13.72", "3/8"],
            ["3/8", "18", "0.675", "17.15", "1/4"],
            ["1/2", "14", "0.840", "21.34", "3/4"],
            ["3/4", "14", "1.050", "26.67", "1/2"],
            ["1", "11-1/2", "1.315", "33.40", "1-1/4 to 2"],
            ["1-1/4", "11-1/2", "1.660", "42.16", "1, 1-1/2, 2"],
            ["1-1/2", "11-1/2", "1.900", "48.26", "1, 1-1/4, 2"],
            ["2", "11-1/2", "2.375", "60.33", "1 to 1-1/2"],
            ["2-1/2", "8", "2.875", "73.03", "3"],
            ["3", "8", "3.500", "88.90", "2-1/2"]
          ]
        }
      },
      {
        "h2": "Hex Union, Lug Nut Union or Coupling",
        "paragraphs": ["Two pipes of equal size can be joined in a straight line by any of three fittings. What differs is how each comes apart and how it is tightened."],
        "bullets": [
          "Hex union: three pieces on a ground seat, with a hexagonal body for a spanner where room is short.",
          "Lug nut union: another form Bonney Forge lists, in Class 3000 only.",
          "[Coupling](/forged-fittings/coupling/): a single piece, so the line cannot be parted there without turning a pipe.",
          "Pressure ratings: the Class 3000 ratings of stainless unions by grade and temperature are on the [union](/forged-fittings/union/) page. Where the two pipes differ in size, the [reducing union](/forged-fittings/reducing-union/) does the same job."
        ]
      },
      {
        "h2": "Hex Union RFQ",
        "paragraphs": ["Example line: hex union, NPS 3/4, ASTM A182 F316L, Class 3000 to MSS SP-83, threaded female NPT per ASME B1.20.1, EN 10204 3.1 certificate, 6 pieces."],
        "bullets": [
          "NPS, plus the end type: female NPT threads, or socket weld for a stated pipe schedule.",
          "Class: 3000 or 6000.",
          "Grade: ASTM A182 F304, F304L, F316 or F316L, or the grade your RFQ names."
        ]
      },
      {
        "h2": "Hex Union Checks and Mistakes",
        "bullets": [
          "Put one union together dry: the nut should run up by hand and the ground faces should meet square.",
          "Run an NPT plug gauge into each female thread, or check each socket against the pipe size ordered.",
          "Read the SP-25 marks on each piece, and match grade and heat to the 3.1 certificate.",
          "Mistake: an RFQ that says hex union with no class and no end type.",
          "Mistake: sizing a thread by its count alone; every size between NPS 1 and NPS 2 has 11-1/2 threads per inch."
        ],
        "cta": {
          "label": "Request a hex union quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://bonneyforge.com/products/forged-fittings/unions.php",
      "https://www.engineeringtoolbox.com/npt-national-pipe-taper-threads-d_750.html",
      "https://www.wermac.org/fittings/dim_thd_unions.html"
    ]
  },
  'forged-fittings/reducing-union': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "A Size Change That Can Be Opened",
        "paragraphs": [
          "A reducing union links a larger pipe and a smaller pipe through a joint that can be opened again later. The two ends are drawn onto a ground, metal-to-metal seat by a nut instead of being screwed into one body, so neither pipe has to be rotated to take it apart.",
          "It suits the point where a line changes size at a part that will come out later."
        ]
      },
      {
        "h2": "Dimensions Come From the Drawing",
        "paragraphs": [
          "Wermac publishes the MSS SP-83 dimension table for threaded unions from NPS 1/8 to 3, with one size in each row: both ends the same. A reducing union has two sizes, so its length, nut and end dimensions are set by the maker's drawing. Ask for the drawing with the quotation, with the class marked on it.",
          "For the Class 3000 pressure ratings of stainless unions with equal ends, see the [union](/forged-fittings/union/) page."
        ]
      },
      {
        "h2": "Telling the Two Ends Apart",
        "paragraphs": [
          "Each end must suit its own pipe. The NPT table on Engineering ToolBox gives the threads per inch and the pipe OD of every size. Where both ends of a pair have the same count, only the OD separates them."
        ],
        "table": {
          "caption": "Example NPT end pairs for reducing unions: threads per inch and pipe OD at each end, large first (Engineering ToolBox, inches × 25.4)",
          "head": ["Pair (large × small)", "TPI, large / small", "Pipe OD, mm, large / small", "Ends told apart by"],
          "rows": [
            ["3/4 × 1/2", "14 / 14", "26.67 / 21.34", "OD only"],
            ["1 × 3/4", "11-1/2 / 14", "33.40 / 26.67", "Thread count or OD"],
            ["1 × 1/2", "11-1/2 / 14", "33.40 / 21.34", "Thread count or OD"],
            ["1-1/2 × 1", "11-1/2 / 11-1/2", "48.26 / 33.40", "OD only"],
            ["2 × 1-1/2", "11-1/2 / 11-1/2", "60.33 / 48.26", "OD only"],
            ["2 × 1", "11-1/2 / 11-1/2", "60.33 / 33.40", "OD only"]
          ]
        }
      },
      {
        "h2": "Reducing Union, Union With a Bushing, or Reducing Coupling",
        "paragraphs": ["With threaded ends, three ways of changing size at one point compare like this."],
        "table": {
          "caption": "Changing size at one point with threaded ends, three ways compared: threaded joints to make up, and whether the joint opens without turning a pipe",
          "head": ["Option", "Threaded joints", "Opens without turning a pipe?"],
          "rows": [
            ["Reducing union", "2", "Yes"],
            ["Union with a hex bushing in one end", "3", "Yes"],
            ["Reducing coupling", "2", "No"]
          ]
        },
        "bullets": [
          "A [hex bushing](/forged-fittings/hex-bushing/) in a union adds a threaded joint, and Wermac advises against hex bushings of one-size reduction under loads besides internal pressure.",
          "A [reducing coupling](/forged-fittings/reducing-coupling/) changes size in one piece, but the line cannot be opened there without turning a pipe."
        ]
      },
      {
        "h2": "Reducing Union RFQ",
        "bullets": [
          "Both sizes, large end first: for example 1 × 3/4.",
          "For each end, its type: female NPT to ASME B1.20.1, or socket weld (state its pipe schedule).",
          "The class, and a drawing with the dimensions.",
          "Grade: ASTM A182 F316L, F316, F304L or F304, or the one your RFQ names, with a 3.1 certificate to EN 10204."
        ]
      },
      {
        "h2": "Reducing Union Checks and Mistakes",
        "bullets": [
          "Check each end against its own pipe: a plug gauge in each female thread, or each socket bore against its pipe OD.",
          "Compare the length and the nut with the approved drawing.",
          "Check that the certificate shows the same grade and heat as the marking.",
          "Mistake: sizes written small end first, so the two ends are read the wrong way round.",
          "Mistake: counting threads to size an end between 1/2 and 3/4, or between 1 and 2.",
          "Mistake: a reducing union where nothing will be taken out; a reducing coupling does that in one piece."
        ],
        "cta": {
          "label": "Request a reducing union quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/fittings/dim_thd_unions.html",
      "https://bonneyforge.com/products/forged-fittings/unions.php",
      "https://www.engineeringtoolbox.com/npt-national-pipe-taper-threads-d_750.html"
    ]
  },
};
