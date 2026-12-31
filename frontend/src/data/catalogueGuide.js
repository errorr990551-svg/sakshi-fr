// Text of /catalogue/ below the download box, rendered by CategoryGuide. The range table is also page 1 of the PDF
// (seo-autoresearch/scripts/catalogue-pdf.cjs), so print the PDF again after changing it.
const PDF = '/Sakshi_Forge_Master_Product_Catalogue.pdf';

export const CATALOGUE_CRUMBS = [{ name: 'Catalogue Download', url: '/catalogue/' }];

export const CATALOGUE_GUIDE = {
  updated: '2026-12-31',
  sections: [
    {
      h2: 'Which Electropolished Products Are in the Catalogue?',
      id: 'range',
      paragraphs: [
        'Six product lines. The table gives the standard, the grades and the finish options we quote for each one, and it is also on page 1 of the PDF. Use the last column to open the page of a product.',
      ],
      table: {
        caption: 'Electropolished products, governing standards and finishes',
        head: ['Product', 'Standards', 'Grades', 'Finish options', 'Details'],
        rows: [
          ['Sanitary EP tube', 'ASTM A270, A270 S2, ASME BPE', '304L, 316L', 'SF1, SF4 or stated Ra', '[Electropolished tubes](/electropolished-tubes/)'],
          ['Instrument and general-service EP tube', 'ASTM A269', '304L, 316L', 'ID electropolished, OD as specified', '[A269 tubing](/astm-a269-electropolished-tubing/)'],
          ['Welded EP tube for exchangers', 'ASTM A249', '304L, 316L', 'Electropolished bore', '[A249 EP tubes](/astm-a249-electropolished-tubes/)'],
          ['EP process pipe', 'ASTM A312', '304, 304L, 316, 316L', 'ID Ra stated in the order', '[Electropolished pipes](/electropolished-pipes/)'],
          ['Acid and chloride service', 'As ordered', '904L, supplied electropolished', 'As specified', '[High purity pipes](/high-purity-stainless-steel-pipes/)'],
          ['Electropolished fittings', 'ASME BPE and as ordered', '304L, 316L', 'To match the tube', '[EP fittings](/electropolished-pipe-fittings/)'],
        ],
      },
    },
    {
      h2: 'Can the Sheet Go Into a Vendor File or a Tender?',
      id: 'vendor-file',
      paragraphs: [
        'Yes, it is written for that. Buyers keep supplier literature on file when they register a new vendor or compare bids. The sheet names the standard, grade and finish of each line and the documents that come with the order, so a reviewer can hold it against the project specification. It is not a quotation and carries no prices. Price, dispatch and transit are confirmed in writing in the quotation for your line list.',
      ],
    },
    {
      h2: 'What Should a Reviewer Check Against the Project Specification?',
      id: 'reviewer-checks',
      bullets: [
        'Tube or pipe. A270, A269 and A249 lines are tube, named by actual OD and wall. A312 lines are pipe, named by NPS and schedule. If a piping class says "2 in" without a standard, settle which is meant before you compare bids: the two ODs differ by 9.53 mm.',
        'Finish wording. Tube to ASME BPE is ordered by designation, SF1 or SF4. Pipe to A312 is ordered by a maximum Ra on the bore. If a specification asks for SF4 on A312 pipe, confirm that it means 0.38 µm Ra and write that number into the order. The [Ra converter](/resources/ra-surface-finish-converter/) turns µm into µin.',
        'Certificate type. The sheet lists EN 10204 3.1. A 3.2 certificate must also be validated by the purchaser\'s inspector or an inspector named by official regulations, so ask for it in the enquiry. See [what a 3.1 certificate shows](/en-10204-31-mtc/).',
        'Outside finish. It is a separate item from the bore. Specify it wherever tube will be on view, for example on a skid or in a clean room.',
        'Extra tests. An intergranular corrosion test to ASTM A262, for example, is not part of the standard documents. List each extra test, so that the quotation can confirm it.',
      ],
      cta: { label: 'Request a quotation for your line list', href: '/contact-us/' },
    },
  ],
  faqs: [
    { q: 'Do I have to register to download the catalogue?', a: 'No. The PDF opens directly, without a form. It has three A4 pages.' },
    { q: 'Does the catalogue show prices or stock?', a: 'No. The size tables are standard dimension series, not a stock list. Send sizes, metres, grade and finish, and we reply with a quotation within 30 minutes of a complete enquiry.' },
    { q: 'Which finishes are in the catalogue?', a: 'ASME BPE SF1 (Ra 0.51 µm maximum, mechanically polished) and SF4 (Ra 0.38 µm maximum, electropolished), or a stated maximum Ra for pipe ordered to ASTM A312.' },
    { q: 'Is there a catalogue for flanges, bars and fittings?', a: 'Not as a PDF. Sizes, weights and bolts of flanges are on the flange charts of this site. For other products, send your list through the contact page.' },
  ],
};

export { PDF as CATALOGUE_PDF };
