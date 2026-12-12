import type { ReportData } from '../types/report';

interface DataIntroductionProps {
  data: ReportData;
}

const NOTEBOOK_SEQUENCE = [
  {
    number: '01',
    name: '01_Data_Understanding.ipynb',
    purpose: 'Explore the raw dataset structure and check completeness before cleaning.',
    operations:
      'Imported Python libraries, loaded Placement_Data_Full_Class.csv, viewed sample rows (df.head), confirmed dimensions (215 rows × 15 columns), checked column data types and missing salary counts (67 unplaced students), and ran an initial duplicate check (0). Passes structural findings to Notebook 02.',
  },
  {
    number: '02',
    name: '02_Data_Cleaning final.ipynb',
    purpose: 'Standardise text, verify data quality, and save a clean dataset for analysis.',
    operations:
      'Stripped whitespace in all 8 text columns, re-checked duplicates ignoring sl_no, verified missing salaries belonged strictly to Not Placed students (kept empty), validated 0–100 score ranges and positive salaries, dropped sl_no, and exported cleaned_placement_data.csv (215 × 14) for Notebook 03.',
  },
  {
    number: '03',
    name: '03_Exploratory_Data_Analysis final.ipynb',
    purpose: 'Analyse placement outcomes, student groups, scores, and salary patterns.',
    operations:
      'Loaded cleaned_placement_data.csv to calculate overall placement rates (68.84%), compare seven demographic and school groups, evaluate score gaps using boxplots and standard deviations, and study salary distribution and correlations across placed graduates (n = 148).',
  },
];

const SIMPLE_ATTRIBUTE_DICTIONARY = [
  {
    name: 'sl_no',
    info: 'Student row number in the raw file.',
    meaning: 'Sequential ID from 1 to 215 (removed in the cleaned dataset).',
  },
  {
    name: 'gender',
    info: 'Gender of the student.',
    meaning: '"M" for Male (139 students), "F" for Female (76 students).',
  },
  {
    name: 'ssc_p',
    info: '10th standard (Secondary) score.',
    meaning: 'Overall percentage marks (40.89% to 89.40%).',
  },
  {
    name: 'ssc_b',
    info: '10th standard education board.',
    meaning: '"Central" (116 students) or "Others" (99 students).',
  },
  {
    name: 'hsc_p',
    info: '12th standard (Higher Secondary) score.',
    meaning: 'Overall percentage marks (37.00% to 97.70%).',
  },
  {
    name: 'hsc_b',
    info: '12th standard education board.',
    meaning: '"Central" (84 students) or "Others" (131 students).',
  },
  {
    name: 'hsc_s',
    info: '12th standard academic stream.',
    meaning: '"Commerce" (113), "Science" (91), or "Arts" (11).',
  },
  {
    name: 'degree_p',
    info: 'Undergraduate degree percentage.',
    meaning: 'Overall college percentage (50.00% to 91.00%).',
  },
  {
    name: 'degree_t',
    info: 'Undergraduate degree discipline.',
    meaning: '"Comm&Mgmt" (145), "Sci&Tech" (59), or "Others" (11).',
  },
  {
    name: 'workex',
    info: 'Prior work experience before MBA.',
    meaning: '"Yes" (74 students) or "No" (141 students).',
  },
  {
    name: 'etest_p',
    info: 'Employability test score.',
    meaning: 'Aptitude test percentage (50.00% to 98.00%).',
  },
  {
    name: 'specialisation',
    info: 'MBA specialisation track.',
    meaning: '"Mkt&Fin" (Marketing & Finance: 120) or "Mkt&HR" (Marketing & HR: 95).',
  },
  {
    name: 'mba_p',
    info: 'MBA percentage score.',
    meaning: 'Overall postgraduate MBA marks (51.21% to 77.89%).',
  },
  {
    name: 'status',
    info: 'Final campus placement outcome.',
    meaning: '"Placed" (148 students) or "Not Placed" (67 students).',
  },
  {
    name: 'salary',
    info: 'Annual salary package offered (in INR).',
    meaning: '₹2,00,000 to ₹9,40,000 for placed students; left empty for unplaced students.',
  },
];

