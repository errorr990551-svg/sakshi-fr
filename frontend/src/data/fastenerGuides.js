// Page guides for the fastener pages, merged into FITTING_GUIDES and rendered by ProductPage.
// Each page's FAQs live in its FAQs field in products.json so the FAQPage schema matches the page.
// Every figure comes from a source listed in its guide, opened 2026-12-15: the ASTM A193-24 text on iTeh,
// ASTM store scope pages, the ISO 3506-1:2020 preview, and producer datasheets. Typical values are
// labelled typical; minimums name the document that sets them. Where no source gave a value, none is stated.

const CTA = { label: 'Request a fastener quotation', href: '/contact-us/' };

const A193 = 'https://standards.iteh.ai/catalog/standards/astm/cf1a947c-75b5-40c2-adfe-67e407e916cf/astm-a193-a193m-24';
const A194 = 'https://store.astm.org/a0194_a0194m-24.html';
const A320 = 'https://store.astm.org/a0320_a0320m-24.html';
const F593 = 'https://store.astm.org/f0593-22.html';
const F594 = 'https://store.astm.org/f0594-22.html';
const F468 = 'https://store.astm.org/f0468-23r26.html';
const F467 = 'https://store.astm.org/f0467-24.html';
const A1082 = 'https://store.astm.org/a1082_a1082m-26.html';
const A1014 = 'https://store.astm.org/a1014_a1014m-26.html';
const ISO3506 = 'https://cdn.standards.iteh.ai/samples/70045/fb49ed71dded4afab0e595bcdb6871e8/ISO-3506-1-2020.pdf';
const BOSSARD = 'https://media.bossard.com/-/media/bossard-group/website/documents/technical-resources/en/f_021_en.pdf';

const SMC_600 = 'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-600.pdf';
const SMC_625 = 'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-625.pdf';
const SMC_718 = 'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf';
const SMC_C276 = 'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-c-276.pdf';
const SMC_22 = 'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-22.pdf';
const SMC_400 = 'https://www.specialmetals.com/documents/technical-bulletins/monel-alloy-400.pdf';
const SMC_K500 = 'https://www.specialmetals.com/documents/technical-bulletins/monel-alloy-k-500.pdf';
const F468_23 = 'https://standards.iteh.ai/catalog/standards/astm/60cdf034-dce7-4a5f-b273-1481ddc8d8c5/astm-f468-23';
const A276 = 'https://standards.iteh.ai/catalog/standards/astm/2d2a554b-7f7b-4ee6-b06c-cb79d0c21794/astm-a276-a276m-24a';
const OK_FORTA = 'https://www.outokumpu.com/en/products/product-ranges/forta';
const SMC_825 = 'https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-825.pdf';
const ATI_2205 = 'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/duplex/ati_2205_tds_en_v4.pdf';
const ATI_2205_PAGE = 'https://www.atimaterials.com/Products/Pages/ati-2205.aspx';
const ATI_2304 = 'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/duplex/ati_2304_tds_en_v1.pdf';
const RA_Z100 = 'https://www.rolledalloys.com/wp-content/uploads/2022/07/ZERON-100_data-book-rolled-alloys.pdf';
const RA_A20 = 'https://www.rolledalloys.com/wp-content/uploads/2022/07/Alloy-20_data-shee-specifications-rolled-alloys-1.pdf';
const CT_20 = 'https://www.carpentertechnology.com/hubfs/7407324/Material%20Saftey%20Data%20Sheets/20CB-3%20(Alloy%2020).pdf';

const CHEM_HEAD = ['Element', 'Min %', 'Max %'];

