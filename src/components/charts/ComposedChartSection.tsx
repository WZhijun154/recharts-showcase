import {
  ComposedChart,
  Bar,
  Line,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';
import { ChartCard } from '../ChartCard';
import { composedData } from '../../data';

const tooltipStyle = {
  backgroundColor: '#1f2937',
  border: 'none',
  borderRadius: '0.5rem',
  color: '#f9fafb',
} as const;

function formatTooltip(value: ValueType | undefined, name: NameType | undefined) {
  const numValue = Number(value ?? 0);
  const label = String(name ?? '');
  if (label === 'Profit Margin') return [`${numValue.toFixed(1)}%`, label];
  return [`$${numValue.toLocaleString()}`, label];
}

function formatYAxisLeft(value: number) {
  return `$${(value / 1000).toFixed(0)}k`;
}

function formatYAxisRight(value: number) {
  return `${value}%`;
}

export function ComposedChartSection() {
  return (
    <ChartCard
      title="Revenue, Expenses &amp; Profit Margin"
      description="A composed chart combining bar (revenue), area (expenses), and line (profit margin) to show the full financial picture in a single view."
    >
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart
          data={composedData}
          margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
        >
          <defs>
            <linearGradient id="expensesGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#f97316" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
          />
          <YAxis
            yAxisId="left"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            tickFormatter={formatYAxisLeft}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            tickFormatter={formatYAxisRight}
            domain={[0, 60]}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={formatTooltip}
          />
          <Legend iconType="circle" />
          <Area
            yAxisId="left"
            type="monotone"
            dataKey="expenses"
            name="Expenses"
            fill="url(#expensesGradient)"
            stroke="#f97316"
            strokeWidth={2}
            animationDuration={1500}
          />
          <Bar
            yAxisId="left"
            dataKey="revenue"
            name="Revenue"
            fill="#6366f1"
            radius={[4, 4, 0, 0]}
            barSize={30}
            animationDuration={1500}
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="profitMargin"
            name="Profit Margin"
            stroke="#10b981"
            strokeWidth={3}
            dot={{ r: 4, fill: '#10b981' }}
            activeDot={{ r: 6 }}
            animationDuration={1500}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
