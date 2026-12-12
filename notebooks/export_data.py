"""
Export verified analytical datasets and precomputed summaries from the
Campus Placement project notebooks & CSVs into public/data/report_data.json.

Run from project root:
    python3 notebooks/export_data.py
"""

import csv
import json
import math
import os
import statistics
from typing import Any, Dict, List


RAW_CSV = "public/assets/aistudio/Placement_Data_Full_Class_f4f6ad9e.csv"
CLEAN_CSV = "public/assets/aistudio/cleaned_placement_data_4c65ec0b.csv"
OUT_JSON = "public/data/report_data.json"


def quantile(sorted_vals: List[float], q: float) -> float:
    """Linear interpolation quantile matching pandas/numpy default."""
    if not sorted_vals:
        return 0.0
    n = len(sorted_vals)
    pos = q * (n - 1)
    lo = int(math.floor(pos))
    hi = int(math.ceil(pos))
    frac = pos - lo
    return sorted_vals[lo] + (sorted_vals[hi] - sorted_vals[lo]) * frac


def tukey_boxplot(sorted_vals: List[float]) -> Dict[str, Any]:
    """Compute exact 5-number summary plus Tukey 1.5*IQR whiskers & outliers matching seaborn."""
    q1 = quantile(sorted_vals, 0.25)
    med = statistics.median(sorted_vals)
    q3 = quantile(sorted_vals, 0.75)
    iqr = q3 - q1
    lo_fence = q1 - 1.5 * iqr
    hi_fence = q3 + 1.5 * iqr
    inliers = [v for v in sorted_vals if lo_fence <= v <= hi_fence]
    outliers = [round(v, 2) for v in sorted_vals if v < lo_fence or v > hi_fence]
    whisker_low = min(inliers) if inliers else min(sorted_vals)
    whisker_high = max(inliers) if inliers else max(sorted_vals)
    return {
        "min": round(min(sorted_vals), 2),
        "whiskerLow": round(whisker_low, 2),
        "q1": round(q1, 2),
        "median": round(med, 2),
        "q3": round(q3, 2),
        "whiskerHigh": round(whisker_high, 2),
        "max": round(max(sorted_vals), 2),
        "mean": round(statistics.mean(sorted_vals), 2),
        "outliers": outliers,
    }


def sample_std(vals: List[float]) -> float:
    return statistics.stdev(vals)


def pearson_r(xs: List[float], ys: List[float]) -> float:
    mx = statistics.mean(xs)
    my = statistics.mean(ys)
    num = sum((x - mx) * (y - my) for x, y in zip(xs, ys))
    den = math.sqrt(sum((x - mx) ** 2 for x in xs) * sum((y - my) ** 2 for y in ys))
    return num / den if den else 0.0


