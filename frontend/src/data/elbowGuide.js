// Guide and FAQs for /stainless-steel-elbow/, rendered by ElbowProductPage and used for its FAQPage schema (8 Dec 2026).
export const ELBOW_GUIDE = {
  updated: '2026-12-08',
  sections: [
    {
      h2: 'Stainless Steel Elbow Types',
      paragraphs: [
        'Two standards cover stainless elbows. Buttweld elbows follow ASME B16.9 and are welded into the line; forged elbows follow ASME B16.11 and suit small-bore socket weld and threaded lines.',
      ],
      table: {
        caption: 'Stainless steel elbow types, standards and typical use',
        head: ['Type', 'Standard and material', 'Angles', 'Typical use'],
        rows: [
          ['Buttweld long radius (LR)', 'ASME B16.9; ASTM A403 WP304, WP304L, WP316, WP316L', '45°, 90°, 180° return', 'Process lines; the default where space allows'],
          ['Buttweld short radius (SR)', 'ASME B16.9; ASTM A403', '90°, 180° return', 'Tight spaces, at the cost of higher pressure drop'],
          ['Forged socket weld', 'ASME B16.11; ASTM A182 F304, F304L, F316, F316L', '45°, 90°', 'Small-bore lines up to NPS 4'],
          ['Forged threaded (NPT)', 'ASME B16.11; ASTM A182', '45°, 90°', 'Small-bore lines where welding is not allowed'],
        ],
      },
    },
    {
      h2: 'Long Radius or Short Radius',
      paragraphs: [
        'A long radius elbow has a centre-to-end of 1.5 × NPS, so an NPS 2 LR 90° elbow measures 76.2 mm. A short radius elbow has 1.0 × NPS, so the NPS 2 SR elbow measures 50.8 mm. The table above gives both for NPS 1/2 to 8.',
        'Choose LR unless space forces SR: the gentler bend loses less pressure and wears less in erosive service. ASME B16.9 makes SR elbows from NPS 1. For a 3D or 5D radius, see [buttweld bends](/buttweld-fittings/buttweld-bends/).',
      ],
    },
    {
      h2: 'Reading an ASTM A403 Elbow Marking',
      paragraphs: [
        'Buttweld elbows are marked with the A403 grade and a class letter after it, so WP316L-S means grade WP316L, seamless. The class tells you how the elbow was made and how its welds were examined.',
      ],
      table: {
        caption: 'ASTM A403 classes for buttweld elbows',
        head: ['Class', 'Construction', 'Weld examination'],
        rows: [
          ['S', 'Seamless', 'No welds'],
          ['W', 'Welded', 'Radiography as ASTM A403 sets out for class W'],
          ['WX', 'Welded', 'All welds radiographed'],
          ['WU', 'Welded', 'All welds ultrasonically examined'],
        ],
      },
    },
    {
      h2: 'What to Send for an Elbow Quotation',
      bullets: [
        'Type: buttweld LR or SR, or forged socket weld or threaded.',
        'Angle: 45°, 90° or 180° return.',
        'NPS and pipe schedule for buttweld elbows, for example NPS 2 Sch 10S; NPS and class for forged elbows, for example 1" Class 3000.',
        'Grade and class, for example ASTM A403 WP316L-S.',
        'Quantity per size. Each lot ships with an EN 10204 3.1 certificate traced to heat number, and every piece gets a PMI check.',
      ],
      paragraphs: [
        'Related: [forged 90° elbows](/forged-fittings/90-degree-elbow/), [electropolished 90° elbows](/electropolished-pipe-fittings/electropolished-90-degree-elbow/), [stainless steel tees](/stainless-steel-tee/), [304 pipe fittings](/304-stainless-steel-pipe-fittings/), all [buttweld fittings](/buttweld-fittings/), and wall thicknesses on the [pipe schedule chart](/pipe-schedule-chart/).',
      ],
      cta: {
        label: 'Request an elbow quotation',
        href: '/contact-us/',
      },
    },
  ],
  faqs: [
    {
      q: 'Do you supply stainless steel elbows in Mumbai?',
      a: 'Yes. Sakshi Forge, Mumbai, supplies buttweld elbows to ASME B16.9 and forged elbows to ASME B16.11 in 304, 304L, 316 and 316L, to buyers in Mumbai and across India. Send the type, angle, size, schedule or class, grade and quantity, and we quote within 30 minutes.',
    },
    {
      q: 'What is the difference between a long radius and a short radius elbow?',
      a: 'The bend radius. A long radius (LR) elbow has a centre-to-end of 1.5 × NPS, for example 76.2 mm for NPS 2; a short radius (SR) elbow has 1.0 × NPS, or 50.8 mm for NPS 2. LR loses less pressure and is the default; SR saves space.',
    },
    {
      q: 'Which standards cover stainless steel elbows?',
      a: 'ASME B16.9 sets the dimensions of buttweld elbows, with the material to ASTM A403. ASME B16.11 covers forged socket weld and threaded elbows from NPS 1/8 to 4, with the material to ASTM A182.',
    },
    {
      q: 'What does WP316L-S mean on an elbow?',
      a: 'It is the ASTM A403 marking: grade WP316L, class S for seamless. Class W is welded, WX is welded with all welds radiographed, and WU is welded with all welds ultrasonically examined.',
    },
    {
      q: 'Which documents come with the elbows?',
      a: 'Each lot ships with an EN 10204 3.1 certificate traced to heat number, and every piece gets a PMI check, so the grade on the marking matches the certificate.',
    },
  ],
};
