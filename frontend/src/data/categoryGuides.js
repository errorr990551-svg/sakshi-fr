// Long-form technical guides rendered on category pages (CategoryGuide.jsx).
// Inline links use [anchor](/path/) and must point at prerendered pages.
// Company claims here are limited to what the rest of the site already states.

import { HUB_GUIDES } from './hubGuides.js';
import { ADDRESS_LINE } from './business.js';

export const CATEGORY_GUIDES = {
  'electropolished-pipes': {
    updated: '2026-12-26',
    sections: [
      {
        h2: 'Electropolished Stainless Steel Pipes: Metallurgy and Process Overview',
        paragraphs: [
          'An electropolished pipe is a stainless steel pipe or tube whose surface has been finished by controlled electrochemical dissolution rather than by abrasion alone. The pipe is made the anode in an electrolyte, usually a blend of phosphoric and sulphuric acids, and a direct current removes metal from its surface. Because current density is highest on micro-peaks, burr tips and the edges of scratches, those features dissolve faster than the valleys around them. The result is a levelled, bright surface with fewer sites where product, biofilm or particles can lodge.',
          'Electropolishing is applied almost entirely to austenitic grades, above all [316L electropolished pipe](/ss-316l-electropolished-pipes/) and [304L electropolished pipe](/ss-304l-electropolished-pipes/), and increasingly to duplex grades such as 2205 where chloride resistance and strength are needed together. The low-carbon "L" grades are the default for welded hygienic systems because they resist sensitisation, the chromium-carbide precipitation at grain boundaries that causes intergranular corrosion next to welds.'
        ],
        subsections: [
          {
            h3: 'Why Electrochemical Removal Beats Abrasion Alone',
            paragraphs: [
              'Mechanical polishing cuts and smears the surface. It lowers the Ra value but can fold metal over itself, trap polishing compound in the laps, and leave a work-hardened, deformed layer with embedded iron from abrasives. Electropolishing removes that disturbed layer instead of pushing it around. Embedded inclusions, free iron and smeared metal at the surface are dissolved, and microscopic burrs left by cutting or drawing are taken off preferentially.',
              'The same process changes the chemistry of the surface. Iron dissolves more readily than chromium, so the passive oxide film that re-forms after electropolishing is enriched in chromium relative to the base metal. That chromium-rich passive layer is the reason electropolished tube resists pitting, rouging and metal-ion pick-up better than the same grade with a mechanical finish of similar roughness.'
            ]
          },
          {
            h3: 'Pipe or Tube: Choosing the Right Product Form',
            paragraphs: [
              'Hygienic systems are normally built from tube sized by outside diameter with a fixed wall, for example 1/2" to 6" OD in 0.065" (1.65 mm) wall, supplied as [ASTM A270 electropolished sanitary tubes](/astm-a270-electropolished-tubes/). Process and utility systems that follow NPS schedules use [ASTM A312 electropolished pipe](/astm-a312-electropolished-pipes/). Both are available as [seamless electropolished pipes](/electropolished-seamless-pipes/) or [welded and ERW electropolished pipes](/electropolished-welded-erw-pipes/). Seamless is chosen where the specification excludes a weld seam; welded tube with a properly finished ID bead is standard in most ASME BPE systems.'
            ]
          }
        ]
      },
      {
        h2: 'Technical Specifications and Surface Finish Metrics',
        paragraphs: [
          'The table below compares the grades most often electropolished. Mechanical values are the specified minimums of ASTM A312 for austenitic pipe and ASTM A789/A790 for duplex; tubing standards such as A269 and A270 control hardness rather than tensile values. Confirm the exact requirement on your purchase specification, because supplementary requirements such as ASTM A270 S2 (pharmaceutical quality) add tighter controls.'
        ],
        table: {
          caption: 'Common electropolished pipe and tube grades',
          head: ['Grade (UNS)', 'Product standards', 'Min. tensile strength (A312 / A789)', 'Min. yield strength', 'Min. elongation', 'Typical use'],
          rows: [
            ['304L (S30403)', 'ASTM A269, A270, A312', '485 MPa', '170 MPa', '35%', 'Dairy, beverage, general food, purified-water utilities'],
            ['316L (S31603)', 'ASTM A269, A270, A312; ASME BPE', '485 MPa', '170 MPa', '35%', 'WFI, purified water, clean steam, bioprocess, chemical transfer'],
            ['316 (S31600)', 'ASTM A269, A312', '515 MPa', '205 MPa', '35%', 'Process lines not welded in situ, instrumentation'],
            ['2205 duplex (S32205)', 'ASTM A789 tube, A790 pipe', '655 MPa', '485 MPa', '25%', 'Chloride-bearing media, brines, higher pressure at thinner wall']
          ]
        },
        subsections: [
          {
            h3: 'ASME BPE Surface Finish Designations',
            paragraphs: [
              'ASME BPE defines product-contact surface finishes by maximum Ra. Mechanically polished finishes are SF1 to SF3; electropolished finishes are SF4 to SF6. SF4 is the usual specification for WFI, clean steam and critical bioprocess lines. Note that 15 µin and 0.38 µm are the same limit: the specification lists both.'
            ],
            table: {
              caption: 'ASME BPE product-contact surface finishes (Ra maximum)',
              head: ['Designation', 'Ra max (µm)', 'Ra max (µin)', 'Finish method'],
              rows: [
                ['SF1', '0.51', '20', 'Mechanically polished'],
                ['SF2', '0.64', '25', 'Mechanically polished'],
                ['SF3', '0.76', '30', 'Mechanically polished'],
                ['SF4', '0.38', '15', 'Mechanically polished and electropolished'],
                ['SF5', '0.51', '20', 'Mechanically polished and electropolished'],
                ['SF6', '0.64', '25', 'Mechanically polished and electropolished']
              ]
            }
          },
          {
            h3: 'Below SF4: Low-Ra and Ultra-High-Purity Requirements',
            paragraphs: [
              'Some buyers specify a finish tighter than SF4, for example Ra 0.25 µm (10 µin) or lower for ultra-high-purity gas or critical pharmaceutical service. These finishes depend on the starting tube, the mechanical pre-polish and the electropolishing cycle, so they are quoted against your written specification rather than offered as a catalogue item. See our [low-Ra electropolished pipes](/low-ra-electropolished-pipes/) for the options, and send the exact Ra limit, measurement method and acceptance criteria with your enquiry.'
            ]
          },
          {
            h3: 'ID and OD Surface Integrity',
            paragraphs: [
              'In a process line the internal diameter is the surface that matters, because it touches the product. [Internal electropolished pipes](/internal-electropolished-pipes/) are finished on the bore, with the ID weld bead of welded tube conditioned before electropolishing so that it is flush and free of crevices. The OD can be left mill-finished, polished for appearance, or electropolished as well where the outside is exposed to cleanroom air or wash-down chemicals.',
              'Ra is only one measure. A surface can meet its Ra limit and still be unacceptable if it shows pits, inclusions, orange peel, weld discolouration or cloudiness. ASME BPE therefore pairs the Ra limit with visual acceptance criteria for electropolished surfaces, and sets chemistry criteria for the passive film, such as a minimum Cr/Fe ratio verified by surface analysis.'
            ]
          },
          {
            h3: 'Passivation and the Chromium-Rich Passive Layer',
            paragraphs: [
              'Every stainless surface carries a thin chromium-oxide passive film. Chemical passivation to ASTM A967 or A380 removes free iron and helps that film re-form. Electropolishing goes further: it removes the disturbed surface layer and leaves a passive film with a higher chromium-to-iron ratio than chemical passivation alone produces. After installation, welds and any reworked areas are passivated again, because welding heat destroys the passive film locally.'
            ]
          }
        ]
      },
      {
        h2: 'Key Industrial Applications and High-Purity Sectors',
        paragraphs: [
          'Electropolished pipe earns its cost where surface cleanliness is part of the product specification: where residue, particles, metal ions or biofilm would contaminate a batch, a wafer or a food line.'
        ],
        subsections: [
          {
            h3: 'Pharmaceutical and Bioprocessing Systems',
            paragraphs: [
              'Water for injection, purified water and clean steam distribution are the classic applications. These loops run hot, are sanitised repeatedly and are audited against GMP. ASME BPE governs the tubing, fittings and surface finish, and SF4 electropolished 316L is the most common choice for WFI and clean steam. A smooth, chromium-rich surface slows rouge formation and makes the cleaning and sanitisation steps validated during qualification repeatable. For loop layout, dead-leg limits and drainability, see our guide to [WFI loop piping design](/blog/wfi-loop-piping-design/), and for the tubing itself our [ASME BPE electropolished tubes](/asme-bpe-electropolished-tubes/).',
              'Bioprocess lines for media, buffers and product transfer, and the CIP and SIP circuits that clean them, use the same tubing. The aim is a system that drains completely, has no crevices at joints, and can be cleaned to a validated residue limit every time.'
            ]
          },
          {
            h3: 'Semiconductor and Ultra-High-Purity Service',
            paragraphs: [
              'In semiconductor fabs, ultra-pure water distribution itself is mostly built in high-purity plastics such as PVDF. Electropolished 316L tube is the standard for ultra-high-purity process gas lines and for stainless components in chemical and water systems, where particle shedding, moisture retention and metal-ion contamination must be minimised. These applications are governed by semiconductor industry specifications that go beyond ASME BPE, so we quote them strictly against your specification.'
            ]
          },
          {
            h3: 'Food, Beverage and Dairy Lines',
            paragraphs: [
              'Dairy and beverage plants use sanitary tube to ASTM A270 with 3-A Sanitary Standards practice, connected by clamp, SMS or welded joints. Mechanically polished tube is adequate for many lines. Electropolishing pays back where product sticks or ferments: cultured products, syrups, flavoured milk, and CIP return legs used to prove a circuit is clean. Our [dairy electropolished pipes](/industries/dairy-electropolished-pipes/) page covers grade selection by product, and [tri-clamp ferrules and fittings](/electropolished-pipe-fittings/electropolished-tri-clover-clamp/) complete the connection.'
            ]
          },
          {
            h3: 'Aerospace Test Stands and Instrumentation',
            paragraphs: [
              'Instrumentation, sampling and test-stand lines use small-bore electropolished tube where cleanliness has to be demonstrated, for example in oxygen service, where systems are cleaned to standards such as ASTM G93, or in analytical sampling, where a contaminated line gives a false reading. A smooth bore cleans more reliably and retains less moisture and particulate. Small-bore [ASTM A269 electropolished tubing](/astm-a269-electropolished-tubing/) is the usual product for this work.'
            ]
          }
        ]
      },
      {
        h2: 'Manufacturing Process and Quality Assurance',
        paragraphs: [
          'Every electropolished lot is inspected and documented so that the certificate can go straight into the buyer\'s quality or validation file. The checks below are those carried out in our [testing and inspection](/testing-inspection/) facility; the exact test plan for an order follows the product standard and your purchase specification.'
        ],
        subsections: [
          {
            h3: 'Positive Material Identification (PMI)',
            paragraphs: [
              'PMI confirms the alloy of each length, so a 304L length cannot end up in a 316L loop. Results are recorded against the heat number on the certificate.'
            ]
          },
          {
            h3: 'Hydrostatic or Electric Test Required by ASTM',
            paragraphs: [
              'ASTM A269 and A270 require each tube to pass a hydrostatic or non-destructive electric test. Eddy current testing scans the full length for seam and wall defects; hydrostatic testing proves pressure integrity. The method used is stated on the certificate.'
            ]
          },
          {
            h3: 'Profilometer Surface Roughness Testing',
            paragraphs: [
              'Ra is measured with a calibrated stylus profilometer on the internal surface, and the measured values are reported for each electropolished lot. Visual inspection of the bore under good lighting checks for the defects that Ra does not capture, such as pits, haze or weld-bead irregularities.'
            ]
          },
          {
            h3: 'Documentation Supplied',
            bullets: [
              'EN 10204 3.1 mill test certificate traced to heat number, with chemical analysis and mechanical properties.',
              'PMI record for every length.',
              'Ra surface report with measured values for each electropolished lot.'
            ]
          }
        ]
      },
      {
        h2: 'Buying SS Electropolished Pipes from a Mumbai Supplier',
        paragraphs: [
          'Sakshi Forge supplies SS 304L and 316L electropolished pipes and tubes from Shop No. 05, 3rd Kumbharwada, Mumbai 400004, to plants across India. Every length is PMI checked, every electropolished lot ships with its Ra report, and every lot carries an EN 10204 3.1 certificate traced to the heat number. Chemical analysis is done in a NABL-accredited lab, and the quality system is ISO 9001:2015.',
          'A complete enquiry gets a quotation within 30 minutes, 24×7. Use the quote form or write to info@steelmanufacturer.in.',
        ],
        bullets: [
          'Grade: 304L or 316L (904L is also supplied electropolished).',
          'Size: tube OD × wall, or pipe NPS × schedule. The [EP pipe size chart](/resources/ep-pipe-size-chart/) lists both.',
          'Standard: [ASTM A270](/astm-a270-electropolished-tubes/) for sanitary tube, or ASME BPE where your specification asks for it.',
          'Finish: SF1 or SF4, written as a maximum Ra.',
          'Quantity in metres and delivery city, plus matching [EP fittings](/electropolished-pipe-fittings/) if needed.',
        ],
      },
      {
        h2: 'Bulk, Project and Repeat Orders of Electropolished Pipes',
        paragraphs: [
          'On a large order the questions move from finish to planning. We make the pipe and electropolish it in our own works in the Mumbai area, so steel, polish and certificate stay with one supplier. We can handle 5,000 to 10,000 m in a single order, and the dispatch dates come in writing with the quotation.',
          'Points such as MOQ, drawings, packing and service life are answered one by one in [50 questions bulk buyers ask about electropolished pipe](/resources/electropolished-pipe-faq/).'
        ],
        bullets: [
          'Lengths: up to 12 m in one piece with the full bore electropolished, which saves site welds on long runs.',
          'Surfaces: bore, outside or both, each with its own maximum Ra.',
          'Rates: lower per metre on large orders, agreed for the year in a rate contract, and quoted separately for distributors. See [what decides the price](/blog/ep-pipe-price-india/).',
          'Sample: available before you commit to the bulk lot.',
          'Checks on request: your own inspector before dispatch, a borescope report, a passivation record to ASTM A967 or a corrosion test by an outside laboratory. See [what to write for each check](/testing-inspection/#extra-checks).',
          'Export: electropolished pipe from our works has already gone abroad. Send the destination and the delivery term.'
        ]
      },
      {
        h2: 'Why Buyers Choose SteelManufacturer.in for Electropolished Pipes',
        paragraphs: [
          'We manufacture and finish electropolished pipe and tube and supply it from Mumbai to buyers across India.'
        ],
        bullets: [
          'Custom cut lengths and sizes, with heat-number traceability that survives fabrication.',
          'An EN 10204 3.1 certificate with every lot, traced to the heat number, ready to file in a validation or customer-audit package.',
          'Matching [electropolished pipe fittings](/electropolished-pipe-fittings/), so bends, tees and reducers carry the same finish and documentation as the tube; [stainless steel flanges](/stainless-steel-flanges/) and [buttweld fittings](/buttweld-fittings/) for process connections.',
          'Packing: PVC end caps, polyethylene sleeves and wooden boxes.',
          'Dispatch and transit confirmed in writing with each quotation, for delivery to your site or your fabricator\'s shop.'
        ],
        cta: { label: 'Request a quotation for electropolished pipes', href: '/contact-us/' }
      }
    ],
    faqs: [
      {
        q: 'Where can I buy SS electropolished pipes in Mumbai?',
        a: 'Sakshi Forge, Shop No. 05, 3rd Kumbharwada, Mumbai 400004, supplies SS 304L and 316L electropolished pipes and tubes to ASTM A270 with SF1 or SF4 finish. Each lot has an Ra report and an EN 10204 3.1 certificate traced to the heat number, and every length is PMI checked. Send grade, size, finish and quantity for a quotation within 30 minutes, 24×7.'
      },
      {
        q: 'Can electropolished pipe be welded without losing its finish?',
        a: 'Yes. Electropolished 316L tube is joined by autogenous orbital GTA welding with inert gas purge on the ID, which keeps the weld bead smooth and free of heavy oxide. ASME BPE controls the sulphur content of 316L tube, typically to 0.005 to 0.017 percent, so that weld penetration is consistent between heats. The heat-affected zone loses its electropolished passive film, so welds are inspected and the system is passivated after installation. Specify matched heats or a sulphur range if your fabricator welds tube from different lots together.'
      },
      {
        q: 'How much easier is electropolished pipe to clean than mechanically polished pipe?',
        a: 'Electropolishing removes the folded, smeared surface layer that mechanical polishing leaves, along with embedded abrasive and free iron. There are fewer micro-crevices for residue and biofilm to anchor in, so product releases more readily and CIP chemistry reaches the metal. In practice that gives more consistent cleaning-validation results and can allow shorter or gentler cleaning cycles, which you confirm during your own cleaning validation.'
      },
      {
        q: 'Is electropolished stainless steel resistant to chlorides and cleaning chemicals?',
        a: 'Electropolishing improves pitting resistance compared with the same grade mechanically polished, because the passive film is richer in chromium and the surface has fewer initiation sites. It does not change the alloy. 316L remains limited in hot, concentrated chloride service, where a duplex such as 2205 or a higher alloy is the right choice. Routine caustic and acid CIP chemicals and hot WFI are well within the capability of electropolished 316L.'
      },
      {
        q: 'How is the Ra value of electropolished pipe verified?',
        a: 'Ra is measured on the internal surface with a calibrated stylus profilometer, and the measured values are reported for each electropolished lot alongside the EN 10204 3.1 certificate. ASME BPE also requires visual examination of electropolished surfaces, because a surface can meet its Ra limit and still show pits, haze or weld defects. If your specification requires a particular measurement method, cut-off length or number of readings, include it with your enquiry so the report matches your acceptance criteria.'
      },
      {
        q: 'What is the difference between SF1 and SF4?',
        a: 'SF1 is a mechanically polished finish with a maximum Ra of 0.51 µm (20 µin). SF4 is mechanically polished and then electropolished, with a maximum Ra of 0.38 µm (15 µin). SF4 is the usual specification for WFI, clean steam and critical bioprocess lines; SF1 is often adequate for ambient purified-water loops and general food duty.'
      }
    ]
  },
  'electropolished-pipe-fittings': {
    updated: '2026-11-21',
    sections: [
      {
        h2: 'Electropolished Pipe Fittings: What They Are and Why the Bore Finish Must Match the Tube',
        paragraphs: [
          'An electropolished (EP) pipe fitting is a stainless steel elbow, tee, reducer, ferrule, cap or connector whose product-contact bore has been electropolished after forming and mechanical polishing. A hygienic line is only as clean as its roughest surface, and fittings are where roughness, crevices and weld defects concentrate: the inside radius of an elbow, the branch of a tee and the step at a reducer are the first places residue and biofilm settle. An EP fitting carries the same bore finish as the [electropolished pipe](/electropolished-pipes/) or [electropolished tube](/electropolished-tubes/) it is welded to, so the whole line cleans and drains as one surface.',
          'EP fittings are specified wherever product touches the metal and cleaning is validated: WFI, purified water and clean steam in [pharmaceutical plants](/industries/pharmaceutical-electropolished-pipes/), bioprocess media and buffer lines, dairy, beverage and food process lines, and gas and chemical lines in semiconductor and speciality chemical plants. Sakshi Forge supplies EP fittings in 304L and 316L with SF1 or SF4 bore finishes, each lot supported by an EN 10204 3.1 certificate traced to heat number, a PMI record and a measured Ra report.'
        ]
      },
      {
        h2: 'Choosing an EP Fitting by the Job It Does',
        paragraphs: [
          'Start from what the fitting has to do in the line, then pick the end connection. Hygienic product lines are joined by orbital welding or by clamp joints; threaded and socket-weld fittings leave crevices, so they belong on utilities, instrument and non-product lines.'
        ],
        table: {
          caption: 'Electropolished fitting types, their job in the line and where to use them',
          head: ['Job in the line', 'EP fitting', 'Selection note'],
          rows: [
            ['Change direction', '[90° elbow](/electropolished-pipe-fittings/electropolished-90-degree-elbow/), [45° elbow](/electropolished-pipe-fittings/electropolished-45-degree-elbow/), [180° return bend](/electropolished-pipe-fittings/electropolished-180-degree-return-bend/)', 'Use a 45° where a gentler turn keeps the line draining; return bends for coils and U-loops'],
            ['Branch or join flow', '[Equal tee](/electropolished-pipe-fittings/electropolished-tee/), [reducing tee](/electropolished-pipe-fittings/electropolished-reducing-tee/), [instrument tee](/electropolished-pipe-fittings/electropolished-instrument-tee/), [cross](/electropolished-pipe-fittings/electropolished-cross/)', 'Keep the branch short: ASME BPE recommends a dead-leg L/D of 2 or less'],
            ['Change line size', '[Concentric reducer](/electropolished-pipe-fittings/electropolished-concentric-reducer/), [eccentric reducer](/electropolished-pipe-fittings/electropolished-eccentric-reducer/)', 'Concentric on vertical lines; eccentric, flat side down, on horizontal lines so nothing pools'],
            ['Make a removable joint', '[Clamp ferrule](/electropolished-pipe-fittings/electropolished-clamp-ferrule/), [tri-clover clamp](/electropolished-pipe-fittings/electropolished-tri-clover-clamp/), [blind cap](/electropolished-pipe-fittings/electropolished-blind-cap/)', 'Ferrule, gasket and clamp must all be from the same standard'],
            ['Close a line permanently', '[End cap](/electropolished-pipe-fittings/electropolished-end-cap/)', 'Weld-on; orders as tube OD x wall'],
            ['Join to flanged equipment', '[Stub end](/electropolished-pipe-fittings/electropolished-stub-end/) with a lap-joint flange', 'Long or short pattern to suit the space and the flange'],
            ['Utility and instrument connections', '[Coupling](/electropolished-pipe-fittings/electropolished-coupling/), [union](/electropolished-pipe-fittings/electropolished-union/), [nipples](/electropolished-pipe-fittings/electropolished-hex-nipple/), [plugs](/electropolished-pipe-fittings/electropolished-hex-plug/), [olets](/electropolished-pipe-fittings/electropolished-olet/)', 'Threaded and socket-weld fittings: not for product-contact hygienic lines']
          ]
        }
      },
      {
        h2: 'Standards and Dimension Series for EP Fittings',
        paragraphs: [
          'The dimension standard decides whether a fitting lines up with the tube and the fittings next to it, so name it in the enquiry. Fittings from different series can share a nominal size and still differ in OD, wall or clamp face.'
        ],
        table: {
          caption: 'Standards that govern electropolished fittings and where each is specified',
          head: ['Standard', 'What it covers', 'Usually specified for'],
          rows: [
            ['ASME BPE', 'Hygienic tube fittings: dimensions, tolerances, weld tangents, clamp ferrules and SF surface finish designations', 'Pharmaceutical and bioprocess systems; [ASME BPE fittings](/electropolished-pipe-fittings/electropolished-bpe-fittings/)'],
            ['3-A Sanitary Standards', 'Hygienic design of dairy and food equipment and fittings', 'Dairy and food plants, especially to US practice'],
            ['DIN 11850 / DIN 11852', 'Hygienic tube (11850) and the matching fittings (11852) in metric sizes', 'European-designed food, beverage and pharma lines'],
            ['DIN 32676 / ISO 2852', 'Clamp connection dimensions for hygienic ferrules', 'Clamp joints on metric and ISO tube'],
            ['BS 4825', 'Stainless steel tubes and fittings for the food industry', 'UK-designed food and dairy plants'],
            ['ASME B16.9', 'Factory-made buttweld fittings for NPS pipe', 'EP process pipe to [ASTM A312](/astm-a312-electropolished-pipes/)'],
            ['ASME B16.11 / MSS SP-97', 'Forged socket-weld and threaded fittings; integrally reinforced branch outlets (olets)', 'Utilities, instrument and non-product connections']
          ]
        },
        subsections: [
          {
            h3: 'Tube Fittings and Pipe Fittings Are Not Interchangeable',
            paragraphs: [
              'A 1" ASME BPE tube fitting has a 25.4 mm OD; a 1" NPS buttweld fitting has a 33.4 mm OD whatever its schedule. Hygienic systems built from [ASTM A270 tube](/astm-a270-electropolished-tubes/) need tube fittings sized by OD and wall; process systems built from NPS pipe need ASME B16.9 fittings in the matching schedule. Mixing the two in one enquiry is the most common reason a quotation does not fit the line. The [EP pipe size chart](/resources/ep-pipe-size-chart/) lists both series side by side.'
            ]
          }
        ]
      },
      {
        h2: 'Surface Finish: SF1 or SF4 for the Fitting Bore',
        paragraphs: [
          'ASME BPE grades product-contact finishes by maximum Ra. SF1 is mechanically polished to 0.51 µm (20 µin) Ra maximum; SF4 is mechanically polished and then electropolished to 0.38 µm (15 µin) Ra maximum. SF4 is the usual specification for WFI, clean steam and critical bioprocess fittings; SF1 often satisfies ambient purified water and general food duty. Specify the fitting bore to the same designation as the tube, otherwise the fittings become the roughest part of the line. See the [ASME BPE surface finish chart](/blog/ra-value-ep-pipes-surface-finish/) for all six designations.',
          'Fittings are harder to finish evenly than straight tube: the inside radius of an elbow and the crotch of a tee see different current density during electropolishing. That is why each EP lot is checked with a stylus profilometer and visually examined, and the measured Ra values are reported with the certificate. If your specification fixes the measurement locations or number of readings on fittings, include it with the enquiry.'
        ]
      },
      {
        h2: 'Hygienic Design Rules That Decide Fitting Selection',
        bullets: [
          'Dead legs: ASME BPE expresses a dead leg as branch length over branch diameter (L/D) and recommends 2 or less for product-contact systems. Choose short-outlet tees and mount valves directly on the tee.',
          'Drainability: lines slope to drain points, horizontal size changes use eccentric reducers flat side down, and fittings are oriented so no pocket holds liquid after CIP.',
          'Orbital welding: hygienic fittings have straight weld tangents so the weld head can clamp each side of the joint; the fitting OD and wall must match the tube so the bore has no step. See [orbital weld fittings](/electropolished-pipe-fittings/electropolished-orbital-weld-fittings/).',
          'Sulphur match: ASME BPE limits 316L tube sulphur to 0.005 to 0.017 percent so weld penetration stays consistent between heats. Specify the same range for fittings that will be orbital welded to the tube.',
          'Clamp joints: the gasket must finish flush with the ferrule bore. An over-tightened clamp pushes the gasket into the bore; an under-tightened one leaves a crevice. Both hold product.'
        ]
      },
      {
        h2: 'Grades and Material Verification',
        paragraphs: [
          '[316L](/ss-316l-electropolished-pipes/) is the default grade for pharmaceutical fittings and for any chloride-bearing, salted, acidic or hot service. [304L](/ss-304l-electropolished-pipes/) is the economical choice for milk, most beverages and ambient utilities with low chlorides. 904L can be supplied electropolished where a higher alloy is required. Because 304L and 316L fittings look identical, every fitting is PMI-checked to confirm the molybdenum that 316L contains, and the result is recorded against the heat number on the EN 10204 3.1 certificate.'
        ]
      },
      {
        h2: 'Ordering Electropolished Pipe Fittings: Checklist',
        bullets: [
          'Fitting type and quantity for each size; for reducers and reducing tees, the large and small sizes.',
          'Dimension standard: ASME BPE, DIN 11852, 3-A, BS 4825, or ASME B16.9 / B16.11 for pipe and utility fittings.',
          'Tube OD and wall, or pipe NPS and schedule, for every end.',
          'Grade (304L or 316L) and, for orbital welding, the sulphur range.',
          'Bore finish designation (SF1 or SF4) and whether the OD is to be polished.',
          'End connections: weld tangent, clamp ferrule standard, or socket-weld and thread type.',
          'Documents: EN 10204 3.1 certificate traced to heat number, PMI record and measured Ra report for each electropolished lot. Dispatch and transit are confirmed in writing with each quotation.'
        ],
        cta: { label: 'Request an EP fittings quotation', href: '/contact-us/' }
      }
    ],
    faqs: [
      {
        q: 'What are electropolished pipe fittings?',
        a: 'Electropolished pipe fittings are stainless steel elbows, tees, reducers, ferrules, caps and connectors whose product-contact bore has been electropolished, usually to ASME BPE SF4 (Ra 0.38 µm maximum). They match the finish of electropolished tube so the whole hygienic line cleans, drains and resists corrosion as one surface.'
      },
      {
        q: 'Are ASME BPE and DIN 11852 fittings interchangeable?',
        a: 'No. ASME BPE fittings follow inch tube ODs such as 25.4 mm for 1", while DIN 11852 fittings follow the metric DIN 11850 tube series. Their ODs, walls and clamp faces differ, so a fitting must be ordered in the same series as the tube and the mating fittings.'
      },
      {
        q: 'Should EP fittings be SF1 or SF4?',
        a: 'Match the tube. SF4 (electropolished, Ra 0.38 µm maximum) is the usual choice for WFI, clean steam and bioprocess lines; SF1 (mechanically polished, Ra 0.51 µm maximum) often suffices for ambient purified water and general food duty. A fitting rougher than the tube becomes the hardest part of the line to clean.'
      },
      {
        q: 'Can threaded or socket-weld fittings be used on hygienic product lines?',
        a: 'They are not recommended. Threads and socket gaps leave crevices that hold product and cannot be reliably cleaned in place. Product-contact hygienic lines are orbital welded or joined with clamp ferrules; threaded and socket-weld EP fittings suit utilities, instrument and non-product connections.'
      },
      {
        q: 'What documents are supplied with electropolished fittings?',
        a: 'Each order is supported by an EN 10204 3.1 certificate traced to the heat number, a PMI record confirming the grade, and a measured internal Ra report for each electropolished lot. Ask in the enquiry if your specification needs particular Ra measurement locations or additional records.'
      }
    ]
  },
  // /flanges/ hub, written 8 Dec 2026 for "flanges manufacturers in mumbai" and "flange manufacturer near me";
  // forged-flange section added 9 Dec 2026 for "forged flanges manufacturer in mumbai / in india".
  flanges: {
    updated: '2026-12-26',
    sources: [
      'https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24',
      'https://store.astm.org/b0564-25.html',
      'https://store.astm.org/b0462-26.html',
      'https://www.wermac.org/flanges/list_material_specifications_astm_asme.html',
      'https://www.asme.org/getmedia/5cc627a0-d379-4186-89b4-4f552381a98f/b16-5_pipe-flanges-and-flanged-fittings-2020.pdf',
    ],
    sections: [
      {
        h2: 'What Makes a Flange a Forged Flange',
        paragraphs: [
          'A forged flange is machined from a forging: metal worked to shape by hammering or pressing rather than cut from a flat plate. On paper the difference is the material specification. A forged flange is certified to a forging specification such as ASTM A182 for stainless steel; a plate flange is cut from plate made to a plate specification such as ASTM A240.',
          'ASME B16.5 covers flanges made from forged or cast material, and allows plate only for blind flanges and certain reducing flanges. Apart from those reducing flanges, a B16.5 weld neck, slip-on, socket weld, threaded or lap joint flange cannot be cut from plate. Plate flanges belong to other standards, such as the EN 1092-1 Type 01 plate flange for welding, or are made to a drawing.',
        ],
        subsections: [
          {
            h3: 'How to Check That Your Flanges Are Forged',
            bullets: [
              'The EN 10204 3.1 certificate names a forging specification and grade, for example ASTM A182 F316L, not a plate specification such as ASTM A240.',
              'The heat number marked on each flange matches the heat number on the certificate.',
              'The certificate records the heat treatment the specification requires; for A182 austenitic stainless grades that is solution treatment and quenching.',
              'If your specification calls for PMI, a handheld analyser confirms the alloy. It shows the grade, not whether the flange was forged.',
            ],
          },
        ],
      },
      {
        h2: 'Flanges by Material',
        paragraphs: [
          'Sakshi Forge supplies forged flanges from Mumbai in stainless steel, duplex, nickel alloys, titanium and carbon steel. Each material below is listed with its forging specification and has its own page with the grade chemistry, the applications and the questions buyers ask; the grid above lists the other grades we supply.',
        ],
        table: {
          caption: 'Flange materials, their forging specifications and grades, and where to read more',
          head: ['Material', 'Forging specification and grades', 'Page'],
          rows: [
            ['Stainless steel', 'ASTM A182 F304, F304L, F316, F316L', '[Stainless steel flanges](/stainless-steel-flanges/)'],
            ['Heat-resisting stainless', 'ASTM A182, 310 family; order 310S as UNS S31008 (carbon 0.08% max)', '[SS 310S flanges](/flanges/ss-310s-flange/)'],
            ['Duplex 2205', 'ASTM A182 F51 (S31803), F60 (S32205)', '[Duplex 2205 flanges](/duplex-2205-f51-f60-flange/)'],
            ['Super duplex', 'ASTM A182 F53 (S32750), F55 (S32760)', '[Super duplex flanges](/duplex-2507-f53-f55-flange/)'],
            ['Nickel alloy 600', 'ASTM B564, UNS N06600', '[Inconel 600 flanges](/flanges/inconel-600-flange/)'],
            ['Nickel alloy 625', 'ASTM B564, UNS N06625', '[Inconel 625 flanges](/inconel-625-flanges/)'],
            ['Hastelloy', 'ASTM B564, for example B-3 (UNS N10675)', '[Hastelloy flanges](/hastelloy-flanges/), [Hastelloy B3 flanges](/flanges/hastelloy-b3-flange/)'],
            ['Alloy 20', 'ASTM A182 F20, UNS N08020 (older orders: ASTM B462)', '[Alloy 20 flanges](/flanges/alloy-20-flange/)'],
            ['Titanium', 'ASTM B381, for example F2 (UNS R50400)', '[Titanium grade 2 flanges](/flanges/titanium-grade-2-flange/)'],
            ['Carbon steel', 'ASTM A105', '[A105 flanges](/astm-a105-flanges/)'],
          ],
        },
      },
      {
        h2: 'Which Stainless and Duplex Flanges Have a Pressure Class?',
        paragraphs: [
          'A class such as 150 or 300 stands for a pressure only when ASME B16.5 lists the alloy. The standard sorts its alloys into material groups, and each group has its own pressure table. For an alloy in no group it gives the shape only, and your engineer sets the pressure. Check this before you copy a class from an old steel line.',
        ],
        table: {
          caption: 'Stainless, duplex and P11 flanges: forging standard and ASME B16.5 material group',
          head: ['Flange', 'Standard and grade', 'B16.5 group'],
          rows: [
            ['[P11 pipe flanges](/p11-flanges/)', 'ASTM A182 F11 Class 2', '1.9'],
            ['[304H](/flanges/ss-304h-flange/)', 'ASTM A182 F304H', '2.1'],
            ['[317 and 317L](/flanges/ss-317-flange/)', 'ASTM A182 F317, F317L', '2.2 and 2.3'],
            ['[347](/347-stainless-steel-flange/)', 'ASTM A182 F347', '2.5'],
            ['[347H](/347h-stainless-steel-flange/)', 'ASTM A182 F347H', '2.5'],
            ['[254 SMO (6Mo)](/flanges/254-smo-6mo-flange/)', 'ASTM A182 F44', '2.8'],
            ['[2205](/duplex-2205-f51-f60-flange/)', 'ASTM A182 F51 or F60', '2.8, as F51'],
            ['[2507](/duplex-2507-f53-f55-flange/)', 'ASTM A182 F53', '2.8'],
            ['[S32760](/flanges/super-duplex-s32760-flange/)', 'ASTM A182 F55', '2.8'],
            ['[309 and 309S](/flanges/ss-309s-flange/)', 'ASTM A240 309S plate; A182 lists only F309H', '2.9, for plate'],
            ['[904L](/904l-stainless-steel-flange/)', 'ASTM A182 F904L', '3.11, for bar and plate'],
            ['[316Ti](/316ti-stainless-steel-flange/)', 'ASTM A182 F316Ti', 'None'],
            ['[Duplex 2304](/flanges/duplex-2304-flange/)', 'ASTM A182 F68', 'None'],
            ['[Lean duplex 2101](/flanges/lean-duplex-2101-flange/)', 'ASTM A182 F69', 'None'],
            ['[17-4 PH](/17-4-ph-steel-flange/)', 'ASTM A705 Type 630', 'None'],
            ['[15-5 PH](/flanges/15-5-ph-flange/)', 'ASTM A705 Type XM-12', 'None'],
            ['[303](/flanges/ss-303-flange/)', 'Not allowed in ASTM A182', 'None'],
            ['[Hyper duplex S32707](/flanges/hyper-duplex-s32707-flange/)', 'Tube and pipe only; F53 is used instead', 'None'],
          ],
        },
        bullets: [
          'In a group: order by class, and read the pressure at your design temperature in the table of that group.',
          'In no group: compare a listed grade first, or a stub end in the alloy with a loose steel flange that keeps its own class. The page of each grade goes through its own case.',
        ],
      },
      {
        h2: 'Which Nickel Alloy and Titanium Flanges Have a Pressure Class?',
        table: {
          caption: 'Nickel alloy and titanium flanges: forging standard and ASME B16.5 material group',
          head: ['Flange', 'Standard and grade', 'B16.5 group'],
          rows: [
            ['[Alloy 20](/flanges/alloy-20-flange/)', 'ASTM A182 F20', '3.1, listed with ASTM B462'],
            ['[Nickel 200](/flanges/nickel-200-flange/)', 'ASTM B564 N02200', '3.2'],
            ['[Nickel 201](/flanges/nickel-201-flange/)', 'ISO 9725; not in ASTM B564', '3.3, for plate'],
            ['[Monel 400](/flanges/monel-400-flange/)', 'ASTM B564 N04400', '3.4'],
            ['[Hastelloy C-276](/flanges/hastelloy-c276-flange/)', 'ASTM B564 or B462 N10276', '3.8'],
            ['[Other Hastelloy grades](/hastelloy-flanges/)', 'ASTM B564 or B462 (B and C grades)', '3.7, 3.8 and 3.9'],
            ['[Inconel 625](/inconel-625-flanges/)', 'ASTM B564 N06625', '3.8'],
            ['[Incoloy 825](/flanges/incoloy-825-flange/)', 'ASTM B564 N08825', '3.8'],
            ['[Alloy 31](/flanges/alloy-31-flange/)', 'ASTM B564 or B462 N08031', '3.13'],
            ['[Incoloy 800H](/flanges/incoloy-800h-flange/)', 'ASTM B564 N08810', '3.15'],
            ['[Incoloy 800HT](/flanges/incoloy-800ht-flange/)', 'ASTM B564 N08811', '3.15, as N08810'],
            ['[Inconel 617](/flanges/inconel-617-flange/)', 'ASTM B564 N06617', 'None'],
            ['[Inconel 718](/flanges/inconel-718-flange/)', 'ASTM B637 N07718', 'None'],
            ['[Incoloy 925](/flanges/incoloy-925-flange/)', 'ASTM B637 N09925', 'None'],
            ['[Incoloy 901](/flanges/incoloy-901-flange/)', 'AMS 5660 or 5661', 'None'],
            ['[Monel K-500](/flanges/monel-k500-flange/)', 'ASTM B865', 'None'],
            ['[Inconel 601](/flanges/inconel-601-flange/)', 'ISO 9725; not in ASTM B564', 'None'],
            ['[Alloy 28](/flanges/alloy-28-flange/)', 'No ASTM forging standard', 'None'],
            ['Titanium [Grade 1](/flanges/titanium-grade-1-flange/), [Grade 2](/flanges/titanium-grade-2-flange/), [Grade 5](/flanges/titanium-grade-5-flange/), [Grade 7](/flanges/titanium-grade-7-flange/)', 'ASTM B381 F-1, F-2, F-5, F-7', 'None'],
          ],
        },
        bullets: [
          'The groups in both tables come from a published list of an edition before 2020, and ASME’s own contents pages for 2020 show the same group numbers. The current edition is B16.5-2025, so check the one your contract names.',
        ],
      },
      {
        h2: 'Flange Types',
        paragraphs: [
          'Every type below except the blind has a hub, the raised collar around the bore. The [flanges with hub](/stainless-steel-flanges-with-hub/) page gives the hub lengths in mm, so you can check a drawing or a delivery.',
        ],
        bullets: [
          '[Weld neck](/flanges/weld-neck-flanges/): butt-welded through a tapered hub, for high pressure and cycling temperature.',
          '[Slip-on](/flanges/slip-on-flanges/): slides over the pipe and is fillet-welded inside and out, for lower-pressure lines.',
          '[Socket weld](/flanges/socket-weld-flanges/): the pipe sits in a socket and takes one fillet weld, for small-bore lines.',
          '[Threaded](/flanges/threaded-flanges/): screwed on with an NPT thread, where welding is not allowed.',
          '[Lap joint](/flanges/lap-joint-flanges/): a loose ring over a welded stub end, for lines opened often.',
          '[Blind](/flanges/blind-flanges/): closes a line end or a test point.',
          '[Orifice](/flanges/orifice-flanges/): drilled with pressure taps and paired to hold an orifice plate for flow measurement.',
        ],
      },
      {
        h2: 'Standard, Pressure Class and Facing',
        paragraphs: [
          'ASME B16.5 covers flanges from NPS 1/2 to NPS 24 in Classes 150, 300, 400, 600, 900, 1500 and 2500; Class 2500 stops at NPS 12. Flanges above NPS 24 belong to [ASME B16.47](/asme-b16-47-flange-dimensions/), Series A or B. For B16.47, EN 1092-1 or a drawing, name it in your RFQ and we confirm in writing before we quote.',
          'The class is a rating designation, not a pressure. The allowable pressure comes from the B16.5 table for the material group and the design temperature, and falls as the temperature rises. Raised face (RF) suits most lines, flat face (FF) mates with flat-faced equipment, and ring type joint (RTJ) is for high pressure. Sizes in mm for Class 150 to 2500 are on the [flange dimension chart](/flange-dimension-chart/), and weights in kg on the [flange weight chart](/flange-weight-chart/).',
        ],
      },
      {
        h2: 'Checks and Documents on Every Order',
        bullets: [
          'EN 10204 3.1 certificate traced to the heat number marked on each flange.',
          'Chemical analysis from a NABL-accredited laboratory.',
          'Quality system certified to ISO 9001:2015.',
          'Delivery time confirmed in writing with each quotation.',
        ],
      },
      {
        h2: 'What to Send for a Flange Quotation',
        bullets: [
          'Type, NPS and class, for example weld neck, NPS 4, Class 300.',
          'Facing (RF, FF or RTJ) and, for weld neck and socket weld flanges, the pipe schedule.',
          'Material and grade, for example ASTM A182 F316L.',
          'Quantity per size, and any extra tests your specification names.',
        ],
        paragraphs: [
          'We send a written quotation within 30 minutes of a complete enquiry and confirm the delivery time in writing with it.',
        ],
        cta: {
          label: 'Request a flange quotation',
          href: '/contact-us/',
        },
      },
    ],
    faqs: [
      {
        q: 'Where can I buy forged flanges in Mumbai?',
        a: `Sakshi Forge supplies forged flanges from ${ADDRESS_LINE}, to buyers in Mumbai and across India. Send your list through the contact page; we send a written quotation within 30 minutes of a complete enquiry and confirm the delivery time in writing with it.`,
      },
      {
        q: 'Are your flanges forged?',
        a: 'Our flange pages list the forging specification for each material: ASTM A182 for stainless and duplex steel, ASTM B564 or B462 for most nickel alloys, ASTM B381 for titanium and ASTM A105 for carbon steel. Name the specification in your enquiry; the quotation confirms it in writing, and the EN 10204 3.1 certificate names it together with the heat number marked on each flange.',
      },
      {
        q: 'What is the difference between a forged flange and a plate flange?',
        a: 'A forged flange is machined from a forging certified to a forging specification such as ASTM A182. A plate flange is cut from plate made to a plate specification such as ASTM A240. ASME B16.5 allows plate only for blind flanges and certain reducing flanges, so its other flanges, such as weld neck and slip-on flanges, are made from forged or cast material.',
      },
      {
        q: 'Which flange materials do you supply?',
        a: 'Stainless steel (ASTM A182 F304, F304L, F316, F316L and other grades), duplex and super duplex (F51, F60, F53, F55), nickel alloys such as Inconel 625 and Hastelloy to ASTM B564, titanium, and A105 carbon steel.',
      },
      {
        q: 'Which flange standard do you work to?',
        a: 'ASME B16.5, NPS 1/2 to 24, Classes 150 to 2500. For ASME B16.47, EN 1092-1 or flanges made to a drawing, name the standard in your RFQ and we confirm in writing before we quote.',
      },
      {
        q: 'Is a Class 150 flange rated for 150 psi?',
        a: 'No. The class is a rating designation. ASME B16.5 gives the allowable pressure for each class, material group and temperature, and the rating falls as the temperature rises.',
      },
      {
        q: 'What documents come with the flanges?',
        a: 'An EN 10204 3.1 certificate traced to heat number, with chemical analysis from a NABL-accredited laboratory. Our quality system is certified to ISO 9001:2015.',
      },
    ],
  },
  'forged-fittings': {
    updated: '2026-12-31',
    sources: [
      'https://www.wermac.org/fittings/dim_thd_elbows.html',
      'https://www.wermac.org/fittings/dim_thd_couplings.html',
      'https://www.wermac.org/fittings/dim_sw_tee_cross.html',
      'https://www.asme.org/codes-standards/find-codes-standards/b16-11-forged-fittings-socket-welding-threaded',
      'https://webstore.ansi.org/standards/mss/msssp832025',
      'https://webstore.ansi.org/standards/mss/msssp952024',
    ],
    sections: [
      {
        h2: 'High Pressure Forged Steel Fittings: Why Small Bore Lines Use Them',
        paragraphs: [
          'Forged fittings are machined from forged stock rather than formed from pipe, so they carry a thick wall in a compact body. That is why small bore lines (instrument takeoffs, drains, vents, sample points and chemical injection) use them where butt weld fittings would be awkward to fit and inspect. They join the pipe in one of two ways: a socket that takes the pipe end and a fillet weld, or a taper pipe thread.',
          'Most of them are made to ASME B16.11, which sets the dimensions, the class designations and the marking. Unions, swage nipples, bull plugs and branch outlets sit in MSS standards instead, so each part on an order should name its own standard. A side-by-side of the two joining methods against butt welding is in [butt weld vs forged fittings](/blog/butt-weld-vs-forged-fittings-guide/).',
        ],
      },
      {
        h2: 'Pick the Class From the Pipe, Then the End',
        paragraphs: [
          'A B16.11 class is not a pressure in psi. It names the wall the fitting is built to match, and each class is only made with certain ends. Start from the pipe schedule in your line, read the class, then check that the end you want exists in that class.',
        ],
        table: {
          caption: 'B16.11 class, the ends it is made with, and the socket weld pipe wall it pairs with',
          head: ['Class', 'Ends made', 'Socket weld size limit', 'Socket weld pairs with'],
          rows: [
            ['2000', 'Threaded only', 'Not made in socket weld', '–'],
            ['3000', 'Socket weld and threaded', 'NPS 1/8 to 4', 'Sch 80 / 80S pipe'],
            ['6000', 'Socket weld and threaded', 'Up to NPS 2', 'Sch 160 pipe'],
            ['9000', 'Socket weld only', 'Up to NPS 2', 'XXS pipe'],
          ],
        },
      },
      {
        h2: 'Forged Steel Fitting Dimensions: Elbow, Tee and Coupling (mm)',
        paragraphs: [
          'These are the sizes a pipe layout needs first. Threaded elbows and tees share the same centre-to-end length in one class. A threaded coupling keeps its length when the class goes up and only gets thicker.',
        ],
        table: {
          caption: 'Main sizes of B16.11 forged fittings in mm, selected from Wermac\'s tables. Two figures in one cell are Class 3000 / Class 6000',
          compact: true,
          head: ['NPS', 'Threaded elbow or tee, centre to end', 'Threaded coupling, length', 'Threaded coupling, outside diameter', 'Socket weld tee, centre to socket bottom', 'Socket bore, min to max'],
          rows: [
            ['1/2', '33 / 38', '48', '28 / 38', '15.5 / 19.5', '21.70–21.95'],
            ['3/4', '38 / 44', '51', '35 / 44', '19.5 / 22.5', '27.05–27.30'],
            ['1', '44 / 51', '60', '44 / 57', '22 / 27', '33.80–34.05'],
            ['1-1/2', '60 / 64', '79', '64 / 76', '32 / 38', '48.65–48.90'],
            ['2', '64 / 83', '86', '76 / 92', '38 / 41', '61.10–61.35'],
            ['3', '95 / 106', '108', '108 / 127', '57.5 / –', '89.80–90.15'],
            ['4', '114 / 114', '121', '140 / 159', '66.5 / –', '115.45–115.80'],
          ],
        },
        bullets: [
          'Example at NPS 1: going from Class 3000 to 6000 makes a threaded elbow 7 mm longer from centre to end (44 to 51 mm). The coupling stays 60 mm long but grows from 44 to 57 mm across.',
          'If your order names an edition of ASME B16.11, the sizes in that edition decide. All sizes for one part are on its own page, for example the [90° elbow](/forged-fittings/90-degree-elbow/), [equal tee](/forged-fittings/equal-tee/) or [forged coupling](/forged-fittings/coupling/).',
        ],
      },
      {
        h2: 'Find the Fitting by the Job It Does',
        table: {
          caption: 'Forged fittings grouped by what they do in the line',
          head: ['Job in the line', 'Fittings'],
          rows: [
            ['Turn the flow', '[90° elbow](/forged-fittings/90-degree-elbow/), [45° elbow](/forged-fittings/45-degree-elbow/), [street elbow](/forged-fittings/street-elbow/), [180° return bend](/forged-fittings/180-degree-return-bend/)'],
            ['Split or branch', '[Equal tee](/forged-fittings/equal-tee/), [reducing tee](/forged-fittings/reducing-tee/), [cross](/forged-fittings/cross/)'],
            ['Join two pipes in line', '[Full coupling](/forged-fittings/full-coupling/), [reducing coupling](/forged-fittings/reducing-coupling/), [union](/forged-fittings/union/), [hex nipple](/forged-fittings/hex-nipple/)'],
            ['Take a branch off a run', '[Half coupling](/forged-fittings/half-coupling/), [weldolet](/forged-fittings/weldolet/), [sockolet](/forged-fittings/sockolet/), [threadolet](/forged-fittings/threadolet/)'],
            ['Change size', '[Hex bushing](/forged-fittings/hex-bushing/), [reducing bushing](/forged-fittings/reducing-bushing/), [concentric swage nipple](/forged-fittings/swage-nipple-concentric/)'],
            ['Close an end', '[Pipe cap](/forged-fittings/pipe-cap/), [hex plug](/forged-fittings/hex-plug/), [square head plug](/forged-fittings/square-head-plug/), [bull plug](/forged-fittings/bull-plug/)'],
          ],
        },
      },
      {
        h2: 'Where Are High Pressure Forged Fittings Used?',
        paragraphs: [
          'On small pipe, where a butt weld is hard to line up and to test. The line decides the end type and the grade:',
        ],
        table: {
          caption: 'Typical small-bore lines and what is ordered for them',
          head: ['Line', 'Fittings', 'What to check'],
          rows: [
            ['Steam drains, traps and vents', 'Elbow, tee, full coupling, cap', 'Socket weld; the class follows the pipe schedule'],
            ['Gauges, sample points, instrument take-offs', 'Half coupling, sockolet or threadolet, hex plug', 'Weld at the header, NPT thread at the instrument'],
            ['Chemical dosing', 'F316L elbow, tee, union', 'The gap inside a socket can hold liquid. If the liquid attacks in gaps, use butt weld fittings'],
            ['Lubricating oil, seal oil and hydraulic units', 'Elbow, tee, reducing coupling, union', 'Clean inside, ends capped for transport'],
            ['Compressed air, nitrogen and other dry gases', 'Threaded elbow, tee, bushing, plug', 'Threads suit lines without vibration or strong heating and cooling'],
            ['Hygienic product lines', 'No socket weld or threaded parts', 'Use [electropolished pipe fittings](/electropolished-pipe-fittings/) with butt weld or clamp ends'],
          ],
        },
      },
      {
        h2: 'Grades and Documents',
        paragraphs: [
          'Stainless forged fittings are made to ASTM A182 in F304, F304L, F316 and F316L. Match the fitting grade to the pipe: welded 316L lines take F316L. Each lot ships with an EN 10204 3.1 certificate traced to heat number, with chemistry from a NABL-accredited laboratory. Our quality system is certified to ISO 9001:2015. For any other grade, name it in the enquiry and we confirm in writing before quoting.',
        ],
      },
      {
        h2: 'What to Send for a Forged Fittings Quote',
        bullets: [
          'Fitting type and NPS; both sizes for reducing fittings and branch outlets (run × branch).',
          'End and class together, such as socket weld 3000 or threaded 6000.',
          'Pipe schedule for socket weld fittings, so the bore matches the pipe.',
          'Grade, and the standard for parts outside B16.11 (MSS SP-83 for unions, MSS SP-95 for swage nipples and bull plugs).',
          'Quantity per item and the delivery city.',
        ],
        paragraphs: [
          'Full class and standard detail is on the [ASME B16.11 forged fittings](/asme-b16-11-forged-fittings/) page.',
        ],
        cta: { label: 'Request a forged fittings quotation', href: '/contact-us/' },
      },
    ],
    faqs: [
      { q: 'What sizes do high pressure forged steel fittings come in?', a: 'ASME B16.11 covers NPS 1/8 to 4. Socket weld Class 6000 and 9000 stop at NPS 2. For larger pipe, use butt weld fittings to ASME B16.9.' },
      { q: 'What are high pressure forged steel fittings?', a: 'Small-bore forged fittings made to ASME B16.11 in socket weld Class 3000, 6000 and 9000 or threaded Class 2000, 3000 and 6000. The class matches each fitting to a pipe wall, so a Class 6000 socket weld fitting suits Sch 160 pipe and a Class 9000 one suits XXS.' },
      { q: 'Is a Class 3000 forged fitting rated for 3000 psi?', a: 'No. The class is a designation tied to the pipe wall the fitting matches. The allowable pressure comes from that pipe wall, the material and the design temperature under your piping code.' },
      { q: 'What makes a forged fitting suitable for high pressure?', a: 'It is machined from forged stock with a wall built to match a heavy pipe schedule. A Class 3000 socket weld fitting pairs with Sch 80 pipe, Class 6000 with Sch 160 and Class 9000 with XXS, so the fitting is rated as part of that pipe.' },
      { q: 'Which forged fittings classes exist for threaded ends?', a: 'Class 2000, 3000 and 6000. Class 9000 is made in socket weld only, and Class 2000 in threaded only.' },
      { q: 'Are unions and bull plugs B16.11 fittings?', a: 'No. Unions are covered by MSS SP-83, and swage nipples and bull plugs by MSS SP-95. Name that standard on the order for those parts.' },
      { q: 'Which grades do you supply forged fittings in?', a: 'ASTM A182 F304, F304L, F316 and F316L, with an EN 10204 3.1 certificate traced to heat number. For another grade, name it in the enquiry.' },
    ],
  },
};

Object.assign(CATEGORY_GUIDES, HUB_GUIDES);
