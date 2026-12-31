// Page-specific guides for the pages that stay after the clean-up of near-identical pages (30 Dec 2026).
// Merged into FITTING_GUIDES and rendered by ProductPage. Each page's FAQs live in its FAQs field in products.json so the FAQPage schema matches the page.
// Every figure was read on 30 Dec 2026 in the source named in the caption or in `sources`. Weights: kg/m = π × t × (OD − t) × density / 1000.

const U = '2026-12-30';
const CTA = (what) => ({ label: `Request a ${what} quotation`, href: '/contact-us/' });
const CTA_F = CTA('fittings');
const ITEH = (id) => `https://standards.iteh.ai/catalog/standards/astm/${id}`;
const A312 = ITEH('c7ab4aa9-55f6-4170-863d-7cbdc6036084/astm-a312-a312m-24');
const A276 = ITEH('2d2a554b-7f7b-4ee6-b06c-cb79d0c21794/astm-a276-a276m-24a');
const A403 = ITEH('8c369558-499b-483a-b4e1-61d32779e7cb/astm-a403-a403m-22b');
const A815 = ITEH('80ea5f4b-a43e-4998-96bc-7a25504e39b1/astm-a815-a815m-24');
const A182 = ITEH('34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24');
const A564 = ITEH('bfffad1d-5744-4dcb-accf-d605f05a1bf0/astm-a564-a564m-19');
const A705 = ITEH('a75016c6-b940-4edf-bc1d-3242ad799841/astm-a705-a705m-20');
const A790 = ITEH('9c76769c-2f94-4140-b11b-b411a559b487/astm-a790-a790m-24');
const EN102534 = 'https://standards.iteh.ai/catalog/standards/cen/c7ca30aa-faa9-4d94-a054-5caa2601bc05/en-10253-4-2021';
const AL = (n) => `https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/${n}/`;
const AL2205 = AL('saf-2205');
const AL2507 = AL('saf-2507');
const THERMA = 'https://www.outokumpu.com/en/products/product-ranges/therma';
const SUPRA = 'https://www.outokumpu.com/en/products/product-ranges/supra';
const B36 = 'https://www.engineeringtoolbox.com/asme-steel-pipes-sizes-d_42.html';
const A484 = ITEH('9e2c3e3a-e0f3-4fd7-ac8b-880d95568ee8/astm-a484-a484m-24');
const A479 = ITEH('3b16cce5-8cc4-4ac7-abd5-6f86cb4f6ee7/astm-a479-a479m-23a');
const A555 = ITEH('cbcd6490-2562-4b12-94be-3317fd8d5e20/astm-a555-a555m-21');
const ISO1035 = 'https://standards.iteh.ai/catalog/standards/iso/881db5b1-400a-47c9-8bcd-d5f047b59972/iso-1035-2026';
const ISO2862 = 'https://cdn.standards.iteh.ai/samples/54915/7d6147c29fed4e31af36b60561e88752/ISO-286-2-2010.pdf';
const IS6603 = 'https://law.resource.org/pub/in/bis/S10/is.6603.2001.pdf';
const CART = (f) => `https://www.carpentertechnology.com/hubfs/7407324/Material%20Saftey%20Data%20Sheets/${f}.pdf`;
const CART316 = CART('316');
const CART347 = CART('347');
const C630 = CART('Custom%20630%20(17-4%20PH)');
const BLUEBOOK = 'https://www.carpentertechnology.com/hubfs/PDFs/CarpentersStainlessSteelBlueBook.pdf';
const ATI174 = 'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/precipitationhardening/ati_17-4_tds_en_v1.pdf';
const RA347 = 'https://www.rolledalloys.com/wp-content/uploads/347_stainless-steel-data-sheet-rolled-alloys.pdf';
const BAR2205 = 'https://www.alleima.com/en/technical-center/material-datasheets/bar-and-hollow-bar/bar/sanmac-2205/';
const FORTA = 'https://www.outokumpu.com/en/products/product-ranges/forta';
const OKGRADES = 'https://www.outokumpu.com/-/media/from-sharepoint/documents/product/outokumpu-steel-grades-properties-global-standards.pdf';
const A240 = ITEH('b0ed42f2-0eca-4cc0-a501-c727ed22148b/astm-a240-a240m-23a');
const A480 = ITEH('cda26470-6f22-4ee2-8fba-d38d1c0ae42f/astm-a480-a480m-23b');
const A666 = ITEH('23840a9d-214d-49c3-ae5e-d0a247ca6abd/astm-a666-a666m-24');
const ISO9445 = 'https://cdn.standards.iteh.ai/samples/44433/ea34328badd24734a4b0dd4cec03cbeb/ISO-9445-1-2009.pdf';
const IS6911 = 'https://law.resource.org/pub/in/bis/S10/is.6911.1992.pdf';
const OKCOLD = 'https://www.outokumpu.com/en/products/flat-products/cold-rolled-coil-strip-and-sheet';
const OKHOT = 'https://www.outokumpu.com/en/products/flat-products/hot-rolled-coil-strip-and-plate';
const OKSTRIP = 'https://www.outokumpu.com/en/products/flat-products/precision-strip';
const OKDECO = 'https://www.outokumpu.com/en/products/product-ranges/deco';
const ATI321 = 'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/austenitic/ati_321_347_348_tds_en3_v1.pdf';
const A193 = ITEH('cf1a947c-75b5-40c2-adfe-67e407e916cf/astm-a193-a193m-24');
const A320 = ITEH('c20517c2-3ed7-4c70-b060-a7ce770806dd/astm-a320-a320m-24');
const SM = (f) => `https://www.specialmetals.com/documents/technical-bulletins/${f}.pdf`;
const SM800H = SM('incoloy/incoloy-alloy-800h-800ht');
const SMNI = SM('nickel-200');
const SM601 = SM('inconel/inconel-alloy-601');
const RATI2 = 'https://www.rolledalloys.com/wp-content/uploads/TiGrade2_DS_USA-1.pdf';
const RATIG = 'https://www.rolledalloys.com/articles/titanium-grades-and-relative-properties/';
const RA64 = 'https://www.rolledalloys.com/products/titanium-cobalt/6al-4v/';
const ATITI = 'https://www.atimaterials.com/Products/Documents/datasheets/titanium/alloyed/ati_corrosion_resistant_titanium%20_alloys_tds_en5.pdf';
const IS3382 = 'https://law.resource.org/pub/in/bis/S06/is.3382.1965.pdf';
const ISO24200 = 'https://standards.iteh.ai/catalog/standards/cen/9450d559-1c16-4c8c-b841-b61c6cf22e6a/en-iso-24200-2022';
const WMSPAN = 'https://www.wermac.org/steel/pipesupports_spacing.html';
const WMSTUD = 'https://www.wermac.org/bolts/bolts_stud-bolts_for-flanged-connections.html';

