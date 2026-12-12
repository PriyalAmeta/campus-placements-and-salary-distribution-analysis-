import { GroupRateBarChart } from '../components/eda/EdaCharts';
import { EdaFigureFrame } from '../components/eda/EdaFigureFrame';
import { EdaReportLayout } from '../components/eda/EdaReportLayout';
import type { GroupPlacementItem, ReportData } from '../types/report';

interface GroupsAnalysisPageProps {
  data: ReportData;
}

const LEFT_NAV_ITEMS = [
  { id: 'gender', label: 'Placement Rate by Gender' },
  { id: 'workex', label: 'Placement Rate by Prior Work Experience' },
  { id: 'specialisation', label: 'Placement Rate by MBA Specialization' },
  { id: 'degree-type', label: 'Placement Rate by Undergraduate Degree Type' },
  { id: 'tenth-board', label: 'Placement Rate by 10th Standard Board' },
  { id: 'twelfth-board', label: 'Placement Rate by 12th Standard Board' },
  { id: 'twelfth-stream', label: 'Placement Rate by 12th Standard Stream' },
];

interface GroupTopic {
  id: string;
  title: string;
  chartTitle: string;
  items: GroupPlacementItem[];
  originalImageSrc: string;
  originalImageAlt: string;
  findings: string[];
}

