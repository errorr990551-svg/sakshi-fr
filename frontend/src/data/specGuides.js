// Page-specific technical guides for EP spec pages (rendered by CategoryGuide inside
// EPBuildSpecRenderer). When a URL has a guide, the shared template blocks are not
// rendered and the guide's FAQs replace the template FAQs (visible and in schema).
// Inline links use [anchor](/path/). Company claims are limited to those stated elsewhere
// on the site; sizes are standard dimension series, not stock claims.

import { INDUSTRY_GUIDES } from './industryGuides.js';
import { STANDARD_GUIDES } from './standardGuides.js';
import { EP_BUYER_FAQ } from './epBuyerFaq.js';

export const SPEC_GUIDES = {
  ...INDUSTRY_GUIDES,
  ...STANDARD_GUIDES,
  ...EP_BUYER_FAQ,
  '/electropolished-tubes/': {
    updated: '2026-11-27',
    sections: [
      {
        h2: 'Tube, Not Pipe: How Electropolished Tubes Are Sized and Specified',
        paragraphs: [
          'Electropolished tube is ordered by outside diameter and a fixed wall thickness, not by nominal pipe size and schedule. A 1" tube is 25.4 mm OD in every wall thickness, so its bore changes with the wall; a 1" NPS pipe is 33.4 mm OD whatever its schedule. This is why hygienic systems, which are built around clamp ferrules and orbital weld heads that fit a fixed OD, use tube, and why mixing the two vocabularies in an enquiry is the most common cause of wrong quotations.',
          'Tube for hygienic duty is made to [ASTM A270](/astm-a270-electropolished-tubes/) (sanitary tubing), [ASTM A269](/astm-a269-electropolished-tubing/) (general corrosion-resistant tubing) or the [ASME BPE](/asme-bpe-electropolished-tubes/) dimensional and finish tables that reference A270. Pipe to NPS schedules is covered on our main [electropolished pipes](/electropolished-pipes/) page, and 316L tube by duty on [316L electropolished tubes](/ss-316l-electropolished-tubes/).'
        ],
        table: {
          caption: 'ASME BPE tube OD series with standard wall (product-contact tubing)',
          head: ['Tube OD (inch)', 'OD (mm)', 'Wall (inch)', 'Wall (mm)', 'Nominal ID (mm)'],
          rows: [
            ['1/4"', '6.35', '0.035', '0.89', '4.57'],
            ['3/8"', '9.53', '0.035', '0.89', '7.75'],
            ['1/2"', '12.70', '0.065', '1.65', '9.40'],
            ['3/4"', '19.05', '0.065', '1.65', '15.75'],
            ['1"', '25.40', '0.065', '1.65', '22.10'],
            ['1-1/2"', '38.10', '0.065', '1.65', '34.80'],
            ['2"', '50.80', '0.065', '1.65', '47.50'],
            ['2-1/2"', '63.50', '0.065', '1.65', '60.20'],
            ['3"', '76.20', '0.065', '1.65', '72.90'],
            ['4"', '101.60', '0.083', '2.11', '97.38'],
            ['6"', '152.40', '0.109', '2.77', '146.86']
          ]
        },
        subsections: [
          {
            h3: 'Why the Bore, Not the OD, Sets Flow Capacity',
            paragraphs: [
              'Process engineers size lines on internal diameter and velocity, while buyers order by OD. Before releasing an order, confirm the ID the designer used. A loop designed on a 1.65 mm wall that is bought in 2.11 mm wall loses bore area, changes velocity and can push a WFI loop below the turbulence its design assumed.'
            ]
          }
        ]
      },
      {
        h2: 'Same Number, Different Bore: Moving a Line From Pipe to Tube',
        paragraphs: [
          'Drawings, line lists and bills of quantities are often written in pipe sizes, while hygienic lines are built in tube. Converting on the nominal number shrinks the bore every time, because a tube\'s OD is its nominal size, while for these sizes a pipe\'s OD is larger than its nominal number. The diagram and table compare ASME BPE tube with Sch 10S pipe, a common wall for electropolished process pipe.'
        ],
        figure: {
          src: '/diagrams/ep-tube-vs-pipe-bore.svg',
          width: 600,
          height: 330,
          alt: 'Cross-sections drawn to the same scale: 1 inch tube with a 22.10 mm bore, 3/4 inch Sch 10S pipe with a 22.45 mm bore, and 1 inch Sch 10S pipe with a 27.86 mm bore',
          caption: '1 in tube has almost the bore of 3/4 in Sch 10S pipe (22.10 against 22.45 mm), not that of 1 in Sch 10S pipe (27.86 mm).'
        },
        table: {
          caption: 'Sch 10S pipe (ASME B36.19M) against ASME BPE tube of the same nominal size',
          head: ['Size (in)', 'Pipe OD / bore (mm)', 'Tube OD / bore (mm)', 'Tube flow area against the pipe', 'Tube with the closest bore'],
          rows: [
            ['1/2', '21.34 / 17.12', '12.70 / 9.40', '70% less', '3/4 in (15% less)'],
            ['3/4', '26.67 / 22.45', '19.05 / 15.75', '51% less', '1 in (3% less)'],
            ['1', '33.40 / 27.86', '25.40 / 22.10', '37% less', 'Same size; 1-1/2 in has 56% more'],
            ['1-1/2', '48.26 / 42.72', '38.10 / 34.80', '34% less', '2 in (24% more)'],
            ['2', '60.33 / 54.79', '50.80 / 47.50', '25% less', '2-1/2 in (21% more)'],
            ['2-1/2', '73.03 / 66.93', '63.50 / 60.20', '19% less', '2-1/2 in (19% less) or 3 in (19% more)'],
            ['3', '88.90 / 82.80', '76.20 / 72.90', '22% less', 'Same size'],
            ['4', '114.30 / 108.20', '101.60 / 97.38', '19% less', 'Same size'],
            ['6', '168.28 / 161.48', '152.40 / 146.86', '17% less', 'Same size']
          ]
        },
        bullets: [
          'At 1 in no tube size is close. The same-size tube has 37% less flow area than Sch 10S pipe and the next size up has 56% more, so the designer has to choose between a smaller and a much larger bore.',
          'Example: 10 m³/h flows at 1.94 m/s in 1-1/2 in Sch 10S pipe and at 2.92 m/s in 1-1/2 in tube. That is about 1.5 times the velocity and, in turbulent flow through a smooth bore, roughly 2.6 times the friction loss per metre.',
          'The tube size should therefore come from the process engineer, chosen on bore, with velocity, pressure drop and pump duty rechecked. Converting on the nominal number is a purchasing shortcut that changes the hydraulics.',
          'Walls and masses for every pipe and tube size are on the [EP pipe size chart](/resources/ep-pipe-size-chart/).'
        ]
      },
      {
        h2: 'Choosing the Right Tube Type for the Duty',
        bullets: [
          'Purified water, WFI, clean steam and bioprocess lines: 316L tube to ASME BPE dimensions with an SF4 electropolished bore.',
          'Dairy, beverage and food product lines: 304L or 316L sanitary tube to A270, with an electropolished bore where residue retention is the concern.',
          'Instrumentation and sampling lines: small-bore A269 tube, fully annealed so compression fittings seal.',
          'Ultra-high-purity gas lines: [UHP electropolished tube](/ultra-high-purity-ep-tubes/) to the governing semiconductor specification, not ordinary sanitary tube.'
        ]
      },
      {
        h2: 'What a Purchase Manager Should Check on Every Tube Quotation',
        subsections: [
          {
            h3: 'Dimensional Basis',
            paragraphs: [
              'The quotation should repeat OD, wall and length in the units of your enquiry and name the dimensional standard. If a supplier quotes "1 inch tube" without a wall, or quotes a metric OD against an inch enquiry, the fittings will not match. Ask for the OD and wall tolerance basis as well: A269 and A270 reference the general requirements of ASTM A1016, and ASME BPE adds its own tighter limits for BPE tube.'
            ]
          },
          {
            h3: 'Finish and Where It Is Measured',
            paragraphs: [
              'A finish such as "Ra 0.38 µm" means little unless the quotation says whether it applies to the ID, the OD or both, whether it is a maximum or an average, and how it is measured. Electropolished tube is normally specified on the ID, with the OD left bright-annealed or polished for appearance.'
            ]
          },
          {
            h3: 'Lot Documentation',
            paragraphs: [
              'Each lot should be traceable from heat number to the certificate. We supply an EN 10204 3.1 certificate traced to heat number, a PMI record for every length and a measured Ra report for each electropolished lot. If your project needs a turnover package, list the documents in the enquiry so they are priced and prepared with the tube.'
            ]
          }
        ]
      },
      {
        h2: 'Enquiry Wording That Leads to a Wrong Quotation',
        paragraphs: [
          'A wrong quotation often starts from a short line in the enquiry that the buyer and the supplier read differently. The table lists common ones, with wording that leaves nothing open.'
        ],
        table: {
          caption: 'Common enquiry wording, what it leaves open, and what to write instead',
          head: ['The enquiry says', 'What it leaves open', 'Write it like this'],
          rows: [
            ['"1 inch EP pipe"', 'Tube (25.40 mm OD) or NPS pipe (33.40 mm OD); the wall; the standard', '1 in OD x 0.065 in wall tube, ASTM A270; or 1 in NPS Sch 10S pipe, ASTM A312'],
            ['"SS 316"', 'Whether the low-carbon L grade is required, as it usually is for welded lines', 'TP316L, with sulphur 0.005 to 0.017% (ASME BPE) if the tube will be orbital welded'],
            ['"Ra 0.4"', 'Micrometres or microinches; inside or outside; maximum or average; polished or electropolished', 'ID Ra 0.38 µm (15 µin) max, electropolished: ASME BPE SF4'],
            ['"Mirror finish"', 'An appearance, not a measured value; it does not say electropolished', 'An Ra limit and process for the ID, and the OD finish written separately'],
            ['"100 nos"', 'The length of each piece, and so the total metres', '100 m in 6 m lengths, that is 17 lengths (102 m)'],
            ['"With MTC"', 'Which certificate type, and whether the finish is reported', 'EN 10204 3.1 certificate traced to heat number, and an Ra report for each electropolished lot'],
            ['"As per BPE"', 'The edition, the surface designation, and whether BPE tolerances apply', 'ASME BPE, edition as in your specification; ID SF4; BPE dimensional tolerances']
          ]
        },
        bullets: [
          'To convert a micrometre Ra into microinches, use the [Ra converter](/resources/ra-surface-finish-converter/). How a mirror polish compares with an electropolished surface is covered in [electropolished vs mechanically polished pipes](/blog/electropolished-vs-mechanically-polished-pipes/).'
        ]
      },
      {
        h2: 'Handling, Capping and Storage on Site',
        paragraphs: [
          'An electropolished bore is easily spoiled after delivery. Tube should arrive with end caps fitted and individually sleeved, and should stay capped until it is cut. Store it off the floor, away from carbon-steel work: grinding dust from carbon steel embeds in stainless and rusts. Cut with dedicated stainless tools and deburr without abrasives that leave iron. These steps cost nothing at purchase and decide whether the finish you paid for survives installation.'
        ]
      },
      {
        h2: 'Ordering Electropolished Tubes',
        bullets: [
          'OD and wall for each size, in one unit system, with the dimensional standard (ASME BPE, A270 or A269).',
          'Grade (304L or 316L) and any sulphur range required for orbital welding.',
          'Internal finish designation or Ra limit, and whether the OD needs polishing.',
          'Metres per size, length preference, and matching [electropolished fittings](/electropolished-pipe-fittings/).',
          'Documents required for your quality or validation file.'
        ],
        subsections: [
          {
            h3: 'Metres, Lengths and Kilograms',
            paragraphs: [
              'Tube is ordered in metres, delivered in lengths and sometimes priced per kilogram, so fix all three in the enquiry. For example, 100 m of 1-1/2 in x 1.65 mm tube in 6 m lengths is 17 lengths: 102 m, about 153 kg in 304L at 1.50 kg/m. To compare a rate per kilogram with a rate per metre, multiply the per-kilogram rate by the mass per metre of that size. Masses for each size are on the [size chart](/resources/ep-pipe-size-chart/).'
            ]
          }
        ],
        cta: { label: 'Request a quotation for electropolished tubes', href: '/contact-us/' }
      }
    ],
    faqs: [
      { q: 'Which tube has the same bore as 3/4 inch Sch 10S pipe?', a: '1 in OD x 0.065 in wall tube. Its bore is 22.10 mm against 22.45 mm, about 3% less flow area. 1 in tube is not a match for 1 in Sch 10S pipe: it has 37% less flow area.' },
      { q: 'What does Ra 0.4 mean in a tube enquiry?', a: 'Usually 0.4 µm, but on its own it does not say which surface it applies to, whether it is a maximum or an average, or whether the surface is electropolished. A complete line reads, for example, ID Ra 0.38 µm (15 µin) max, electropolished, which is the ASME BPE SF4 designation.' },
      { q: 'How do I compare a per-kilogram tube rate with a per-metre rate?', a: 'Multiply the per-kilogram rate by the mass per metre of the size. 1-1/2 in x 1.65 mm tube in 304L weighs about 1.50 kg per metre, so its per-metre rate is 1.50 times the per-kilogram rate. 316L is about 1% heavier.' },
      { q: 'What is the difference between electropolished tube and electropolished pipe?', a: 'Tube is specified by outside diameter and a fixed wall thickness, for example 1" OD x 0.065" wall, and is used in hygienic systems built around clamp ferrules and orbital welding. Pipe is specified by nominal pipe size and schedule, so its OD stays fixed while the wall changes with schedule. The two are not interchangeable.' },
      { q: 'Which wall thickness is standard for electropolished sanitary tube?', a: 'For ASME BPE tube, 0.065" (1.65 mm) is standard from 1/2" to 3" OD, 0.083" (2.11 mm) at 4" and 0.109" (2.77 mm) at 6", with 0.035" (0.89 mm) for 1/4" and 3/8". Other walls are available for specific pressure or process needs.' },
      { q: 'Is the OD of electropolished tube also electropolished?', a: 'Not by default. The bore is the product-contact surface and is electropolished; the OD is usually bright-annealed or mechanically polished. Specify an electropolished or polished OD if the tube runs exposed in a cleanroom or wash-down area.' },
      { q: 'How should electropolished tube be stored on site?', a: 'Capped and sleeved, off the floor and away from carbon-steel fabrication. Keep the caps on until the tube is cut, cut with stainless-only tools, and deburr without iron-bearing abrasives.' }
    ]
  },

  '/ss-316l-electropolished-pipes/': {
    updated: '2026-12-26',
    sections: [
      {
        h2: 'SS 316L Electropolished Pipe: The Default Grade for Pharma and Chloride Service',
        paragraphs: [
          '316L (UNS S31603, EN 1.4404) is austenitic stainless steel with about 2% molybdenum and carbon limited to 0.030%. Molybdenum raises resistance to pitting and crevice corrosion by chlorides; the low carbon prevents chromium carbide precipitation next to welds. Electropolishing then removes surface inclusions and leaves a chromium-enriched passive film. Together these make 316L EP the standard material for WFI, purified water, clean steam and most bioprocess and chemical product lines.'
        ],
        table: {
          caption: '316L composition limits (% by weight) and the ASME BPE sulphur window',
          head: ['Element', 'ASTM / UNS S31603', 'Why it matters to a buyer'],
          rows: [
            ['Carbon', '0.030 max', 'Prevents weld sensitisation without heat treatment'],
            ['Chromium', '16.0–18.0', 'Forms the passive film; enriched further by electropolishing'],
            ['Nickel', '10.0–14.0', 'Stabilises austenite; a major cost driver'],
            ['Molybdenum', '2.00–3.00', 'Chloride pitting and crevice resistance'],
            ['Sulphur', '0.030 max (ASME BPE tube: 0.005–0.017)', 'Controls weld penetration consistency between heats'],
            ['Manganese / Silicon', '2.00 max / 0.75 max', 'Deoxidation; high Mn can influence weld pool and inclusions']
          ]
        },
        subsections: [
          {
            h3: '1.4404 or 1.4435? Reading European Pharma Specifications',
            paragraphs: [
              'European pharmaceutical specifications often call for EN 1.4435 rather than 1.4404. Both are 316L-type, but 1.4435 has higher minimum molybdenum and nickel (about 2.5–3.0% Mo and 12.5–15% Ni), which gives a lower delta-ferrite content and slightly better corrosion resistance. A 316L heat can meet 1.4435 if its analysis falls inside the tighter ranges. If your owner specifies 1.4435, say so in the enquiry: the mill certificate must show the chemistry meets it, not just 316L.'
            ]
          },
          {
            h3: 'Dual-Certified 316/316L',
            paragraphs: [
              'Much 316L is dual-certified as 316/316L: low enough in carbon for 316L and strong enough to meet the higher minimum strength of 316. Dual certification simplifies design calculations and stock control. Ask for it if your pressure calculations use 316 allowable stresses.'
            ]
          }
        ]
      },
      {
        h2: 'When 316L Is Required and When It Is Over-Specification',
        bullets: [
          'Required: WFI, clean steam and hot purified water; bioprocess media, buffer and product lines; salted, acidic or brine food products; hot CIP supply; chloride-bearing process streams.',
          'Usually over-specified: ambient purified water for oral solids where the owner accepts [304L](/ss-304l-electropolished-pipes/); plain milk and beverage lines; utilities with no product contact.',
          'Not enough: hot concentrated chlorides, seawater, and service where chloride stress corrosion cracking is a risk above roughly 60 °C. Review a higher alloy with your materials engineer; for acid service, see [SS 904L electropolished pipes and tubes](/ss-904l-electropolished-pipes/).'
        ]
      },
      {
        h2: 'Verifying You Received 316L',
        paragraphs: [
          '304L and 316L look identical, and mixed-up lengths are a real risk on projects that use both. Positive material identification by XRF distinguishes them through molybdenum content. We PMI every length and record the result against the heat number on the certificate. On receipt, a spot PMI check by your own QA on a sample of lengths is cheap insurance, especially before orbital welding begins.'
        ],
        subsections: [
          {
            h3: 'Delta Ferrite and Magnetic Response',
            paragraphs: [
              'Annealed 316L is essentially non-magnetic. Cold work or a ferrite-forming chemistry can make it slightly magnetic, which is not by itself a defect, but some pharmaceutical owners limit delta ferrite in product-contact components. If your specification limits ferrite, include the limit and the measurement method in the enquiry.'
            ]
          }
        ]
      },
      {
        h2: 'Ordering SS 316L Electropolished Pipe',
        bullets: [
          'Grade designation required on the certificate: 316L, 316/316L dual, or EN 1.4404 / 1.4435.',
          'Sulphur range if the material will be orbitally welded (ASME BPE: 0.005–0.017%).',
          'Tube OD and wall or pipe NPS and schedule; finish designation (SF4 is typical for pharma). For tube, see [316L electropolished tubes](/ss-316l-electropolished-tubes/).',
          'Length and polished surface: single pieces up to 12 m, on the bore, the outside or both. The pipe is made and electropolished in our own works.',
          'Ferrite or Mo minimum limits if the owner specifies them.',
          'Certificates: EN 10204 3.1 traced to heat number, PMI per length, measured Ra report per electropolished lot.',
          'For project quantities, the rate, MOQ and sample questions are answered in the [bulk buyer FAQ](/resources/electropolished-pipe-faq/#price).'
        ],
        cta: { label: 'Request a 316L EP pipe quotation', href: '/contact-us/' }
      }
    ],
    faqs: [
      { q: 'Is 316L electropolished pipe suitable for WFI systems?', a: 'Yes. 316L with an ASME BPE SF4 electropolished finish is the standard choice for WFI, clean steam and hot purified water distribution, because molybdenum improves chloride resistance and the electropolished surface slows rouge and supports cleaning validation.' },
      { q: 'What is the difference between EN 1.4404 and 1.4435?', a: 'Both are 316L-type steels. 1.4435 requires higher molybdenum and nickel, which lowers delta ferrite and slightly improves corrosion resistance. Many European pharma owners specify it; a 316L heat qualifies only if its certified chemistry falls within the 1.4435 ranges.' },
      { q: 'Why does sulphur content matter for 316L tube?', a: 'Sulphur changes how the weld pool flows. When two heats with different sulphur are orbitally welded, penetration shifts toward the lower-sulphur side. ASME BPE limits 316L tube sulphur to 0.005–0.017% so welds are consistent across heats.' },
      { q: 'How can I confirm I received 316L and not 304L?', a: 'By PMI. XRF analysis detects the molybdenum that 316L contains and 304L does not. Every length we supply is PMI-checked and recorded against its heat number on the EN 10204 3.1 certificate.' }
    ]
  },

  '/ss-316l-electropolished-tubes/': {
    updated: '2026-12-11',
    sections: [
      {
        h2: "SS 316L Electropolished Tube: Which Standard for Which Line",
        paragraphs: [
          "316L electropolished tube is sized by its actual outside diameter and wall, not by NPS and schedule. Hygienic and pharmaceutical lines order it to ASTM A270, usually with ASME BPE dimensions and an SF1 or SF4 finish. Instrument and sample lines use ASTM A269, and welded tube to a heat-exchanger specification uses ASTM A249. The order must name one.",
          "Tube and pipe do not mix: a 2 in tube has a 2.000 in OD; a 2 in pipe has a 2.375 in OD. OD x wall sizes are listed on our [EP size chart](/resources/ep-pipe-size-chart/). For 316L ordered by schedule, and for the grade's chemistry limits, see [SS 316L electropolished pipes](/ss-316l-electropolished-pipes/)."
        ]
      },
      {
        h2: "Pick the Standard by Duty",
        table: {
          caption: "Which standard and finish to name for 316L electropolished tube, by the line it goes into",
          head: ["Duty", "Standard to name", "Finish to name", "Read more"],
          rows: [
            ["Dairy, food and beverage product lines", "ASTM A270", "SF1, or a maximum Ra; SF4 where the owner asks for electropolish", "[ASTM A270](/astm-a270-electropolished-tubes/)"],
            ["Pharma and biotech: WFI, clean steam, buffer and product lines", "ASTM A270 with the pharmaceutical quality supplementary requirement, plus ASME BPE dimensions", "SF4", "[ASME BPE](/asme-bpe-electropolished-tubes/)"],
            ["Instrument, sample and utility gas lines", "ASTM A269", "ID electropolished to a maximum Ra; OD to suit the fitting maker", "[ASTM A269](/astm-a269-electropolished-tubing/)"],
            ["Welded tube to a heat-exchanger or condenser specification", "ASTM A249", "SF1, SF4 or a maximum Ra, plus an ID weld-bead limit", "[ASTM A249](/astm-a249-electropolished-tubes/)"]
          ]
        },
        paragraphs: [
          "A270 is the only one of the four written for sanitary tubing with special surface finishes. A269 and A249 say nothing about the bore finish, so on those orders the finish line carries the whole requirement."
        ]
      },
      {
        h2: "The A269 Carbon Footnote on Small 316L Tube",
        paragraphs: [
          "Footnote B to the chemistry table of ASTM A269-15a says that for small diameters or thin walls, or both, where many drawing passes are needed, a carbon maximum of 0.040% is necessary in TP304L, TP304LN, 316L and 316LN. Small OD means under 0.500 in (12.7 mm); light wall means under 0.049 in (1.2 mm) minimum wall. Most instrument tube falls inside one of the two limits."
        ],
        table: {
          caption: "Does the A269 0.040% carbon footnote apply? (small OD: under 0.500 in; light wall: under 0.049 in)",
          head: ["Tube OD x wall (in)", "OD under 0.500 in?", "Wall under 0.049 in?", "Footnote applies?"],
          rows: [
            ["1/4 x 0.035", "Yes", "Yes", "Yes"],
            ["3/8 x 0.049", "Yes", "No", "Yes, by OD"],
            ["1/2 x 0.035", "No (0.500 is not under 0.500)", "Yes", "Yes, by wall"],
            ["1/2 x 0.049", "No", "No", "No"],
            ["3/4 x 0.065", "No", "No", "No"]
          ]
        },
        subsections: [
          {
            h3: "What to Write If You Need 0.030% Carbon",
            paragraphs: [
              "If your piping specification needs the 0.030% carbon maximum of UNS S31603 on small A269 tube, write it on the order line, for example \"C 0.030% max\", so the quotation and the 3.1 certificate are checked against it. The footnote is part of A269; for A270 or A249 tube, the carbon limit is the one in that standard's own table."
            ]
          }
        ]
      },
      {
        h2: "Sulphur, Orbital Welding and 316L Tube",
        paragraphs: [
          "ASME BPE limits sulphur in 316L tube to 0.005–0.017%. The reason is the weld pool: when two heats with different sulphur are orbitally welded, penetration shifts toward the lower-sulphur side, and a weld procedure set up on one heat may not fully penetrate the next. For tube that will be orbitally welded, ask for the sulphur range on the order and check it on the certificate. Our article on [316L sulphur content and orbital welding](/blog/316l-sulfur-content-orbital-welding/) explains the effect in more detail."
        ]
      },
      {
        h2: "316L, 304L or 904L Tube?",
        bullets: [
          "316L: the usual choice where chlorides are present, and for WFI, clean steam, hot purified water, brines and acidic food products. Its molybdenum is what 304L lacks.",
          "304L: often accepted for plain milk and beverage lines and for ambient purified water, where the owner allows it. See [SS 304L electropolished pipes](/ss-304l-electropolished-pipes/).",
          "904L: for acid service where 316L corrodes too fast. See [SS 904L electropolished pipes and tubes](/ss-904l-electropolished-pipes/) for test data against 316.",
          "Mixed grades on one project: PMI tells 316L from 304L by its molybdenum. We PMI every length and record the result against the heat number."
        ]
      },
      {
        h2: "RFQ Lines for 316L EP Tube, by Use",
        bullets: [
          "Pharma: ASTM A270 pharmaceutical quality / ASME BPE, TP316L welded, 1.5 in OD x 0.065 in wall, ID SF4, S 0.005–0.017%, EN 10204 3.1.",
          "Dairy: ASTM A270 TP316L welded, 2 in OD x 0.065 in wall, ID SF1, EN 10204 3.1.",
          "Instrument: ASTM A269 TP316L seamless, 1/4 in OD x 0.035 in wall, annealed, C 0.030% max, ID electropolished Ra 0.38 µm max.",
          "Exchanger tube: ASTM A249 TP316L welded, 3/4 in OD x 0.065 in wall, ID SF4, ID weld bead to drawing.",
          "Add length per piece and total metres per size. Every lot comes with an EN 10204 3.1 certificate traced to heat number, NABL-lab chemistry, PMI on every length and an Ra report per EP lot.",
          "Send it through the contact page; we reply with a quotation within 30 minutes, 24x7."
        ],
        cta: { label: "Request a 316L EP tube quotation", href: "/contact-us/" }
      }
    ],
    faqs: [
      { q: "Which standard is 316L electropolished tube made to?", a: "It depends on the line. Hygienic and pharmaceutical tube is ordered to ASTM A270, usually with ASME BPE dimensions. Instrument and sample tubing is ordered to ASTM A269, and welded tube to a heat-exchanger specification to ASTM A249." },
      { q: "What is the difference between 316L tube and 316L pipe?", a: "Tube is sized by actual OD and wall; pipe is sized by NPS and schedule. A 2 in tube has a 2.000 in OD, while a 2 in pipe has a 2.375 in OD, so the fittings and clamps for one do not fit the other." },
      { q: "Which finish should I order for pharmaceutical 316L tube?", a: "SF4 is the usual choice for pharmaceutical product, WFI and clean steam lines: mechanically polished and electropolished, Ra 0.38 µm (15 µin) maximum. SF1, mechanically polished to Ra 0.51 µm (20 µin) maximum, suits many dairy and food lines." },
      { q: "Does ASTM A269 allow more carbon in small 316L tube?", a: "Yes. A footnote to the A269-15a chemistry table allows a carbon maximum of 0.040% in 316L for tube under 0.500 in OD or under 0.049 in wall, or both. If you need 0.030% maximum, write it on the order." },
      { q: "Why does sulphur matter for 316L tube that will be orbitally welded?", a: "Sulphur changes how the weld pool flows. When heats with different sulphur are welded together, penetration shifts toward the lower-sulphur side. ASME BPE limits 316L tube sulphur to 0.005–0.017% to keep heats consistent." }
    ],
    sources: ['https://store.astm.org/a0269_a0269m-15a.html', 'https://store.astm.org/a0270_a0270m-24.html']
  },

  '/ss-904l-electropolished-pipes/': {
    updated: '2026-12-11',
    sections: [
      {
        h2: "SS 904L Electropolished Pipe and Tube: When 316L Is Not Enough",
        paragraphs: [
          "904L (UNS N08904) is a low-carbon superaustenitic stainless steel: 19–23% chromium, 23–28% nickel, 4–5% molybdenum and 1–2% copper. Against 316 it resists chloride pitting and crevice corrosion better, and its copper helps in reducing acids such as dilute sulphuric. It is not immune: hot strong acids and aerated seawater can still attack it.",
          "Sakshi Forge supplies 904L pipe and tube electropolished. This page is about choosing and ordering it for an electropolished line: what the test data shows against 316, where 316L is still the better buy, and what to put on the RFQ. For the mill-finish product, see [SS 904L seamless pipe](/seamless-pipes/ss-904l-seamless-pipe/)."
        ]
      },
      {
        h2: "904L Chemistry: ASTM Range and a Typical Heat",
        table: {
          caption: "UNS N08904 composition, % by weight: ASTM range and typical values (ATI 904L technical data sheet)",
          head: ["Element", "ASTM range (N08904)", "Typical heat", "What it does"],
          rows: [
            ["Carbon", "0.020 max", "0.015", "Kept low so the alloy can be used in the welded condition"],
            ["Chromium", "19.00–23.00", "20.50", "With Mo and Ni, gives pitting resistance above 316 and 317 in many media"],
            ["Nickel", "23.00–28.00", "24.5", "Main reason for better chloride stress corrosion cracking resistance than 304"],
            ["Molybdenum", "4.00–5.00", "4.50", "Chloride pitting and crevice resistance; also helps against stress corrosion cracking"],
            ["Copper", "1.00–2.00", "1.50", "Added resistance to reducing media such as hot phosphoric and dilute sulphuric acid"],
            ["Manganese", "2.00 max", "1.60", "Residual limit"],
            ["Silicon", "1.00 max", "0.50", "Residual limit"],
            ["Phosphorus", "0.045 max", "0.035", "Residual limit"],
            ["Sulphur", "0.035 max", "0.003", "Residual limit"]
          ]
        },
        paragraphs: [
          "Compare the nickel and molybdenum with 316L (10–14% Ni, 2–3% Mo): 904L carries roughly twice as much of each, which is where both its resistance and its higher cost come from. Our [PREN guide](/blog/pren-corrosion-resistance-stainless-grades/) works out the pitting resistance number for 304, 316L and 904L."
        ]
      },
      {
        h2: "Acid Test Data: 904L Against 316",
        table: {
          caption: "Corrosion rate in boiling laboratory solutions, mpy (mm/a). Typical ATI data, not design values",
          head: ["Boiling solution", "316", "904L"],
          rows: [
            ["10% sulphuric acid", "636 (16.2)", "101 (2.57)"],
            ["1% hydrochloric acid", "226 (5.74)", "21.6 (0.55)"],
            ["50% sodium hydroxide", ">100 (>2.5)", "9.6 (0.24)"],
            ["10% sulfamic acid", "63.6 (1.62)", "9.1 (0.23)"],
            ["10% sodium bisulfate", "41.5 (1.06)", "8.9 (0.23)"],
            ["10% oxalic acid", "40.1 (1.02)", "27.1 (0.69)"],
            ["45% formic acid", "10.9 (0.28)", "7.7 (0.20)"],
            ["20% phosphoric acid", "0.20 (<0.01)", "0.5 (0.01)"],
            ["20% acetic acid", "0.1 (<0.01)", "0.6 (0.02)"]
          ]
        },
        subsections: [
          {
            h3: "How to Read These Numbers",
            paragraphs: [
              "In boiling 10% sulphuric acid, 904L corrodes about six times slower than 316, but 101 mpy (2.57 mm a year) is still far too fast for a thin-wall tube. Better than 316 is not the same as suitable. In boiling 20% acetic and 20% phosphoric acid both alloys are below 1 mpy, so those tests do not separate them.",
              "These are short laboratory tests in pure, boiling solutions. Plant streams carry impurities, chlorides and temperature swings that change the rate. ATI states that its data are typical and not for final design, so for a new acid duty, base the choice on a corrosion test in your own medium or on documented service experience."
            ]
          }
        ]
      },
      {
        h2: "Chlorides: Crevice Corrosion and Stress Corrosion Cracking",
        table: {
          caption: "Temperature at which crevice attack starts, ASTM G48 10% ferric chloride test (ATI and Rolled Alloys data sheets)",
          head: ["Alloy", "Onset of crevice attack", "Reading"],
          rows: [
            ["316", "27 °F (−3 °C)", "Attacked below room temperature in this test"],
            ["317", "35 °F (2 °C)", "Only slightly better than 316"],
            ["904L", "65 °F (18 °C)", "Clearly better, but still attacked at a moderate temperature"]
          ]
        },
        paragraphs: [
          "In ATI's U-bend tests over 1,000 hours, 316 cracked in boiling 42% magnesium chloride, 33% lithium chloride and 26% sodium chloride. 904L also cracked in the magnesium and lithium chloride solutions, but did not crack in boiling 26% sodium chloride. That is good resistance to chloride stress corrosion cracking, not total resistance.",
          "ATI also states that 904L is not totally resistant to environments such as aerated seawater. In high-conductivity water such as seawater, 904L is the more noble metal and can cause galvanic corrosion of a less resistant metal joined to it. For seawater duty, review a higher alloy with your materials engineer."
        ]
      },
      {
        h2: "When 904L Earns Its Cost, and When 316L Is the Better Buy",
        bullets: [
          "904L: acid service where 316L corrodes too fast in testing, such as dilute sulphuric acid, chloride-bearing acids, sulfamic acid and bisulfate solutions. ATI lists utility scrubbers, and acid and fertilizer production, among the services where it has performed well.",
          "316L: WFI, purified water, clean steam, dairy, food and CIP service. There 316L with an SF4 finish is the usual specification, and 904L adds cost without a benefit. See [SS 316L electropolished pipes](/ss-316l-electropolished-pipes/) and [316L electropolished tubes](/ss-316l-electropolished-tubes/).",
          "Neither: aerated seawater and hot concentrated chlorides. Review a higher alloy.",
          "Welded systems: the low carbon gives 904L resistance to intergranular corrosion in the welded condition. ASTM A262 Practice E or ASTM A708 are the tests most often applied to N08904. If your specification needs one, name it on the order."
        ]
      },
      {
        h2: "Standards That Cover 904L Tube and Pipe",
        paragraphs: [
          "N08904 appears in the chemistry table of ASTM A269, the general-service tubing standard, with carbon at 0.020% maximum. Rolled Alloys lists ASME SB-625, SB-673, SB-674, SB-677 and SB-649 as specifications for the alloy. Which one applies depends on the product form and on your piping class, so name the standard your piping class calls for, and we confirm it in the quotation.",
          "If a drawing gives only \"904L\" with no standard, the chemistry is not in doubt but the dimensions, tests and tolerances are. Settle the standard before comparing quotations."
        ]
      },
      {
        h2: "Ordering 904L Electropolished",
        bullets: [
          "Product form and standard: tube by OD x wall, or pipe by NPS x schedule, with the standard named.",
          "Finish: SF1 or SF4, or a maximum Ra in µm, and whether it applies to the ID, the OD or both.",
          "Intergranular corrosion test (A262 Practice E or A708) if your specification requires one.",
          "Length per piece and total metres per size.",
          "Documents: EN 10204 3.1 certificate traced to heat number, NABL-lab chemistry, PMI on every length (it tells 904L from 316L by its nickel and copper) and an Ra report per EP lot.",
          "Send it through the contact page; we reply with a quotation within 30 minutes, 24x7."
        ],
        cta: { label: "Request a 904L EP pipe or tube quotation", href: "/contact-us/" }
      }
    ],
    faqs: [
      { q: "What is 904L stainless steel?", a: "904L (UNS N08904) is a low-carbon superaustenitic stainless steel with 19–23% chromium, 23–28% nickel, 4–5% molybdenum and 1–2% copper. It is used where 316L does not resist the acid or chloride content of the process." },
      { q: "Is 904L better than 316L?", a: "For chloride pitting, crevice corrosion and many acids, yes. In ATI's boiling 10% sulphuric acid test, 904L corroded at 101 mpy against 636 mpy for 316. For WFI, dairy and food service, 316L is normally enough and costs less." },
      { q: "Can 904L be used in seawater?", a: "Not as a safe default. ATI states that 904L is not totally resistant to environments such as aerated seawater, and in the G48 ferric chloride test crevice attack starts at about 18 °C. Review a higher alloy for seawater duty." },
      { q: "Which standards cover 904L tube and pipe?", a: "N08904 is listed in ASTM A269 for tubing. Rolled Alloys lists ASME SB-625, SB-673, SB-674, SB-677 and SB-649 for the alloy. Name the standard your piping class calls for on the order." },
      { q: "How do I confirm I received 904L and not 316L?", a: "By PMI. 904L carries about twice the nickel of 316L, plus copper, so an XRF reading separates them. We PMI every length and record it against the heat number on the EN 10204 3.1 certificate." }
    ],
    sources: [
      'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/superaustenitic/ati_904l_tds_en_v1.pdf',
      'https://www.rolledalloys.ca/wp-content/uploads/904L_Datasheet_rolled-alloyso.pdf',
      'https://store.astm.org/a0269_a0269m-15a.html'
    ]
  },

  '/ss-304l-electropolished-pipes/': {
    updated: '2026-12-26',
    sections: [
      {
        h2: 'SS 304L Electropolished Pipe: Where the Lower-Cost Grade Is the Right Grade',
        paragraphs: [
          '304L (UNS S30403, EN 1.4307) is austenitic stainless steel with about 18% chromium, 8–12% nickel, no deliberate molybdenum and carbon limited to 0.030%. It contains less nickel and no molybdenum compared with 316L, which makes it the more economical grade. In clean, low-chloride service an electropolished 304L line performs very well, and specifying 316L there adds cost without adding service life.'
        ],
        table: {
          caption: '304L against 316L for typical hygienic duties',
          head: ['Duty', '304L EP', '316L EP'],
          rows: [
            ['Milk, cream, most beverages', 'Suitable, usual choice', 'Suitable, not usually needed'],
            ['Ambient purified water (oral solids)', 'Accepted by many owners', 'Preferred by some owners'],
            ['WFI, clean steam, hot purified water', 'Not recommended', 'Standard choice'],
            ['Salted, acidic or brine products', 'Pitting risk', 'Recommended'],
            ['Hot caustic CIP supply', 'Acceptable if chloride-free', 'Recommended'],
            ['Cosmetics and personal-care bases', 'Often suitable', 'For chloride or acidic formulations']
          ]
        },
        subsections: [
          {
            h3: 'The Chloride Question',
            paragraphs: [
              'The deciding factor between 304L and 316L is chloride at temperature. Chloride enters through process water, salt in the product, hypochlorite sanitisers and residues trapped under deposits. 304L tolerates clean water and normal CIP chemistry; it pits where chloride concentrates, particularly in crevices and warm stagnant zones. If you cannot rule out chloride, choose 316L for that section and keep 304L elsewhere.'
            ]
          },
          {
            h3: '304L Chemical Composition and Equivalent Designations',
            paragraphs: [
              'The certificate should show the heat analysis inside these limits. The equivalent designations below are the names the same grade carries in European and Japanese specifications; check the governing standard when an owner specifies one of them, because the ranges are close but not identical.'
            ],
            table: {
              caption: '304L composition limits (% by weight, UNS S30403) and what each element does',
              head: ['Element', 'UNS S30403', 'Why it matters to a buyer'],
              rows: [
                ['Carbon', '0.030 max', 'Prevents weld sensitisation without heat treatment'],
                ['Chromium', '18.0–20.0', 'Forms the passive film; enriched further by electropolishing'],
                ['Nickel', '8.0–12.0', 'Stabilises austenite; lower than 316L, so the grade costs less'],
                ['Molybdenum', 'Not specified', 'Absent by design, so chloride pitting resistance is lower than 316L'],
                ['Manganese / Silicon', '2.00 max / 0.75 max', 'Deoxidation; high Mn can influence weld pool and inclusions'],
                ['Equivalents', 'EN 1.4307 / JIS SUS304L', 'The same grade under European and Japanese designations']
              ]
            }
          }
        ]
      },
      {
        h2: 'Running 304L and 316L in One Plant',
        paragraphs: [
          'Many dairies and food plants use 304L for product lines and 316L for CIP supply and salted-product sections. That is sensible engineering, but it creates a materials-control risk: the two grades look the same. Ask for each length to be marked with grade and heat number, keep the grades segregated in stores, and PMI-check before welding. We PMI every length before dispatch and record it against the heat number.',
          'Welding 304L to 316L is acceptable: the joint behaves like the less-alloyed side, so treat a mixed joint as 304L for corrosion purposes.'
        ]
      },
      {
        h2: 'Electropolishing 304L: What Changes and What Does Not',
        paragraphs: [
          'Electropolishing gives 304L the same surface benefits it gives 316L: removal of embedded particles and folded metal, a lower Ra and a chromium-enriched passive film. It does not add molybdenum. An electropolished 304L surface resists pitting better than a mechanically polished 304L surface, but not as well as electropolished 316L in chloride service. Choose the grade for the chemistry and the finish for cleanability.'
        ]
      },
      {
        h2: 'Ordering SS 304L Electropolished Pipe',
        bullets: [
          'Grade on certificate: 304L, 304/304L dual, or EN 1.4307 if a European equivalent is specified.',
          'The services the line will carry, so chloride exposure can be checked before you commit to 304L.',
          'Tube OD and wall or pipe NPS and schedule, and the internal finish designation.',
          'Cut lengths: 304L pipe from our own works can be electropolished inside and outside in single pieces up to 12 m.',
          'Marking requirements for grade segregation if the plant uses both 304L and 316L.',
          'EN 10204 3.1 certificate traced to heat number, PMI per length and a measured Ra report per electropolished lot.',
          'Delivery place and packing: what to state is listed in the [EP pipe FAQ](/resources/electropolished-pipe-faq/#delivery).'
        ],
        cta: { label: 'Request a 304L EP pipe quotation', href: '/contact-us/' }
      }
    ],
    faqs: [
      { q: 'Is 304L electropolished pipe food grade?', a: 'Yes. 304L is widely used for milk, beverage and general food product lines. Choose 316L where products are salted or acidic or where hypochlorite sanitisers are used heavily.' },
      { q: 'Can 304L be used for purified water?', a: 'Many owners accept 304L for ambient purified-water loops serving oral solid dosage plants. WFI, clean steam and hot purified water systems normally specify 316L.' },
      { q: 'Can 304L and 316L be welded together?', a: 'Yes. The joint behaves like the less-alloyed material, so treat it as 304L for corrosion purposes and keep mixed joints out of chloride-bearing sections.' },
      { q: 'Does electropolishing make 304L as corrosion resistant as 316L?', a: 'No. Electropolishing improves the surface but does not add molybdenum. Electropolished 304L outperforms mechanically polished 304L, but in chloride service 316L remains the better choice.' }
    ]
  },

  '/electropolished-seamless-pipes/': {
    updated: '2026-11-03',
    sections: [
      {
        h2: 'Electropolished Seamless Pipe: When the Specification Excludes a Weld Seam',
        paragraphs: [
          'Seamless stainless pipe and tube is made without a longitudinal weld: a solid billet is pierced into a hollow, then reduced by hot extrusion or cold pilgering and drawing to size, and solution annealed. The product has a uniform wrought structure around the whole circumference. It is chosen where a specification excludes welded product, for higher-pressure duties and heavier walls, and where an owner prefers no seam in product-contact tubing.',
          'For most hygienic tube in ASME BPE systems, welded tube with a properly conditioned bead is accepted and widely used; see [welded electropolished pipe](/electropolished-welded-erw-pipes/). Seamless is a deliberate choice, not an automatic upgrade.'
        ],
        table: {
          caption: 'Seamless against welded electropolished tube and pipe',
          head: ['Property', 'Seamless', 'Welded and conditioned'],
          rows: [
            ['Longitudinal seam', 'None', 'Weld seam, bead conditioned and annealed'],
            ['Wall uniformity and concentricity', 'Wider variation, depends on process', 'Very uniform, set by strip thickness'],
            ['ID finish before polishing', 'Drawing marks, needs more ID work for SF4', 'Smooth strip surface, bead conditioned'],
            ['Typical use', 'High pressure, heavy wall, specifications excluding welds', 'Standard hygienic tube, ASME BPE systems'],
            ['Standards', 'ASTM A312 (seamless), A269, A270, A213', 'ASTM A270, A269, A249, A312 (welded)'],
            ['Relative cost', 'Usually higher', 'Usually lower']
          ]
        },
        subsections: [
          {
            h3: 'Why Seamless Tube Needs More Work to Reach SF4',
            paragraphs: [
              'Cold-drawn seamless tube carries longitudinal drawing marks on its bore. To reach an electropolished SF4 finish, those marks must be removed by mechanical ID polishing before electropolishing, because electropolishing levels micro-roughness but does not remove deeper marks. This extra ID work is one reason seamless EP tube costs more and takes longer than welded EP tube of the same size.'
            ]
          },
          {
            h3: 'Fit-Up for Orbital Welding',
            paragraphs: [
              'Seamless tube can show more wall-thickness variation and eccentricity than welded tube made from rolled strip. In autogenous orbital welding, a step at the joint caused by uneven wall or ovality produces uneven penetration. Specify tight wall tolerance and buy from consistent heats when seamless tube will be orbitally welded.'
            ]
          }
        ]
      },
      {
        h2: 'Testing Seamless Pipe',
        paragraphs: [
          'ASTM product standards require each length to pass a hydrostatic or non-destructive electric test. For seamless pipe and heavier walls, ultrasonic testing is the usual volumetric method where the specification calls for it, detecting laminations and internal discontinuities that a surface test cannot see. State the required NDT method in the enquiry so it is included in the price and recorded on the certificate. Our [testing and inspection](/testing-inspection/) page lists the checks we apply.'
        ]
      },
      {
        h2: 'Ordering Electropolished Seamless Pipe',
        bullets: [
          'Confirm that the specification actually requires seamless; if not, welded tube may be faster and more economical.',
          'Pipe NPS and schedule (for example 10S or 40S) or tube OD and wall, with the governing standard.',
          'Wall tolerance and ovality limits if the pipe will be orbitally welded.',
          'NDT method: hydrostatic, eddy current or ultrasonic.',
          'Internal finish designation, grade, and certificates (EN 10204 3.1, PMI per length, measured Ra report).'
        ],
        cta: { label: 'Request a seamless EP pipe quotation', href: '/contact-us/' }
      }
    ],
    faqs: [
      { q: 'Is seamless electropolished pipe better than welded?', a: 'Not universally. Seamless has no weld seam, which some specifications require, and suits high-pressure and heavy-wall duty. Welded tube with a conditioned, annealed bead has more uniform wall and concentricity and is standard in most ASME BPE hygienic systems.' },
      { q: 'Why is seamless EP pipe more expensive?', a: 'The seamless process itself costs more, and cold-drawn seamless tube needs more internal mechanical polishing to remove drawing marks before it can be electropolished to an SF4 finish.' },
      { q: 'Which standards cover seamless electropolished pipe?', a: 'ASTM A312 covers seamless and welded pipe to NPS schedules; ASTM A269 and A270 cover seamless and welded tubing. The electropolished finish is specified separately, for example by ASME BPE surface finish designation.' },
      { q: 'What NDT should be specified for seamless pipe?', a: 'At minimum the hydrostatic or electric test the ASTM standard requires. Specify ultrasonic testing where volumetric inspection is needed, typically for heavier walls and critical service.' }
    ]
  },

  '/electropolished-welded-erw-pipes/': {
    updated: '2026-11-27',
    sections: [
      {
        h2: 'Welded Electropolished Pipe and Tube: How It Is Made and Why It Dominates Hygienic Systems',
        paragraphs: [
          'Welded stainless tube starts as precision-rolled strip, which is formed into a tube and fusion-welded along its length. The weld bead is then conditioned, typically by rolling or cold working so it blends with the wall, and the tube is solution annealed, often bright-annealed in a protective atmosphere. Because strip thickness is tightly controlled, welded tube has excellent wall uniformity and concentricity, which is exactly what orbital welding needs.',
          'A note on terminology: buyers in India often call this product "ERW" pipe. In carbon steel, ERW means electric resistance welding. Stainless hygienic tube is normally welded by autogenous fusion processes such as TIG (GTAW), plasma or laser welding. If your specification says ERW, confirm what it actually requires so the quotation and certificate match.'
        ],
        table: {
          caption: 'The seam step by step: what to specify, and what a fault at that step leaves behind',
          head: ['Step', 'What to specify', 'What it leaves on the seam if it goes wrong'],
          rows: [
            ['Weld process', 'TIG, plasma or laser fusion weld, normally without filler metal; name the process if your specification does', 'Porosity or lack of fusion along the seam, which electropolishing later opens into pits'],
            ['Bead conditioning', 'Bead rolled or cold-worked flush with the wall', 'A ridge if under-worked; a groove or fold if over-worked'],
            ['Heat treatment', 'Solution annealed, often bright annealed in a protective atmosphere', 'Heat tint or oxide on the seam and heat-affected zone, and lower corrosion resistance there'],
            ['Seam inspection', 'Eddy current or hydrostatic test per length', 'A seam defect reaches polishing undetected'],
            ['ID polishing', 'Polished across the seam to the agreed finish', 'Polishing removes metal and cannot fill a groove; grinding a ridge down thins the wall locally'],
            ['Electropolishing', 'Electropolished including the seam, with Ra readings across it if required', 'Weld metal can respond differently from the wall and show as a faint line; inclusions open into pits']
          ]
        },
        subsections: [
          {
            h3: 'Why Electropolishing Can Show a Seam That Polishing Hid',
            paragraphs: [
              'Mechanical polishing cuts and smears the surface level. Electropolishing dissolves a thin layer of metal instead, and it removes peaks faster than valleys. It attacks inclusions and porosity rather than covering them, and weld metal, which solidified with a cast structure, does not always respond exactly like the wrought wall beside it. So a seam that looked invisible after polishing can show as a faint line after electropolishing, and a hidden weld fault becomes a visible pit. That makes electropolishing a final check of the seam. Ask for the Ra report to include readings across the seam if your validation team will inspect it.'
            ]
          }
        ]
      },
      {
        h2: 'Reading the Seam on a Borescope: What You See and What to Agree on the Order',
        paragraphs: [
          'Inside a tube, the seam can only be seen with a borescope: a camera or optical probe passed through the bore. Agree the acceptance criteria for the seam before the order is placed, so there is no argument at receiving inspection. The table lists what the seam can look like after electropolishing, the usual cause, and what to settle in advance.'
        ],
        table: {
          caption: 'Seam appearance on a borescope after electropolishing',
          head: ['What you see', 'Usual cause', 'What to agree before ordering'],
          rows: [
            ['Raised ridge along the seam', 'Bead not fully conditioned before polishing', 'Bead flush with the bore, with no visible ridge'],
            ['Groove or channel', 'Bead over-worked, or undercut at the edge of the weld', 'Any groove that can hold liquid is a reject'],
            ['Line of pits', 'Porosity or inclusions in the weld, opened by electropolishing', 'Pit limits of the ASME BPE acceptance criteria for the SF designation ordered'],
            ['Faint line, same Ra as the wall', 'Weld metal responding slightly differently to electropolishing', 'Whether a line with no ridge, groove or pits is acceptable'],
            ['Dull or frosted band', 'An electropolishing fault in that area, such as uneven current or surface contamination', 'Whether such lengths are re-electropolished or rejected'],
            ['Straw, blue or brown tint', 'Heat tint from welding or annealing that was not removed', 'No heat tint on the seam or the heat-affected zone']
          ]
        },
        bullets: [
          'These points cover the seam only. For the full receiving inspection of electropolished pipe and tube, use our [EP pipe inspection checklist](/blog/ep-pipe-inspection-checklist/).'
        ]
      },
      {
        h2: 'Standards for Welded Electropolished Tube',
        bullets: [
          'ASTM A270: welded or seamless sanitary tubing; the basis for ASME BPE tube.',
          'ASTM A249: welded austenitic tubes, commonly used for heat exchangers and higher-pressure tubing.',
          'ASTM A269: welded or seamless tubing for general corrosion-resistant service.',
          'ASTM A312 (welded): pipe to NPS schedules for process lines.'
        ]
      },
      {
        h2: 'When to Choose Seamless Instead',
        paragraphs: [
          'Choose [seamless electropolished pipe](/electropolished-seamless-pipes/) when a specification excludes welded product, for higher-pressure or heavier-wall service, or where an owner policy requires it. For standard hygienic duty, welded tube offers better dimensional consistency at a lower cost and shorter lead time.'
        ]
      },
      {
        h2: 'Ordering Welded Electropolished Tube',
        bullets: [
          'Governing standard (A270, A249, A269 or A312 welded) and whether the specification permits welded product.',
          'Weld process if specified, and the requirement for a conditioned, annealed bead.',
          'Tube OD and wall, grade, sulphur range for orbital welding, and ID finish designation.',
          'Seam inspection method, the seam acceptance criteria for the borescope check, and whether Ra readings across the seam are required.',
          'EN 10204 3.1 certificate, PMI per length and measured Ra report per electropolished lot.',
          'Pipe ordered by NPS and schedule, rather than tube by OD, comes under [ASTM A312](/astm-a312-electropolished-pipes/), which separates welded (WLD) from heavily cold-worked (HCW) pipe.',
          'Example line: "Welded tube to ASTM A270, 316L, 1-1/2 in OD x 0.065 in wall (38.10 x 1.65 mm), bead conditioned, bright annealed, ID electropolished to ASME BPE SF4, Ra readings to include the seam, EN 10204 3.1 certificate." Check that the certificate repeats the same description.'
        ],
        cta: { label: 'Request a welded EP tube quotation', href: '/contact-us/' }
      }
    ],
    faqs: [
      { q: 'Is welded electropolished tube acceptable for pharmaceutical systems?', a: 'Yes. ASME BPE tube is commonly welded tube to ASTM A270 with the weld bead conditioned and annealed and the bore electropolished. Some owners require seamless for specific services; check your specification.' },
      { q: 'Is stainless ERW pipe the same as welded electropolished tube?', a: 'The term is used loosely. Stainless hygienic tube is normally fusion-welded by TIG, plasma or laser, not electric resistance welded. Confirm what your specification requires so the certificate names the correct process.' },
      { q: 'Does the weld seam meet the same Ra as the rest of the bore?', a: 'On correctly conditioned, annealed and electropolished tube, yes. Ask for Ra readings across the seam if your validation team requires them.' },
      { q: 'Why is welded tube preferred for orbital welding?', a: 'Because it is made from rolled strip, its wall thickness and concentricity are very uniform, so the two ends of an orbital weld match well and penetration is consistent.' },
      { q: 'Can you see the weld seam inside electropolished tube?', a: 'Sometimes, as a faint line, because weld metal can respond slightly differently to electropolishing than the wall beside it. A faint line is not the same as a ridge, a groove or a line of pits, which are seam faults. Agree before ordering whether a faint line is acceptable.' },
      { q: 'What does bead conditioned mean on a welded tube quotation?', a: 'The weld bead has been worked, usually by rolling or cold working, until it is flush with the wall. An as-welded bead stands above the bore surface, so it does not drain or polish like the rest of the tube. For hygienic service, specify a conditioned and annealed bead.' }
    ]
  },

  '/internal-electropolished-pipes/': {
    updated: '2026-12-26',
    sections: [
      {
        h2: 'Internally Electropolished Pipe: Paying for the Surface That Touches the Product',
        paragraphs: [
          'In an internally electropolished (ID-EP) pipe, only the bore is electropolished. A cathode is drawn through the tube while electrolyte is pumped through it, so current flows between the cathode and the inside wall; the outside is not treated. Since the bore is the only product-contact surface, ID-EP delivers the hygienic and corrosion benefits where they matter and avoids the cost of finishing an OD that nobody sees.'
        ],
        table: {
          caption: 'ID-only, OD-only and full electropolishing compared',
          head: ['Option', 'Surfaces treated', 'Typical use'],
          rows: [
            ['Internal (ID) EP', 'Bore only; OD bright-annealed or mill finish', 'Process and utility lines in plant areas'],
            ['ID EP with polished OD', 'Bore electropolished; OD mechanically polished', 'Lines visible in production halls'],
            ['ID and OD EP', 'Both surfaces electropolished', 'Cleanrooms, wash-down areas, exposed runs'],
            ['OD only', 'Outside only', 'Architectural or decorative tube, not process duty']
          ]
        },
        subsections: [
          {
            h3: 'Uniformity Along a Long Length',
            paragraphs: [
              'In long tubes, the finish depends on cathode centring and electrolyte flow along the whole length. Poor centring gives uneven removal around the circumference; poor flow gives a different finish at the ends from the middle. Good practice uses centred cathodes and controlled flow and inspects the bore along its length, not just at the ends.',
              'In our own works the bore of a single pipe can be electropolished up to 12 m long. For lengths near that limit, ask for a reading from the middle of a cut sample as well as from the ends.'
            ]
          },
          {
            h3: 'How the Bore Finish Is Verified',
            paragraphs: [
              'A profilometer stylus can reach only a limited distance into a small bore, so Ra is usually measured near the ends or on a sample section, and visual inspection along the length is done with a borescope. Agree with your supplier where readings will be taken and how many, and ask for borescope inspection of a sample of lengths if your project requires it.'
            ]
          }
        ]
      },
      {
        h2: 'When ID-Only Electropolishing Is the Wrong Choice',
        bullets: [
          'Cleanroom and aseptic areas, where the OD is wiped and sanitised: specify a polished or electropolished OD.',
          'Wash-down food areas, where the outside collects soil and is cleaned daily.',
          'Visible exposed runs where appearance is part of the audit impression.'
        ],
        paragraphs: [
          'Order a polished or electropolished outside in the three cases below. Both surfaces are treated in our own works, so one order can carry bore-only lengths for plant areas and fully electropolished lengths for the cleanroom.',
          'For a full comparison of finishing routes see our article on [passivation and electropolishing](/blog/passivation-after-electropolishing/).'
        ]
      },
      {
        h2: 'Ordering Internally Electropolished Pipe',
        bullets: [
          'ID finish designation or Ra limit, and the OD condition required (mill, bright-annealed, polished or electropolished).',
          'Tube OD, wall and length; long lengths should be stated so the process can be planned.',
          'Where Ra will be measured, and on how many lengths you want a borescope report. It is made on request: see [extra checks](/testing-inspection/#extra-checks).',
          'Grade, standard and certificates: EN 10204 3.1, PMI per length and measured Ra report.'
        ],
        cta: { label: 'Request an ID electropolished pipe quotation', href: '/contact-us/' }
      }
    ],
    faqs: [
      { q: 'What is internally electropolished pipe?', a: 'Pipe or tube whose bore is electropolished by drawing a cathode through it with electrolyte flowing inside, while the outside is left bright-annealed or mill finished. It puts the cost of finishing where the product touches the steel.' },
      { q: 'Is ID-only electropolishing cheaper than full electropolishing?', a: 'Usually, because only one surface is processed and the OD needs no polishing. The saving depends on size and length; ask for both options on the same quotation if you are unsure.' },
      { q: 'How is the inside finish checked on long tubes?', a: 'Ra is measured with a profilometer where the stylus can reach, usually near the ends or on a sample section, and the bore is inspected along its length with a borescope. Agree the inspection plan before ordering.' },
      { q: 'What is the longest pipe you can electropolish on the inside?', a: '12 metres in a single piece. State the length in the enquiry, because the cathode set-up is planned around it.' },
      { q: 'When should the OD be polished too?', a: 'In cleanrooms, aseptic areas and food wash-down zones, where the outside of the line is cleaned and inspected, and on exposed runs where appearance matters.' }
    ]
  },

  '/high-purity-stainless-steel-pipes/': {
    updated: '2026-11-03',
    sections: [
      {
        h2: 'High-Purity Stainless Steel Pipe for Pharmaceutical Water and Steam Systems',
        paragraphs: [
          'A high-purity water system is the most inspected utility in a pharmaceutical plant. Purified water and water for injection must meet pharmacopoeial quality at every point of use, and the distribution piping must not add particles, metal ions, endotoxin or micro-organisms. That puts specific demands on the pipe: a cleanable, drainable, corrosion-resistant bore, documented material, and a system design that keeps water moving and sanitised.',
          'Material is almost always 316L with an electropolished bore to ASME BPE. What separates a high-purity order from an ordinary EP pipe order is the system around the pipe: matching fittings, controlled welding and a complete documentation trail.'
        ],
        table: {
          caption: 'Typical specification by water and steam system',
          head: ['System', 'Typical operating regime', 'Usual tube specification'],
          rows: [
            ['Purified water, ambient loop', 'Continuously recirculated, periodic sanitisation (hot water or ozone)', '316L; SF1 accepted by many owners, SF4 where specified'],
            ['Purified water, hot loop', 'Held hot, typically about 65–80 °C', '316L, SF4 electropolished'],
            ['Water for injection', 'Hot recirculation, typically around 80 °C or above', '316L, SF4 electropolished, full BPE controls'],
            ['Pure / clean steam', 'Saturated steam to sterilisers and SIP points', '316L, SF4; rouge management planned'],
            ['RO permeate and pretreatment outlet', 'Ambient, pre-final purification', '316L or approved polymer; finish per owner']
          ]
        },
        subsections: [
          {
            h3: 'Design Rules That Affect What You Buy',
            paragraphs: [
              'Loops are designed for turbulent flow, commonly around 1 to 1.5 m/s or more at the most distant point of use, so the tube ID used in the hydraulic design must be the one supplied. Branches to points of use are kept short; ASME BPE recommends limiting dead legs to about two branch diameters. Lines slope to drain. Each of these rules turns into a purchasing item: correct wall, short-outlet tees and point-of-use valves, and enough fittings with tangent ends for orbital welding.'
            ]
          },
          {
            h3: 'Rouge',
            paragraphs: [
              'Hot water and steam systems develop rouge, an iron-oxide film, over time. Electropolished 316L slows its formation, and derouging and re-passivation are planned maintenance. The guide to [WFI loop piping design](/blog/wfi-loop-piping-design/) covers loop layout in more detail.'
            ]
          }
        ]
      },
      {
        h2: 'The Turnover Package Starts at Purchase',
        paragraphs: [
          'Installation qualification checks that what was installed matches what was specified. The evidence starts with the material: EN 10204 3.1 certificates traced to heat number for every tube and fitting, PMI records, measured Ra reports for electropolished lots, and later the weld map, weld logs, borescope records and passivation report. Ask suppliers to quote these documents explicitly, in a format your validation team accepts, rather than discovering gaps at handover.'
        ]
      },
      {
        h2: 'Ordering High-Purity Piping',
        bullets: [
          'System and service for each line (PW ambient, PW hot, WFI, clean steam) so finish and grade are matched to duty.',
          'Tube OD and wall per the hydraulic design, plus [ASME BPE electropolished tubes](/asme-bpe-electropolished-tubes/) dimensional basis.',
          'Fitting list with matching finish: elbows, tees, reducers, ferrules, all electropolished.',
          'Sulphur range for orbital welding, delta-ferrite limits if specified, and the document list for the turnover package.'
        ],
        cta: { label: 'Request a high-purity piping quotation', href: '/contact-us/' }
      }
    ],
    faqs: [
      { q: 'What material is used for pharmaceutical high-purity water piping?', a: 'Almost always 316L stainless steel to ASME BPE, with an electropolished SF4 bore for WFI, clean steam and hot purified water. Some owners accept SF1 mechanically polished tube for ambient purified-water loops.' },
      { q: 'Why do high-purity loops need short branches?', a: 'Water in a long branch is not refreshed by loop flow and can support microbial growth. ASME BPE recommends limiting dead legs to about two branch diameters for new designs.' },
      { q: 'Does electropolished pipe prevent rouge?', a: 'It slows rouge formation but does not prevent it indefinitely in hot water and steam systems. Derouging and re-passivation are part of normal maintenance.' },
      { q: 'What documents should come with high-purity pipe?', a: 'EN 10204 3.1 certificates traced to heat number, PMI records, and measured Ra reports for electropolished lots. Weld maps, weld logs, borescope records and passivation reports follow during installation.' }
    ]
  },

  '/ultra-high-purity-ep-tubes/': {
    updated: '2026-11-03',
    sections: [
      {
        h2: 'Ultra-High-Purity Electropolished Tube: A Different Specification From Pharma Grade',
        paragraphs: [
          'Ultra-high-purity (UHP) tube is used for semiconductor process gases, specialty gas distribution and other systems where a single particle, a few ppb of moisture or a trace of metallic contamination can ruin a wafer or a measurement. It is governed by semiconductor industry specifications, notably SEMI F19 for the surface condition of stainless steel components, rather than by the ASME BPE tables used for pharmaceutical systems.',
          'The tube looks similar to pharma-grade electropolished tube, but almost every aspect of its manufacture, cleaning and inspection is tighter. Treat UHP as its own specification, not as "very good" pharma tube.'
        ],
        table: {
          caption: 'Pharma-grade EP tube against UHP tube',
          head: ['Aspect', 'Pharma grade (ASME BPE)', 'UHP / semiconductor'],
          rows: [
            ['Governing documents', 'ASME BPE, ASTM A270', 'SEMI F19 and related SEMI specifications, owner specifications'],
            ['Base material', '316L to ASTM chemistry, BPE sulphur window', 'Often 316L produced by VIM-VAR remelting for low inclusion content'],
            ['Surface finish', 'Ra limit (SF4: 0.38 µm max)', 'Tighter roughness plus limits on visible and SEM surface defects'],
            ['Surface chemistry', 'Cr/Fe ratio for passivated surfaces', 'Surface chemistry and oxide verified by AES or XPS as specified'],
            ['Cleanliness tests', 'Visual, cleaning per owner', 'Particle, moisture and contamination tests as specified'],
            ['Packaging', 'Capped and sleeved', 'Cleaned, purged, capped and double-bagged in a clean environment']
          ]
        },
        subsections: [
          {
            h3: 'Why Remelted Material Matters',
            paragraphs: [
              'Inclusions such as oxides and sulphides exposed at the surface are where electropolishing leaves pits and where particles originate. Vacuum induction melting followed by vacuum arc remelting reduces inclusion content, so the electropolished surface has fewer defects. UHP specifications frequently call for this route; confirm the melting route required before quoting.'
            ]
          }
        ]
      },
      {
        h2: 'Semiconductor and Specialty Gas Applications',
        bullets: [
          'Process and bulk specialty gas lines in fabs and research facilities.',
          'Gas cabinets, valve manifold boxes and analytical gas panels.',
          'High-purity nitrogen, argon and other inert gas distribution in electronics and solar manufacturing.'
        ],
        paragraphs: [
          'Ultra-pure water distribution in fabs is largely built in high-purity polymers such as PVDF; stainless UHP tube is primarily a gas-system product.'
        ]
      },
      {
        h2: 'How We Quote UHP Tube',
        paragraphs: [
          'Because UHP requirements vary by owner and application, we quote strictly against your written specification. Send the specification revision, the required melting route, surface roughness and defect criteria, the cleaning and packaging requirement, and every test you need reported. Some tests, such as surface analysis by AES or XPS, are performed by specialist laboratories; the quotation will state how each requirement is met. Pharma-grade requirements are covered on our [low-Ra electropolished pipes](/low-ra-electropolished-pipes/) page.'
        ]
      },
      {
        h2: 'Ordering UHP Electropolished Tube',
        bullets: [
          'Specification and revision (for example SEMI F19 surface requirements) and any owner addenda.',
          'Material and melting route, tube OD, wall and length.',
          'Roughness, defect, surface-chemistry and cleanliness acceptance criteria.',
          'Cleaning, purging, capping and bagging requirements, and the test reports to be supplied.'
        ],
        cta: { label: 'Send a UHP tube specification', href: '/contact-us/' }
      }
    ],
    faqs: [
      { q: 'What is the difference between UHP tube and ASME BPE tube?', a: 'ASME BPE tube is specified for pharmaceutical systems mainly by Ra and visual criteria. UHP tube follows semiconductor specifications such as SEMI F19, with tighter roughness, limits on microscopic surface defects, surface-chemistry analysis, cleanliness testing and cleanroom packaging.' },
      { q: 'Why is VIM-VAR material used for UHP tube?', a: 'Vacuum induction melting followed by vacuum arc remelting lowers inclusion content. Fewer inclusions at the surface mean fewer pits after electropolishing and fewer particle sources.' },
      { q: 'Is UHP tube used for ultra-pure water in fabs?', a: 'Mostly not. Fab ultra-pure water distribution is largely built in high-purity polymers such as PVDF. UHP stainless tube is used mainly for process and specialty gas systems.' },
      { q: 'What should a UHP tube enquiry include?', a: 'The specification and revision, material and melting route, sizes, roughness and defect criteria, surface-chemistry and cleanliness tests, and the cleaning and packaging requirements.' }
    ]
  },

  '/low-ra-electropolished-pipes/': {
    updated: '2026-11-03',
    sections: [
      {
        h2: 'Low-Ra Electropolished Pipe: Specifying Roughness So It Can Be Measured and Accepted',
        paragraphs: [
          'Ra is the arithmetic average of profile deviations from the mean line over a measured length. It is the number most specifications use, but a low Ra on paper only helps if the specification also says how it is measured and accepted. Most disputes over electropolished pipe finish come from an Ra limit with no stated method, location or acceptance rule.'
        ],
        table: {
          caption: 'Common Ra targets for electropolished pipe and tube',
          head: ['Target', 'Ra max (µm)', 'Ra max (µin)', 'Typical application'],
          rows: [
            ['ASME BPE SF6', '0.64', '25', 'Less critical electropolished product contact'],
            ['ASME BPE SF5', '0.51', '20', 'General electropolished product contact'],
            ['ASME BPE SF4', '0.38', '15', 'WFI, clean steam, critical bioprocess'],
            ['Custom tighter limit', 'e.g. 0.25', 'e.g. 10', 'Selected critical services, quoted against specification'],
            ['Semiconductor UHP', 'Per SEMI / owner specification', '—', 'Gas systems; see UHP tube']
          ]
        },
        subsections: [
          {
            h3: 'What Determines How Low Ra Can Go',
            paragraphs: [
              'Electropolishing reduces micro-roughness but cannot remove scratches, drawing marks or weld irregularities deeper than the layer it dissolves. The achievable Ra therefore depends on the starting tube surface and on the mechanical polishing sequence before electropolishing, typically progressively finer abrasive stages. Tight Ra limits need a good starting tube and more mechanical work, which is why they cost more and take longer.'
            ]
          },
          {
            h3: 'Measurement Method',
            paragraphs: [
              'Ra is measured with a stylus profilometer following ASME B46.1 (or ISO equivalents), with a defined cut-off length, commonly 0.8 mm, and traverse length. Readings are taken in the direction that gives the most meaningful result, usually across the polishing lay. The specification should state the cut-off, the number of readings, where on each length they are taken and whether acceptance is on the maximum single reading or an average. Our guide on [reading a surface roughness report](/blog/how-to-read-surface-roughness-report/) explains each field and the max and 16% rules.'
            ]
          }
        ]
      },
      {
        h2: 'Ra Is Not the Whole Surface',
        paragraphs: [
          'A surface can pass an Ra limit and still be unacceptable: Ra averages away isolated pits, scratches and inclusions. ASME BPE therefore adds visual acceptance criteria for electropolished surfaces. For critical services, consider also specifying a peak parameter such as Rz or Rmax, and borescope inspection for visible defects. The [Ra values guide for EP pipe](/blog/ra-value-ep-pipes-surface-finish/) explains the parameters in more detail, and our [Ra converter](/resources/ra-surface-finish-converter/) translates between µm and µin.'
        ]
      },
      {
        h2: 'Avoiding Over-Specification',
        paragraphs: [
          'Every step below SF4 adds cost and rejection risk. Specify the tightest finish only where the process needs it, for example in WFI distribution or critical product contact, and use SF4 elsewhere. Splitting the line list by required finish often reduces project cost noticeably without any hygienic compromise.'
        ]
      },
      {
        h2: 'Ordering Low-Ra Electropolished Pipe',
        bullets: [
          'Ra limit in µm or µin, and whether it is a maximum or an average.',
          'Measurement standard, cut-off length, number and location of readings.',
          'Any additional criteria: Rz or Rmax, visual acceptance, borescope inspection.',
          'Which lines need the tight finish and which can use SF4.',
          'Measured Ra report per lot, EN 10204 3.1 certificate and PMI per length.'
        ],
        cta: { label: 'Request a low-Ra EP pipe quotation', href: '/contact-us/' }
      }
    ],
    faqs: [
      { q: 'What is the lowest Ra for electropolished pipe?', a: 'ASME BPE SF4 sets 0.38 µm (15 µin) maximum. Tighter limits are possible for selected services and are quoted against the written specification, because they depend on the starting tube and the mechanical polishing before electropolishing.' },
      { q: 'How should Ra be specified on a purchase order?', a: 'State the limit and whether it is a maximum or an average, the measurement standard and cut-off length, the number and location of readings, and any additional criteria such as Rz or visual acceptance.' },
      { q: 'Can a pipe pass Ra and still be rejected?', a: 'Yes. Ra averages out isolated pits, scratches and inclusions. ASME BPE adds visual acceptance criteria, and some owners add peak parameters or borescope inspection.' },
      { q: 'Does a lower Ra always justify its cost?', a: 'No. Specify the tightest finish only where the process needs it and use SF4 elsewhere; splitting the line list by required finish usually reduces cost without hygienic compromise.' }
    ]
  },

  '/sanitary-hygienic-ep-pipes/': {
    updated: '2026-11-27',
    sections: [
      {
        h2: 'Sanitary Electropolished Pipe: Matching the Dimension Series to Your Fittings',
        paragraphs: [
          'Sanitary pipe for food, dairy, beverage, cosmetics and personal-care plants is thin-wall stainless tube that joins to clamp, union and weld fittings. In India three dimensional series are in use side by side: inch-based ASME BPE / 3-A tube, metric DIN 11850 tube used with DIN fittings (its sizes now continue as EN 10357 Series A), and ISO 2037 / SMS tube used with SMS unions. At most sizes the ODs differ. Ordering tube from one series and fittings from another is a common and costly mistake in sanitary piping.'
        ],
        table: {
          caption: 'Approximate equivalents across sanitary tube series (OD x wall, mm)',
          head: ['Nominal', 'ASME BPE / 3-A (inch OD)', 'DIN 11850 Series 2', 'ISO 2037 / SMS'],
          rows: [
            ['DN25 / 1"', '25.40 x 1.65', '29 x 1.5', '25.0 x 1.2'],
            ['DN40 / 1-1/2"', '38.10 x 1.65', '41 x 1.5', '38.0 x 1.2'],
            ['DN50 / 2"', '50.80 x 1.65', '53 x 1.5', '51.0 x 1.2'],
            ['DN65 / 2-1/2"', '63.50 x 1.65', '70 x 2.0', '63.5 x 1.6'],
            ['DN80 / 3"', '76.20 x 1.65', '85 x 2.0', '76.1 x 1.6'],
            ['DN100 / 4"', '101.60 x 2.11', '104 x 2.0', '101.6 x 2.0']
          ]
        },
        subsections: [
          {
            h3: 'Which Series to Choose',
            paragraphs: [
              'Follow the equipment you already have. Many Indian dairies built on SMS unions use ISO 2037 / SMS tube; European process skids often arrive with DIN 11850 connections; export-oriented and US-referenced projects use ASME BPE / 3-A inch tube. A new plant should choose one series and hold every supplier to it. Our [dairy fittings](/dairy-fittings/) and [sanitary tri-clamp fittings](/electropolished-pipe-fittings/electropolished-tri-clover-clamp/) are available to match. If a European drawing names EN 10357 or DIN 11866, our [hygienic tube standards comparison](/blog/hygienic-tube-standards-compared/) shows how each one maps to an ASTM A270 order.'
            ]
          }
        ]
      },
      {
        h2: 'Identifying the Series on an Existing Line',
        paragraphs: [
          'When you extend or repair a line, measure before you order. Take the outside diameter with a caliper at two points 90 degrees apart, away from a cut end, and the wall at a cut end or with an ultrasonic thickness gauge. Then compare the readings with the table.'
        ],
        table: {
          caption: 'Which series a measured OD points to (DN25 to DN100, mm)',
          head: ['OD you measure', 'Series it points to', 'What decides it'],
          rows: [
            ['25.0 or 25.4', 'ISO 2037 / SMS 25.0 x 1.2, or inch 1 in 25.40 x 1.65', 'The wall, 1.2 against 1.65 mm, and the OD, 0.4 mm apart'],
            ['38.0 or 38.1', 'ISO 2037 / SMS 38.0 x 1.2, or inch 1-1/2 in 38.10 x 1.65', 'The wall, 1.2 against 1.65 mm: the ODs are only 0.1 mm apart'],
            ['50.8 or 51.0', 'Inch 2 in 50.80 x 1.65, or ISO 2037 / SMS 51.0 x 1.2', 'The wall, 1.65 against 1.2 mm'],
            ['63.5', 'Inch 2-1/2 in 63.50 x 1.65, or ISO 2037 / SMS 63.5 x 1.6', 'The connections: same OD, walls only 0.05 mm apart'],
            ['76.1 or 76.2', 'ISO 2037 / SMS 76.1 x 1.6, or inch 3 in 76.20 x 1.65', 'The connections: ODs 0.1 mm and walls 0.05 mm apart'],
            ['101.6', 'Inch 4 in 101.60 x 2.11, or ISO 2037 / SMS 101.6 x 2.0', 'The connections: same OD, and walls too close to separate reliably by measurement'],
            ['29, 41, 53, 70, 85 or 104', 'DIN 11850 Series 2, DN25 to DN100', 'The OD alone: no other series in this table uses these sizes']
          ]
        },
        bullets: [
          'In short: up to 51 mm OD the wall tells ISO 2037 / SMS tube from inch tube; from 63.5 mm up only the connections do.',
          'SMS unions belong to ISO 2037 / SMS tube and DIN 11851 unions to DIN 11850 tube. Clamp ferrules are made for every series, so on a clamp line take the series from the equipment drawings or the ferrule supplier\'s datasheet.',
          'If a reading matches nothing in the table, do not round it to the nearest size: it may be another wall thickness, or a size the table does not list.',
          'Put the measured OD and wall, and a photo of an existing connection, in your enquiry.'
        ]
      },
      {
        h2: 'Fittings That Belong to Each Series',
        paragraphs: [
          'Every connection on a sanitary line is made for one tube series. Order the clamp ferrules, unions and weld fittings in the same series as the tube.'
        ],
        table: {
          caption: 'Connection standards made for each tube series',
          head: ['Tube series', 'Clamp connections', 'Unions and weld fittings'],
          rows: [
            ['Inch OD (ASME BPE / 3-A)', 'ASME BPE clamp ferrules; DIN 32676 Series C', 'ASME BPE weld fittings: bends, tees and reducers'],
            ['DIN 11850 / EN 10357 Series A', 'DIN 32676 Series A', 'DIN 11851 unions; DIN 11852 bends, tees and reducers'],
            ['ISO 2037 / SMS', 'ISO 2852 clamp liners', 'SMS 1145 unions']
          ]
        },
        bullets: [
          'DIN 32676 covers clamp connections for butt welding to tube made to DIN 11866 and EN 10357, in Series A and Series C, and includes a long ferrule version for orbital welding.',
          'Ferrules of different standards do not mate even where the clamp closes, because their groove and flange diameters differ; see our [clamp ferrule guide](/electropolished-pipe-fittings/electropolished-clamp-ferrule/).',
          'For the fittings themselves, see the [electropolished pipe fittings range](/electropolished-pipe-fittings/).'
        ]
      },
      {
        h2: 'Joining Two Series in One Plant',
        paragraphs: [
          'A plant that has grown over the years can end up with two series, for example an SMS dairy line and a new skid that arrives with DIN or inch connections. Decide where and how the two meet before the skid is installed.'
        ],
        bullets: [
          'Make the change at one point, with a transition fitting made for both sizes: a reducer or adaptor with one end in each series.',
          'Do not weld tube of one series to tube or a fitting of another. At 25 mm, for example, SMS tube (25.0 x 1.2, bore 22.6 mm) against inch tube (25.40 x 1.65, bore 22.1 mm) leaves a step at the joint, and the weld penetrates the two walls unevenly.',
          'Order the transition fittings with the tube, in the same grade and finish, so the joint is not the one surface in the line with no certificate or Ra report.',
          'Record the series on the line list and on the spare-part bins, so maintenance does not mix fittings.'
        ]
      },
      {
        h2: 'Hygienic Standards Buyers Are Asked About',
        bullets: [
          '3-A Sanitary Standards: product-contact surfaces at least as smooth as a No. 4 finish, about 0.8 µm Ra, without pits, folds or crevices.',
          'EHEDG guidelines: hygienic design principles used by European buyers and equipment makers.',
          'FSSAI licensing in India: equipment must be easy to clean and made of suitable food-contact material.',
          'ASTM A270: the product standard for sanitary tubing, with polishing requirements stated on the order.'
        ],
        paragraphs: [
          'Electropolishing is not required by these standards for ordinary food duty. It is worth specifying where residue retention is the failure mode, as explained in our guide to [sanitary electropolished pipes for dairy and food equipment](/blog/dairy-plant-piping-guide/).'
        ]
      },
      {
        h2: 'Grade Choice for Food and Personal-Care Products',
        paragraphs: [
          '304L covers milk, beverages, most bakery and confectionery liquids and many cosmetic bases. 316L is the safer choice for salted, acidic or chloride-bearing products such as brines, sauces, pickles, fruit pulps and some personal-care formulations, and for hot CIP supply lines. Where one plant uses both, specify grade marking on every length.'
        ]
      },
      {
        h2: 'Ordering Sanitary Electropolished Pipe',
        bullets: [
          'Dimension series (ASME BPE / 3-A, DIN 11850 or ISO 2037 / SMS) and sizes in that series.',
          'Grade per product, and internal finish (3-A baseline or electropolished).',
          'Fitting types to match: clamp ferrules, SMS unions, bends and tees in the same series.',
          'For an extension to an existing line: the measured OD and wall, and the connection standard in use.',
          'EN 10204 3.1 certificate, PMI per length and measured Ra report for electropolished lots.'
        ],
        cta: { label: 'Request a sanitary EP pipe quotation', href: '/contact-us/' }
      }
    ],
    sources: [
      'https://www.alfalaval.com/products/fluid-handling/din-11850-en-10357/',
      'https://www.dinmedia.de/en/standard/din-32676/392760456',
      'https://www.iso.org/standard/6810.html',
      'https://www.3-a.org/',
      'https://www.ehedg.org/guidelines-working-groups/guidelines'
    ],
    faqs: [
      { q: 'Are DIN 11850 and SMS tube interchangeable?', a: 'No. They have different outside diameters, for example 29 x 1.5 mm in DIN 11850 Series 2 against 25.0 x 1.2 mm in ISO 2037 / SMS at DN25. Fittings from one series do not fit tube from the other.' },
      { q: 'What surface finish does 3-A require?', a: 'At least as smooth as a No. 4 finish, generally taken as about 0.8 µm Ra, free of pits, folds and crevices. Electropolishing goes beyond that baseline.' },
      { q: 'Is 304L or 316L better for sanitary pipe?', a: '304L suits milk, beverages and most neutral products. 316L is safer for salted, acidic or chloride-bearing products and hot CIP supply.' },
      { q: 'Do food plants need electropolished pipe?', a: 'Not by regulation for ordinary duty. It is justified on lines where product sticks or ferments, on flavoured and cultured products and on CIP return legs used to verify cleaning.' },
      { q: 'How do I tell whether my plant uses SMS or inch (ASME BPE) tube?', a: 'Measure the OD and the wall. Up to 51 mm OD the wall decides: 1.2 mm for ISO 2037 / SMS tube against 1.65 mm for inch tube. From 63.5 mm up the two series are almost the same size, so look at the connections: SMS unions belong to SMS tube.' },
      { q: 'Is DIN 11850 still current?', a: 'No. EN 10357 replaced DIN 11850 at the beginning of 2014, and its sizes continue as EN 10357 Series A. ISO 2037 has also been withdrawn, and EN 10357 Series D follows its sizes. Drawings made before the change still name DIN 11850, so you will see both names for the same tube.' }
    ]
  },

  '/asme-bpe-electropolished-tubes/': {
    updated: '2026-11-03',
    sections: [
      {
        h2: 'What ASME BPE Covers, and Why Tube Buyers Cite It',
        paragraphs: [
          'ASME BPE is the American Society of Mechanical Engineers standard for bioprocessing equipment. It covers the design, materials, fabrication, inspection and testing of equipment and piping that touches product in biopharmaceutical, pharmaceutical and similar high-purity plants. For tube, it does three things a buyer needs: it fixes the outside diameters, walls and tolerances so that tube, clamp ferrules and orbital weld heads fit together; it defines surface finish designations (SF0 to SF6) by a maximum Ra; and it sets material requirements such as the sulphur window for 316L tube.',
          'The tube itself is still made to a product standard, normally [ASTM A270](/astm-a270-electropolished-tubes/). ASME BPE sits on top of it and adds the tighter requirements. A purchase order that says only "A270" is not a BPE order; one that says "ASME BPE, SF4" is, and the supplier must meet both. Standard OD and wall combinations are tabulated on our [electropolished tubes](/electropolished-tubes/) page.'
        ]
      },
      {
        h2: 'ASME BPE Surface Finish Designations',
        table: {
          caption: 'ASME BPE product-contact surface finish designations (maximum Ra)',
          head: ['Designation', 'Ra max (µin)', 'Ra max (µm)', 'Finishing route'],
          rows: [
            ['SF0', 'No requirement', '-', 'As manufactured'],
            ['SF1', '20', '0.51', 'Mechanically polished'],
            ['SF2', '25', '0.64', 'Mechanically polished'],
            ['SF3', '30', '0.76', 'Mechanically polished'],
            ['SF4', '15', '0.38', 'Mechanically polished and electropolished'],
            ['SF5', '20', '0.51', 'Mechanically polished and electropolished'],
            ['SF6', '25', '0.64', 'Mechanically polished and electropolished']
          ]
        },
        subsections: [
          {
            h3: 'How the Ra Value Is Read',
            paragraphs: [
              'BPE Ra values are maximums, not averages, and are measured with a stylus profilometer across the lay of the polish, using the method of ASME B46.1. A reading taken along the polishing lines will look better than the surface really is. When you receive a finish report, check the direction, the number of readings and where on the length they were taken.'
            ]
          },
          {
            h3: 'SF1 or SF4: the Usual Decision',
            paragraphs: [
              'SF1 (0.51 µm, mechanically polished) is common for ambient purified water and many formulation lines. SF4 (0.38 µm, electropolished) is the usual choice for water for injection, pure steam, buffer and media preparation and other lines that are sanitised hot and must be shown free of residue. Electropolishing does more than lower Ra: it removes the smeared surface layer left by mechanical polishing and leaves a chromium-rich passive film, which is why SF4 is preferred where rouge and corrosion products are a concern.'
            ]
          }
        ]
      },
      {
        h2: 'Material Requirements That Catch Buyers Out',
        bullets: [
          'Sulphur window: BPE limits sulphur in 316L tube to 0.005 to 0.017 percent. Two heats far apart in sulphur weld differently in an orbital welder, so mixing them in one system causes lack-of-fusion or weld pool shift. The mill certificate must show sulphur, not just "316L".',
          'Grade: 316L is the default product-contact alloy. If the owner calls for a different alloy, the finish and tolerance clauses still apply.',
          'Visual acceptance: BPE also lists surface defects (pits, inclusions, scratches and similar) that are not acceptable on product-contact surfaces, so a tube can meet its Ra limit and still be rejected on inspection.',
          'Traceability: each length should be marked so that it can be traced to its heat and to the certificate in the turnover package.'
        ]
      },
      {
        h2: 'ASME BPE or ASTM A270 S2?',
        paragraphs: [
          'ASTM A270 has a supplementary requirement, S2, for pharmaceutical-quality tubing, which adds finish and cleanliness requirements to the base standard. Some owners specify A270 S2; others specify ASME BPE. The two overlap but are not identical, and the dimensional tolerance and sulphur clauses come from BPE. If your user requirement specification names one, quote it exactly in the enquiry; if it names both, say which takes precedence.'
        ]
      },
      {
        h2: 'Ordering ASME BPE Electropolished Tube',
        bullets: [
          'Standard and edition named in your specification (ASME BPE, ASTM A270, A270 S2).',
          'OD and wall for each size, and the surface finish designation for the ID (for example SF4) and, if needed, the OD.',
          'Grade and the sulphur window if your welding procedure depends on it.',
          'Documents: we supply an EN 10204 3.1 certificate traced to heat number, a PMI record for each length and a measured Ra report for each electropolished lot.',
          'Metres per size and matching [electropolished fittings](/electropolished-pipe-fittings/).'
        ],
        cta: { label: 'Request an ASME BPE tube quotation', href: '/contact-us/' }
      }
    ],
    faqs: [
      { q: 'What Ra does ASME BPE SF4 require?', a: 'A maximum of 15 µin (0.38 µm) Ra on the product-contact surface, achieved by mechanical polishing followed by electropolishing.' },
      { q: 'Is every ASME BPE finish electropolished?', a: 'No. SF1, SF2 and SF3 are mechanically polished only. SF4, SF5 and SF6 are mechanically polished and electropolished. SF0 has no finish requirement.' },
      { q: 'Why does ASME BPE limit sulphur in 316L tube?', a: 'Sulphur affects how the weld pool flows in autogenous orbital welding. Holding it between 0.005 and 0.017 percent keeps weld penetration consistent between heats.' },
      { q: 'Is ASTM A270 tube the same as ASME BPE tube?', a: 'No. A270 is the product standard. ASME BPE adds tighter dimensional tolerances, surface finish designations, sulphur limits and visual acceptance criteria. A BPE order must meet both.' }
    ]
  },

  '/industries/dairy-electropolished-pipes/': {
    updated: '2026-11-27',
    sections: [
      {
        h2: 'Where Electropolished Pipe Pays in a Dairy, and Where It Does Not',
        paragraphs: [
          'Most of a dairy runs well on mechanically polished 304L sanitary tube. Raw milk reception, chilled storage and plain pasteurised milk lines are cleaned every day by a well-designed CIP system and do not need an electropolished bore. The finish earns its cost on lines where product sticks, burns on, or carries cultures from one batch to the next.',
          'Those lines are cultured products (curd, yoghurt, buttermilk and lassi) where a stray culture in a transfer line changes the next batch; evaporator concentrate and milk-powder feed lines, where protein deposits build up fastest; ice-cream mix and flavoured-milk lines where sugar and stabilisers cling to the wall; and the CIP return leg that is used to confirm a line is clean.'
        ],
        table: {
          caption: 'Typical specification by dairy line',
          head: ['Line', 'Grade', 'Internal finish'],
          rows: [
            ['Raw milk reception and chilled storage', '304L', 'Mechanically polished'],
            ['Pasteurised milk filling', '304L', 'Mechanically polished'],
            ['Curd, yoghurt and buttermilk transfer', '304L or 316L', 'Electropolished'],
            ['Evaporator concentrate and powder feed', '316L', 'Electropolished'],
            ['Cheese brine and salted butter', '316L', 'Mechanically polished or electropolished'],
            ['Ice-cream mix and flavoured milk', '304L or 316L', 'Electropolished'],
            ['CIP supply and return', '316L', 'Electropolished on the return leg']
          ]
        }
      },
      {
        h2: '304L or 316L in a Dairy',
        paragraphs: [
          'Milk itself is not aggressive to 304L. Chloride is the problem: cheese brine, salted butter and some flavoured products carry salt, and acid CIP steps and sanitisers add more corrosive conditions at temperature. Choose 316L for brine and salted-product lines, for hot CIP supply, and for any line where chlorinated water stands for long periods. Keep 304L for the large volume of plain milk piping, where it is the economical and proven choice.'
        ]
      },
      {
        h2: 'Designing Dairy Lines So CIP Works',
        bullets: [
          'Size lines so CIP reaches the flow velocity your cleaning validation assumes; a line sized only for product flow is often too large to clean well.',
          'Slope horizontal runs so they drain completely, and keep branches to the dead-leg limits your design standard sets.',
          'Use one dimension series throughout. Many Indian dairies use SMS / ISO 2037 tube with SMS unions; mixing it with DIN or inch tube creates steps at every joint that hold milk solids. See our [sanitary electropolished pipe](/sanitary-hygienic-ep-pipes/) page for the series side by side.',
          'Weld orbitally where possible and inspect weld beads with a borescope; a good bore finish is wasted at a poor weld.'
        ]
      },
      {
        h2: 'Milk Deposits, CIP and What They Ask of the Bore',
        paragraphs: [
          'Milk leaves two kinds of soil. Once it is heated above 60 °C, fouling starts to form on hot surfaces: calcium and magnesium phosphates, protein and fat, which change from whitish to brownish on runs of more than eight hours. On cold surfaces such as pipelines, pumps and tanks, a film of milk stays on the wall and becomes harder to remove once it dries, so cleaning should start soon after production stops.',
          'Tetra Pak\'s Dairy Processing Handbook, listed under References, sets out the usual answer. Heated surfaces get an alkaline and an acid wash, in either order, with water rinses between them; cold surfaces normally need only the alkaline step, with acid used occasionally. Sodium hydroxide and nitric acid are the common chemicals. The handbook\'s example programmes show what the bore of a dairy line sees every day:'
        ],
        table: {
          caption: 'Example dairy CIP programmes, from the Dairy Processing Handbook',
          head: ['Step', 'Heated surfaces', 'Cold surfaces (pipelines, pumps, tanks)'],
          rows: [
            ['Pre-rinse', 'Warm water, about 10 min', 'About 3 min'],
            ['Alkaline wash', '0.5 to 2%, about 30 min at 75 °C', '0.5 to 1.5%, about 10 min at 75 °C'],
            ['Intermediate rinse', 'About 5 min', 'About 3 min'],
            ['Acid wash', '0.5 to 1.5%, about 20 min at 70 °C', 'Not in the example; used occasionally'],
            ['Last steps', 'Post-rinse, then cooling', 'Hot water at 90 to 95 °C for 5 min, then about 10 min cooling']
          ]
        },
        bullets: [
          'A finish inside the hygienic limit. A 3-A Sanitary Standards newsletter article notes that the maximum roughness for product-contact surfaces is often set at 0.8 µm (32 µin) Ra, a value accepted across 3-A, USDA and EHEDG practice. Its author goes further and suggests 20 µin or smoother, citing a study by Kukhtyn and colleagues, while concluding that 32 µin may be adequate for many applications. SF1 is held to that 20 µin (0.51 µm), and SF4 to 15 µin (0.38 µm).',
          'Fewer crevices. The same article cites studies that found less bacterial build-up on surfaces with smaller crevices. Ra is an average over the measured length, so one pit or deep scratch barely changes it: a low Ra figure alone does not prove a defect-free bore.',
          'Flow the bore can carry. The handbook gives 1.5 to 3.0 m/s in pipes during CIP, which makes the flow very turbulent. From the ID column of the [EP pipe size chart](/resources/ep-pipe-size-chart/), 1.5 m/s takes about 5.1 m³/h in 1-1/2 in ASME BPE tube (34.80 mm bore) and about 9.6 m³/h in 2 in tube (47.50 mm bore).',
          'Nowhere for rinse water to stand. The handbook warns that pockets or traps which cannot drain become places where bacteria multiply quickly, and that there must be no dead ends the detergent cannot reach or flow through. That is the reason behind the slope and branch rules above.'
        ]
      },
      {
        h2: 'Ordering Electropolished Pipe for a Dairy Project',
        bullets: [
          'The product each line carries (milk, curd, concentrate, brine, ice-cream mix or CIP), so we can advise grade and finish line by line.',
          'Dimension series and sizes, with the fittings they connect to ([dairy fittings](/dairy-fittings/), clamp or SMS).',
          'Internal finish per line and the Ra limit, if your customer or auditor sets one.',
          'Documents: EN 10204 3.1 certificate traced to heat number, PMI per length and a measured Ra report for each electropolished lot.',
          'We quote within 30 minutes; delivery time depends on the order and is confirmed with the quotation.'
        ],
        cta: { label: 'Request a dairy EP pipe quotation', href: '/contact-us/' }
      }
    ],
    faqs: [
      { q: 'Does a dairy need electropolished pipe on every line?', a: 'No. Plain milk lines usually run well on mechanically polished 304L. Electropolished pipe is worth it on cultured-product, concentrate and powder-feed, ice-cream mix and CIP return lines, where product sticks or carries over between batches.' },
      { q: 'Should dairy pipe be 304L or 316L?', a: '304L for plain milk. 316L for cheese brine, salted butter and other salted products, for hot CIP supply and where chlorinated water stands in the line.' },
      { q: 'Which tube series do Indian dairies use?', a: 'Many use SMS / ISO 2037 tube with SMS unions; others use DIN 11850 or inch ASME BPE / 3-A tube. The important rule is to use one series throughout a plant.' },
      { q: 'What documents come with dairy EP pipe?', a: 'An EN 10204 3.1 certificate traced to heat number, a PMI record for each length and a measured Ra report for each electropolished lot.' },
      { q: 'What CIP flow velocity do dairy pipelines need?', a: 'Tetra Pak\'s Dairy Processing Handbook gives 1.5 to 3.0 m/s in pipes. In 1-1/2 in ASME BPE tube, with a 34.80 mm bore, 1.5 m/s is about 5.1 m³/h.' },
      { q: 'What surface roughness is accepted for dairy product-contact surfaces?', a: 'A maximum of 0.8 µm (32 µin) Ra is the figure often set under 3-A, USDA and EHEDG practice, according to a 3-A Sanitary Standards newsletter article. SF1 (0.51 µm maximum) and SF4 (0.38 µm maximum) are both below it.' }
    ],
    sources: [
      'https://dairyprocessinghandbook.tetrapak.com/chapter/cleaning-dairy-equipment',
      'https://www.3-a.org/newsletter-article/the-right-finish-for-a-food-contact-surface-are-we-protecting-consumers'
    ]
  }
};
