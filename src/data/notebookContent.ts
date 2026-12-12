export interface AttributeEntry {
  column: string;
  category:
    | 'Identifier'
    | 'Academic Scores (%)'
    | 'Categorical Attributes'
    | 'Placement Status'
    | 'Salary';
  description: string;
  valuesOrRange: string;
}

export interface ExecutionSequenceStep {
  step: string;
  stage: string;
  title: string;
  detail: string;
  methodUsed: string;
}

export interface CleaningStepEntry {
  stepNumber: string;
  title: string;
  operationKind: 'Inspection Only' | 'Text Standardisation' | 'Column Removal & Export';
  whatPerformed: string;
  whyNecessary: string;
  logicBehind: string;
  commandUsed: string;
  outputObtainedText?: string;
  outputType: 'stdout' | 'series' | 'describe' | 'head';
  whatOutputToldUs: string;
  finalResult: string;
}

export interface EdaModuleMeta {
  numeral: '1' | '2' | '3' | '4';
  code: string;
  sectionTag: string;
  title: string;
  subtitle: string;
  route: string;
  summary: string;
  highlightLabel: string;
}

export const EXECUTION_SEQUENCE: ExecutionSequenceStep[] = [
  {
    step: '01',
    stage: 'Setup',
    title: 'Import Data Analysis Libraries',
    detail:
      'Both project notebooks begin by importing pandas for tabular inspection and cleaning, followed by matplotlib.pyplot and seaborn with a clean whitegrid visual theme in the EDA notebook.',
    methodUsed: 'import pandas as pd; import matplotlib.pyplot as plt; import seaborn as sns',
  },
  {
    step: '02',
    stage: 'Ingestion',
    title: 'Load the Original Placement Dataset',
    detail:
      'The raw comma-separated file Placement_Data_Full_Class.csv is read into a pandas DataFrame so every subsequent check operates on a single structured table.',
    methodUsed: 'df = pd.read_csv("Placement_Data_Full_Class.csv")',
  },
  {
    step: '03',
    stage: 'Dimensions',
    title: 'Inspect Row and Column Dimensions',
    detail:
      'Before examining individual values, the total sample size and feature width are printed to confirm that all 215 student entries and 15 attributes loaded cleanly.',
    methodUsed: 'print("Shape:", df.shape)  # Output: (215, 15)',
  },
  {
    step: '04',
    stage: 'Sample Records',
    title: 'Preview Opening Student Records',
    detail:
      'The opening five rows are rendered to verify column alignment, percentage scales, category spellings (such as Mkt&Fin and Comm&Mgmt), and blank salary representation for unplaced candidates.',
    methodUsed: 'df.head()',
  },
  {
    step: '05',
    stage: 'Schema Audit',
    title: 'Inspect All Column Names & Attribute Roles',
    detail:
      'Listing all 15 original column headers distinguishes the sequential identifier (sl_no), five continuous score percentages, seven categorical background attributes, placement outcome (status), and offered compensation (salary).',
    methodUsed: 'df.columns',
  },
  {
    step: '06',
    stage: 'Integrity Checks',
    title: 'Audit Text Categories, Duplicates, Nulls & Numeric Bounds',
    detail:
      'Prior to exploratory plotting, categorical columns are trimmed and inspected for spelling variants, duplicate student profiles are tested without sl_no, missing salaries are mapped against status, and scores are verified within 0–100%.',
    methodUsed: 'str.strip(), unique(), duplicated(), isnull(), between(0, 100), describe()',
  },
  {
    step: '07',
    stage: 'EDA Handoff',
    title: 'Load Cleaned Data & Isolate Placed Graduates for Salary Study',
    detail:
      'In the Exploratory Data Analysis notebook, cleaned_placement_data.csv (215 × 14) is loaded and a dedicated subset (placed_students, n = 148) is filtered so salary distribution and correlation analyses cover only valid compensation records.',
    methodUsed: 'df = pd.read_csv("cleaned_placement_data.csv"); placed_students = df[df["status"] == "Placed"]',
  },
];

