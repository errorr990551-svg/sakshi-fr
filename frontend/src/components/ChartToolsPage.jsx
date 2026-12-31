import ChartPage from './ChartPage';
import { PIPE_SCHEDULE_GUIDE, PIPE_SCHEDULE_CRUMBS } from '../data/chartGuides';

// /pipe-schedule-chart/ (the flange charts are in FlangeChartPage.jsx and FlangeDimensionPage.jsx)
export default function ChartToolsPage({ onEnquireClick }) {
  return (
    <ChartPage
      crumbs={PIPE_SCHEDULE_CRUMBS}
      h1="Pipe Schedule Chart: OD, Wall Thickness and Bore in mm"
      desc="Pipe sizes NPS 1/2 to 12 (DN 15 to 300) in Sch 5S to 80S, Sch 40 to 160, STD, XS and XXS. The outside diameter is the same in every schedule. Only the wall and the bore change."
      cta="Request a Pipe Quote"
      guide={PIPE_SCHEDULE_GUIDE}
      onEnquireClick={onEnquireClick}
    />
  );
}
