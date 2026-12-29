// Titles, texts and tables of the flange bolt, weight and ASME B16.47 chart pages (FlangeChartPage.jsx, prerender.js).
// Every flange figure in the text comes from flangeCharts.js, so text, tables, finders and downloads always agree.
import {
  B165, BOLTS, CHART_CLASSES, MATERIALS, flange, largeFlange, boltMatrix, boltTable, weightTable, largeTable, largeWeightTable, mm1, kg, kg0,
} from './flangeCharts.js';

const WERMAC = 'https://www.wermac.org';
const ETB = 'https://www.engineeringtoolbox.com';
const UPDATED = '2026-12-29';

const f150 = (nps) => flange('150', nps);
const f300 = (nps) => flange('300', nps);
const bolts = (r) => `${r.n} stud bolts of ${r.bolt} inch × ${r.studRf} mm`;
const jump = (pairs) => pairs.map(([label, id]) => `[${label}](#${id})`).join(', ');
const threeWeights = (r) => `about ${kg(r.kgWn)} kg as a weld neck, ${kg(r.kgSo)} kg as a slip-on and ${kg(r.kgBl)} kg as a blind`;

// ---------- /flange-bolt-chart/ ----------
const holeOf = Object.fromEntries(Object.values(B165).flat().map((r) => [r.bolt, r.hole]));
const boltSizes = Object.keys(BOLTS).filter((s) => holeOf[s]).sort((a, b) => BOLTS[a].mm - BOLTS[b].mm);
const stud4 = { s: BOLTS['5/8'].mm / 3, n: BOLTS['5/8'].mm, h: f150('4').t, rf: 1.5, g: 3 };
const stud4Length = 2 * (stud4.s + stud4.n + stud4.h + stud4.rf) + stud4.g;