export const NOTEBOOK_OBJECTIVE_TEXT = {
  whyExplored:
    'Raw educational datasets frequently suffer from trailing whitespace in categorical text, hidden duplicate student profiles, out-of-range test marks, or ambiguous missing values. Before drawing any conclusions about what differentiates placed graduates from unplaced candidates, an initial structural inspection was necessary to verify exact variable scales, data types, and missing-value mechanics.',
  whatSought:
    'The investigation was designed to answer four connected questions across the 215 student records: (1) What proportion of the cohort secured campus placement overall? (2) How do placement rates vary across demographic, work-experience, specialisation, degree, and school-board groups? (3) Do placed and unplaced students differ meaningfully across prior and MBA academic scores? (4) How are compensation packages distributed among the 148 placed students, and do academic percentages correlate with salary?',
  howGuided:
    'Initial inspection directly prevented two analytical errors: first, verifying that all 67 missing salary values belonged exclusively to "Not Placed" students ensured missing salaries were preserved as empty rather than zero-imputed (which would severely distort mean and median packages); second, identifying sl_no as a row-level ID allowed duplicate detection across student attributes and justified dropping sl_no before exporting the cleaned 215 × 14 file for EDA.',
};

export const ATTRIBUTE_DICTIONARY: AttributeEntry[] = [
  {
    column: 'sl_no',
    category: 'Identifier',
    description:
      'Sequential student record identifier assigned in the raw file; dropped after duplicate checking.',
    valuesOrRange: '1 to 215 (dropped in clean CSV)',
  },
  {
    column: 'ssc_p',
    category: 'Academic Scores (%)',
    description: 'Secondary Education (10th grade) overall percentage.',
    valuesOrRange: '40.89% – 89.40%',
  },
  {
    column: 'hsc_p',
    category: 'Academic Scores (%)',
    description: 'Higher Secondary Education (12th grade) overall percentage.',
    valuesOrRange: '37.00% – 97.70%',
  },
  {
    column: 'degree_p',
    category: 'Academic Scores (%)',
    description: 'Undergraduate degree cumulative percentage.',
    valuesOrRange: '50.00% – 91.00%',
  },
  {
    column: 'etest_p',
    category: 'Academic Scores (%)',
    description: 'Employability aptitude test percentage.',
    valuesOrRange: '50.00% – 98.00%',
  },
  {
    column: 'mba_p',
    category: 'Academic Scores (%)',
    description: 'Master of Business Administration (MBA) overall percentage.',
    valuesOrRange: '51.21% – 77.89%',
  },
  {
    column: 'gender',
    category: 'Categorical Attributes',
    description: 'Recorded gender of the student.',
    valuesOrRange: 'M (139), F (76)',
  },
  {
    column: 'ssc_b',
    category: 'Categorical Attributes',
    description: 'Secondary education examination board.',
    valuesOrRange: 'Central (116), Others (99)',
  },
  {
    column: 'hsc_b',
    category: 'Categorical Attributes',
    description: 'Higher secondary examination board.',
    valuesOrRange: 'Central (84), Others (131)',
  },
  {
    column: 'hsc_s',
    category: 'Categorical Attributes',
    description: 'Higher secondary academic stream.',
    valuesOrRange: 'Commerce (113), Science (91), Arts (11)',
  },
  {
    column: 'degree_t',
    category: 'Categorical Attributes',
    description: 'Undergraduate degree field / discipline.',
    valuesOrRange: 'Comm&Mgmt (145), Sci&Tech (59), Others (11)',
  },
  {
    column: 'workex',
    category: 'Categorical Attributes',
    description: 'Whether the student had prior work experience.',
    valuesOrRange: 'No (141), Yes (74)',
  },
  {
    column: 'specialisation',
    category: 'Categorical Attributes',
    description: 'MBA specialisation track chosen by the student.',
    valuesOrRange: 'Mkt&Fin (120), Mkt&HR (95)',
  },
  {
    column: 'status',
    category: 'Placement Status',
    description: 'Campus placement outcome recorded for the student.',
    valuesOrRange: 'Placed (148), Not Placed (67)',
  },
  {
    column: 'salary',
    category: 'Salary',
    description:
      'Annual compensation package offered (in INR); blank/NaN for unplaced students.',
    valuesOrRange: '₹2,00,000 – ₹9,40,000 (148 non-null)',
  },
];

export const DATA_INTRO_CODE = `import pandas as pd

df = pd.read_csv("Placement_Data_Full_Class.csv")
print("Shape:", df.shape)
print("Columns:", list(df.columns))
df.head()`;

