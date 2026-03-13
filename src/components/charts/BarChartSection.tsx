import {
  BarChart,
  Bar,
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

const BAR_COLORS = {
  productA: '#6366f1',
  productB: '#06b6d4',
  productC: '#f59e0b',
} as const;

const tooltipStyle = {
  backgroundColor: '#1f2937',
  border: 'none',
  borderRadius: '0.5rem',
  color: '#f9fafb',
} as const;

function formatCurrency(value: ValueType | undefined, name: NameType | undefined) {
  const numValue = Number(value ?? 0);
  const label = String(name ?? '');
  return [`$${numValue.toLocaleString()}`, label];
}

export function BarChartSection() {
  return (
    <ChartCard
      title="Monthly Revenue — Bar Charts"
      description="Grouped and stacked bar charts comparing product revenue across months."
    >
      <div className="space-y-8">
        {/* Grouped Bar Chart */}
        <div>
          <h3 className="mb-2 text-lg font-medium text-gray-700 dark:text-gray-300">
            Grouped
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={monthlyRevenueData}
              margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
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
                formatter={formatCurrency}
                contentStyle={tooltipStyle}
              />
              <Legend />
              <Bar
                dataKey="productA"
                name="Product A"
                fill={BAR_COLORS.productA}
                radius={[4, 4, 0, 0]}
                animationDuration={1500}
              />
              <Bar
                dataKey="productB"
                name="Product B"
                fill={BAR_COLORS.productB}
                radius={[4, 4, 0, 0]}
                animationDuration={1500}
              />
              <Bar
                dataKey="productC"
                name="Product C"
                fill={BAR_COLORS.productC}
                radius={[4, 4, 0, 0]}
                animationDuration={1500}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Stacked Bar Chart */}
        <div>
          <h3 className="mb-2 text-lg font-medium text-gray-700 dark:text-gray-300">
            Stacked
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart
              data={monthlyRevenueData}
              margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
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
                formatter={formatCurrency}
                contentStyle={tooltipStyle}
              />
              <Legend />
              <Bar
                dataKey="productA"
                name="Product A"
                stackId="revenue"
                fill={BAR_COLORS.productA}
                radius={[0, 0, 0, 0]}
                animationDuration={1500}
              />
              <Bar
                dataKey="productB"
                name="Product B"
                stackId="revenue"
                fill={BAR_COLORS.productB}
                radius={[0, 0, 0, 0]}
                animationDuration={1500}
              />
              <Bar
                dataKey="productC"
                name="Product C"
                stackId="revenue"
                fill={BAR_COLORS.productC}
                radius={[4, 4, 0, 0]}
                animationDuration={1500}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ChartCard>
  );
}
