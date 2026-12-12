interface CleaningOperation {
  step: string;
  title: string;
  explanation: string;
  command: string;
  result: string;
}

const CLEANING_STEPS: CleaningOperation[] = [
  {
    step: '1',
    title: 'Standardizing Text Columns',
    explanation:
      'Extra spaces around text values (such as "Yes" vs "Yes ") can make identical categories count as separate groups. All 8 non-numeric columns (gender, ssc_b, hsc_b, hsc_s, degree_t, workex, specialisation, status) were stripped of extra whitespace and checked for unique values. Every column already contained clean, consistently spelled categories.',
    command: `for col in df.select_dtypes(exclude="number").columns:\n    df[col] = df[col].str.strip()\n    print(col, ":", df[col].unique())`,
    result: `gender: ['M', 'F'] | ssc_b: ['Others', 'Central'] | hsc_b: ['Others', 'Central'] | hsc_s: ['Commerce', 'Science', 'Arts'] | degree_t: ['Sci&Tech', 'Comm&Mgmt', 'Others'] | workex: ['No', 'Yes'] | specialisation: ['Mkt&HR', 'Mkt&Fin'] | status: ['Placed', 'Not Placed']`,
  },
  {
    step: '2',
    title: 'Checking Duplicate Records',
    explanation:
      'Duplicate rows would count the same student more than once and skew percentages. Duplicates were checked across all columns except sl_no (which is unique in every row). Zero duplicate student records were found, so no rows were removed.',
    command: `print("Duplicate students:", df.drop(columns="sl_no").duplicated().sum())`,
    result: `Duplicate students: 0`,
  },
  {
    step: '3',
    title: 'Checking Missing Values',
    explanation:
      'Missing values were counted across all columns and grouped by placement status to see why they occurred. Only the salary column contained missing entries (67), and all 67 belonged strictly to Not Placed students (0 placed students had missing salaries). These 67 entries were kept empty rather than filled with 0 so no false salaries were introduced.',
    command: `df.isnull().sum()\ndf.groupby("status")["salary"].apply(lambda x: x.isnull().sum())`,
    result: `salary: 67 missing (Not Placed: 67, Placed: 0; all other 14 columns: 0)`,
  },
  {
    step: '4',
    title: 'Validating Numerical Columns and Values',
    explanation:
      'All five percentage columns (ssc_p, hsc_p, degree_p, etest_p, mba_p) were checked to verify values lay between 0 and 100, and salaries were checked for zero or negative values alongside summary statistics. All percentages passed the 0–100 check and no salaries were <= 0. The highest salary (₹9,40,000) is far above the median (₹2,65,000) but realistic, so it was kept.',
    command: `df[col].between(0, 100).all()  # checked for ssc_p, hsc_p, degree_p, etest_p, mba_p\n(df["salary"] <= 0).sum()\ndf[percentage_cols + ["salary"]].describe()`,
    result: `All 5 percentage columns within 0-100: True | Salaries <= 0: 0 | Salary (n=148): min ₹2,00,000, median ₹2,65,000, max ₹9,40,000`,
  },
  {
    step: '5',
    title: 'Removing Unnecessary Columns',
    explanation:
      'The sequential sl_no column only numbers rows from 1 to 215 and does not represent student performance or background, so it was removed. No other columns or student rows were dropped.',
    command: `df = df.drop(columns="sl_no")`,
    result: `sl_no removed — dataset now contains 14 columns across all 215 rows.`,
  },
  {
    step: '6',
    title: 'Saving the Cleaned Dataset',
    explanation:
      'The cleaned DataFrame was exported without row index numbers to cleaned_placement_data.csv in the project folder, then reloaded directly to confirm the exported file matched expectations.',
    command: `df.to_csv("cleaned_placement_data.csv", index=False)\ncheck = pd.read_csv("cleaned_placement_data.csv")\nprint("Saved file shape:", check.shape)`,
    result: `Saved file shape: (215, 14)`,
  },
];

export function DataCleaning() {
  return (
    <section
      id="data-cleaning"
      className="w-full bg-[#FAF9F6] border-b border-neutral-300 scroll-mt-14"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 space-y-10">
        {/* Main Section Heading */}
        <header className="border-b-2 border-[#0B0B0B] pb-5 space-y-2">
          <h2 className="font-report-heading text-4xl sm:text-5xl lg:text-6xl leading-[1.04]">
            SECTION 2 – DATA CLEANING AND VALIDATION
          </h2>
          <p className="font-mono text-xs font-bold text-[#262626]">
            Notebook: 02_Data_Cleaning final.ipynb
          </p>
        </header>

        {/* Short 2-line Intro */}
        <p className="text-[16px] leading-[1.7] text-[#111111] max-w-4xl">
          Data cleaning and validation were carried out on <code className="font-mono text-sm font-bold">Placement_Data_Full_Class.csv</code> to keep text categories consistent, check for duplicate or invalid values, verify why salaries were missing, and prepare a clean dataset for analysis.
        </p>

        {/* Clean 6-Step Chronological Workflow (Step -> Explanation -> Command -> Result) */}
        <div className="divide-y divide-neutral-300 border-t border-neutral-300">
          {CLEANING_STEPS.map((item) => (
            <div key={item.step} className="py-8 space-y-3.5">
              <h3 className="font-report-heading text-2xl text-[#0B0B0B]">
                {item.step}. {item.title}
              </h3>

              <p className="text-[15.5px] leading-[1.7] text-[#1A1A1A] max-w-4xl">
                {item.explanation}
              </p>

              <div className="bg-[#0F1115] text-[#F3F4F6] p-4 font-mono text-[13px] leading-relaxed overflow-x-auto">
                <pre>{item.command}</pre>
              </div>

              <p className="font-mono text-[13px] font-semibold text-[#0B0B0B] bg-white border border-neutral-300 px-4 py-2.5 leading-relaxed">
                <span className="uppercase tracking-[0.08em] text-[#333333] mr-2">Result:</span>
                {item.result}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
