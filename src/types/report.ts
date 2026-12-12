export interface GroupPlacementItem {
  category: string;
  students: number;
  placed: number;
  notPlaced: number;
  placedPct: number;
  smallSample: boolean;
}

export interface GroupPlacementSet {
  label: string;
  items: GroupPlacementItem[];
}

export interface BoxPlotStats {
  min: number;
  whiskerLow: number;
  q1: number;
  median: number;
  q3: number;
  whiskerHigh: number;
  max: number;
  mean: number;
  outliers: number[];
}

export interface AcademicScoreGap {
  column: string;
  label: string;
  placedMean: number;
  notPlacedMean: number;
  gap: number;
  stdDev: number;
  standardisedGap: number;
  placedBox: BoxPlotStats;
  notPlacedBox: BoxPlotStats;
}

export interface SalaryBin {
  binLabel: string;
  fromLakh: number;
  toLakh: number;
  count: number;
}

export interface SalaryGroupItem {
  category: string;
  count: number;
  mean: number;
  median: number;
  meanLakh: number;
  medianLakh: number;
}

export interface DescribeMetric {
  count: number;
  mean: number;
  std: number;
  min: number;
  p25: number;
  p50: number;
  p75: number;
  max: number;
}

export interface ReportData {
  meta: {
    title: string;
    sourceTitle: string;
    sourcePlatform: string;
    institutionNote: string;
    rawShape: [number, number];
    cleanShape: [number, number];
    rawColumns: string[];
    cleanColumns: string[];
    rawHead: Record<string, string>[];
    cleanHead: Record<string, string | number | null>[];
  };
  overall: {
    total: number;
    placedCount: number;
    notPlacedCount: number;
    placedPct: number;
    notPlacedPct: number;
  };
  placementByGroup: Record<string, GroupPlacementSet>;
  academicScores: AcademicScoreGap[];
  salaryAnalysis: {
    describe: {
      count: number;
      mean: number;
      meanLakh: number;
      stdLakh: number;
      minLakh: number;
      q1Lakh: number;
      median: number;
      medianLakh: number;
      q3Lakh: number;
      max: number;
      maxLakh: number;
    };
    histogram: SalaryBin[];
    groups: Record<
      string,
      {
        label: string;
        items: SalaryGroupItem[];
      }
    >;
    correlationMatrix: Array<Record<string, string | number>>;
  };
  describeSummary: Record<string, DescribeMetric>;
}