export const FASTENER_GUIDES = {
  'stainless-steel-fasteners': {
    updated: '2026-12-24',
    sources: [A193, A194, A320, F593, F594, ISO3506, BOSSARD, A1082, F468, F467],
    sections: [
      {
        h2: 'Which Standard Should Your Stainless Steel Fasteners Follow?',
        paragraphs: [
          'A stainless bolt is defined by two things: the grade, which sets corrosion resistance, and the standard, which sets strength, testing and marking. Two 316 studs can differ threefold in yield strength, 30 ksi against 95 ksi at 3/4 in, depending on whether they were ordered to ASTM A193 Class 1 or Class 2. Pick the standard from the job, then the grade from what wets the joint.',
        ],
        table: {
          caption: 'Bolting standards by job (scopes from ASTM and ISO; see References)',
          head: ['Job', 'Standard', 'Stainless grades', 'What the standard adds'],
          rows: [
            ['Flange and pressure joints, high temperature or high pressure', 'ASTM A193 bolts and studs, ASTM A194 nuts', 'B8 (304), B8M (316); nuts Grade 8, 8M', 'Heat-treatment class, tensile and hardness limits'],
            ['Low-temperature service', 'ASTM A320', 'Austenitic grades such as B8 and B8M, and alloy steels such as L7', 'Low-temperature rules, with impact tests where the standard calls for them'],
            ['General corrosion service, 1/4 to 1-1/2 in', 'ASTM F593 bolts, ASTM F594 nuts', 'Group 1 (304 family), Group 2 (316, 316L)', 'Properties by alloy group and condition'],
            ['General service, metric M1.6 to M39', 'ISO 3506-1 bolts, ISO 3506-2 nuts', 'A2 (304 equivalent), A4 (316 equivalent), duplex D grades', 'Property class such as A4-70, and marking'],
            ['High-strength duplex or precipitation-hardening bolting', 'ASTM A1082', 'Duplex and PH stainless grades', 'Bolting rules, with bar to A276, A479 or A564'],
            ['Nonferrous bolts for general service', 'ASTM F468 bolts, ASTM F467 nuts', 'Nickel alloys and other nonferrous alloys', 'Inch sizes 0.250 to 1.500 in'],
          ],
        },
      },
      {
        h2: 'Which Grade: 304, 316, Duplex or Nickel Alloy?',
        paragraphs: [
          'Choose the grade from the fluid, the temperature and the bolt load. Each grade below has its own page with chemistry and strength tables.',
        ],
        bullets: [
          '[304 fasteners](/304-stainless-steel-fasteners/) (A193 B8, ISO A2): air, fresh water and mild process fluids without chlorides.',
          '[316 fasteners](/316-stainless-steel-fasteners/) (A193 B8M, ISO A4): 2.00–3.00% molybdenum improves resistance to chloride pitting, so use 316 where salt, brine or chloride-bearing fluid reaches the joint.',
          '[Duplex 2205](/duplex-2205-fasteners/) and [lean duplex 2304](/duplex-2304-fasteners/): much better resistance to chloride stress-corrosion cracking than 304 or 316, with higher strength. ASME limits both to 600 °F (316 °C).',
          '[Super duplex S32760](/super-duplex-s32760-fasteners/): PREN above 40, the highest of the stainless grades on this page.',
          'Nickel alloys: [Inconel 625](/inconel-625-fasteners/) for seawater and chloride service, [Inconel 718](/inconel-718-fasteners/) for high-strength bolting up to 1300 °F (704 °C), [Hastelloy C276](/hastelloy-c276-fasteners/) and [C22](/hastelloy-c22-fasteners/) for mixed acids and chlorides, [Monel 400](/monel-400-fasteners/) for hydrofluoric acid and flowing seawater, [alloy 20](/alloy-20-fasteners/) and [Incoloy 825](/incoloy-825-fasteners/) for sulfuric acid, and [Inconel 600](/inconel-600-fasteners/) for high-temperature oxidizing service.',
        ],
      },
      {
        h2: 'What to Write on the Order',
        paragraphs: [
          'An order for "SS 316 bolts" leaves the supplier to choose the standard, the strength and the nut. These lines cover the usual cases:',
        ],
        bullets: [
          'Write on the order (flange studs): ASTM A193 B8M Class 1 stud bolts, 3/4 in UNC × 120 mm, each with 2 heavy hex nuts ASTM A194 Grade 8M, EN 10204 3.1 certificate, qty __ sets.',
          'Write on the order (metric bolts): hex bolts ISO 4017 M12 × 50, ISO 3506-1 A4-70, with ISO 4032 nuts to ISO 3506-2 A4-70, EN 10204 3.1 certificate, qty __.',
          'Write on the order (inch bolts, general service): hex cap screws ASTM F593 Group 1 (304), 1/2 in UNC × 2 in, with ASTM F594 Group 1 nuts, EN 10204 3.1 certificate, qty __.',
        ],
        cta: CTA,
      },
      {
        h2: 'What to Check When Stainless Fasteners Arrive',
        bullets: [
          'Grade marks match the order: B8 or B8M on A193 stud ends, 8 or 8M on A194 nuts, and grade and class (for example A4-70) on ISO 3506 bolt heads.',
          'The EN 10204 3.1 certificate names the standard, grade and class, and its heat number matches the tags on each bag or box.',
          'For A193 Class 2, the certificate shows tensile and yield results for the diameter delivered, because Class 2 minimums fall as diameter rises.',
          'Nuts are the grade ordered. ASTM A194 does not allow grade substitution without the purchaser\'s permission.',
        ],
      },
      {
        h2: 'Mistakes That Get Bolting Rejected',
        bullets: [
          'Ordering "stainless bolts" with no standard. A commercial bolt may meet neither A193 nor ISO 3506.',
          'Pairing a B8M stud with a 304 nut, or the reverse. The joint is only as corrosion resistant as its weakest part.',
          'Expecting small-size strength from large Class 2 studs. B8M Class 2 yield falls from 95 ksi (3/4 in and under) to 50 ksi (over 1-1/4 to 1-1/2 in), and Class 2 stops at 1-1/2 in.',
          'Ordering strain-hardened (Class 2) bolting without reading Appendix X1 of A193, which the standard asks purchasers to understand first.',
          'Using duplex bolts above 600 °F (316 °C). ASME stops there because of 885 °F (475 °C) embrittlement.',
        ],
      },
    ],
  },

  '304-stainless-steel-fasteners': {
    updated: '2026-12-24',
    sources: [A193, A194, A320, F593, F594, ISO3506, BOSSARD],
    sections: [
      {
        h2: 'What Is SS 304 Called in Each Bolting Standard?',
        paragraphs: [
          'The same 304 chemistry carries a different name in each standard, and each name brings its own strength and test rules. ASTM A193 calls it B8 and fixes it at 18.0–20.0% chromium, 8.0–11.0% nickel and 0.08% carbon maximum (A193-24, Table 1).',
        ],
        table: {
          caption: 'Names for 304 fasteners by standard',
          head: ['Standard', 'Name for 304', 'Product', 'Service'],
          rows: [
            ['ASTM A193', 'B8 (Class 1, 1D, 2 or 2B); B8A for Class 1A', 'Bolts and studs', 'High temperature or high pressure'],
            ['ASTM A194', 'Grade 8', 'Nuts', 'High temperature or high pressure'],
            ['ASTM A320', 'B8', 'Bolts and studs', 'Low temperature'],
            ['ASTM F593 / F594', 'Group 1 (304, 304L and related alloys)', 'Bolts, screws and studs / nuts', 'General corrosion service, inch'],
            ['ISO 3506-1 / -2', 'A2 (corrosion resistance equivalent to 304)', 'Bolts, screws and studs / nuts', 'General service, metric'],
          ],
        },
      },
      {
        h2: 'B8 Class 1 or Class 2: How Strong Is Each Size?',
        paragraphs: [
          'Class 1 is carbide solution treated and has the same minimum strength at every diameter. Class 2 is solution treated and then strain hardened, which raises strength most in the smaller sizes. The figures are minimums from ASTM A193-24, Table 2.',
        ],
        table: {
          caption: 'ASTM A193 B8 minimum tensile / yield strength, ksi (A193-24, Table 2)',
          head: ['Diameter', 'Class 1', 'Class 2'],
          rows: [
            ['3/4 in and under', '75 / 30', '125 / 100'],
            ['Over 3/4 to 1 in', '75 / 30', '115 / 80'],
            ['Over 1 to 1-1/4 in', '75 / 30', '105 / 65'],
            ['Over 1-1/4 to 1-1/2 in', '75 / 30', '100 / 50'],
            ['Hardness, max', '223 HBW or 96 HRB (241 HBW or 100 HRB at 3/4 in and under)', '321 HBW or 35 HRC'],
          ],
        },
        bullets: [
          'Class 1 also needs 30% elongation and 50% reduction of area. Class 2 elongation runs from 12% (3/4 in and under) to 28% (over 1-1/4 to 1-1/2 in).',
          'For larger B8 studs, A193 Class 2B runs up to 3 in: 95/75 ksi for 2 in and under, falling to 80/55 ksi over 2-1/2 to 3 in.',
          'In SI units, Class 1 is 515 MPa tensile and 205 MPa yield.',
        ],
      },
      {
        h2: 'When Is 304 the Right Fastener?',
        paragraphs: [
          'Use 304 where the joint sees air, fresh water or mild process fluids without chlorides. Move to 316 (B8M) where salt, brine, bleach or chloride-bearing fluid reaches the joint: 316 carries 2.00–3.00% molybdenum and 304 carries none (A193-24, Table 1).',
        ],
        bullets: [
          'Which one when: 304 (B8, A2) for dry, indoor and fresh-water joints; [316 (B8M, A4)](/316-stainless-steel-fasteners/) once chlorides are present; [duplex 2205](/duplex-2205-fasteners/) when stress-corrosion cracking is the risk.',
          'Bolting a 316 flange with 304 studs leaves the studs as the least corrosion-resistant part of the joint. See [stainless steel flanges](/stainless-steel-flanges/) for flange grades.',
        ],
      },
      {
        h2: 'What to Write on the Order',
        bullets: [
          'Write on the order (pressure joint): ASTM A193 B8 Class 1 stud bolts, 5/8 in UNC × 100 mm, each with 2 heavy hex nuts ASTM A194 Grade 8, EN 10204 3.1 certificate, qty __ sets.',
          'Write on the order (metric, general service): hex bolts ISO 4017 M12 × 60, ISO 3506-1 A2-70, with ISO 4032 nuts to ISO 3506-2 A2-70, EN 10204 3.1 certificate, qty __.',
          'If a stud of 3/4 in or under needs more than Class 1 strength, write Class 2 and ask for tensile results for each diameter delivered.',
        ],
        cta: CTA,
      },
      {
        h2: 'Receiving Checks and Common Mistakes',
        bullets: [
          'Stud ends marked B8 and nuts marked 8, matching the certificate.',
          'Certificate chemistry inside the B8 limits: chromium 18.0–20.0%, nickel 8.0–11.0%, carbon 0.08% maximum.',
          'Hardness for Class 1: no higher than 223 HBW or 96 HRB, though A193 allows up to 241 HBW or 100 HRB at 3/4 in and under. Class 2: no higher than 321 HBW or 35 HRC.',
          'Mistake: treating A2-70 and B8 Class 1 as the same. A2-70 is a metric class with 700 MPa minimum tensile strength; B8 Class 1 is 75 ksi (515 MPa). They are different standards with different tests.',
          'Mistake: ordering Class 2 for a large stud. Over 1-1/4 to 1-1/2 in, B8 Class 2 yield is 50 ksi, half the 100 ksi of the small sizes.',
        ],
      },
    ],
  },

  '316-stainless-steel-fasteners': {
    updated: '2026-12-24',
    sources: [A193, A194, F593, F594, ISO3506, BOSSARD, ATI_2304, ATI_2205],
    sections: [
      {
        h2: 'What Does Molybdenum Change in a 316 Bolt?',
        paragraphs: [
          'ASTM A193 calls 316 bolting B8M. Against B8 (304) it trades about 2% chromium for 2.00–3.00% molybdenum and more nickel. Molybdenum is what lifts resistance to chloride pitting: in the pitting resistance formula ATI uses, PREN = %Cr + 3.3 × %Mo + 16 × %N, each 1% of molybdenum counts 3.3 times as much as 1% of chromium.',
        ],
        table: {
          caption: 'B8 (304) and B8M (316) chemistry, % (ASTM A193-24, Table 1)',
          head: ['Element', 'B8 (304)', 'B8M (316)'],
          rows: [
            ['Chromium', '18.0–20.0', '16.0–18.0'],
            ['Nickel', '8.0–11.0', '10.0–14.0'],
            ['Molybdenum', '–', '2.00–3.00'],
            ['Carbon, max', '0.08', '0.08'],
            ['Manganese, max', '2.00', '2.00'],
            ['Silicon, max', '1.00', '1.00'],
          ],
        },
      },
      {
        h2: 'How Strong Is B8M Class 2 at Each Diameter?',
        paragraphs: [
          'B8M Class 1 is carbide solution treated: 75 ksi tensile and 30 ksi yield minimum at every diameter. Class 2 is strain hardened after solution treatment, and its minimums drop as diameter rises.',
        ],
        table: {
          caption: 'ASTM A193 B8M Class 2 minimums (A193-24, Table 2)',
          head: ['Diameter', 'Tensile, ksi', 'Yield, ksi', 'Elongation, %'],
          rows: [
            ['3/4 in and under', '110', '95', '15'],
            ['Over 3/4 to 1 in', '100', '80', '20'],
            ['Over 1 to 1-1/4 in', '95', '65', '25'],
            ['Over 1-1/4 to 1-1/2 in', '90', '50', '30'],
          ],
        },
        bullets: [
          'B8M Class 2 is 15 ksi below B8 Class 2 in tensile at 3/4 in and under (110 against 125 ksi), so do not carry a 304 strength figure into a 316 design.',
          'Hardness limits: Class 1, 223 HBW or 96 HRB (241 HBW or 100 HRB at 3/4 in and under); Class 2, 321 HBW or 35 HRC. Reduction of area for B8M Class 2 is 45% minimum at all four sizes.',
        ],
      },
      {
        h2: '316 or Duplex 2205 Fasteners for Chloride Service?',
        paragraphs: [
          '316 is the usual first step once chlorides are present. Duplex 2205 goes further on two counts: ATI gives it a typical PREN of 36 against 24 for 316L, and its ferrite phase gives resistance to chloride stress-corrosion cracking that ATI calls substantially better than the 300-series grades. ISO 3506-1 adds that the duplex grade D4 matches at least A4 for pitting resistance.',
        ],
        bullets: [
          'Which one when: 316 (B8M or A4) for chloride exposure at ambient temperature; [duplex 2205](/duplex-2205-fasteners/) where chloride stress-corrosion cracking is a risk, or where the bolt needs more strength; [super duplex S32760](/super-duplex-s32760-fasteners/) when the specification asks for PREN over 40.',
          'Duplex bolts stop at 600 °F (316 °C) under ASME rules because of 885 °F embrittlement, so hot joints stay with austenitic grades or nickel alloys.',
          'Matching flanges: [316 stainless steel flanges](/316-stainless-steel-flange/). For flange stud sets in other grades, see [stud bolts](/fasteners/stud-bolts/). The number, size and length of the studs for each flange are on the [flange bolt chart](/flange-bolt-chart/).',
        ],
      },
      {
        h2: 'What to Write on the Order',
        bullets: [
          'Write on the order (flange studs): stud bolts to ASTM A193 B8M Class 2, 5/8 in UNC × 110 mm, two ASTM A194 Grade 8M heavy hex nuts per stud, EN 10204 3.1 certificate with tensile results, qty __ sets.',
          'Write on the order (metric bolts): hex bolts ISO 4014 M20 × 90, ISO 3506-1 A4-80, with ISO 4032 nuts to ISO 3506-2 A4-80, EN 10204 3.1 certificate, qty __.',
          'Write on the order (inch, general service): hex cap screws ASTM F593 Group 2 (316), 3/8 in UNC × 1-1/2 in, with ASTM F594 Group 2 nuts, EN 10204 3.1 certificate, qty __.',
        ],
        cta: CTA,
      },
      {
        h2: 'Receiving Checks and Mistakes With 316 Bolting',
        bullets: [
          'Molybdenum on the certificate between 2.00 and 3.00%. Without it the part is not 316, whatever the tag says.',
          'Stud ends marked B8M and nuts marked 8M; ISO bolts marked A4 with the class.',
          'Mistake: treating A4-80 and B8M Class 2 as interchangeable. A4-80 is a metric class with 800 MPa minimum tensile strength; B8M Class 2 is 110 ksi (about 760 MPa) at 3/4 in and under, and less above that.',
          'Mistake: filling a shortfall with 304 nuts. A194 forbids grade substitution without the purchaser\'s permission, so check every bag.',
        ],
      },
    ],
  },

  'inconel-600-fasteners': {
    updated: '2026-12-24',
    sources: [SMC_600, SMC_625, SMC_718, A193],
    sections: [
      {
        h2: 'How Strong Is an Inconel 600 Bolt?',
        paragraphs: [
          'It depends on how the bar was finished. Special Metals states that alloy 600 is not precipitation hardenable: it is hardened and strengthened only by cold work. Annealed material has a moderate yield strength of 25,000 to 50,000 psi (172 to 345 MPa), while cold-drawn bar is far stronger. So the order has to state the condition, or the minimum strength the joint needs.',
        ],
        table: {
          caption: 'Inconel 600 rod and bar, typical room-temperature properties, not for specification (Special Metals, Table 6)',
          head: ['Condition', 'Tensile, ksi (MPa)', 'Yield, ksi (MPa)', 'Elongation, %'],
          rows: [
            ['Cold-drawn, annealed', '80–100 (550–690)', '25–50 (170–345)', '55–35'],
            ['Cold-drawn, as-drawn', '105–150 (725–1035)', '80–125 (550–860)', '30–10'],
            ['Hot-finished, annealed', '80–100 (550–690)', '30–50 (205–345)', '55–35'],
            ['Hot-finished', '85–120 (585–830)', '35–90 (240–620)', '50–30'],
          ],
        },
      },
      {
        h2: 'Inconel 600, 625 or 718: Which Alloy for the Bolt?',
        paragraphs: [
          'All three are nickel-chromium alloys, but they gain strength in different ways, and that decides which one suits a bolted joint.',
        ],
        table: {
          caption: 'Strength route and typical use (Special Metals bulletins for each alloy)',
          head: ['Alloy', 'How it gains strength', 'Yield, ksi', 'Choose it for'],
          rows: [
            ['600 (N06600)', 'Cold work only', '25–50, annealed bar, typical', 'High-temperature oxidizing service at modest bolt load'],
            ['625 (N06625)', 'Molybdenum and niobium in solid solution', '60–95, annealed bar, typical', 'Seawater and chloride service'],
            ['718 (N07718)', 'Age hardening after solution treatment', '150 minimum, aged (AMS 5662/5663)', 'High-strength bolting from -423 to 1300 °F'],
          ],
        },
        bullets: [
          'Full tables: [Inconel 625 fasteners](/inconel-625-fasteners/) and [Inconel 718 fasteners](/inconel-718-fasteners/). For the alloy\'s service limits, including hot sulfur-bearing gas, see [Inconel 600 flanges](/flanges/inconel-600-flange/).',
        ],
      },
      {
        h2: 'Which Specification Covers Inconel 600 Fasteners?',
        paragraphs: [
          'ASTM A193 covers alloy-steel and stainless-steel bolting, and it has no alloy 600 grade. Bolts and studs are made from bar to ASTM B166 (ASME SB166), the rod, bar and wire specification Special Metals lists for the alloy; ASTM B564 covers forgings. Because B166 bar comes in several conditions, the strength requirement has to travel with the order.',
        ],
        bullets: [
          'Chemistry to check on the certificate (Special Metals limits): nickel plus cobalt 72.0% minimum, chromium 14.0–17.0%, iron 6.00–10.00%, carbon 0.15% maximum.',
          'Special Metals lists service from cryogenic temperatures to above 2000 °F (1095 °C) for the alloy; the strength figures above are room-temperature values.',
        ],
      },
      {
        h2: 'What to Write on the Order',
        bullets: [
          'Write on the order: stud bolts, Inconel 600 (UNS N06600), bar to ASTM B166, cold-drawn, minimum tensile __ ksi and yield __ ksi (state both), 3/4 in UNC × 150 mm, each with 2 heavy hex nuts in N06600, EN 10204 3.1 certificate with tensile results, qty __ sets.',
          'If the drawing gives no strength, get one from the designer first: annealed and cold-drawn 600 bar differ by about two and a half to three times in typical yield.',
        ],
        cta: CTA,
      },
      {
        h2: 'Checks and Mistakes With Inconel 600 Bolting',
        bullets: [
          'The certificate names UNS N06600, the bar specification and the condition, and its tensile and yield results meet the figures on your order.',
          'The heat number on the certificate matches the tag on each bag.',
          'Mistake: ordering "Inconel 600 bolts" with no condition and receiving annealed bar at 25–50 ksi yield where the design assumed cold-drawn strength.',
          'Mistake: asking for heat treatment to raise strength. Alloy 600 is not precipitation hardenable; if the joint needs more than cold-drawn 600 gives, change the alloy to 718.',
        ],
      },
    ],
  },

  'inconel-625-fasteners': {
    updated: '2026-12-24',
    sources: [SMC_625, SMC_718],
    sections: [
      {
        h2: 'Why Is Inconel 625 Used for Seawater Fasteners?',
        paragraphs: [
          'Special Metals credits alloy 625 in seawater with freedom from pitting and crevice corrosion, high corrosion-fatigue strength, high tensile strength and resistance to chloride-ion stress-corrosion cracking, and it lists fasteners among the alloy\'s applications. Its strength comes from molybdenum and niobium stiffening the nickel-chromium matrix, so no precipitation-hardening treatment is needed.',
        ],
        table: {
          caption: 'Inconel 625 limiting chemical composition (Special Metals, Table 1)',
          head: CHEM_HEAD,
          rows: [
            ['Nickel', '58.0', '–'],
            ['Chromium', '20.0', '23.0'],
            ['Molybdenum', '8.0', '10.0'],
            ['Niobium plus tantalum', '3.15', '4.15'],
            ['Iron', '–', '5.0'],
            ['Carbon', '–', '0.10'],
            ['Manganese', '–', '0.50'],
            ['Silicon', '–', '0.50'],
            ['Aluminum', '–', '0.40'],
            ['Titanium', '–', '0.40'],
          ],
        },
      },
      {
        h2: 'How Strong Is a 625 Bolt, and Which Condition Do You Need?',
        paragraphs: [
          'Special Metals gives these nominal room-temperature ranges for rod and bar. They are not for specification, but they show how far condition moves the numbers. Cold work raises tensile properties further for moderate-temperature service.',
        ],
        table: {
          caption: 'Inconel 625 rod and bar, nominal room-temperature properties, not for specification (Special Metals, Table 5)',
          head: ['Condition', 'Tensile, ksi (MPa)', 'Yield, ksi (MPa)', 'Elongation, %'],
          rows: [
            ['As-rolled', '120–160 (827–1103)', '60–110 (414–758)', '60–30'],
            ['Annealed', '120–150 (827–1034)', '60–95 (414–655)', '60–30'],
            ['Solution-treated', '105–130 (724–896)', '42–60 (290–414)', '65–40'],
          ],
        },
        bullets: [
          'The 1200 °F rule: for service at 1200 °F (649 °C) and below, Special Metals recommends hot-finished, cold-finished or annealed material; above 1200 °F, annealed or solution-treated material, with solution-treated preferred where creep and rupture strength matter.',
          'So for a hot joint above 1200 °F where creep governs, solution-treated bar is the choice, even though its room-temperature yield is the lowest of the three.',
        ],
      },
      {
        h2: 'Inconel 625 or 718 for the Bolt?',
        paragraphs: [
          'Choose 625 when corrosion is the main risk and the load is moderate. Choose [Inconel 718](/inconel-718-fasteners/) when the bolt must carry high load: after aging, AMS 5662/5663 bar must reach 150 ksi yield, well above the 60–95 ksi typical of annealed 625.',
        ],
        bullets: [
          'Which one when: 625 for seawater, brine and chloride-bearing process joints; 718 for highly loaded joints up to 1300 °F (704 °C); [Inconel 600](/inconel-600-fasteners/) for high-temperature oxidizing service at low load.',
          'For strong acids, compare [Hastelloy C276 fasteners](/hastelloy-c276-fasteners/). For the matching flanges, see [Inconel 625 flanges](/inconel-625-flanges/).',
        ],
      },
      {
        h2: 'What to Write on the Order',
        bullets: [
          'Write on the order: stud bolts, Inconel 625 (UNS N06625), bar to ASTM B446, annealed, or solution-treated where creep governs above 1200 °F, 7/8 in UNC × 160 mm, each with 2 heavy hex nuts in N06625, EN 10204 3.1 certificate with tensile results, qty __ sets.',
          'ASTM B446 (ASME SB446) covers 625 rod and bar and ASTM B564 covers forgings, as listed by Special Metals.',
        ],
        cta: CTA,
      },
      {
        h2: 'Checks and Mistakes With 625 Bolting',
        bullets: [
          'Certificate chemistry: nickel 58.0% minimum, molybdenum 8.0–10.0%, niobium plus tantalum 3.15–4.15%. Low molybdenum or niobium means the wrong alloy.',
          'The condition on the certificate (annealed or solution-treated) is the one ordered.',
          'Mistake: asking for 625 bolts to be age hardened. The alloy does not need precipitation hardening; its strength is already in the solid solution and the bar condition.',
          'Mistake: fitting cold-finished or as-rolled bolts in a joint that runs above 1200 °F, where Special Metals recommends annealed or solution-treated material.',
        ],
      },
    ],
  },

  'inconel-718-fasteners': {
    updated: '2026-12-24',
    sources: [SMC_718, A1014, SMC_625],
    sections: [
      {
        h2: 'Why Are Inconel 718 Bolts Ordered by Heat Treatment?',
        paragraphs: [
          'Alloy 718 is age hardenable: its strength appears only after a solution treatment and an aging cycle. Special Metals notes that material to be machined, formed or welded is usually bought mill annealed or stress relieved, then heat treated after fabrication. For bolts that means the heat treatment is part of the order, not a detail of the bar.',
        ],
        table: {
          caption: 'The two heat treatments generally used for alloy 718 (Special Metals)',
          head: ['Treatment', 'Solution anneal', 'Aging'],
          rows: [
            ['1', '1700–1850 °F (927–1010 °C), rapid cool, usually in water', '1325 °F (718 °C) for 8 h, furnace cool to 1150 °F (621 °C), hold for a total aging time of 18 h, air cool'],
            ['2', '1900–1950 °F (1038–1066 °C), rapid cool, usually in water', '1400 °F (760 °C) for 10 h, furnace cool to 1200 °F (649 °C), hold for a total aging time of 20 h, air cool'],
          ],
        },
        bullets: [
          'Special Metals calls treatment 1 the optimum where rupture life, notch rupture life and rupture ductility matter most; it also gives the highest room-temperature tensile and yield strengths and the highest fatigue strength.',
        ],
      },
      {
        h2: 'What Minimum Strength Must Aged 718 Bar Reach?',
        paragraphs: [
          'Bar treated by the 1700–1850 °F anneal and age meets these AMS 5662 and 5663 minimums, as Special Metals lists them.',
        ],
        table: {
          caption: 'AMS 5662/5663 minimums for bars, forgings and rings, longitudinal direction (Special Metals)',
          head: ['Property', 'Room temperature', '1200 °F (649 °C)'],
          rows: [
            ['Tensile strength, ksi', '185', '145'],
            ['Yield strength (0.2% offset), ksi', '150', '125'],
            ['Elongation in 2 in, %', '12', '12'],
            ['Reduction of area, %', '15', '15'],
            ['Hardness', '331 BHN or equivalent', '–'],
            ['Stress rupture', '–', '100 ksi, 23 h life'],
          ],
        },
        bullets: [
          'Transverse tests on bars have lower minimums: 180 ksi tensile, 6% elongation and 8% reduction of area at room temperature.',
          'Special Metals describes alloy 718 as used from -423 to 1300 °F (-253 to 704 °C).',
        ],
      },
      {
        h2: 'Which Specification: ASTM A1014 or AMS 5662?',
        paragraphs: [
          'ASTM A1014 covers precipitation-hardening bolting material (UNS N07718) and bolting components for high-temperature service, with the general bolting rules of A962. Its supplementary requirements apply only when the purchase order names them. AMS 5662 and 5663 are bar and forging specifications, and Special Metals also lists ASTM B637 for rod, bar and forging stock.',
        ],
        bullets: [
          'Which one when: name ASTM A1014 when you are buying finished studs or bolts; name AMS 5662/5663 or ASTM B637 when you are buying bar to make bolts from.',
          'For ASME boilers and pressure vessels, Special Metals notes that 718 bolting is addressed for Section I and Section VIII, Division 1 by Code Case 1993. Confirm with the designer whether the code case applies.',
        ],
      },
      {
        h2: 'What to Write on the Order',
        bullets: [
          'Write on the order: stud bolts, ASTM A1014, UNS N07718, solution treated and precipitation hardened, 1 in 8UN × 200 mm, nuts (state material and grade), EN 10204 3.1 certificate with the test results A1014 calls for, qty __ sets.',
          'For bar: Inconel 718 bar to AMS 5662 or 5663 (name which, and whether the bar arrives aged or is aged after machining), diameter __ mm, EN 10204 3.1 certificate, qty __ m.',
        ],
        cta: CTA,
      },
      {
        h2: 'Checks and Mistakes With 718 Bolting',
        bullets: [
          'The certificate shows both steps of the heat treatment, solution anneal and aging, with temperatures and times.',
          'Room-temperature results meet at least 185 ksi tensile and 150 ksi yield (longitudinal) where AMS 5662/5663 applies.',
          'Mistake: accepting 718 bolts with no aging record. Unaged 718 does not have the strength the design assumes.',
          'Mistake: choosing 718 for a seawater joint at modest load. [Inconel 625](/inconel-625-fasteners/) is the corrosion alloy; 718 is the strength alloy. Compare both with [Inconel 600](/inconel-600-fasteners/) and the [Inconel 718 flange](/flanges/inconel-718-flange/) page.',
        ],
      },
    ],
  },

  'hastelloy-c276-fasteners': {
    updated: '2026-12-24',
    sources: [SMC_C276, SMC_22, F468],
    sections: [
      {
        h2: 'What Does the C276 Chemistry Do for a Bolt?',
        paragraphs: [
          'Special Metals credits the high molybdenum in C-276 with resistance to localized corrosion such as pitting, and the very low carbon with keeping weld heat-affected zones free of intergranular attack. Its bulletin lists resistance to reducing and oxidizing acids, acid chlorides, formic and acetic acids, wet chlorine gas, hypochlorites and chlorine solutions, and excellent resistance to phosphoric acid.',
        ],
        table: {
          caption: 'Alloy C-276 (UNS N10276) limiting chemical composition (Special Metals)',
          head: CHEM_HEAD,
          rows: [
            ['Molybdenum', '15.0', '17.0'],
            ['Chromium', '14.5', '16.5'],
            ['Iron', '4.0', '7.0'],
            ['Tungsten', '3.0', '4.5'],
            ['Cobalt', '–', '2.5'],
            ['Manganese', '–', '1.0'],
            ['Vanadium', '–', '0.35'],
            ['Silicon', '–', '0.08'],
            ['Carbon', '–', '0.01'],
            ['Nickel', 'balance', ''],
          ],
        },
      },
      {
        h2: 'How Strong Is a C276 Bolt?',
        paragraphs: [
          'Special Metals gives typical room-temperature properties for annealed bar of 110.0 ksi (758 MPa) tensile, 52.6 ksi (363 MPa) yield, 62% elongation and 88 HRB. These are typical figures, so put the minimum the joint needs on the order and ask for test results.',
        ],
        bullets: [
          'ASME Boiler and Pressure Vessel Code: Special Metals lists allowable stresses for C-276 in Section VIII, Division 1 up to 1250 °F (677 °C) and in Section III up to 800 °F (427 °C).',
          'Special Metals lists C-276 in NACE MR0175 for oil and gas service. If your joint must meet MR0175, say so on the order.',
        ],
      },
      {
        h2: 'C276 or C22: Which Bolt Alloy?',
        paragraphs: [
          'The two alloys trade molybdenum against chromium. The composition ranges come from each Special Metals bulletin; the corrosion rates and crevice temperatures come from the tables in the alloy 22 bulletin, where the C-22 crevice figure is 58 °C for UNS N06022 material and 75 °C for INCONEL alloy 22.',
        ],
        table: {
          caption: 'C-276 and C-22 compared (Special Metals bulletins)',
          head: ['', 'C-276 (N10276)', 'C-22 (N06022)'],
          rows: [
            ['Molybdenum, %', '15.0–17.0', '12.5–14.5'],
            ['Chromium, %', '14.5–16.5', '20.0–22.5'],
            ['Tungsten, %', '3.0–4.5', '2.5–3.5'],
            ['Annealed bar, typical tensile / yield', '110.0 / 52.6 ksi', '115 / 55 ksi'],
            ['80% sulfuric acid at 93 °C, corrosion rate', '24 mpy', '68 mpy'],
            ['Boiling 10% sulfuric + 2% hydrochloric acid', '138 mpy', '279 mpy'],
            ['Boiling 65% nitric acid', '888 mpy', '76 mpy'],
            ['Critical crevice temperature, ASTM G48 (6% FeCl3 + 1% HCl)', '50 °C', '58–75 °C'],
          ],
        },
        bullets: [
          'Which one when: C-276 for reducing acids such as strong sulfuric acid or sulfuric-hydrochloric mixtures, where its rates in the table are lower; [C-22](/hastelloy-c22-fasteners/) where oxidizers such as nitric acid or ferric and cupric salts are present, or where crevice corrosion in acid chlorides is the risk.',
          'For seawater service at lower cost, compare [Inconel 625 fasteners](/inconel-625-fasteners/). For matching flanges, see [Hastelloy C276 flanges](/flanges/hastelloy-c276-flange/); for bar stock, [C276 round bar](/hastelloy-c276-round-bar/).',
        ],
      },
      {
        h2: 'What to Write on the Order',
        bullets: [
          'Write on the order: stud bolts, alloy C-276 (UNS N10276), bar to ASTM B574, annealed, minimum tensile and yield stated, 3/4 in UNC × 130 mm, each with 2 heavy hex nuts in N10276, EN 10204 3.1 certificate, qty __ sets.',
          'Bar specifications Special Metals lists for C-276: ASTM B574 (rod, bar and wire), ASTM B462 (rod, bar and forging stock) and ASTM B564 (forgings). ASTM F468, the nonferrous bolt standard for general service, has also listed N10276; check that it is in the edition you cite.',
        ],
        cta: CTA,
      },
      {
        h2: 'Checks and Mistakes With C276 Bolting',
        bullets: [
          'The certificate reads UNS N10276 and shows molybdenum 15.0–17.0% and tungsten 3.0–4.5%.',
          'Carbon is 0.01% or less; this is what protects weld zones in C-276.',
          'Mistake: accepting "Hastelloy C" with no UNS number. C-276 and C-22 are different alloys; check the number, not the name.',
          'Mistake: fitting stainless nuts on C-276 studs to save cost. The nut then becomes the part that corrodes first.',
        ],
      },
    ],
  },

  'hastelloy-c22-fasteners': {
    updated: '2026-12-24',
    sources: [SMC_22, SMC_C276],
    sections: [
      {
        h2: 'Why Does C22 Handle Both Oxidizing and Reducing Acids?',
        paragraphs: [
          'Alloy 22 (UNS N06022, W.Nr. 2.4602) balances two groups of elements. Special Metals credits its chromium with resistance to oxidizing media such as nitric acid and ferric and cupric salts, and its molybdenum and tungsten with resistance to reducing media such as sulfuric and hydrochloric acid. The bulletin also reports excellent resistance to seawater under stagnant and flowing conditions.',
        ],
        table: {
          caption: 'Alloy 22 (UNS N06022) limiting chemical composition (Special Metals)',
          head: CHEM_HEAD,
          rows: [
            ['Chromium', '20.0', '22.5'],
            ['Molybdenum', '12.5', '14.5'],
            ['Tungsten', '2.5', '3.5'],
            ['Iron', '2.0', '6.0'],
            ['Cobalt', '–', '2.5'],
            ['Manganese', '–', '0.50'],
            ['Vanadium', '–', '0.35'],
            ['Silicon', '–', '0.08'],
            ['Carbon', '–', '0.015'],
            ['Nickel', 'balance', ''],
          ],
        },
      },
      {
        h2: 'What Strength Does C22 Bar Have to Meet?',
        paragraphs: [
          'Special Metals lists ASTM limiting properties for B574 and B575 products, and typical values for bar from 0.50 to 5.50 in.',
        ],
        table: {
          caption: 'Alloy 22 room-temperature tensile properties (Special Metals)',
          head: ['Basis', 'Tensile, ksi (MPa)', 'Yield, ksi (MPa)', 'Elongation, %'],
          rows: [
            ['ASTM B574 / B575 minimum', '100 (690)', '45 (310)', '45'],
            ['Typical, bar 0.50–5.50 in', '115 (793)', '55 (379)', '60'],
          ],
        },
        bullets: [
          'Typical hardness of that bar is 89 HRB. Put the B574 minimums, or higher figures from the design, on the order.',
        ],
      },
      {
        h2: 'When Should You Choose C22 Over C276?',
        paragraphs: [
          'Pick C-22 when the process can turn oxidizing. C-22 has about 6% more chromium than C-276 (20.0–22.5% against 14.5–16.5%), and C-276 has more molybdenum (15.0–17.0% against 12.5–14.5%).',
          'Crevice corrosion is the other test. In ASTM G48 testing in 6% ferric chloride plus 1% hydrochloric acid for 72 hours, Special Metals reports a critical crevice temperature of 50 °C for UNS N10276, 58 °C for UNS N06022 material and 75 °C for its INCONEL alloy 22, and credits the alloy\'s molybdenum, tungsten and low iron with superior pitting resistance in that acid chloride environment.',
        ],
        bullets: [
          'Which one when: C-22 for oxidizing acids, ferric or cupric chloride contamination, or a process that swings between oxidizing and reducing; [C-276](/hastelloy-c276-fasteners/) for steadily reducing acids where the extra molybdenum counts.',
          'Match the bolting to the equipment: see [Hastelloy C22 flanges](/flanges/hastelloy-c22-flange/). For seawater-only service, [Inconel 625 fasteners](/inconel-625-fasteners/) are the usual comparison.',
        ],
      },
      {
        h2: 'What to Write on the Order',
        bullets: [
          'Write on the order: stud bolts, alloy C-22 (UNS N06022), bar to ASTM B574, annealed, minimum 100 ksi tensile and 45 ksi yield, 3/4 in UNC × 130 mm, each with 2 heavy hex nuts in N06022, EN 10204 3.1 certificate with tensile results, qty __ sets.',
          'For alloy 22, Special Metals names ASTM B574 for rod, bar and wire, ASTM B462, and ASTM B564 for forgings.',
        ],
        cta: CTA,
      },
      {
        h2: 'Checks and Mistakes With C22 Bolting',
        bullets: [
          'The certificate reads UNS N06022, with chromium 20.0–22.5% and tungsten 2.5–3.5%.',
          'Tensile and yield results meet at least 100 ksi and 45 ksi.',
          'Mistake: accepting C-276 in place of C-22 because both are "C alloys". With about 15% chromium, C-276 has less of the element that resists oxidizing media.',
          'Mistake: ordering by trade name only. Write the UNS number so any equivalent product can be checked against it.',
        ],
      },
    ],
  },

  'monel-400-fasteners': {
    updated: '2026-12-31',
    sources: [SMC_400, SMC_K500, F468_23, F467],
    sections: [
      {
        h2: 'Where Do Monel 400 Fasteners Work, and Where Not?',
        paragraphs: [
          'Monel 400 (UNS N04400) is a nickel-copper alloy, and Special Metals lists marine fixtures and fasteners among its applications. It reports very low corrosion rates in flowing seawater, exceptional resistance to hydrofluoric acid in all concentrations up to the boiling point, and resistance to many forms of sulfuric and hydrochloric acid under reducing conditions.',
          'The limit is stagnant seawater: the same bulletin says stagnant conditions have been shown to cause crevice and pitting corrosion. Bolts in dead legs, or in joints that stay full of still water between runs, can see those conditions, so judge the joint, not just the fluid.',
        ],
        table: {
          caption: 'Monel 400 (UNS N04400) limiting chemical composition (Special Metals)',
          head: CHEM_HEAD,
          rows: [
            ['Nickel plus cobalt', '63.0', '–'],
            ['Copper', '28.0', '34.0'],
            ['Iron', '–', '2.5'],
            ['Manganese', '–', '2.0'],
            ['Silicon', '–', '0.5'],
            ['Carbon', '–', '0.3'],
            ['Sulfur', '–', '0.024'],
          ],
        },
      },
      {
        h2: 'How Strong Is a Monel 400 Bolt?',
        paragraphs: [
          'Monel 400 is hardened only by cold work, so strength depends on how the bar was finished. Special Metals gives these ranges for rod and bar; they are not for specification.',
        ],
        table: {
          caption: 'Monel 400 rod and bar, room-temperature properties, not for specification (Special Metals, Table 4)',
          head: ['Condition', 'Tensile, ksi (MPa)', 'Yield, ksi (MPa)', 'Hardness, HB'],
          rows: [
            ['Annealed', '75–90 (517–620)', '25–50 (172–345)', '110–149'],
            ['Hot-finished', '80–110 (552–758)', '40–100 (276–690)', '140–241'],
            ['Cold-drawn, stress-relieved', '84–120 (579–827)', '55–100 (379–690)', '160–225'],
          ],
        },
        bullets: [
          'The hot-finished range excludes hexagons over 2-1/8 in and angles.',
        ],
      },
      {
        h2: 'When Do You Need Monel K-500 Bolts Instead?',
        id: 'k500',
        paragraphs: [
          'When cold-drawn 400 is not strong enough. K-500 is the same nickel-copper metal with aluminium and titanium added. A heat treatment, called ageing, then makes it hard. An aged K-500 bar starts at a yield strength where the strongest 400 bar ends.',
        ],
        table: {
          caption: 'Monel 400 and K-500 for bolts. ASTM F468-23; strength ranges from Special Metals, not for specification',
          head: ['Point', 'Monel 400', 'Monel K-500'],
          rows: [
            ['UNS number', 'N04400', 'N05500'],
            ['Alloy number in ASTM F468', '400', '500'],
            ['Condition of the finished bolt', 'As formed or stress relieved', 'Solution annealed and aged'],
            ['Aluminium', 'None specified', '2.30–3.15%'],
            ['Titanium', 'None specified', '0.35–0.85%'],
            ['Yield of the strongest bar', '379–690 MPa, cold-drawn', '690–1034 MPa, hot-finished and aged'],
          ],
        },
        bullets: [
          'Corrosion is no reason to change. Special Metals calls the two about equal, but aged K-500 cracks more easily from stress corrosion in some media.',
          'For pressure vessels to ASME Section VIII, Code Case 1192 gives K-500 bolting stresses up to 260 °C (500 °F).',
          'Ask for the hardness and the ageing record. What a good record shows is on the [Monel K-500 flange page](/flanges/monel-k500-flange/).',
        ],
      },
      {
        h2: 'Which Specification Covers Monel Fasteners?',
        paragraphs: [
          'For general-service bolts, ASTM F468 covers nonferrous bolts, hex cap screws and studs from 0.250 to 1.500 in, with matching nuts in ASTM F467. Its list names alloy 400 (N04400) and alloy 500 (N05500). For Monel 400 bar, Special Metals lists ASTM B164 (rod, bar and wire), ASTM B564 (forgings), SAE AMS 4675 and QQ-N-281.',
        ],
        bullets: [
          'Which one when: Monel 400 for hydrofluoric acid and flowing seawater; [Inconel 625](/inconel-625-fasteners/), which Special Metals credits with freedom from pitting and crevice corrosion in seawater, where the bolt may sit in stagnant water; see [Monel 400 flanges](/flanges/monel-400-flange/) for the matching flange.',
        ],
      },
      {
        h2: 'What to Write on the Order',
        bullets: [
          'Write on the order: hex bolts, ASTM F468, UNS N04400, 5/8 in UNC × 3 in, with ASTM F467 nuts in N04400, EN 10204 3.1 certificate, qty __.',
          'K-500: stud bolts, ASTM F468 alloy 500 (UNS N05500), solution annealed and aged, 1 in UNC × 180 mm, each with 2 heavy hex nuts in N05500, EN 10204 3.1 certificate with the ageing record, qty __ sets.',
          'For larger or special bolts: stud bolts, Monel 400 (UNS N04400), bar to ASTM B164, cold-drawn and stress-relieved, minimum tensile and yield stated, 1 in UNC × 180 mm, each with 2 heavy hex nuts in N04400, EN 10204 3.1 certificate, qty __ sets.',
        ],
        cta: CTA,
      },
      {
        h2: 'Checks and Mistakes With Monel Bolting',
        bullets: [
          'K-500: aluminium and titanium must stand on the certificate. Without them it is Monel 400.',
          'Certificate chemistry: nickel plus cobalt 63.0% minimum and copper 28.0–34.0%.',
          'The bar condition on the certificate matches the order, since annealed and cold-drawn bar differ widely in yield.',
          'Mistake: calling Monel 400 "seawater-proof". It does well in flowing seawater; under stagnant conditions it can pit and crevice-corrode.',
          'Mistake: mixing Monel bolts with stainless or carbon-steel nuts. Keep the nut alloy the same as the bolt.',
        ],
      },
    ],
  },

  'duplex-2205-fasteners': {
    updated: '2026-12-24',
    sources: [ATI_2205, ATI_2205_PAGE, ATI_2304, A1082, ISO3506],
    sections: [
      {
        h2: 'S31803 or S32205: What Is the Difference?',
        paragraphs: [
          'Both numbers describe duplex 2205. The difference is nitrogen: ATI gives the ASTM range as 0.08–0.20% for S31803 and 0.14–0.20% for S32205. Nitrogen improves corrosion resistance, especially in the welded condition, so S32205 is the tighter, better-defined grade. Material made to S32205 can be certified to both numbers; S31803 material may fall below the S32205 nitrogen minimum.',
        ],
        table: {
          caption: 'UNS S32205 composition limits as published by ATI (per ASTM A240)',
          head: CHEM_HEAD,
          rows: [
            ['Chromium', '22.0', '23.0'],
            ['Nickel', '4.5', '6.5'],
            ['Molybdenum', '3.0', '3.5'],
            ['Nitrogen', '0.14', '0.20'],
            ['Manganese', '–', '2.00'],
            ['Silicon', '–', '1.00'],
            ['Phosphorus', '–', '0.030'],
            ['Sulfur', '–', '0.020'],
          ],
        },
      },
      {
        h2: 'Is Duplex 2205 Stronger Than 316 for Bolts?',
        paragraphs: [
          'Yes. ATI says the minimum yield strength of 2205 is more than double that of conventional austenitic stainless steels. The plate minimums ATI quotes from ASTM A240 show the gap; bar for bolts is made to its own specification, so use these only to compare grades.',
        ],
        table: {
          caption: 'ASTM A240 plate minimums and typical PREN, as listed by ATI (comparison only)',
          head: ['Grade', 'Tensile, ksi (MPa)', 'Yield, ksi (MPa)', 'Hardness, max', 'Typical PREN'],
          rows: [
            ['316L', '70 (485)', '25 (170)', '217 BHN', '24'],
            ['2304', '87 (600)', '58 (400)', '290 BHN', '26'],
            ['2205', '95 (655)', '65 (450)', '293 BHN', '36'],
          ],
        },
        bullets: [
          'ATI\'s 2205 datasheet gives a typical PREN of 35.8 for its own product. Its ferrite phase gives chloride stress-corrosion cracking resistance that ATI calls substantially better than the standard 300-series grades.',
        ],
      },
      {
        h2: 'Which Standard Covers Duplex 2205 Fasteners?',
        paragraphs: [
          'ASTM A1082 covers high-strength precipitation-hardening and duplex stainless steel bolting for special purpose applications such as pressure vessels. Bars are made to A276, A479 or A564 as applicable, and the fasteners follow A1082 and the general bolting rules of A962. For metric bolts, ISO 3506-1:2020 added duplex grades in property classes 70, 80 and 100.',
        ],
        bullets: [
          'ISO 3506-1 notes that all duplex grades show better stress-corrosion cracking resistance than the austenitic grades A1 to A5.',
          'Which one when: 2205 for chloride service where 316 is at risk of stress-corrosion cracking; [lean duplex 2304](/duplex-2304-fasteners/) where 316L-level corrosion resistance is enough; [super duplex S32760](/super-duplex-s32760-fasteners/) where PREN above 40 is specified. Flanges: [duplex 2205 flanges](/duplex-2205-f51-f60-flange/) and [duplex 2304 flanges](/flanges/duplex-2304-flange/).',
        ],
      },
      {
        h2: 'Temperature Limit and What to Write on the Order',
        paragraphs: [
          'ASME Section VIII, Division 1 approves 2205 (S31803) only up to 600 °F (316 °C). ATI explains why: the ferrite phase may be embrittled after exposure between 650 and 1000 °F (343–538 °C), the effect known as 885 °F (475 °C) embrittlement.',
        ],
        bullets: [
          'Write on the order: stud bolts, duplex UNS S32205 to ASTM A1082 (state the grade and class from A1082), bar to ASTM A479, 3/4 in UNC × 120 mm, each with 2 heavy hex nuts in S32205, EN 10204 3.1 certificate with tensile and hardness results, qty __ sets.',
        ],
        cta: CTA,
      },
      {
        h2: 'Checks and Mistakes With 2205 Bolting',
        bullets: [
          'Nitrogen on the certificate is 0.14% or more if S32205 was ordered.',
          'Molybdenum is 3.0–3.5%; this is what separates 2205 from lean duplex 2304.',
          'Mistake: accepting S31803 against an S32205 order. S31803 allows nitrogen down to 0.08%.',
          'Mistake: using 2205 bolts in a joint that runs above 600 °F. Use an austenitic or nickel-alloy bolt there.',
        ],
      },
    ],
  },

  'duplex-2304-fasteners': {
    updated: '2026-12-24',
    sources: [ATI_2304, ATI_2205, A1082],
    sections: [
      {
        h2: 'What Is Lean Duplex 2304?',
        paragraphs: [
          'ATI describes 2304 (UNS S32304) as a lean duplex stainless steel with 23% chromium, 4% nickel and very little molybdenum. Its corrosion resistance is similar to 316L, its strength much higher, and its stress-corrosion cracking resistance superior to 304 or 316. The structure is a nearly equal mixture of ferrite and austenite.',
        ],
        table: {
          caption: 'Duplex 2304 (UNS S32304) composition (ATI technical data sheet)',
          head: CHEM_HEAD,
          rows: [
            ['Chromium', '21.5', '24.5'],
            ['Nickel', '3.00', '5.50'],
            ['Molybdenum', '0.05', '0.60'],
            ['Copper', '0.05', '0.60'],
            ['Nitrogen', '0.05', '0.20'],
            ['Manganese', '–', '2.50'],
            ['Silicon', '–', '1.00'],
            ['Phosphorus', '–', '0.040'],
            ['Sulfur', '–', '0.030'],
            ['Carbon', '–', '0.030'],
          ],
        },
      },
      {
        h2: 'Duplex 2304, 2205 or 316L: Which for the Bolt?',
        paragraphs: [
          'The difference is molybdenum, and it shows in PREN. ATI lists typical PREN values of 24 for 316L, 26 for 2304 and 36 for 2205. So 2304 is close to 316L for pitting and beats it on strength and stress-corrosion cracking; it does not match 2205 for pitting.',
        ],
        table: {
          caption: 'Molybdenum range (316: ASTM A193-24 B8M; 2304 and 2205: ATI), typical PREN and A240 plate minimum yield (ATI; plate values for comparison only)',
          head: ['Grade', 'Molybdenum, %', 'Typical PREN', 'Yield, ksi (MPa), A240 plate min'],
          rows: [
            ['316 / 316L', '2.00–3.00', '24 (316L)', '25 (170), 316L'],
            ['2304', '0.05–0.60', '26', '58 (400)'],
            ['2205', '3.0–3.5', '36', '65 (450)'],
          ],
        },
        bullets: [
          'Which one when: 2304 where 316L-level corrosion resistance is enough but you want higher strength or better stress-corrosion cracking resistance; [2205](/duplex-2205-fasteners/) where chloride pitting or crevice corrosion is the main risk; [316](/316-stainless-steel-fasteners/) where a standard A193 B8M stud is simpler to source.',
        ],
      },
      {
        h2: 'Which Specifications Cover 2304 Bar and Bolts?',
        paragraphs: [
          'ATI lists 2304 in ASTM A240, A276, A480, A789, A790, A928 and A949. A276 is the bar specification, so bolt stock is A276 bar. ASTM A1082 covers duplex stainless bolting for special purpose applications; check that S32304 is among its listed grades before naming it, or order to A276 bar with stated mechanical properties.',
        ],
        bullets: [
          'Matching flanges: [duplex 2304 flanges](/flanges/duplex-2304-flange/).',
        ],
      },
      {
        h2: 'Temperature Limit, Toughness and the Order',
        paragraphs: [
          'The ASME Code limits 2304 to 600 °F (316 °C) because duplex steels suffer 885 °F (475 °C) embrittlement after exposure above about 600 °F. At low temperature, ATI says 2304 keeps enough toughness to exceed the commonly required Charpy impact energy of 40 J at -40 °C.',
        ],
        bullets: [
          'Write on the order: hex bolts, duplex UNS S32304, bar to ASTM A276, annealed, minimum tensile and yield stated, M16 × 80, with nuts in S32304, EN 10204 3.1 certificate, qty __.',
        ],
        cta: CTA,
      },
      {
        h2: 'Checks and Mistakes With 2304 Bolting',
        bullets: [
          'Certificate chemistry inside the 2304 limits, with molybdenum no higher than 0.60%. Molybdenum near 3% means you have 2205, not 2304.',
          'The certificate shows the bar was annealed and rapidly cooled; ATI says heat treatment should be followed by rapid cooling to prevent deleterious phases.',
          'Mistake: choosing 2304 for a pitting-prone joint because it is "duplex". Its PREN of 26 sits next to 316L, not 2205.',
          'Mistake: using 2304 bolts above 600 °F.',
        ],
      },
    ],
  },

  'super-duplex-s32760-fasteners': {
    updated: '2026-12-31',
    sources: [A276, RA_Z100, ATI_2205, OK_FORTA],
    sections: [
      {
        h2: 'S32750 (2507) or S32760: Which Bolts Do You Order?',
        id: 's32750',
        paragraphs: [
          'Order the grade of your flange. F53 flanges are S32750, which most people call 2507. F55 flanges are S32760. Both steels are super duplex with about 25% chromium, and both beat 2205 against pitting. The difference is copper and tungsten:',
        ],
        table: {
          caption: 'The two super duplex bars in ASTM A276-24a',
          compact: true,
          head: ['Point', 'S32750', 'S32760'],
          rows: [
            ['European number', '1.4410', '1.4501'],
            ['Chromium', '24–26%', '24–26%'],
            ['Molybdenum', '3.0–5.0%', '3.0–4.0%'],
            ['Nitrogen', '0.24–0.32%', '0.20–0.30%'],
            ['Copper', '0.50% max', '0.50–1.00%'],
            ['Tungsten', 'Not listed', '0.50–1.00%'],
            ['Pitting number, min', '41', '40'],
          ],
        },
        bullets: [
          'If your specification accepts either grade, ask for both in one enquiry and compare.',
          'Sour service: for both grades Outokumpu quotes ISO 15156-3 (NACE MR0175) with up to 232 °C and 0.2 bar of hydrogen sulphide.',
          'On site an analyser tells them apart: tungsten on the screen means S32760.',
        ],
      },
      {
        h2: 'What Is in Super Duplex S32760?',
        paragraphs: [
          'UNS S32760 (EN 1.4501) is a 25% chromium super duplex with tungsten and copper additions. Rolled Alloys, whose ZERON 100 is a version of S32760, gives the wrought composition below and guarantees corrosion performance at PREN above 40. It also notes that S32760 is a broad compositional range, so the actual chemistry on the certificate matters.',
        ],
        table: {
          caption: 'S32760 wrought composition (Rolled Alloys ZERON 100 data book)',
          head: CHEM_HEAD,
          rows: [
            ['Chromium', '24.0', '26.0'],
            ['Nickel', '6.0', '8.0'],
            ['Molybdenum', '3.0', '4.0'],
            ['Tungsten', '0.5', '1.0'],
            ['Copper', '0.5', '1.0'],
            ['Nitrogen', '0.20', '0.30'],
            ['Manganese', '–', '1.00'],
            ['Silicon', '–', '1.0'],
            ['Carbon', '–', '0.03'],
            ['Phosphorus', '–', '0.03'],
            ['Sulfur', '–', '0.01'],
          ],
        },
        bullets: [
          'PREN = %Cr + 3.3 × %Mo + 16 × %N. Rolled Alloys also gives a version that counts tungsten: %Cr + 3.3 × (%Mo + 0.5 × %W) + 16 × %N.',
        ],
      },
      {
        h2: 'How Strong Are S32760 Bolts?',
        paragraphs: [
          'Rolled Alloys gives room-temperature properties for wrought S32760 of 80 ksi (550 MPa) yield, 109 ksi (750 MPa) tensile and 25% elongation, with hardness of 28 HRC maximum. It says solution-annealed material has a strength level that is satisfactory for many fastener applications.',
        ],
        bullets: [
          'For higher demands, Rolled Alloys offers two fastener versions: one that meets the minimum tensile strength of ASTM A193 B7 with 40 J (30 ft-lbf) Charpy at -50 °C, and one that meets the tensile and Charpy requirements of ASTM A320 L7. Both meet ASTM A276 S32760 Condition S.',
          'If you need that level, state it on the order as a requirement; do not assume every S32760 bar meets it.',
        ],
      },
      {
        h2: 'What Is the Temperature Limit for Super Duplex Fasteners?',
        paragraphs: [
          'Rolled Alloys advises avoiding prolonged exposure above 572 °F (300 °C), because it causes a substantial reduction in toughness. That is lower than the 600 °F (316 °C) ASME limit ATI gives for duplex 2205, so check the design temperature against the super duplex figure.',
        ],
        bullets: [
          'Which one when: S32760 where PREN above 40 is specified, such as aggressive chloride service; [duplex 2205](/duplex-2205-fasteners/) (typical PREN about 35 to 36, per ATI) where that margin is not needed; S32750 where the specification or the flange names it; [Inconel 625](/inconel-625-fasteners/) where the joint runs hot. Matching flanges: [S32760 flanges](/flanges/super-duplex-s32760-flange/) and [F53 / F55 flanges](/duplex-2507-f53-f55-flange/).',
        ],
      },
      {
        h2: 'What to Write on the Order',
        bullets: [
          'Write on the order: stud bolts, super duplex UNS S32760, bar to ASTM A479, solution annealed, 28 HRC maximum, PREN of 40 or more calculated from the actual chemistry, 1 in UNC × 180 mm, each with 2 heavy hex nuts in S32760, EN 10204 3.1 certificate, qty __ sets.',
          'Rolled Alloys lists ASTM A182 (F55), A276 and A479 among the specifications for S32760, and NACE MR0175 / ISO 15156 Part 3. State any of these your project needs.',
        ],
        cta: CTA,
      },
      {
        h2: 'Checks and Mistakes With S32760 Bolting',
        bullets: [
          'Tungsten and copper are both 0.5–1.0% on the certificate. Without them the material is not S32760.',
          'PREN calculated from the certificate is above 40, and hardness is 28 HRC or less.',
          'Mistake: calculating PREN without nitrogen. At 16 times its weight percent, 0.20–0.30% nitrogen adds 3.2 to 4.8 to the PREN.',
          'Mistake: using super duplex bolts above 300 °C for long periods.',
        ],
      },
    ],
  },

  'alloy-20-fasteners': {
    updated: '2026-12-24',
    sources: [RA_A20, CT_20, SMC_825],
    sections: [
      {
        h2: 'Why Is Alloy 20 a Sulfuric Acid Bolt Alloy?',
        paragraphs: [
          'Rolled Alloys says alloy 20 (UNS N08020, W.Nr. 2.4660) was designed specifically to withstand sulfuric acid. At 33% nickel it has practical immunity to chloride stress-corrosion cracking, and it is often chosen to solve stress-corrosion cracking problems that may occur with 316L. Restricted carbon with columbium stabilization lets welded parts work in corrosive service, normally without post-weld heat treatment.',
        ],
        table: {
          caption: 'Alloy 20 (UNS N08020) composition (Rolled Alloys data sheet)',
          head: CHEM_HEAD,
          rows: [
            ['Nickel', '32.5', '35.0'],
            ['Chromium', '19.0', '21.0'],
            ['Copper', '3.0', '4.0'],
            ['Molybdenum', '2.0', '3.0'],
            ['Columbium plus tantalum', '8 × carbon', '1.0'],
            ['Manganese', '–', '2.0'],
            ['Silicon', '–', '1.0'],
            ['Carbon', '–', '0.06'],
            ['Phosphorus', '–', '0.035'],
            ['Sulfur', '–', '0.035'],
          ],
        },
      },
      {
        h2: 'How Strong Is an Alloy 20 Bolt?',
        paragraphs: [
          'Rolled Alloys gives typical properties for bar at 70 °F of 91 ksi tensile, 48 ksi yield and 45% elongation. Carpenter, which lists bolts, nuts and washers among the typical uses of its 20Cb-3 alloy, says it cannot be hardened by heat treatment, only by cold working, and that 10 to 20% cold work raises yield strength significantly.',
        ],
        bullets: [
          'So the order has to say whether the bolts are annealed or cold worked, and give the minimum strength the joint needs.',
        ],
      },
      {
        h2: 'Alloy 20, 316L or Incoloy 825?',
        bullets: [
          'Which one when: [316 fasteners](/316-stainless-steel-fasteners/) where there is no sulfuric acid and no stress-corrosion cracking risk; alloy 20 for sulfuric acid service, or where 316L has cracked; [Incoloy 825](/incoloy-825-fasteners/) where the equipment is 825, since both alloys are used in sulfuric acid.',
          'The two nickel alloys differ in balance: alloy 20 has 32.5–35.0% nickel and 3.0–4.0% copper with columbium stabilization; 825 has 38.0–46.0% nickel and 1.5–3.0% copper with titanium stabilization (Special Metals).',
          'For the strongest acids and chlorides, compare [Hastelloy C276 fasteners](/hastelloy-c276-fasteners/). Matching flanges: [alloy 20 flanges](/flanges/alloy-20-flange/).',
        ],
      },
      {
        h2: 'What to Write on the Order',
        bullets: [
          'Write on the order: stud bolts, alloy 20 (UNS N08020), bar to ASTM B473, annealed (or cold worked to a stated minimum yield), 5/8 in UNC × 110 mm, each with 2 heavy hex nuts in N08020, EN 10204 3.1 certificate, qty __ sets.',
          'Rolled Alloys lists ASTM B473 for bar, with B463, B464, B366 and A240 for other forms.',
        ],
        cta: CTA,
      },
      {
        h2: 'Checks and Mistakes With Alloy 20 Bolting',
        bullets: [
          'Certificate chemistry: nickel 32.5–35.0%, copper 3.0–4.0%, and columbium at least 8 times the carbon.',
          'The condition on the certificate (annealed or cold worked) is the one ordered.',
          'Mistake: asking for heat treatment to make alloy 20 bolts stronger. Only cold work raises its strength.',
          'Mistake: buying "Carpenter 20" or "20Cb-3" by trade name alone. Write UNS N08020 so any equivalent can be checked.',
        ],
      },
    ],
  },

  'incoloy-825-fasteners': {
    updated: '2026-12-24',
    sources: [SMC_825, RA_A20],
    sections: [
      {
        h2: 'What Does Each Element in Incoloy 825 Do?',
        paragraphs: [
          'Incoloy 825 (UNS N08825, W.Nr. 2.4858) is a nickel-iron-chromium alloy with molybdenum, copper and titanium. Special Metals explains the role of each addition, which is the best guide to where 825 bolts belong.',
        ],
        table: {
          caption: 'Incoloy 825 composition and the role of each element (Special Metals bulletin)',
          head: ['Element', 'Range, %', 'What it does'],
          rows: [
            ['Nickel', '38.0–46.0', 'Enough for resistance to chloride-ion stress-corrosion cracking'],
            ['Molybdenum', '2.5–3.5', 'Helps resistance to pitting and crevice corrosion; with nickel and copper, resists reducing acids'],
            ['Copper', '1.5–3.0', 'With nickel and molybdenum, resists sulfuric and phosphoric acid'],
            ['Chromium', '19.5–23.5', 'Resistance to oxidizing substances such as nitric acid, nitrates and oxidizing salts'],
            ['Titanium', '0.6–1.2', 'Stabilizes against sensitization to intergranular corrosion'],
            ['Iron', '22.0 min', 'Remainder of the alloy'],
            ['Carbon', '0.05 max', '–'],
          ],
        },
      },
      {
        h2: 'How Strong Is an Incoloy 825 Bolt?',
        paragraphs: [
          'For annealed bar at room temperature, Special Metals reports typical values of 100 ksi (690 MPa) tensile, 47 ksi (324 MPa) yield and 45% elongation. Typical is not guaranteed, so write the minimum tensile and yield the design needs and ask for the test results.',
        ],
        bullets: [
          'Special Metals lists 825 for chemical processing, pollution control, oil and gas recovery, acid production, pickling, nuclear fuel reprocessing and the handling of radioactive wastes.',
          'Special Metals also places 825 in NACE MR0175 for oil and gas service; where your project specifies MR0175, write that requirement into the order.',
        ],
      },
      {
        h2: 'Incoloy 825 or Alloy 20 Fasteners?',
        paragraphs: [
          'Both are used in sulfuric acid. 825 carries more nickel (38.0–46.0% against 32.5–35.0%) and is stabilized with titanium; [alloy 20](/alloy-20-fasteners/) carries more copper (3.0–4.0% against 1.5–3.0%) and is stabilized with columbium (Rolled Alloys).',
        ],
        bullets: [
          'Which one when: match the bolting to the equipment alloy, so an 825 vessel or [825 flange](/flanges/incoloy-825-flange/) gets 825 studs; step up to [Hastelloy C276](/hastelloy-c276-fasteners/) where pitting is the main risk, since C-276 carries 15.0–17.0% molybdenum against 2.5–3.5% in 825.',
          'For seawater bolting, compare [Inconel 625 fasteners](/inconel-625-fasteners/). For forged parts in the age-hardened version of 825, see [Incoloy 925 flanges](/flanges/incoloy-925-flange/).',
        ],
      },
      {
        h2: 'What to Write on the Order',
        bullets: [
          'Write on the order: stud bolts, Incoloy 825 (UNS N08825), bar to ASTM B425, annealed, minimum tensile and yield stated, 3/4 in UNC × 140 mm, each with 2 heavy hex nuts in N08825, EN 10204 3.1 certificate, qty __ sets.',
          'Special Metals lists ASTM B425 (ASME SB425) for rod and bar and ASTM B564 for forgings.',
        ],
        cta: CTA,
      },
      {
        h2: 'Checks and Mistakes With 825 Bolting',
        bullets: [
          'Certificate chemistry: nickel 38.0–46.0%, molybdenum 2.5–3.5%, copper 1.5–3.0% and titanium 0.6–1.2%.',
          'The heat number on the certificate matches the tag on each bag.',
          'Mistake: accepting Incoloy 800 or 800H bolts in place of 825. They are different alloys, aimed at high-temperature service rather than acids; check for UNS N08825 on the certificate.',
          'Mistake: leaving the nut alloy open. Stainless nuts on 825 studs become the weak point in acid service.',
        ],
      },
    ],
  },
};