const boltPage = {
  title: 'Flange Bolt Chart: Size, Number & Length, Class 150 to 2500',
  description: 'Flange bolt size chart for ASME B16.5 Class 150 to 2500, 1/2 to 24 inch: number of bolts, diameter, stud length in mm, spanner size, torque and weight.',
  breadcrumb: 'Flange Bolt Chart',
  h1: 'Flange Bolt Chart: Number, Size and Length of Bolts, Class 150 to 2500',
  desc: `This flange bolt size chart gives the number, diameter and length of the bolts for ASME B16.5 flanges from 1/2 to 24 inch, Class 150 to 2500. For example, a 4 inch (100 NB) Class 150 raised face joint takes ${bolts(f150('4'))}, each with two heavy hex nuts.`,
  cta: 'Request a Quote for Flange Bolts',
  guide: {
    updated: UPDATED,
    sources: [
      `${WERMAC}/bolts/dimensions_stud-bolts_class-150_rf-rtj-flanges_asme-b16-5.html`,
      `${WERMAC}/bolts/bolts_method-for-calculating-stud-bolt-lengths-for-flanged-connections.html`,
      `${WERMAC}/bolts/bolts_bolting-torque-tables_stud-bolts_flange-bolt-up_table2.html`,
      `${WERMAC}/bolts/bolts_bolting-torque-tables_stud-bolts_flange-bolt-up.html`,
      `${WERMAC}/bolts/bolts_stud-bolts_for-flanged-connections.html`,
      `${WERMAC}/bolts/dimensions_heavy-hex-nuts_asme-B18-2-2_used-with-stud-bolts-asme-B16-5.html`,
      `${WERMAC}/flanges/flanges_bolt-hole-orientation.html`,
      `${WERMAC}/flanges/flanges_torque-tightening_torque-wrenches.html`,
      `${ETB}/flanges-bolts-dimensions-d_464.html`,
    ],
    sections: [
      {
        h2: 'How Many Bolts Does a Flange Take, and Which Size?',
        paragraphs: [
          'Find the pipe size on the left and go across to the class. “8 × 5/8” means eight bolts of 5/8 inch. The number is always a multiple of four, and it is the same for every type of that size and class: weld neck, slip-on, blind, socket weld, threaded and lap joint.',
          `Go straight to the bolt lengths: ${jump(CHART_CLASSES.map((c) => [`Class ${c}`, `class-${c}`]))}.`,
        ],
        table: boltMatrix(),
        bullets: [
          'A dash means that ASME B16.5 has no flange of that size in that class.',
          'Class 400 is left out here to keep the table easy to read. It is in the finder above and in the Excel file.',
          'Flanges from 26 to 60 inch have their own bolts: see [ASME B16.47 flange dimensions](/asme-b16-47-flange-dimensions/).',
        ],
      },
      {
        h2: 'Stud Bolt Length in mm, Class by Class',
        paragraphs: [
          'The lengths are for two flanges of the same size and class with one gasket between them. Check the facing first, because a raised face joint and a ring joint need different studs. A machine bolt has a head and only one nut, so it is shorter than a stud. The last column is the weight of all studs for one joint, with two heavy hex nuts each.',
          'Anything else between the flanges makes the bolts longer. For a [spectacle blind](/flanges/spectacle-blind-flanges/), a [paddle blind or spacer](/flanges/paddle-blind-spacer-flanges/) or a wafer valve, add its thickness and the second gasket.',
        ],
        subsections: CHART_CLASSES.map((cls) => ({ id: `class-${cls}`, h3: `Class ${cls} Flange Bolts`, table: boltTable(cls) })),
      },
      {
        h2: 'How Is the Stud Bolt Length Worked Out?',
        paragraphs: [
          'A stud goes through both nuts, both flanges and the gasket, and stands out a little at each end. The usual formula is L = 2 × (s + n + h + rf) + g. Here s is the free thread at each end (one third of the bolt diameter), n is the nut height (the same as the bolt diameter), h is the flange thickness, rf is the height of the raised face and g is the gasket.',
          `Example, 4 inch Class 150 with a ${stud4.g} mm gasket: 2 × (${mm1(stud4.s)} + ${mm1(stud4.n)} + ${mm1(stud4.h)} + ${stud4.rf}) + ${stud4.g} = ${Math.round(stud4Length)} mm. The chart says ${f150('4').studRf} mm. The formula gives a theoretical length and the lengths in the chart are rounded, so order the chart length. Use the formula for joints that are not in a chart.`,
        ],
        figure: {
          src: '/diagrams/flange-stud-length-4-inch-class-150.svg', width: 640, height: 657,
          alt: 'Section through one bolt of a 4 inch Class 150 flange joint: free thread, nut, flange, raised face and gasket add up to the stud length',
          caption: 'What makes up the length of a stud bolt: 4 inch Class 150, raised face. Drawn to scale from the figures on this page.',
        },
        bullets: [
          'A stud is measured without its pointed ends. A machine bolt is measured from under the head.',
          'The chart lengths include one spiral wound gasket of 4.5 mm, pressed to 3 mm when the joint is tight.',
          'The published tables allow ±1.6 mm on studs up to 12 inch long, ±3.2 mm from 12 to 18 inch and ±6.4 mm above 18 inch.',
          'For tightening with a hydraulic tensioner, studs are often made one bolt diameter longer. Write it on the order.',
        ],
      },
      {
        h2: 'Flange Bolt Size in mm, Hole Size and Spanner Size',
        paragraphs: [
          'ASME B16.5 gives bolts and bolt holes in inches, even when the other sizes are in mm. So 15.9 mm is only the diameter of a 5/8 inch bolt written in mm. It is not a metric bolt, and a metric nut does not fit it.',
          'The hole is always 1/8 inch (3.2 mm) larger than the bolt. Threads are coarse (UNC) up to 1 inch. From 1-1/8 inch, studs have 8 threads per inch (8UN).',
        ],
        table: {
          caption: 'Flange bolt sizes in mm, with bolt hole, thread and spanner for the heavy hex nut',
          head: ['Bolt (inch)', 'Diameter, mm', 'Hole, mm', 'Threads per inch', 'Spanner, mm'],
          rows: boltSizes.map((s) => [s, mm1(BOLTS[s].mm), mm1(holeOf[s]), String(BOLTS[s].tpi), String(BOLTS[s].spanner)]),
          dense: true,
        },
      },
      {
        h2: 'Flange Bolt Torque Chart in Nm',
        paragraphs: [
          'A torque is only right for its own conditions. This table is for studs tightened to half of their yield strength, with lubricant on the thread and on the nut face (nut factor K = 0.16) and a spiral wound gasket filled with graphite or PTFE. If the gasket maker or your plant gives another value, use that one.',
          'The formula behind it is T = K × d × F: nut factor, bolt diameter and bolt load. We worked out every value again with this formula, plus 10% for the load that a bolt loses in the first day. Our results agree with the published tables within about 1%.',
        ],
        table: {
          caption: 'Torque in Nm for lubricated studs: ASTM A193 B7 in three steps, stainless B8 Class 2 final value',
          head: ['Bolt (inch)', 'B7, step 1 (30%)', 'B7, step 2 (70%)', 'B7, final (100%)', 'B8 Class 2, final'],
          rows: boltSizes.filter((s) => BOLTS[s].b7[2]).map((s) => [s, ...[...BOLTS[s].b7, BOLTS[s].b8[2]].map((v) => (v ? kg0(v) : '–'))]),
          dense: true,
        },
        bullets: [
          'A dry or rusty thread has more friction. The same torque then presses the gasket with less force.',
          'For a hydraulic torque wrench, the wrench maker’s chart gives the pump pressure for the torque you need.',
        ],
      },
      {
        h2: 'Which Stud and Nut Grade for Which Flange?',
        paragraphs: [
          'The flange material and the design temperature decide the grade. The table shows the usual pairs.',
        ],
        table: {
          caption: 'Usual stud and nut grades by flange material and design temperature',
          head: ['Design temperature', 'Flange material', 'Studs', 'Nuts'],
          rows: [
            ['−29 to 427 °C', 'Carbon steel, ASTM A105', 'ASTM A193 B7', 'ASTM A194 2H'],
            ['−46 to −30 °C', 'Low-temperature steel, ASTM A350 LF2', 'ASTM A320 L7', 'ASTM A194 7'],
            ['−101 to −47 °C', '3.5% nickel steel, ASTM A350 LF3', 'ASTM A320 L7', 'ASTM A194 7'],
            ['−195 to 102 °C', 'Stainless steel, ASTM A182 F304, F304L, F316, F316L, F321, F347', 'ASTM A320 B8 Class 2', 'ASTM A194 8A'],
            ['428 to 537 °C', 'Alloy steel, ASTM A182 F11, F22', 'ASTM A193 B16', 'ASTM A194 2H'],
            ['538 to 648 °C', 'Alloy steel, ASTM A182 F11, F22', 'ASTM A193 B8 Class 1', 'ASTM A194 8A'],
            ['649 to 815 °C', 'Stainless steel, ASTM A182 F304H, F316H', 'ASTM A193 B8 Class 1', 'ASTM A194 8A'],
          ],
        },
        bullets: [
          'The table does not cover every case. For stainless flanges above 102 °C, sour gas or seawater, follow the piping class.',
          'What we supply: [stud bolts](/fasteners/stud-bolts/), [stainless steel bolts and nuts](/fasteners/ss-bolts-nuts/) and [316 stainless steel fasteners](/316-stainless-steel-fasteners/).',
        ],
      },
      {
        h2: 'Where Do the Bolt Holes Go on the Pipe?',
        paragraphs: [
          'Drawings say “all flange bolt holes straddle the centre lines”. On a horizontal pipe, no hole sits exactly at the top, bottom, left or right: each centre line runs between two holes. On a vertical pipe the rule is the same, measured from plant north. Use another position only when the drawing asks for it.',
        ],
        figure: {
          src: '/diagrams/flange-bolt-holes-straddle.svg', width: 640, height: 448,
          alt: 'Two flanges with 8 bolt holes: right, the holes straddle the centre lines; wrong, holes lie on the centre lines',
          caption: 'Right: both centre lines run between two holes. Wrong: holes on the centre lines.',
        },
      },
      {
        h2: 'How to Tighten Flange Bolts',
        bullets: [
          'Clean both faces and look for scratches, dents and burrs. Check the threads too.',
          'Use one new gasket and centre it. Never use an old gasket again and never put two together.',
          'Check the alignment. ASME B31.3 allows faces to be out of parallel by 1/16 inch per foot of diameter (about 5 mm per metre) and holes to be out of line by 1/8 inch (3 mm).',
          'Put lubricant on the threads and on the face of the nut. Hardened washers are recommended in most cases.',
          'Tighten crosswise: one bolt, then the one opposite, then a quarter of the circle further. Make at least four passes and use the torque steps in the table above.',
          'Two or three threads must show above each nut.',
        ],
      },
      {
        h2: 'How to Order Flange Bolts',
        paragraphs: [
          'Order by joint, not by flange. Two flanges make one joint, and one joint takes one set of bolts. For 25 raised face joints of 4 inch (100 NB) Class 150, the order line is:',
          `“${25 * f150('4').n} stud bolts ${f150('4').bolt} inch × ${f150('4').studRf} mm, ASTM A193 B7, each with 2 heavy hex nuts ASTM A194 2H, EN 10204 3.1 certificate.”`,
        ],
        bullets: [
          `Common mistake: the raised face length ordered for a ring joint. The 4 inch Class 150 stud is ${f150('4').studRf} mm for a raised face and ${f150('4').studRtj} mm for a ring joint.`,
          'Common mistake: metric nuts ordered for inch studs, because the rest of the drawing is in mm.',
          'On arrival: count studs and nuts, measure the length and diameter of a few studs, and compare the marks on studs and nuts with the certificate.',
        ],
      },
    ],
    faqs: [
      { q: 'What bolts does a 20 inch (500 NB) Class 150 flange need?', a: `${bolts(f150('20'))} for a raised face joint. The bolt holes are ${mm1(f150('20').hole)} mm. One set with two nuts on each stud weighs about ${kg(f150('20').kgBolts)} kg.` },
      { q: 'What is the bolt hole size of a 3/4 inch Class 300 flange?', a: `It has ${f300('3/4').n} holes of ${mm1(f300('3/4').hole)} mm (3/4 inch) for ${f300('3/4').bolt} inch bolts, on a bolt circle of ${mm1(f300('3/4').pcd)} mm. The stud for a raised face joint is ${f300('3/4').studRf} mm long.` },
      { q: 'Can I use machine bolts instead of stud bolts?', a: `In Class 150 and 300 the chart gives a length for both: for 4 inch Class 150 the machine bolt is ${f150('4').machine} mm and the stud ${f150('4').studRf} mm. Studs with two nuts are the common choice in petrochemical plants. Follow the piping class if you have one.` },
      { q: 'What is the torque for a 5/8 inch flange bolt?', a: `${BOLTS['5/8'].b7[2]} Nm for an ASTM A193 B7 stud and ${BOLTS['5/8'].b8[2]} Nm for a stainless B8 Class 2 stud, with lubricant (K = 0.16) and a spiral wound gasket. Tighten a B7 stud in steps of about ${BOLTS['5/8'].b7[0]}, ${BOLTS['5/8'].b7[1]} and ${BOLTS['5/8'].b7[2]} Nm.` },
      { q: 'Kis flange mein kitne aur kaunse size ke bolt lagte hain?', a: `Chart mein flange ka size aur class dekhiye. Jaise 4 inch (100 NB) Class 150 mein ${f150('4').n} stud bolt lagte hain: ${f150('4').bolt} inch, ${f150('4').studRf} mm lambe, har stud ke saath 2 nut. Class 300 mein isi size ke liye ${f300('4').n} stud bolt ${f300('4').bolt} inch × ${f300('4').studRf} mm ke lagte hain.` },
    ],
  },
};

