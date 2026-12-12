import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  AcademicScoreGap,
  GroupPlacementItem,
  SalaryBin,
  SalaryGroupItem,
} from '../../types/report';

const AMBER_PRIMARY = '#E89E54';
const CHARCOAL_SECONDARY = '#24292F';
const STONE_MUTED = '#8A7F72';

/* 1. Module A: Placement Status Countplot (Placed: 148, Not Placed: 67) */
export function OverallCountChart({
  placedCount,
  notPlacedCount,
  placedPct,
  notPlacedPct,
}: {
  placedCount: number;
  notPlacedCount: number;
  placedPct: number;
  notPlacedPct: number;
}) {
  const chartData = [
    { status: 'Placed', count: placedCount, pct: `${placedPct}%` },
    { status: 'Not Placed', count: notPlacedCount, pct: `${notPlacedPct}%` },
  ];

  return (
    <div className="bg-white border border-neutral-300 p-4 sm:p-6">
      <p className="font-report-heading text-lg text-center mb-1">Placement Status</p>
      <p className="text-xs font-semibold text-center text-[#333333] mb-4">
        Count of Students across 215 records (Placed vs Not Placed)
      </p>
      <div className="w-full h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 28, right: 32, left: 16, bottom: 28 }}>
            <CartesianGrid stroke="#D6D3CD" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="status"
              tick={{ fill: '#0B0B0B', fontSize: 13, fontWeight: 700 }}
              axisLine={{ stroke: '#0B0B0B' }}
              tickLine={{ stroke: '#0B0B0B' }}
              label={{
                value: 'Status',
                position: 'insideBottom',
                offset: -14,
                fill: '#0B0B0B',
                fontSize: 13,
                fontWeight: 700,
              }}
            />
            <YAxis
              domain={[0, 165]}
              tick={{ fill: '#0B0B0B', fontSize: 12, fontWeight: 600 }}
              axisLine={{ stroke: '#0B0B0B' }}
              tickLine={{ stroke: '#0B0B0B' }}
              label={{
                value: 'Number of Students',
                angle: -90,
                position: 'insideLeft',
                offset: 4,
                fill: '#0B0B0B',
                fontSize: 13,
                fontWeight: 700,
              }}
            />
            <Tooltip
              formatter={(value) => [`${Number(value ?? 0)} students`, 'Count']}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#0B0B0B',
                color: '#0B0B0B',
                fontWeight: 600,
              }}
            />
            <Bar
              dataKey="count"
              maxBarSize={140}
              stroke="#0B0B0B"
              strokeWidth={1.2}
              isAnimationActive={false}
            >
              <Cell fill={AMBER_PRIMARY} />
              <Cell fill={CHARCOAL_SECONDARY} />
              <LabelList
                dataKey="count"
                position="top"
                formatter={(val) => {
                  const n = Number(val ?? 0);
                  return `${n} (${n === placedCount ? placedPct : notPlacedPct}%)`;
                }}
                style={{ fill: '#0B0B0B', fontSize: 13, fontWeight: 700 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* 2. Module B: Individual Group Placement Rate Barplot (0-100%) */
export function GroupRateBarChart({
  title,
  items,
}: {
  title: string;
  items: GroupPlacementItem[];
}) {
  return (
    <div className="bg-white border border-neutral-300 p-4 sm:p-6">
      <p className="font-report-heading text-lg text-center mb-1">{title}</p>
      <p className="text-xs font-semibold text-center text-[#333333] mb-4">
        Percentage of students placed within each category (Y-axis: 0–100%)
      </p>
      <div className="w-full h-[330px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={items} margin={{ top: 28, right: 28, left: 16, bottom: 26 }}>
            <CartesianGrid stroke="#D6D3CD" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="category"
              tick={{ fill: '#0B0B0B', fontSize: 13, fontWeight: 700 }}
              axisLine={{ stroke: '#0B0B0B' }}
              tickLine={{ stroke: '#0B0B0B' }}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: '#0B0B0B', fontSize: 12, fontWeight: 600 }}
              axisLine={{ stroke: '#0B0B0B' }}
              tickLine={{ stroke: '#0B0B0B' }}
              label={{
                value: 'Placed (%)',
                angle: -90,
                position: 'insideLeft',
                offset: 4,
                fill: '#0B0B0B',
                fontSize: 13,
                fontWeight: 700,
              }}
            />
            <Tooltip
              formatter={(value, _name, props) => {
                const payload = props?.payload as GroupPlacementItem | undefined;
                return [
                  `${Number(value ?? 0).toFixed(2)}% (${payload?.placed ?? 0}/${payload?.students ?? 0} students)`,
                  'Placement Rate',
                ];
              }}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#0B0B0B',
                color: '#0B0B0B',
                fontWeight: 600,
              }}
            />
            <Bar
              dataKey="placedPct"
              maxBarSize={130}
              stroke="#0B0B0B"
              strokeWidth={1.2}
              isAnimationActive={false}
            >
              {items.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={entry.smallSample ? STONE_MUTED : AMBER_PRIMARY}
                />
              ))}
              <LabelList
                dataKey="placedPct"
                position="top"
                formatter={(val) => `${Number(val ?? 0).toFixed(1)}%`}
                style={{ fill: '#0B0B0B', fontSize: 13, fontWeight: 700 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      {items.some((i) => i.smallSample) && (
        <p className="text-xs font-semibold text-[#1A1A1A] text-center mt-1">
          Note: Shaded neutral bar marks small sample category (n = 11 students).
        </p>
      )}
    </div>
  );
}

