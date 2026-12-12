# Campus Placements and Salary Distribution Analysis

An exploratory data analysis project that studies campus placement outcomes, academic performance, student characteristics, and salary distribution using a real-world placement dataset.

The project combines **Python, NumPy, Pandas, Matplotlib, Seaborn, Jupyter Notebook, React, TypeScript, and Vite** to create a complete data analysis workflow and an interactive visual report.

---

## Project Overview

The objective of this project is to understand patterns in campus placement data by exploring:

- Overall placement and non-placement rates.
- Placement outcomes across different student groups.
- Academic performance at different educational stages.
- The relationship between academic scores and placement status.
- Salary distribution among placed students.
- Differences in salary across available student categories.
- Relationships and correlations between numerical variables.

The project follows a structured workflow, starting with understanding the raw dataset, proceeding through data cleaning, and then performing exploratory data analysis (EDA).

An interactive React-based website presents the analysis, visualisations, and key findings in a report-style format.

## Dataset Information

**Dataset:** `Placement_Data_Full_Class.csv`

The dataset contains information about MBA students and their campus placement outcomes.

| Property | Details |
|---|---|
| Original records | 215 students |
| Original columns | 15 |
| Cleaned columns | 14 |
| Placed students | 148 |
| Not placed students | 67 |
| Placement rate | 68.84% |
| Non-placement rate | 31.16% |

### Important Features

| Column | Description |
|---|---|
| gender | Gender category |
| ssc_p | Secondary education percentage |
| ssc_b | Secondary education board |
| hsc_p | Higher secondary percentage |
| hsc_b | Higher secondary board |
| hsc_s | Higher secondary stream |
| degree_p | Undergraduate degree percentage |
| degree_t | Undergraduate degree type |
| workex | Previous work experience |
| etest_p | Employability test percentage |
| specialisation | MBA specialisation |
| mba_p | MBA percentage |
| status | Placement status |
| salary | Salary offered to placed students |

The original dataset also contains `sl_no`, which was removed during cleaning because it is an identifier rather than an analytical feature.

## Project Workflow

### 1. Data Understanding

Notebook: `01_Data_Understanding.ipynb`

The initial stage focuses on understanding the structure and characteristics of the dataset.

Activities include:
- Loading the original CSV dataset.
- Inspecting rows, columns, and data types.
- Understanding numerical and categorical variables.
- Examining descriptive statistics.
- Identifying missing values.
- Exploring unique values and category distributions.
- Understanding the placement status and salary fields.

### 2. Data Cleaning

Notebook: `02_Data_Cleaning final.ipynb`

The second stage prepares the dataset for analysis.

Activities include:
- Removing the unnecessary `sl_no` identifier.
- Checking for duplicate records.
- Examining missing values.
- Understanding missing salary entries.
- Checking the cleaned dataset's structure and data types.
- Exporting the cleaned dataset.

**Important data-handling decision:**

The 67 missing salary values correspond to students who were not placed. These values are not replaced with zero because an unplaced student does not have an offered salary recorded in this dataset.

The cleaned dataset is saved as:

`data/cleaned_placement_data.csv`

### 3. Exploratory Data Analysis (EDA)

Notebook: `03_Exploratory_Data_Analysis final.ipynb`

The third stage explores patterns and relationships within the cleaned dataset.

#### A. Placement Analysis
- Overall placement distribution.
- Placement percentage.
- Placement comparisons across gender.
- Placement comparisons based on work experience.

#### B. Academic Performance Analysis
- Secondary education (SSC) performance.
- Higher secondary (HSC) performance.
- Undergraduate degree performance.
- Employability test performance.
- MBA performance.
- Comparisons of average academic scores between placed and not-placed students.

#### C. Student Group Analysis
- Placement patterns across available categorical groups.
- Comparisons involving degree type and specialisation.
- Exploration of group-level differences.

#### D. Salary Distribution Analysis
- Salary distribution among placed students.
- Descriptive salary statistics.
- Salary comparisons across available categories.
- Distribution visualisations and outlier exploration.

#### E. Correlation Analysis
- Examination of relationships between numerical variables.
- Pearson correlation analysis.
- A correlation matrix to explore linear associations.

Visualisations are used throughout the analysis to make patterns easier to interpret.

---

## Key Findings

### Overall Placement Outcome

