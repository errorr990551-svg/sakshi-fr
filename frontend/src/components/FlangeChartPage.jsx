import ChartPage from './ChartPage';
import { BoltFinder, FlangeWeightCalculator, LargeFlangeFinder, ChartDownloads } from './FlangeTools';
import { FLANGE_CHART_PAGES, pageCrumbs } from '../data/flangeChartPages';

const TOOLS = {
  'flange-bolt-chart': BoltFinder,
  'flange-weight-chart': FlangeWeightCalculator,
  'asme-b16-47-flange-dimensions': LargeFlangeFinder,
};

// The bolt, weight and ASME B16.47 chart pages: each has its own finder or calculator above the tables
export default function FlangeChartPage({ slug, onEnquireClick }) {
  const { h1, desc, cta, guide } = FLANGE_CHART_PAGES[slug];
  const Tool = TOOLS[slug];
  return (
    <ChartPage crumbs={pageCrumbs(slug)} h1={h1} desc={desc} cta={cta} guide={guide} onEnquireClick={onEnquireClick}>
      <Tool onEnquireClick={onEnquireClick} />
      <ChartDownloads />
    </ChartPage>
  );
}
