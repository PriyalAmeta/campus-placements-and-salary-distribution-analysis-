import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { ReportData } from '../types/report';

interface EdaOverviewProps {
  data: ReportData;
}

const KEY_FINDINGS = [
  {
    number: '01',
    heading: 'Overall Cohort Placement Rate',
    detail:
      'Out of 215 validated students, 148 were placed (68.84%) and 67 were not placed (31.16%), showing roughly 7 in 10 graduates secured campus offers.',
  },
  {
    number: '02',
    heading: 'Strongest Categorical Factors: Work Experience and MBA Specialisation',
    detail:
      'Students with prior work experience had an 86.49% placement rate versus 59.57% without experience (+26.92 percentage points), and Marketing & Finance (Mkt&Fin) students achieved 79.17% placement versus 55.79% for Mkt&HR (+23.38 percentage points).',
  },
  {
    number: '03',
    heading: 'Minimal Influence of School Examination Boards',
    detail:
      'Central and Others examination boards showed nearly identical placement rates in both 10th grade (67.24% vs 70.71%) and 12th grade (67.86% vs 69.47%).',
  },
  {
    number: '04',
    heading: 'Prior Academic Scores Separate Placed and Unplaced Students Most',
    detail:
      'Standardised score gaps between placed and unplaced cohorts were large for earlier grades—10th SSC (1.31 SD), 12th HSC (1.06 SD), and Degree (1.03 SD)—whereas Employability Test (0.27 SD) and MBA percentage (0.17 SD) differed very little.',
  },
  {
    number: '05',
    heading: 'Right-Skewed Salary Distribution Around ₹2,65,000',
    detail:
      'Among the 148 placed graduates, salaries ranged from ₹2,00,000 to ₹9,40,000; rare top packages raised the mean to ₹2,88,655, making the median of ₹2,65,000 the clearest typical benchmark.',
  },
  {
    number: '06',
    heading: 'Weak Correlation Between Academic Marks and Offered Salary',
    detail:
      'All five academic score percentages displayed weak linear correlations with salary among placed students (Employability Test 0.18, MBA 0.18, 12th HSC 0.08, 10th SSC 0.04, Degree −0.02). These observed patterns indicate associations across 215 students and do not establish causation.',
  },
];

export function EdaOverview({ data }: EdaOverviewProps) {
  const navigate = useNavigate();

  const modules = [
    {
      numeral: '1',
      tag: 'MODULE A',
      title: 'A – Placement Distribution',
      summary: `${data.overall.placedCount} placed (${data.overall.placedPct}%) vs ${data.overall.notPlacedCount} not placed (${data.overall.notPlacedPct}%).`,
      route: '/eda/overall',
    },
    {
      numeral: '2',
      tag: 'MODULE B',
      title: 'B – Placement Across Student Groups',
      summary: '7 student & school background comparisons.',
      route: '/eda/groups',
    },
    {
      numeral: '3',
      tag: 'MODULE C',
      title: 'C – Academic Performance',
      summary: '5 score boxplots & standardised mean gaps.',
      route: '/eda/academics',
    },
    {
      numeral: '4',
      tag: 'MODULE D',
      title: 'D – Salary Analysis',
      summary: `Median ₹${data.salaryAnalysis.describe.median.toLocaleString('en-IN')}, group medians & correlations.`,
      route: '/eda/salary',
    },
  ];

  const handleOpenModule = (route: string) => {
    sessionStorage.setItem('edaReturnScrollY', String(window.scrollY));
    navigate(route);
  };

  return (
    <section id="eda-overview" className="w-full bg-[#FFFFFF] scroll-mt-14">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-10 space-y-6">
        <header className="border-b-2 border-[#0B0B0B] pb-5 space-y-2">
          <h2 className="font-report-heading text-4xl sm:text-5xl lg:text-6xl leading-[1.04]">
            SECTION 3 – EXPLORATORY DATA ANALYSIS
          </h2>
          <p className="text-[15.5px] font-bold text-[#0B0B0B]">
            Select any analysis below to explore its visualizations and findings.
          </p>
        </header>

        <p className="text-[16px] leading-[1.75] text-[#111111] max-w-4xl">
          <strong>EDA stands for Exploratory Data Analysis.</strong> It uses simple graphs,
          comparisons, and numerical summaries to help us see clear patterns in the data. In this
          project, EDA is used to examine overall student placement outcomes, differences across
          student groups, academic marks, and salary distribution.
        </p>
      </div>

      {/* Four cleanly distinguishable EDA modules (no extra hover animation bloat) */}
      <div className="w-full border-y-2 border-[#0B0B0B] bg-white">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#0B0B0B]">
          {modules.map((mod) => (
            <button
              key={mod.title}
              type="button"
              onClick={() => handleOpenModule(mod.route)}
              className="group text-left px-6 sm:px-7 py-10 flex flex-col justify-between min-h-[380px] bg-white hover:bg-[#111111] hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B0B0B]"
            >
              <div className="w-full">
                <span
                  aria-hidden="true"
                  className="block font-sans font-normal text-[120px] sm:text-[140px] leading-[0.85] tracking-[-0.06em] text-[#0B0B0B] group-hover:text-white select-none mb-6"
                >
                  {mod.numeral}
                </span>

                <span className="inline-flex items-center px-3 py-0.5 rounded-full border-2 border-[#0B0B0B] group-hover:border-white text-[11px] font-bold uppercase tracking-[0.1em] text-[#0B0B0B] group-hover:text-white">
                  {mod.tag}
                </span>
              </div>

              <div className="mt-8 w-full flex items-end justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="font-report-heading text-xl sm:text-2xl leading-snug text-[#0B0B0B] group-hover:text-[#E2FF00]">
                    {mod.title}
                  </h3>
                  <p className="text-[14px] font-semibold text-[#111111] group-hover:text-neutral-200 tabular-nums">
                    {mod.summary}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-[#0B0B0B] text-white group-hover:bg-[#E2FF00] group-hover:text-[#0B0B0B] flex items-center justify-center shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Symmetrical, properly aligned numbered Overall Key Findings */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16 space-y-6">
        <h3 className="font-report-heading text-2xl sm:text-3xl border-b-2 border-[#0B0B0B] pb-3">
          Overall Key Findings
        </h3>

        <ol className="divide-y divide-neutral-300 border-b border-neutral-300">
          {KEY_FINDINGS.map((item) => (
            <li
              key={item.number}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
            >
              <div className="md:col-span-5 flex items-baseline gap-3">
                <span className="font-mono text-xs font-extrabold px-2 py-0.5 bg-[#E2FF00] text-[#0B0B0B] border border-[#0B0B0B] shrink-0 tabular-nums">
                  {item.number}
                </span>
                <p className="text-[16px] font-extrabold text-[#0B0B0B] leading-snug">
                  {item.heading}
                </p>
              </div>
              <p className="md:col-span-7 text-[15.5px] font-medium leading-[1.7] text-[#111111]">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