export const CLEANUP_GUIDES = {
  '310s-stainless-steel-seamless-pipe': {
    updated: U,
    sections: [
      {
        h2: 'Do You Write 310, 310S or 310H on the Order?',
        paragraphs: [
          'Write TP310S or TP310H. ASTM A312, the usual pipe standard, has no grade called plain TP310, so a pipe sold as "SS 310" is normally certified as 310S. Plain 310 is a bar grade. Its higher carbon, up to 0.25%, is of no use to a pipe welder.',
        ],
        table: {
          caption: 'The 310 names and what they stand for. Chemistry from ASTM A312-24 (pipe) and A276-24a (bar)',
          head: ['You write', 'Pipe grade in ASTM A312?', 'Carbon, %', 'Order it for'],
          rows: [
            ['310', 'No', '0.25 max', 'Bars, not pipe'],
            ['310S (S31008, EN 1.4845)', 'Yes, TP310S', '0.08 max', 'Hot gas lines and furnace parts at low pressure'],
            ['310H (S31009)', 'Yes, TP310H', '0.04–0.10', 'Hot pressure lines that the designer bases on creep'],
          ],
        },
        bullets: [
          'Both pipe grades have the same strength when cold: 515 MPa tensile and 205 MPa yield, minimum.',
          'A 310S pipe with 0.06% carbon is not a 310H pipe by itself. The maker has to certify it as H, so ask for that before the pipe is made.',
        ],
      },
      {
        h2: 'How Hot Can a 310S Pipe Run?',
        paragraphs: [
          'About 1050 °C in dry air. That is the guidance figure in the European standard EN 10095, and the steel maker Outokumpu prints it on its data sheet. For 304H the same sheet gives 800 °C. Some sellers write 1150 °C for 310S. Plan with the lower figure, because the gas in a real line is rarely clean, dry air.',
        ],
        table: {
          caption: 'How the gas changes the limit. Ratings out of five from the Outokumpu Therma data sheet',
          head: ['What flows inside', 'Rating of 310S', 'What it means for the order'],
          rows: [
            ['Dry air or clean flue gas', '–', 'About 1050 °C'],
            ['Gas with steam in it', '–', 'Take off up to 100 °C'],
            ['Nitrogen or cracked ammonia, little oxygen', '4 of 5', 'A strong point; 304H and 321H get 1 of 5'],
            ['Gas that adds carbon', '3 of 5', 'Workable; keep oil residue out of the line'],
            ['Sulphur gas with air to spare', '3 of 5', 'Workable'],
            ['Sulphur gas without air', '1 of 5', 'Choose a ferritic steel; nickel forms sulphides that melt early'],
          ],
        },
        bullets: [
          'Between 600 and 900 °C the steel slowly loses toughness. It still carries its load while it is hot, but a knock on the cold pipe can crack it. Our [310S flange page](/flanges/ss-310s-flange/) explains why.',
          'When the line cools down, drain it. Heat-resistant steels are poor against the acid water that some flue gases leave behind.',
        ],
      },
      {
        h2: 'How Much Pressure Can Hot 310S Pipe Hold?',
        paragraphs: [
          'Much less than its rating against scaling suggests. Up to about 550 °C a designer works with the yield strength. Above that the steel creeps, which means that it stretches slowly under a steady load, and the time to break decides. Up to 750 °C, 304H is the stronger pipe.',
        ],
        table: {
          caption: 'Stress in MPa that breaks the steel after 100,000 hours (about 11 years). Mean values without a safety factor, Outokumpu Therma data sheet',
          compact: true,
          head: ['Metal at', '310S', '304H', '321H', '253 MA'],
          rows: [
            ['600 °C', '80', '89', '65', '88'],
            ['650 °C', '33', '52', '36', '55'],
            ['700 °C', '18', '28', '22', '35'],
            ['750 °C', '11', '15', '14', '22'],
            ['800 °C', '7', '–', '10', '15'],
            ['850 °C', '4.5', '–', '–', '11'],
            ['900 °C', '3', '–', '–', '8'],
          ],
        },
        subsections: [
          {
            h3: 'A quick check with real numbers',
            paragraphs: [
              'Take NPS 2 Sch 40S at 10 bar. The wall may be 12.5% under the nominal 3.91 mm, so count with 3.42 mm. Stress = pressure × outside diameter ÷ (2 × wall) = 1.0 MPa × 60.3 ÷ 6.84 = 8.8 MPa. At 700 °C the steel breaks at 18 MPa on average, so there is some room before the safety factor. At 800 °C it breaks at 7 MPa. The same pipe would not last the 11 years.',
              'This is a first check only. The piping code and the designer set the allowed stress. Long hot runs also sag under their own weight: in a maker\'s test, 1 mm thick rings of 310S collapsed after 35 hours at 1000 °C.',
            ],
          },
        ],
      },
      {
        h2: 'What Does 310S Pipe Weigh per Metre?',
        paragraphs: [
          'Weight = 3.1416 × wall × (outside diameter − wall) × density ÷ 1000, in millimetres and g/cm³. The table uses 7.98 g/cm³, as our calculators do. Outokumpu gives 7.8 for this steel, which makes every figure about 2% lower. When you buy by the kilogram, ask which density the seller used.',
        ],
        table: {
          caption: 'SS 310S pipe: wall in mm / weight in kg per metre. Sizes from ASME B36.10M and B36.19M, weights calculated at 7.98 g/cm³',
          compact: true,
          head: ['NPS', 'OD, mm', 'Sch 10S', 'Sch 40S', 'Sch 80S'],
          rows: [
            ['½', '21.3', '2.11 / 1.02', '2.77 / 1.29', '3.73 / 1.64'],
            ['¾', '26.7', '2.11 / 1.30', '2.87 / 1.71', '3.91 / 2.23'],
            ['1', '33.4', '2.77 / 2.13', '3.38 / 2.54', '4.55 / 3.29'],
            ['1½', '48.3', '2.77 / 3.16', '3.68 / 4.12', '5.08 / 5.50'],
            ['2', '60.3', '2.77 / 4.00', '3.91 / 5.53', '5.54 / 7.61'],
            ['3', '88.9', '3.05 / 6.56', '5.49 / 11.48', '7.62 / 15.53'],
            ['4', '114.3', '3.05 / 8.51', '6.02 / 16.34', '8.56 / 22.69'],
            ['6', '168.3', '3.40 / 14.06', '7.11 / 28.73', '10.97 / 43.27'],
            ['8', '219.1', '3.76 / 20.30', '8.18 / 43.25', '12.70 / 65.72'],
            ['10', '273.0', '4.19 / 28.24', '9.27 / 61.29', '12.70 / 82.88'],
            ['12', '323.8', '4.57 / 36.57', '9.53 / 75.08', '12.70 / 99.05'],
          ],
        },
      },
      {
        h2: 'What Changes When You Weld or Repair It?',
        bullets: [
          'Filler: type 25 20, so the weld resists heat as well as the pipe does.',
          'Joint: the melt is stiffer than on 304. Open the bevel to 60–70° in total and leave a gap of 2–3 mm.',
          'Used pipe: brush or grind the black oxide off before you weld.',
          'Pipe that has turned brittle in service: solution anneal it at 1050–1150 °C before you straighten or repair it.',
          'Expansion: a 6 m length grows by about 65 mm between 20 and 600 °C, and by about 91 mm up to 800 °C. Give the supports room.',
        ],
      },
      {
        h2: 'What Goes in the Enquiry, and What Do You Check?',
        paragraphs: [
          'Copy this line and change the figures: "SS 310S seamless pipe, ASTM A312 TP310S, NPS 2 Sch 40S, 48 m in 6 m lengths, plain ends, annealed and pickled, EN 10204 3.1 certificate, flue gas with steam, metal at 900 °C, 0.5 bar."',
        ],
        bullets: [
          'On arrival: the print on the pipe shows ASTM A312, TP310S or TP310H, the size, the schedule and the heat number.',
          'On arrival: an analyser shows 24–26% chromium and 19–22% nickel. If it shows about 18 and 8, the pipe is 304.',
          'On the certificate: read the carbon. A hand-held X-ray analyser cannot measure it, and it is the only thing that separates S from H.',
          'Mistake: sending only a temperature. Say what is in the gas and how often the line cools down.',
          'Mistake: using 310S for salty or acid water. It has no molybdenum worth counting. Look at [316L pipe](/316l-stainless-steel-pipe/) or [duplex 2205 pipe](/seamless-pipes/duplex-2205-seamless-pipe/) instead.',
          'For welded lines that stay below about 800 °C, compare [321 pipe](/seamless-pipes/ss-321-seamless-pipe/) and [347H pipe](/seamless-pipes/ss-347h-seamless-pipe/) first.',
        ],
        cta: CTA('310S pipe'),
      },
    ],
    sources: [A312, A276, THERMA, B36],
  },
  'stainless-steel-pipe-fittings': {
    updated: U,
    sections: [
      {
        h2: 'Which Fitting Matches Your Pipe?',
        paragraphs: [
          'The fitting carries the number of the pipe with WP in front of it: pipe TP304L takes fitting WP304L. Duplex fittings follow another standard, ASTM A815. Three metals that sellers often list have no butt weld fitting grade in either standard: 316Ti, plain 310 and 17-4 PH.',
        ],
        table: {
          caption: 'Pipe and butt weld fitting grades side by side, from ASTM A312-24, A403-22b and A815-24',
          head: ['Your pipe', 'Stamp on the fitting', 'Fitting standard'],
          rows: [
            ['304, 304L, 304H', 'WP304, WP304L, WP304H', 'ASTM A403'],
            ['316, 316L, 316H', 'WP316, WP316L, WP316H', 'ASTM A403'],
            ['310S, 310H', 'WP310S, WP310H', 'ASTM A403'],
            ['317L', 'WP317L', 'ASTM A403'],
            ['321, 321H', 'WP321, WP321H', 'ASTM A403'],
            ['347, 347H', 'WP347, WP347H', 'ASTM A403'],
            ['904L', 'WP904L', 'ASTM A403'],
            ['254 SMO', 'WPS31254', 'ASTM A403'],
            ['Duplex 2205', 'WPS32205 or WPS31803', 'ASTM A815'],
            ['Super duplex 2507', 'WPS32750', 'ASTM A815'],
            ['316Ti', 'No such grade', 'See [316Ti fittings](/316-stainless-steel-pipe-fittings/)'],
            ['17-4 PH', 'No such grade', 'Machined from ASTM A564 bar or forged to A705'],
          ],
        },
        bullets: [
          'A letter for the way it was made follows the grade: S for seamless, W, WX or WU for welded. Our [304 fittings page](/304-stainless-steel-pipe-fittings/) shows how to read the full stamp.',
        ],
      },
      {
        h2: 'Which Grade Fits Which Line?',
        paragraphs: [
          'If the pipe is already chosen, do not change the grade at the fitting. If the line is still on paper, start with the first row that is true for you.',
        ],
        table: {
          caption: 'A first choice by service. The data sheets of the steel makers and your designer decide',
          head: ['Your line', 'Start with', 'Read more'],
          rows: [
            ['Clean water, food, general process, welded', '304L', '[304 fittings](/304-stainless-steel-pipe-fittings/)'],
            ['Some salt or chlorides, up to about 50 °C', '316L', '[316 fittings](/316-stainless-steel-pipe-fittings/)'],
            ['Salt water under pressure, or chlorides above 50 °C', 'Duplex 2205 or 2507', '[Duplex fittings](/duplex-pipe-fittings/)'],
            ['Welded and hot, about 425–815 °C', '321 or 347', '[321 pipe](/seamless-pipes/ss-321-seamless-pipe/)'],
            ['Hot gas above 850 °C, little pressure', '310S', '[310S pipe](/310s-stainless-steel-seamless-pipe/)'],
            ['Dilute sulphuric or phosphoric acid', '904L', '[904L pipe](/seamless-pipes/ss-904l-seamless-pipe/)'],
          ],
        },
      },
      {
        h2: 'What Should You Know About the Less Common Grades?',
        subsections: [
          {
            h3: '310 and 310S fittings',
            id: 'ss-310',
            paragraphs: [
              'ASTM A403 lists WP310S with 0.08% carbon at most and WP310H with 0.04 to 0.10%. "WP310" without a letter is not in the table, so ask which one the seller means. Both carry about 25% chromium and 20% nickel.',
            ],
          },
          {
            h3: '321 and 321H fittings',
            id: 'ss-321',
            paragraphs: [
              'Titanium holds the carbon, so the steel beside the weld keeps its resistance in long hot service. The weld itself is usually made with a 347-type filler (19 9 Nb). Have titanium read by the analyser: without it, a 321 fitting looks exactly like 304.',
            ],
          },
          {
            h3: '347 and 347H fittings',
            id: 'ss-347',
            paragraphs: [
              'Niobium does the same job here. WP347H has 0.04 to 0.10% carbon for lines that are designed on creep strength. ASTM A403 also wants a separate solution anneal and a coarse grain, size 7 or coarser, for every H fitting. So a WP347 elbow cannot be renamed WP347H because its carbon happens to fit.',
            ],
          },
          {
            h3: '904L fittings',
            id: 'ss-904l',
            paragraphs: [
              'WP904L has 23 to 28% nickel, 4 to 5% molybdenum and 1 to 2% copper. It is far dearer than 316L, so count each piece twice and order the caps and reducers together with the pipe.',
            ],
          },
          {
            h3: '17-4 PH fittings',
            id: 'ss-17-4-ph',
            paragraphs: [
              '17-4 PH is made for strong machined parts, not for welded pipelines. What people call 17-4 fittings are threaded or special parts, cut from bar to ASTM A564 or forged to ASTM A705. Send a drawing and name the hardening condition, for example H1025. The bar standard speaks of service up to 315 °C.',
            ],
          },
        ],
      },
      {
        h2: 'What Should the Analyser Show?',
        paragraphs: [
          'An X-ray analyser (PMI) tells most grades apart in seconds. Print this table and keep it at the store gate. The analyser cannot read carbon, so L and H are checked on the certificate.',
        ],
        table: {
          caption: 'Main elements in %, from ASTM A403-22b and A815-24',
          compact: true,
          head: ['Fitting', 'Cr', 'Ni', 'Mo', 'Look for'],
          rows: [
            ['WP304, 304L', '18–20', '8–12', '–', 'No Mo, no Ti'],
            ['WP316, 316L', '16–18', '10–14', '2–3', 'Mo'],
            ['WP317L', '18–20', '11–15', '3–4', 'More Mo'],
            ['WP310S', '24–26', '19–22', '–', 'High Cr and Ni'],
            ['WP321', '17–19', '9–12', '–', 'Ti'],
            ['WP347', '17–19', '9–12', '–', 'Nb'],
            ['WP904L', '19–23', '23–28', '4–5', 'Cu 1–2'],
            ['WPS32205', '22–23', '4.5–6.5', '3–3.5', 'Little Ni'],
            ['WPS32750', '24–26', '6–8', '3–5', 'High Cr, little Ni'],
          ],
        },
      },
      {
        h2: 'How Do You Order Fittings for Several Grades at Once?',
        paragraphs: [
          'Give one row to every combination of line, grade, size and wall. This is what a small mixed enquiry looks like:',
        ],
        table: {
          caption: 'Example of a mixed-grade enquiry. Line numbers and quantities are made up',
          head: ['Line', 'Item', 'Grade', 'Size and schedule', 'Pieces'],
          rows: [
            ['CW-101', '90° elbow, long radius', 'WP304L-S', 'NPS 3 Sch 10S', '24'],
            ['AC-204', 'Equal tee', 'WP316L-S', 'NPS 2 Sch 40S', '8'],
            ['FG-310', 'Concentric reducer', 'WP310S-S', 'NPS 4 × 3 Sch 40S', '4'],
            ['SW-415', '90° elbow, long radius', 'WPS32205-S', 'NPS 6 Sch 10S', '10'],
          ],
        },
        bullets: [
          'Ask for one bag or box per grade, with the line number on the label. Mixed boxes are how a 304 elbow ends up in a 316L line.',
          'Name the certificate once for the whole order: EN 10204 3.1, with the heat number of every fitting.',
          'Butt weld fittings follow the pipe schedule. Small threaded and socket weld parts are ordered by class; see [forged fittings](/forged-fittings/).',
          'For shapes and sizes, from tees to stub ends, see [butt weld fittings](/buttweld-fittings/) and [elbows](/stainless-steel-elbow/).',
        ],
        cta: CTA_F,
      },
    ],
    sources: [A403, A815, A312, A564, A705, THERMA],
  },
  '316-stainless-steel-pipe-fittings': {
    updated: U,
    sections: [
      {
        h2: '316, 316L, 316H or 316Ti: Which Fitting Exists?',
        paragraphs: [
          'Order WP316L for welded lines; that covers most jobs. WP316 suits a drawing that says plain 316, and WP316H is for hot lines designed for it. A 316Ti butt weld fitting is not in ASTM A403 at all, although the pipe and the flange exist.',
        ],
        table: {
          caption: 'The 316 family in three standards: ASTM A312-24, A403-22b and A182-24. Carbon limit from A403',
          head: ['Grade', 'Pipe', 'Butt weld fitting', 'Flange', 'Carbon in the fitting, %'],
          rows: [
            ['316 (S31600)', 'TP316', 'WP316', 'F316', '0.08 max'],
            ['316L (S31603)', 'TP316L', 'WP316L', 'F316L', '0.030 max'],
            ['316H (S31609)', 'TP316H', 'WP316H', 'F316H', '0.04–0.10'],
            ['316Ti (S31635)', 'TP316Ti', 'None', 'F316Ti', '–'],
          ],
        },
      },
      {
        h2: 'What Do You Do When the Pipe Is 316Ti?',
        paragraphs: [
          'Some sellers offer "ASTM A403 WP316Ti". Ask them for the page: the grade table of the standard has WP316, WP316L, WP316H, WP316N and WP316LN, and no titanium grade. You have two honest choices.',
        ],
        bullets: [
          'WP316L fittings, agreed in writing with the designer. Below about 425 °C, 316L does the job of 316Ti in most lines, as our [316Ti flange page](/316ti-stainless-steel-flange/) explains.',
          'Fittings to the European standard EN 10253-4 in steel 1.4571, the European number of 316Ti. Ask the maker to confirm that steel number in writing before you order.',
          'With EN 10253-4, also say Type A or Type B. Type A has the same wall as the pipe and in general holds less pressure than the straight pipe. Type B is made for the full pressure.',
        ],
      },
      {
        h2: 'Where Does a 316L Fitting Stop Being Enough?',
        paragraphs: [
          'Sellers call 316 "marine grade". The steel maker Outokumpu is more careful: it recommends the 316 family for moderately aggressive industrial and coastal places, and higher alloys for the splash zone at sea.',
        ],
        table: {
          caption: 'Limits of the 316 family, from the Outokumpu Supra data sheet',
          head: ['Your service', 'Is 316L enough?', 'Look at'],
          rows: [
            ['Coastal or industrial air, moderately aggressive', 'Yes', '–'],
            ['Splash zone at sea', 'No', '[Duplex fittings](/duplex-pipe-fittings/)'],
            ['Salty water above about 50 °C, metal under tension', 'Risk of stress corrosion cracking', '[Duplex fittings](/duplex-pipe-fittings/)'],
            ['Hydrochloric acid, even weak', 'No', 'A nickel alloy, chosen by a corrosion engineer'],
          ],
        },
        bullets: [
          'The titanium in 316Ti does not help here. The makers give 316, 316L and 316Ti the same pitting number (PRE 24).',
          'Heat tint beside a weld lowers the resistance further. Have it pickled off, inside too.',
        ],
      },
      {
        h2: 'What Goes on the Order?',
        paragraphs: [
          'One line per item, like this: "90° elbow, long radius, ASTM A403 WP316/WP316L-S, ASME B16.9, NPS 2 Sch 10S, bevelled ends, pickled, EN 10204 3.1 certificate, 40 pieces."',
        ],
        bullets: [
          '"WP316/WP316L" asks for one fitting that meets both grades. It keeps your stock simple.',
          'Copy the schedule from the pipe order. Our [316L pipe page](/316l-stainless-steel-pipe/) lists the sizes.',
          'For hygienic lines with polished ends, ASTM A403 is the wrong family. Look at [electropolished fittings](/electropolished-pipe-fittings/).',
          'Flanges for the same line: [316 and 316L flanges](/316-stainless-steel-flange/).',
        ],
        cta: CTA_F,
      },
      {
        h2: 'How Do You Check 316 Fittings on Arrival?',
        bullets: [
          'Analyser: molybdenum between 2 and 3%. A reading near zero means 304, and that is the most common mix-up in this grade.',
          'Certificate: carbon 0.030% or less for WP316L. Compare the heat number with the stamp on the fitting.',
          'Stamp: WP316 or WP316L with its letter, S, W, WX or WU. "SS316" alone is not a standard mark.',
          'Surface: clean metal, no brown tint beside a welded seam, no scale inside.',
          'Mistake: accepting WP316 for a welded acid line because "316 is 316". The L on the certificate is what protects the metal beside your weld.',
        ],
      },
    ],
    sources: [A403, A312, A182, SUPRA, EN102534],
  },
  'duplex-pipe-fittings': {
    updated: U,
    sections: [
      {
        h2: 'Which Standard Covers Duplex Fittings?',
        paragraphs: [
          'ASTM A815, not A403. A403 covers austenitic steels such as 304 and 316 and has no duplex grade. If a certificate says "A403" next to 2205, send it back. The sizes still come from ASME B16.9, the same as for 316L.',
        ],
        table: {
          caption: 'Duplex fitting grades in ASTM A815-24: main elements in % and final heat treatment',
          head: ['Trade name', 'Stamp', 'Cr', 'Mo', 'N', 'Heat treatment and cooling'],
          rows: [
            ['2205', 'WPS31803', '21–23', '2.5–3.5', '0.08–0.20', '1020–1100 °C, water or other fast cooling'],
            ['2205', 'WPS32205', '22–23', '3.0–3.5', '0.14–0.20', '1020–1100 °C, water only'],
            ['2507', 'WPS32750', '24–26', '3.0–5.0', '0.24–0.32', '1025–1125 °C'],
            ['Zeron 100 type', 'WPS32760', '24–26', '3.0–4.0', '0.20–0.30', '1100–1140 °C; also 0.5–1% tungsten'],
          ],
        },
        bullets: [
          '"2205" alone is not enough. S32205 is the tighter version of S31803, with more nitrogen and molybdenum guaranteed. Write the S-number.',
          'Metal that meets S32205 also falls inside the S31803 limits for these three elements. The other way round it may not.',
        ],
      },
      {
        h2: 'What Does HT-O on a Duplex Fitting Mean?',
        paragraphs: [
          'It means that a welded fitting got no heat treatment after it was made. ASTM A815 allows this only when the fitting is welded from annealed duplex plate, and only when samples of the plate, the weld and the zone beside it pass an ASTM A923 test for every heat. The maker then has to mark each piece HT-O.',
          'If your project wants every fitting annealed, write "HT-O fittings not accepted" on the order. If you accept them, ask for the A923 report with the certificate.',
        ],
      },
      {
        h2: '2205 or 2507 Fittings?',
        paragraphs: [
          'Follow the pipe. If the pipe is not chosen yet, use the table: 2205 is the usual first step up from 316L, and 2507 is the next step for warm seawater and strong brine.',
        ],
        table: {
          caption: 'The two duplex families compared. Pipe strength from ASTM A790; temperature limit and pitting number from the Alleima data sheets',
          head: ['', '2205 (S32205)', '2507 (S32750)'],
          rows: [
            ['Yield strength of the pipe, minimum', '450 MPa', '550 MPa'],
            ['Tensile strength of the pipe, minimum', '655 MPa', '800 MPa'],
            ['Pitting number (PRE), minimum', '35', '42.5'],
            ['Limit for long service', '280 °C', '250 °C'],
          ],
        },
        bullets: [
          'For comparison: 316L pipe has a minimum yield strength of 170 MPa and a pitting number of about 24.',
          'The high strength allows a thinner wall than 316L at the same pressure. Then the fitting must be ordered in that thinner schedule too, or the bores will not line up.',
          'More on the pipes: [duplex 2205 pipe](/seamless-pipes/duplex-2205-seamless-pipe/), [super duplex 2507 pipe](/seamless-pipes/super-duplex-2507-seamless-pipe/) and [S32760 pipe](/seamless-pipes/super-duplex-s32760-seamless-pipe/).',
        ],
      },
      {
        h2: 'What Must the Welder Know Before the Fittings Arrive?',
        bullets: [
          'Filler for 2205: type 22 9 3 (ER2209). ASTM A815 also accepts 25 9 4. For 2507: type 25 9 4 (ER2594).',
          'Heat per pass, from the Alleima data sheets: 0.5–2.5 kJ/mm for 2205 and 0.2–1.5 kJ/mm for 2507.',
          'Let the joint cool below 150 °C between passes. Too much heat for too long makes the steel brittle, and no one can see it from outside.',
          'Cutting and bevelling: 2205 is stronger than 316L, so the shop needs lower speeds. Ask for bevelled ends rather than doing it on site.',
        ],
      },
      {
        h2: 'What Goes in the Enquiry, and What Do You Check?',
        paragraphs: [
          'Copy and change: "Equal tee, ASTM A815 WPS32205-S, ASME B16.9, NPS 4 Sch 10S, bevelled ends, solution annealed and pickled, HT-O not accepted, EN 10204 3.1 certificate, 6 pieces."',
        ],
        bullets: [
          'Stamp: the S-number, the letter S, W, WX or WU, the size, the schedule and the heat number. The word "DUPLEX" alone proves nothing.',
          'Analyser: about 22% chromium with only 5–6% nickel means 2205; about 25% with 7% means 2507. A 316L part shows 10% nickel or more.',
          'Magnet: about half of a duplex steel is ferrite, so a magnet sticks to it. It hardly sticks to annealed 316L. This finds a wrong piece in a mixed box fast, but it does not prove the grade.',
          'Certificate: heat-treatment temperature and the word "water" for S32205.',
          'Mistake: a 316L cap or reducer in a duplex line "because it was in the store". It becomes the weakest part and the first to corrode.',
          'Flanges for these lines: [duplex 2205 flanges](/duplex-2205-f51-f60-flange/). All grades in one table: [stainless pipe fittings](/stainless-steel-pipe-fittings/).',
        ],
        cta: CTA_F,
      },
    ],
    sources: [A815, A403, A790, AL2205, AL2507],
  },

  // ---- round bars ----
  'stainless-steel-round-bar': {
    updated: U,
    sections: [
      {
        h2: 'Is a Round Bar the Same as a Rod?',
        paragraphs: [
          'In daily trade, yes. Most buyers who ask for an "SS rod" want a straight stainless round bar. In the standards the words differ. A bar is a straight length (ASTM A484). A wire rod is a half-finished product for making wire (ASTM A555).',
        ],
        bullets: [
          'For shafts, pins, studs and turned parts, write "round bar". Then nobody quotes material for a wire mill.',
          'If you need a rod with thread on it, look at [stud bolts](/fasteners/stud-bolts/) instead.',
        ],
      },
      {
        h2: 'Which Grade of Round Bar Do You Need?',
        paragraphs: [
          'Start from the place where the part works. Each grade has its own page with tolerances, strength and a ready order line.',
        ],
        table: {
          caption: 'Choosing a round bar grade by the job',
          head: ['Where the part works', 'Grade', 'Reason'],
          rows: [
            ['Indoors, fresh water, food machines', '[304 and 304L](/304-stainless-steel-round-bar/)', 'The usual first choice'],
            ['Sea air, salt spray, many chemicals', '[316, 316L and 316Ti](/316-stainless-steel-round-bar/)', '2–3% molybdenum against pits'],
            ['Inside a furnace', '[310 and 310S](/310-stainless-steel-round-bar/)', '25% chromium and 20% nickel against scaling'],
            ['Welded, then hot for years', '[347 and 347H](/347-stainless-steel-round-bar/)', 'Niobium protects the metal beside the weld'],
            ['Shafts and stems under high load', '[17-4 PH](/17-4-ph-stainless-steel-round-bar/)', 'At least 725 MPa yield strength after ageing'],
            ['High load and salt water together', '[Duplex 2205 and 2507](/duplex-steel-round-bar/)', 'About twice the strength of 316'],
            ['Bushes that a shaft turns in', '[Bronze](/bronze-round-bars/)', 'A softer metal that spares the shaft'],
          ],
        },
      },
      {
        h2: 'How Much Does a Stainless Round Bar Weigh per Metre?',
        paragraphs: [
          'Multiply the diameter in millimetres by itself, then by 0.00623. The result is the weight of 304 bar in kilograms per metre. Example for 40 mm: 40 × 40 × 0.00623 = 9.97 kg.',
        ],
        table: {
          caption: 'Weight of 304 round bar, calculated with 7.93 g/cm³',
          compact: true,
          head: ['Diameter, mm', 'kg per metre', '6 m bar, kg', 'Metres in 100 kg'],
          rows: [
            ['6', '0.22', '1.3', '446'],
            ['8', '0.40', '2.4', '251'],
            ['10', '0.62', '3.7', '161'],
            ['12', '0.90', '5.4', '112'],
            ['16', '1.59', '9.6', '62.7'],
            ['20', '2.49', '14.9', '40.1'],
            ['25', '3.89', '23.4', '25.7'],
            ['32', '6.38', '38.3', '15.7'],
            ['40', '9.97', '59.8', '10.0'],
            ['50', '15.57', '93.4', '6.4'],
            ['63', '24.72', '148', '4.0'],
            ['75', '35.03', '210', '2.9'],
            ['100', '62.28', '374', '1.6'],
            ['150', '140.1', '841', '0.7'],
            ['200', '249.1', '1,495', '0.4'],
          ],
        },
        bullets: [
          'Other grades: add 0.6% for 316 and 310S. Take off about 1.5% for duplex.',
          'A hot-rolled bar may be a little thicker than ordered. At 40 mm, ISO 1035 allows 0.8 mm more, and that alone adds 4% to the weight. A bigger gap on the weighbridge needs an answer.',
          'Tubes, sheets and other shapes: [weight calculator](/weight-calculator/).',
        ],
      },
      {
        h2: 'How Much Bar Do You Order for Cut Pieces?',
        paragraphs: [
          'Add 6.5 mm per piece for the saw. ASTM A484 uses this allowance for bars that are ordered in multiples of a piece length. Example: 40 pins of 120 mm need 40 × 126.5 mm, which is 5.06 m. One 6 m bar is enough, with 0.94 m left over.',
        ],
        bullets: [
          'Say whether you want full bars or finished pieces.',
          'For pieces, give the length with its tolerance, for example 120 mm, +1 mm, −0 mm.',
          'For random lengths, give the shortest one you can use. A484 names ranges such as 3 to 4 m and 5 to 6 m.',
        ],
      },
      {
        h2: 'What Goes in the Enquiry, and What Do You Check?',
        paragraphs: [
          'Copy and change: "Round bar, ASTM A276 Type 316L, annealed, cold drawn, 40 mm h9, 6 m lengths, 8 bars (about 480 kg), EN 10204 3.1 certificate, PMI on every length."',
        ],
        bullets: [
          'Measure both ends and the middle, each time in two directions. That also shows a bar that is not round.',
          'Find the heat number on the bar or on the tag of the bundle, and then on the certificate.',
          'Mistake: ordering "SS bar" without a grade. The cheapest offer then decides which steel you get.',
          'Mistake: naming A276 for a part of a pressure vessel. The code needs A479, as our [round bar overview](/round-bars/) explains.',
        ],
        cta: CTA('round bar'),
      },
    ],
    sources: [A276, A484, A555, ISO1035],
  },

  '304-stainless-steel-round-bar': {
    updated: U,
    sections: [
      {
        h2: 'Do You Order 304 or 304L Bar?',
        paragraphs: [
          'Order 304L if the part will be welded. If it is only turned or drilled, either grade does the job. The difference is carbon: up to 0.08% in 304 and up to 0.030% in 304L (ASTM A276). Less carbon also means a little less strength.',
        ],
        bullets: [
          'Bars marked 304/304L meet both grades. They have the low carbon of 304L and still reach the strength of 304.',
          'ASTM A276 warns that 304L in place of 304 is not welcome in every design. If your part needs plain 304, write "304L not accepted".',
        ],
      },
      {
        h2: 'How Strong Is a 304 Round Bar?',
        paragraphs: [
          'It depends on the drawing bench. A soft 304 bar starts to stretch at 200 MPa. The same steel, cold drawn to a thin bar, can hold more than four times that. The Indian standard IS 6603 gives these minimum values:',
        ],
        table: {
          caption: 'Minimum strength of 304 bar (X04Cr19Ni9) in IS 6603:2001, Tables 6 and 7',
          compact: true,
          head: ['Condition', 'Diameter up to', 'Yield, MPa', 'Tensile, MPa', 'Elongation'],
          rows: [
            ['Softened', '100 mm', '200', '490', '40%'],
            ['Cold drawn', '45 mm', '490', '830', '20%'],
            ['Cold drawn', '25 mm', '740', '1030', '15%'],
            ['Cold drawn', '19 mm', '910', '1180', '12%'],
            ['Cold drawn', '12 mm', '960', '1270', '12%'],
          ],
        },
        bullets: [
          'A bright bar is not automatically a strong bar. Many are drawn lightly for the surface and then sold as annealed. If you need the strength, write the MPa value in the order.',
          'Welding or a furnace takes the extra strength away again.',
          '304L in the softened state has 180 MPa yield strength.',
        ],
      },
      {
        h2: 'How Close to Size Is the Bar?',
        paragraphs: [
          'A hot-rolled 25 mm bar can be half a millimetre off. A bright h9 bar of the same size is at most 0.05 mm under. The letter h means that the bar is never thicker than ordered, only thinner.',
        ],
        table: {
          caption: 'Allowed difference from the ordered diameter in mm. Hot finished: ASTM A484-24 and ISO 1035:2026 class N. Bright: ISO 286-2',
          compact: true,
          head: ['Diameter', 'Hot, A484', 'Hot, ISO 1035', 'Bright h11', 'Bright h9'],
          rows: [
            ['10', '±0.15', '±0.40', '−0.09', '−0.04'],
            ['20', '±0.20', '±0.50', '−0.13', '−0.05'],
            ['25', '±0.23', '±0.50', '−0.13', '−0.05'],
            ['40', '±0.40', '±0.80', '−0.16', '−0.06'],
            ['50', '±0.40', '±0.80', '−0.16', '−0.06'],
            ['80', '+1.20 / −0', '±1.00', '−0.19', '−0.07'],
            ['100', '+1.60 / −0', '±1.30', '−0.22', '−0.09'],
          ],
        },
        bullets: [
          'If the finished part must be 25 mm all over, do not turn it from a hot-rolled 25 mm bar. Take the next size up.',
          'The two hot-rolled columns differ a lot, so name the standard and not only the size.',
        ],
      },
      {
        h2: 'Why Does a Magnet Stick to Some 304 Bars?',
        paragraphs: [
          'Because cold drawing turns a small part of the steel into a magnetic form. Annealed 304 is practically non-magnetic. Carpenter, an American bar maker, describes strongly cold-worked 304 as weakly magnetic. A light pull on a bright bar is therefore no sign of a false grade.',
        ],
        bullets: [
          'The proof is the analyser: chromium 18–20% and nickel 8–11%.',
          'If the part sits near a sensor and must not attract a magnet, write that in the order. Carpenter advises annealed bar or a grade with more nickel, such as [316](/316-stainless-steel-round-bar/).',
        ],
      },
      {
        h2: 'Is 303 the Better Bar for Turned Parts?',
        paragraphs: [
          'It cuts more easily. Carpenter puts 303 clearly ahead of 304 for machining. But it is not a 304 with a new name. ASTM A276 does not cover it at all; free-machining bars have their own standard, ASTM A582.',
          'Use 303 for small, dry parts in large numbers. Stay with 304 when the part is welded or stands in liquid. Our page on [303](/flanges/ss-303-flange/) shows what its sulphur does.',
        ],
      },
      {
        h2: 'What Goes in the Enquiry, and What Do You Check?',
        paragraphs: [
          'Copy and change: "Round bar, ASTM A276 Type 304L, annealed, cold drawn, 25 mm h9, 3 m lengths, 100 pieces, EN 10204 3.1 certificate, PMI on every length." This lot weighs about 1,170 kg.',
        ],
        bullets: [
          'Use a micrometer. A vernier calliper is too coarse to check h9.',
          'Roll the bar on a flat table. A bend shows at once.',
          'Mistake: naming IS 6911 for bars. That Indian standard is for plate, sheet and strip. Bars and flats are in IS 6603.',
          'Mistake: comparing two prices when one is for hot-rolled and the other for h9 bar.',
        ],
        cta: CTA('304 round bar'),
      },
    ],
    sources: [A276, A484, IS6603, ISO1035, ISO2862, BLUEBOOK],
  },

  '316-stainless-steel-round-bar': {
    updated: U,
    sections: [
      {
        h2: '316, 316L or 316Ti: Which Bar?',
        paragraphs: [
          'Take 316L for welded parts and 316 for parts that are only machined. Take 316Ti when the drawing names it, or when a welded part works hot, from about 425 °C upwards. All three have 2 to 3% molybdenum, so they resist pits about equally.',
        ],
        table: {
          caption: 'The three 316 bars. Carbon and titanium: ASTM A276-24a. Strength of softened bar, minimum: IS 6603:2001',
          head: ['', '316', '316L', '316Ti'],
          rows: [
            ['Numbers', 'S31600, 1.4401', 'S31603, 1.4404', 'S31635, 1.4571'],
            ['Carbon', '0.08% max', '0.030% max', '0.08% max'],
            ['Titanium', '–', '–', '5 × (C + N) to 0.70%'],
            ['Yield strength', '210 MPa', '200 MPa', '220 MPa'],
            ['Tensile strength', '490 MPa', '440 MPa', '490 MPa'],
            ['Indian name', 'X04Cr17Ni12Mo2', 'X02Cr17Ni12Mo2', 'X04Cr17Ni12Mo2Ti'],
          ],
        },
        bullets: [
          'Bars marked 316/316L meet both grades and suit most orders.',
          'More on the titanium grade: [316Ti](/316ti-stainless-steel-flange/).',
        ],
      },
      {
        h2: 'What Does "Marine Grade" Really Promise?',
        paragraphs: [
          'Sea air, yes. Sea water, only with care. Carpenter rates its own 316/316L bar like this:',
        ],
        table: {
          caption: 'Carpenter\'s rating of 316/316L bar. It serves to compare steels, and the maker recommends a test in the real liquid',
          head: ['Rating', 'Medium'],
          rows: [
            ['Excellent', 'Humid air'],
            ['Good', 'Salt spray, nitric acid, acetic acid'],
            ['Moderate', 'Sea water, sulphuric acid, phosphoric acid, caustic soda, sour oil and gas'],
          ],
        },
        bullets: [
          'A deck fitting that the rain washes is a good use for 316. A pump shaft that stands in sea water is not. Look at [duplex bar](/duplex-steel-round-bar/) for that.',
          'The rating is for a clean surface. Carpenter lists scale, oil and foreign particles as things that must come off first.',
        ],
      },
      {
        h2: 'How Fast Can You Machine 316 Bar?',
        paragraphs: [
          'Slower than mild steel, and with a feed that never stops. The chips are long and tough. Where a tool rubs without cutting, the surface hardens and the next cut suffers. These are careful starting values:',
        ],
        table: {
          caption: 'Starting values for 316/316L bar from the Carpenter data sheet, converted to metric',
          head: ['Operation', 'High-speed steel', 'Carbide', 'Coated carbide', 'Feed per turn'],
          rows: [
            ['Turning, 3.8 mm deep', '31 m/min', '107 m/min', '137 m/min', '0.38 mm'],
            ['Turning, 0.6 mm deep', '37 m/min', '122 m/min', '160 m/min', '0.18 mm'],
            ['Drilling a 12 mm hole', '15–18 m/min', '34 m/min', '43 m/min', '0.15–0.18 mm'],
          ],
        },
        bullets: [
          'Use tools with a chip breaker, clamped short and stiff.',
          'Raise the speed in small steps and watch the edge of the tool.',
        ],
      },
      {
        h2: 'What Goes in the Enquiry, and What Do You Check?',
        paragraphs: [
          'Copy and change: "Round bar, ASTM A276 Type 316L, annealed, centreless ground, 40 mm h9, 4 m lengths, 12 bars (about 480 kg), for shafts in brackish water, EN 10204 3.1 certificate, PMI on every length."',
        ],
        bullets: [
          'Molybdenum of 2 to 3% on the analyser separates 316 from 304. By eye nobody can.',
          'A hand-held XRF analyser does not read carbon. To confirm the L, read the certificate: 0.030% or less.',
          'For 316Ti the analyser must show titanium.',
          'Mistake: ordering "316" for a welded frame in a wet place. The metal beside the weld can rust first. Write 316L.',
          'Tolerances for hot-rolled and bright bar are the same as for [304 bar](/304-stainless-steel-round-bar/).',
        ],
        cta: CTA('316 round bar'),
      },
    ],
    sources: [A276, IS6603, CART316, SUPRA],
  },

  '310-stainless-steel-round-bar': {
    updated: U,
    sections: [
      {
        h2: '310, 310S or 314: Which Bar Is It?',
        paragraphs: [
          'Order 310S if the bar will be welded. Plain 310 may hold three times as much carbon, and a weld does not like carbon. The European number 1.4841 is a third steel. It belongs to 314, which has more silicon, but it is often offered as "310".',
        ],
        table: {
          caption: 'Three heat-resistant bars that get mixed up. Limits from ASTM A276-24a, European numbers from Outokumpu',
          head: ['Grade', 'UNS', 'European number', 'Carbon', 'Silicon'],
          rows: [
            ['310S', 'S31008', '1.4845', '0.08% max', '1.50% max'],
            ['310', 'S31000', '–', '0.25% max', '1.50% max'],
            ['314', 'S31400', '1.4841', '0.25% max', '1.50–3.00%'],
          ],
        },
        bullets: [
          'Chromium is 24–26% and nickel 19–22% in both 310 grades.',
          'For pipe there is no such choice: [310S pipe](/310s-stainless-steel-seamless-pipe/) is the usual grade.',
        ],
      },
      {
        h2: 'How Much Weight Can a Hot 310S Bar Carry?',
        paragraphs: [
          'Much less than a cold one, and less with every year. Steel under load in a furnace stretches slowly until it breaks. This is called creep. The table shows the weight at which an average bar breaks:',
        ],
        table: {
          caption: 'Average breaking weight of a 310S bar in a straight pull, in kg. Calculated from the creep values in the Outokumpu Therma data sheet',
          compact: true,
          head: ['Bar', '700 °C, 10,000 h', '700 °C, 100,000 h', '800 °C, 100,000 h', '900 °C, 100,000 h'],
          rows: [
            ['10 mm', '320', '144', '56', '24'],
            ['16 mm', '820', '370', '143', '61'],
            ['20 mm', '1,280', '576', '224', '96'],
            ['25 mm', '2,000', '900', '350', '150'],
            ['32 mm', '3,280', '1,480', '574', '246'],
          ],
        },
        bullets: [
          'These are breaking weights, not safe loads. The designer divides them by a safety factor.',
          '100,000 hours are eleven years without a stop, 10,000 hours about fourteen months.',
          'From 700 to 900 °C a bar loses five sixths of this strength. Going from 16 to 20 mm gives 56% more.',
        ],
      },
      {
        h2: 'What Happens to a Hook After Months in the Furnace?',
        bullets: [
          'It gets longer. One metre of 310S bar grows 11 mm on the way to 600 °C, 15 mm to 800 °C and 20 mm to 1000 °C. Leave that space.',
          'It gets brittle. After long service between 600 and 900 °C the steel is still strong while hot, but it can snap when somebody hammers it cold.',
          'It cannot simply be bent straight. Outokumpu asks for a solution anneal at 1050 to 1150 °C before an embrittled part is straightened or repaired.',
          'Before a repair weld, grind off all scale. The filler is 25 20, the same type as the bar.',
          'New bars are bent hot between 1150 and 980 °C.',
        ],
      },
      {
        h2: 'What Goes in the Enquiry, and What Do You Check?',
        paragraphs: [
          'Copy and change: "Round bar, ASTM A276 Type 310S, solution annealed, hot rolled and pickled, 20 mm, cut to 1,200 mm, 150 pieces (about 450 kg), for furnace hangers at 900 °C in clean flue gas, EN 10204 3.1 certificate, PMI on every length."',
        ],
        bullets: [
          'Always write the temperature and the gas. In sulphur gas without air a nickel steel is the wrong choice; the table on our [310S pipe page](/310s-stainless-steel-seamless-pipe/) shows the limits.',
          'The analyser settles the grade in seconds: 25% chromium and 20% nickel. 304 shows about 18 and 8.',
          'More than 1.5% silicon means the bar is 314.',
          'Mistake: 304 hooks at 900 °C. Outokumpu gives 800 °C in air as the limit even for 304H.',
          'Mistake: asking for an IS 6603 certificate. That Indian bar standard has no 310. Name ASTM A276.',
        ],
        cta: CTA('310 round bar'),
      },
    ],
    sources: [A276, THERMA, OKGRADES, IS6603],
  },

  '347-stainless-steel-round-bar': {
    updated: U,
    sections: [
      {
        h2: 'Which Standard Covers 347 and 347H Bar?',
        paragraphs: [
          'ASTM A276 lists 347 but not 347H. For 347H the bar standard is ASTM A479, which is also the one for boilers and pressure vessels. A certificate that says "347H to A276" names a line that is not there.',
        ],
        table: {
          caption: 'The niobium bars and their titanium neighbour. From ASTM A276-24a, A479-23a and A484-24',
          head: ['', '347', '347H', '321'],
          rows: [
            ['UNS number', 'S34700', 'S34709', 'S32100'],
            ['Bar standard', 'A276 or A479', 'A479', 'A276 or A479'],
            ['Carbon', '0.08% max', '0.04–0.10%', '0.08% max'],
            ['Stabiliser', 'Nb, 10 × C to 1.10%', 'Nb, 8 × C to 1.10%', 'Ti, 5 × (C + N) to 0.70%'],
            ['Anneal at least at', '1040 °C', '1050 °C, or 1095 °C after cold work', '1040 °C'],
            ['Grain size', 'No limit for the grade', 'No. 7 or coarser', 'No limit for the grade'],
          ],
        },
        bullets: [
          'Choose 347H only when the designer calculates with creep, usually above 540 °C. For everything else 347 is enough.',
        ],
      },
      {
        h2: 'How Strong Is a 347 Bar When It Is Hot?',
        paragraphs: [
          'At 650 °C it still has about two thirds of its cold yield strength. Rolled Alloys measured these values in short tests:',
        ],
        table: {
          caption: 'Typical strength of 347 in short tests, Rolled Alloys data sheet, converted to MPa',
          compact: true,
          head: ['Temperature', 'Yield', 'Tensile'],
          rows: [
            ['20 °C', '252', '643'],
            ['204 °C', '252', '507'],
            ['427 °C', '205', '479'],
            ['538 °C', '189', '438'],
            ['649 °C', '169', '361'],
            ['732 °C', '157', '271'],
            ['816 °C', '128', '182'],
          ],
        },
        bullets: [
          'Rolled Alloys calls the grade useful up to 816 °C (1500 °F).',
          'A bolt or a stem that stays loaded for years needs creep values instead. They are on our [347H pipe page](/seamless-pipes/ss-347h-seamless-pipe/).',
        ],
      },
      {
        h2: 'What Must Happen After Forging or Welding?',
        bullets: [
          'Forging: heat to 1149–1232 °C and stop at 927 °C. Cool the piece in water or anneal it, or it will not have its full corrosion resistance (Carpenter).',
          'Anneal: 1010–1093 °C with water quench. The bar is then at about 150 HB. Heat treatment cannot make 347 harder; only cold work can.',
          'Stabilising: for service up to about 871 °C, Carpenter suggests an extra step at 843–899 °C. It ties up the carbon before the part goes to work.',
          'Annealing above 1065 °C can weaken this protection. ASTM A484 mentions an ASTM A262 Practice E test on a sensitised sample to check it.',
          'Welding: filler ER347, low heat, little restraint. A niobium steel cracks more easily in the hot weld than 321 does (ATI).',
        ],
      },
      {
        h2: 'Does 347 Machine Like 304?',
        paragraphs: [
          'Nearly. Carpenter describes tough, stringy chips and advises stiff tools with the heaviest cut the machine allows. A light cut only polishes the surface and hardens it. With carbide tools the cutting speed can be two to three times that of high-speed steel.',
        ],
      },
      {
        h2: 'What Goes in the Enquiry, and What Do You Check?',
        paragraphs: [
          'For 347: "Round bar, ASTM A276 Type 347, annealed, peeled, 50 mm, 3 m lengths, 10 bars (about 470 kg), EN 10204 3.1 certificate showing C and Nb, PMI on every length."',
          'For 347H: "Round bar, ASTM A479 Type 347H, hot finished, annealed at 1050 °C or hotter, grain size No. 7 or coarser on the certificate …"',
        ],
        bullets: [
          'Niobium on the analyser, printed as Nb or Cb. With 0.05% carbon, 347 needs at least 0.50%.',
          'For 347H: carbon of 0.04% or more, the anneal temperature and the grain size. All three must be on paper.',
          'Mistake: 347 for a wet, salty place. Carpenter rates it "restricted" for sea water. Take [316](/316-stainless-steel-round-bar/) or duplex.',
          'Mistake: mixing leftovers of 321 and 347. They look the same and need different filler.',
        ],
        cta: CTA('347 round bar'),
      },
    ],
    sources: [A276, A479, A484, RA347, CART347, ATI321],
  },

  '17-4-ph-stainless-steel-round-bar': {
    updated: U,
    sections: [
      {
        h2: 'In Which Condition Should the Bar Arrive?',
        paragraphs: [
          'If there is a lot to machine, buy condition A and age the finished part. If there is little to machine, buy the bar already aged. 17-4 PH gets its strength from this ageing, a mild heat treatment at 480 to 620 °C.',
        ],
        table: {
          caption: 'What each condition means for the workshop. Cutting speeds with high-speed steel from the Carpenter data sheet',
          head: ['Bar condition', 'Good for', 'Watch out'],
          rows: [
            ['A (solution annealed)', 'Parts with much turning and drilling; it cuts like 304, at 24–29 m/min', 'Must be aged before use'],
            ['H1025 to H1150', 'Parts that go into service as they are', 'Slower to cut, 18–23 m/min for H1075 to H1150'],
            ['H900', 'The highest strength', 'Hard to cut and sensitive to cracking in salt water'],
            ['H1150-M', 'The easiest cutting of all', 'Lowest strength; to make it stronger, the whole heat treatment must be repeated'],
          ],
        },
        bullets: [
          'ASTM A564, the bar standard, says that parts may be machined in condition A and then aged without danger of cracking or distortion.',
          'Never put a part into service in condition A. The [17-4 flange page](/17-4-ph-steel-flange/) explains why.',
        ],
      },
      {
        h2: 'How Is 17-4 PH Aged, and How Strong Does It Get?',
        paragraphs: [
          'One step in the furnace, then cooling in air. The lower the temperature, the stronger and the less tough the steel:',
        ],
        table: {
          caption: 'Ageing steps with minimum values of AMS 5604, as printed by ATI. ASTM A564 has its own table for bars, so have the values for your diameter confirmed in writing',
          head: ['Condition', 'Furnace', 'Time', 'Yield, MPa', 'Tensile, MPa', 'Hardness, HRC'],
          rows: [
            ['H900', '482 °C', '1 hour', '1170', '1310', '40–47'],
            ['H925', '496 °C', '4 hours', '1070', '1170', '38–45'],
            ['H1025', '552 °C', '4 hours', '1000', '1070', '35–42'],
            ['H1075', '579 °C', '4 hours', '860', '1000', '33–39'],
            ['H1100', '593 °C', '4 hours', '790', '965', '32–38'],
            ['H1150', '621 °C', '4 hours', '725', '930', '28–37'],
          ],
        },
        bullets: [
          'ATI allows only 5 °C up or down. Ask the heat treater for the furnace chart.',
          'The part gets slightly smaller. A shaft of 60 mm × 800 mm loses 0.02–0.04 mm in diameter and 0.3–0.5 mm in length at H900, and about twice as much at H1150.',
        ],
      },
      {
        h2: 'What Does the Extra Strength Buy You?',
        paragraphs: [
          'A thinner part for the same pull, but not a stiffer one. This is the load at which a 25 mm bar starts to stretch for good:',
        ],
        table: {
          caption: 'Load at yield of a 25 mm round bar in a straight pull. Calculated from minimum values: 316 from IS 6603, 2205 bar from EN 10088-3, 17-4 PH from the table above',
          compact: true,
          head: ['Bar', 'Yield, MPa', 'Load, kN', 'In tonnes'],
          rows: [
            ['316', '210', '103', '10.5'],
            ['Duplex 2205', '450', '221', '22.5'],
            ['17-4 PH, H1150', '725', '356', '36.3'],
            ['17-4 PH, H1025', '1000', '491', '50.0'],
            ['17-4 PH, H900', '1170', '574', '58.5'],
          ],
        },
        bullets: [
          'Strength is not stiffness. A long, thin shaft in 17-4 PH bends just as much as one in 316 of the same size.',
          'Carpenter reports good resistance to stress corrosion cracking from H1025 upwards. So do not take H900 only because it has the biggest number.',
          'ASTM A564 names 315 °C as the usual upper temperature.',
        ],
      },
      {
        h2: 'What Goes in the Enquiry, and What Do You Check?',
        paragraphs: [
          'Copy and change: "Round bar, ASTM A564 Type 630 (UNS S17400), condition H1075, cold finished, 50 mm h9, 3 m lengths, 10 bars (about 460 kg), ageing temperature and hardness on the EN 10204 3.1 certificate, PMI on every length."',
        ],
        bullets: [
          'A hardness test alone can fool you. Condition A is typically at 36 HRC, and so is H1075 (Carpenter). Only the certificate shows whether the bar was aged.',
          'The analyser must show 3 to 5% copper. The copper is what hardens this steel.',
          'A magnet sticks firmly to 17-4 PH in every condition. That is normal.',
          'Mistake: asking for an IS 6603 certificate. The Indian bar standard covers only steels that do not age-harden.',
          'Mistake: replacing 316 by 17-4 PH in sea water. Carpenter rates 316 "moderate" there and 17-4 PH "restricted".',
          'Mistake: ordering "17-4 PH, hard" without the H-number.',
        ],
        cta: CTA('17-4 PH round bar'),
      },
    ],
    sources: [A564, C630, ATI174, IS6603, FORTA, CART316],
  },

  'duplex-steel-round-bar': {
    updated: U,
    sections: [
      {
        h2: 'Is 1.4462 a Duplex or a Super Duplex?',
        paragraphs: [
          'Duplex. 1.4462 is the European number of 2205. A steel is called super duplex when its pitting number (PRE) is 40 or more. ASTM A276 demands at least 41 for S32750 and at least 40 for S32760. 2205 reaches about 35.',
        ],
        table: {
          caption: 'Names for the same steels on drawings and quotations',
          head: ['Drawing says', 'UNS number', 'European number', 'Forging grade', 'Family'],
          rows: [
            ['2205, older version', 'S31803', '1.4462', 'F51', 'Duplex'],
            ['2205', 'S32205', '1.4462', 'F60', 'Duplex'],
            ['2507', 'S32750', '1.4410', 'F53', 'Super duplex'],
            ['Zeron 100 type', 'S32760', '1.4501', 'F55', 'Super duplex'],
          ],
        },
        bullets: [
          'F51 and F53 are names for forgings (ASTM A182). For a bar write the UNS number with ASTM A276 or A479.',
          'S32205 is the better order for 2205. It guarantees more molybdenum and nitrogen, and it also meets S31803.',
        ],
      },
      {
        h2: 'How Much Thinner Can a Duplex Shaft Be?',
        paragraphs: [
          'About a fifth thinner than in 316 for the same twist or bend, and about a third thinner for a straight pull. 2205 bar has at least 450 MPa yield strength. 316 bar has 210 MPa.',
        ],
        table: {
          caption: 'Diameter in 2205 that yields at the same load as a 316 bar. Calculated from 210 MPa (IS 6603) and 450 MPa (EN 10088-3)',
          compact: true,
          head: ['316 bar, mm', '2205, twist or bend', '2205, straight pull'],
          rows: [
            ['25', '19.4', '17.1'],
            ['40', '31.0', '27.3'],
            ['50', '38.8', '34.2'],
            ['80', '62.1', '54.7'],
            ['100', '77.6', '68.3'],
          ],
        },
        bullets: [
          'A shaft that is limited by twist or bend then weighs about 40% less.',
          'But it is also less stiff. At 78% of the diameter it bends about 2.8 times as far. If the shaft must stay straight, keep the old diameter.',
          'Super duplex 2507 bar goes further, with 530 MPa.',
        ],
      },
      {
        h2: 'Why Does a Thick Duplex Bar Need Extra Tests?',
        paragraphs: [
          'Because the middle cools last. A duplex steel that cools too slowly forms hard, brittle phases, and nobody sees them from outside. That is why ASTM A484 asks for a water quench for S32205.',
        ],
        bullets: [
          'Order supplement S6 of ASTM A479. It is a test for these phases, and it is done only when the order names it.',
          'An impact test finds the same fault. Alleima promises at least 100 J on average at 20 °C for its big 2205 bars (260 to 425 mm), and reports 43 J as typical at −50 °C.',
          'Agree where the sample is taken. A piece from the skin says little about the middle.',
        ],
      },
      {
        h2: 'Can You Use 2205 Bar in Sour Service?',
        paragraphs: [
          'Yes, within limits. For annealed and water-quenched 2205, Alleima quotes NACE MR0175 / ISO 15156: up to 232 °C, with a hydrogen sulphide pressure of at most 0.1 bar. For refineries, NACE MR0103 limits the hardness to 28 HRC. Your engineer decides, and the standard has to stand in the order.',
        ],
      },
      {
        h2: 'What Goes in the Enquiry, and What Do You Check?',
        paragraphs: [
          'Copy and change: "Round bar, ASTM A479 UNS S32205, solution annealed and water quenched, peeled, 60 mm, 3 m lengths, 6 bars (about 400 kg), supplement S6, hardness 28 HRC max, EN 10204 3.1 certificate, PMI on every length."',
        ],
        bullets: [
          'Analyser: 22% chromium with 5–6% nickel is 2205. 25% with 7% is 2507.',
          'Magnet: it sticks firmly, because roughly half of the steel is ferrite. That rules out annealed 304 and 316, but it does not prove the grade.',
          'Workshop: give your tool supplier the grade and the hardness from the certificate, and ask for starting values. Alleima advises the same for its 2205 bars.',
          'Mistake: "duplex bar" without a number. The offers will be for different steels.',
          'Mistake: long service above 280 °C. The steel loses toughness.',
          'Pipes and fittings in the same grades: [2205 pipe](/seamless-pipes/duplex-2205-seamless-pipe/) and [duplex fittings](/duplex-pipe-fittings/).',
        ],
        cta: CTA('duplex round bar'),
      },
    ],
    sources: [A276, A479, A484, A182, BAR2205, FORTA, IS6603],
  },

  // ---- coil, shims, decorative sheet ----
  'stainless-steel-coil': {
    updated: U,
    sections: [
      {
        h2: 'What Do You Write on a Stainless Coil Order?',
        paragraphs: [
          'Eight things: grade, standard, thickness, width, finish, edge, inside diameter and the heaviest coil your machine can lift. Many enquiries forget the last two. Then the coil arrives and does not fit the decoiler.',
          'Copy and change: "SS 316L cold-rolled coil, ASTM A240 S31603, 1.50 mm × 1250 mm, finish 2B, mill edge, inside diameter 508 mm, at most 5 t per coil, 20 t in total, EN 10204 3.1 certificate with results from both coil ends."',
        ],
        bullets: [
          'Give the thickness in millimetres, never as a gauge number. ASTM A480 calls the gauge number an "archaic term", because its meaning is not agreed.',
          'Coil narrower than 600 mm is called strip. For strip, say whether the slit edge must be free of burrs.',
        ],
      },
      {
        h2: 'Which Grades Can You Order as Coil?',
        id: 'grades',
        paragraphs: [
          'Everything from 304 to super duplex. All of them follow ASTM A240, except 17-4 PH, which has its own sheet and strip standard, ASTM A693.',
        ],
        table: {
          caption: 'Stainless coil by grade. Numbers from ASTM A240-23a and Outokumpu; the last column is the thickness we offer',
          head: ['Grade', 'UNS number', 'European number', 'Take it for', 'Thickness'],
          rows: [
            ['304, 304L', 'S30400, S30403', '1.4301, 1.4307', 'Tanks, kitchens, general work', '0.3–6 mm'],
            ['316', 'S31600', '1.4401', 'Salt air and mild chemicals', '0.3–6 mm'],
            ['316L', 'S31603', '1.4404', 'The same, welded', '0.3–4 mm'],
            ['316Ti', 'S31635', '1.4571', 'Welded parts that run hot and wet', '0.3–4 mm'],
            ['310S', 'S31008', '1.4845', 'Furnace parts and heat shields', '0.5–4 mm'],
            ['321', 'S32100', '1.4541', 'Welded parts for hot, dry service', '0.5–4 mm'],
            ['347', 'S34700', '1.4550', 'Welded parts for hot service, also wet', 'As quoted'],
            ['904L', 'N08904', '1.4539', 'Strong acids', '0.3–4 mm'],
            ['Duplex 2205', 'S32205', '1.4462', 'High strength plus salt water', '0.5–4 mm'],
            ['Super duplex 2507', 'S32750', '1.4410', 'Sea water', '0.5–3 mm'],
            ['17-4 PH', 'S17400', '1.4542', 'Thin parts that must be very strong', '0.1–3 mm'],
          ],
        },
        bullets: [
          'Asked for plain "310"? ASTM A240 lists only 310S and 310H.',
          'F51, F53, F55 and F60 are names for forgings. On a coil order write S32205 or S32750.',
          'Usual widths go up to 1500 mm, for 2205 up to 1250 mm and for 2507 up to 1000 mm.',
        ],
      },
      {
        h2: 'SS 347 Coil and Strip: When Is 321 Not Enough?',
        id: 'ss-347',
        paragraphs: [
          'When the part gets hot and later also wet. Both steels protect the metal beside a weld. But ATI, which rolls both, reports that 321 loses far more corrosion resistance than 347 after time between 427 and 816 °C. It prefers 347 for watery media.',
        ],
        bullets: [
          'The niobium in 347 strip must be at least ten times the carbon and at most 1.00% (ASTM A240). The analyser shows it in seconds. 321 shows titanium instead.',
          'Typical parts are exhaust manifolds and expansion joints.',
          'Weld thin strip with little heat. Niobium steels crack more easily in the hot weld than titanium steels do (ATI).',
          'Do not order a mirror finish in 321, 347 or 316Ti. The Indian standard IS 6911 says that finish No. 8 is not applicable to steels with titanium or niobium.',
        ],
      },
      {
        h2: 'How Many Metres of Coil Are in One Tonne?',
        paragraphs: [
          'Divide 1,000,000 by width × thickness × 7.93. Use millimetres for both sizes. A coil of 1.5 mm × 1250 mm gives 67 metres per tonne.',
        ],
        table: {
          caption: 'Metres per tonne of 304 coil, calculated with 7.93 g/cm³',
          compact: true,
          head: ['Thickness', '1000 mm wide', '1219 mm', '1250 mm', '1500 mm'],
          rows: [
            ['0.3 mm', '420', '345', '336', '280'],
            ['0.5 mm', '252', '207', '202', '168'],
            ['0.8 mm', '158', '129', '126', '105'],
            ['1.0 mm', '126', '103', '101', '84'],
            ['1.2 mm', '105', '86', '84', '70'],
            ['1.5 mm', '84', '69', '67', '56'],
            ['2.0 mm', '63', '52', '50', '42'],
            ['3.0 mm', '42', '34', '34', '28'],
            ['4.0 mm', '32', '26', '25', '21'],
          ],
        },
      },
      {
        h2: 'Will the Coil Fit Your Decoiler?',
        paragraphs: [
          'Divide the coil weight by its width and look up the diameter. A 5-tonne coil, 1250 mm wide, has 4 kg per mm of width. On a 508 mm bore it is about 950 mm across.',
        ],
        table: {
          caption: 'Outside diameter of a tightly wound 304 coil in mm, calculated. A real coil is a little bigger',
          compact: true,
          head: ['kg per mm of width', 'Bore 508 mm', 'Bore 610 mm'],
          rows: [
            ['2', '760', '830'],
            ['4', '950', '1010'],
            ['6', '1110', '1160'],
            ['8', '1240', '1290'],
            ['10', '1370', '1410'],
            ['15', '1630', '1670'],
            ['20', '1860', '1890'],
          ],
        },
      },
      {
        h2: 'How Much May the Thickness Differ?',
        paragraphs: [
          'By 0.08 mm on a 1.0 mm coil, if the order names the Indian standard IS 6911. That sounds small, but you buy by weight and use metres. Ten tonnes of 1.0 mm × 900 mm coil are 1,401 m long. If the steel is really 1.08 mm thick, you get 1,297 m.',
        ],
        table: {
          caption: 'Allowed thickness difference (±) for cold-rolled strip in coils, in mm. Selected from IS 6911:1992, Table 15',
          compact: true,
          head: ['Thickness', 'Under 250 mm wide', '250–500 mm', '500–1000 mm', '1000–1250 mm'],
          rows: [
            ['0.3', '0.03', '0.04', '0.04', '–'],
            ['0.5', '0.04', '0.04', '0.05', '0.05'],
            ['0.8', '0.06', '0.07', '0.08', '0.08'],
            ['1.0', '0.07', '0.08', '0.08', '0.09'],
            ['1.5', '0.09', '0.11', '0.12', '0.12'],
            ['2.0', '0.10', '0.12', '0.15', '0.15'],
            ['3.0', '0.15', '0.17', '0.20', '0.25'],
          ],
        },
        bullets: [
          'For close work write your own limit in the order, for example 1.00 mm +0 / −0.05 mm.',
        ],
      },
      {
        h2: 'Cold Rolled or Hot Rolled Coil?',
        paragraphs: [
          'Thin coil is always cold rolled. In thicker sizes you can choose. Hot-rolled coil is dull and rough and suits tanks and frames. Cold-rolled coil is smooth and closer to size. The table shows the ranges of one large mill, where hot-rolled coil starts at 2.4 mm.',
        ],
        table: {
          caption: 'What Outokumpu rolls, by finish. It shows what is normal to ask for; our quotation names what we can supply',
          compact: true,
          head: ['Finish', 'Thickness', 'Width up to'],
          rows: [
            ['Cold rolled, 2B', '0.25–8.0 mm', '2032 mm'],
            ['Cold rolled, 2D', '0.4–6.35 mm', '1524 mm'],
            ['Bright annealed, BA (2R)', '0.25–3.5 mm', '1524 mm'],
            ['Polished', '0.5–4.0 mm', '1524 mm'],
            ['Hot rolled, 1D', '2.4–12.7 mm', '2032 mm'],
          ],
        },
        bullets: [
          'What each finish code means is on our [sheets, plates and coils](/sheets-plates-coils/) page.',
        ],
      },
      {
        h2: 'What Do You Check When the Coil Arrives?',
        bullets: [
          'Read the marking near the outer end before the crane lifts the coil: heat number, grade, size.',
          'Weigh it. Compare the weighbridge with the tag and with the metres you need.',
          'Test the alloy at the outer end now and at the inner end when the coil is used up.',
          'Look at both edges for dents from the forks and at the outer wraps for water stains.',
          'On the certificate, find hardness values from both coil ends. ASTM A480 asks for them. If they differ by more than 5 HRB, it also wants a tensile test at each end.',
          'Mistake: ordering a 10-tonne coil for a 5-tonne crane.',
        ],
        cta: CTA('coil'),
      },
    ],
    sources: [A240, A480, IS6911, ATI321, OKCOLD, OKHOT, OKGRADES],
  },

  'stainless-steel-shims': {
    updated: U,
    sections: [
      {
        h2: 'Which Shim Thickness Do You Need?',
        paragraphs: [
          'Measure the gap with a feeler gauge and fill it with as few pieces as you can. A pack of many thin shims works like a spring, and the machine moves again. With six thicknesses you can build every gap up to 1.80 mm, in steps of 0.05 mm, from four pieces or fewer.',
        ],
        table: {
          caption: 'Building a gap from 0.05, 0.10, 0.20, 0.50, 1.00 and 2.00 mm shims',
          compact: true,
          head: ['Gap', 'Pieces', 'Stack'],
          rows: [
            ['0.15 mm', '2', '0.10 + 0.05'],
            ['0.35 mm', '3', '0.20 + 0.10 + 0.05'],
            ['0.65 mm', '3', '0.50 + 0.10 + 0.05'],
            ['0.85 mm', '4', '0.50 + 0.20 + 0.10 + 0.05'],
            ['1.35 mm', '4', '1.00 + 0.20 + 0.10 + 0.05'],
            ['1.75 mm', '4', '1.00 + 0.50 + 0.20 + 0.05'],
            ['2.40 mm', '3', '2.00 + 0.20 + 0.20'],
          ],
        },
        bullets: [
          'Measure at every corner of the foot. If the four values differ, a flat shim will not cure the problem.',
          'For one thick gap, order one thick piece instead of a pile.',
        ],
      },
      {
        h2: 'How Exact Is a 0.10 mm Shim?',
        paragraphs: [
          'In the normal class it may be anything from 0.09 to 0.11 mm. ISO 9445-1 has two closer classes: fine (F) and precision (P). They cost more, so ask for them only where the gap needs it.',
        ],
        table: {
          caption: 'Allowed thickness difference (±) in mm for cold-rolled strip under 125 mm wide. Selected from ISO 9445-1:2009, Table 1',
          compact: true,
          head: ['Thickness', 'Normal', 'Fine (F)', 'Precision (P)'],
          rows: [
            ['0.05', '0.005', '0.003', '0.002'],
            ['0.10', '0.010', '0.008', '0.006'],
            ['0.15', '0.015', '0.010', '0.008'],
            ['0.20', '0.015', '0.012', '0.008'],
            ['0.25', '0.017', '0.012', '0.009'],
            ['0.50', '0.030', '0.020', '0.014'],
            ['1.00', '0.035', '0.030', '0.020'],
            ['2.00', '0.050', '0.035', '0.025'],
          ],
        },
        bullets: [
          'Wide strip is less exact. Between 250 and 600 mm width, normal 0.10 mm strip may differ by 0.020 mm.',
          'Below 0.05 mm the standard gives no values. Agree the tolerance in the order.',
        ],
      },
      {
        h2: 'Which Grade of Shim: 304, 316, 302 or 409M?',
        paragraphs: [
          '304 is right for most machine feet indoors. Take 316 near the sea and in chemical plants. The other names on the market need a second look:',
        ],
        table: {
          caption: 'Shim grades. Chromium, nickel and carbon limits from ASTM A240-23a',
          head: ['Grade', 'What it is', 'Our advice'],
          rows: [
            ['304, 304L', '18–20% chromium, 8–12% nickel', 'The normal choice. 304L if the shim is tack-welded'],
            ['316, 316L', 'With 2–3% molybdenum', 'Salt air, brine, chemicals'],
            ['316Ti', '316 with titanium', 'Only if the drawing names it'],
            ['302', 'Up to 0.15% carbon, a little stronger after hard rolling', 'Spring-like shims'],
            ['303', 'A bar steel for turned parts', 'Not listed in ASTM A240 as sheet or strip. Take 304 or 302'],
            ['409M', 'A trade name for steel of the 409 type, with about 10.5–12.5% chromium', 'Magnetic, and it rusts sooner than 304. Dry places only'],
          ],
        },
        bullets: [
          'For 409M ask for the UNS number. ASTM A240 has several steels of this kind, for example S40900, S40977 and S41003.',
        ],
      },
      {
        h2: 'Soft or Hard Shim Strip?',
        paragraphs: [
          'Soft (annealed) strip is easy to cut and to punch. Hard-rolled strip springs back and resists dents, but it is hard to cut by hand. ASTM A666 covers both. If the order says nothing, expect annealed.',
        ],
        bullets: [
          'Machine feet: annealed 304 is enough, because a flat shim is only pressed.',
          'Spring washers and clips: hard-rolled 301, 302 or 304. European orders name EN 10151, the standard for spring strip.',
          'Hard-rolled 304 pulls a magnet lightly. That is normal.',
        ],
      },
      {
        h2: 'How Many Shims Do You Get From One Kilogram?',
        table: {
          caption: 'Weight and yield of 304 shim strip, calculated with 7.93 g/cm³',
          compact: true,
          head: ['Thickness', 'kg per m²', 'Metres per kg, 100 mm wide', 'One piece 100 × 100 mm'],
          rows: [
            ['0.05 mm', '0.40', '25.2', '4 g'],
            ['0.10 mm', '0.79', '12.6', '8 g'],
            ['0.20 mm', '1.59', '6.3', '16 g'],
            ['0.25 mm', '1.98', '5.0', '20 g'],
            ['0.50 mm', '3.97', '2.5', '40 g'],
            ['1.00 mm', '7.93', '1.3', '79 g'],
            ['2.00 mm', '15.86', '0.6', '159 g'],
          ],
        },
      },
      {
        h2: 'What Goes in the Enquiry, and What Do You Check?',
        paragraphs: [
          'For a roll: "SS 304 shim strip, annealed, 0.10 mm × 100 mm, tolerance ISO 9445-1 fine (F), edges free of burrs, 4 rolls of 25 m (about 8 kg), EN 10204 3.1 certificate."',
          'For cut shims: "SS 316 slotted shims, 0.50 mm, 75 × 75 mm, slot 18 mm wide for M16 bolts, 100 pieces, as per drawing."',
        ],
        bullets: [
          'Measure with a micrometer. A vernier calliper cannot separate 0.10 from 0.12 mm.',
          'Stack ten pieces, measure the stack and divide by ten. If the result is higher than one piece alone, there are burrs.',
          'A burr of 0.05 mm turns a 0.10 mm shim into 0.15 mm.',
          'Mistake: ordering by gauge number. The same number means different thicknesses to different people.',
          'Mistake: painted or rusty feet under a new shim. Clean them first, or you measure the paint.',
        ],
        cta: CTA('shims'),
      },
    ],
    sources: [ISO9445, A240, A666, A480, OKSTRIP, BLUEBOOK],
  },

  'stainless-steel-decorative-sheet': {
    updated: U,
    sections: [
      {
        h2: 'Which Decorative Finish Fits Your Job?',
        paragraphs: [
          'Decide by who will touch the sheet. Gold and other colours suit walls, signs and frames that nobody scrubs. Patterns such as linen hide small scratches, so they suit lifts and counters. A brushed sheet is the easiest one to repair.',
        ],
        table: {
          caption: 'Decorative stainless finishes compared',
          head: ['Finish', 'How it is made', 'Good for', 'Weak point'],
          rows: [
            ['Gold, rose gold, blue, black', 'A thin coloured layer on the finished sheet', 'Walls, door frames, signs, columns', 'A deep scratch shows the steel and cannot be polished out'],
            ['Mirror (No. 8)', 'Polished until it reflects', 'Ceilings, columns, lift doors', 'Shows every dent and fingerprint'],
            ['Brushed: hairline, No. 4', 'Ground in one direction', 'Lift cabins, kitchens, cladding', 'All sheets must run the same way'],
            ['Linen', 'A pattern of dots and dashes rolled into the sheet, like woven cloth', 'Lift cabins, counters, covers', 'A later sheet from another mill may not match'],
            ['Water ripple', 'Waves pressed into the sheet with a mould', 'Ceilings and feature walls', 'Not flat, so joints and fixings need planning'],
          ],
        },
        bullets: [
          'Outokumpu, which rolls linen sheet, says the pattern stays intact even when the sheet is formed.',
          'It also says that a polished surface is easier to restore after welding than a mill finish or a pattern.',
        ],
      },
      {
        h2: 'Is Gold Stainless Steel Sheet Really Gold?',
        paragraphs: [
          'No. The colour is a very thin, hard layer, usually titanium nitride, laid on the steel in a vacuum chamber. The trade calls this PVD. It is not paint, but it is also not solid: under it is normal stainless steel.',
        ],
        bullets: [
          'Weld first and colour afterwards. The heat of a weld destroys the colour.',
          'Cut edges show bare steel. Plan a fold, a frame or a trim.',
          'Colour can sit on a mirror, a brushed or a patterned sheet. Always name both, for example "gold on hairline".',
          'Look at the sample in the light of the finished room. Colours on steel change a little with the viewing angle.',
          'Clean with water, mild soap and a soft cloth. No steel wool and no scouring powder.',
        ],
      },
      {
        h2: 'What Steel Is Under the Colour: 304, 316L or 201?',
        paragraphs: [
          'You cannot see it, so ask for it in writing. A very cheap offer may be 201, a steel that saves nickel. Three numbers on the certificate tell the grades apart:',
        ],
        table: {
          caption: 'Chemistry limits in ASTM A240-23a',
          compact: true,
          head: ['Grade', 'Chromium', 'Nickel', 'Manganese', 'Magnet'],
          rows: [
            ['304', '18–20%', '8–11%', '2% max', 'No'],
            ['316L', '16–18%', '10–14%', '2% max', 'No'],
            ['201', '16–18%', '3.5–5.5%', '5.5–7.5%', 'No'],
            ['430', '16–18%', '0.75% max', '1% max', 'Sticks'],
          ],
        },
        bullets: [
          'Have the alloy tested on the back of the sheet, where there is no colour.',
          'Indoors 304 is enough. Near the sea take 316L, which has 2 to 3% molybdenum.',
        ],
      },
      {
        h2: 'How Many Sheets Do You Need for a Wall?',
        paragraphs: [
          'Count in full sheets that all stand the same way. Example: a lift lobby wall is 6.0 m wide and 2.4 m high. A 4 × 8 ft sheet covers 1.219 m of width, so you need five sheets. Do not turn the last one to save material. The grain would run across, and everybody sees it.',
        ],
        table: {
          caption: 'Weight of one flat sheet in kg, calculated with 7.93 g/cm³',
          compact: true,
          head: ['Thickness', '4 × 8 ft (1219 × 2438 mm)', '4 × 10 ft (1219 × 3048 mm)'],
          rows: [
            ['0.6 mm', '14.1', '17.7'],
            ['0.8 mm', '18.9', '23.6'],
            ['1.0 mm', '23.6', '29.5'],
            ['1.2 mm', '28.3', '35.4'],
            ['1.5 mm', '35.4', '44.2'],
            ['2.0 mm', '47.1', '58.9'],
          ],
        },
        bullets: [
          'A thin sheet shows every bump of the wall behind it. Fix it on a flat board.',
          'Order spare sheets together with the job. A sheet from a later lot may look different.',
        ],
      },
      {
        h2: 'What Goes in the Enquiry, and What Do You Check?',
        paragraphs: [
          'Copy and change: "Decorative sheet, SS 304, gold on hairline, 1.0 mm × 1219 × 2438 mm, 20 sheets (about 470 kg), grain along the 2438 mm side, protective film on the face, colour as approved sample, EN 10204 3.1 certificate for the steel."',
        ],
        bullets: [
          'Put every sheet beside the approved sample before you peel the film.',
          'Check that the arrow or the grain runs the same way on all sheets.',
          'Peel the film soon after fixing. Sunlight bakes the glue onto the steel.',
          'Mistake: cutting with a disc that was used on mild steel. Its iron dust will rust on the new sheet.',
          'Mistake: ordering "mirror gold" by photo only. Ask for a piece in your hand.',
          'Plain sheets and mill finishes: [sheets, plates and coils](/sheets-plates-coils/).',
        ],
        cta: CTA('decorative sheet'),
      },
    ],
    sources: [A240, OKDECO],
  },
  // ---- dairy union, alloy fasteners, U clamp, stud bolts ----
  'dairy-fittings/sms-unions': {
    updated: U,
    sections: [
      {
        h2: 'Is Your Union SMS, DIN or Indian Standard?',
        paragraphs: [
          'Open the union and look at the seal. An SMS 1145 union has a flat face and a square seal ring. A DIN 11851 union has a cone, and the back of its ring is rounded. A union to the Indian standard IS 3382 has a trapezoid (ACME) thread. The three do not screw together, even in the same nominal size.',
        ],
        bullets: [
          'The nut alone proves nothing. IS 3382 draws a hexagon nut but also allows round and slotted ones.',
          'Best proof: the old part, its drawing, or the make and type of the machine. A photo of the open union beside a ruler also helps us.',
          'Tube sizes differ too. A 2-inch SMS union takes 51 mm tube, a DN 50 DIN union takes 53 mm tube. The [dairy fittings page](/dairy-fittings/) lists all three tube series.',
        ],
      },
      {
        h2: 'What Does a Caliper Show on an Indian Standard Union?',
        paragraphs: [
          'Measure the outside of the male thread. If it is 64.1 mm, you hold a union for 50.8 mm tube to IS 3382. If your figure is not in the table, the union is SMS, DIN or something else, and you should not order by IS 3382.',
        ],
        table: {
          caption: 'Main sizes of dairy unions and bends in mm, from IS 3382:1965, reaffirmed in 2000',
          compact: true,
          head: ['Tube outside', 'Male thread outside', 'Nut across flats', 'Seal ring outside', 'Bend, centre to face'],
          rows: [
            ['25.4', '37.1–37.2', '46', '32.5', '55'],
            ['38.1', '50.5–50.6', '61', '46', '70'],
            ['50.8', '64.1–64.2', '76', '59.5', '82'],
            ['63.5', '77.6–77.7', '91', '73', '105'],
            ['76.2', '91.1–91.2', '106.5', '86.5', '110'],
          ],
        },
        bullets: [
          'All five sizes have the same thread pitch, 3.175 mm.',
          'The seal ring is rubber, 7 mm thick, with a hardness of about 85 IRHD.',
        ],
      },
      {
        h2: 'Do You Need the Whole Union or Only One Part?',
        paragraphs: [
          'A complete union has four parts. Write "complete" on the order, or name the parts. Otherwise one supplier quotes four parts and the next one quotes two, and you compare the wrong numbers.',
        ],
        table: {
          caption: 'The four parts of a dairy union and the damage that makes you replace each one',
          head: ['Part', 'What it does', 'Replace it when'],
          rows: [
            ['Male part', 'Sits on one tube end and carries the outside thread', 'The thread is dented or worn'],
            ['Liner', 'Sits on the other tube end and presses on the seal', 'A scratch runs across the sealing face'],
            ['Nut', 'Slides over the liner and pulls the joint together', 'The spanner slips or the thread is worn'],
            ['Seal ring', 'Closes the joint', 'It is hard, flat or cracked'],
          ],
        },
      },
      {
        h2: 'Weld Ends or Expanded Ends?',
        paragraphs: [
          'Weld ends are the normal choice for a new line. Expanded ends are pressed onto the tube with rollers, without heat. IS 3382 has both, and the bodies differ, so the order must say which. The length from face to centre of a bend is the same in both.',
        ],
        bullets: [
          'Slide the nut onto the tube before the liner is welded or expanded. Afterwards it no longer goes on.',
          'Take the seal ring out before you weld.',
        ],
      },
      {
        h2: 'What Do You Write on the Order?',
        bullets: [
          'SMS: "SMS 1145 union, complete, 316L, weld ends for 51 mm tube, wall 1.2 mm, inside polished, seal for milk at 90 °C and caustic cleaning, 120 pieces, EN 10204 3.1 certificate."',
          'DIN: "DIN 11851 union DN 50, complete, 304, weld ends for tube 53 × 1.5 mm, 60 pieces."',
          'Spare parts: "Seal rings for IS 3382 union, tube size 50.8 mm, 200 pieces."',
          'Steel: 304 for milk and water, 316L where salt or acid cleaning reaches the joint.',
          'Seal: tell us the product, the highest temperature and the cleaning liquid. The rubber is chosen from these three.',
        ],
        cta: CTA('dairy union'),
      },
      {
        h2: 'What Do You Check When Unions Arrive?',
        bullets: [
          'Screw one new nut by hand onto an old male part from your plant. It must run freely over the full thread.',
          'Look along the sealing faces under a lamp. A scratch from the inside to the outside will leak.',
          'Put the weld end against your tube. Inside and outside must be flush.',
          'Feel the inside. IS 3382 asks for milk surfaces polished with emery of 220 grit or finer. If your plant needs an Ra figure, write it on the order.',
          'Mistake: "dairy union, 2 inch" with no standard. Three different unions fit that text.',
          'Mistake: forcing a DIN nut onto an SMS thread. It holds for one turn and ruins both parts.',
        ],
      },
    ],
    sources: [IS3382],
  },
  'incoloy-800h-fasteners': {
    updated: U,
    sections: [
      {
        h2: 'Incoloy 800 or 800H: Which Bolt for Which Temperature?',
        paragraphs: [
          'Take Incoloy 800 when the bolt stays below about 600 °C. Take 800H when it runs hotter for months or years. Nickel, chromium and iron are the same in both. The difference is carbon, grain size and annealing. Coarse grains make 800H stretch more slowly under a steady load in the heat.',
        ],
        table: {
          caption: 'Incoloy 800, 800H and 800HT for bolts, from the Special Metals bulletin',
          head: ['Point', '800', '800H', '800HT'],
          rows: [
            ['UNS number', 'N08800', 'N08810', 'N08811'],
            ['Carbon', '0.10% max', '0.05–0.10%', '0.06–0.10%'],
            ['Aluminium plus titanium', '0.30–1.20%', '0.30–1.20%', '0.85–1.20%'],
            ['Grain size, ASTM number', 'No rule', '5 or lower', '5 or lower'],
            ['Annealed at about', '980 °C', '1150 °C', '1150 °C'],
            ['Limit in the first ASME code case', '593 °C', '816 °C', 'Came later'],
          ],
        },
        bullets: [
          'Cold, the order turns round: 800 is the stronger bolt at room temperature.',
        ],
      },
      {
        h2: 'How Much Does an 800H Stud Still Hold at Red Heat?',
        paragraphs: [
          'Much less than when it is cold. An M16 stud breaks at about 84 kN at room temperature. At 705 °C a steady pull of 8.6 kN breaks it after 100,000 hours, which is 11 years.',
        ],
        table: {
          caption: 'Steady load in kN that breaks an 800H stud after 100,000 hours. Worked out by us from the rupture strength in the Special Metals bulletin and the stress area of the thread. These are breaking loads, not working loads',
          compact: true,
          head: ['Metal temperature', 'M12', 'M16', 'M20', 'M24'],
          rows: [
            ['650 °C', '7.6', '14.1', '22.0', '31.7'],
            ['705 °C', '4.6', '8.6', '13.5', '19.4'],
            ['760 °C', '3.1', '5.8', '9.1', '13.0'],
            ['815 °C', '2.2', '4.1', '6.4', '9.2'],
            ['870 °C', '1.4', '2.7', '4.2', '6.0'],
          ],
        },
        bullets: [
          'Your engineer sets the safety margin. Never design with the cold strength.',
          'From 650 to 760 °C the stud loses more than half of its load. Measure the bolt temperature, not the gas temperature.',
          'Need more load? Use thicker studs or more of them.',
        ],
      },
      {
        h2: 'Why Is the Joint Loose After the First Shutdown?',
        paragraphs: [
          'Because hot metal under load slowly gets longer. This is called creep. The stud stretches a little, the clamping force falls, and when everything is cold the nuts turn by hand.',
        ],
        bullets: [
          'Check every nut after the first cooling, and again at each planned stop.',
          'Use the same alloy for stud, nut and washer. 100 mm of 800H grows by 1.4 mm between 20 and 800 °C. Metals that grow by different amounts pull at the thread.',
          'Threads of nickel and stainless alloys can seize. Use an anti-seize paste made for your temperature.',
        ],
      },
      {
        h2: 'Which Standard Do You Write for 800H Bolts?',
        paragraphs: [
          'Order them by the bar: ASTM B408, UNS N08810 for 800H or N08800 for 800. ASTM A193, the usual stud standard, lists no 800H. So the alloy, the annealing and the grain size must stand in your order.',
        ],
        bullets: [
          '"Stud bolts, Incoloy 800H, UNS N08810, bar to ASTM B408, annealed at 1149 °C or higher, grain size ASTM 5 or coarser, M20 × 180 mm, each with 2 nuts in N08810, EN 10204 3.1 certificate with grain size, 48 sets."',
          '"Hex bolts, Incoloy 800, UNS N08800, bar to ASTM B408, annealed, M12 × 60, with nut and washer in N08800, EN 10204 3.1 certificate, 500 sets."',
          'The flange beside it: [Incoloy 800H flange](/flanges/incoloy-800h-flange/). It also compares 800H with 310 and 309 in furnace gas.',
        ],
        cta: CTA('fastener'),
      },
      {
        h2: 'How Do You Tell 800H From 800 When the Box Arrives?',
        bullets: [
          'Not with an analyser. It sees the same nickel, chromium and iron in both.',
          'Read three lines on the certificate: carbon 0.05–0.10%, grain size 5 or a lower number, annealing temperature.',
          'Match the heat number on the bag with the certificate. Keep the bags closed until the bolts are used, because small bolts often carry no heat number.',
          'Run a nut over the whole thread by hand.',
          'Mistake: filling a gap in an 800H joint with plain 800 bolts from the shelf. They look the same and give way first.',
        ],
      },
    ],
    sources: [SM800H, A193],
  },
  'nickel-200-fasteners': {
    updated: U,
    sections: [
      {
        h2: 'When Does a Joint Need Pure Nickel Bolts?',
        paragraphs: [
          'When the bolt itself gets wet with caustic soda: inside an evaporator, a tank, an agitator or a heater. Outside a flange the caustic does not touch the bolts, and strong steel studs do that job better. Nickel resists caustic soda at every strength, but it is a soft metal for a bolt.',
        ],
        bullets: [
          'Nickel flanges are soft too. Put washers under steel nuts so that they do not dig in.',
        ],
      },
      {
        h2: 'Annealed or Cold-Drawn Nickel: Which Bolt Holds More?',
        paragraphs: [
          'Cold drawn. Its lowest yield strength is 275 MPa, against 105 MPa for annealed nickel. An annealed M16 bolt starts to stretch at 16 kN and a cold-drawn one at 43 kN. A B7 steel stud of the same size starts at 113 kN.',
        ],
        table: {
          caption: 'Load in kN at which a Nickel 200 bolt starts to stretch and at which it breaks. Worked out by us from the lowest values for rod and bar in the Special Metals bulletin',
          compact: true,
          head: ['Size', 'Annealed: stretches', 'Annealed: breaks', 'Cold drawn: stretches', 'Cold drawn: breaks'],
          rows: [
            ['M10', '6', '22', '16', '26'],
            ['M12', '9', '32', '23', '38'],
            ['M16', '16', '60', '43', '71'],
            ['M20', '26', '93', '67', '110'],
            ['M24', '37', '134', '97', '159'],
          ],
        },
        bullets: [
          'These are typical values, not guaranteed ones. Write the minimum from your drawing on the order and ask for the tensile test.',
        ],
      },
      {
        h2: 'Nickel 200 or Nickel 201 Bolts?',
        paragraphs: [
          'Look at the hottest hour, not at the average day. Up to 315 °C take 200. Above that take 201. It has only 0.02% carbon, against 0.15% in 200. In the heat the carbon of Nickel 200 can turn into graphite, and the bolt becomes brittle.',
        ],
        bullets: [
          'ASME accepts 201 up to 677 °C in pressure vessels.',
          '201 is also a little softer. Its lowest yield strength is 240 MPa when cold drawn and 70 MPa when annealed.',
        ],
      },
      {
        h2: 'How Much of the Bolt Is Left After Ten Years in Caustic?',
        paragraphs: [
          'More than 90% for most sizes. In 50% caustic at 130 °C nickel loses about 0.028 mm a year on each side. After ten years an M16 bolt is 0.56 mm thinner and has lost 8% of its strength.',
        ],
        table: {
          caption: 'Share of the strength that a nickel bolt loses in ten years, in clean caustic soda. Worked out by us from corrosion rates in the Special Metals bulletin',
          compact: true,
          head: ['Caustic soda', 'Loss a year', 'M10', 'M16', 'M24'],
          rows: [
            ['50%, 90 °C', '0.014 mm', '6%', '4%', '3%'],
            ['50%, 130 °C', '0.028 mm', '13%', '8%', '5%'],
            ['75%, 120 °C', '0.025 mm', '11%', '7%', '5%'],
          ],
        },
        bullets: [
          'Thin bolts lose a bigger share, so take one size more in hot caustic.',
          'Chlorates in the caustic make the loss bigger. Tell us if your caustic holds them.',
          'Other fluids that attack nickel are on the [Nickel 200 flange](/flanges/nickel-200-flange/) page.',
        ],
      },
      {
        h2: 'What Do You Write on the Order?',
        bullets: [
          '"Hex bolts, Nickel 200, UNS N02200, bar to ASTM B160, cold drawn, yield strength 275 MPa minimum, M12 × 50, with nut and washer in N02200, EN 10204 3.1 certificate with tensile test, 300 sets."',
          '"Stud bolts, Nickel 201, UNS N02201, carbon 0.02% max, bar to ASTM B160, annealed, M16 × 120 mm, each with 2 nuts in N02201, EN 10204 3.1 certificate, 80 sets."',
          'Never write only "nickel bolts". Many shops then send steel bolts with a thin nickel coat.',
        ],
        cta: CTA('fastener'),
      },
      {
        h2: 'How Do You Check Nickel Bolts on Arrival?',
        bullets: [
          'Hold a magnet to one. Pure nickel sticks at room temperature.',
          'Test the alloy: 99.0% nickel or more. A plated steel bolt shows iron as soon as you file one spot.',
          'Read the carbon on the certificate: 0.15% at most for 200, 0.02% for 201. An analyser does not show it.',
          'Look for dented threads. Soft bolts suffer when they travel loose in a box.',
          'Mistake: tightening nickel bolts with the torque for steel studs. The annealed bolt stretches long before.',
        ],
      },
    ],
    sources: [SMNI, A193],
  },
  'titanium-grade-2-fasteners': {
    updated: U,
    sections: [
      {
        h2: 'Grade 2 or Grade 5 Titanium Bolts?',
        paragraphs: [
          'Take Grade 5 when the bolt must be strong and light. Take Grade 2 when it sits in brine, acid or wet chlorine and the load is small. Grade 2 is pure titanium. Grade 5 holds about 6% aluminium and 4% vanadium. That makes it more than twice as strong, but strong acids attack it sooner.',
        ],
      },
      {
        h2: 'Is a Titanium Bolt Stronger Than a Stainless Bolt?',
        paragraphs: [
          'Only in Grade 5. An M16 bolt in Grade 2 breaks at 54 kN, the common A4-70 stainless bolt at 110 kN and a Grade 5 bolt at 140 kN. Never replace A4-70 bolts with Grade 2 bolts of the same size without a new calculation.',
        ],
        table: {
          caption: 'Lowest breaking load in kN. Worked out by us from the minimum tensile strength (345, 700 and 895 MPa) and the stress area of the thread',
          compact: true,
          head: ['Size', 'Titanium Grade 2', 'Stainless A4-70', 'Titanium Grade 5'],
          rows: [
            ['M8', '13', '26', '33'],
            ['M10', '20', '41', '52'],
            ['M12', '29', '59', '75'],
            ['M16', '54', '110', '140'],
            ['M20', '84', '171', '219'],
            ['M24', '122', '247', '315'],
          ],
        },
        bullets: [
          'Weight: 100 mm of M16 stud weighs about 70 g in titanium and 125 g in 316.',
          'Heat: Grade 2 loses about 40% of its strength by 200 °C. Grade 5 stays strong to about 316 °C and is used up to 399 °C (Rolled Alloys).',
        ],
      },
      {
        h2: 'What Happens to the Steel Beside a Titanium Bolt?',
        paragraphs: [
          'Where the joint gets wet, the steel rusts faster and the titanium stays clean. How bad it is depends on the areas. A few titanium bolts in a big steel plate do little harm. Steel bolts in a big titanium part are eaten quickly.',
        ],
        bullets: [
          'So use titanium bolts in titanium parts, or keep the joint dry with a coating or sleeves and washers that do not conduct.',
          'Steel under cathodic protection beside titanium needs a check by your corrosion engineer: titanium can take up hydrogen there (ATI).',
        ],
      },
      {
        h2: 'Why Do Titanium Nuts Get Stuck?',
        paragraphs: [
          'Titanium rubs on titanium, the surfaces weld together, and the nut stops for good. This is called galling. It happens when a nut is turned fast on a dry thread. Stainless bolts have the same problem.',
        ],
        bullets: [
          'Put anti-seize paste on the thread and under the nut.',
          'Turn the nut by hand first, then slowly with a spanner. No impact wrench.',
          'If it gets stiff, stop. Turn it back, clean both threads and start again.',
        ],
      },
      {
        h2: 'Where Must Titanium Bolts Not Be Used?',
        bullets: [
          'Dry chlorine gas. Titanium can catch fire in it. Wet chlorine is fine for Grade 2.',
          'Hydrofluoric acid and other fluorides.',
          'Pure oxygen.',
          'Methanol, for Grade 5: it can crack. The same goes for red fuming nitric acid.',
        ],
      },
      {
        h2: 'What Do You Write on the Order?',
        paragraphs: [
          'Inch bolts from 1/4 to 1-1/2 inch follow ASTM F468, their nuts ASTM F467. For metric or bigger studs, order the bar: ASTM B348 with the grade.',
        ],
        bullets: [
          '"Hex bolts ASTM F468, titanium Grade 2, 1/2 in UNC × 2 in, with nuts to ASTM F467 in Grade 2, EN 10204 3.1 certificate, 200 sets."',
          '"Stud bolts, titanium Grade 5, UNS R56400, bar to ASTM B348, annealed, M16 × 140 mm, each with 2 nuts in Grade 5, EN 10204 3.1 certificate with tensile test, 60 sets."',
        ],
        cta: CTA('fastener'),
      },
      {
        h2: 'How Do You Check Titanium Bolts on Arrival?',
        bullets: [
          'Weigh one. It has a little over half the weight of the same bolt in stainless steel.',
          'Test the alloy. Grade 5 shows 3.5–4.5% vanadium, Grade 2 shows none.',
          'A magnet does not stick to either grade.',
          'Store the two grades apart. They look the same, but one carries less than half the load.',
        ],
      },
    ],
    sources: [RATIG, RATI2, RA64, ATITI],
  },
  'inconel-601-fasteners': {
    updated: U,
    sections: [
      {
        h2: 'When Is Inconel 601 the Right Furnace Bolt?',
        paragraphs: [
          'When the bolt stands in hot air and is heated and cooled again and again. The aluminium in 601 keeps the scale on the metal, and Special Metals reports good results up to 1200 °C. In gas that adds carbon, take Inconel 600. In both cases the bolt carries only a small part of its cold strength.',
        ],
      },
      {
        h2: '601, 600, 800H or 310S: Which Alloy for Your Furnace Bolts?',
        table: {
          caption: 'Four alloys for furnace bolts. Data from Special Metals and Outokumpu. Carbon test: 25 hours at 1095 °C in hydrogen with 2% methane',
          head: ['Alloy', 'Take it for', 'Watch out for', 'Carbon gained in the test'],
          rows: [
            ['Inconel 601', 'Hot air with many heating cycles', 'Gas that adds carbon', '3.67 mg/cm²'],
            ['Inconel 600', 'Gas that adds carbon', 'Hot gas with sulphur', '2.78 mg/cm²'],
            ['Incoloy 800H', 'A steady load for years; strength figures up to 100,000 hours are published', 'Hot gas with sulphur', '5.33 mg/cm²'],
            ['310S', 'Hot air up to 1050 °C', 'Gas that adds carbon', '18.35 mg/cm² (type 310)'],
          ],
        },
        bullets: [
          'Pages for the others: [Inconel 600 fasteners](/inconel-600-fasteners/), [Incoloy 800H fasteners](/incoloy-800h-fasteners/) and [310S round bar](/310-stainless-steel-round-bar/).',
        ],
      },
      {
        h2: 'Annealed or Solution Treated: What Do You Write?',
        paragraphs: [
          'Below about 540 °C write "annealed", because the bolt is then stronger. Above it write "solution treated". That bolt is softer when cold but lasts longer when hot. The strongest bolt in the store is not the best one in the furnace.',
        ],
        table: {
          caption: 'An M16 bolt of alloy 601 at room temperature. Worked out by us from typical test results in the Special Metals bulletin',
          compact: true,
          head: ['Bar heated at', 'Stretches at', 'Breaks at', 'Use it'],
          rows: [
            ['980 °C, annealed', '71 kN', '121 kN', 'Below 540 °C'],
            ['1090 °C, annealed', '45 kN', '116 kN', 'Below 540 °C'],
            ['1180 °C, solution treated', '32 kN', '94 kN', 'Above 540 °C'],
          ],
        },
        bullets: [
          'How much strength is left at 100 to 500 °C is shown on the [Inconel 601 flange](/flanges/inconel-601-flange/) page.',
        ],
      },
      {
        h2: 'Why Do Bolts in a 310S Furnace Joint Work Loose?',
        paragraphs: [
          'Because 310S grows more than 601. Heated to 1000 °C, 100 mm of 310S gets 2.0 mm longer and 100 mm of 601 only 1.7 mm. The flanges push against the bolt and stretch it. When the joint is cold again, the bolt is too long and the nut is loose.',
        ],
        bullets: [
          'Check the nuts after the first cooling.',
          'Leave some play in slots and holes so that parts can move.',
          'Use nuts and washers of the same alloy as the bolt.',
        ],
      },
      {
        h2: 'Does 601 Turn Brittle After Months of Heat?',
        paragraphs: [
          'No. Special Metals kept bars at 540 to 650 °C for 1,000 hours. In the impact test afterwards they still took 121 to 127 J.',
        ],
      },
      {
        h2: 'What Do You Write on the Order?',
        paragraphs: [
          'Order bar to ASTM B166, UNS N06601. ASTM A193 does not list the alloy, so the heat treatment must stand in your text.',
        ],
        bullets: [
          '"Stud bolts, Inconel 601, UNS N06601, bar to ASTM B166, solution treated, M16 × 150 mm, each with 2 nuts and 2 washers in N06601, EN 10204 3.1 certificate that names the heat treatment, 120 sets."',
          '"Hex bolts, Inconel 601, UNS N06601, annealed, M10 × 40, with nut in N06601, EN 10204 3.1 certificate, 400 sets."',
        ],
        cta: CTA('fastener'),
      },
      {
        h2: 'What Do You Check When the Bolts Arrive?',
        bullets: [
          'Chromium 21–25% on the analyser. A figure of 14–17% means alloy 600.',
          'Aluminium 1.0–1.7% on the certificate. Without it the scale does not hold.',
          'The heat treatment line, with the temperature.',
          'Mistake: ordering by strength alone. The mill then sends the fine-grained bar, which is the weaker one in the heat.',
          'Mistake: taking 1200 °C as a load limit. It is the limit for scale.',
        ],
      },
    ],
    sources: [SM601, SM800H, THERMA, OKGRADES],
  },
  'stainless-steel-u-clamp': {
    updated: U,
    sections: [
      {
        h2: 'Which U Clamp Fits Your Pipe?',
        paragraphs: [
          'Order by the pipe, not by the rod. The legs must go over the real outside diameter, and a "2 inch" pipe measures 60.3 mm, not 50.8 mm. Tell us the pipe size, 304 or 316, and how thick the beam or plate under the pipe is. The table shows usual rods and hole distances.',
        ],
        table: {
          caption: 'U clamp for common pipe sizes. Selected from ISO 24200, the standard for pipe supports on offshore plants. Other makers use other sizes, so check your drawing before you drill',
          compact: true,
          head: ['Pipe size, inch', 'Pipe outside, mm', 'Rod', 'Distance of the two holes, mm'],
          rows: [
            ['1/2', '21.4', 'M8', '39'],
            ['1', '33.4', 'M8', '51'],
            ['1-1/2', '48.3', 'M10', '68'],
            ['2', '60.3', 'M10', '80'],
            ['3', '88.9', 'M12', '111'],
            ['4', '114.3', 'M16', '140'],
            ['6', '168.3', 'M16', '194'],
            ['8', '219.1', 'M20', '249'],
          ],
        },
      },
      {
        h2: 'Should the Clamp Grip the Pipe or Leave a Gap?',
        paragraphs: [
          'Leave a gap on most lines. The clamp then guides the pipe and lets it grow when it gets warm. ISO 24200 allows a gap of up to 3 mm and uses this type up to 8-inch pipe. A clamp without a gap holds the pipe fast. The same standard uses it only up to 4 inch.',
        ],
        bullets: [
          'With a gap nothing pulls on the nuts, so they need a lock. ISO 24200 asks for one more nut.',
          'Under the pipe the standard puts a 10 mm pad with a 2 mm PTFE layer, so that pipe and beam do not rub.',
          'Avoid U clamps where the line shakes hard, for example beside a piston compressor. The standard says so too.',
        ],
      },
      {
        h2: 'How Many U Clamps Does a Pipeline Need?',
        paragraphs: [
          'One at every support. A 2-inch water line needs a support at least every 3.0 m. For 100 m that makes 35 clamps. Add extra ones beside valves, flanges and bends.',
        ],
        table: {
          caption: 'Supports for 100 m of straight steel pipe. Worked out by us from the longest spans of ASME B31.1, as listed by Wermac for standard and heavier walls',
          compact: true,
          head: ['Pipe size, inch', 'Longest span, water', 'Clamps for 100 m', 'Longest span, gas or steam', 'Clamps for 100 m'],
          rows: [
            ['1', '2.1 m', '49', '2.7 m', '39'],
            ['2', '3.0 m', '35', '4.0 m', '26'],
            ['3', '3.7 m', '29', '4.6 m', '23'],
            ['4', '4.3 m', '25', '5.2 m', '21'],
            ['6', '5.2 m', '21', '6.4 m', '17'],
            ['8', '5.8 m', '19', '7.3 m', '15'],
          ],
        },
        bullets: [
          'Thin stainless pipe such as Schedule 10S bends more easily. Let your engineer set the span.',
        ],
      },
      {
        h2: '304 or 316 U Clamps?',
        paragraphs: [
          'Take 304 indoors and in normal town air. Take 316 near the sea, in chemical plants and where floors are washed with chlorine cleaners. The rod is thin and has a thread, so rust weakens it sooner than it weakens the pipe.',
        ],
        bullets: [
          'Do not hold stainless pipe with plain steel U-bolts. The rust runs down the pipe and leaves brown marks on it.',
          'Mixing is fine the other way round: a 304 clamp on a painted steel pipe with a plastic strip between them.',
        ],
      },
      {
        h2: 'What Do You Write on the Order?',
        bullets: [
          'Measure the inside width between the legs, not from centre to centre. Measure the inside height from the bend to the end of the legs.',
          '"U clamp, 316, for pipe 60.3 mm, rod M10, inside width 70 mm, inside height 110 mm, thread 45 mm on both legs, with 4 nuts, 4 washers and a saddle plate, 200 sets, EN 10204 3.1 certificate."',
          'Check the height: pipe + pad + beam + washers + nuts must fit between the bend and the end of the legs.',
        ],
        cta: CTA('U clamp'),
      },
      {
        h2: 'What Do You Check When the Clamps Arrive?',
        bullets: [
          'Put one over a piece of the real pipe and into the real holes before the whole box goes to site.',
          'Run a nut down both threads by hand.',
          'Look at the bend. There must be no crack and no flat spot.',
          'Test the alloy, not the magnet. Bent 304 can pull a magnet a little and is still 304. An analyser shows 2–3% molybdenum in 316 and hardly any in 304.',
          'Mistake: "2 inch U clamp". A 2-inch pipe is 60.3 mm and a 2-inch tube is 50.8 mm.',
          'Mistake: tightening a guide clamp until the pipe can no longer move.',
        ],
      },
    ],
    sources: [ISO24200, WMSPAN],
  },
  'fasteners/stud-bolts': {
    updated: U,
    sections: [
      {
        h2: 'Which Stud Bolt Grade Do You Need?',
        paragraphs: [
          'B7 is the normal stud for steel flanges. Take L7 for cold lines, B16 for hot steam, B7M where your specification limits the hardness, and B8 or B8M where the stud itself must not rust. The [flange bolt chart](/flange-bolt-chart/) shows the right grade and nut for each temperature.',
        ],
        table: {
          caption: 'Stud bolt grades side by side, up to 2-1/2 inch. Minimum strength and highest hardness from ASTM A193-24 and A320-24',
          head: ['Grade', 'Steel', 'Tensile, MPa', 'Yield, MPa', 'Hardness, max', 'What is special'],
          rows: [
            ['B7', 'Chromium-molybdenum', '860', '720', '321 HBW', 'Tempered at 593 °C or higher'],
            ['B7M', 'The same steel, softer', '690', '550', '235 HBW', 'Tempered at 620 °C or higher'],
            ['B16', 'Chromium-molybdenum-vanadium', '860', '725', '321 HBW', 'Tempered at 650 °C or higher'],
            ['L7', 'Chromium-molybdenum', '860', '725', '321 HBW', 'Impact test at −101 °C'],
            ['B8, B8M Class 1', '304 or 316', '515', '205', '223 HBW', 'Solution treated, soft'],
            ['B8M Class 2, up to 3/4 inch', '316, strain hardened', '760', '655', '321 HBW', 'Strength falls as the size goes up'],
          ],
        },
        bullets: [
          'B7 gets weaker in thick studs: 795 MPa tensile over 2-1/2 inch and 690 MPa over 4 inch.',
        ],
      },
      {
        h2: 'How Much Load Does One Stud Take?',
        paragraphs: [
          'A 3/4-inch B7 stud starts to stretch at about 155 kN. That is the weight of nearly 16 tonnes. A 304 stud of the same size, B8 Class 1, starts at 44 kN. So you cannot swap B7 for B8 without a new calculation.',
        ],
        table: {
          caption: 'Load in kN at which a stud starts to stretch / breaks. Worked out by us from the ASTM minimum strengths and the stress area of the thread, 8 threads per inch from 1 inch up',
          compact: true,
          head: ['Size, inch', 'B7', 'B8 or B8M Class 1', 'B8M Class 2'],
          rows: [
            ['1/2', '66 / 79', '19 / 47', '60 / 70'],
            ['5/8', '105 / 125', '30 / 75', '96 / 111'],
            ['3/4', '155 / 186', '44 / 111', '141 / 164'],
            ['7/8', '214 / 256', '61 / 153', '164 / 206'],
            ['1', '281 / 336', '80 / 201', '215 / 270'],
            ['1-1/8', '367 / 439', '105 / 263', '229 / 334'],
            ['1-1/4', '464 / 555', '132 / 332', '290 / 422'],
            ['1-1/2', '693 / 828', '197 / 496', '332 / 597'],
            ['2', '1287 / 1537', '366 / 921', '–'],
          ],
        },
      },
      {
        h2: 'Can One Stud Be Both B7 and L7?',
        paragraphs: [
          'Yes, if it was tested as L7. Both are chromium-molybdenum steel with the same minimum tensile strength up to 2-1/2 inch. The L7 stud has also passed an impact test at −101 °C, with 27 J on average. A B7 certificate does not show that test, so a B7 stud has no place in a cold line.',
        ],
        bullets: [
          'ASTM A320 wants nut material that is impact tested too. Order both together.',
          'Studs of 1/2 inch and thinner need no impact test unless you order supplement S1.',
        ],
      },
      {
        h2: 'Plain, Galvanised or PTFE Coated?',
        paragraphs: [
          'Plain, unless you order something else. ASTM A193 forbids any coating that the buyer did not ask for. So name the coating in the order: hot-dip galvanised, zinc plated or PTFE.',
        ],
        bullets: [
          'A coating makes the thread thicker. Order studs and nuts together so that they fit.',
          'It also changes the friction. The torque for a plain stud is wrong for a coated one.',
          'B8 and B8M need no coating against rust.',
        ],
      },
      {
        h2: 'What Do You Write on the Order?',
        bullets: [
          'Length: from the first full thread to the last, without the pointed ends. Lengths for every flange size are in the [bolt chart](/flange-bolt-chart/).',
          '"Stud bolts ASTM A193 B7, 3/4 in – 10 UNC × 110 mm, threaded over the full length, plain, each with 2 heavy hex nuts ASTM A194 2H, EN 10204 3.1 certificate, 500 sets."',
          '"Stud bolts ASTM A320 L7, 1 in – 8 UNC × 160 mm, each with 2 heavy hex nuts ASTM A194 Grade 7, impact tested, EN 10204 3.1 certificate, 240 sets."',
          '"Stud bolts ASTM A193 B8M Class 2, 5/8 in – 11 UNC × 95 mm, each with 2 heavy hex nuts ASTM A194 8M, EN 10204 3.1 certificate, 300 sets."',
          'Bolts, nuts and other standards are on the [stainless steel fasteners](/stainless-steel-fasteners/) page.',
        ],
        cta: CTA('stud bolt'),
      },
      {
        h2: 'What Do You Check When Studs Arrive?',
        bullets: [
          'Read the stamp on the end: the grade and the maker. A stud without a stamp does not go into a pressure joint.',
          'B8M must say Class 1 or Class 2 on the certificate. The load differs by up to three times.',
          'Measure the hardness of a few B7M studs. The limit is 235 HBW.',
          'L7: find the impact test with its temperature on the certificate.',
          'Run a nut over the whole length by hand.',
          'Mistake: B7 and B7M in one box. They look the same, and only the stamp tells them apart.',
        ],
      },
    ],
    sources: [A193, A320, WMSTUD],
  },
};
