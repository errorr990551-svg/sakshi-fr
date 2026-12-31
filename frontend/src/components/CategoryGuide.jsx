import { handleLinkClick, withSlash } from '../utils/router';

// Renders "[anchor](/path/)" markup inside guide text as internal links; "[anchor](#id)" jumps within the page.
function RichText({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([/#][^)]*)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const href = m[2];
    parts.push(
      <a key={m.index} href={withSlash(href)} onClick={href[0] === '#' ? undefined : (e) => handleLinkClick(e, href)} style={{ color: 'var(--primary-yellow)' }}>{m[1]}</a>
    );
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function Table({ table }) {
  // A wordy table with four or more columns scrolls sideways inside its box on a phone instead of squeezing each column.
  const wordy = table.head.length > 3 && Math.max(...table.rows.map((r) => r.join('').length)) > 90;
  // `compact: true` on a table tightens the side padding, so four to seven short columns fit a 360 px phone.
  const pad = table.compact ? '0.6rem 0.4rem' : '0.6rem';
  return (
    <div style={{ overflowX: 'auto', margin: '1.25rem 0 1.5rem', containerType: 'inline-size' }}>
      <table style={{ width: '100%', minWidth: wordy ? '620px' : undefined, borderCollapse: 'collapse', fontSize: '0.9rem' }}>
        {/* Pinned and capped to the visible width, so a wide table on a phone does not clip its caption. */}
        <caption style={{ textAlign: 'left', color: 'var(--text-secondary)', marginBottom: '0.5rem', position: 'sticky', left: 0, maxWidth: '100cqw' }}>{table.caption}</caption>
        <thead>
          <tr>{table.head.map((h) => <th key={h} scope="col" style={{ textAlign: 'left', padding: pad, borderBottom: '2px solid var(--border-color)', color: 'var(--primary-yellow)' }}><RichText text={h} /></th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((r) => (
            <tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ padding: pad, borderBottom: '1px solid var(--border-color)', color: 'var(--text-secondary)', whiteSpace: c.length <= 14 ? 'nowrap' : undefined }}><RichText text={c} /></td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Light table for the long flange charts: styled by class (.chart-table in index.css), not by inline styles per cell.
// It scrolls sideways inside its own box on a phone, with the size column and the caption staying in view.
export function ChartTable({ table: { caption, head, rows } }) {
  return (
    <div className="table-responsive chart-table" tabIndex="0" role="region" aria-label={caption}>
      <table className="tech-table">
        <caption>{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th>{r.slice(1).map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Block({ block }) {
  return (
    <>
      {block.paragraphs?.map((p, i) => <p key={i} style={{ color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: '1rem' }}><RichText text={p} /></p>)}
      {block.figure && (
        <figure style={{ margin: '1.25rem 0 1.5rem' }}>
          <img src={block.figure.src} alt={block.figure.alt} width={block.figure.width} height={block.figure.height} loading="lazy" decoding="async" style={{ width: '100%', maxWidth: `${block.figure.width}px`, height: 'auto', display: 'block' }} />
          <figcaption style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.5rem' }}>{block.figure.caption}</figcaption>
        </figure>
      )}
      {block.table && (block.table.dense ? <ChartTable table={block.table} /> : <Table table={block.table} />)}
      {block.bullets && (
        <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.75, paddingLeft: '1.25rem', marginBottom: '1rem' }}>
          {block.bullets.map((b, i) => <li key={i} style={{ marginBottom: '0.4rem' }}><RichText text={b} /></li>)}
        </ul>
      )}
    </>
  );
}

// Official pages for the standards a guide names, plus titles for the sources guides list.
// The www.astm.org/Standards/ links redirect to the current edition (checked 2026-11-21).
const STANDARDS = [
  [/\bA270\b/, 'https://www.astm.org/Standards/A270.htm', 'ASTM A270/A270M: Stainless Steel Sanitary Tubing (ASTM International)'],
  [/\bA269\b/, 'https://www.astm.org/Standards/A269.htm', 'ASTM A269/A269M: Stainless Steel Tubing for General Service (ASTM International)'],
  [/\bA249\b/, 'https://www.astm.org/Standards/A249.htm', 'ASTM A249/A249M: Welded Austenitic Steel Boiler, Heat-Exchanger and Condenser Tubes (ASTM International)'],
  [/\bA312\b/, 'https://www.astm.org/Standards/A312.htm', 'ASTM A312/A312M: Seamless, Welded and Heavily Cold Worked Stainless Steel Pipes (ASTM International)'],
  [/\bA967\b/, 'https://www.astm.org/Standards/A967.htm', 'ASTM A967/A967M: Chemical Passivation Treatments for Stainless Steel Parts (ASTM International)'],
  // ASME pages opened and checked 2026-11-27
  [/\bB16\.11\b/, 'https://www.asme.org/codes-standards/find-codes-standards/b16-11-forged-fittings-socket-welding-threaded', 'ASME B16.11: Forged Fittings, Socket-Welding and Threaded (ASME)'],
  [/\bB31\.3\b/, 'https://www.asme.org/codes-standards/find-codes-standards/b31-3-process-piping', 'ASME B31.3: Process Piping (ASME)'],
  // ASME pages opened and checked 2026-11-28
  [/\bB16\.5\b/, 'https://www.asme.org/codes-standards/find-codes-standards/b16-5-pipe-flanges-flanged-fittings-nps-1-2-nps-24-metric-inch-standard', 'ASME B16.5: Pipe Flanges and Flanged Fittings, NPS 1/2 through NPS 24 (ASME)'],
  // ASME page opened and checked 2026-12-29
  [/\bB16\.47\b/, 'https://www.asme.org/codes-standards/find-codes-standards/b16-47-large-diameter-steel-flanges-nps-26-nps-60-metric-inch-standard', 'ASME B16.47: Large Diameter Steel Flanges, NPS 26 through NPS 60 (ASME)'],
  [/\bB16\.9\b/, 'https://www.asme.org/codes-standards/find-codes-standards/b16-9-factory-made-wrought-buttwelding-fittings', 'ASME B16.9: Factory-Made Wrought Buttwelding Fittings (ASME)'],
  [/\bB16\.36\b/, 'https://www.asme.org/codes-standards/find-codes-standards/b16-36-orifice-flanges', 'ASME B16.36: Orifice Flanges (ASME)'],
  [/\bB16\.48\b/, 'https://www.asme.org/codes-standards/find-codes-standards/b16-48-line-blanks', 'ASME B16.48: Line Blanks (ASME)'],
  [/\bB1\.20\.1\b/, 'https://www.asme.org/codes-standards/find-codes-standards/b1201-pipe-threads-general-purpose-inch', 'ASME B1.20.1: Pipe Threads, General Purpose, Inch (ASME)'],
  // ASTM store page opened and checked 2026-11-28 (the www.astm.org/Standards/ link for B139 returns 403)
  [/\bB139\b/, 'https://store.astm.org/b0139_b0139m-12r24.html', 'ASTM B139/B139M: Phosphor Bronze Rod, Bar, and Shapes (ASTM International)'],
  [/\bBPE\b/, 'https://www.asme.org/codes-standards/find-codes-standards/bpe-bioprocessing-equipment', 'ASME BPE: Bioprocessing Equipment standard (ASME)'],
];
const SOURCE_TITLES = {
  'https://www.rolledalloys.com/wp-content/uploads/321_Data-sheet-rolled-alloys.pdf': '321 stainless steel data sheet (Rolled Alloys)',
  'https://www.smithmetal.com/pdf/stainless/321-stainless.pdf': '321 stainless steel data sheet (Smiths Metal Centres)',
  'https://standards.iteh.ai/catalog/standards/astm/2e1603a9-aeca-460d-ab51-ed72df1e4a99/astm-a358-a358m-24': 'ASTM A358/A358M-24: Electric-fusion-welded austenitic stainless steel pipe for high-temperature service and general applications (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/93aea067-9d11-4bf3-ad25-6dbf9d3436a2/astm-a409-a409m-24': 'ASTM A409/A409M-24: Welded large diameter austenitic steel pipe for corrosive or high-temperature service (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/aa29f397-4232-49a4-acf7-f727cf7c87c3/astm-a778-a778m-24': 'ASTM A778/A778M-24: Welded, unannealed austenitic stainless steel tubular products (iTeh preview)',
  'https://www.engineeringtoolbox.com/pipe-schedules-d_557.html': 'Pipe schedule: what the number means (Engineering ToolBox)',
  'https://www.engineeringtoolbox.com/nps-nominal-pipe-sizes-d_45.html': 'NPS and DN: nominal pipe sizes and outside diameters (Engineering ToolBox)',
  'https://en.wikipedia.org/wiki/Nominal_Pipe_Size': 'Nominal Pipe Size: wall thickness tables (Wikipedia)',
  'https://bonneyforge.com/assets/files/FSFU.pdf': 'Forged steel fittings and unions: catalogue (Bonney Forge)',
  'https://standards.iteh.ai/catalog/tc/astm/236dfb40-5a75-473a-b5c9-eeeea4d762ff/a01-10': 'ASTM subcommittee A01.10, stainless and alloy steel tubular products: list of its standards (iTeh)',
  'https://standards.iteh.ai/catalog/standards/astm/60cdf034-dce7-4a5f-b273-1481ddc8d8c5/astm-f468-23': 'ASTM F468-23: Nonferrous bolts, hex cap screws, socket head cap screws and studs for general use (iTeh preview)',
  'https://cdn.standards.iteh.ai/samples/7849/7360e8ff02364de1a2be509b07a587ce/ISO-2851-1993.pdf': 'ISO 2851:1993: Stainless steel bends and tees for the food industry (iTeh preview)',
  'https://cdn.standards.iteh.ai/samples/60259/a19d888a969b445b87cffb82fd80447a/SIST-EN-10374-2021.pdf': 'EN 10374:2021: Welded fittings for the food and chemical industries (iTeh preview)',
  'https://alloys.copper.org/alloy/C36000': 'Copper alloy C36000: composition and properties (Copper Development Association)',
  'https://alloys.copper.org/alloy/C46400': 'Copper alloy C46400: composition and properties (Copper Development Association)',
  'https://alloys.copper.org/alloy/C83600': 'Copper alloy C83600: composition and properties (Copper Development Association)',
  'https://alloys.copper.org/alloy/C86300': 'Copper alloy C86300: composition and properties (Copper Development Association)',
  'https://alloys.copper.org/alloy/C93200': 'Copper alloy C93200: composition and properties (Copper Development Association)',
  'https://alloys.copper.org/alloy/C93600': 'Copper alloy C93600: composition and properties (Copper Development Association)',
  'https://alloys.copper.org/alloy/C93700': 'Copper alloy C93700: composition and properties (Copper Development Association)',
  'https://alloys.copper.org/alloy/C95400': 'Copper alloy C95400: composition and properties (Copper Development Association)',
  'https://alloys.copper.org/alloy/C95800': 'Copper alloy C95800: composition and properties (Copper Development Association)',
  'https://www.smithmetal.com/pdf/bronze/sae660.pdf': 'SAE 660 bronze data sheet (Smiths Metal Centres)',
  'https://www.smithmetal.com/pdf/bronze/ab2.pdf': 'AB2 aluminium bronze data sheet (Smiths Metal Centres)',
  'https://www.smithmetal.com/pdf/bronze/lg2.pdf': 'LG2 leaded gunmetal data sheet (Smiths Metal Centres)',
  'https://www.zollern.com/fileadmin/data/ZGF_ZGM_Gussteile/files/en/datenblaetter/ZOLLERN-21210_Datenblatt_Guss_RG_5.pdf': 'RG 5 cast gunmetal data sheet (Zollern)',
  'https://www.rightonblackburns.co.uk/datasheets/view/Righton-Blackburns-Ltd_Copper-and-Copper-Alloys-CC492K-LG4-Bar_379.pdf': 'CC492K (LG4) bar data sheet (Righton Blackburns)',
  'https://www.rolledalloys.ca/wp-content/uploads/HASTELLOY-B-2_Datasheet-rolled-alloys.pdf': 'HASTELLOY B-2 datasheet (Rolled Alloys)',
  'https://www.zapp.com/fileadmin/_documents/Downloads/materials/high_performance_alloys/en/HASTELLOY-B-3-alloy-Datasheet.pdf': 'HASTELLOY B-3 alloy datasheet (Zapp)',
  'https://www.zapp.com/fileadmin/user_upload/HASTELLOY_C-22-alloy-Datasheet.pdf': 'HASTELLOY C-22 alloy datasheet (Zapp)',
  'https://www.zapp.com/fileadmin/_documents/Downloads/materials/high_performance_alloys/en/HASTELLOY_C-2000-alloy-Datasheet.pdf': 'HASTELLOY C-2000 alloy datasheet (Zapp)',
  'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-686.pdf': 'INCONEL alloy 686 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-800.pdf': 'INCOLOY alloy 800 technical bulletin (Special Metals)',
  'https://www.upmet.com/sites/default/files/datasheets/alloy-x.pdf': 'Alloy X data sheet (United Performance Metals)',
  'https://vdm-metals.com/fileadmin/user_upload/Downloads/Data_Sheets/Data_Sheet_VDM_Alloy_59.pdf': 'VDM Alloy 59 data sheet (VDM Metals)',
  'https://www.wermac.org/bolts/dimensions_stud-bolts_class-150_rf-rtj-flanges_asme-b16-5.html': 'Stud bolt dimensions for Class 150 flanges, raised face and ring joint, ASME B16.5 (Wermac)',
  'https://www.wermac.org/bolts/bolts_method-for-calculating-stud-bolt-lengths-for-flanged-connections.html': 'Method for calculating stud bolt lengths (Wermac)',
  'https://www.wermac.org/bolts/bolts_bolting-torque-tables_stud-bolts_flange-bolt-up_table2.html': 'Flange bolt torque table for ASTM A193 B7 and B16 studs (Wermac)',
  'https://www.wermac.org/bolts/bolts_bolting-torque-tables_stud-bolts_flange-bolt-up.html': 'Flange bolt torque table for ASTM A193 and A320 B8 Class 2 studs (Wermac)',
  'https://www.wermac.org/bolts/bolts_stud-bolts_for-flanged-connections.html': 'Stud bolts for flanged connections: grades, nuts and lengths (Wermac)',
  'https://www.wermac.org/bolts/dimensions_heavy-hex-nuts_asme-B18-2-2_used-with-stud-bolts-asme-B16-5.html': 'Heavy hex nut dimensions, ASME B18.2.2 (Wermac)',
  'https://www.wermac.org/flanges/flanges_bolt-hole-orientation.html': 'Bolt hole orientation of flanges (Wermac)',
  'https://www.wermac.org/flanges/flanges_torque-tightening_torque-wrenches.html': 'Torque tightening of flange joints (Wermac)',
  'https://www.wermac.org/flanges/weightchart_asme_b16-5.html': 'Weight chart of ASME B16.5 flanges (Wermac)',
  'https://www.wermac.org/flanges/flanges_1647ab.html': 'ASME B16.47 Series A and Series B flanges: the differences (Wermac)',
  'https://www.wermac.org/flanges/dimensions_welding-neck_blind-flanges_class-150_asme-b16-47-a.html': 'ASME B16.47 Series A flange dimensions, Class 150 (Wermac)',
  'https://www.wermac.org/flanges/dimensions_welding-neck_blind-flanges_class-150_asme-b16-47-b.html': 'ASME B16.47 Series B flange dimensions, Class 150 (Wermac)',
  'https://www.engineeringtoolbox.com/flanges-bolts-dimensions-d_464.html': 'ASME B16.5 flanges and bolt dimensions (Engineering ToolBox)',
  'https://www.engineeringtoolbox.com/steel-pipe-flanges-d_354.html': 'Steel pipe flange standards, with AWWA C207 (Engineering ToolBox)',
  'https://law.resource.org/pub/us/cfr/ibr/inc/ansi/mss.sp-44.2010.pdf': 'MSS SP-44-2010: Steel pipeline flanges, full text (Public.Resource.Org)',
  'https://law.resource.org/pub/us/cfr/ibr/inc/ansi/mss.sp-51.2012.pdf': 'MSS SP-51-2012: Class 150LW corrosion resistant flanges, full text (Public.Resource.Org)',
  'https://my.fike.com/phoenix/api/files/download/?did=6411': 'Fike Technical Bulletin TB8106 (May 2019): ASME B16.5 (2017) pressure-temperature ratings, 316 (Group 2.2) and 304 (Group 2.1)',
  'https://www.wermac.org/flanges/flanges_pressure-temperature-ratings_astm_asme.html': 'Flanges: pressure-temperature ratings, ASTM and ASME (Wermac)',
  'https://www.wermac.org/flanges/marking_requirements_flanges_fittings_pipes_valves_fasteners.html': 'Marking requirements for flanges, fittings, pipes, valves and fasteners (Wermac)',
  'https://atlassteels.com.au/stainless-steel-310-310s-310h-grade-data-sheet-23-04-21': 'Stainless steel grade 310, 310S and 310H data sheet (Atlas Steels)',
  'https://store.astm.org/b0564-25.html': 'ASTM B564-25: Nickel alloy forgings (ASTM)',
  'https://standards.iteh.ai/catalog/standards/astm/34bd58c4-e55c-4d9d-a349-b797cabde1ae/astm-a182-a182m-24': 'ASTM A182/A182M-24: Forged or rolled alloy and stainless steel pipe flanges, forged fittings, and valves and parts (iTeh preview)',
  'https://store.astm.org/b0462-26.html': 'ASTM B462-26: Forged or rolled nickel alloy pipe flanges, forged fittings, and valves and parts for corrosive high-temperature service (ASTM)',
  'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-600.pdf': 'INCONEL alloy 600 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-601.pdf': 'INCONEL alloy 601 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/nickel-alloy-handbook.pdf': 'Product handbook of high-performance nickel alloys (Special Metals)',
  'https://haynesintl.com/en/?p=1965': 'HASTELLOY B-3 alloy: principal features and nominal composition (Haynes International)',
  'https://www.rolledalloys.ca/wp-content/uploads/HASTELLOY-B-3_Datasheet-rolled-alloys.pdf': 'HASTELLOY B-3 datasheet (Rolled Alloys)',
  'https://webstore.ansi.org/standards/mss/msssp832025': 'MSS SP-83: Class 3000 and 6000 pipe unions, socket welding and threaded (ANSI Webstore)',
  'https://webstore.ansi.org/standards/mss/msssp952024': 'MSS SP-95-2024: swage(d) nipples and bull plugs (ANSI Webstore)',
  'https://store.accuristech.com/mss/products/2932051': 'MSS SP-97: integrally reinforced forged branch outlet fittings (Accuris store)',
  'https://alloys.copper.org/alloy/C51000': 'C51000 alloy data: composition, properties, typical uses (Copper Development Association)',
  'https://alloys.copper.org/alloy/C52100': 'C52100 alloy data: composition, properties, typical uses (Copper Development Association)',
  'https://alloys.copper.org/alloy/C54400': 'C54400 alloy data: composition, properties, typical uses (Copper Development Association)',
  'https://alloys.copper.org/alloy/C90700': 'C90700 alloy data: composition, specifications, typical uses (Copper Development Association)',
  'https://knowledge.bsigroup.com/products/specification-for-copper-alloy-ingots-and-copper-alloy-and-high-conductivity-copper-castings': 'BS 1400:1985, Copper alloy ingots and castings: status withdrawn (BSI Knowledge)',
  'https://knowledge.bsigroup.com/products/copper-and-copper-alloys-ingots-and-castings-3': 'BS EN 1982:2024, Copper and copper alloys: Ingots and castings (BSI Knowledge)',
  'https://cdn.standards.iteh.ai/samples/28874/fe79ece3e6d34bb493d9f1bfbcc16ff2/SIST-EN-1982-2008.pdf': 'EN 1982:2008 public preview: scope, designation and ordering clauses (iTeh Standards)',
  'https://www.smithmetal.com/pdf/bronze/pb1.pdf': 'BS1400 PB1 technical datasheet (Smiths Metal Centres)',
  'https://www.smithmetal.com/pdf/bronze/pb2.pdf': 'PB2 phosphor bronze product datasheet (Smiths Metal Centres)',
  'https://vulcan.co/wp-content/uploads/VUL_Engineering_Bronze.pdf': 'Engineering bronze datasheets, including PB-1 (Vulcan Engineering Steels)',
  'https://health.ec.europa.eu/medicinal-products/eudralex/eudralex-volume-4_en': 'EudraLex Volume 4: EU Good Manufacturing Practice guidelines (European Commission)',
  'https://www.3-a.org/': '3-A Sanitary Standards, Inc.',
  'https://www.3-a.org/newsletter-article/the-right-finish-for-a-food-contact-surface-are-we-protecting-consumers': 'The Right Finish for a Food Contact Surface: Are We Protecting Consumers? (3-A Sanitary Standards newsletter)',
  'https://dairyprocessinghandbook.tetrapak.com/chapter/cleaning-dairy-equipment': 'Dairy Processing Handbook, chapter 22: Cleaning of dairy equipment (Tetra Pak)',
  'https://www.alfalaval.com/products/fluid-handling/din-11850-en-10357/': 'DIN 11850 and EN 10357 hygienic tube (Alfa Laval)',
  'https://www.dinmedia.de/en/standard/din-32676/392760456': 'DIN 32676: clamp connections for stainless steel tubes (DIN Media)',
  'https://www.iso.org/standard/6810.html': 'ISO 2037:1992 Stainless steel tubes for the food industry, withdrawn (ISO)',
  'https://www.ehedg.org/guidelines-working-groups/guidelines': 'EHEDG hygienic design guidelines',
  'https://apeda.gov.in/node/31': 'Mango pulp export information (APEDA)',
  'https://en.wikipedia.org/wiki/Clean-in-place': 'Clean-in-place (Wikipedia)',
  'https://en.wikipedia.org/wiki/Good_manufacturing_practice': 'Good manufacturing practice (Wikipedia)',
  'https://en.wikipedia.org/wiki/ISO_13485': 'ISO 13485 (Wikipedia)',
  'https://en.wikipedia.org/wiki/ISO_14644': 'ISO 14644 cleanroom standards (Wikipedia)',
  'https://en.wikipedia.org/wiki/Water_for_injection': 'Water for injection (Wikipedia)',
  'https://store.astm.org/a0249_a0249m-24ae01.html': 'ASTM A249/A249M-24e1: Welded austenitic steel boiler, superheater, heat-exchanger and condenser tubes',
  'https://store.astm.org/a0270_a0270m-24.html': 'ASTM A270/A270M-24: Austenitic stainless steel sanitary tubing',
  'https://store.astm.org/a0269_a0269m-15a.html': 'ASTM A269/A269M-15a: Seamless and welded austenitic stainless steel tubing for general service',
  'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/superaustenitic/ati_904l_tds_en_v1.pdf': 'ATI 904L technical data sheet (ATI)',
  'https://www.rolledalloys.ca/wp-content/uploads/904L_Datasheet_rolled-alloyso.pdf': '904L data sheet (Rolled Alloys)',
  'https://pods.okstate.edu/fact-sheets/FAPC-127pod.pdf': 'FAPC-127: Sanitary piping, standards and finishes (Oklahoma State University)',
  'https://bonneyforge.com/products/forged-fittings/unions.php': 'Forged steel unions to MSS SP-83: threaded and socket weld, Class 3000 and 6000 (Bonney Forge)',
  'https://www.wermac.org/fittings/dim_thd_unions.html': 'Union dimensions to MSS SP-83, Class 3000 threaded, with pressure-temperature ratings (Wermac)',
  // Fastener guide sources, opened 2026-12-15
  'https://standards.iteh.ai/catalog/standards/astm/cf1a947c-75b5-40c2-adfe-67e407e916cf/astm-a193-a193m-24': 'ASTM A193/A193M-24: Alloy-steel and stainless steel bolting for high-temperature or high-pressure service, Tables 1 and 2 (iTeh preview)',
  'https://store.astm.org/a0194_a0194m-24.html': 'ASTM A194/A194M-24: Nuts for high-pressure or high-temperature service (ASTM)',
  'https://store.astm.org/a0320_a0320m-24.html': 'ASTM A320/A320M-24: Alloy-steel and stainless steel bolting for low-temperature service (ASTM)',
  'https://store.astm.org/f0593-22.html': 'ASTM F593-22: Stainless steel bolts, hex cap screws and studs (ASTM)',
  'https://store.astm.org/f0594-22.html': 'ASTM F594-22: Stainless steel nuts (ASTM)',
  'https://store.astm.org/f0468-23r26.html': 'ASTM F468-23(2026): Nonferrous bolts, hex cap screws, socket head cap screws and studs for general use (ASTM)',
  'https://store.astm.org/f0467-24.html': 'ASTM F467-24: Nonferrous nuts for general use (ASTM)',
  'https://store.astm.org/a1082_a1082m-26.html': 'ASTM A1082/A1082M-26: High-strength precipitation-hardening and duplex stainless steel bolting (ASTM)',
  'https://store.astm.org/a1014_a1014m-26.html': 'ASTM A1014/A1014M-26: Precipitation-hardening bolting (UNS N07718) for high-temperature service (ASTM)',
  'https://cdn.standards.iteh.ai/samples/70045/fb49ed71dded4afab0e595bcdb6871e8/ISO-3506-1-2020.pdf': 'ISO 3506-1:2020: Stainless steel bolts, screws and studs, grades and property classes (iTeh preview)',
  'https://media.bossard.com/-/media/bossard-group/website/documents/technical-resources/en/f_021_en.pdf': 'Stainless steel fasteners: grades and property classes to ISO 3506 (Bossard technical information)',
  'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-625.pdf': 'INCONEL alloy 625 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-718.pdf': 'INCONEL alloy 718 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-c-276.pdf': 'INCONEL alloy C-276 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-22.pdf': 'INCONEL alloy 22 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/monel-alloy-400.pdf': 'MONEL alloy 400 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-825.pdf': 'INCOLOY alloy 825 technical bulletin (Special Metals)',
  'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/duplex/ati_2205_tds_en_v4.pdf': 'ATI 2205 duplex stainless steel technical data sheet (ATI)',
  'https://www.atimaterials.com/Products/Pages/ati-2205.aspx': 'ATI 2205 product page: S32205 composition and A240 minimums (ATI)',
  'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/duplex/ati_2304_tds_en_v1.pdf': 'ATI 2304 lean duplex stainless steel technical data sheet (ATI)',
  'https://www.rolledalloys.com/wp-content/uploads/2022/07/ZERON-100_data-book-rolled-alloys.pdf': 'ZERON 100 (UNS S32760) data book (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/2022/07/Alloy-20_data-shee-specifications-rolled-alloys-1.pdf': 'Alloy 20 (UNS N08020) data sheet (Rolled Alloys)',
  'https://www.carpentertechnology.com/hubfs/7407324/Material%20Saftey%20Data%20Sheets/20CB-3%20(Alloy%2020).pdf': '20Cb-3 stainless (alloy 20) technical datasheet (Carpenter Technology)',
  'https://www.engineeringtoolbox.com/npt-national-pipe-taper-threads-d_750.html': 'NPT taper pipe threads to ANSI/ASME B1.20.1: threads per inch, makeup and pipe OD (Engineering ToolBox)',
  'https://www.wermac.org/fittings/dimensions_thredolet_size-on-size_class-3000.html': 'Thredolet (threaded outlet) heights, Class 3000, equal run and branch, from Bonney Forge data (Wermac)',
  'https://www.wermac.org/fittings/dimensions_sockolet_size-on-size_class-3000-6000.html': 'Sockolet heights by NPS, and why socket welds are left a bottoming gap (Wermac)',
  'https://www.wermac.org/fittings/dim_thd_caps.html': 'Threaded end caps to ASME B16.11, Classes 3000 and 6000: cap length, OD, wall and thread B and J (Wermac)',
  'https://www.wermac.org/fittings/dim_latrolet.html': 'Latrolet 45 degree lateral outlet: butt weld, Class 3000 and Class 6000 sizes (Wermac)',
  'https://www.wermac.org/fittings/dim_elbolet.html': 'Wermac: elbolet outlets for 90 degree elbows, with elbow ranges and CL 3000 and CL 6000 sizes',
  'https://www.wermac.org/fittings/dim_sw_tee_cross.html': 'Socket welding tees and crosses: bores, depths and walls by class (Wermac)',
  'https://www.wermac.org/fittings/dim_sw_caps.html': 'Socket weld caps to ASME B16.11 (Classes 3000, 6000): bore, depth, length and outside diameter (Wermac)',
  'https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-83-2025_mar2025.pdf': 'MSS SP-83-2025 published: Class 3000 and 6000 pipe unions, socket welding and threaded (MSS press release, 10 March 2025)',
  'https://cdn.ymaws.com/msshq.org/resource/resmgr/documents/pressreleases/mss-pr-25_sp-97-2025_mar2025.pdf': 'SP-97-2025 announced: MSS standard for integrally reinforced outlets, butt weld, socket weld and threaded (MSS press release, 19 March 2025)',
  'https://usaindustries.com/bleed-rings-drip-rings-vent-rings/': 'Bleed rings, drip rings and vent rings: technical data sheet DS-BR-001 (USA Industries)',
  'https://www.wermac.org/flanges/flanges_bleed-ring_drip-ring.html': 'Bleed ring and drip ring: bore and outside diameter by pressure class (Wermac)',
  'https://www.wermac.org/fittings/olets_general.html': 'Branch outlet fittings to MSS SP-97, general (Wermac)',
  'https://www.wermac.org/fittings/dim_thd_plugs.html': 'Dimensions of hex head, square head and round head plugs to ASME B16.11 (Wermac)',
  'https://www.wermac.org/fittings/dim_thd_couplings.html': 'Dimensions of threaded full and half couplings to ASME B16.11 (Wermac)',
  'https://www.wermac.org/fittings/dim_thd_street_elbows.html': 'Dimensions of threaded street elbows to ASME B16.11 (Wermac)',
  'https://www.wermac.org/fittings/dim_thd_elbows.html': 'Dimensions of threaded elbows to ASME B16.11 (Wermac)',
  'https://www.wermac.org/fittings/dim_thd_tees.html': 'Dimensions of threaded tees and crosses to ASME B16.11 (Wermac)',
  'https://www.wermac.org/fittings/dim_thd_bushings.html': 'Dimensions of hex head bushings to ASME B16.11 (Wermac)',
  'https://www.asme.org/getmedia/1349c5c1-3243-46be-9821-51d4e89c56a7/b16-11_2021_toc.pdf': 'ASME B16.11-2021: title page and contents (ASME)',
  'https://www.engineeringtoolbox.com/threaded-socket-welded-fittings-d_33.html': 'Threaded and socket welded steel fittings: pressure classes vs schedules (Engineering ToolBox)',
  // Batch B forged fitting sources, opened 2026-12-24
  'https://bonneyforge.com/assets/files/BC_min.pdf': 'Branch connections catalogue W-4-2020: outlet sizes, run size groups and installation (Bonney Forge)',
  'https://bonneyforge.com/products/olets-pipets/coupolet.php': 'Coupolet product page: 300 lb NPT outlet for sprinkler and low-pressure systems (Bonney Forge)',
  'https://bonneyforge.com/products/olets-pipets/nipolet.php': 'Nipolet product page: valve take-offs, drains and vents, lengths and ends (Bonney Forge)',
  'https://bonneyforge.com/products/olets-pipets/sweepolet.php': 'Sweepolet product page: contoured butt weld insert outlet (Bonney Forge)',
  'https://bonneyforge.com/assets/files/20140331WFIProduct.pdf': 'WFI product brochure: Vesselet insert outlets, heights and ordering data by design code (Bonney Forge)',
  'https://law.resource.org/pub/in/bis/S03/is.15105.2002.pdf': 'IS 15105:2002: Design and installation of fixed automatic sprinkler fire extinguishing systems, code of practice (Bureau of Indian Standards)',
  'https://law.resource.org/pub/in/bis/S10/is.1239.2.2011.pdf': 'IS 1239 (Part 2):2011: Steel tubes, tubulars and other steel fittings (Bureau of Indian Standards)',
  'https://law.resource.org/pub/in/bis/S01/is.554.1999.pdf': 'IS 554:1999 (ISO 7-1:1994): Pipe threads where pressure-tight joints are made on the threads (Bureau of Indian Standards)',
  'https://store.astm.org/a0733-25.html': 'ASTM A733-25: Welded and seamless carbon steel and austenitic stainless steel pipe nipples (ASTM)',
  'https://s3.amazonaws.com/s3.supplyhouse.com/product_files/Bluefin_Stainless_Steel_Pipe_Nipple_SpecSheet_Rev26.pdf': 'Stainless steel pipe nipples: specification sheet with lengths by size, 2026 (Bluefin)',
  'https://www.wermac.org/flanges/dimensions_spades_ring-spacer_paddle-blind_paddle-spacer.html': 'Spades and ring spacers to ASME B16.48: dimensions, Class 150 to 2500 (Wermac)',
  'https://www.wermac.org/flanges/flanges_special_spectacle-blinds_spades_ring-spacers_paddle-spacers.html': 'Spectacle blinds, spades and ring spacers: use, marking and gaskets (Wermac)',
  'https://www.asme.org/getmedia/29d40f25-33c4-4107-b9f3-e60843c219b6/35834.pdf': 'ASME B16.48-2015, Line Blanks: title page and contents (ASME)',
  'https://www.asme.org/getmedia/6514398f-744e-445f-9ed6-2d6ef046707e/toc_b31j_2023.pdf': 'ASME B31J-2023, stress intensification and flexibility factors for metallic piping: contents (ASME)',
  'https://www.asme.org/getmedia/2d6bec7b-1177-4ee1-82ea-e5d5a86abab7/B31-3_2022_ToC.pdf': 'ASME B31.3-2022, Process Piping: contents (ASME)',
  // Sources of the seven nipple, swage, return bend and adapter guides, opened 2026-12-24
  'https://cdn.standards.iteh.ai/samples/30111/a50ac69221c24896b091e41bc60a11df/ISO-4144-2003.pdf': 'ISO 4144:2003: Stainless steel fittings threaded in accordance with ISO 7-1, preview pages (iTeh Standards)',
  'https://store.astm.org/a0182_a0182m-26b.html': 'ASTM A182/A182M-26b: Forged or rolled alloy and stainless steel pipe flanges, forged fittings, valves and parts (ASTM)',
  'https://store.astm.org/a0479_a0479m-26.html': 'ASTM A479/A479M-26: Stainless steel bars and shapes for boilers and other pressure vessels (ASTM)',
  'https://store.astm.org/a0403_a0403m-26b.html': 'ASTM A403/A403M-26b: Wrought austenitic stainless steel piping fittings (ASTM)',
  'https://www.engineeringtoolbox.com/steel-pipes-dimensions-d_43.html': 'Steel pipe dimensions to ASME B36.10 and B36.19 (Engineering ToolBox)',
  'https://www.engineeringtoolbox.com/butt-weld-fittings-dimensions-d_1127.html': 'Butt weld fitting dimensions to ASME B16.9 (Engineering ToolBox)',
  'https://www.wermac.org/fittings/dim_swage_nipples_millimeters.html': 'Swage nipple dimensions in mm to MSS SP-95, with tolerances (Wermac)',
  'https://www.wermac.org/pipes/te_be_pe.html': 'Pipe ends: threaded, bevelled and plain, and the codes for them (Wermac)',
  'https://www.wermac.org/fittings/buttweld_fittings_part4.html': 'Reducers and swage nipples: concentric, eccentric, top flat and bottom flat (Wermac)',
  'https://www.wermac.org/fittings/dim_reducers.html': 'Butt weld reducer dimensions to ASME B16.9 (Wermac)',
  'https://www.wermac.org/fittings/dim_elbows_c.html': '180 degree return bend dimensions, long and short radius, ASME B16.9 (Wermac)',
  'https://bonneyforge.com/products/forged-fittings/reducer-inserts.php': 'Reducer inserts to MSS SP-79 (Bonney Forge)',
  // Sources of the 19 flange guides and the 304 fittings guide of 2026-12-25, opened 2026-12-24 and 2026-12-25
  'https://cdn.standards.iteh.ai/samples/39359/0fb9f475f0264b3696d581c0b275fc90/SIST-EN-1092-1-2018.pdf': 'EN 1092-1:2018: Circular flanges, PN designated, Part 1: Steel flanges, preview pages (iTeh Standards)',
  'https://law.resource.org/pub/us/cfr/ibr/002/asme.b16.9.2003.pdf': 'ASME B16.9-2003: Factory-made wrought buttwelding fittings, full text (Public.Resource.Org)',
  'https://standards.iteh.ai/catalog/standards/astm/0ca61369-124f-4d57-9dd6-94a11b0fcbaf/astm-a335-a335m-24': 'ASTM A335/A335M-24: Seamless ferritic alloy-steel pipe for high-temperature service (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/15788972-1fe6-42f2-9545-c97c221c8f51/astm-a234-a234m-23a': 'ASTM A234/A234M-23a: Wrought carbon steel and alloy steel piping fittings (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/8c369558-499b-483a-b4e1-61d32779e7cb/astm-a403-a403m-22b': 'ASTM A403/A403M-22b: Wrought austenitic stainless steel piping fittings (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/9974496d-6dd9-4789-914a-8346381f5981/astm-b564-22': 'ASTM B564-22: Nickel alloy forgings (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/9ba7b77d-4451-4939-bebe-69a3b2d7fd09/astm-b637-23': 'ASTM B637-23: Precipitation-hardening and cold worked nickel alloy bars, forgings and forging stock (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/a4e1494c-76aa-4149-b65b-87ad47e46fbf/astm-b381-21': 'ASTM B381-21: Titanium and titanium alloy forgings (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/a75016c6-b940-4edf-bc1d-3242ad799841/astm-a705-a705m-20': 'ASTM A705/A705M-20: Age-hardening stainless steel forgings (iTeh preview)',
  'https://store.astm.org/b0865-25.html': 'ASTM B865-25: Precipitation hardening nickel-copper-aluminum alloy bar, rod, wire, forgings and forging stock (ASTM)',
  'https://store.astm.org/standards/b166': 'ASTM B166: Nickel-chromium-aluminum, nickel-chromium-iron and related alloy rod, bar and wire (ASTM)',
  'https://store.astm.org/standards/b168': 'ASTM B168: Nickel-chromium-aluminum, nickel-chromium-iron and related alloy plate, sheet and strip (ASTM)',
  'https://store.astm.org/standards/b462': 'ASTM B462: Forged or rolled nickel alloy pipe flanges, forged fittings, valves and parts for corrosive high-temperature service (ASTM)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-2304/': 'SAF 2304 datasheet: seamless tube and pipe (Alleima)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-2507/': 'SAF 2507 datasheet: seamless tube and pipe (Alleima)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/sanicro-28/': 'Sanicro 28 datasheet: seamless tube and pipe (Alleima)',
  'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/austenitic/ati_316ti_tds_en_v1.pdf': 'ATI 316Ti technical data sheet (ATI)',
  'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/austenitic/ati_321_347_348_tds_en3_v1.pdf': 'ATI 321, ATI 347 and ATI 348 technical data sheet (ATI)',
  'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/precipitationhardening/ati_17-4_tds_en_v1.pdf': 'ATI 17-4 technical data sheet (ATI)',
  'https://www.outokumpu.com/en/products/product-ranges/forta': 'Forta range: duplex stainless steels, datasheet (Outokumpu)',
  'https://www.outokumpu.com/en/products/product-ranges/supra': 'Supra range: 316 type stainless steels, datasheet (Outokumpu)',
  'https://www.outokumpu.com/en/products/product-ranges/ultra': 'Ultra range: high-alloyed austenitic stainless steels, datasheet (Outokumpu)',
  'https://www.rolledalloys.com/wp-content/uploads/17-4_Data-sheet-rolled-alloys.pdf': '17-4 data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/2507_DS_USA_English.pdf': '2507 data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/317L_DS_USA_English.pdf': '317L data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/347_stainless-steel-data-sheet-rolled-alloys.pdf': '347 / 347H data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/TiGrade2_DS_USA-1.pdf': 'Titanium Grade 2 data sheet (Rolled Alloys)',
  'https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-800h-800ht.pdf': 'INCOLOY alloy 800H and 800HT technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-925.pdf': 'INCOLOY alloy 925 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/inconel/inconel-alloy-617.pdf': 'INCONEL alloy 617 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/monel-alloy-k-500.pdf': 'MONEL alloy K-500 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/nickel-200.pdf': 'Nickel 200 and 201 technical bulletin (Special Metals)',
  'https://www.wermac.org/flanges/dimensions_slip-on-flanges_asme-b16-5.html': 'Slip-on flange dimensions to ASME B16.5 (Wermac)',
  'https://www.wermac.org/flanges/dimensions_welding-neck-flanges_asme-b16-5.html': 'Weld neck flange dimensions to ASME B16.5 (Wermac)',
  'https://www.wermac.org/flanges/flanges_welding-neck_socket-weld_lap-joint_screwed_blind.html': 'Flange types: weld neck, slip-on, socket weld, lap joint, threaded and blind (Wermac)',
  'https://www.asme.org/getmedia/5cc627a0-d379-4186-89b4-4f552381a98f/b16-5_pipe-flanges-and-flanged-fittings-2020.pdf': 'ASME B16.5-2020: contents pages (ASME, PDF)',
  'https://www.wermac.org/flanges/list_material_specifications_astm_asme.html': 'Material specifications and groups of ASME B16.5, from an edition before 2020 (Wermac)',
  // Sources of the second batch of 20 flange guides, opened 2026-12-24 and 2026-12-25
  'https://store.astm.org/b0462-18e01.html': 'ASTM B462-18e1: Forged or rolled nickel alloy pipe flanges, forged fittings, valves and parts for corrosive high-temperature service (ASTM)',
  'https://store.astm.org/standards/b363': 'ASTM B363: Seamless and welded unalloyed titanium and titanium alloy welding fittings (ASTM)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-254-smo/': 'Alleima 254 SMO datasheet: seamless tube and pipe (Alleima)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-2707-hd/': 'SAF 2707 HD datasheet: seamless tube and pipe (Alleima)',
  'https://www.atimaterials.com/Products/Documents/datasheets/stainless-specialty-steel/superaustenitic/ATI%2031%20Data%20Sheet.pdf': 'ATI 31 technical data sheet, UNS N08031 (ATI)',
  'https://www.atimaterials.com/Products/Documents/datasheets/titanium/alloyed/ati_corrosion_resistant_titanium%20_alloys_tds_en5.pdf': 'Corrosion-resistant titanium alloys, technical data sheet (ATI)',
  'https://www.atimaterials.com/Products/Pages/ati-15-5.aspx': 'ATI 15-5 product page (ATI)',
  'https://www.carpentertechnology.com/alloy-finder/901': '901: Specialty alloys, alloy page (Carpenter Technology)',
  'https://www.carpentertechnology.com/hubfs/7407324/Material%20Saftey%20Data%20Sheets/303.pdf': 'CarTech 303 Stainless datasheet (Carpenter Technology)',
  'https://www.outokumpu.com/en/products/product-ranges/therma': 'Therma range: heat-resistant stainless steels, datasheet (Outokumpu)',
  'https://www.rolledalloys.com/articles/titanium-grades-and-relative-properties/': 'Titanium grades and relative properties (Rolled Alloys)',
  'https://www.rolledalloys.com/products/duplex-stainless/zeron-100/': 'ZERON 100 product page (Rolled Alloys)',
  'https://www.rolledalloys.com/products/nickel/800h-at/': '800H/AT product page (Rolled Alloys)',
  'https://www.rolledalloys.com/products/stainless-steel/15-5-ph/': '15-5 PH product page (Rolled Alloys)',
  'https://www.rolledalloys.com/products/stainless-steel/304-304h/': '304 / 304H product page (Rolled Alloys)',
  'https://www.rolledalloys.com/products/stainless-steel/stainless-303/': '303 product page (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/15-5_Data-Sheet-rolled-alloys.pdf': '15-5 data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/2022/07/718_nickel-rolled-alloys-data-sheet.pdf': 'Alloy 718 data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/2022/07/800H-AT-data-specs-rolled-alloys.pdf': '800H/AT data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/2022/07/AL-6XN-V-S-254-SMO_AC_rolled-alloys.pdf': 'AL-6XN alloy vs 254 SMO: comparison sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/2022/07/ALLOY-20-V-S-AL-6XN-904L_rolled-alloys.pdf': 'Alloy 20 vs AL-6XN and 904L: comparison sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/2022/07/ZERON-100-V-S-2507_AC_rolled-alloys.pdf': 'ZERON 100 vs 2507: comparison sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/2022/07/ZERON-100-V-S-ALLOY-20_rolled-alloys.pdf': 'ZERON 100 vs alloy 20: comparison sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/2022/07/ZERON-100_data-sheet-rolled-alloys.pdf': 'ZERON 100 data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/303_stainless-steel-data-sheet-rolled-alloys.pdf': '303 stainless steel data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/304-304H_stainless-steel-data-sheet-rolled-alloys.pdf': '304/304H stainless steel data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/309_stainless-steel-data-sheet-rolled-alloys.pdf': '309 stainless steel data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/309_vs_310_Data-Sheet-Rolled-Alloys.pdf': '309 vs 310: comparison sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/6AL4V_Data-sheet.pdf': '6Al-4V titanium data sheet (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/718vsAMSvsAPI-6A_USA.pdf': 'Alloy 718, AMS 5662 vs AMS 5663 vs API 6A: comparison sheet (Rolled Alloys)',
  'https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-020.pdf': 'INCOLOY alloy 020 technical bulletin (Special Metals)',
  'https://www.specialmetals.com/documents/technical-bulletins/nimonic-alloy-901.pdf': 'NIMONIC alloy 901 technical bulletin (Special Metals)',
  'https://www.upmet.com/sites/default/files/datasheets/15-5ph.pdf': 'Alloy 15-5 PH data sheet (United Performance Metals)',
  'https://www.upmet.com/sites/default/files/datasheets/901.pdf': 'Alloy 901 data sheet (United Performance Metals)',
  'https://www.blog.projectmaterials.com/quick-answers/pipe-fittings/what-is-coupling/': 'What is a coupling? Full vs half coupling (projectmaterials)',
  // Sources of the EP buyer FAQ and the extra checks on the testing page, opened 2026-12-26
  'https://www.alleima.com/en/technical-center/corrosion-tables/': 'Corrosion tables: laboratory ratings of steels by fluid, concentration and temperature (Alleima)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-3r60/': 'Alleima 3R60 (316L) datasheet: seamless tube and pipe (Alleima)',
  'https://standards.iteh.ai/catalog/standards/astm/d829640d-22a6-4cfe-9e69-bf772f5ffae0/astm-a1015-01': 'ASTM A1015: Videoborescoping of tubular products for sanitary applications (iTeh preview)',
  'https://store.astm.org/a0380_a0380m-17.html': 'ASTM A380/A380M: Cleaning, descaling and passivation of stainless steel parts, equipment and systems (ASTM)',
  'https://store.astm.org/standards/a262': 'ASTM A262: Detecting susceptibility to intergranular attack in austenitic stainless steels (ASTM)',
  'https://standards.iteh.ai/catalog/standards/astm/c7ab4aa9-55f6-4170-863d-7cbdc6036084/astm-a312-a312m-24': 'ASTM A312/A312M-24: Seamless, welded, and heavily cold worked austenitic stainless steel pipes (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/5ed441dc-786c-44f7-854e-80dc562461aa/astm-a376-a376m-06-2011': 'ASTM A376/A376M-06 (2011): Seamless austenitic steel pipe for high-temperature service (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/71fb4cdb-9728-4f91-b1a7-44252406ab14/astm-a999-a999m-23': 'ASTM A999/A999M-23: General requirements for alloy and stainless steel pipe (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/9c76769c-2f94-4140-b11b-b411a559b487/astm-a790-a790m-24': 'ASTM A790/A790M-24: Seamless and welded ferritic/austenitic stainless steel pipe (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/3dea1f12-8ba1-46a4-a447-278d09acae1b/astm-b677-23': 'ASTM B677-23: Seamless pipe and tube in N08925 and N08926 (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/b23dc572-1de9-4ff9-a616-64642a20d1bd/astm-a511-a511m-21a': 'ASTM A511/A511M-21a: Seamless stainless steel mechanical tubing and hollow bar (iTeh preview)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-6r35/': 'Alleima 6R35 (TP321, TP321H) datasheet: seamless tube and pipe (Alleima)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-8r40/': 'Alleima 8R40 (TP347, TP347H) datasheet: seamless tube and pipe (Alleima)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-8r41/': 'Alleima 8R41 (EN 1.4961) datasheet: seamless tube and pipe (Alleima)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-253-ma/': 'Alleima 253 MA datasheet: seamless tube and pipe (Alleima)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-2rk65/': 'Alleima 2RK65 (904L) datasheet: seamless tube and pipe (Alleima)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/saf-2205/': 'SAF 2205 datasheet: seamless tube and pipe (Alleima)',
  'https://www.alleima.com/en/products/tube-pipe/tubular-products/ansiasme-pipe/': 'ANSI/ASME pipe: grades, standards and tests (Alleima)',
  'https://www.engineeringtoolbox.com/asme-steel-pipes-sizes-d_42.html': 'ASME B36.10 and B36.19 pipe sizes: walls and weights (Engineering ToolBox)',
  'https://www.carpentertechnology.com/hubfs/7407324/Material%20Saftey%20Data%20Sheets/Custom%20630%20(17-4%20PH).pdf': 'Custom 630 (17-4) datasheet (Carpenter Technology)',
  'https://www.carpentertechnology.com/hubfs/20231212--CT_15Cr-5Ni_Datasheet_F.pdf': '15Cr-5Ni datasheet (Carpenter Technology)',
  'https://www.carpentertechnology.com/hubfs/Data%20Sheets/13-8Mo_Datasheet.pdf': '13-8Mo datasheet (Carpenter Technology)',
  'https://www.rolledalloys.com/articles/17-4-ph-vs-15-5-ph-vs-13-8-ph-stainless-steel/': '17-4 PH vs. 15-5 PH vs. 13-8 PH stainless steel (Rolled Alloys)',
  'https://www.rolledalloys.com/wp-content/uploads/13-8_stainless-steel-data-sheet-rolled-alloys.pdf': '13-8 data sheet (Rolled Alloys)',
  'https://saemobilus.sae.org/standards/ams5659g-steel-bars-wire-forgings-rings-extrusions-corrosion-resistant-15cr-45ni-030-cb-ta-35cu-consumable-electrode-melted-solution-heat-treated-precipitation-hardenable': 'AMS 5659: 15-5 PH bars, wire, forgings, rings and extrusions, title page (SAE)',
  'https://saemobilus.sae.org/standards/ams5629j-steel-corrosion-resistant-bars-wire-forgings-rings-extrusions-13cr-80ni-22mo-11al-vacuum-induction-plus-consumable-electrode-melted-solution-heat-treated-precipitation-hardenable': 'AMS 5629: 13-8 Mo bars, wire, forgings, rings and extrusions, title page (SAE)',
  // Sources of the pages rewritten in the clean-up, opened 2026-12-30
  'https://law.resource.org/pub/in/bis/S10/is.1239.1.2004.pdf': 'IS 1239 (Part 1): 2004: MS pipe, light, medium and heavy, full text (Bureau of Indian Standards, Public.Resource.Org)',
  'https://www.wermac.org/valves/valves_pressure_temperature_ratings.html': 'ASME B16.34 pressure ratings for flanged valves (Wermac)',
  'https://www.wermac.org/documents/engineering_standard_part3.html': 'Sample piping specification with dual certified 304/304L (Wermac)',
  'https://www.alleima.com/en/technical-center/material-datasheets/tube-and-pipe-seamless/alleima-3r12/': 'Alleima 3R12 (304L) pipe datasheet',
  'https://www.rolledalloys.com/products/titanium-cobalt/6al-4v/': '6Al-4V titanium product page (Rolled Alloys)',
  'https://standards.iteh.ai/catalog/standards/cen/9450d559-1c16-4c8c-b841-b61c6cf22e6a/en-iso-24200-2022': 'EN ISO 24200:2022: pipe supports for offshore projects (iTeh preview)',
  'https://www.wermac.org/steel/pipesupports_spacing.html': 'Spacing of pipe supports, from ASME B31.1 (Wermac)',
  'https://standards.iteh.ai/catalog/standards/astm/c20517c2-3ed7-4c70-b060-a7ce770806dd/astm-a320-a320m-24': 'ASTM A320/A320M-24: Alloy-steel and stainless steel bolting for low-temperature service (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/cbcd6490-2562-4b12-94be-3317fd8d5e20/astm-a555-a555m-21': 'ASTM A555/A555M-21: General requirements for stainless steel wire and wire rods (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/b0ed42f2-0eca-4cc0-a501-c727ed22148b/astm-a240-a240m-23a': 'ASTM A240/A240M-23a: Chromium and chromium-nickel stainless steel plate, sheet and strip (iTeh preview)',
  'https://www.carpentertechnology.com/hubfs/7407324/Material%20Saftey%20Data%20Sheets/347.pdf': '347 stainless datasheet (Carpenter Technology)',
  'https://www.alleima.com/en/technical-center/material-datasheets/bar-and-hollow-bar/bar/sanmac-2205/': 'Sanmac 2205 bar datasheet (Alleima)',
  'https://standards.iteh.ai/catalog/standards/astm/2d2a554b-7f7b-4ee6-b06c-cb79d0c21794/astm-a276-a276m-24a': 'ASTM A276/A276M-24a: Stainless steel bars and shapes (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/9e2c3e3a-e0f3-4fd7-ac8b-880d95568ee8/astm-a484-a484m-24': 'ASTM A484/A484M-24: General requirements for stainless steel bars, billets and forgings (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/3b16cce5-8cc4-4ac7-abd5-6f86cb4f6ee7/astm-a479-a479m-23a': 'ASTM A479/A479M-23a: Stainless steel bars and shapes for boilers and pressure vessels (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/bfffad1d-5744-4dcb-accf-d605f05a1bf0/astm-a564-a564m-19': 'ASTM A564/A564M-19: Hot-rolled and cold-finished age-hardening stainless steel bars and shapes (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/80ea5f4b-a43e-4998-96bc-7a25504e39b1/astm-a815-a815m-24': 'ASTM A815/A815M-24: Wrought ferritic, duplex and martensitic stainless steel piping fittings (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/cda26470-6f22-4ee2-8fba-d38d1c0ae42f/astm-a480-a480m-23b': 'ASTM A480/A480M-23b: General requirements for flat-rolled stainless steel plate, sheet and strip (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/23840a9d-214d-49c3-ae5e-d0a247ca6abd/astm-a666-a666m-24': 'ASTM A666/A666M-24: Annealed or cold-worked austenitic stainless steel sheet, strip, plate and flat bar (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/astm/2f4c1e51-777d-4e48-a566-599537ce82ec/astm-a105-a105m-24': 'ASTM A105/A105M-24: Carbon steel forgings for piping applications (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/cen/c7ca30aa-faa9-4d94-a054-5caa2601bc05/en-10253-4-2021': 'EN 10253-4:2021: Butt-welding pipe fittings, wrought austenitic and duplex stainless steels (iTeh preview)',
  'https://standards.iteh.ai/catalog/standards/iso/881db5b1-400a-47c9-8bcd-d5f047b59972/iso-1035-2026': 'ISO 1035:2026: Hot-rolled steel bars, dimensions and tolerances (iTeh preview)',
  'https://cdn.standards.iteh.ai/samples/73828/aadc274b7e6f4b1eb260286a44f3274a/SIST-EN-10278-2024.pdf': 'EN 10278:2023: Dimensions and tolerances of bright steel products (iTeh preview)',
  'https://cdn.standards.iteh.ai/samples/54915/7d6147c29fed4e31af36b60561e88752/ISO-286-2-2010.pdf': 'ISO 286-2:2010: Standard tolerance classes for shafts and holes, such as h9 and h11 (iTeh preview)',
  'https://cdn.standards.iteh.ai/samples/44433/ea34328badd24734a4b0dd4cec03cbeb/ISO-9445-1-2009.pdf': 'ISO 9445-1:2009: Cold-rolled narrow stainless strip, tolerances on dimensions (iTeh preview)',
  'https://cdn.standards.iteh.ai/samples/78046/0f7a80f191564b7d858b58ae39065596/ISO-24200-2022.pdf': 'ISO 24200:2022: Metal U-bolts for pipe supports (iTeh preview)',
  'https://law.resource.org/pub/in/bis/S06/is.3382.1965.pdf': 'IS 3382:1965: Stainless steel milk pipes and fittings, full text (Bureau of Indian Standards, Public.Resource.Org)',
  'https://law.resource.org/pub/in/bis/S10/is.6603.2001.pdf': 'IS 6603:2001: Stainless steel bars and flats, full text (Bureau of Indian Standards, Public.Resource.Org)',
  'https://law.resource.org/pub/in/bis/S10/is.6911.1992.pdf': 'IS 6911:1992: Stainless steel plate, sheet and strip, full text (Bureau of Indian Standards, Public.Resource.Org)',
  'https://www.wermac.org/fittings/buttweld_fittings_part3.html': 'Butt weld tees and crosses to ASME B16.9 (Wermac)',
  'https://www.wermac.org/flanges/astm_a105.html': 'ASTM A105: chemistry, strength and heat treatment (Wermac)',
  'https://www.asme.org/codes-standards/find-codes-standards/b16-49-factory-made-wrought-steel-buttwelding-induction-bends-transportation-distribution-systems': 'ASME B16.49: Induction bends for transportation and distribution systems, scope page (ASME)',
  'https://www.outokumpu.com/en/products/product-ranges/core': 'Core range: 304, 321 and 347 type stainless steels, datasheet (Outokumpu)',
  'https://www.outokumpu.com/en/products/product-ranges/deco': 'Deco range: patterned and coloured stainless steel (Outokumpu)',
  'https://www.outokumpu.com/en/products/flat-products/cold-rolled-coil-strip-and-sheet': 'Cold rolled coil and sheet: finishes, thickness and width range (Outokumpu)',
  'https://www.outokumpu.com/en/products/flat-products/hot-rolled-coil-strip-and-plate': 'Hot rolled coil, strip and plate: finishes, thickness and width range (Outokumpu)',
  'https://www.outokumpu.com/en/products/flat-products/precision-strip': 'Precision strip: thickness, width and temper range (Outokumpu)',
  'https://www.outokumpu.com/-/media/from-sharepoint/documents/product/outokumpu-steel-grades-properties-global-standards.pdf': 'Steel grades, properties and global standards: EN, ASTM and other numbers side by side (Outokumpu)',
  'https://www.carpentertechnology.com/hubfs/7407324/Material%20Saftey%20Data%20Sheets/316.pdf': '316 and 316L stainless technical datasheet (Carpenter Technology)',
  'https://www.carpentertechnology.com/hubfs/PDFs/CarpentersStainlessSteelBlueBook.pdf': 'Stainless steel blue book: selection, machining and fabrication (Carpenter Technology)',
};

function references(guide) {
  const text = JSON.stringify(guide.sections) + JSON.stringify(guide.faqs || []);
  const refs = STANDARDS.filter(([re]) => re.test(text)).map(([, url, title]) => ({ url, title }));
  for (const url of guide.sources || []) {
    if (!refs.some((r) => r.url === url)) refs.push({ url, title: SOURCE_TITLES[url] || url });
  }
  return refs;
}

export default function CategoryGuide({ guide }) {
  const refs = references(guide);
  return (
    <section style={{ padding: '4.5rem 0', backgroundColor: 'var(--bg-dark-900)', borderTop: '1px solid var(--border-color)' }}>
      <div className="container" style={{ maxWidth: '900px' }}>
        {guide.sections.map((s) => (
          <div key={s.h2} style={{ marginBottom: '2.5rem' }}>
            <h2 id={s.id} style={{ fontSize: '1.7rem', marginBottom: '1rem', color: 'var(--text-primary)', scrollMarginTop: s.id && '4rem' }}>{s.h2}</h2>
            <Block block={s} />
            {s.subsections?.map((sub) => (
              <div key={sub.h3}>
                <h3 id={sub.id} style={{ fontSize: '1.2rem', margin: '1.5rem 0 0.75rem', color: 'var(--text-primary)', scrollMarginTop: sub.id && '4rem' }}>{sub.h3}</h3>
                <Block block={sub} />
              </div>
            ))}
            {s.cta && (
              <a href={withSlash(s.cta.href)} onClick={(e) => handleLinkClick(e, s.cta.href)} className="btn btn-primary" style={{ display: 'inline-block', marginTop: '0.5rem' }}>{s.cta.label}</a>
            )}
          </div>
        ))}
        {guide.faqs?.length > 0 && <h2 style={{ fontSize: '1.7rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>Frequently Asked Questions</h2>}
        {guide.faqs?.map((f) => (
          <div key={f.q} style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{f.q}</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75 }}>{f.a}</p>
          </div>
        ))}
        {refs.length > 0 && (
          <>
            <h2 style={{ fontSize: '1.2rem', margin: '2rem 0 0.75rem', color: 'var(--text-primary)' }}>References</h2>
            <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.75, paddingLeft: '1.25rem', marginBottom: '1rem', fontSize: '0.9rem' }}>
              {refs.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-yellow)' }}>{r.title}</a></li>)}
            </ul>
          </>
        )}
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Last updated {guide.updated}</p>
      </div>
    </section>
  );
}
