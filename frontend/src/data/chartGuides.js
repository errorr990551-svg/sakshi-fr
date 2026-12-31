// Text and tables of the pipe schedule chart, rendered by CategoryGuide. (Flange charts: flangeChartPages.js.)
// Pipe walls: ASME B36.10M / B36.19M as tabulated by Engineering ToolBox (up to NPS 8, read 2026-12-31)
// and on Wikipedia (Sch 40, 80 and 160 at NPS 10 and 12, XXS at NPS 8, read 2026-11-28).
// Bores are calculated: outside diameter minus two walls, rounded to 0.1 mm.
const PIPE_TABLE = 'https://www.engineeringtoolbox.com/asme-steel-pipes-sizes-d_42.html';
const PIPE_TERMS = 'https://www.engineeringtoolbox.com/pipe-schedules-d_557.html';
const NPS_DN = 'https://www.engineeringtoolbox.com/nps-nominal-pipe-sizes-d_45.html';
const WIKI_NPS = 'https://en.wikipedia.org/wiki/Nominal_Pipe_Size';

export const PIPE_SCHEDULE_CRUMBS = [
  { name: 'Engineering Tools & Charts', url: '/weight-calculator/' },
  { name: 'Pipe Schedule Chart', url: '/pipe-schedule-chart/' },
];