def main() -> None:
    with open(RAW_CSV, newline="", encoding="utf-8") as f:
        raw_rows = list(csv.DictReader(f))
    with open(CLEAN_CSV, newline="", encoding="utf-8") as f:
        clean_rows = list(csv.DictReader(f))

    raw_columns = list(raw_rows[0].keys())
    clean_columns = list(clean_rows[0].keys())

    records: List[Dict[str, Any]] = []
    for r in clean_rows:
        records.append({
            "gender": r["gender"],
            "ssc_p": float(r["ssc_p"]),
            "ssc_b": r["ssc_b"],
            "hsc_p": float(r["hsc_p"]),
            "hsc_b": r["hsc_b"],
            "hsc_s": r["hsc_s"],
            "degree_p": float(r["degree_p"]),
            "degree_t": r["degree_t"],
            "workex": r["workex"],
            "etest_p": float(r["etest_p"]),
            "specialisation": r["specialisation"],
            "mba_p": float(r["mba_p"]),
            "status": r["status"],
            "salary": float(r["salary"]) if r["salary"] not in ("", "NaN", "nan", None) else None,
        })

    placed = [r for r in records if r["status"] == "Placed"]
    not_placed = [r for r in records if r["status"] == "Not Placed"]

    overall = {
        "total": len(records),
        "placedCount": len(placed),
        "notPlacedCount": len(not_placed),
        "placedPct": round(len(placed) / len(records) * 100, 2),
        "notPlacedPct": round(len(not_placed) / len(records) * 100, 2),
    }

    group_specs = [
        ("gender", "Gender"),
        ("workex", "Work Experience"),
        ("specialisation", "MBA Specialisation"),
        ("degree_t", "Degree Type"),
        ("ssc_b", "10th Board"),
        ("hsc_b", "12th Board"),
        ("hsc_s", "12th Stream"),
    ]
    placement_by_group: Dict[str, Any] = {}
    for col, label in group_specs:
        buckets: Dict[str, List[Dict[str, Any]]] = {}
        for r in records:
            buckets.setdefault(str(r[col]), []).append(r)
        items = []
        for k in sorted(buckets.keys()):
            rows_k = buckets[k]
            pl_k = sum(1 for x in rows_k if x["status"] == "Placed")
            items.append({
                "category": k,
                "students": len(rows_k),
                "placed": pl_k,
                "notPlaced": len(rows_k) - pl_k,
                "placedPct": round(pl_k / len(rows_k) * 100, 2),
                "smallSample": len(rows_k) <= 15,
            })
        placement_by_group[col] = {"label": label, "items": items}

    score_cols = [
        ("ssc_p", "10th (SSC)"),
        ("hsc_p", "12th (HSC)"),
        ("degree_p", "Degree"),
        ("etest_p", "Employability Test"),
        ("mba_p", "MBA"),
    ]
    academic_scores = []
    for col, label in score_cols:
        all_vals = [float(r[col]) for r in records]
        p_vals = sorted(float(r[col]) for r in placed)
        n_vals = sorted(float(r[col]) for r in not_placed)
        p_mean = statistics.mean(p_vals)
        n_mean = statistics.mean(n_vals)
        sd = sample_std(all_vals)
        gap = p_mean - n_mean
        std_gap = gap / sd
        academic_scores.append({
            "column": col,
            "label": label,
            "placedMean": round(p_mean, 2),
            "notPlacedMean": round(n_mean, 2),
            "gap": round(gap, 2),
            "stdDev": round(sd, 2),
            "standardisedGap": round(std_gap, 2),
            "placedBox": tukey_boxplot(p_vals),
            "notPlacedBox": tukey_boxplot(n_vals),
        })
    academic_scores_sorted = sorted(academic_scores, key=lambda x: x["standardisedGap"], reverse=True)

    salaries = sorted(float(r["salary"]) for r in placed if r["salary"] is not None)
    salaries_lakh = [s / 100000.0 for s in salaries]

    min_l = min(salaries_lakh)
    max_l = max(salaries_lakh)
    bins = 12
    step = (max_l - min_l) / bins
    hist = []
    for b in range(bins):
        lo = min_l + b * step
        hi = min_l + (b + 1) * step
        if b < bins - 1:
            cnt = sum(1 for v in salaries_lakh if lo <= v < hi)
        else:
            cnt = sum(1 for v in salaries_lakh if lo <= v <= hi)
        hist.append({
            "binLabel": f"{lo:.2f}–{hi:.2f}L",
            "fromLakh": round(lo, 2),
            "toLakh": round(hi, 2),
            "count": cnt,
        })

    salary_groups: Dict[str, Any] = {}
    for col, label in [("gender", "Gender"), ("workex", "Work Experience"), ("specialisation", "MBA Specialisation"), ("degree_t", "Degree Type")]:
        buckets_s: Dict[str, List[float]] = {}
        for r in placed:
            if r["salary"] is not None:
                buckets_s.setdefault(str(r[col]), []).append(float(r["salary"]))
        items_s = []
        for k in sorted(buckets_s.keys()):
            vals = sorted(buckets_s[k])
            items_s.append({
                "category": k,
                "count": len(vals),
                "mean": round(statistics.mean(vals)),
                "median": round(statistics.median(vals)),
                "meanLakh": round(statistics.mean(vals) / 100000.0, 2),
                "medianLakh": round(statistics.median(vals) / 100000.0, 2),
            })
        salary_groups[col] = {"label": label, "items": items_s}

    corr_cols = ["ssc_p", "hsc_p", "degree_p", "etest_p", "mba_p", "salary"]
    corr_matrix = []
    for r_col in corr_cols:
        row_dict: Dict[str, Any] = {"variable": r_col}
        xs = [float(p[r_col]) for p in placed]
        for c_col in corr_cols:
            ys = [float(p[c_col]) for p in placed]
            row_dict[c_col] = round(pearson_r(xs, ys), 2)
        corr_matrix.append(row_dict)

    describe_cols = ["ssc_p", "hsc_p", "degree_p", "etest_p", "mba_p", "salary"]
    describe_summary = {}
    for col in describe_cols:
        vals = sorted(float(r[col]) for r in records if r[col] is not None)
        describe_summary[col] = {
            "count": len(vals),
            "mean": round(statistics.mean(vals), 2),
            "std": round(sample_std(vals), 2),
            "min": round(min(vals), 2),
            "p25": round(quantile(vals, 0.25), 2),
            "p50": round(statistics.median(vals), 2),
            "p75": round(quantile(vals, 0.75), 2),
            "max": round(max(vals), 2),
        }

    payload = {
        "meta": {
            "title": "Campus Placements and Salary Distribution Analysis",
            "sourceTitle": "Factors Affecting Campus Placement",
            "sourcePlatform": "Kaggle (publicly available dataset contributed by Ben Roshan)",
            "institutionNote": "The specific university or campus is unspecified in the public source dataset.",
            "rawShape": [len(raw_rows), len(raw_columns)],
            "cleanShape": [len(clean_rows), len(clean_columns)],
            "rawColumns": raw_columns,
            "cleanColumns": clean_columns,
            "rawHead": raw_rows[:5],
            "cleanHead": records[:5],
        },
        "overall": overall,
        "placementByGroup": placement_by_group,
        "academicScores": academic_scores_sorted,
        "salaryAnalysis": {
            "describe": {
                "count": len(salaries),
                "mean": round(statistics.mean(salaries)),
                "meanLakh": round(statistics.mean(salaries_lakh), 2),
                "stdLakh": round(sample_std(salaries_lakh), 2),
                "minLakh": round(min(salaries_lakh), 2),
                "q1Lakh": round(quantile(salaries_lakh, 0.25), 2),
                "median": round(statistics.median(salaries)),
                "medianLakh": round(statistics.median(salaries_lakh), 2),
                "q3Lakh": round(quantile(salaries_lakh, 0.75), 2),
                "max": round(max(salaries)),
                "maxLakh": round(max(salaries_lakh), 2),
            },
            "histogram": hist,
            "groups": salary_groups,
            "correlationMatrix": corr_matrix,
        },
        "describeSummary": describe_summary,
    }

    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    with open(OUT_JSON, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2)
    print(f"Exported verified analytical payload with Tukey boxplots to {OUT_JSON}")


if __name__ == "__main__":
    main()
