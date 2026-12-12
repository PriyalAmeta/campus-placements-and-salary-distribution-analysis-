import {
  CorrelationHeatmapChart,
  GroupSalaryBarChart,
  SalaryHistogramChart,
} from '../components/eda/EdaCharts';
import { EdaFigureFrame } from '../components/eda/EdaFigureFrame';
import { EdaReportLayout } from '../components/eda/EdaReportLayout';
import type { ReportData } from '../types/report';

interface SalaryAnalysisPageProps {
  data: ReportData;
}

const LEFT_NAV_ITEMS = [
  { id: 'salary-distribution', label: 'Salary Distribution' },
  { id: 'median-salary-groups', label: 'Median Salary by Groups' },
  { id: 'scores-salary-correlation', label: 'Academic Scores & Salary (Heatmap)' },
];

export function SalaryAnalysisPage({ data }: SalaryAnalysisPageProps) {
  const { describe, histogram, groups, correlationMatrix } = data.salaryAnalysis;

  const groupKeys: Array<'gender' | 'workex' | 'specialisation' | 'degree_t'> = [
    'gender',
    'workex',
    'specialisation',
    'degree_t',
  ];

  return (
    <EdaReportLayout
      moduleIndex={3}
      pageTitle="D – Salary Analysis"
      subtitle="Salary distribution, group medians, and score correlations across the 148 placed students."
      leftNavItems={LEFT_NAV_ITEMS}
    >
      {/* 1. Salary Distribution */}
      <section id="salary-distribution" className="space-y-6 scroll-mt-32 lg:scroll-mt-24">
        <h2 className="font-report-heading text-2xl sm:text-3xl text-[#0B0B0B]">
          1. Salary Distribution (Placed Students Only, n = 148)
        </h2>

        <EdaFigureFrame
          title="Salary Distribution (12-Bin Histogram in Lakhs INR)"
          originalImageSrc="/assets/notebook_figures/cell_18_out_1.png"
          originalImageAlt="Original notebook 12-bin salary distribution histogram"
        >
          <div className="space-y-5">
            <SalaryHistogramChart
              histogram={histogram}
              meanLakh={describe.meanLakh}
              medianLakh={describe.medianLakh}
            />

            <div className="border border-[#0B0B0B]/35 bg-white overflow-x-auto">
              <table className="w-full text-right border-collapse font-mono text-[15px] font-semibold tabular-nums text-[#0B0B0B]">
                <thead>
                  <tr className="bg-[#EFECE6] border-b-2 border-[#0B0B0B]/30 text-[#0B0B0B]">
                    <th className="px-4 py-3 text-left font-extrabold">count</th>
                    <th className="px-4 py-3 font-extrabold">mean</th>
                    <th className="px-4 py-3 font-extrabold">std</th>
                    <th className="px-4 py-3 font-extrabold">min</th>
                    <th className="px-4 py-3 font-extrabold">25%</th>
                    <th className="px-4 py-3 font-extrabold">50% (median)</th>
                    <th className="px-4 py-3 font-extrabold">75%</th>
                    <th className="px-4 py-3 font-extrabold">max</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="px-4 py-3 text-left font-extrabold text-[#0B0B0B]">
                      {describe.count}
                    </td>
                    <td className="px-4 py-3 font-extrabold">{describe.meanLakh.toFixed(2)}L</td>
                    <td className="px-4 py-3">{describe.stdLakh.toFixed(2)}L</td>
                    <td className="px-4 py-3">{describe.minLakh.toFixed(2)}L</td>
                    <td className="px-4 py-3">{describe.q1Lakh.toFixed(2)}L</td>
                    <td className="px-4 py-3 font-extrabold bg-[#E2FF00]/40">
                      {describe.medianLakh.toFixed(2)}L
                    </td>
                    <td className="px-4 py-3">{describe.q3Lakh.toFixed(2)}L</td>
                    <td className="px-4 py-3">{describe.maxLakh.toFixed(2)}L</td>
                  </tr>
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
                Salaries are clearly <strong>right-skewed</strong>: most offers lie between{' '}
                <strong>₹2,40,000 (25%)</strong> and <strong>₹3,00,000 (75%)</strong>, while a
                handful of high offers reach up to <strong>₹9,40,000 (9.40 Lakhs)</strong>.
              </span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                Because those rare high packages pull the average up, the <strong>mean</strong> (
                <strong>₹2,88,655 / 2.89L</strong>) is higher than the <strong>median</strong> (
                <strong>₹2,65,000 / 2.65L</strong>). The median gives a fairer picture of what a
                typical placed student earns.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* 2. Median Salary Comparison Across Student Groups */}
      <section
        id="median-salary-groups"
        className="pt-10 border-t border-neutral-300 space-y-6 scroll-mt-32 lg:scroll-mt-24"
      >
        <h2 className="font-report-heading text-2xl sm:text-3xl text-[#0B0B0B]">
          2. Median Salary by Student Groups
        </h2>

        <EdaFigureFrame
          title="Median Salary by Gender, Work Experience, MBA Specialisation & Degree Type"
          originalImageSrc="/assets/notebook_figures/cell_20_out_1.png"
          originalImageAlt="Original notebook 2x2 median salary bar charts"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {groupKeys.map((key) => (
              <GroupSalaryBarChart
                key={key}
                title={`Median Salary by ${groups[key].label}`}
                items={groups[key].items}
              />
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
                <strong>Gender:</strong> Male placed students earned a median of{' '}
                <strong>₹2,70,000</strong> (n = 100, mean ₹2,98,910) compared to{' '}
                <strong>₹2,50,000</strong> (n = 48, mean ₹2,67,292) for female placed students.
              </span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                <strong>Work Experience:</strong> Placed students with work experience earned a
                median of <strong>₹2,67,500</strong> (n = 64, mean ₹3,03,266) compared to{' '}
                <strong>₹2,62,000</strong> (n = 84, mean ₹2,77,524) for those without experience—a
                much smaller difference than the gap in placement rates.
              </span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                <strong>MBA Specialisation:</strong> Mkt&amp;Fin graduates earned a median of{' '}
                <strong>₹2,70,000</strong> (n = 95, mean ₹2,98,853) versus{' '}
                <strong>₹2,55,000</strong> (n = 53, mean ₹2,70,377) for Mkt&amp;HR.
              </span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                <strong>Degree Type:</strong> Sci&amp;Tech graduates recorded the highest median at{' '}
                <strong>₹2,75,000</strong> (n = 41, mean ₹3,14,610), followed by Comm&amp;Mgmt at{' '}
                <strong>₹2,60,000</strong> (n = 102, mean ₹2,78,627), and Others at{' '}
                <strong>₹2,52,000</strong> (small sample n = 5, mean ₹2,80,400).
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* 3. Academic Scores and Salary (Correlation Heatmap) */}
      <section
        id="scores-salary-correlation"
        className="pt-10 border-t border-neutral-300 space-y-6 scroll-mt-32 lg:scroll-mt-24"
      >
        <h2 className="font-report-heading text-2xl sm:text-3xl text-[#0B0B0B]">
          3. Academic Scores and Salary (Correlation Heatmap)
        </h2>

        <EdaFigureFrame
          title="Scores vs Salary — Pearson Correlation Matrix (Placed Students, n = 148)"
          originalImageSrc="/assets/notebook_figures/cell_23_out_0.png"
          originalImageAlt="Original notebook 6x6 correlation heatmap of academic scores vs salary"
        >
          <CorrelationHeatmapChart matrix={correlationMatrix} />
        </EdaFigureFrame>

        <div className="space-y-2.5">
          <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[#0B0B0B]">
            Conclusion
          </h3>
          <ul className="space-y-2 text-[15.5px] leading-[1.7] text-[#111111]">
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                Correlation measures how closely two numbers move together on a scale from{' '}
                <strong>−1 to +1</strong>. Values close to <strong>0</strong> mean there is very
                little straight-line link between two variables.
              </span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                All five academic scores show only weak correlations with salary among placed
                students: Employability Test (<strong>0.18</strong>), MBA (<strong>0.18</strong>),
                12th HSC (<strong>0.08</strong>), 10th SSC (<strong>0.04</strong>), and Degree (
                <strong>−0.02</strong>).
              </span>
            </li>
            <li className="flex items-baseline gap-3">
              <span className="font-mono font-bold text-[#0B0B0B]">•</span>
              <span>
                Earlier school and college scores differ clearly between placed and unplaced students
                (Module C), yet once a student is placed, higher marks do not strongly track with a
                higher salary—and correlation never proves causation.
              </span>
            </li>
          </ul>
        </div>
      </section>
    </EdaReportLayout>
  );
}
