// Quality page content: confirmed business facts only (ISO 9001:2015, NABL lab, 3.1 per lot, PMI, Ra report per EP lot).
// FAQs feed both the visible page and the FAQPage schema in prerender.js.

export const QUALITY_CHECKS = [
  { name: 'EN 10204 3.1 certificate with every lot', desc: 'Each lot is traced to its heat number. The certificate shows the heat chemistry and mechanical results against the material specification on your order.', link: { label: 'How to read a 3.1 certificate', href: '/en-10204-31-mtc/' } },
  { name: 'PMI on every length', desc: 'Positive material identification confirms the grade of each pipe length, flange or fitting before dispatch, so a 304L length cannot ship as 316L.' },
  { name: 'NABL-accredited lab chemical analysis', desc: 'Chemical analysis is carried out in a NABL-accredited laboratory, so the numbers on the certificate come from an accredited test.' },
  { name: 'Ra report per electropolished lot', desc: 'Every electropolished lot ships with its surface roughness (Ra) report, checked against the finish ordered: SF1 (Ra max 0.51 µm) or SF4 (Ra max 0.38 µm) to ASME BPE.', link: { label: 'SF1 vs SF4 explained', href: '/blog/sf1-vs-sf4-surface-finish/' } },
  { name: 'ISO 9001:2015 quality system', desc: 'Orders, documents and inspection records run under an ISO 9001:2015 quality management system.', link: { label: 'View certifications', href: '/certifications/' } },
];

export const RECEIVING_CHECKS = [
  'The heat number marked on each length or piece matches a heat number on the 3.1 certificate.',
  'Grade, UNS number and material specification on the certificate match your purchase order.',
  'For electropolished pipe and tube, the Ra values in the report are within the SF1 or SF4 limit you ordered.',
  'Sizes, quantities and end finish match the packing list.',
];

export const QUALITY_FAQS = [
  { q: 'What documents come with every order from Sakshi Forge?', a: 'Every lot comes with an EN 10204 3.1 certificate traced to the heat number. Every length or piece is PMI checked, and every electropolished lot also ships with its Ra report.' },
  { q: 'What is an EN 10204 3.1 certificate?', a: 'It is an inspection certificate for specific tests on the delivered material, issued by the manufacturer and validated by its authorised inspection representative, who is independent of production. It lists the heat number, chemistry and mechanical results against the ordered specification.' },
  { q: 'Is Sakshi Forge ISO certified?', a: 'Yes. Sakshi Forge works under an ISO 9001:2015 quality management system, and chemical analysis is done in a NABL-accredited laboratory.' },
  { q: 'How do you check the surface finish of electropolished pipe?', a: 'The internal surface roughness (Ra) of each electropolished lot is measured and reported. The report is checked against the finish you ordered: SF1 (Ra max 0.51 µm) or SF4 (Ra max 0.38 µm) to ASME BPE.' },
  { q: 'What should I check when the material arrives?', a: 'Match the heat number on each piece to the 3.1 certificate, confirm the grade and specification match your order, and for electropolished material check the Ra report against the SF1 or SF4 limit you ordered.' },
];