Out of 215 students:

- **148 students (68.84%)** were placed.
- **67 students (31.16%)** were not placed.

The dataset therefore shows a higher proportion of placed students.

### Placement Across Gender

| Gender | Placed | Not Placed |
|---|---:|---:|
| Female | 63.16% | 36.84% |
| Male | 71.94% | 28.06% |

These percentages represent placement outcomes within each gender group, rather than the gender composition of the entire dataset.

### Salary Observations

Salary analysis is performed only on students with recorded placement salaries.

- Number of recorded salaries: 148
- Mean salary: approximately ₹2.89 lakh
- Median salary: ₹2.65 lakh

The median is also considered because it is less affected by extreme salary values than the mean.

### Academic Performance

Academic scores are compared across placement status to examine how performance differs between placed and not-placed students.

The analysis considers multiple educational stages rather than relying on a single academic indicator.

*These findings are descriptive observations from the available sample, not evidence that any individual factor directly causes placement or higher salary.*

---

## Interactive Website

The project also includes a React and TypeScript website that presents the analysis through an interactive report interface.

The website includes:

- Project introduction and dataset overview.
- Data cleaning documentation.
- Overall placement analysis.
- Academic performance analysis.
- Student group analysis.
- Salary distribution analysis.
- Charts, figures, and visual explanations.

The website source code is included in this repository. It can be run locally.

---

## Repository Structure

```text
campus-placements-and-salary-distribution-analysis/
│
├── data/
│   ├── Placement_Data_Full_Class.csv
│   └── cleaned_placement_data.csv
│
├── notebooks/
│   ├── 01_Data_Understanding.ipynb
│   ├── 02_Data_Cleaning final.ipynb
│   ├── 03_Exploratory_Data_Analysis final.ipynb
│   └── export_data.py
│
├── public/
│   ├── assets/
│   │   ├── aistudio/
│   │   ├── notebook_figures/
│   │   └── university_building_corrected.png
│   └── data/
│       └── report_data.json
│
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── types/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Technologies Used

### Data Analysis
- Python
- NumPy
- Pandas
- Matplotlib
- Seaborn
- Jupyter Notebook

### Frontend Development
- React
- TypeScript
- Vite
- Tailwind CSS
- Recharts
- Lucide React
- Motion

### Version Control
- Git
- GitHub

---

## Running the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/PriyalAmeta/campus-placements-and-salary-distribution-analysis-.git
```

### 2. Navigate to the project directory

```bash
cd campus-placements-and-salary-distribution-analysis
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

`http://localhost:3000`

### 5. Build for production

```bash
npm run build
```

## Running the Jupyter Notebooks

Install the required Python libraries if they are not already installed:

```bash
pip install numpy pandas matplotlib seaborn jupyter
```

Start Jupyter from the notebooks directory:

```bash
cd notebooks
jupyter lab
```

Open the notebooks in the following order:

1. `01_Data_Understanding.ipynb`
2. `02_Data_Cleaning final.ipynb`
3. `03_Exploratory_Data_Analysis final.ipynb`

The notebooks use the CSV files stored in the repository's `data/` directory.

### Regenerating Website Analysis Data

From the repository root, run:

```bash
python3 notebooks/export_data.py
```

This regenerates `public/data/report_data.json`, which supplies structured analysis data to the website.

---

## Limitations

This project has several limitations that should be considered when interpreting its findings:

1. **Limited sample size:** The analysis is based on 215 student records and may not represent all institutions or student populations.
2. **Dataset context:** The dataset represents MBA placement information and should not be interpreted as a direct representation of every engineering or university placement process.
3. **No causal conclusions:** Relationships between academic performance, student characteristics, and placement outcomes indicate associations, not causation.
4. **Salary availability:** Salary information is available only for placed students. Therefore, salary comparisons do not include unplaced students.
5. **Limited variables:** The dataset does not provide company names, recruitment processes, academic years, or other external factors that could influence placement outcomes.
6. **Generalisation:** Findings should be interpreted within the context of the available dataset rather than treated as universal placement trends.

## Project Objective

The goal is not simply to generate charts, but to follow a complete data analysis process:

**Understand → Clean → Explore → Visualise → Interpret**

This project demonstrates the application of Python-based data analysis techniques and the presentation of analytical findings through an interactive web interface.