export function DataIntroduction({ data }: DataIntroductionProps) {
  const previewRows = data.meta.rawHead.slice(0, 4);

  return (
    <section
      id="data-intro"
      className="w-full bg-[#FFFFFF] border-b border-neutral-300 scroll-mt-14"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 space-y-14">
        {/* Prominent Main Section Heading */}
        <header className="border-b-2 border-[#0B0B0B] pb-5">
          <h2 className="font-report-heading text-4xl sm:text-5xl lg:text-6xl leading-[1.04]">
            SECTION 1 – DATA INTRODUCTION
          </h2>
        </header>

        {/* Equal-Height Two-Column Blocks: A (Jupyter Notebook Sequence) & B (About the Dataset) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Block A: Jupyter Notebook Sequence */}
          <div className="border border-[#0B0B0B]/30 bg-[#FAF9F6] p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="font-report-heading text-2xl border-b border-neutral-300 pb-3">
                Jupyter Notebook Sequence
              </h3>

              <ol className="space-y-6">
                {NOTEBOOK_SEQUENCE.map((nb) => (
                  <li
                    key={nb.number}
                    className="space-y-1.5 border-b border-neutral-300 last:border-b-0 pb-5 last:pb-0"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 bg-[#E2FF00] text-[#0B0B0B] border border-[#0B0B0B]">
                        {nb.number}
                      </span>
                      <p className="font-mono text-sm font-bold text-[#0B0B0B]">{nb.name}</p>
                    </div>
                    <p className="text-[15px] font-medium text-[#0B0B0B]">
                      <strong className="font-bold">Purpose:</strong> {nb.purpose}
                    </p>
                    <p className="text-[15px] leading-relaxed text-[#111111]">
                      <strong className="font-bold">Workflow &amp; Connection:</strong>{' '}
                      {nb.operations}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Block B: About the Dataset */}
          <div className="border border-[#0B0B0B]/30 bg-[#FAF9F6] p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h3 className="font-report-heading text-2xl border-b border-neutral-300 pb-3">
                About the Dataset
              </h3>

              <p className="text-[15.5px] leading-[1.7] text-[#0B0B0B]">
                The dataset is <strong>Campus Placement Data</strong> obtained from{' '}
                <strong>Kaggle</strong> (<em>&ldquo;{data.meta.sourceTitle}&rdquo;</em>, uploaded by{' '}
                <strong>Ben Roshan</strong>; exact campus unspecified in the source). It captures
                student academic percentages, school boards, work experience, MBA specialisation,
                placement status, and salary offers.
              </p>

              <div className="text-[15px] space-y-2 text-[#0B0B0B]">
                <p>
                  <strong>Dimensions (df.shape):</strong>{' '}
                  <span className="font-mono font-bold tabular-nums">
                    {data.meta.rawShape[0]} rows × {data.meta.rawShape[1]} columns
                  </span>{' '}
                  in the original dataset.
                </p>
                <p className="leading-relaxed">
                  <strong>Original Columns:</strong>{' '}
                  <span className="font-mono text-[13.5px] font-semibold text-[#0B0B0B]">
                    {data.meta.rawColumns.join(', ')}
                  </span>
                </p>
              </div>
            </div>

            {/* Clean readable Excel-like Preview Table */}
            <div className="space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#0B0B0B]">
                Sample Records from Original CSV (Placement_Data_Full_Class.csv)
              </p>
              <div className="border border-[#0B0B0B]/35 bg-white overflow-x-auto">
                <table className="w-full text-left border-collapse font-mono text-[13px] font-semibold tabular-nums text-[#0B0B0B]">
                  <thead>
                    <tr className="bg-[#EFECE6] border-b-2 border-[#0B0B0B]/30 text-[#0B0B0B]">
                      {[
                        'sl_no',
                        'gender',
                        'ssc_p',
                        'hsc_p',
                        'degree_p',
                        'workex',
                        'mba_p',
                        'status',
                        'salary',
                      ].map((col) => (
                        <th key={col} className="px-3 py-2.5 font-extrabold whitespace-nowrap">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-300">
                    {previewRows.map((row) => (
                      <tr key={row.sl_no}>
                        <td className="px-3 py-2.5">{row.sl_no}</td>
                        <td className="px-3 py-2.5">{row.gender}</td>
                        <td className="px-3 py-2.5">{row.ssc_p}</td>
                        <td className="px-3 py-2.5">{row.hsc_p}</td>
                        <td className="px-3 py-2.5">{row.degree_p}</td>
                        <td className="px-3 py-2.5">{row.workex}</td>
                        <td className="px-3 py-2.5">{row.mba_p}</td>
                        <td className="px-3 py-2.5 font-bold">{row.status}</td>
                        <td className="px-3 py-2.5">
                          {row.salary ? row.salary : <span className="italic">empty</span>}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Full-Width Attribute Dictionary with high-contrast readable table */}
        <div className="space-y-4">
          <h3 className="font-report-heading text-2xl">Attribute Dictionary</h3>
          <div className="border border-[#0B0B0B]/35 bg-white overflow-x-auto">
            <table className="w-full text-left border-collapse text-[15.5px] text-[#0B0B0B]">
              <thead>
                <tr className="bg-[#EFECE6] border-b-2 border-[#0B0B0B]/30 text-[#0B0B0B]">
                  <th className="px-5 py-3.5 font-extrabold w-44">Column Name</th>
                  <th className="px-5 py-3.5 font-extrabold">Information Represented</th>
                  <th className="px-5 py-3.5 font-extrabold">Meaning of Values</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-300 font-medium">
                {SIMPLE_ATTRIBUTE_DICTIONARY.map((attr) => (
                  <tr key={attr.name}>
                    <td className="px-5 py-3 font-mono font-bold text-[#0B0B0B] whitespace-nowrap">
                      {attr.name}
                    </td>
                    <td className="px-5 py-3 font-semibold text-[#0B0B0B]">{attr.info}</td>
                    <td className="px-5 py-3 text-[#111111] tabular-nums">{attr.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