/* 3. Module C: Crisp SVG Tukey 1.5*IQR Boxplot matching cell_12_out_0.png */
export function TukeyBoxPlotCard({ score }: { score: AcademicScoreGap }) {
  const allPoints = [
    score.placedBox.min,
    score.placedBox.max,
    score.notPlacedBox.min,
    score.notPlacedBox.max,
  ];
  const rawMin = Math.min(...allPoints);
  const rawMax = Math.max(...allPoints);
  const yMin = Math.max(0, Math.floor((rawMin - 5) / 10) * 10);
  const yMax = Math.min(100, Math.ceil((rawMax + 5) / 10) * 10);

  const width = 400;
  const height = 290;
  const pad = { top: 26, right: 26, bottom: 38, left: 52 };
  const plotH = height - pad.top - pad.bottom;

  const yToPx = (val: number) => pad.top + ((yMax - val) / (yMax - yMin)) * plotH;

  const ticks: number[] = [];
  for (let t = yMin; t <= yMax; t += 10) ticks.push(t);

  const renderBox = (
    box: AcademicScoreGap['placedBox'],
    cx: number,
    fill: string,
    label: string,
  ) => {
    const bw = 66;
    const yWhiskerHi = yToPx(box.whiskerHigh);
    const yQ3 = yToPx(box.q3);
    const yMed = yToPx(box.median);
    const yQ1 = yToPx(box.q1);
    const yWhiskerLo = yToPx(box.whiskerLow);

    return (
      <g>
        {/* Whisker vertical stems */}
        <line x1={cx} x2={cx} y1={yWhiskerHi} y2={yQ3} stroke="#0B0B0B" strokeWidth={1.6} />
        <line x1={cx} x2={cx} y1={yQ1} y2={yWhiskerLo} stroke="#0B0B0B" strokeWidth={1.6} />
        {/* Caps */}
        <line x1={cx - 18} x2={cx + 18} y1={yWhiskerHi} y2={yWhiskerHi} stroke="#0B0B0B" strokeWidth={1.6} />
        <line x1={cx - 18} x2={cx + 18} y1={yWhiskerLo} y2={yWhiskerLo} stroke="#0B0B0B" strokeWidth={1.6} />
        {/* IQR Box */}
        <rect
          x={cx - bw / 2}
          y={yQ3}
          width={bw}
          height={Math.max(2, yQ1 - yQ3)}
          fill={fill}
          stroke="#0B0B0B"
          strokeWidth={1.6}
        />
        {/* Median line */}
        <line
          x1={cx - bw / 2}
          x2={cx + bw / 2}
          y1={yMed}
          y2={yMed}
          stroke={fill === CHARCOAL_SECONDARY ? '#E2FF00' : '#0B0B0B'}
          strokeWidth={2.5}
        />
        {/* Tukey Outliers */}
        {box.outliers.map((outVal, idx) => (
          <circle
            key={`${label}-out-${idx}`}
            cx={cx}
            cy={yToPx(outVal)}
            r={3.5}
            fill="none"
            stroke="#0B0B0B"
            strokeWidth={1.4}
          />
        ))}
        {/* X label */}
        <text
          x={cx}
          y={height - 12}
          textAnchor="middle"
          fill="#0B0B0B"
          fontSize={13}
          fontWeight={700}
        >
          {label}
        </text>
      </g>
    );
  };

  return (
    <div className="bg-white border border-neutral-300 p-4 sm:p-5">
      <div className="flex items-baseline justify-between gap-2 mb-2">
        <p className="font-report-heading text-lg">{score.label}</p>
        <span className="font-mono text-xs font-bold text-[#0B0B0B] tabular-nums">
          Med: {score.placedBox.median}% vs {score.notPlacedBox.median}%
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        {ticks.map((t) => {
          const y = yToPx(t);
          return (
            <g key={t}>
              <line
                x1={pad.left}
                x2={width - pad.right}
                y1={y}
                y2={y}
                stroke="#D6D3CD"
                strokeDasharray="3 3"
              />
              <text
                x={pad.left - 8}
                y={y + 4}
                textAnchor="end"
                fill="#0B0B0B"
                fontSize={11.5}
                fontWeight={600}
              >
                {t}
              </text>
            </g>
          );
        })}
        {/* Axes */}
        <line
          x1={pad.left}
          x2={pad.left}
          y1={pad.top}
          y2={height - pad.bottom}
          stroke="#0B0B0B"
          strokeWidth={1.5}
        />
        <line
          x1={pad.left}
          x2={width - pad.right}
          y1={height - pad.bottom}
          y2={height - pad.bottom}
          stroke="#0B0B0B"
          strokeWidth={1.5}
        />
        <text
          transform={`translate(16, ${pad.top + plotH / 2}) rotate(-90)`}
          textAnchor="middle"
          fill="#0B0B0B"
          fontSize={12}
          fontWeight={700}
        >
          Percentage (%)
        </text>
        {renderBox(score.placedBox, 145, AMBER_PRIMARY, 'Placed')}
        {renderBox(score.notPlacedBox, 290, CHARCOAL_SECONDARY, 'Not Placed')}
      </svg>
    </div>
  );
}

