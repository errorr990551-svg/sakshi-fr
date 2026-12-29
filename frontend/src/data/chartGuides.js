// Text and table of the pipe schedule chart, rendered by CategoryGuide. (Flange charts: flangeChartPages.js.)
// Pipe walls: ASME B36.10M / B36.19M as tabulated on https://en.wikipedia.org/wiki/Nominal_Pipe_Size (read 2026-11-28).
const PIPE_SOURCE = 'https://en.wikipedia.org/wiki/Nominal_Pipe_Size';

export const PIPE_SCHEDULE_GUIDE = {
  updated: '2026-11-28',
  sources: [PIPE_SOURCE],
  sections: [
    {
      h2: 'Pipe Schedule Chart: Wall Thickness by NPS (mm)',
      paragraphs: [
        'The outside diameter of a pipe is fixed by its nominal pipe size (NPS); the schedule sets the wall, and so the bore. Schedules with an S (5S, 10S, 40S, 80S) are the stainless steel series of ASME B36.19M. Schedules 10, 40, 80 and 160 and the weights STD, XS and XXS are in ASME B36.10M.',
      ],
      table: {
        caption: 'Pipe OD and wall thickness (mm) to ASME B36.10M and B36.19M',
        head: ['NPS', 'OD', 'Sch 5S', 'Sch 10S', 'Sch 40S / STD', 'Sch 40', 'Sch 80S / XS', 'Sch 80', 'Sch 160', 'XXS'],
        rows: [
          ['1/2', '21.34', '1.65', '2.11', '2.77', '2.77', '3.73', '3.73', '4.78', '7.47'],
          ['3/4', '26.67', '1.65', '2.11', '2.87', '2.87', '3.91', '3.91', '5.56', '7.82'],
          ['1', '33.40', '1.65', '2.77', '3.38', '3.38', '4.55', '4.55', '6.35', '9.09'],
          ['1-1/4', '42.16', '1.65', '2.77', '3.56', '3.56', '4.85', '4.85', '6.35', '9.70'],
          ['1-1/2', '48.26', '1.65', '2.77', '3.68', '3.68', '5.08', '5.08', '7.14', '10.16'],
          ['2', '60.33', '1.65', '2.77', '3.91', '3.91', '5.54', '5.54', '8.74', '11.07'],
          ['2-1/2', '73.03', '2.11', '3.05', '5.16', '5.16', '7.01', '7.01', '9.53', '14.02'],
          ['3', '88.90', '2.11', '3.05', '5.49', '5.49', '7.62', '7.62', '11.13', '15.24'],
          ['4', '114.30', '2.11', '3.05', '6.02', '6.02', '8.56', '8.56', '13.49', '17.12'],
          ['6', '168.28', '2.77', '3.40', '7.11', '7.11', '10.97', '10.97', '18.26', '21.95'],
          ['8', '219.08', '2.77', '3.76', '8.18', '8.18', '12.70', '12.70', '23.01', '22.23'],
          ['10', '273.05', '3.40', '4.19', '9.27', '9.27', '12.70', '15.09', '28.58', '-'],
          ['12', '323.85', '3.96', '4.57', '9.53', '10.31', '12.70', '17.45', '33.32', '-'],
        ],
      },
    },
    {
      h2: 'Sch 40 Is Not Always Sch 40S',
      paragraphs: [
        'Up to NPS 8, Sch 40S, STD and Sch 40 give the same wall, and so do Sch 80S, XS and Sch 80. From NPS 10 they split: at NPS 10, Sch 80 is 15.09 mm against 12.70 mm for 80S; at NPS 12, Sch 40 is 10.31 mm against 9.53 mm for 40S. A drawing that says "Sch 40" at 12 in calls for a heavier pipe than one that says "40S", so the two must not be swapped on a purchase order.',
        'XXS is thicker than Sch 160 up to NPS 6, but at NPS 8 it is thinner (22.23 against 23.01 mm). The dash at NPS 10 and 12 means the value is not in the source table used here.',
      ],
    },
    {
      h2: 'Which Schedules Are Used for Stainless and EP Pipe',
      paragraphs: [
        'Stainless process pipe to ASTM A312 is mostly ordered in Sch 5S, 10S and 40S, because the corrosion allowance that drives heavy carbon steel walls is not needed. Sch 10S is a common wall for electropolished pipe. Wall with mass per metre for 5S to 80S is on the [EP pipe size chart](/resources/ep-pipe-size-chart/), and any size can be worked out on the [weight calculator](/weight-calculator/).',
      ],
      bullets: [
        'For the RFQ, state NPS and schedule (for example NPS 2 Sch 10S), the standard (ASTM A312), the grade (TP316L) and, for EP pipe, the internal finish (SF1 or SF4).',
      ],
    },
  ],
};
