import { OverallCountChart } from '../components/eda/EdaCharts';
import { EdaFigureFrame } from '../components/eda/EdaFigureFrame';
import { EdaReportLayout } from '../components/eda/EdaReportLayout';
import type { ReportData } from '../types/report';

interface OverallAnalysisPageProps {
  data: ReportData;
}

export function OverallAnalysisPage({ data }: OverallAnalysisPageProps) {
  const { total, placedCount, notPlacedCount, placedPct, notPlacedPct } = data.overall;

  return (
    <EdaReportLayout
      moduleIndex={0}
      pageTitle="A – Placement Distribution"
      subtitle="Number of students placed versus students not placed."
    >
      {/* Actual Notebook Graph immediately below heading */}
      <EdaFigureFrame
        title="Placement Status — Placed vs Not Placed (n = 215)"
        originalImageSrc="/assets/notebook_figures/cell_3_out_1.png"
        originalImageAlt="Original notebook countplot showing 148 Placed and 67 Not Placed students"
      >
        <OverallCountChart
          placedCount={placedCount}
          notPlacedCount={notPlacedCount}
          placedPct={placedPct}
          notPlacedPct={notPlacedPct}
        />
      </EdaFigureFrame>

      {/* Point-wise Interpretation */}
      <section className="space-y-3">
        <h2 className="font-report-heading text-2xl">Interpretation</h2>
        <ul className="space-y-2.5 text-[15.5px] leading-[1.7] text-[#111111]">
          <li className="flex items-baseline gap-3">
            <span className="font-mono font-bold text-[#0B0B0B]">•</span>
            <span>
              <strong>{placedCount} students</strong> out of {total} were placed (
              <strong>{placedPct}%</strong>).
            </span>
          </li>
          <li className="flex items-baseline gap-3">
            <span className="font-mono font-bold text-[#0B0B0B]">•</span>
            <span>
              <strong>{notPlacedCount} students</strong> were not placed (
              <strong>{notPlacedPct}%</strong>).
            </span>
          </li>
          <li className="flex items-baseline gap-3">
            <span className="font-mono font-bold text-[#0B0B0B]">•</span>
            <span>
              Roughly <strong>7 out of every 10 students</strong> received a placement offer, while
              roughly <strong>3 out of 10</strong> remained unplaced.
            </span>
          </li>
          <li className="flex items-baseline gap-3">
            <span className="font-mono font-bold text-[#0B0B0B]">•</span>
            <span>
              Because there are substantial numbers in both groups ({placedCount} placed and{' '}
              {notPlacedCount} unplaced), we can meaningfully compare student traits and scores
              across the next modules.
            </span>
          </li>
        </ul>
      </section>

      {/* Conclusion */}
      <section className="border-t border-neutral-300 pt-6 space-y-2.5">
        <h2 className="font-report-heading text-2xl">Conclusion</h2>
        <p className="text-[15.5px] leading-[1.75] text-[#111111] max-w-4xl">
          Across all {total} validated student records in the dataset, {placedCount} students (
          {placedPct}%) were placed and {notPlacedCount} students ({notPlacedPct}%) were not
          placed. This shows a healthy overall placement rate, while leaving a notable unplaced
          group of {notPlacedCount} candidates—raising the question of which student factors and
          academic marks differ between the two outcomes.
        </p>
      </section>
    </EdaReportLayout>
  );
}