export const PIPE_SCHEDULE_GUIDE = {
  updated: '2026-12-31',
  sources: [PIPE_TABLE, PIPE_TERMS, NPS_DN, WIKI_NPS],
  sections: [
    {
      h2: 'Pipe Schedule Chart: OD and Wall Thickness in mm',
      id: 'chart',
      paragraphs: [
        'Find the pipe size on the left and read the wall under its schedule. The outside diameter (OD) is fixed by the nominal size. The schedule sets the wall, and so the bore. Schedules with an S (5S, 10S, 40S, 80S) are the stainless steel series of ASME B36.19M. Schedules 10 to 160 and the weights STD, XS and XXS are in ASME B36.10M.',
      ],
      table: {
        caption: 'Pipe OD and wall thickness (mm) to ASME B36.10M and B36.19M',
        head: ['NPS', 'DN', 'OD', 'Sch 5S', 'Sch 10S', 'Sch 40S / STD', 'Sch 40', 'Sch 80S / XS', 'Sch 80', 'Sch 160', 'XXS'],
        rows: [
          ['1/2', '15', '21.34', '1.65', '2.11', '2.77', '2.77', '3.73', '3.73', '4.78', '7.47'],
          ['3/4', '20', '26.67', '1.65', '2.11', '2.87', '2.87', '3.91', '3.91', '5.56', '7.82'],
          ['1', '25', '33.40', '1.65', '2.77', '3.38', '3.38', '4.55', '4.55', '6.35', '9.09'],
          ['1-1/4', '32', '42.16', '1.65', '2.77', '3.56', '3.56', '4.85', '4.85', '6.35', '9.70'],
          ['1-1/2', '40', '48.26', '1.65', '2.77', '3.68', '3.68', '5.08', '5.08', '7.14', '10.16'],
          ['2', '50', '60.33', '1.65', '2.77', '3.91', '3.91', '5.54', '5.54', '8.74', '11.07'],
          ['2-1/2', '65', '73.03', '2.11', '3.05', '5.16', '5.16', '7.01', '7.01', '9.53', '14.02'],
          ['3', '80', '88.90', '2.11', '3.05', '5.49', '5.49', '7.62', '7.62', '11.13', '15.24'],
          ['4', '100', '114.30', '2.11', '3.05', '6.02', '6.02', '8.56', '8.56', '13.49', '17.12'],
          ['5', '125', '141.30', '2.77', '3.40', '6.55', '6.55', '9.53', '9.53', '15.88', '19.05'],
          ['6', '150', '168.28', '2.77', '3.40', '7.11', '7.11', '10.97', '10.97', '18.26', '21.95'],
          ['8', '200', '219.08', '2.77', '3.76', '8.18', '8.18', '12.70', '12.70', '23.01', '22.23'],
          ['10', '250', '273.05', '3.40', '4.19', '9.27', '9.27', '12.70', '15.09', '28.58', '-'],
          ['12', '300', '323.85', '3.96', '4.57', '9.53', '10.31', '12.70', '17.45', '33.32', '-'],
        ],
      },
      bullets: [
        'The dash at NPS 10 and 12 means that the value is not in the tables used here.',
      ],
    },
    {
      h2: 'What Is the Inside Diameter for Each Schedule?',
      id: 'inside-diameter',
      paragraphs: [
        'The bore is the outside diameter minus two walls. For NPS 4 Sch 40 that is 114.30 − 2 × 6.02 = 102.3 mm. The figures below come from the wall table above. They are nominal: a real pipe differs a little, because its wall and diameter have tolerances.',
      ],
      table: {
        caption: 'Nominal inside diameter (mm), calculated from the wall table above',
        head: ['NPS', 'DN', 'Sch 5S', 'Sch 10S', 'Sch 40S / STD', 'Sch 80S / XS', 'Sch 160', 'XXS'],
        rows: [
          ['1/2', '15', '18.0', '17.1', '15.8', '13.9', '11.8', '6.4'],
          ['3/4', '20', '23.4', '22.5', '20.9', '18.9', '15.6', '11.0'],
          ['1', '25', '30.1', '27.9', '26.6', '24.3', '20.7', '15.2'],
          ['1-1/4', '32', '38.9', '36.6', '35.0', '32.5', '29.5', '22.8'],
          ['1-1/2', '40', '45.0', '42.7', '40.9', '38.1', '34.0', '27.9'],
          ['2', '50', '57.0', '54.8', '52.5', '49.3', '42.9', '38.2'],
          ['2-1/2', '65', '68.8', '66.9', '62.7', '59.0', '54.0', '45.0'],
          ['3', '80', '84.7', '82.8', '77.9', '73.7', '66.6', '58.4'],
          ['4', '100', '110.1', '108.2', '102.3', '97.2', '87.3', '80.1'],
          ['5', '125', '135.8', '134.5', '128.2', '122.2', '109.5', '103.2'],
          ['6', '150', '162.7', '161.5', '154.1', '146.3', '131.8', '124.4'],
          ['8', '200', '213.5', '211.6', '202.7', '193.7', '173.1', '174.6'],
          ['10', '250', '266.3', '264.7', '254.5', '247.7', '215.9', '-'],
          ['12', '300', '315.9', '314.7', '304.8', '298.5', '257.2', '-'],
        ],
      },
      bullets: [
        'A [weld neck flange](/flanges/weld-neck-flanges/) is bored to the same figure, so its order needs the schedule as well as the pipe size.',
        'The same holds for [butt weld fittings](/buttweld-fittings/): an elbow in Sch 10S does not match a pipe in Sch 40S.',
      ],
    },
    {
      h2: 'What Do NPS, DN, STD, XS and XXS Mean?',
      id: 'terms',
      paragraphs: [
        'NPS and DN name the size of the pipe. The schedule, or one of the old names STD, XS and XXS, names the wall. An order needs one of each.',
      ],
      table: {
        caption: 'Names on a pipe drawing, with NPS 2 as the example',
        head: ['On the drawing', 'What it means', 'Example'],
        rows: [
          ['NPS, or "inch"', 'Nominal size. Up to NPS 12 it is not the outside diameter; from NPS 14 it is the outside diameter in inches', 'NPS 2 measures 60.3 mm outside'],
          ['DN, or NB', 'The metric name of the same size. It is a name, not a measurement', 'NPS 2 is DN 50, or 50 NB'],
          ['Sch 5S, 10S, 40S, 80S', 'Wall series for stainless steel pipe, ASME B36.19M', 'Sch 10S is 2.77 mm'],
          ['Sch 10 to Sch 160', 'Wall series for steel pipe in general, ASME B36.10M', 'Sch 160 is 8.74 mm'],
          ['STD, XS, XXS', 'Older names: standard, extra strong and double extra strong. XH and XXH mean the same as XS and XXS', '3.91, 5.54 and 11.07 mm'],
        ],
      },
    },
    {
      h2: 'Is Sch 40 the Same as Sch 40S and STD?',
      id: 'sch-40-40s-std',
      paragraphs: [
        'Up to NPS 10, yes: Sch 40, Sch 40S and STD are one wall. Up to NPS 8 the same is true of Sch 80, Sch 80S and XS. In larger sizes the S schedules and the old names stay behind, while Sch 40 and Sch 80 go on growing.',
      ],
      bullets: [
        'NPS 10: Sch 80 is 15.09 mm, but Sch 80S and XS are 12.70 mm.',
        'NPS 12: Sch 40 is 10.31 mm, but Sch 40S and STD are 9.53 mm. That is about 8% more metal per metre.',
        'NPS 12: Sch 80 is 17.45 mm, but Sch 80S and XS are 12.70 mm. That is about 35% more metal per metre.',
        'XXS is not always the thickest. At NPS 8 it is 22.23 mm, and Sch 160 is 23.01 mm.',
      ],
    },
    {
      h2: 'Does DN on a European Drawing Mean the Same Pipe?',
      id: 'dn-iso-asme',
      paragraphs: [
        'Not always. DN is only a name, and the pipe standards give it different outside diameters. ISO and ASME pipe agree within 0.3 mm in most sizes from DN 15 to DN 300, but not at DN 65 and DN 125. Seamless pipe to DIN EN 10220 can differ in more sizes.',
      ],
      table: {
        caption: 'Same DN, different outside diameters (mm)',
        head: ['Size', 'ISO 6708 pipework', 'DIN EN 10220 seamless pipe', 'ASME pipe'],
        rows: [
          ['DN 50 (NPS 2)', '60.3', '57.0', '60.3'],
          ['DN 65 (NPS 2-1/2)', '76.1', '76.1', '73.0'],
          ['DN 100 (NPS 4)', '114.3', '108', '114.3'],
          ['DN 125 (NPS 5)', '139.7', '133', '141.3'],
          ['DN 150 (NPS 6)', '168.3', '159', '168.3'],
        ],
      },
      bullets: [
        'On a DN drawing, look for the outside diameter in mm and write it on the order. Flange bores, fittings and clamps must fit that figure, not the DN.',
        'Hygienic tube is one more system, named by its real outside diameter. See the [EP pipe and tube size chart](/resources/ep-pipe-size-chart/).',
      ],
    },
    {
      h2: 'Does the Schedule Tell You the Pressure?',
      id: 'schedule-and-pressure',
      paragraphs: [
        'No. The schedule number began as a rough guide, about 1000 × service pressure ÷ allowable stress. The pressure a pipe may carry depends on its size, grade, temperature and design code. Sch 40S pipe carries more in NPS 4 than in NPS 6, for example, because the wall is 5.3% of the diameter in NPS 4 and 4.2% in NPS 6. Your designer works out the wall first, and the schedule is then the next wall up on the chart.',
      ],
      bullets: [
        'The design uses the thinnest wall, not the chart wall. ASTM A312 lets a pipe be 12.5% thinner than nominal: NPS 4 Sch 40S is 6.02 mm on the chart and may measure 5.27 mm.',
      ],
    },
    {
      h2: 'Which Schedules Are Used for Stainless and EP Pipe?',
      id: 'stainless-schedules',
      paragraphs: [
        'Stainless process pipe to ASTM A312 is mostly ordered in Sch 5S, 10S and 40S. Sch 10S is a common wall for electropolished pipe. Mass per metre for Sch 5S to 80S is on the [EP pipe size chart](/resources/ep-pipe-size-chart/), and any other size can be worked out on the [weight calculator](/weight-calculator/).',
        'A clear order line gives the schedule and the wall: "ASTM A312 TP316L seamless pipe, NPS 4 (DN 100), Sch 10S, 114.3 × 3.05 mm, 600 m, EN 10204 3.1." For [electropolished pipe](/electropolished-pipes/), add the inside finish as a maximum Ra.',
      ],
      cta: { label: 'Send your pipe sizes for a quotation', href: '/contact-us/' },
    },
  ],
  faqs: [
    { q: 'What is the wall thickness of 2 inch Sch 40 pipe?', a: '3.91 mm, on an outside diameter of 60.3 mm. The bore is 52.5 mm. In 2 inch, Sch 40, Sch 40S and STD are the same wall.' },
    { q: 'What does the S in Sch 10S stand for?', a: 'It marks the stainless steel series of ASME B36.19M: Sch 5S, 10S, 40S and 80S. Copy the S from the drawing to the order: from NPS 10 up, Sch 80S is a thinner wall than Sch 80.' },
    { q: 'Is Sch 80 the same as XS?', a: 'Up to NPS 8, yes. From NPS 10, XS stays at 12.70 mm, while Sch 80 is 15.09 mm at NPS 10 and 17.45 mm at NPS 12.' },
    { q: 'What is DN 100 in inches?', a: 'NPS 4. The ASME pipe measures 114.3 mm outside, and its bore depends on the schedule: 102.3 mm in Sch 40S. DN is a name for the size, not a measurement.' },
    { q: 'Do you supply walls that are not on the chart?', a: 'Send the outside diameter, the wall in mm, the grade and the quantity. The quotation says whether the pipe can be supplied in that wall, and to which standard.' },
  ],
};
