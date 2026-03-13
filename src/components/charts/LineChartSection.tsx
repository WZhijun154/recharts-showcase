import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';
import { ChartCard } from '../ChartCard';
import { monthlyRevenueData } from '../../data';

const LINE_COLORS = {
  productA: '#6366f1',
  productB: '#22d3ee',
  productC: '#f59e0b',
} as const;

export function LineChartSection() {
  return (
    <ChartCard
      title="Monthly Revenue"
      description="Multi-series line chart showing revenue trends for three product lines across the year."
    >
      <ResponsiveContainer width="100%" height={400}>
        <LineChart
          data={monthlyRevenueData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#6b7280' }}
            tickLine={{ stroke: '#6b7280' }}
          />
          <YAxis
            tick={{ fill: '#6b7280' }}
            tickLine={{ stroke: '#6b7280' }}
            tickFormatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip
            formatter={(value: ValueType | undefined, name: NameType | undefined) => [
              `$${Number(value ?? 0).toLocaleString()}`,
              name ?? '',
            ]}
            contentStyle={{
              backgroundColor: '#1f2937',
              border: 'none',
              borderRadius: '0.5rem',
              color: '#f9fafb',
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="productA"
            name="Product A"
            stroke={LINE_COLORS.productA}
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            animationDuration={1500}
          />
          <Line
            type="monotone"
            dataKey="productB"
            name="Product B"
            stroke={LINE_COLORS.productB}
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            animationDuration={1500}
          />
          <Line
            type="monotone"
            dataKey="productC"
            name="Product C"
            stroke={LINE_COLORS.productC}
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            animationDuration={1500}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