export function GroupsAnalysisPage({ data }: GroupsAnalysisPageProps) {
  const gender = data.placementByGroup.gender.items;
  const workex = data.placementByGroup.workex.items;
  const spec = data.placementByGroup.specialisation.items;
  const degree = data.placementByGroup.degree_t.items;
  const sscB = data.placementByGroup.ssc_b.items;
  const hscB = data.placementByGroup.hsc_b.items;
  const hscS = data.placementByGroup.hsc_s.items;

  const topics: GroupTopic[] = [
    {
      id: 'gender',
      title: '1. Placement Rate by Gender',
      chartTitle: 'Placement Rate by Gender',
      items: gender,
      originalImageSrc: '/assets/notebook_figures/cell_6_out_1.png',
      originalImageAlt: 'Original notebook Placement Rate by Gender bar chart',
      findings: [
        'Female (F): 48 of 76 students were placed (63.16%).',
        'Male (M): 100 of 139 students were placed (71.94%).',
        'Male students had an 8.78 percentage-point higher placement rate in this batch, though this comparison alone does not explain the cause.',
      ],
    },
    {
      id: 'workex',
      title: '2. Placement Rate by Prior Work Experience',
      chartTitle: 'Placement Rate by Work Experience',
      items: workex,
      originalImageSrc: '/assets/notebook_figures/cell_6_out_1.png',
      originalImageAlt: 'Original notebook Placement Rate by Work Experience bar chart',
      findings: [
        'With Work Experience (Yes): 64 of 74 students were placed (86.49%).',
        'Without Work Experience (No): 84 of 141 students were placed (59.57%).',
        'There is a gap of 26.92 percentage points—the largest difference seen among any student group in the dataset.',
      ],
    },
    {
      id: 'specialisation',
      title: '3. Placement Rate by MBA Specialization',
      chartTitle: 'Placement Rate by MBA Specialisation',
      items: spec,
      originalImageSrc: '/assets/notebook_figures/cell_6_out_1.png',
      originalImageAlt: 'Original notebook Placement Rate by MBA Specialisation bar chart',
      findings: [
        'Mkt&Fin (Marketing & Finance): 95 of 120 students were placed (79.17%).',
        'Mkt&HR (Marketing & HR): 53 of 95 students were placed (55.79%).',
        'Students in Mkt&Fin recorded a 23.38 percentage-point higher placement rate than students in Mkt&HR.',
      ],
    },
    {
      id: 'degree-type',
      title: '4. Placement Rate by Undergraduate Degree Type',
      chartTitle: 'Placement Rate by Degree Type',
      items: degree,
      originalImageSrc: '/assets/notebook_figures/cell_6_out_1.png',
      originalImageAlt: 'Original notebook Placement Rate by Degree Type bar chart',
      findings: [
        'Comm&Mgmt: 102 of 145 students were placed (70.34%).',
        'Sci&Tech: 41 of 59 students were placed (69.49%).',
        'Others: 5 of 11 students were placed (45.45%). Because only 11 students belong to Others, this lower percentage is uncertain.',
        'Overall, the two main degree backgrounds (Comm&Mgmt and Sci&Tech) have nearly identical placement rates.',
      ],
    },
    {
      id: 'tenth-board',
      title: '5. Placement Rate by 10th Standard Board',
      chartTitle: 'Placement Rate by 10th Board',
      items: sscB,
      originalImageSrc: '/assets/notebook_figures/cell_9_out_1.png',
      originalImageAlt: 'Original notebook Placement Rate by 10th Board bar chart',
      findings: [
        'Central Board: 78 of 116 students were placed (67.24%).',
        'Others Board: 70 of 99 students were placed (70.71%).',
        'The two boards differ by only 3.47 percentage points, showing that 10th board makes very little difference to placement rates.',
      ],
    },
    {
      id: 'twelfth-board',
      title: '6. Placement Rate by 12th Standard Board',
      chartTitle: 'Placement Rate by 12th Board',
      items: hscB,
      originalImageSrc: '/assets/notebook_figures/cell_9_out_1.png',
      originalImageAlt: 'Original notebook Placement Rate by 12th Board bar chart',
      findings: [
        'Central Board: 57 of 84 students were placed (67.86%).',
        'Others Board: 91 of 131 students were placed (69.47%).',
        'Only 1.61 percentage points separate the two boards, confirming 12th board affiliation shows virtually no difference.',
      ],
    },
    {
      id: 'twelfth-stream',
      title: '7. Placement Rate by 12th Standard Stream',
      chartTitle: 'Placement Rate by 12th Stream',
      items: hscS,
      originalImageSrc: '/assets/notebook_figures/cell_9_out_1.png',
      originalImageAlt: 'Original notebook Placement Rate by 12th Stream bar chart',
      findings: [
        'Commerce: 79 of 113 students were placed (69.91%).',
        'Science: 63 of 91 students were placed (69.23%).',
        'Arts: 6 of 11 students were placed (54.55%). Because only 11 students studied Arts, this lower result is uncertain.',
        'Commerce and Science students achieved practically the same placement rates.',
      ],
    },
  ];

  return (
    <EdaReportLayout
      moduleIndex={1}
      pageTitle="B – Placement Across Student Groups"
      subtitle="Placement rates compared across seven student and educational attributes."
      leftNavItems={LEFT_NAV_ITEMS}
    >
      <div className="divide-y divide-neutral-300">
        {topics.map((topic) => (
          <section
            key={topic.id}
            id={topic.id}
            className="py-10 first:pt-0 last:pb-0 space-y-6 scroll-mt-32 lg:scroll-mt-24"
          >
            <h2 className="font-report-heading text-2xl sm:text-3xl text-[#0B0B0B]">
              {topic.title}
            </h2>

            <EdaFigureFrame
              title={topic.chartTitle}
              originalImageSrc={topic.originalImageSrc}
              originalImageAlt={topic.originalImageAlt}
            >
              <GroupRateBarChart title={topic.chartTitle} items={topic.items} />
            </EdaFigureFrame>

            <div className="space-y-2.5">
              <h3 className="text-sm font-bold uppercase tracking-[0.1em] text-[#0B0B0B]">
                Conclusion / Key Findings
              </h3>
              <ul className="space-y-2 text-[15.5px] leading-[1.7] text-[#111111]">
                {topic.findings.map((finding) => (
                  <li key={finding} className="flex items-baseline gap-3">
                    <span className="font-mono font-bold text-[#0B0B0B]">•</span>
                    <span>{finding}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </EdaReportLayout>
  );
}
