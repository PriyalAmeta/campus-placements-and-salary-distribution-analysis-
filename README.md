# Campus Placements and Salary Distribution Analysis

Interactive academic project portfolio and exploratory data analysis report presenting the workflow, findings, and verified visualisations from:

- `02_Data_Cleaning final.ipynb`
- `03_Exploratory_Data_Analysis final.ipynb`
- `Placement_Data_Full_Class.csv` (215 rows × 15 columns)
- `cleaned_placement_data.csv` (215 rows × 14 columns)

## Updating Data from the Notebooks

Whenever the CSVs or notebooks are updated, regenerate the frontend data bundle cleanly:

```bash
python3 notebooks/export_data.py
```

This updates `public/data/report_data.json` with verified counts, percentages, Tukey 1.5×IQR boxplot summaries, standardised performance gaps, 12-bin salary distributions, group median salaries, and the 6×6 Pearson correlation matrix.

## Development & Build

```bash
npm install
npm run build
```
