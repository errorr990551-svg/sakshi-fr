import ChartPage from './ChartPage';
import { PIPE_SCHEDULE_GUIDE } from '../data/chartGuides';

// /pipe-schedule-chart/ (the flange charts are in FlangeChartPage.jsx and FlangeDimensionPage.jsx)
export default function ChartToolsPage({ onEnquireClick }) {
  return (
    <ChartPage
      crumbs={[{ name: 'Engineering Tools & Charts', url: '/weight-calculator/' }, { name: 'Pipe Schedule Chart', url: '/pipe-schedule-chart/' }]}
      h1="Pipe Schedule & Wall Thickness Dimensions (mm & inches)"
      desc="Outside diameter and wall thickness for Sch 5S, 10S, 40S, 80S, 40, 80, 160 and XXS, NPS 1/2 to 12."
      cta="Request a Pipe Quote"
      guide={PIPE_SCHEDULE_GUIDE}
      onEnquireClick={onEnquireClick}
    />
  );
}