/* 4. Module C: Standardised Gap Horizontal Bar Chart */
export function StandardisedGapChart({ scores }: { scores: AcademicScoreGap[] }) {
  return (
    <div className="bg-white border border-neutral-300 p-4 sm:p-6">
      <p className="font-report-heading text-lg text-center mb-1">
        Standardised Gap: Placed vs Not Placed
      </p>
      <p className="text-xs font-semibold text-center text-[#333333] mb-4">
        Mean difference divided by full-cohort standard deviation across all 215 students
      </p>
      <div className="w-full h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={scores}
            margin={{ top: 16, right: 54, left: 28, bottom: 26 }}
          >
            <CartesianGrid stroke="#D6D3CD" strokeDasharray="3 3" horizontal={false} />
            <XAxis
              type="number"
              domain={[0, 1.5]}
              tick={{ fill: '#0B0B0B', fontSize: 12, fontWeight: 600 }}
              axisLine={{ stroke: '#0B0B0B' }}
              tickLine={{ stroke: '#0B0B0B' }}
              label={{
                value: 'Gap in standard deviations',
                position: 'insideBottom',
                offset: -14,
                fill: '#0B0B0B',
                fontSize: 13,
                fontWeight: 700,
              }}
            />
            <YAxis
              type="category"
              dataKey="column"
              width={86}
              tick={{ fill: '#0B0B0B', fontSize: 13, fontWeight: 700 }}
              axisLine={{ stroke: '#0B0B0B' }}
              tickLine={{ stroke: '#0B0B0B' }}
            />
            <Tooltip
              formatter={(value, _name, props) => {
                const payload = props?.payload as AcademicScoreGap | undefined;
                return [
                  `${Number(value ?? 0).toFixed(2)} SD (${payload?.placedMean ?? ''}% vs ${payload?.notPlacedMean ?? ''}%)`,
                  'Standardised Gap',
                ];
              }}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#0B0B0B',
                color: '#0B0B0B',
                fontWeight: 600,
              }}
            />
            <Bar
              dataKey="standardisedGap"
              maxBarSize={36}
              stroke="#0B0B0B"
              strokeWidth={1.2}
              isAnimationActive={false}
            >
              {scores.map((s) => (
                <Cell
                  key={s.column}
                  fill={s.standardisedGap >= 1.0 ? AMBER_PRIMARY : CHARCOAL_SECONDARY}
                />
              ))}
              <LabelList
                dataKey="standardisedGap"
                position="right"
                formatter={(val) => Number(val ?? 0).toFixed(2)}
                style={{ fill: '#0B0B0B', fontSize: 13, fontWeight: 700 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* 5. Module D: Salary 12-Bin Distribution Histogram */
export function SalaryHistogramChart({
  histogram,
  meanLakh,
  medianLakh,
}: {
  histogram: SalaryBin[];
  meanLakh: number;
  medianLakh: number;
}) {
  return (
    <div className="bg-white border border-neutral-300 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
        <div>
          <p className="font-report-heading text-lg">Salary Distribution (Placed Students, n = 148)</p>
          <p className="text-xs font-semibold text-[#333333]">
            12-bin histogram of offered packages in INR Lakhs (2.00L to 9.40L)
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono font-bold text-[#0B0B0B]">
          <span>Median: {medianLakh.toFixed(2)}L (₹2,65,000)</span>
          <span>Mean: {meanLakh.toFixed(2)}L (₹2,88,655)</span>
        </div>
      </div>

      <div className="w-full h-[360px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={histogram}
            margin={{ top: 24, right: 24, left: 16, bottom: 44 }}
            barCategoryGap={1}
          >
            <CartesianGrid stroke="#D6D3CD" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="binLabel"
              interval={0}
              angle={-25}
              textAnchor="end"
              height={55}
              tick={{ fill: '#0B0B0B', fontSize: 11, fontWeight: 700 }}
              axisLine={{ stroke: '#0B0B0B' }}
              tickLine={{ stroke: '#0B0B0B' }}
              label={{
                value: 'Salary Range (in Lakhs)',
                position: 'insideBottom',
                offset: -30,
                fill: '#0B0B0B',
                fontSize: 13,
                fontWeight: 700,
              }}
            />
            <YAxis
              domain={[0, 80]}
              tick={{ fill: '#0B0B0B', fontSize: 12, fontWeight: 600 }}
              axisLine={{ stroke: '#0B0B0B' }}
              tickLine={{ stroke: '#0B0B0B' }}
              label={{
                value: 'Number of Students',
                angle: -90,
                position: 'insideLeft',
                offset: 4,
                fill: '#0B0B0B',
                fontSize: 13,
                fontWeight: 700,
              }}
            />
            <Tooltip
              formatter={(value) => [`${Number(value ?? 0)} students`, 'Count']}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#0B0B0B',
                color: '#0B0B0B',
                fontWeight: 600,
              }}
            />
            <ReferenceLine y={0} stroke="#0B0B0B" />
            <Bar
              dataKey="count"
              fill={AMBER_PRIMARY}
              stroke="#0B0B0B"
              strokeWidth={1.1}
              isAnimationActive={false}
            >
              <LabelList
                dataKey="count"
                position="top"
                formatter={(val) => {
                  const n = Number(val ?? 0);
                  return n > 0 ? String(n) : '';
                }}
                style={{ fill: '#0B0B0B', fontSize: 12, fontWeight: 700 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* 6. Module D: Median Salary Comparison Bar Chart */
export function GroupSalaryBarChart({
  title,
  items,
}: {
  title: string;
  items: SalaryGroupItem[];
}) {
  return (
    <div className="bg-white border border-neutral-300 p-4 sm:p-6">
      <p className="font-report-heading text-lg text-center mb-1">{title}</p>
      <p className="text-xs font-semibold text-center text-[#333333] mb-4">
        Verified median package (in Lakhs INR) across placed students
      </p>
      <div className="w-full h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={items} margin={{ top: 28, right: 24, left: 16, bottom: 24 }}>
            <CartesianGrid stroke="#D6D3CD" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="category"
              tick={{ fill: '#0B0B0B', fontSize: 13, fontWeight: 700 }}
              axisLine={{ stroke: '#0B0B0B' }}
              tickLine={{ stroke: '#0B0B0B' }}
            />
            <YAxis
              domain={[0, 3.2]}
              tick={{ fill: '#0B0B0B', fontSize: 12, fontWeight: 600 }}
              axisLine={{ stroke: '#0B0B0B' }}
              tickLine={{ stroke: '#0B0B0B' }}
              label={{
                value: 'Median Salary (Lakhs)',
                angle: -90,
                position: 'insideLeft',
                offset: 4,
                fill: '#0B0B0B',
                fontSize: 13,
                fontWeight: 700,
              }}
            />
            <Tooltip
              formatter={(_val, _name, props) => {
                const payload = props?.payload as SalaryGroupItem | undefined;
                return [
                  `Median ₹${(payload?.median ?? 0).toLocaleString('en-IN')} (${payload?.count ?? 0} students)`,
                  payload?.category ?? '',
                ];
              }}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#0B0B0B',
                color: '#0B0B0B',
                fontWeight: 600,
              }}
            />
            <Bar
              dataKey="medianLakh"
              maxBarSize={125}
              stroke="#0B0B0B"
              strokeWidth={1.2}
              isAnimationActive={false}
            >
              {items.map((item, idx) => (
                <Cell
                  key={item.category}
                  fill={idx % 2 === 0 ? AMBER_PRIMARY : CHARCOAL_SECONDARY}
                />
              ))}
              <LabelList
                dataKey="median"
                position="top"
                formatter={(val) => `₹${Number(val ?? 0).toLocaleString('en-IN')}`}
                style={{ fill: '#0B0B0B', fontSize: 12, fontWeight: 700 }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* 7. Module D: 6x6 Pearson Correlation Matrix Heatmap */
const CORR_VARIABLES = ['ssc_p', 'hsc_p', 'degree_p', 'etest_p', 'mba_p', 'salary'] as const;

function heatCellStyle(r: number): { bg: string; text: string } {
  if (r >= 0.85) return { bg: '#9A3412', text: '#FFFFFF' };
  if (r >= 0.4) return { bg: '#D97724', text: '#FFFFFF' };
  if (r >= 0.25) return { bg: '#E89E54', text: '#0B0B0B' };
  if (r >= 0.1) return { bg: '#F4C99A', text: '#0B0B0B' };
  if (r >= 0) return { bg: '#F5EFE6', text: '#0B0B0B' };
  return { bg: '#CBD5E1', text: '#0B0B0B' };
}

export function CorrelationHeatmapChart({
  matrix,
}: {
  matrix: Array<Record<string, string | number>>;
}) {
  return (
    <div className="bg-white border border-neutral-300 p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <p className="font-report-heading text-lg">Scores vs Salary (Placed Students, n = 148)</p>
          <p className="text-xs font-semibold text-[#333333]">
            Pearson correlation matrix (−1.00 to +1.00) matching notebook output
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-[#0B0B0B]">
          <span className="px-2 py-0.5 bg-[#CBD5E1] border border-[#0B0B0B]/30">-0.02</span>
          <span className="px-2 py-0.5 bg-[#F5EFE6] border border-[#0B0B0B]/30">0.04</span>
          <span className="px-2 py-0.5 bg-[#F4C99A] border border-[#0B0B0B]/30">0.18</span>
          <span className="px-2 py-0.5 bg-[#D97724] text-white border border-[#0B0B0B]/30">0.49</span>
          <span className="px-2 py-0.5 bg-[#9A3412] text-white border border-[#0B0B0B]/30">1.00</span>
        </div>
      </div>

      <div className="overflow-x-auto border border-[#0B0B0B]/30">
        <table className="w-full border-collapse font-mono text-[15px] font-bold tabular-nums min-w-[560px] text-[#0B0B0B]">
          <thead>
            <tr className="bg-[#EFECE6]">
              <th className="p-3.5 text-left font-extrabold text-[#0B0B0B] border-b-2 border-[#0B0B0B]/30">
                Variable
              </th>
              {CORR_VARIABLES.map((col) => (
                <th
                  key={col}
                  className="p-3.5 text-center font-extrabold text-[#0B0B0B] border-b-2 border-[#0B0B0B]/30"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row) => {
              const rowVar = String(row.variable);
              return (
                <tr key={rowVar}>
                  <td className="p-3.5 font-extrabold text-[#0B0B0B] border-b border-neutral-300 bg-[#FAF9F6]">
                    {rowVar}
                  </td>
                  {CORR_VARIABLES.map((col) => {
                    const val = Number(row[col]);
                    const style = heatCellStyle(val);
                    return (
                      <td
                        key={`${rowVar}-${col}`}
                        style={{ backgroundColor: style.bg, color: style.text }}
                        className="p-3.5 text-center font-bold border border-white"
                      >
                        {val.toFixed(2)}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