// ---------- /flange-weight-chart/ ----------
// Weld neck and blind weights in kg from the published chart named in the sources, for the comparison table only
const PUBLISHED = [['150', '2', 2.7, 2.3], ['150', '4', 7.4, 7.7], ['150', '8', 18.9, 21.2], ['150', '20', 88.7, 128.3], ['300', '2', 4.1, 3.6], ['600', '8', 54.0, 63.0], ['900', '8', 84.2, 90.0], ['900', '24', 948.2, 944.6], ['2500', '12', 723.6, 658.8]];
const wn4 = f150('4').kgWn;
const factor = (density) => density / 7.85;
const bl8 = f150('8');
const bl8Weight = 0.00000617 * (bl8.od ** 2 * bl8.t + bl8.rf ** 2 * 1.5 - bl8.n * bl8.hole ** 2 * bl8.t);
const a48 = largeFlange('A', '150', '48');
const b48 = largeFlange('B', '150', '48');

const weightPage = {
  title: 'Flange Weight Chart in kg: Class 150 to 2500, 1/2 to 24 inch',
  description: 'Flange weight chart in kg for weld neck, slip-on and blind flanges, ASME B16.5 Class 150 to 2500, and B16.47 up to 60 inch. With a flange weight calculator.',
  breadcrumb: 'Flange Weight Chart',
  h1: 'Flange Weight Chart in kg: Weld Neck, Slip-On and Blind, Class 150 to 2500',
  desc: `This flange weight chart gives weights in kg for ASME B16.5 flanges, Class 150 to 2500, and for large flanges up to 60 inch. For example, a 4 inch (100 NB) Class 150 flange in carbon steel weighs ${threeWeights(f150('4'))}.`,
  cta: 'Request a Flange Quote',
  guide: {
    updated: UPDATED,
    sources: [
      `${WERMAC}/flanges/weightchart_asme_b16-5.html`,
      `${ETB}/steel-pipes-dimensions-d_43.html`,
      'https://law.resource.org/pub/us/cfr/ibr/inc/ansi/mss.sp-44.2010.pdf',
      'https://law.resource.org/pub/us/cfr/ibr/inc/ansi/mss.sp-51.2012.pdf',
      'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-625.pdf',
      'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-c-276.pdf',
      'https://www.specialmetals.com/documents/technical-bulletins/monel-alloy-400.pdf',
    ],
    sections: [
      {
        h2: 'Flange Weight by Type, Size and Class',
        paragraphs: [
          'Each figure is for one flange in carbon steel with a raised face, without bolts. We calculated the weights from the minimum sizes in ASME B16.5, so a real flange usually weighs a little more. Class 400 is in the calculator above and in the Excel file.',
          `Go straight to a table: ${jump([['weld neck', 'weld-neck'], ['slip-on', 'slip-on'], ['blind', 'blind'], ['26 to 60 inch, Series A', 'series-a'], ['Series B', 'series-b']])}.`,
        ],
        figure: {
          src: '/diagrams/flange-weight-by-type-4-inch.svg', width: 640, height: 291,
          alt: `4 inch Class 150 flanges in section: weld neck ${kg(wn4)} kg, slip-on ${kg(f150('4').kgSo)} kg, blind ${kg(f150('4').kgBl)} kg`,
          caption: 'Same size and class, three weights: the hub makes the weld neck heavier, the wide bore makes the slip-on lighter.',
        },
        subsections: [
          {
            id: 'weld-neck',
            h3: 'Weld Neck Flange Weight Chart',
            paragraphs: ['The bore fits Standard wall pipe in Class 150 and 300, Schedule 80 in Class 600 and 900, and Schedule 160 in Class 1500 and 2500. A thicker pipe means a smaller bore and a heavier flange. See also [weld neck flanges](/flanges/weld-neck-flanges/).'],
            table: weightTable('kgWn'),
          },
          {
            id: 'slip-on',
            h3: 'Slip-On Flange Weight Chart',
            paragraphs: ['Threaded and socket weld flanges weigh about the same as a slip-on: in a published chart the three are equal in 109 of 122 rows. ASME B16.5 has no [slip-on flange](/flanges/slip-on-flanges/) in Class 1500 from 3 inch and none in Class 2500.'],
            table: weightTable('kgSo'),
          },
          {
            id: 'blind',
            h3: 'Blind Flange Weight Chart',
            paragraphs: [`A [blind flange](/flanges/blind-flanges/) has no bore. In large sizes that makes it much heavier than the other types: at 24 inch Class 150 the blind weighs about ${kg(f150('24').kgBl)} kg and the weld neck ${kg(f150('24').kgWn)} kg.`],
            table: weightTable('kgBl'),
          },
        ],
      },
      {
        h2: 'How Did We Work Out These Weights?',
        paragraphs: [
          'We took the sizes on our [flange dimension chart](/flange-dimension-chart/) and added up the volume of the ring, the hub and the raised face. We took out the bore and the bolt holes and multiplied by 7,850 kg/m³, the density of carbon steel. The hub is counted as a cone.',
          `Then we compared the result with a published weight chart. For flanges over 5 kg, the average difference for weld necks is less than 10% in every class. For slip-on and blind flanges the published weights are 6 to 17% higher on average. Some large flanges differ more: a 24 inch Class 900 weld neck is ${kg0(flange('900', '24').kgWn)} kg here and 948 kg there. For lifting and freight, ask for the actual weight.`,
        ],
        table: {
          caption: 'Our calculated weights and a published chart (Wermac), in kg',
          head: ['Flange', 'Weld neck, ours', 'Weld neck, published', 'Blind, ours', 'Blind, published'],
          rows: PUBLISHED.map(([cls, nps, wn, bl]) => [`${nps} inch, Class ${cls}`, kg(flange(cls, nps).kgWn), kg(wn), kg(flange(cls, nps).kgBl), kg(bl)]),
          dense: true,
        },
      },
      {
        h2: 'Flange Weight in Stainless Steel, Duplex and Nickel Alloys',
        paragraphs: [
          `Multiply the weight in the chart by the factor of the material. Example: a 4 inch Class 150 weld neck in 316L weighs ${mm1(wn4)} × ${factor(8).toFixed(3)} = ${mm1(wn4 * factor(8))} kg.`,
        ],
        table: {
          caption: 'Density and weight factor against carbon steel, with a 4 inch Class 150 weld neck as the example',
          head: ['Material', 'Density, kg/dm³', 'Factor', 'Example, kg'],
          rows: MATERIALS.map(([m, d]) => [m, d.toFixed(2), factor(d).toFixed(3), mm1(wn4 * factor(d))]),
          dense: true,
        },
      },
      {
        h2: 'Large Flange Weight Chart, 26 to 60 inch (ASME B16.47)',
        paragraphs: [
          'Up to 36 inch, Series A is always the heavier series. Class 300 turns around at 38 inch: from there Series B is usually heavier. In most sizes the two do not bolt to each other, so choose the series by the joint and not by the weight: see [Series A or Series B](/asme-b16-47-flange-dimensions/#series). The weld neck weights are for a pipe wall of 12.7 mm. A dash means that the standard has no flange of that size in that class.',
        ],
        subsections: [
          { id: 'series-a', h3: 'Series A Weight Chart', table: largeWeightTable('A') },
          { id: 'series-b', h3: 'Series B Weight Chart', table: largeWeightTable('B') },
        ],
      },
      {
        h2: 'Light Weight or Heavy Weight 300# Flange: What Is the Difference?',
        paragraphs: [
          `ASME B16.5 has only one minimum thickness for each size and class. It has no light version. If a seller offers a “light” 300# flange, measure the thickness at the rim, without the raised face. A 4 inch Class 300 flange must be at least ${mm1(f300('4').t)} mm thick there.`,
          'Our weights already use the minimum sizes. So a blind or slip-on flange that is clearly lighter than the chart is probably too thin. For a weld neck, check the bore first, because a thin pipe schedule makes it lighter.',
          `One light flange has its own standard: Class 150LW (light weight) in stainless steel, to MSS SP-51. It has the outside diameter and bolt circle of a Class 150 flange, so it fits. But it is thinner, 17.5 mm instead of ${mm1(f150('4').t)} mm at 4 inch, and rated for only 6.9 bar at up to 38 °C. A Class 150 flange in F316 is rated for 19.0 bar: see [flange pressure ratings](/blog/asme-b16-5-flange-dimensions-pressure-ratings/). Take 150LW only when the drawing asks for it.`,
        ],
      },
      {
        h2: 'How to Calculate the Weight of a Blind Flange',
        paragraphs: [
          'Weight in kg = 0.00000617 × (OD² × t + R² × f − n × d² × t), with all sizes in mm. OD is the outside diameter, t the thickness, R and f the diameter and height of the raised face, n and d the number and diameter of the bolt holes.',
          `Example, 8 inch (200 NB) Class 150: 0.00000617 × (${bl8.od}² × ${mm1(bl8.t)} + ${mm1(bl8.rf)}² × 1.5 − ${bl8.n} × ${mm1(bl8.hole)}² × ${mm1(bl8.t)}) = ${mm1(bl8Weight)} kg. For pipe, bar and plate, use the [metal weight calculator](/weight-calculator/).`,
        ],
      },
      {
        h2: 'What to Write in a Flange Enquiry',
        paragraphs: [
          'The weight follows from the order line, so give all of it: quantity, type, size, class, facing, pipe schedule, material and certificate.',
          `“50 pcs weld neck flange 4 inch (100 NB), ASME B16.5 Class 150, raised face, bore Schedule 40S, ASTM A182 F316L, EN 10204 3.1 certificate.” By this chart the lot weighs about ${kg(50 * wn4 * factor(8))} kg, without bolts.`,
        ],
        bullets: [
          'Common mistake: “4 inch flange, 7 kg” without a class. The class decides the size, and the weight follows from it.',
          'On arrival: weigh a few pieces. A flange well below the chart is a reason to measure the thickness.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the weight of a 3 inch 150# flange?', a: `In carbon steel ${threeWeights(f150('3'))}, without bolts. The studs and nuts for one joint add about ${kg(f150('3').kgBolts)} kg.` },
      { q: 'What is the weight of a 1 inch Class 150 flange?', a: `In carbon steel ${threeWeights(f150('1'))}.` },
      { q: 'What does a 1200 mm (48 inch) flange weigh?', a: `In Class 150 a DN 1200 weld neck weighs about ${kg0(a48.kgWn)} kg in Series A and ${kg0(b48.kgWn)} kg in Series B. The blind weighs about ${kg0(a48.kgBl)} kg in Series A and ${kg0(b48.kgBl)} kg in Series B.` },
      { q: 'What does a DN 1600 flange weigh?', a: 'DN 1600 is 64 inch. ASME B16.47 ends at 60 inch, so there is no ASME chart weight for it. The drawing names the standard, for example EN 1092-1 with a PN rating, and the weight comes from those sizes.' },
      { q: 'Does the flange weight include the bolts?', a: `No. The studs and nuts for one joint weigh about ${kg(f150('4').kgBolts)} kg at 4 inch Class 150 and ${kg(f150('24').kgBolts)} kg at 24 inch Class 150. The weights for all sizes are on our flange bolt chart.` },
      { q: 'Why do two flange weight charts show different weights?', a: 'Each chart has its own assumptions: the bore of the weld neck, the shape of the hub, and whether the bolt holes and the raised face are counted. Compare two charts only when both state them.' },
    ],
  },
};

// ---------- /asme-b16-47-flange-dimensions/ ----------
const a36 = largeFlange('A', '150', '36');
const b36 = largeFlange('B', '150', '36');
const a36x3 = largeFlange('A', '300', '36');
const b36x3 = largeFlange('B', '300', '36');
const a38 = largeFlange('A', '300', '38');
const b38 = largeFlange('B', '300', '38');
const a56 = largeFlange('A', '600', '56');
const b56 = largeFlange('B', '600', '56');
const a40 = largeFlange('A', '600', '40');
const b40 = largeFlange('B', '600', '40');
const pair = (r) => `${r.n} bolts of ${r.bolt} inch`;

const largePage = {
  title: 'ASME B16.47 Flange Dimensions: Series A & B, 26 to 60 inch',
  description: 'ASME B16.47 Series A and Series B flange dimensions in mm, 26 to 60 inch, Class 150 to 900: OD, PCD, bolts, thickness and weight, and which series to order.',
  breadcrumb: 'ASME B16.47 Flange Dimensions',
  h1: 'ASME B16.47 Flange Dimensions: Series A and Series B, 26 to 60 inch',
  desc: `ASME B16.47 covers steel flanges from 26 to 60 inch in two series with different sizes. A 36 inch (900 NB) Class 150 flange is ${a36.od} mm across with ${pair(a36)} in Series A, but ${b36.od} mm with ${pair(b36)} in Series B. An order must name the series.`,
  cta: 'Request a Quote for Large Flanges',
  guide: {
    updated: UPDATED,
    sources: [
      `${WERMAC}/flanges/flanges_1647ab.html`,
      `${WERMAC}/flanges/dimensions_welding-neck_blind-flanges_class-150_asme-b16-47-a.html`,
      `${WERMAC}/flanges/dimensions_welding-neck_blind-flanges_class-150_asme-b16-47-b.html`,
      'https://law.resource.org/pub/us/cfr/ibr/inc/ansi/mss.sp-44.2010.pdf',
      'https://cdn.standards.iteh.ai/samples/39359/0fb9f475f0264b3696d581c0b275fc90/SIST-EN-1092-1-2018.pdf',
      `${ETB}/steel-pipe-flanges-d_354.html`,
    ],
    sections: [
      {
        id: 'series',
        h2: 'Series A or Series B: Which One Do You Need?',
        paragraphs: [
          'Series A comes from the older standard MSS SP-44, Series B from API 605. Up to 36 inch, a Series A flange is the larger, heavier and stronger one, so it takes more load from the pipe. A Series B flange is lighter, costs less and has a smaller bolt circle.',
          `Do not take this as a rule for every size. In Class 300 from 38 inch up, Series B is the larger flange: at 38 inch it is ${b38.od} mm across, and Series A is ${a38.od} mm.`,
          `Go straight to the tables: ${jump(['A', 'B'].flatMap((s) => ['150', '300', '600', '900'].map((c) => [`Series ${s} Class ${c}`, `${s.toLowerCase()}-${c}`])))}.`,
        ],
        figure: {
          src: '/diagrams/asme-b16-47-series-a-b-36-inch.svg', width: 640, height: 567,
          alt: `36 inch Class 300 weld neck flanges in section: Series A ${a36x3.od} mm across with ${pair(a36x3)}, Series B ${b36x3.od} mm across with ${pair(b36x3)}`,
          caption: 'A 36 inch Class 300 weld neck flange in both series, to the same scale. Both have 32 bolts, but nothing else fits.',
        },
        table: {
          caption: 'ASME B16.47 Series A and Series B compared',
          head: ['Feature', 'Series A', 'Series B'],
          rows: [
            ['Old name', 'MSS SP-44', 'API 605'],
            ['Outside diameter and bolt circle, 26 to 36 inch', 'Larger', 'Smaller'],
            ['Number of bolts in Class 150 and 300', 'Fewer in most sizes', 'More in most sizes'],
            ['Ring joint face', 'Class 300 to 900, 26 to 36 inch', 'Not in the standard'],
            ['Class 75', 'Not in the standard', 'In the standard'],
            ['Weight of a 36 inch Class 150 weld neck', `About ${kg0(a36.kgWn)} kg`, `About ${kg0(b36.kgWn)} kg`],
          ],
        },
        bullets: [
          'Joining an existing flange, valve or nozzle: use the series it has. Measure the outside diameter and the bolt circle and compare them with the finder above.',
          `Know the pipe size before you compare. In Class 300 a 38 inch Series A and a 36 inch Series B flange both measure ${a38.od} mm across and both have ${a38.n} bolts. Only the bolt circle (${mm1(a38.pcd)} and ${mm1(b36x3.pcd)} mm) and the bolt size tell them apart.`,
          'New line with a piping class: the piping class names the series.',
          'Ring joint face: order Series A.',
          'Both sides new and no piping class: ask the pipe stress engineer. Series B saves weight, Series A takes higher loads from the pipe.',
        ],
      },
      {
        h2: 'How to Read the Tables',
        bullets: [
          'All sizes are in mm and all bolts in inches. The standard has only weld neck and blind flanges.',
          'Thickness and hub length do not include the raised face.',
          `The outside diameters are the metric values, rounded to 5 mm. The 36 inch Series A Class 150 flange is 46 inch, which is 1168 mm, and the table shows ${a36.od} mm. A chart converted from inches can differ by 2 or 3 mm. It is the same flange.`,
          'The stud lengths are for two weld neck flanges with raised face and one gasket.',
          'Class 400 is in the finder above and in the Excel file.',
        ],
      },
      {
        h2: 'ASME B16.47 Series A Flange Dimensions in mm',
        subsections: ['150', '300', '600', '900'].map((cls) => ({ id: `a-${cls}`, h3: `Series A, Class ${cls}`, table: largeTable('A', cls) })),
      },
      {
        h2: 'ASME B16.47 Series B Flange Dimensions in mm',
        subsections: ['150', '300', '600', '900'].map((cls) => ({ id: `b-${cls}`, h3: `Series B, Class ${cls}`, table: largeTable('B', cls) })),
      },
      {
        h2: 'Do Series A and Series B Flanges Ever Bolt Together?',
        paragraphs: [
          'In Class 150 and 300, never. In Class 400 and 600 they do from 38 to 60 inch, and in Class 900 from 38 to 48 inch. There the outside diameter, the bolt circle, the number of bolts and the holes are the same in both series. We compared every row of the two tables to check it.',
          `The stud lengths can still differ a little. For 40 inch Class 600 the tables give ${a40.studRf} mm in Series A and ${b40.studRf} mm in Series B. Name the series on the order in any case.`,
        ],
        table: {
          caption: 'Which series has the larger outside diameter and bolt circle? Our comparison of all sizes',
          head: ['Pipe size', 'Class 150', 'Class 300', 'Class 400 and 600', 'Class 900'],
          rows: [
            ['26 to 36 inch', 'Series A', 'Series A', 'Series A', 'Series A'],
            ['38 to 48 inch', 'Series A', 'Series B', 'Same in both', 'Same in both'],
            ['50 to 60 inch', 'Series A', 'Series B', 'Same in both', 'Not in the standard'],
          ],
        },
      },
      {
        h2: 'Longer Studs for a Series B Blind Flange',
        paragraphs: [
          `Many Series B blind flanges are thicker than the weld neck. At 36 inch Class 150 the weld neck is ${mm1(b36.tWn)} mm thick and the blind ${mm1(b36.tBl)} mm. The published stud length fits two weld necks, so for a blind on one side add the difference, here ${mm1(b36.tBl - b36.tWn)} mm.`,
          'By our own check, a stud of the listed length is up to 14 mm too short for a Class 900 blind in Series B, and it is also short in some Class 150 and 300 sizes from 48 inch. In Series A the listed lengths also fit a blind. The finder on our [flange bolt chart](/flange-bolt-chart/) shows the extra length for each size.',
        ],
      },
      {
        h2: 'What About Flanges Larger Than 60 inch?',
        paragraphs: [
          'ASME B16.47 ends at 60 inch (1500 NB). For larger flanges the drawing names another standard. EN 1092-1 covers DN 10 to DN 4000 with PN ratings, so DN 1600 falls in its range. AWWA C207 covers steel flanges for water lines from 4 to 144 inch. EN and ASME flanges are not made to bolt to each other: see [ASME, EN and JIS flanges compared](/blog/asme-b16-5-vs-en-1092-1-vs-jis-b2220-flanges/).',
          'Flanges up to 24 inch are on the [ASME B16.5 flange dimension chart](/flange-dimension-chart/).',
        ],
      },
      {
        h2: 'How to Order a Large Flange',
        paragraphs: [
          'Name the standard, the series and the class together, and give the wall thickness of the pipe. A complete line reads:',
          '“2 pcs weld neck flange 36 inch (900 NB), ASME B16.47 Series A, Class 300, raised face, bore for 12.7 mm wall, ASTM A105, EN 10204 3.1 certificate.”',
        ],
        bullets: [
          'Common mistake: no series on the order. The supplier then has to guess, and in Class 150 and 300 a wrong guess never fits.',
          'Common mistake: “900 mm flange”. It can mean 900 NB pipe or a 900 mm outside diameter. Write 36 inch (900 NB).',
          'Common mistake: weld neck in one series and blind in the other.',
          'On arrival: measure the outside diameter, the bolt circle and a few holes. MSS SP-44, the source of Series A, allows ±1.5 mm on the bolt circle, and a thickness up to 5 mm over but never under.',
          'Weights are on the [flange weight chart](/flange-weight-chart/).',
        ],
      },
    ],
    faqs: [
      { q: 'Is ASME B16.47 Series A the same as MSS SP-44?', a: 'The sizes are the same. ASME took Series A from MSS SP-44. We compared 1,012 figures with the 2010 edition of MSS SP-44 and found only four small rounding differences.' },
      { q: 'What are the flange and bolt sizes of a 56 inch Class 600 line?', a: `The flange is ${a56.od} mm across, with ${pair(a56)} on a bolt circle of ${mm1(a56.pcd)} mm. This is the same in Series A and Series B. The stud is ${a56.studRf} mm long in Series A and ${b56.studRf} mm in Series B. A Series A weld neck weighs about ${kg0(a56.kgWn)} kg.` },
      { q: 'Is there a slip-on flange in ASME B16.47?', a: 'No. The standard covers only weld neck and blind flanges. For a large slip-on flange, the drawing must give the sizes or name another standard.' },
      { q: 'What is DN 1200 in inches?', a: `DN 1200 is 48 inch, also written 1200 NB. In Class 150 the flange is ${a48.od} mm across in Series A and ${b48.od} mm in Series B.` },
      { q: 'Can a Series A flange bolt to a Series B flange?', a: 'Not in Class 150 or 300. In Class 400 and 600 it can from 38 to 60 inch, and in Class 900 from 38 to 48 inch, because the bolt circle and the bolts are the same there.' },
    ],
  },
};

export const FLANGE_CHART_PAGES = {
  'flange-bolt-chart': boltPage,
  'flange-weight-chart': weightPage,
  'asme-b16-47-flange-dimensions': largePage,
};

export const pageCrumbs = (slug) => [
  { name: 'Engineering Tools & Charts', url: '/weight-calculator/' },
  { name: FLANGE_CHART_PAGES[slug].breadcrumb, url: `/${slug}/` },
];
