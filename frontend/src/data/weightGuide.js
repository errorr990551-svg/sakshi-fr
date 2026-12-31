// Text under the tool on /weight-calculator/, rendered by CategoryGuide.
// Weights are calculated with the formulas of the first table and the densities of the calculator. The MS pipe table is a
// selection from IS 1239 (Part 1): 2004, Tables 3 to 5, read on 30 Dec 2026.
export const WEIGHT_GUIDE = {
  updated: '2026-12-30',
  sources: [
    'https://law.resource.org/pub/in/bis/S10/is.1239.1.2004.pdf',
    'https://www.outokumpu.com/-/media/from-sharepoint/documents/product/outokumpu-steel-grades-properties-global-standards.pdf',
    'https://standards.iteh.ai/catalog/standards/iso/881db5b1-400a-47c9-8bcd-d5f047b59972/iso-1035-2026',
  ],
  sections: [
    {
      h2: 'Which Formula Gives the Weight?',
      paragraphs: [
        'Weight is volume times density. With sizes in millimetres and density in g/cm³ the formulas below give kilograms per metre. The short form for 304 is handy when you only have a phone.',
      ],
      table: {
        caption: 'Steel weight formulas. Sizes in mm, result in kg per metre, for sheet in kg per square metre',
        head: ['Shape', 'Formula for any grade', 'Short form for 304', 'Example in 304'],
        rows: [
          ['Round pipe, tube', '3.1416 × (OD − wall) × wall × density ÷ 1000', '(OD − wall) × wall × 0.0249', '60.3 × 2.77 mm: 3.97 kg'],
          ['Round bar', '0.7854 × diameter × diameter × density ÷ 1000', 'diameter × diameter × 0.00623', '25 mm: 3.89 kg'],
          ['Hex bar', '0.866 × width × width × density ÷ 1000', 'width × width × 0.00687', '24 mm: 3.96 kg'],
          ['Square bar', 'side × side × density ÷ 1000', 'side × side × 0.00793', '20 mm: 3.17 kg'],
          ['Flat bar', 'width × thickness × density ÷ 1000', 'width × thickness × 0.00793', '50 × 6 mm: 2.38 kg'],
          ['Sheet, plate', 'thickness × density', 'thickness × 7.93', '3 mm: 23.8 kg'],
        ],
      },
      bullets: [
        'OD is the outside diameter. The width of a hex bar is measured across the flats, where the spanner sits.',
        'The calculator has no button for hex, square and flat bar. Use the formula for them.',
        'Metres in a coil: see the [coil page](/stainless-steel-coil/). Bars from 6 to 200 mm in 304: see the [round bar page](/stainless-steel-round-bar/).',
      ],
    },
    {
      h2: 'How Much Does MS Round Pipe Weigh per Metre?',
      paragraphs: [
        'MS pipe for water, air and steam is sold in India as light, medium or heavy, to IS 1239. The class sets the wall, and the wall sets the weight. A heavy 50 NB pipe weighs 52% more than a light one.',
      ],
      table: {
        caption: 'MS pipe with plain ends: wall in mm / kg per metre. Selection from IS 1239 (Part 1): 2004',
        compact: true,
        head: ['Size', 'Outside (about)', 'Light', 'Medium', 'Heavy'],
        rows: [
          ['15 NB', '21 mm', '2.0 / 0.95', '2.6 / 1.21', '3.2 / 1.44'],
          ['25 NB', '34 mm', '2.6 / 1.98', '3.2 / 2.41', '4.0 / 2.93'],
          ['40 NB', '48 mm', '2.9 / 3.23', '3.2 / 3.56', '4.0 / 4.37'],
          ['50 NB', '60 mm', '2.9 / 4.08', '3.6 / 5.03', '4.5 / 6.19'],
          ['80 NB', '89 mm', '3.2 / 6.72', '4.0 / 8.36', '4.8 / 9.90'],
          ['100 NB', '114 mm', '3.6 / 9.75', '4.5 / 12.2', '5.4 / 14.5'],
          ['150 NB', '165 mm', '–', '4.8 / 18.9', '5.4 / 21.3'],
        ],
      },
      bullets: [
        'A single medium or heavy pipe may weigh 10% more or less than the table. A load of 10 tonnes or more may be 7.5% off.',
        'Other sizes: choose Carbon Steel in the calculator and type the outside diameter and wall.',
        'Pipe to ASTM A106 or A53 goes by schedule. Take the wall from the [pipe schedule chart](/pipe-schedule-chart/).',
      ],
    },
    {
      h2: 'Does the Grade Change the Weight?',
      paragraphs: [
        'Only a little: between MS and 316 it is under 2%. The wall matters far more. A 2 inch pipe in Sch 40S weighs 38% more than in Sch 10S. So check the wall first and the grade second.',
      ],
      table: {
        caption: 'Density in g/cm³ by grade. The last column is rounded by the steel maker Outokumpu',
        compact: true,
        head: ['Grade', 'In this calculator', 'Compared with 304', 'Outokumpu'],
        rows: [
          ['MS, carbon steel', '7.85', '1.0% lighter', '7.8'],
          ['Duplex 2205', '7.82', '1.4% lighter', '7.8'],
          ['304, 304L, 321', '7.93', '–', '7.9'],
          ['316, 316L', '7.98', '0.6% heavier', '8.0'],
          ['310S', '7.98', '0.6% heavier', '7.8'],
        ],
      },
    },
    {
      h2: 'What Do Round Bar and Sheet Weigh in MS and in SS 304?',
      table: {
        caption: 'Calculated weight in kg, bar per metre and sheet per square metre',
        compact: true,
        head: ['Item', 'MS', 'SS 304'],
        rows: [
          ['Round bar 12 mm', '0.89', '0.90'],
          ['Round bar 16 mm', '1.58', '1.59'],
          ['Round bar 20 mm', '2.47', '2.49'],
          ['Round bar 25 mm', '3.85', '3.89'],
          ['Round bar 32 mm', '6.31', '6.38'],
          ['Round bar 50 mm', '15.4', '15.6'],
          ['Sheet 1 mm', '7.85', '7.93'],
          ['Sheet 2 mm', '15.7', '15.9'],
          ['Plate 5 mm', '39.3', '39.7'],
          ['Plate 10 mm', '78.5', '79.3'],
        ],
      },
    },
    {
      h2: 'How Do You Check an Invoice or a Weighbridge Slip?',
      paragraphs: [
        'Calculate every line, add the lines up and compare the total with the slip. The size of the gap tells you where to look.',
      ],
      table: {
        caption: 'What a gap between calculated and weighed steel can mean',
        head: ['Gap', 'Possible reason', 'What to do'],
        rows: [
          ['About 1%', 'Another density, or rounding', 'Nothing'],
          ['Up to 4%', 'Rolling tolerance. A hot-rolled 40 mm bar may be 0.8 mm thicker to ISO 1035', 'Measure a few pieces'],
          ['Up to 7.5%', 'MS pipe. IS 1239 allows it on a load of 10 tonnes or more', 'Weigh single pipes. Each may be 10% off'],
          ['Much more', 'Wrong wall, wrong length or a missing bundle', 'Measure the wall at the pipe end before you sign'],
        ],
      },
      bullets: [
        'Offers in different units: price per kg × kg per metre = price per metre. Compare the price per metre, because you need length, not weight.',
        'Ask each seller whether the invoice shows calculated or weighed kilograms.',
      ],
      cta: { label: 'Send your list for a quotation', href: '/contact-us/' },
    },
    {
      h2: 'Which Mistakes Give a Wrong Weight?',
      bullets: [
        '50.8 mm typed for a 2 inch pipe. The pipe measures 60.3 mm outside, only a 2 inch tube measures 50.8 mm. With a 2.77 mm wall the result is 17% too low.',
        'The NB size typed as the outside diameter. 50 NB pipe is about 60 mm outside.',
        'Radius instead of diameter for a bar. You then get a quarter of the weight.',
        'Length in millimetres. The calculator needs metres: 6, not 6000.',
        'A flange typed as a plain ring. The hub is missing and the bolt holes count as steel. The [flange weight chart](/flange-weight-chart/) has the real weight by size and class.',
      ],
    },
  ],
  faqs: [
    { q: 'How do I calculate the weight of a round pipe?', a: 'Take the wall off the outside diameter, multiply by the wall, then by 0.0249 for SS 304 or 0.0247 for MS. All sizes are in mm and the result is kilograms per metre.' },
    { q: 'How much does a 25 mm round bar weigh?', a: '3.85 kg per metre in MS and 3.89 kg in SS 304. The short form is diameter × diameter × 0.00617 for MS and × 0.00623 for 304.' },
    { q: 'How much does an 8 × 4 feet stainless steel sheet weigh?', a: 'In 304 it is 23.6 kg for each millimetre of thickness. A 3 mm sheet weighs about 71 kg.' },
    { q: 'Can I calculate a steel casing pipe here?', a: 'Yes. Choose Pipe / Tube and type the outside diameter, wall and length. Couplings are not counted.' },
    { q: 'Is the calculated weight exact?', a: 'It is exact for the sizes you type. Real steel may be a little thicker or thinner within its standard, so expect a gap of a few percent.' },
  ],
};