export const DATA_CLEANING_STEPS: CleaningStepEntry[] = [
  {
    stepNumber: '01',
    title: 'Loading the Original Dataset',
    operationKind: 'Inspection Only',
    whatPerformed:
      'Imported pandas and loaded the raw placement CSV file into memory, followed by printing the dataset dimensions and previewing the initial five rows.',
    whyNecessary:
      'Every cleaning workflow must confirm that the source table parsed correctly with the expected row count, headers, and numeric/text column structure before performing validation.',
    logicBehind:
      'Inspecting shape and opening records establishes a clear baseline (215 records × 15 columns) against which all later checks and exports can be reconciled.',
    commandUsed:
      'pd.read_csv("Placement_Data_Full_Class.csv"), df.shape, and df.head()',
    outputType: 'head',
    whatOutputToldUs:
      'The file loaded cleanly with 215 student rows and 15 columns. Academic percentages appeared on a 0–100 scale, categorical strings held human-readable labels, and unplaced students (such as row index 3) displayed NaN in salary.',
    finalResult: 'Baseline DataFrame verified at (215, 15); no records altered or deleted.',
  },
  {
    stepNumber: '02',
    title: 'Standardising Text Columns',
    operationKind: 'Text Standardisation',
    whatPerformed:
      'Selected all non-numeric (text/categorical) columns, stripped leading and trailing whitespace characters across every cell, and printed all unique category values per column.',
    whyNecessary:
      'In CSV files, subtle whitespace differences (for example, "Yes" versus "Yes ") cause pandas groupby and crosstab operations to treat a single category as two separate groups, fragmenting placement percentages.',
    logicBehind:
      'Using select_dtypes(exclude="number") systematically targets all 8 text attributes at once; calling .str.strip() removes hidden padding without changing spelling, and .unique() confirms whether typos or case mismatches exist.',
    commandUsed:
      'df.select_dtypes(exclude="number").columns, df[col].str.strip(), and df[col].unique()',
    outputObtainedText: `gender :         ['M', 'F']
ssc_b :          ['Others', 'Central']
hsc_b :          ['Others', 'Central']
hsc_s :          ['Commerce', 'Science', 'Arts']
degree_t :       ['Sci&Tech', 'Comm&Mgmt', 'Others']
workex :         ['No', 'Yes']
specialisation : ['Mkt&HR', 'Mkt&Fin']
status :         ['Placed', 'Not Placed']`,
    outputType: 'stdout',
    whatOutputToldUs:
      'Every categorical attribute contained clean, consistently spelled distinct labels with zero stray variants or capitalization discrepancies.',
    finalResult:
      'All 8 text columns standardised cleanly via whitespace stripping; zero category labels required manual recoding.',
  },
  {
    stepNumber: '03',
    title: 'Checking Duplicate Records',
    operationKind: 'Inspection Only',
    whatPerformed:
      'Tested the DataFrame for repeated student profiles while excluding the unique serial number identifier sl_no.',
    whyNecessary:
      'Duplicate student records would artificially inflate subgroup sizes, double-count placement rates, and bias summary averages.',
    logicBehind:
      'Because sl_no increments uniquely on every row (1 to 215), running df.duplicated() directly would always return zero even if a student appeared twice. Excluding sl_no via drop(columns="sl_no") compares all 14 substantive student attributes.',
    commandUsed: 'df.drop(columns="sl_no").duplicated().sum()',
    outputObtainedText: 'Duplicate students: 0',
    outputType: 'stdout',
    whatOutputToldUs:
      'Zero rows matched across gender, academic percentages, educational boards, work experience, specialisation, placement status, and salary.',
    finalResult: 'Confirmed 215 distinct student profiles; 0 duplicate rows existed or were removed.',
  },
  {
    stepNumber: '04',
    title: 'Checking Missing Values',
    operationKind: 'Inspection Only',
    whatPerformed:
      'Counted null values across every column using isnull().sum(), then cross-checked missing salaries grouped by placement status.',
    whyNecessary:
      'Missing values must be audited before analysis to determine whether data was lost erroneously or reflects structural logic (such as unplaced candidates not having an offered salary).',
    logicBehind:
      'Simply finding 67 missing entries in salary is not enough; grouping by status verifies whether every missing entry belongs exclusively to "Not Placed" students and whether every "Placed" student has a valid salary.',
    commandUsed:
      'df.isnull().sum() and df.groupby("status")["salary"].apply(lambda x: x.isnull().sum())',
    outputObtainedText: `Missing values per column:
sl_no              0
gender             0
... (13 columns)   0
salary            67
dtype: int64

Missing salary by placement status:
status
Not Placed    67
Placed         0
Name: salary, dtype: int64`,
    outputType: 'series',
    whatOutputToldUs:
      'Salary is the sole column containing missing values (67 total). Every single missing salary belongs to a "Not Placed" student, and zero "Placed" students lack salary figures.',
    finalResult:
      'Missing salary entries were intentionally left blank (NaN) rather than filled with zero, because imputing 0 would invent non-existent salary records and distort compensation averages.',
  },
  {
    stepNumber: '05',
    title: 'Validating Numerical Columns and Values',
    operationKind: 'Inspection Only',
    whatPerformed:
      'Checked that all five academic percentage columns lie strictly within 0 to 100, verified that no salary is zero or negative, and inspected full descriptive quantiles via .describe().',
    whyNecessary:
      'Typographical errors (such as a 670% score or negative compensation) invalidate summary means, boxplots, and correlation coefficients.',
    logicBehind:
      'Boolean range assertions (.between(0, 100).all() and salary <= 0) deterministically screen invalid bounds, while .describe() exposes spread, quartiles, and upper extremes for domain plausibility review.',
    commandUsed:
      'df[col].between(0, 100).all(), (df["salary"] <= 0).sum(), and df[percentage_cols + ["salary"]].describe()',
    outputType: 'describe',
    whatOutputToldUs:
      'All five score columns passed the 0–100 range check (True) and zero salaries were <= 0. Summary statistics highlighted a maximum salary of ₹9,40,000 compared with a median of ₹2,65,000; because an unusually high campus package is plausible rather than an entry error, it was retained.',
    finalResult:
      'All numerical entries validated as genuine and within domain limits; no outliers were clipped or discarded.',
  },
  {
    stepNumber: '06',
    title: 'Removing Unnecessary Column (sl_no)',
    operationKind: 'Column Removal & Export',
    whatPerformed:
      'Removed the sequential sl_no identifier column from the cleaned DataFrame.',
    whyNecessary:
      'sl_no is merely a CSV row index with no analytical relationship to placement outcomes or compensation, and retaining it risks accidental inclusion in summary tables or numeric operations.',
    logicBehind:
      'After sl_no served its purpose during initial audit and duplicate verification, df.drop(columns="sl_no") isolates the 14 meaningful analytical variables.',
    commandUsed: 'df = df.drop(columns="sl_no")',
    outputObtainedText: 'Column sl_no removed (15 columns → 14 columns).',
    outputType: 'stdout',
    whatOutputToldUs:
      'Only substantive student attributes, placement status, and salary remain in the analytical dataset.',
    finalResult: 'Reduced schema cleanly from 15 columns to 14 analytical features.',
  },
  {
    stepNumber: '07',
    title: 'Saving the Cleaned Dataset',
    operationKind: 'Column Removal & Export',
    whatPerformed:
      'Exported the verified DataFrame to a dedicated CSV file named cleaned_placement_data.csv with row indices suppressed (index=False).',
    whyNecessary:
      'Separating raw ingestion/cleaning from exploratory analysis creates a reproducible pipeline and guarantees that the EDA notebook never reads an unintended extra index column.',
    logicBehind:
      'Setting index=False ensures the exported CSV starts directly with gender rather than creating an "Unnamed: 0" index artifact.',
    commandUsed: 'df.to_csv("cleaned_placement_data.csv", index=False)',
    outputObtainedText: 'Written to cleaned_placement_data.csv (index omitted).',
    outputType: 'stdout',
    whatOutputToldUs:
      'A clean, self-contained file is persisted on disk for downstream exploratory scripts and JSON exports.',
    finalResult: 'Cleaned CSV generated without modifying or overwriting the original raw CSV.',
  },
  {
    stepNumber: '08',
    title: 'Performing Post-Save Data Validation',
    operationKind: 'Inspection Only',
    whatPerformed:
      'Re-loaded cleaned_placement_data.csv into a verification DataFrame and checked its dimensions against the expected post-cleaning schema.',
    whyNecessary:
      'Confirming the saved file directly from disk verifies that writing succeeded cleanly and that row count and column count match expectations.',
    logicBehind:
      'Reading back the persisted file immediately after saving catches truncation, encoding errors, or stray index columns before EDA begins.',
    commandUsed: 'check = pd.read_csv("cleaned_placement_data.csv"); print("Saved file shape:", check.shape)',
    outputObtainedText: 'Saved file shape: (215, 14)',
    outputType: 'stdout',
    whatOutputToldUs:
      'The re-loaded CSV contains exactly 215 student rows and 14 columns—confirming zero dropped student records and proper removal of sl_no.',
    finalResult: 'Data pipeline validated cleanly; cleaned_placement_data.csv certified ready for Exploratory Data Analysis.',
  },
];

