// Page-specific guides for the ten flange-type pages, merged into FITTING_GUIDES and rendered by ProductPage.
// Each page's FAQs live in its FAQs field in products.json so the FAQPage schema matches the page.
// Standards opened and checked 2026-11-28 on asme.org: B16.5 (scope, classes, plate for blinds), B16.36 (orifice
// flange coverage), B16.48 (line blanks), B16.9 (stub ends; MSS SP-43 for low-pressure corrosion-resistant fittings),
// B1.20.1 (NPT). Bores are pipe OD minus twice the wall from the pipe schedule chart (ASME B36.19M values).
// Batch 2026-12-25 (P11, 904L, 17-4 PH, 316Ti, 347, 347H, 2507, flanges with hub): ASTM A182-24, A335-24, A234-23a and A705-20 preview pages (iTeh),
// datasheets of Outokumpu, ATI, Alleima and Rolled Alloys, and Wermac's B16.5 group list and dimension tables, opened 2026-12-24 and 2026-12-25.
// /310-stainless-steel-flange/ now 301s to /flanges/ss-310s-flange/ (src/data/redirects.js).

const CTA = { label: 'Request a flange quotation', href: '/contact-us/' };

export const FLANGE_GUIDES = {
  'flanges/weld-neck-flanges': {
    updated: '2026-11-28',
    sections: [
      {
        h2: 'Why a Weld Neck Flange Has a Tapered Hub',
        paragraphs: [
          'A weld neck flange is joined to the pipe by a full-penetration butt weld at the end of a long tapered hub. The taper carries bending and thermal stress gradually from the flange ring into the pipe wall, which is why this type is the usual choice for high pressure, high or cycling temperature and lines that see vibration. Hub lengths for NPS 1 to 8 are in the table on the [flanges with hub](/stainless-steel-flanges-with-hub/) page.',
          'Because the joint is a butt weld, it can be examined by radiography or ultrasonic testing like any other pipe weld. A slip-on or socket-weld flange is attached with fillet welds, which are checked on the surface only.',
        ],
      },
      {
        h2: 'Weld Neck Bore by Pipe Schedule (mm)',
        paragraphs: [
          'The bore of a weld neck flange is machined to the inside diameter of the pipe it meets, so the flow sees no step at the weld. That makes the pipe schedule part of the flange order: an NPS 4 flange bored for Sch 10S has a bore about 6 mm larger than one bored for Sch 40S.',
        ],
        table: {
          caption: 'Pipe OD and the matching weld neck bore for stainless schedules 10S, 40S and 80S (mm)',
          head: ['NPS', 'Pipe OD', 'Bore, Sch 10S', 'Bore, Sch 40S', 'Bore, Sch 80S'],
          rows: [
            ['2', '60.33', '54.79', '52.51', '49.25'],
            ['2-1/2', '73.03', '66.93', '62.71', '59.01'],
            ['3', '88.90', '82.80', '77.92', '73.66'],
            ['4', '114.30', '108.20', '102.26', '97.18'],
            ['6', '168.28', '161.48', '154.06', '146.34'],
            ['8', '219.08', '211.56', '202.72', '193.68'],
            ['10', '273.05', '264.67', '254.51', '247.65'],
            ['12', '323.85', '314.71', '304.79', '298.45'],
          ],
        },
      },
      {
        h2: 'Reading the Bore Table',
        paragraphs: [
          'Each bore is the pipe outside diameter minus twice the wall from the [pipe schedule chart](/pipe-schedule-chart/). A small mismatch can be taken up by tapering the thicker side before welding, but a flange bored for the wrong schedule leaves a ledge that traps product and spoils drainage.',
          'Outside diameter, bolt circle and holes do not depend on the bore; they come from ASME B16.5 for the class. The [flange dimension chart](/flange-dimension-chart/) has them for Class 150 to 2500, with the hub lengths, and the [weld neck flange weight chart](/flange-weight-chart/#weld-neck) has the weights.',
        ],
      },
      {
        h2: 'Weld Neck Flange RFQ Checklist',
        bullets: [
          'NPS, pressure class and the pipe schedule the bore must match, for example NPS 4 Class 300 bored Sch 40S.',
          'Facing: raised face (RF) or ring-type joint (RTJ), and any face-finish requirement.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L.',
          'Quantity per size, and the EN 10204 3.1 certificate traced to heat number with PMI on every piece.',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/slip-on-flanges': {
    updated: '2026-11-28',
    sections: [
      {
        h2: 'How a Slip-On Flange Is Fitted',
        paragraphs: [
          'A slip-on flange slides over the outside of the pipe and is held by two fillet welds: one around the back of the hub and one inside the bore. The pipe end is stopped short of the flange face so that the inner weld stays clear of the gasket seating surface.',
          'Sliding the flange along the pipe makes final alignment easy, and the flange needs no hub taper, so it is lighter and quicker to fit than a [weld neck flange](/flanges/weld-neck-flanges/). The trade-off is that two fillet welds are less able to resist fatigue than one butt weld, and they can only be inspected on the surface. The hub is also short: 33.6 mm through the hub at NPS 4 Class 150, against 76.6 mm for a weld neck ([hub lengths compared](/stainless-steel-flanges-with-hub/)).',
        ],
      },
      {
        h2: 'What Each Flange Type Needs to Fit the Pipe',
        paragraphs: [
          'A slip-on flange is the one type whose bore does not depend on the pipe schedule; it only has to pass over the pipe OD. The table shows what else must be stated for each sibling type.',
        ],
        table: {
          caption: 'Pipe-side detail to state on the order, by flange type',
          head: ['Flange type', 'How it joins the pipe', 'State on the order'],
          rows: [
            ['Slip-on', 'Two fillet welds, pipe inside the bore', 'NPS and class; bore fits the pipe OD'],
            ['Weld neck', 'Butt weld at the hub end', 'Pipe schedule, so the bore matches the pipe ID'],
            ['Socket weld', 'Pipe in a socket, one fillet weld', 'Pipe schedule for the bore beyond the socket'],
            ['Threaded', 'Taper pipe thread, no weld', 'Thread form, NPT to ASME B1.20.1'],
            ['Lap joint', 'Loose; the stub end is welded', 'Stub end type and schedule'],
          ],
        },
      },
      {
        h2: 'Where Slip-On Flanges Are and Are Not Used',
        paragraphs: [
          'Slip-on flanges are common on cooling water, utility and low-pressure process lines, and wherever field fit-up is easier with a flange that can be slid into position. Many project piping specifications restrict them in cyclic, high-temperature or toxic service and call for weld neck flanges instead, so check the line class before ordering.',
        ],
      },
      {
        h2: 'Slip-On Flange RFQ Checklist',
        bullets: [
          'NPS, ASME B16.5 class and facing (raised face or flat face).',
          'Pipe OD if the pipe is not to the standard NPS series.',
          'Grade: ASTM A182 F304, F304L, F316 or F316L, matched to the pipe.',
          'Quantity, and whether a 3.1 certificate traced to heat number is needed for each heat.',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/blind-flanges': {
    updated: '2026-11-28',
    sections: [
      {
        h2: 'What a Blind Flange Does',
        paragraphs: [
          'A blind flange is a solid disc drilled to the same bolt pattern as the pipe flange it closes. It seals the end of a line, a spare vessel nozzle or a branch left for a future tie-in, and it is the usual closure for a hydrostatic test section.',
          'With no bore, a blind carries line pressure across its whole face and bends like a loaded plate. It is solid all the way through, so its weight climbs quickly with size.',
        ],
      },
      {
        h2: 'Forged or Plate: Material Forms ASME B16.5 Allows',
        paragraphs: [
          'ASME B16.5 limits flanges to cast or forged material, with one exception: blind flanges, and certain reducing flanges, may also be made from plate. The two routes use different ASTM material specifications, so the specification on the order decides which one is supplied. For [Nickel 201](/flanges/nickel-201-flange/) and [Inconel 601](/flanges/inconel-601-flange/) plate is often the simpler way to a blind, because ASTM B564 lists neither of them as a forging.',
        ],
        table: {
          caption: 'Stainless blind flange material forms and their ASTM specifications',
          head: ['Material form', 'ASTM specification', 'Grades in this range', 'Note'],
          rows: [
            ['Forged', 'A182', 'F304, F304L, F316, F316L', 'The default for B16.5 flanges'],
            ['Plate', 'A240', '304, 304L, 316, 316L', 'Allowed by B16.5 for blinds; state it if accepted'],
          ],
        },
      },
      {
        h2: 'Before You Order a Blind',
        bullets: [
          'Match the class of the mating flange exactly. A Class 150 and a Class 300 blind of the same NPS have different bolt circles; see the [flange dimension chart](/flange-dimension-chart/).',
          'Plan the lifting. A blind has no bore, so large ones are heavy: a 24 inch Class 150 blind in carbon steel weighs about 185 kg. See the [blind flange weight chart](/flange-weight-chart/#blind).',
          'Match the facing too: a raised-face blind against a flat-face cast-iron or lined nozzle can crack the mating flange when the bolts are tightened.',
          'For a temporary closure that will be swapped often, compare a [spectacle blind](/flanges/spectacle-blind-flanges/), which stays in the line.',
        ],
      },
      {
        h2: 'Blind Flange RFQ Checklist',
        bullets: [
          'NPS, class and facing of the flange being closed.',
          'Material form: forged A182, or plate A240 if your specification allows it.',
          'Grade and quantity per size.',
          'Documents: EN 10204 3.1 certificate traced to heat number, PMI on every piece.',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/socket-weld-flanges': {
    updated: '2026-11-28',
    sections: [
      {
        h2: 'Socket Weld Flanges for Small-Bore Lines',
        paragraphs: [
          'A socket weld flange has a counterbore that the pipe end sits in, and it is attached with a single fillet weld around the outside of the hub. It is used on small-bore lines where a butt weld would be hard to make and inspect, such as instrument, sample, drain and chemical-dosing lines.',
          'Before the fillet is laid, the pipe is backed off from the bottom of the socket to leave a small expansion gap; ASME B31.3 shows about 1.5 mm. Butting the pipe hard against the shoulder lets the weld crack as it cools and heats in service.',
        ],
      },
      {
        h2: 'Pipe OD and Bore at the Socket, NPS 1/2 to 3 (mm)',
        paragraphs: [
          'The socket accepts the pipe OD, but the bore beyond it is sized to the pipe ID, so the schedule still has to be stated. A flange bored for Sch 80S on a Sch 40S pipe leaves a step of roughly 1 to 2 mm all round.',
        ],
        table: {
          caption: 'Pipe outside diameter and the matching bore beyond the socket, Sch 40S and Sch 80S (mm)',
          head: ['NPS', 'Pipe OD (socket fit)', 'Bore for Sch 40S', 'Bore for Sch 80S'],
          rows: [
            ['1/2', '21.34', '15.80', '13.88'],
            ['3/4', '26.67', '20.93', '18.85'],
            ['1', '33.40', '26.64', '24.30'],
            ['1-1/4', '42.16', '35.04', '32.46'],
            ['1-1/2', '48.26', '40.90', '38.10'],
            ['2', '60.33', '52.51', '49.25'],
            ['2-1/2', '73.03', '62.71', '59.01'],
            ['3', '88.90', '77.92', '73.66'],
          ],
        },
      },
      {
        h2: 'The Crevice at the Socket Bottom',
        paragraphs: [
          'The expansion gap stays inside the finished joint as a crevice between pipe end and socket. In clean utility service that does not matter; in chloride-bearing water or where the line must be cleaned to a hygienic standard, the crevice can hold liquid and corrode, and a butt-welded joint is the better choice.',
        ],
      },
      {
        h2: 'Socket Weld Flange RFQ Checklist',
        bullets: [
          'NPS, ASME B16.5 class and facing.',
          'Pipe schedule, so the bore beyond the socket matches the pipe ID.',
          'Grade: ASTM A182 F304L or F316L are the usual low-carbon choices for welded joints.',
          'Quantity and the 3.1 certificate requirement.',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/threaded-flanges': {
    updated: '2026-12-14',
    sections: [
      {
        h2: 'When a Threaded Flange Is the Right Joint',
        paragraphs: [
          'A threaded flange screws onto a pipe with a taper pipe thread, so it can be fitted without welding. It suits areas where hot work needs a permit or is not allowed, small utility lines, and connections that may be dismantled later.',
          'Thread engagement is a weaker joint than a weld and can leak under vibration or thermal cycling. Piping codes limit threaded joints in cyclic and some hazardous services; where a threaded flange is allowed in such a line, it is often seal-welded after make-up.',
        ],
      },
      {
        h2: 'NPT Threads per Inch by Size (ASME B1.20.1)',
        paragraphs: [
          'Threaded flanges to ASME B16.5 are tapped with an NPT thread to ASME B1.20.1. The thread pitch changes with size, which is the first thing to check if a pipe will not start in a flange.',
        ],
        table: {
          caption: 'NPT thread pitch and pipe outside diameter by nominal size',
          head: ['NPS', 'Threads per inch (NPT)', 'Pipe OD (mm)'],
          rows: [
            ['1/2', '14', '21.34'],
            ['3/4', '14', '26.67'],
            ['1', '11.5', '33.40'],
            ['1-1/4', '11.5', '42.16'],
            ['1-1/2', '11.5', '48.26'],
            ['2', '11.5', '60.33'],
            ['2-1/2', '8', '73.03'],
            ['3', '8', '88.90'],
            ['4', '8', '114.30'],
          ],
        },
      },
      {
        h2: 'Making Up a Stainless Threaded Joint',
        bullets: [
          'Threading removes wall, so a thin stainless schedule such as 10S is not normally threaded; Sch 40S or 80S pipe is used under threaded flanges.',
          'Stainless threads can gall when tightened dry. Use a thread sealant or anti-seize compound that is approved for stainless steel and for the fluid.',
          'A BSP taper thread (ISO 7-1) has a different thread angle and will not seal in an NPT flange; state the thread form on every order.',
        ],
      },
      {
        h2: 'Threaded Flange RFQ Checklist',
        bullets: [
          'NPS, ASME B16.5 class and facing.',
          'Thread form: NPT to ASME B1.20.1 unless otherwise stated.',
          'Grade: ASTM A182 F304 or F316 to suit the pipe.',
          'Quantity and certificate requirement.',
        ],
        paragraphs: [
          'Related: [socket weld flanges](/flanges/socket-weld-flanges/), [slip-on flanges](/flanges/slip-on-flanges/) and [weld neck flanges](/flanges/weld-neck-flanges/). For flange sizes see the [flange dimension chart](/flange-dimension-chart/).',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/lap-joint-flanges': {
    updated: '2026-11-28',
    sections: [
      {
        h2: 'A Two-Part Joint: Stub End and Loose Flange',
        paragraphs: [
          'A lap joint flange is never welded. It slides over a stub end, a short pipe piece with a flared lap that is butt-welded to the line, and it clamps the lap against the gasket when the bolts are tightened. The flange can turn on the pipe, so bolt holes line up with a pump or vessel nozzle without rotating the pipework.',
          'Only the stub end is wetted. On a stainless line, specifiers sometimes choose a different material for the backing flange than for the stub end; state the material of each part separately on the enquiry. For costly alloys we worked out both designs in kilograms: see [titanium Grade 2 flanges](/flanges/titanium-grade-2-flange/) and [alloy 28 flanges](/flanges/alloy-28-flange/). The softest stub ends are in [titanium Grade 1](/flanges/titanium-grade-1-flange/).',
        ],
      },
      {
        h2: 'Parts of a Lap Joint and the Standard for Each',
        paragraphs: [
          'Stub ends come in two lengths. Long ones are made to ASME B16.9, which points to MSS SP-43 for low-pressure, corrosion-resistant butt-welding fittings; short stub ends are made to SP-43. The flange itself is to ASME B16.5.',
        ],
        table: {
          caption: 'Lap joint assembly: what each part is, whether it touches the fluid and its standard',
          head: ['Part', 'Wetted?', 'Standard', 'Specify'],
          rows: [
            ['Long stub end', 'Yes', 'ASME B16.9', 'NPS, schedule, grade'],
            ['Short stub end', 'Yes', 'MSS SP-43', 'NPS, schedule, grade'],
            ['Lap joint flange', 'No', 'ASME B16.5', 'NPS, class, material'],
            ['Gasket', 'Yes, at the lap face', 'To the line specification', 'Bore matched to the stub end'],
          ],
        },
      },
      {
        h2: 'Where Lap Joints Help',
        bullets: [
          'Lines that are taken apart often for inspection or cleaning, since the flange can be rotated and reused.',
          'Equipment connections where bolt-hole orientation is not known until installation.',
          'Long stub ends leave room to cut and re-weld later; short ones save length on compact skids. The EP versions are on the [long stub end](/electropolished-pipe-fittings/electropolished-long-stub-end/) and [short stub end](/electropolished-pipe-fittings/electropolished-short-stub-end/) pages.',
        ],
      },
      {
        h2: 'Lap Joint Flange RFQ Checklist',
        bullets: [
          'NPS and ASME B16.5 class of the flange.',
          'Stub end: long (B16.9) or short (MSS SP-43), pipe schedule and grade.',
          'Material of the backing flange if it differs from the stub end.',
          'Quantity of flanges and of stub ends, and the certificate requirement for each.',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/orifice-flanges': {
    updated: '2026-11-28',
    sections: [
      {
        h2: 'What an Orifice Flange Pair Is For',
        paragraphs: [
          'Orifice flanges are supplied in pairs and hold an orifice plate between them to measure flow by differential pressure. Each flange has radial tapped holes through the ring for the pressure connections, so the pressure is taken right at the faces of the plate. Jackscrews are usually fitted so that the pair can be pushed apart to inspect or change the plate.',
        ],
      },
      {
        h2: 'Types and Classes Covered by ASME B16.36',
        paragraphs: [
          'ASME B16.36 covers flanges similar to those in B16.5 but with orifice pressure-differential connections. Its coverage is limited to the types and classes below.',
        ],
        table: {
          caption: 'ASME B16.36 orifice flange coverage by type and pressure class',
          head: ['Flange type', 'Classes covered'],
          rows: [
            ['Welding neck', '300, 400, 600, 900, 1500, 2500'],
            ['Slip-on', '300'],
            ['Threaded', '300'],
          ],
        },
      },
      {
        h2: 'Reading the Coverage',
        paragraphs: [
          'There is no Class 150 orifice flange in B16.36. Since an orifice pair is welded to the pipe on both sides and bolts only to itself, Class 300 orifice flanges are commonly used in Class 150 lines; the piping designer confirms this for each meter run.',
          'Welding neck is the only type covered above Class 300, and it is the usual choice because its bore matches the pipe and no pipe end or fillet weld sits close to the plate.',
        ],
      },
      {
        h2: 'Orifice Flange RFQ Checklist',
        bullets: [
          'NPS, B16.36 class and type (welding neck, slip-on or threaded).',
          'Pipe schedule for the bore of welding neck flanges.',
          'Facing (raised face or ring-type joint) and whether jackscrews are required.',
          'Grade, number of pairs, and the 3.1 certificate requirement.',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/long-weld-neck-flanges': {
    updated: '2026-11-28',
    sections: [
      {
        h2: 'A Weld Neck With a Barrel Instead of a Hub',
        paragraphs: [
          'A long weld neck (LWN) flange replaces the short tapered hub of a standard weld neck with a long, straight barrel. The barrel acts as the nozzle neck, so the flange can be welded straight into the shell of a vessel, column or heat exchanger without a separate nozzle pipe.',
          'The flange end takes its bolting from ASME B16.5 for the class, so it mates with a standard flange. The barrel length and bore are not fixed by that table; they come from the equipment drawing or nozzle data sheet.',
        ],
      },
      {
        h2: 'Nozzle Data to Send for a Long Weld Neck',
        table: {
          caption: 'Long weld neck flange: data the quotation needs and why',
          head: ['Item', 'Why it is needed'],
          rows: [
            ['NPS and class', 'Sets the flange OD, thickness and bolt pattern'],
            ['Overall length', 'Barrel length from face to weld end, from the nozzle drawing'],
            ['Bore', 'Decides the barrel wall, which the vessel designer has checked for pressure'],
            ['Barrel style', 'As named on the drawing, for example heavy barrel or equal barrel'],
            ['Facing', 'Raised face or ring-type joint, to match the mating flange'],
            ['Grade', 'ASTM A182 F304, F304L, F316 or F316L, to match the shell'],
          ],
        },
      },
      {
        h2: 'Common Uses',
        bullets: [
          'Nozzles on pressure vessels, distillation columns and reactors.',
          'Heat exchanger channel nozzles, where the barrel takes the place of a pipe and weld neck flange.',
        ],
      },
      {
        h2: 'Long Weld Neck RFQ Checklist',
        bullets: [
          'The nozzle drawing or data sheet, with every dimension in the table above.',
          'Number of pieces per size and length.',
          'EN 10204 3.1 certificate traced to heat number and PMI on every piece; any extra inspection your vessel code requires.',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/spectacle-blind-flanges': {
    updated: '2026-11-28',
    sections: [
      {
        h2: 'How a Spectacle Blind Shows the Line State',
        paragraphs: [
          'A spectacle blind, also called a figure-8 blank, is a solid disc and a ring joined by a web. It sits permanently between two flanges. Turned to the solid side, it isolates the line positively; turned to the ring side, it lets flow pass while the gap between the flanges stays the same, so the piping does not need re-spooling.',
          'Whichever half is not in the line hangs outside the flanges, so anyone on the plant floor can see at a glance whether the line is open or blinded. That is why spectacle blinds are used for isolation during maintenance and at battery limits.',
        ],
      },
      {
        h2: 'Scope of ASME B16.48 Line Blanks',
        table: {
          caption: 'What ASME B16.48 covers for operational line blanks',
          head: ['Item', 'ASME B16.48 coverage'],
          rows: [
            ['Sizes', 'NPS 1/2 through NPS 24'],
            ['Pressure classes', '150, 300, 600, 900, 1500 and 2500'],
            ['Installation', 'Between ASME B16.5 flanges'],
            ['Requirements', 'Pressure-temperature ratings, materials, dimensions, tolerances, marking and testing'],
          ],
        },
      },
      {
        h2: 'Points to Check',
        bullets: [
          'Class 400 is not in the B16.48 list, so a Class 400 line needs its blank specified separately.',
          'The blank thickness adds to the gap between the flanges; allow for it, and for two gaskets, on the isometric.',
          'At larger sizes a figure-8 becomes heavy to swing; [paddle blanks and spacers](/flanges/paddle-blind-spacer-flanges/) are the alternative.',
        ],
      },
      {
        h2: 'Spectacle Blind RFQ Checklist',
        bullets: [
          'NPS and B16.48 class of the flanges it sits between.',
          'Facing: raised face or ring-type joint, to match the flanges.',
          'Grade, quantity, and the 3.1 certificate requirement.',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/paddle-blind-spacer-flanges': {
    updated: '2026-11-28',
    sections: [
      {
        h2: 'Paddle Blank and Paddle Spacer: Two Pieces Instead of One',
        paragraphs: [
          'A paddle blank is a solid plate with a handle; a paddle spacer is a ring of the same thickness with a handle. They are used as a pair in place of a figure-8: the blank isolates the line, and the spacer goes in when the line is returned to service, keeping the flange gap the same.',
          'Splitting the figure-8 into two pieces matters at larger sizes, where a one-piece spectacle blind is heavy to swing and needs space around the flanges. Each paddle is lifted out and set aside on its own.',
        ],
      },
      {
        h2: 'Comparing the Three Line Blank Types',
        table: {
          caption: 'Figure-8 blank, paddle blank and paddle spacer compared',
          head: ['Type', 'Shape', 'Line state', 'Visible status'],
          rows: [
            ['Figure-8 (spectacle) blank', 'Disc and ring joined by a web', 'Open or closed by turning it', 'The unused half shows outside the flanges'],
            ['Paddle blank', 'Solid plate with a handle', 'Closed', 'Solid handle; often marked or tagged'],
            ['Paddle spacer', 'Ring with a handle', 'Open', 'Handle often has a hole or notch to tell it from the blank'],
          ],
        },
      },
      {
        h2: 'Standard and Practice',
        paragraphs: [
          'ASME B16.48 covers paddle blanks and spacers as well as figure-8 blanks, for NPS 1/2 through 24 between ASME B16.5 flanges in Classes 150 to 2500 (Class 400 is not listed). Full coverage is set out on the [spectacle blind](/flanges/spectacle-blind-flanges/) page, and the outside diameter, bore and thickness of the spacer by size on the [spacer ring](/forged-fittings/spacer-ring/) page.',
        ],
      },
      {
        h2: 'Paddle Blank and Spacer RFQ Checklist',
        bullets: [
          'NPS and class of the flanges, and whether you need blanks, spacers or matched pairs.',
          'Facing to match the flanges, and the handle marking your plant uses.',
          'Grade, quantity, and EN 10204 3.1 certificate traced to heat number.',
        ],
        cta: CTA,
      },
    ],
  },
  // Target of the retired "ss flanges buyers guide", "A182 flange grades" and "flanges for oil and gas" URLs (4 Dec 2026).
  'stainless-steel-flanges': {
    updated: '2026-12-09',
    sections: [
      {
        h2: 'Choosing a Stainless Flange in Three Decisions',
        paragraphs: [
          'Most stainless flange enquiries come down to three choices made in order: the type, which sets how the flange joins the pipe; the pressure class, which sets its thickness and bolting; and the grade, which must suit the fluid and match the pipe. Get those three right and the rest of the order (facing, bore, documents) follows from the piping specification.',
          'Sakshi Forge, Mumbai, supplies stainless flanges to ASME B16.5 in ASTM A182 F304, F304L, F316 and F316L. If your line needs any other grade, name it in the enquiry and we confirm in writing before we quote.',
        ],
      },
      {
        h2: 'Flange Type by Service',
        paragraphs: [
          'Each type below has its own page with a table only that type needs, such as the bore by schedule for weld necks or the thread data for threaded flanges.',
        ],
        table: {
          caption: 'Which stainless flange type fits which duty, and where to read more',
          head: ['Type', 'Joined to the pipe by', 'Typical duty', 'Page'],
          rows: [
            ['Weld neck', 'Butt weld at the end of a tapered hub', 'High pressure, cycling temperature, joints that are radiographed', '[Weld neck flanges](/flanges/weld-neck-flanges/)'],
            ['Slip-on', 'Two fillet welds, inside and outside', 'Low-pressure utility and water lines where fit-up speed matters', '[Slip-on flanges](/flanges/slip-on-flanges/)'],
            ['Socket weld', 'One fillet weld; pipe sits in a socket', 'Small-bore instrument, drain and dosing lines, up to NPS 3', '[Socket weld flanges](/flanges/socket-weld-flanges/)'],
            ['Threaded', 'NPT taper thread, no welding', 'Areas where hot work is not allowed', '[Threaded flanges](/flanges/threaded-flanges/)'],
            ['Lap joint', 'Loose ring over a welded stub end', 'Lines opened often; only the stub end needs the costly grade', '[Lap joint flanges](/flanges/lap-joint-flanges/)'],
            ['Blind', 'Bolted over an open flange; no bore', 'Line ends, test points, future tie-ins', '[Blind flanges](/flanges/blind-flanges/)'],
          ],
        },
      },
      {
        h2: 'ASTM A182 Grades for Stainless Steel Forged Flanges',
        paragraphs: [
          'Stainless steel forged flanges are bought to ASTM A182, which prefixes each grade with F for forged. The carbon limit is what separates each pair: the L grade caps carbon at 0.030%, so the zone beside a weld does not lose chromium to carbide and turn prone to intergranular attack. Molybdenum, present only in the 316 family, is what lifts resistance to pitting in chloride.',
        ],
        table: {
          caption: 'The four A182 stainless flange grades we supply, with UNS and EN numbers',
          head: ['A182 grade', 'UNS', 'EN number', 'Carbon, max', 'Molybdenum', 'Pick it when'],
          rows: [
            ['F304', 'S30400', '1.4301', '0.08%', 'None', 'Bolted, non-welded duty in clean water or mild chemicals'],
            ['F304L', 'S30403', '1.4307', '0.030%', 'None', 'The flange is welded to 304L pipe'],
            ['F316', 'S31600', '1.4401', '0.08%', '2.00–3.00%', 'Chlorides or acids are present and the flange is not welded'],
            ['F316L', 'S31603', '1.4404', '0.030%', '2.00–3.00%', 'Welded lines in chemical, pharma utility or coastal service'],
          ],
        },
        subsections: [
          {
            h3: 'Match the Flange to the Pipe',
            paragraphs: [
              'A weld between F316L and 304L pipe is possible but leaves the joint only as good as the weaker side. Order the flange in the same grade family as the pipe, and use dual-certified material (for example F316/F316L) when one stock must cover both. Our guide to [PREN and corrosion resistance](/blog/pren-corrosion-resistance-stainless-grades/) shows how the grades rank against pitting.',
              'Grades beyond these four have their own pages: [316Ti](/316ti-stainless-steel-flange/), [317 and 317L](/flanges/ss-317-flange/), [347](/347-stainless-steel-flange/), [347H](/347h-stainless-steel-flange/), [904L](/904l-stainless-steel-flange/) and [17-4 PH](/17-4-ph-steel-flange/), and also [304H](/flanges/ss-304h-flange/), [309 and 309S](/flanges/ss-309s-flange/), [254 SMO](/flanges/254-smo-6mo-flange/) and [15-5 PH](/flanges/15-5-ph-flange/). Each page says whether ASME B16.5 gives the grade a pressure class. If a drawing says 303, read [why 303 is not a pipe flange steel](/flanges/ss-303-flange/) first.',
            ],
          },
        ],
      },
      {
        h2: 'Stainless Flanges in Oil and Gas Service',
        paragraphs: [
          'Carbon steel to ASTM A105 is the usual flange material on hydrocarbon lines. Stainless flanges appear where the fluid or the setting would corrode carbon steel: chemical injection and dosing lines, instrument and sampling tubing, produced-water and utility systems offshore, and plant areas in salt air.',
          'Three points decide whether a stainless flange is right for such a line:',
        ],
        bullets: [
          'Sour service. If the fluid contains hydrogen sulphide, the purchase order should name NACE MR0175 / ISO 15156. Send that requirement with the enquiry so it is confirmed before quoting.',
          'Facing. Higher classes on oil and gas lines often use ring-type joint (RTJ) faces in place of raised face. State the facing and the gasket type with the class.',
          'Size. ASME B16.5 stops at NPS 24. Larger flanges belong to [ASME B16.47](/asme-b16-47-flange-dimensions/), which has two series with different sizes, so the series must be named.',
        ],
      },
      {
        h2: 'Before You Send the Enquiry',
        bullets: [
          'Type and facing, for example weld neck RF or blind RTJ.',
          'NPS and pressure class under ASME B16.5; for a weld neck, the pipe schedule the bore must match.',
          'A182 grade: F304, F304L, F316 or F316L, or the other grade your specification names.',
          'Any service requirement such as NACE MR0175 / ISO 15156.',
          'Quantity per size. Every lot comes with an EN 10204 3.1 certificate traced to heat number and a PMI check on every piece.',
        ],
        paragraphs: [
          'This is what we need to quote without coming back to you. For the reasoning behind each choice, read our [industrial flanges guide](/blog/industrial-flanges-guide-types-faces-classes/) and the [ASME B16.5 vs EN 1092-1 vs JIS B2220 comparison](/blog/asme-b16-5-vs-en-1092-1-vs-jis-b2220-flanges/). Bolt circles and outside diameters for Class 150 to 2500 are on the [flange dimension chart](/flange-dimension-chart/).',
        ],
        cta: CTA,
      },
    ],
  },
  // Product pages rewritten 8 Dec 2026 for "ss flange manufacturer in mumbai", "duplex flange manufacturer" and "ss 310s flange supplier".
  'stainless-steel-flange': {
    updated: '2026-12-09',
    sources: [
      'https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24',
    ],
    sections: [
      {
        h2: '304, 304L, 316 or 316L: Choosing the Flange Grade',
        paragraphs: [
          'Order the flange in the grade of the pipe it is welded or bolted to, then check two things: chlorides and welding. The 2 to 3% molybdenum in 316 and 316L resists chloride pitting; the 0.030% carbon limit of the L grades protects the weld zone.',
          'The table gives the ASTM A182 limits that separate the four grades. The EN 10204 3.1 certificate reports the measured chemistry and strength of the actual heat.',
        ],
        table: {
          caption: 'ASTM A182 stainless flange grades: key chemistry limits (%) and minimum strength',
          head: ['Grade (UNS)', 'Carbon max', 'Chromium', 'Nickel', 'Molybdenum', 'Tensile / yield min, MPa (ksi)'],
          rows: [
            ['F304 (S30400)', '0.08', '18.0–20.0', '8.0–11.0', '–', '515 / 205 (75 / 30)'],
            ['F304L (S30403)', '0.030', '18.0–20.0', '8.0–13.0', '–', '485 / 170 (70 / 25)'],
            ['F316 (S31600)', '0.08', '16.0–18.0', '10.0–14.0', '2.00–3.00', '515 / 205 (75 / 30)'],
            ['F316L (S31603)', '0.030', '16.0–18.0', '10.0–15.0', '2.00–3.00', '485 / 170 (70 / 25)'],
          ],
        },
      },
      {
        h2: 'Flange Type, Class and Facing',
        paragraphs: [
          'The type follows the joint. A [weld neck flange](/flanges/weld-neck-flanges/) is butt-welded to the pipe and suits high-pressure or cyclic duty; a [slip-on flange](/flanges/slip-on-flanges/) is fillet-welded and suits lower-pressure lines; a [blind flange](/flanges/blind-flanges/) closes a line. Small bores use [socket weld](/flanges/socket-weld-flanges/) or [threaded flanges](/flanges/threaded-flanges/), and a [lap joint flange](/flanges/lap-joint-flanges/) rides loose on a stub end.',
          'The class comes from the ASME B16.5 pressure–temperature table for the material group and design temperature. Raised face (RF) suits most stainless lines; flat face (FF) is used against flat-faced or cast iron equipment flanges; ring type joint (RTJ) is for high-pressure, high-temperature service. Outside diameters and bolt circles for Class 150 to 2500 are on the [flange dimension chart](/flange-dimension-chart/). For a type-by-service table and notes on oil and gas lines, read the [stainless steel flanges buyer\'s guide](/stainless-steel-flanges/).',
        ],
      },
      {
        h2: 'Where Stainless Flange Orders Go Wrong',
        bullets: [
          'Grade mismatch: a 304 flange on a 316L line is the first part to pit. Order the flange in the grade of the line.',
          'Bore mismatch: a weld neck flange is bored to the pipe schedule. State the schedule, for example Sch 10S or 40S, so the bore meets the pipe wall.',
          'Galling: stainless bolts in stainless nuts can seize on assembly. Use an anti-seize compound on stainless bolting.',
          'Iron contamination: grinding stainless with tools used on carbon steel leaves iron that rusts. Keep tools and storage separate.',
        ],
      },
      {
        h2: 'Checking SS Flanges When They Arrive',
        paragraphs: [
          'A few minutes with the flanges and their certificate catch most supply errors before a flange is welded into the line:',
        ],
        bullets: [
          'Marking: each flange should carry the maker\'s name or trademark, the A182 grade (for example F316L), the class, the size, the designation B16 or B16.5, and the heat number.',
          'Certificate: the EN 10204 3.1 certificate should show the same heat number, the measured chemistry and tensile results, and the solution treatment that ASTM A182 requires for these austenitic grades.',
          'Chemistry: compare the certificate with the grade table above: carbon 0.030% max for an L grade, and molybdenum 2.00–3.00% for 316 and 316L.',
          'PMI: a handheld XRF analyser reads molybdenum, so it tells 316 from 304, but it cannot measure carbon. The certificate, or a test that measures carbon such as spark OES, shows whether a flange is an L grade.',
          'Faces and bores: confirm the facing (RF, FF or RTJ) and, on weld neck flanges, that the bore matches the pipe schedule.',
        ],
      },
      {
        h2: 'What to Send for a Stainless Flange Quotation',
        bullets: [
          'Type (weld neck, slip-on, blind, socket weld, threaded or lap joint) and NPS.',
          'Class (150 to 2500) and facing (RF, FF or RTJ).',
          'Bore or pipe schedule for weld neck and socket weld flanges.',
          'Grade: F304, F304L, F316 or F316L, or dual-certified 316/316L if your specification accepts it.',
          'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, with chemistry from a NABL-accredited laboratory.',
        ],
        paragraphs: [
          'For chlorides see [duplex 2205 flanges](/duplex-2205-f51-f60-flange/); for sulphuric acid [904L flanges](/904l-stainless-steel-flange/); for lines that stay hot [347](/347-stainless-steel-flange/), [347H](/347h-stainless-steel-flange/) or [310S flanges](/flanges/ss-310s-flange/); and for nickel alloy service [Inconel 625 flanges](/inconel-625-flanges/). Every type and material is listed on the [flanges](/flanges/) page.',
        ],
        cta: CTA,
      },
    ],
  },
  'duplex-2205-f51-f60-flange': {
    updated: '2026-12-27',
    sources: [
      'https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24',
    ],
    sections: [
      {
        h2: 'F51 or F60: The Two Duplex 2205 Grades',
        paragraphs: [
          'ASTM A182 lists duplex 2205 forgings under two grades. F60 is the tighter, higher-nitrogen version of F51; every F60 limit lies inside the F51 range, which is why one heat can be certified to both.',
        ],
        table: {
          caption: 'ASTM A182 F51 and F60: chemistry limits (%) and minimum mechanical properties',
          head: ['', 'F51 (UNS S31803)', 'F60 (UNS S32205)'],
          rows: [
            ['Chromium', '21.0–23.0', '22.0–23.0'],
            ['Nickel', '4.5–6.5', '4.5–6.5'],
            ['Molybdenum', '2.5–3.5', '3.0–3.5'],
            ['Nitrogen', '0.08–0.20', '0.14–0.20'],
            ['Carbon max', '0.030', '0.030'],
            ['Tensile min, MPa (ksi)', '620 (90)', '655 (95)'],
            ['Yield min, MPa (ksi)', '450 (65)', '450 (65)'],
            ['Elongation min', '25%', '25%'],
          ],
        },
      },
      {
        h2: 'Why Duplex Instead of 316L',
        paragraphs: [
          'Pitting resistance is compared with PREN = %Cr + 3.3 × %Mo + 16 × %N. Duplex 2205 comes out at about 35 and 316L at about 24, so duplex holds out longer against pitting and crevice corrosion in warm, salty water.',
          'Its roughly equal mix of austenite and ferrite also resists chloride stress corrosion cracking, which attacks 304L and 316L in hot chloride service. The ferrite adds strength: a minimum yield of 450 MPa against 170 MPa for F316L.',
        ],
      },
      {
        h2: 'Limits to Check Before You Order',
        bullets: [
          'Temperature: duplex is normally kept below about 300 °C (570 °F), because longer exposure at higher temperatures embrittles the ferrite.',
          'Welding: weld with controlled heat input and a matching or over-alloyed filler such as 2209, to keep the austenite–ferrite balance in the weld.',
          'Mating parts: bolt duplex flanges to duplex or more highly alloyed pipe and fittings; a 304 or carbon steel part in seawater service corrodes first.',
          'Extra tests: if your project specification asks for a ferrite count, an impact test or a corrosion test such as ASTM A923 or ASTM G48, name it in the RFQ so the quotation covers it.',
        ],
      },
      {
        h2: 'What to Send for a Duplex Flange Quotation',
        bullets: [
          'Type and NPS; class (150 to 2500) and facing (RF, FF or RTJ).',
          'Bore or pipe schedule for weld neck and socket weld flanges.',
          'Grade: F51, F60 or dual-certified F51/F60.',
          'Any extra tests your specification requires.',
          'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, and every piece gets a PMI check.',
        ],
        paragraphs: [
          'For seawater duty beyond 2205, see [super duplex 2507 flanges](/duplex-2507-f53-f55-flange/). Where 316L resists the pitting but cracks, compare [duplex 2304 flanges](/flanges/duplex-2304-flange/) and [lean duplex 2101 flanges](/flanges/lean-duplex-2101-flange/). Matching [duplex 2205 seamless pipe](/seamless-pipes/duplex-2205-seamless-pipe/), [duplex pipe fittings](/duplex-pipe-fittings/) and all [duplex 2205 products](/duplex-2205-products/) are listed separately.',
        ],
        cta: CTA,
      },
    ],
  },
  'flanges/ss-310s-flange': {
    updated: '2026-12-25',
    sources: [
      'https://atlassteels.com.au/stainless-steel-310-310s-310h-grade-data-sheet-23-04-21',
      'https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24',
    ],
    sections: [
      {
        h2: '310, 310S or 310H: Pick by Carbon',
        paragraphs: [
          'All three are 25% chromium (24.0–26.0%), 20% nickel (19.0–22.0%) heat-resisting stainless steels. Only the carbon differs, and with it the use. Enquiries often say "F310S"; name the UNS number, S31008, so the certificate shows the low-carbon grade.',
        ],
        table: {
          caption: '310 family: carbon limit and typical use',
          head: ['Grade', 'UNS', 'Carbon', 'Typical use'],
          rows: [
            ['310', 'S31000', '0.25% max', 'General heat-resisting parts'],
            ['310S', 'S31008', '0.08% max', 'Welded furnace, kiln and heat-treatment piping'],
            ['310H', 'S31009', '0.04–0.10%', 'Pressure parts that need creep strength'],
          ],
        },
      },
      {
        h2: 'Why "F310" on a Certificate Is Not Enough',
        paragraphs: [
          'ASTM A182, the forging specification for stainless flanges, lists three grades: F310 (UNS S31000) with carbon up to 0.25%, F310S (UNS S31008) with 0.08% at most and F310H (UNS S31009) with 0.04–0.10%. F310S is in the 2024 edition and not in the 2021 one, so older certificates may not use the name. A certificate that says only "F310" allows more than three times the carbon of 310S.',
          'When you buy 310S, write UNS S31008 on the purchase order and check the carbon figure on the EN 10204 3.1 certificate before the flange is welded. A supplier who quotes "310S" should be able to show that figure for the heat.',
        ],
      },
      {
        h2: 'An Oxidation Limit Is Not a Pressure Rating',
        paragraphs: [
          'Published grade data give 310S oxidation resistance in air up to about 1,150 °C in continuous service and about 1,040 °C in intermittent service, where heating and cooling crack the scale.',
          'That is a scaling limit. At furnace temperatures the strength of every stainless steel falls steeply, so the allowable pressure at temperature is the ASME B16.5 value for the class and material, far below its room-temperature rating. Where the flange carries pressure at high temperature, ask about 310H.',
        ],
      },
      {
        h2: 'Service Problems to Plan For',
        bullets: [
          'Sigma phase: long service between about 650 and 900 °C can form sigma phase, which makes the flange brittle once it cools. Re-annealing restores ductility.',
          'Thermal cycling: repeated heating and cooling cracks and sheds oxide scale faster than steady service.',
          'Sulphur-bearing gases: in reducing, sulphur-rich atmospheres high-nickel grades can suffer sulphidation; check the gas composition before choosing 310S.',
          'Bolting: choose bolts and gaskets rated for the design temperature in your piping specification.',
        ],
      },
      {
        h2: 'What to Send for a 310S Flange Quotation',
        bullets: [
          'Type and NPS; class and facing (RF or FF).',
          'Bore or pipe schedule for weld neck and socket weld flanges.',
          'Grade: 310S (UNS S31008), or 310H if creep strength matters.',
          'Design temperature, if you want the quotation to note it.',
          'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, with chemistry from a NABL-accredited laboratory.',
        ],
        paragraphs: [
          'Matching material: [SS 310S pipe](/310s-stainless-steel-seamless-pipe/), [SS 310S round bar](/310-stainless-steel-round-bar/) and [SS 310S coil](/stainless-steel-coil/#grades). For other grades, see [stainless steel flanges](/stainless-steel-flanges/) or all [flanges](/flanges/).',
        ],
        cta: CTA,
      },
    ],
  },
  // Merged page: /321-stainless-steel-flange-2/ (all types) now 301s here (src/data/redirects.js).
  '321-stainless-steel-flange-1': {
    updated: '2026-12-13',
    sources: [
      'https://www.rolledalloys.com/wp-content/uploads/321_Data-sheet-rolled-alloys.pdf',
      'https://www.smithmetal.com/pdf/stainless/321-stainless.pdf',
    ],
    sections: [
      {
        h2: 'Why 321: Titanium Holds the Carbon',
        paragraphs: [
          'Type 321 is 304-type stainless with titanium added as a stabiliser. Titanium ties up carbon, so chromium carbides do not form in the weld heat-affected zone and the flange keeps its resistance to intergranular corrosion after welding.',
          'Producer data put its main use in the 1000–1600 °F range (about 540–870 °C), where plain 304 would sensitise. For service up to about 1600 °F, a stabilising treatment at 1550–1650 °F followed by air cooling may be used for the best resistance to intergranular corrosion and to polythionic acid stress corrosion cracking.',
        ],
        table: {
          caption: '321 (UNS S32100, EN 1.4541): composition limits, weight %',
          head: ['Element', 'Min', 'Max'],
          rows: [
            ['Chromium', '17.0', '19.0'],
            ['Nickel', '9.0', '12.0'],
            ['Titanium', '5 × (C + N)', '0.70'],
            ['Carbon', '–', '0.08'],
            ['Manganese', '–', '2.0'],
            ['Nitrogen', '–', '0.10'],
          ],
        },
      },
      {
        h2: 'Flange Types in 321',
        paragraphs: [
          'Forged 321 flanges are ordered to ASTM A182 grade F321 with dimensions to ASME B16.5. The standard covers NPS 1/2 to 24 in Classes 150, 300, 400, 600, 900 and 1500, and NPS 1/2 to 12 in Class 2500; larger sizes fall under [ASME B16.47](/asme-b16-47-flange-dimensions/). The common types are listed below; each links to the page that explains it in detail.',
        ],
        bullets: [
          '[Weld neck](/flanges/weld-neck-flanges/): butt-welded, the usual choice for hot, cycling lines where 321 is chosen.',
          '[Slip-on](/flanges/slip-on-flanges/): fillet-welded, easier to align, for lower-severity service.',
          '[Socket weld](/flanges/socket-weld-flanges/): small-bore lines.',
          '[Blind](/flanges/blind-flanges/): line ends, spare nozzles and test closures.',
        ],
      },
      {
        h2: 'Welding and Mistakes to Avoid',
        bullets: [
          'Filler: producer data name AWS ER347 bare wire and E347 covered electrodes for 321. Titanium does not transfer well across the arc, so niobium-stabilised 347 filler is used.',
          'Do not substitute 304 or 304L for a hot line specified as 321; the stabilised grade was chosen for the temperature, not for corrosion at room temperature.',
          'Name the UNS number, S32100, so the certificate shows the right grade; 321H (S32109) is a different, higher-carbon grade.',
        ],
      },
      {
        h2: 'What to Send for a 321 Flange Quotation',
        bullets: [
          'Type, NPS, class and facing (RF, FF or RTJ).',
          'Bore or pipe schedule for weld neck and socket weld flanges.',
          'Grade: ASTM A182 F321 (UNS S32100), and any stabilising heat treatment your specification calls for.',
          'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, with a PMI check on every piece.',
        ],
        paragraphs: [
          'Matching 321 material: [321 seamless pipe](/seamless-pipes/ss-321-seamless-pipe/), [321 pipe fittings](/stainless-steel-pipe-fittings/#ss-321) and [321 coil](/stainless-steel-coil/#grades). The niobium-stabilised alternative is [347 flanges](/347-stainless-steel-flange/). Other grades: [stainless steel flanges](/stainless-steel-flanges/).',
        ],
        cta: CTA,
      },
    ],
  },
  'p11-flanges': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "P11, F11 or WP11: What Do You Order?",
        "paragraphs": [
          "P11 is a pipe grade, from ASTM A335. The flange for that pipe is ASTM A182 F11, and the butt weld fitting is ASTM A234 WP11. All three are the same 1¼% chromium, ½% molybdenum steel. When a buyer asks for a \"P11 flange\", the certificate has to say A182 F11."
        ],
        "figure": {
          "src": "/diagrams/p11-f11-wp11-joint.svg",
          "alt": "A flange, a pipe and an elbow welded in one line: A182 F11 Class 2, A335 P11 and A234 WP11",
          "width": 640,
          "height": 533,
          "caption": "The same steel carries a different ASTM number in each part of the line."
        },
        "table": {
          "caption": "One P11 line, three standards. ASTM A335-24, A234-23a and A182-24. All three allow 1.00–1.50% chromium and 0.44–0.65% molybdenum. Strengths are minimums",
          "head": ["Part", "ASTM grade", "Tensile / yield, MPa", "Temper at, min"],
          "rows": [
            ["Pipe", "A335 P11", "415 / 205", "650 °C"],
            ["Elbow, tee, reducer", "A234 WP11 Class 1", "415 / 205", "620 °C"],
            ["Same parts, stronger", "A234 WP11 Class 2", "485 / 275", "620 °C"],
            ["Flange", "A182 F11 Class 2", "485 / 275", "620 °C"]
          ]
        }
      },
      {
        "h2": "F11 Class 1, 2 or 3: Which One?",
        "paragraphs": [
          "Class 2 for a flange to ASME B16.5. It is the only F11 class in the material list of that standard, in Group 1.9. Write the class on the order, because \"A182 F11\" alone leaves the choice to the supplier."
        ],
        "table": {
          "caption": "The three strength classes of F11 in ASTM A182-24. Strengths are minimums",
          "head": ["F11 class", "Tensile / yield, MPa", "Hardness, HBW", "B16.5 group"],
          "rows": [
            ["Class 1", "415 / 205", "121–174", "None"],
            ["Class 2", "485 / 275", "143–207", "1.9"],
            ["Class 3", "515 / 310", "156–207", "None"]
          ]
        },
        "bullets": [
          "Do not mix up the two kinds of class. \"F11 Class 2\" is the strength of the steel. \"Class 300\" is the pressure class of the flange. A full line needs both: \"Class 300, A182 F11 Class 2\"."
        ]
      },
      {
        "h2": "Is P11 a Stainless Steel?",
        "paragraphs": [
          "No. It holds about 1¼% chromium. The common stainless grade 304 holds 18–20%. F11 rusts like carbon steel. Buyers choose it for strength in hot steam and hydrocarbon lines, not for corrosion.",
          "So ask for rust protection on the gasket face and the bolt holes, plastic covers on the faces, and dry storage on site. If the line needs both heat strength and rust resistance, look at [347H](/347h-stainless-steel-flange/) or [321 flanges](/321-stainless-steel-flange-1/)."
        ]
      },
      {
        "h2": "F11 or F22: Follow the Pipe",
        "paragraphs": [
          "P11 pipe takes F11 flanges and P22 pipe takes F22 flanges. F22 has 2.00–2.50% chromium and 0.87–1.13% molybdenum. It follows another pressure table, Group 1.10, and only its Class 3 is listed there.",
          "Do not upgrade one flange to F22 because it is at hand. The weld between two different chrome-moly steels needs its own welding procedure, and the drawings no longer match the line."
        ]
      },
      {
        "h2": "What Does the Weld to P11 Pipe Need?",
        "paragraphs": [
          "A qualified welding procedure, before the flanges arrive. Chrome-moly steel hardens next to a weld, so the procedure sets the preheat, the filler and any heat treatment after welding. Those values depend on your code and on the thickness. We do not print a figure here: take it from your welding engineer.",
          "For a weld neck, send the pipe schedule with the enquiry. The bore of the flange has to match the bore of the pipe, or the weld root has a step in it."
        ]
      },
      {
        "h2": "How to Order F11 Flanges in Bulk",
        "paragraphs": [
          "RFQ line: \"60 weld neck flanges, NPS 8, ASME B16.5 Class 600, raised face, bore for Schedule 80, ASTM A182 F11 Class 2, normalised and tempered, hardness reported for every piece, EN 10204 3.1 certificate.\"",
          "Tests follow heats and furnace loads. For low-alloy grades A182 wants a tension test for each heat in each heat treatment charge. With several sizes on one order, ask how many heats and charges there will be, and plan the document review around that number."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Chromium and molybdenum on every piece, with an analyser. F11, F22 and carbon steel look the same under black paint.",
          "Hardness between 143 and 207 HBW for Class 2. A softer flange may be Class 1, and a harder one may not have been tempered enough.",
          "Colour-code F11 on the rack. One carbon steel flange in a hot chrome-moly line is a safety problem, not a paperwork problem.",
          "Mistake: \"SS P11 flange\" on the enquiry. It is an alloy steel.",
          "Mistake: copying the pressure from the carbon steel table. F11 has its own."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://standards.iteh.ai/catalog/standards/astm/0ca61369-124f-4d57-9dd6-94a11b0fcbaf/astm-a335-a335m-24",
      "https://standards.iteh.ai/catalog/standards/astm/15788972-1fe6-42f2-9545-c97c221c8f51/astm-a234-a234m-23a",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  '904l-stainless-steel-flange': {
    "updated": "2026-12-27",
    "sections": [
      {
        "h2": "When Is 904L Worth It Over 316L?",
        "paragraphs": [
          "When the line carries sulphuric or phosphoric acid, or when hot chlorides crack 316L. 904L was developed for sulphuric acid at ambient temperature. For clean water and mild chemicals 316L does the job."
        ],
        "table": {
          "caption": "Corrosion in mm per year, published by Outokumpu for 316L, 904L and 254 SMO",
          "head": ["Medium", "316L", "904L", "254 SMO"],
          "rows": [
            ["Wet-process phosphoric acid, 60 °C", "Over 5", "1.2", "0.05"],
            ["20% nitric with 4% hydrofluoric acid, 25 °C", "Over 6", "0.47", "0.27"],
            ["Tall oil fatty acid column, 235 °C", "0.88", "0.06", "0.01"]
          ]
        },
        "bullets": [
          "Read the first row twice. 904L is far better than 316L there, but 1.2 mm a year is still too much for most flanges. For sulphuric acid compare [alloy 20](/flanges/alloy-20-flange/) and [alloy 31](/flanges/alloy-31-flange/). For dirty phosphoric acid look at [254 SMO](/flanges/254-smo-6mo-flange/) or [alloy 28](/flanges/alloy-28-flange/).",
          "Cracking: in 25% salt water at 106 °C, 304L and 316L cracked in the Outokumpu tests and 904L did not. In the hardest test, boiling 45% magnesium chloride, 904L was the only grade of eleven that stayed whole. 2205, 2507 and 254 SMO all cracked."
        ]
      },
      {
        "h2": "Does 904L Resist Hydrochloric Acid?",
        "paragraphs": [
          "Not in general. Outokumpu states that all stainless steels are sensitive to hydrochloric, hydrofluoric and fluosilicic acid. 904L does better than 316L, but it stays a stainless steel. If hydrochloric acid is your main medium, start with the [Hastelloy B grades](/hastelloy-flanges/)."
        ]
      },
      {
        "h2": "Which Pressure Table Does a 904L Flange Use?",
        "paragraphs": [
          "Its own. ASME B16.5 puts N08904 in Group 3.11, away from 316L in Group 2.3. So do not reuse the 316L pressure table when a line changes to 904L.",
          "One detail to settle first. The list we checked, from an edition before 2020, names plate (ASTM A240) and bar (ASTM A479) for this group, and not the forging grade A182 F904L. Ask your engineer to confirm that the project accepts F904L forgings on that table."
        ]
      },
      {
        "h2": "Where Does a 904L Flange Corrode First?",
        "paragraphs": [
          "Look under the gasket first. Outokumpu names the gap under a gasket in a flange as a typical place for crevice corrosion.",
          "Two things help: a gasket whose inner edge sits close to the bore, and a gasket face with no scratches across it. Put both on the order. If your water is hot and salty, compare alloys by pitting index: 24 for 316L, 34 for 904L and 43 for 254 SMO."
        ]
      },
      {
        "h2": "Is 904L Allowed in Sour Service?",
        "paragraphs": [
          "Yes, with limits. According to Outokumpu, ISO 15156-3 accepts solution annealed 904L for any equipment up to 60 °C, with hydrogen sulphide up to 1 bar (15 psi) partial pressure. If the chlorides stay at 50 ppm or less, those two limits fall away. Give your engineer all three figures: temperature, H₂S and chlorides."
        ]
      },
      {
        "h2": "RFQ Line for 904L Flanges",
        "paragraphs": [
          "\"48 slip-on flanges, NPS 3, ASME B16.5 Class 150, raised face, ASTM A182 F904L (UNS N08904), solution annealed at 1050–1150 °C and quenched, copper and molybdenum on the certificate, EN 10204 3.1.\"",
          "Send the acid data with it: concentration, temperature, chlorides and solids. If the choice is still open, ask for 316L, 904L and 254 SMO on the same sheet. Same sizes, same quantity, three grades: that makes the decision easy. For the line itself, sizes and weights are on the [904L seamless pipe page](/seamless-pipes/ss-904l-seamless-pipe/)."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Read copper with an analyser: 1–2%. Then nickel 23–28% and molybdenum 4–5%. F316L has 2–3% molybdenum and 10–15% nickel.",
          "Carbon 0.020% or less, from the certificate.",
          "Mistake: putting 904L into the 316L line of a flange order because both end in L.",
          "Mistake: asking for \"super austenitic\" without a grade. 254 SMO and 904L are both sold under that name.",
          "Mistake: choosing it for every acid. At high sulphuric acid strength plain 316L can do better, so check the acid chart for your point."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.outokumpu.com/en/products/product-ranges/ultra",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.outokumpu.com/en/products/product-ranges/forta",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  '17-4-ph-steel-flange': {
    "updated": "2026-12-27",
    "sections": [
      {
        "h2": "Which Standard Covers a 17-4 PH Flange?",
        "paragraphs": [
          "ASTM A705, Type 630. The usual flange standard, ASTM A182, does not list 17-4 PH (UNS S17400), and neither does ASME B16.5. So a 17-4 flange can have the dimensions of B16.5, but it has no pressure class of its own. Your engineer sets the rating. (Our B16.5 list is from before 2020. If your contract names the 2025 edition, check it there.)"
        ],
        "bullets": [
          "Forging: ASTM A705 Type 630.",
          "Bar: ASTM A564 Type 630. Plate: ASTM A693 Type 630.",
          "The order must also name the heat-treated condition, such as H1150. A705 asks for it, and without it the strength is unknown."
        ]
      },
      {
        "h2": "H900, H1025 or H1150: Which Condition?",
        "paragraphs": [
          "The number is the ageing temperature in °F. A higher number means a softer and tougher steel. From H900 to H1150-M the yield strength falls by more than half, and the impact energy grows almost seven times."
        ],
        "table": {
          "caption": "17-4 PH by condition: typical values from the Rolled Alloys datasheet, converted. Not specification minimums. HRC is the hardness",
          "compact": true,
          "head": ["Condition", "Tensile, MPa", "Yield, MPa", "HRC", "Impact, J"],
          "rows": [
            ["H900", "1379", "1276", "44", "20"],
            ["H925", "1310", "1207", "42", "34"],
            ["H1025", "1172", "1138", "38", "47"],
            ["H1075", "1138", "1034", "36", "54"],
            ["H1100", "1034", "931", "35", "61"],
            ["H1150", "1000", "862", "33", "68"],
            ["H1150-D", "965", "827", "31", "75"],
            ["H1150-M", "862", "586", "27", "136"]
          ]
        },
        "bullets": [
          "For a pressure part start at the tough end, with H1100 or H1150, and go stronger only if the calculation needs it.",
          "Where salt water can reach it, ATI advises the lowest hardness that does the job. Rolled Alloys calls H900 sensitive to stress corrosion cracking."
        ]
      },
      {
        "h2": "Why Must It Never Be Delivered in Condition A?",
        "paragraphs": [
          "Condition A is the solution treated state, before ageing. The steel is fairly soft and the flange looks finished. But ATI warns that it can break in a brittle and unpredictable way, and that it is more sensitive to hydrogen and chlorides.",
          "This is the first line to look for on the certificate. \"Solution treated\" with no ageing step means the flange is not finished."
        ]
      },
      {
        "h2": "Do You Need 17-4 for a Flange at All?",
        "paragraphs": [
          "Often not. ATI puts its corrosion resistance level with 304 in most media. If you want a flange that does not rust, a [304 or 316 flange](/stainless-steel-flanges/) does the same work and has a class table."
        ],
        "bullets": [
          "Choose 17-4 when the flange is one end of a loaded part: a valve body, a pump casing, an actuator or a test tool.",
          "Choose 304, 316 or [duplex 2205](/duplex-2205-f51-f60-flange/) when it simply joins two pipes.",
          "Keep it below about 316 °C (600 °F). Its high strength is only promised up to there."
        ]
      },
      {
        "h2": "Can You Weld a 17-4 Flange to a Pipe?",
        "paragraphs": [
          "Yes, but plan for a furnace. The weld and the metal beside it need heat treatment afterwards to reach the ordered condition. With a soft filler such as 308L the joint can be welded without matching strength. If neither fits your site, take a blind, a threaded or a bolted design. The same holds for [17-4 PH tube](/seamless-pipes/17-4-ph-seamless-pipe/)."
        ]
      },
      {
        "h2": "RFQ Line for 17-4 PH Flanges",
        "paragraphs": [
          "\"25 blind flanges, dimensions to ASME B16.5 NPS 4 Class 600, ring joint face, ASTM A705 Type 630 (UNS S17400), condition H1150, aged before final machining, hardness on every piece, rating by purchaser, EN 10204 3.1 certificate.\"",
          "For sour service add NACE MR0175 / ISO 15156-3 and the exact condition your engineer has approved. Do not leave that choice to the supplier."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Hardness on every piece. About 33 HRC fits H1150 and about 44 HRC is H900.",
          "Use a magnet. 17-4 is magnetic and 304 is not, or only slightly.",
          "Copper 3.0–5.0% and chromium 15.0–17.5% on the analyser. [15-5 PH](/flanges/15-5-ph-flange/) is a separate grade, so read the UNS number on the stamp too.",
          "Mistake: \"A182 17-4 PH\" on a quotation. There is no such line in A182.",
          "Mistake: reading a B16.5 pressure table because the flange is as thick as a Class 600."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/a75016c6-b940-4edf-bc1d-3242ad799841/astm-a705-a705m-20",
      "https://www.rolledalloys.com/wp-content/uploads/17-4_Data-sheet-rolled-alloys.pdf",
      "https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/precipitationhardening/ati_17-4_tds_en_v1.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  '316ti-stainless-steel-flange': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "Can a 316L Flange Replace 316Ti?",
        "paragraphs": [
          "For most lines, yes. Both grades solve the same problem, attack beside the weld. 316L does it with little carbon, and 316Ti ties the carbon up with titanium. Outokumpu itself describes 316Ti as an alternative to 316L. The pitting index of both is 24."
        ],
        "table": {
          "caption": "F316, F316L and F316Ti in ASTM A182-24, with the ASME B16.5 material group",
          "compact": true,
          "head": ["Point", "F316", "F316L", "F316Ti"],
          "rows": [
            ["UNS number", "S31600", "S31603", "S31635"],
            ["EN number", "1.4401", "1.4404", "1.4571"],
            ["Carbon, max %", "0.08", "0.030", "0.08"],
            ["Titanium, %", "None", "None", "5 × (C + N), up to 0.70"],
            ["Tensile, min MPa", "515", "485", "515"],
            ["Yield, min MPa", "205", "170", "205"],
            ["B16.5 group", "2.2", "2.3", "Not listed"]
          ]
        }
      },
      {
        "h2": "When Should You Keep 316Ti?",
        "bullets": [
          "The metal stays between 425 and 815 °C for long periods. ATI says 316L gets sensitised there in the end. 316Ti holds out longer, but it is not immune.",
          "The design counts on its hot strength. Outokumpu gives 316Ti higher strength at raised temperature than its other grades of this family.",
          "The drawing, the owner or an approval names 1.4571. A swap then needs written approval, even when the metal would work.",
          "Everything else, such as water, food, pharma or chemical lines at normal temperature: ask for [316L](/316l-stainless-steel-flange/). It has a class rating in ASME B16.5."
        ]
      },
      {
        "h2": "Why Has 316Ti No Class Rating?",
        "paragraphs": [
          "Because S31635 is not in the ASME B16.5 material list we checked, which is from an edition before 2020. \"316Ti, Class 300\" gives you the shape of a Class 300 flange and no pressure table. Do not borrow Group 2.2 on your own. Your engineer has to approve it, or find the grade in the newer edition your contract names.",
          "On a European drawing the flange will have a PN number instead of a Class. The bolt holes differ, so a PN flange does not fit a Class flange. Bolt circles and bolt sizes stand side by side in our [comparison of ASME, EN and JIS flanges](/blog/asme-b16-5-vs-en-1092-1-vs-jis-b2220-flanges/)."
        ]
      },
      {
        "h2": "Which Heat Treatment Do You Specify?",
        "paragraphs": [
          "A narrow one. A182 wants at least 1040 °C, followed by a quench. Outokumpu warns that above 1070 °C the titanium grades can lose some of their resistance to attack along the grain boundaries. That leaves a window of 30 degrees.",
          "A182 also forbids quenching F316Ti straight from the forge. It needs a separate heat treatment, so ask for the furnace record."
        ]
      },
      {
        "h2": "RFQ Line for 316Ti Flanges",
        "paragraphs": [
          "\"40 weld neck flanges, NPS 5, dimensions to ASME B16.5 Class 300, raised face, bore for Schedule 40S, ASTM A182 F316Ti (UNS S31635, 1.4571), solution annealed at 1040–1070 °C and water quenched, rating by purchaser, EN 10204 3.1 certificate.\"",
          "Ask for a second price in F316L. For a large order it shows whether the titanium grade is worth keeping on the drawing."
        ]
      },
      {
        "h2": "How Do You Check 316Ti on Arrival?",
        "paragraphs": [
          "More easily than 316L. An XRF analyser cannot see carbon, so it cannot prove an L grade. It can see titanium. With 0.05% carbon and 0.02% nitrogen on the certificate, titanium has to be at least 0.35%."
        ],
        "bullets": [
          "No titanium on the screen: it is not 316Ti, whatever the stamp says.",
          "Work out the minimum from the certificate each time: 5 × (carbon + nitrogen).",
          "Mistake: accepting plain 316 as \"the same thing\". It has neither the low carbon nor the titanium.",
          "Mistake: expecting better pitting resistance from titanium. It protects the weld zone, not the open surface."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/austenitic/ati_316ti_tds_en_v1.pdf",
      "https://www.outokumpu.com/en/products/product-ranges/supra",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  '347-stainless-steel-flange': {
    "updated": "2026-12-27",
    "sections": [
      {
        "h2": "Do You Need 347, or Is 304L Enough?",
        "paragraphs": [
          "Ask how long the metal stays hot. If the flange is only welded and then runs cool, ATI says 304L has taken over that job. 347 is for metal that works between 427 and 816 °C (800–1500 °F), or cools slowly through that range."
        ],
        "table": {
          "caption": "After 240 hours at 593 °C, then the ASTM A262 Practice E corrosion test. Published by ATI, converted to mm per year",
          "head": ["Grade", "Corrosion rate", "Attack along the grains"],
          "rows": [
            ["304", "247", "The sample dissolved"],
            ["304L", "0.40", "Yes"],
            ["321", "0.24", "Yes, but less"],
            ["347", "0.15", "None"]
          ]
        },
        "bullets": [
          "304L came through the test, but with attack along the grains. That is why it is a welding grade and not a hot-service grade."
        ]
      },
      {
        "h2": "347 or 321?",
        "paragraphs": [
          "Both are stabilised, 347 with niobium and [321](/321-stainless-steel-flange-1/) with titanium. After long heating 347 keeps more of its corrosion resistance, and ATI prefers it for wet service. 347 also holds on to its niobium in the weld, while 321 loses titanium.",
          "347 has one drawback: ATI calls it more prone to hot cracking during welding. On thick flanges your welding engineer should know the grade before the joint is planned."
        ]
      },
      {
        "h2": "What Is Polythionic Acid Cracking?",
        "paragraphs": [
          "A shutdown problem in refineries. While the line is hot, sulphide scale builds up on the steel. When it cools and is opened, air and moisture turn the scale into polythionic acid. The acid attacks grain boundaries that lost their chromium, and stressed parts crack.",
          "347 resists because its grain boundaries keep their chromium. For the best resistance ATI advises using it in the thermally stabilised condition. That is an extra heat treatment, so it has to be on the order."
        ]
      },
      {
        "h2": "Which Pressure Table Applies?",
        "paragraphs": [
          "Group 2.5 of ASME B16.5, for both F347 and F347H. It is not the 304 table (Group 2.1), nor the 321 table (Group 2.4). If the line runs above about 537 °C, read our [347H page](/347h-stainless-steel-flange/) before you order plain 347. The pipe between the flanges has its own page: [SS 347 seamless pipe](/seamless-pipes/ss-347-seamless-pipe/)."
        ]
      },
      {
        "h2": "Where 347 Is the Wrong Choice",
        "bullets": [
          "Sea air and seawater. ATI does not recommend it for marine sites.",
          "Water with more than about 100 ppm chloride, above all under gaskets. It resists pitting like 304, so look at 316L or duplex.",
          "Chlorides and stress above about 49 °C (120 °F). It can crack like 304."
        ]
      },
      {
        "h2": "RFQ Line for 347 Flanges",
        "paragraphs": [
          "\"36 weld neck flanges, NPS 10, ASME B16.5 Class 300, raised face, bore for Schedule 40S, ASTM A182 F347 (UNS S34700), solution annealed and quenched, then stabilised, niobium and carbon on the certificate, EN 10204 3.1.\"",
          "Drop the word \"stabilised\" if your process does not call for it. It adds a furnace run to every piece."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Niobium on the analyser. The minimum is ten times the carbon, so 0.05% carbon needs 0.50% niobium. The maximum is 1.10%.",
          "American certificates may print columbium (Cb). It is the same element.",
          "304 and 347 look alike. No niobium means the flange is not 347.",
          "Filler: 347. A 308 weld would leave the joint without niobium.",
          "Mistake: ordering 347 for corrosion alone. At normal temperature it is no better than 304L."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/austenitic/ati_321_347_348_tds_en3_v1.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  '347h-stainless-steel-flange': {
    "updated": "2026-12-27",
    "sections": [
      {
        "h2": "What Does the H in 347H Change?",
        "paragraphs": [
          "It guarantees carbon. Ordinary 347 has only an upper limit, so a heat with very little carbon still passes. 347H must have at least 0.04%, and it is annealed hotter. Both make it stronger in long service above about 537 °C (1000 °F)."
        ],
        "table": {
          "caption": "F347 and F347H in ASTM A182-24",
          "head": ["Point", "F347", "F347H"],
          "rows": [
            ["UNS number", "S34700", "S34709"],
            ["Carbon", "0.08% max", "0.04–0.10%"],
            ["Niobium", "10 × C, up to 1.10%", "8 × C, up to 1.10%"],
            ["Solution annealing, min", "1040 °C", "1095 °C"],
            ["Tensile / yield, min MPa", "515 / 205", "515 / 205"],
            ["Grain size test", "Not required", "Required"],
            ["B16.5 group", "2.5", "2.5"]
          ]
        }
      },
      {
        "h2": "Can One Flange Be Both 347 and 347H?",
        "paragraphs": [
          "Yes. The carbon has to fall between 0.04 and 0.08%, the niobium has to be at least ten times the carbon, and the annealing has to reach 1095 °C. Then the forging meets every line of both grades. Rolled Alloys says many product forms do meet both.",
          "For a mixed order this is the easy route. Ask for \"F347 / F347H\" and one stock covers the hot lines and the ordinary ones. Pipe has other annealing rules, see [SS 347H seamless pipe](/seamless-pipes/ss-347h-seamless-pipe/)."
        ]
      },
      {
        "h2": "How Much Strength Is Left When It Is Hot?",
        "paragraphs": [
          "About two thirds of its yield strength at 649 °C, and about half at 816 °C. These are short tests. For years of service your engineer uses the creep values of the code instead."
        ],
        "table": {
          "caption": "Typical short-time strength of 347 by temperature, converted from the Rolled Alloys datasheet",
          "head": ["Temperature, °C (°F)", "Tensile, MPa", "Yield, MPa"],
          "rows": [
            ["20 (68)", "643", "252"],
            ["204 (400)", "507", "252"],
            ["427 (800)", "479", "205"],
            ["538 (1000)", "438", "189"],
            ["649 (1200)", "361", "169"],
            ["732 (1350)", "271", "157"],
            ["816 (1500)", "182", "128"]
          ]
        }
      },
      {
        "h2": "Below 537 °C, Is H a Waste?",
        "bullets": [
          "Design metal temperature under about 537 °C: plain [347](/347-stainless-steel-flange/) or 321 does the job.",
          "Above it: 347H, or [304H](/flanges/ss-304h-flange/) where sensitisation is not a worry.",
          "Above 816 °C (1500 °F): ATI gives this as the highest code temperature for the 347 family. Look at [Incoloy 800HT](/flanges/incoloy-800ht-flange/) or [Inconel 617](/flanges/inconel-617-flange/)."
        ]
      },
      {
        "h2": "RFQ Line for 347H Flanges",
        "paragraphs": [
          "\"24 weld neck flanges, NPS 6, ASME B16.5 Class 600, raised face, bore for Schedule 80S, ASTM A182 F347 / F347H, dual certified, solution annealed at 1095 °C minimum in a separate furnace treatment, grain size reported, EN 10204 3.1 certificate.\"",
          "The words \"separate furnace treatment\" matter. A182 does not let the forge quench F347H straight from the hammer. Ask for the temperature record with the certificate."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Carbon first: 0.04% or more. An analyser cannot see it, so read the certificate.",
          "Then niobium: at least eight times that carbon.",
          "Then the grain size line. A182 requires the test for every H grade. If it is missing, the certificate is not complete.",
          "Mistake: taking 347 with 0.03% carbon for a hot line. It is a correct 347 and a wrong 347H.",
          "Mistake: welding 347H flanges with a low-carbon filler without asking. The weld has to carry the same heat."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/austenitic/ati_321_347_348_tds_en3_v1.pdf",
      "https://www.rolledalloys.com/wp-content/uploads/347_stainless-steel-data-sheet-rolled-alloys.pdf",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'duplex-2507-f53-f55-flange': {
    "updated": "2026-12-27",
    "sections": [
      {
        "h2": "F53 or F55: What Is the Difference?",
        "paragraphs": [
          "They are two super duplex steels of the same strength and the same class table. F53 is 2507 (UNS S32750). F55 is [UNS S32760](/flanges/super-duplex-s32760-flange/), which adds tungsten and more copper. Follow the grade of your pipe: F53 goes with [2507 pipe](/seamless-pipes/super-duplex-2507-seamless-pipe/) and F55 with [S32760 pipe](/seamless-pipes/super-duplex-s32760-seamless-pipe/)."
        ],
        "table": {
          "caption": "F53 and F55 in ASTM A182-24. Pitting index and plate strength from Outokumpu",
          "head": ["Point", "F53", "F55"],
          "rows": [
            ["UNS number", "S32750", "S32760"],
            ["Molybdenum", "3.0–5.0%", "3.0–4.0%"],
            ["Tungsten", "None", "0.50–1.00%"],
            ["Copper", "0.50% max", "0.50–1.00%"],
            ["Nitrogen", "0.24–0.32%", "0.20–0.30%"],
            ["Solution annealing", "1025 °C min", "1100–1140 °C"],
            ["Pitting index, typical", "43", "42"],
            ["Yield, plate to A240", "550 MPa", "550 MPa"],
            ["B16.5 group", "2.8", "2.8"]
          ]
        }
      },
      {
        "h2": "Can You Swap F53 for F55?",
        "paragraphs": [
          "Only with written approval. On paper they are close. But the certificate, the weld procedure and the line list all name one UNS number, and a mixed joint has to be explained at every audit.",
          "Tungsten is the quick check. An analyser shows 0.5–1.0% in F55 and next to none in F53."
        ]
      },
      {
        "h2": "2205 or 2507: When Do You Need Super Duplex?",
        "paragraphs": [
          "When the water is salty and warm. Rolled Alloys gives a critical pitting temperature of 85 °C for 2507, 49 °C for 2205 and 18 °C for 316L. If your line is cool or only slightly salty, [2205 (F51/F60)](/duplex-2205-f51-f60-flange/) is in the same Group 2.8, so the class does not change."
        ]
      },
      {
        "h2": "What Are the Limits in Heat and Sour Service?",
        "bullets": [
          "Heat: above 250 °C for long periods 2507 loses toughness. Between 350 and 500 °C it becomes brittle.",
          "Sour gas: ISO 15156 accepts solution annealed 2507 up to 232 °C and 0.20 bar of hydrogen sulphide.",
          "Sour refining: NACE MR0103 sets a hardness limit of 32 HRC.",
          "Below the sea with cathodic protection: hydrogen can crack it under high stress. Alleima points to DNV-RP-F112, which recommends a fine structure with less than 30 µm between the austenite islands. Ask for that measurement on subsea forgings."
        ]
      },
      {
        "h2": "Why Do Thick Super Duplex Flanges Need Extra Tests?",
        "paragraphs": [
          "Because they cool slowly in the middle. Brittle phases can form when the quench is too slow, and they reduce both toughness and corrosion resistance. The outside can look perfect. ASTM A923 is the test for those phases, and A182 refers to it.",
          "Ask for A923 and the ferrite content per heat on Class 600 and higher, or on any flange thicker than your engineer's limit."
        ]
      },
      {
        "h2": "RFQ Line for F53 or F55 Flanges",
        "paragraphs": [
          "\"40 weld neck flanges, NPS 10, ASME B16.5 Class 600, ring joint face, bore for Schedule 80S, ASTM A182 F53 (UNS S32750), solution annealed and water quenched, hardness 32 HRC maximum, ferrite and ASTM A923 results per heat, EN 10204 3.1 certificate.\"",
          "For a large package ask for the heat list early. Ferrite and A923 are reported per heat, so fewer heats mean fewer reports to review."
        ]
      },
      {
        "h2": "Checks on Arrival and Common Mistakes",
        "bullets": [
          "Chromium 24–26% on the analyser. 2205 stays at or below 23%. [Hyper duplex S32707](/flanges/hyper-duplex-s32707-flange/) is a third steel, sold as [tube and pipe](/seamless-pipes/hyper-duplex-s32707-seamless-pipe/) only.",
          "Pitting index of 41 or more, worked out from the certificate: Cr + 3.3 × Mo + 16 × N. For S32760 half the tungsten is added to the molybdenum.",
          "Hardness 32 HRC or less where the order names NACE.",
          "Mistake: ordering \"F53/F55\" on one line. The supplier then decides, and you may get both.",
          "Mistake: grinding a super duplex face with a wheel that was used on carbon steel. The iron rusts and pits start there."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24",
      "https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-2507/",
      "https://www.outokumpu.com/en/products/product-ranges/forta",
      "https://www.rolledalloys.com/wp-content/uploads/2507_DS_USA_English.pdf",
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html"
    ]
  },
  'stainless-steel-flanges-with-hub': {
    "updated": "2026-12-25",
    "sections": [
      {
        "h2": "What Is the Hub on a Flange?",
        "paragraphs": [
          "The hub is the raised collar around the bore, on the side where the pipe comes in. It gives the flange more metal where the pipe pulls on it. A weld neck has a long, tapered hub. Slip-on, socket weld, threaded and lap joint flanges have a short one. Blind flanges and plate flanges have none."
        ],
        "figure": {
          "src": "/diagrams/flange-hub-types.svg",
          "alt": "Sections of four NPS 2 Class 150 flanges: weld neck with a 63.6 mm long hub, slip-on and socket weld with a 25.6 mm short hub, and a flat plate ring without a hub",
          "width": 640,
          "height": 573,
          "caption": "NPS 2, Class 150, drawn to scale. Lengths are measured through the hub and include the raised face."
        }
      },
      {
        "h2": "How Long Is the Hub?",
        "paragraphs": [
          "Use this table to check a drawing or a delivery. The figure is the length from the raised face to the end of the hub, not the thickness of the flange."
        ],
        "table": {
          "caption": "Length through the hub in mm, raised face included. ASME B16.5 weld neck (WN) and slip-on (SO), from the Wermac dimension tables",
          "compact": true,
          "head": ["NPS", "WN 150", "WN 300", "WN 600", "SO 150", "SO 300", "SO 600"],
          "rows": [
            ["1", "55.6", "61.6", "68.4", "17.6", "26.6", "33.4"],
            ["2", "63.6", "69.6", "79.4", "25.6", "33.6", "43.4"],
            ["4", "76.6", "85.6", "108.4", "33.6", "47.6", "60.4"],
            ["6", "88.6", "98.6", "123.4", "39.6", "52.6", "73.4"],
            ["8", "101.6", "111.6", "139.4", "44.6", "61.6", "82.4"]
          ]
        },
        "bullets": [
          "The space between the bolts and the pipe weld depends on this length. If a spool drawing was made with slip-on flanges, changing to weld necks moves every weld."
        ]
      },
      {
        "h2": "Hub or No Hub: Which One When?",
        "bullets": [
          "[Weld neck](/flanges/weld-neck-flanges/): high pressure, heat, vibration, and welds that must be radiographed.",
          "[Slip-on](/flanges/slip-on-flanges/) with a hub: water and utility lines at low pressure. Wermac puts its strength at about two thirds of a weld neck and its fatigue life at about one third.",
          "[Socket weld](/flanges/socket-weld-flanges/): small lines, up to NPS 3.",
          "[Lap joint](/flanges/lap-joint-flanges/): lines that are opened often. The short hub carries no weld.",
          "Plate flange without a hub: ASME B16.5 gives it no rating. European drawings to EN 1092-1 carry a type number that says which shape is meant, so copy that number into the enquiry."
        ]
      },
      {
        "h2": "Can a Hubbed Flange Be Cut From Plate?",
        "paragraphs": [
          "Not under ASME B16.5. The standard lets plate be used only for blind flanges and for reducing flanges without a hub. A flange with a hub has to be forged or cast. For stainless steel that means ASTM A182, and A182 does not let flanges be machined straight from bar either.",
          "Watch for a ring welded onto a plate. From the front it looks like a slip-on. Turn it over and look for a weld line where the hub meets the flange."
        ]
      },
      {
        "h2": "What Does \"With Hub\" Mean on an Order?",
        "paragraphs": [
          "Not enough. It can mean a weld neck or a slip-on. Name the type, and add \"with hub\" only for a slip-on, to rule out a plate ring."
        ],
        "bullets": [
          "\"80 slip-on flanges with hub, NPS 6, ASME B16.5 Class 150, raised face, ASTM A182 F304 / F304L, EN 10204 3.1 certificate.\"",
          "\"40 weld neck flanges, NPS 6, ASME B16.5 Class 300, raised face, bore for Schedule 40S, ASTM A182 F316 / F316L, EN 10204 3.1 certificate.\""
        ]
      },
      {
        "h2": "How to Check Hubs in a Large Delivery",
        "bullets": [
          "Measure the length through the hub on one flange of each size. If it is too short, Class 150 may have been packed for Class 300.",
          "Check the bore of weld necks against the pipe schedule on the order.",
          "On slip-ons, look at the edge of the bore. It should be free of burrs, so the pipe slides in.",
          "Keep the weld ends of weld necks off the concrete. A dented bevel has to be ground before anyone can weld it.",
          "Bolt circles and outside diameters are on our [flange dimension chart](/flange-dimension-chart/)."
        ],
        "cta": {
          "label": "Request a flange quotation",
          "href": "/contact-us/"
        }
      }
    ],
    "sources": [
      "https://www.wermac.org/flanges/list_material_specifications_astm_asme.html",
      "https://www.wermac.org/flanges/flanges_welding-neck_socket-weld_lap-joint_screwed_blind.html",
      "https://www.wermac.org/flanges/dimensions_welding-neck-flanges_asme-b16-5.html",
      "https://www.wermac.org/flanges/dimensions_slip-on-flanges_asme-b16-5.html",
      "https://cdn.standards.iteh.ai/samples/39359/0fb9f475f0264b3696d581c0b275fc90/SIST-EN-1092-1-2018.pdf",
      "https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24"
    ]
  },
};
