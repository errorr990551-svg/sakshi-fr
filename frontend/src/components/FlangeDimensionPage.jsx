import { Fragment } from 'react';
import { ChartTable } from './CategoryGuide';
import DraftPage from './DraftPage';
import { FlangeFinder, ChartDownloads } from './FlangeTools';
import { CHART_CLASSES, flange, hubTable, mm1 } from '../data/flangeCharts';

// /flange-dimension-chart/: the owner-reviewed draft as written (src/content/batch1/flange-dimension-chart.md), with
// the size finder, a drawing, hub lengths and the size names added between its sections.
const r3 = flange('150', '3');
const r2 = flange('150', '2');
const r4 = flange('150', '4');

// Link targets in front of the draft's class tables
const classHeading = (cls) => `Class ${cls} Flange Dimensions (ASME B16.5, NPS 1/2 to ${cls === '2500' ? 12 : 24})`;
const anchor = (cls) => <span id={`class-${cls}`} style={{ display: 'block', scrollMarginTop: '4rem' }} />;

const inserts = (onEnquireClick) => ({
  ...Object.fromEntries(CHART_CLASSES.map((cls) => [classHeading(cls), anchor(cls)])),
  'How to Read the Chart': (
    <>
      <FlangeFinder onEnquireClick={onEnquireClick} />
      <ChartDownloads />
      <p>Go straight to a full table: {CHART_CLASSES.map((cls, i) => <Fragment key={cls}>{i > 0 && ', '}<a href={`#class-${cls}`}>Class {cls}</a></Fragment>)}, <a href="#hub-length">hub length</a>.</p>
    </>
  ),
  [classHeading('150')]: (
    <>
      <figure style={{ maxWidth: '640px', margin: '1.5rem 0' }}>
        <img src="/diagrams/flange-dimensions-dn80-class-150.webp" width="1280" height="1734" loading="lazy" style={{ width: '100%', height: 'auto', borderRadius: '12px' }}
          alt={`ASME B16.5 flange drawing, DN 80 (3 inch) Class 150: outside diameter ${r3.od} mm, PCD ${mm1(r3.pcd)} mm, ${r3.n} holes of ${mm1(r3.hole)} mm, thickness ${mm1(r3.t)} mm`} />
        <figcaption style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
          General arrangement (GA) drawing of a 3 inch (DN 80, 80 NB) Class 150 weld neck flange with the letters of the chart: O outside diameter, tf thickness, R raised face, W bolt circle (PCD). Drawn to scale from the chart.
        </figcaption>
      </figure>
      {anchor('150')}
    </>
  ),
  'Class 150/300 vs Class 600 and Above: Raised Face Height': (
    <>
      <h2 id="hub-length" style={{ scrollMarginTop: '4rem' }}>Hub Length of Weld Neck and Slip-On Flanges</h2>
      <p>
        The hub length runs from the weld end of the hub to the gasket side, without the raised face. Add 1.5 mm in Class 150 and 300, or 6.4 mm in the higher classes, to get the full length. Example, 2 inch Class 150: {r2.hubWn} mm for the weld neck, or {r2.hubWn + 1.5} mm with the raised face. A dash means that ASME B16.5 has no such flange.
      </p>
      <ChartTable table={hubTable('hubWn')} />
      <ChartTable table={hubTable('hubSo')} />
      <h2>Flanges From 26 to 60 inch</h2>
      <p>
        ASME B16.5 ends at 24 inch. Larger flanges are made to ASME B16.47, which has two series with different sizes. All sizes of both are in the <a href="/asme-b16-47-flange-dimensions/">ASME B16.47 flange dimension tables</a>.
      </p>
    </>
  ),
  'Frequently Asked Questions': (
    <>
      <h2>NB, DN, Class and Schedule: What Each Number Means</h2>
      <ul>
        <li><strong>NB and DN</strong> are the pipe size in mm, not the size of the flange. 100 NB and DN 100 are both 4 inch, and that flange is {r4.od} mm across in Class 150.</li>
        <li><strong>Class 150, 150# and 150 lb</strong> are the same pressure rating. It is not a length in mm and not a pipe schedule, so there is no “Schedule 150”.</li>
        <li><strong>Schedule 40 or 80</strong> is the wall thickness of the pipe. A weld neck and a socket weld flange need it for the bore. See the <a href="/pipe-schedule-chart/">pipe schedule chart</a>.</li>
        <li><strong>PN 10 or PN 16</strong> is a rating of EN 1092-1 flanges. They have other sizes: see <a href="/blog/asme-b16-5-vs-en-1092-1-vs-jis-b2220-flanges/">ASME, EN and JIS flanges compared</a>.</li>
        <li><strong>ASME B16.34</strong> is the standard for valves. For a 600# slip-on raised face (SORF) flange, use the Class 600 table on this page.</li>
      </ul>
    </>
  ),
});

const SOURCES = [
  ['https://www.asme.org/codes-standards/find-codes-standards/b16-5-pipe-flanges-flanged-fittings-nps-1-2-nps-24-metric-inch-standard', 'ASME B16.5: Pipe Flanges and Flanged Fittings, NPS 1/2 through NPS 24 (ASME)'],
  ['https://www.asme.org/codes-standards/find-codes-standards/b16-34-valves-flanged-threaded-welding-end', 'ASME B16.34: Valves, Flanged, Threaded, and Welding End (ASME)'],
  ['https://www.wermac.org/flanges/dimensions_welding-neck-flanges_asme-b16-5.html', 'Welding neck flange dimensions, ASME B16.5 (Wermac)'],
  ['https://www.engineeringtoolbox.com/flanges-bolts-dimensions-d_464.html', 'ASME B16.5 flanges and bolt dimensions (Engineering ToolBox)'],
];
const end = (
  <>
    <h2 style={{ fontSize: '1.2rem' }}>Sources</h2>
    <ul>{SOURCES.map(([url, title]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{title}</a></li>)}</ul>
    <p>We checked every row of the tables against these sources. Last updated 2026-12-29.</p>
  </>
);

export default function FlangeDimensionPage({ page, onEnquireClick }) {
  return <DraftPage page={page} inserts={inserts(onEnquireClick)} end={end} />;
}