export const EDA_OBJECTIVES: string[] = [
  'Analyse the overall placement rate across all 215 students.',
  'Examine placement patterns across student categories and school backgrounds.',
  'Compare academic performance scores between placed and unplaced students.',
  'Study salary distribution across the 148 placed graduates.',
  'Identify linear relationships between academic scores and offered salaries.',
  'Synthesise evidence-based insights while distinguishing association from causation.',
];

export const EDA_TOOLS: string[] = [
  'Python',
  'Pandas',
  'NumPy',
  'Matplotlib',
  'Seaborn',
  'Jupyter Notebook',
];

export const EDA_MODULES: EdaModuleMeta[] = [
  {
    numeral: '1',
    code: 'SECTION A',
    sectionTag: 'OVERALL PLACEMENT',
    title: 'Overall Placements',
    subtitle: 'Cohort-wide Placed vs Not Placed split across 215 students',
    route: '/eda/overall',
    summary: '148 students placed (68.84%) vs 67 unplaced (31.16%).',
    highlightLabel: '68.84% Placed',
  },
  {
    numeral: '2',
    code: 'SECTION B',
    sectionTag: 'STUDENT GROUPS',
    title: 'Placement Across Groups',
    subtitle: 'Subsections B1 (student traits) & B2 (educational boards/streams)',
    route: '/eda/groups',
    summary: 'Workex (+26.92 pp) & Mkt&Fin (+23.38 pp) show widest disparities.',
    highlightLabel: '7 Group Factors',
  },
  {
    numeral: '3',
    code: 'SECTION C',
    sectionTag: 'ACADEMIC SCORES',
    title: 'Academic Performance',
    subtitle: 'Tukey boxplots & standardised mean gaps across 5 academic stages',
    route: '/eda/academics',
    summary: 'SSC (1.31 SD), HSC (1.06 SD) & degree (1.03 SD) lead score separation.',
    highlightLabel: '5 Score Stages',
  },
  {
    numeral: '4',
    code: 'SECTION D',
    sectionTag: 'SALARY ANALYSIS',
    title: 'Salary Analysis',
    subtitle: '12-bin distribution, verified group medians & 6×6 correlation heatmap',
    route: '/eda/salary',
    summary: 'Right-skewed packages (median ₹2,65,000; weak score r <= 0.18).',
    highlightLabel: '₹2,65,000 Median',
  },
];

export const NOTEBOOK_CONCLUSIONS = {
  findings: [
    'Approximately 69% of students were placed (148 of 215, or 68.84%).',
    'Earlier academic scores (SSC, HSC, degree) differ clearly between placed and unplaced students; MBA and employability test scores differ much less.',
    'Students with prior work experience (86.49% vs 59.57%) and those in Marketing & Finance (79.17% vs 55.79%) achieved substantially higher placement rates.',
    'Offered salaries are right-skewed, with a median of ₹2,65,000 and a mean of ₹2,88,655 across the 148 placed students.',
    'School examination boards (Central vs Others) show minimal difference in placement rates at both 10th and 12th grade levels.',
    'Among placed graduates, academic percentages show only weak linear correlation with salary (|r| <= 0.18).',
  ],
  limitation:
    'These results describe associations observed across 215 student records and do not prove that any single factor causes placement or a higher salary.',
};
