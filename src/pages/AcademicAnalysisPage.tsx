import { StandardisedGapChart, TukeyBoxPlotCard } from '../components/eda/EdaCharts';
import { EdaFigureFrame } from '../components/eda/EdaFigureFrame';
import { EdaReportLayout } from '../components/eda/EdaReportLayout';
import type { ReportData } from '../types/report';

interface AcademicAnalysisPageProps {
  data: ReportData;
}

const LEFT_NAV_ITEMS = [
  { id: 'score-boxplots', label: 'Academic Score Boxplots' },
  { id: 'comparing-gaps', label: 'Mean Gaps & Standard Deviation' },
];

export function AcademicAnalysisPage({ data }: AcademicAnalysisPageProps) {
  const scores = data.academicScores;

  return (
    <EdaReportLayout
      moduleIndex={2}
      pageTitle="C – Academic Performance"
      subtitle="Comparing academic scores between Placed (n = 148) and Not Placed (n = 67) students."
      leftNavItems={LEFT_NAV_ITEMS}
    >
      {/* Subtopic 1: Academic Score Boxplots */}
      <section id="score-boxplots" className="space-y-6 scroll-mt-32 lg:scroll-mt-24">
        <h2 className="font-report-heading text-2xl sm:text-3xl text-[#0B0B0B]">
          1. Score Distributions Across Five Academic Stages (Boxplots)
        </h2>

        <EdaFigureFrame
          title="10th (SSC), 12th (HSC), Degree, Employability Test & MBA Scores"
          originalImageSrc="/assets/notebook_figures/cell_12_out_0.png"
          originalImageAlt="Original notebook 2x3 boxplots comparing Placed and Not Placed scores"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {scores.map((s) => (
              <TukeyBoxPlotCard key={s.column} score={s} />
            ))}
          </div>
        </EdaFigureFrame>

        <div className="space-y-2.5">
          <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[#0B0B0B]">
            Conclusion
          </h3>
          <ul className="space-y-2 text-[15.5px] leading-[1.7] text-[#111111]">
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                <strong>10th (SSC), 12th (HSC), and Degree:</strong> Placed students sit clearly
                higher across the middle 50% box than unplaced students (medians: SSC{' '}
                <strong>72.50% vs 56.50%</strong>, HSC <strong>68.00% vs 60.45%</strong>, Degree{' '}
                <strong>68.00% vs 61.00%</strong>).
              </span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                <strong>Employability Test and MBA:</strong> Both placed and unplaced students
                overlap strongly (medians: Employability Test <strong>72.00% vs 67.00%</strong>,
                MBA <strong>62.24% vs 60.69%</strong>).
              </span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                Overall, earlier school and undergraduate marks show the clearest visual separation
                between placed and unplaced students.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Subtopic 2: Comparing the Gaps Fairly (Mean Gaps & Standard Deviation) */}
      <section
        id="comparing-gaps"
        className="pt-10 border-t border-neutral-300 space-y-6 scroll-mt-32 lg:scroll-mt-24"
      >
        <h2 className="font-report-heading text-2xl sm:text-3xl text-[#0B0B0B]">
          2. Comparing the Gaps Fairly (Mean Gaps &amp; Standardised Gap)
        </h2>

        <EdaFigureFrame
          title="Standardised Gap: Placed vs Not Placed"
          originalImageSrc="/assets/notebook_figures/cell_15_out_0.png"
          originalImageAlt="Original notebook horizontal barplot of standardised score gaps"
        >
          <div className="space-y-5">
            <StandardisedGapChart scores={scores} />

            <div className="border border-[#0B0B0B]/35 bg-white overflow-x-auto">
              <table className="w-full text-right border-collapse font-mono text-[15px] font-semibold tabular-nums text-[#0B0B0B]">
                <thead>
                  <tr className="bg-[#EFECE6] border-b-2 border-[#0B0B0B]/30 text-[#0B0B0B]">
                    <th className="px-4 py-3 text-left font-extrabold">Score</th>
                    <th className="px-4 py-3 font-extrabold">placed_mean</th>
                    <th className="px-4 py-3 font-extrabold">not_placed_mean</th>
                    <th className="px-4 py-3 font-extrabold">gap</th>
                    <th className="px-4 py-3 font-extrabold">std_dev</th>
                    <th className="px-4 py-3 font-extrabold">standardised_gap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-300">
                  {scores.map((s) => (
                    <tr key={s.column}>
                      <td className="px-4 py-3 text-left font-extrabold text-[#0B0B0B]">
                        {s.column} ({s.label})
                      </td>
                      <td className="px-4 py-3 text-[#0B0B0B]">{s.placedMean.toFixed(2)}</td>
                      <td className="px-4 py-3 text-[#0B0B0B]">{s.notPlacedMean.toFixed(2)}</td>
                      <td className="px-4 py-3 text-[#0B0B0B]">{s.gap.toFixed(2)}</td>
                      <td className="px-4 py-3 text-[#0B0B0B]">{s.stdDev.toFixed(2)}</td>
                      <td className="px-4 py-3 font-extrabold text-[#0B0B0B]">
                        {s.standardisedGap.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </EdaFigureFrame>

        <div className="space-y-2.5">
          <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[#0B0B0B]">
            Conclusion
          </h3>
          <ul className="space-y-2 text-[15.5px] leading-[1.7] text-[#111111]">
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                Because each exam has a different spread (for example, Employability Test varies
                widely with <strong>std_dev = 13.28</strong> while MBA varies less with{' '}
                <strong>std_dev = 5.83</strong>), dividing each raw gap by its standard deviation
                makes all five scores fairly comparable.
              </span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                <strong>Placed students scored higher on average in all five measures</strong>: SSC
                (+14.18 points, <strong>1.31 SD</strong>), HSC (+11.53 points,{' '}
                <strong>1.06 SD</strong>), and Degree (+7.61 points, <strong>1.03 SD</strong>) all
                show large gaps above one standard deviation.
              </span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                By contrast, the standardised gap is small for the Employability Test (+3.65 points,{' '}
                <strong>0.27 SD</strong>) and very small for MBA (+0.97 points,{' '}
                <strong>0.17 SD</strong>).
              </span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                These differences show strong associations between earlier academic marks and
                placement status, though they do not prove that past grades directly caused
                placement outcomes.
              </span>
            </li>
          </ul>
        </div>
      </section>
    </EdaReportLayout>
  );
}
