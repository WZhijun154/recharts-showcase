import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';
import type { PieLabelRenderProps } from 'recharts';
import { ChartCard } from '../ChartCard';
import { salesByCategoryData } from '../../data';

const COLORS = [
  '#8b5cf6',
  '#06b6d4',
  '#f97316',
  '#ec4899',
  '#10b981',
  '#eab308',
  '#6366f1',
  '#14b8a6',
] as const;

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

const RADIAN = Math.PI / 180;

function renderCustomLabel(props: PieLabelRenderProps) {
  const cx = Number(props.cx ?? 0);
  const cy = Number(props.cy ?? 0);
  const midAngle = Number(props.midAngle ?? 0);
  const innerRadius = Number(props.innerRadius ?? 0);
  const outerRadius = Number(props.outerRadius ?? 0);
  const percent = Number(props.percent ?? 0);

  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={12}
      fontWeight={600}
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
}

export function PieChartSection() {
  return (
    <ChartCard
      title="Sales by Category"
      description="Pie chart showing revenue distribution across product categories."
    >
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={salesByCategoryData}
            cx="50%"
            cy="50%"
            outerRadius={150}
            dataKey="value"
            nameKey="name"
            label={renderCustomLabel}
            labelLine={false}
            paddingAngle={2}
            animationDuration={1500}
          >
            {salesByCategoryData.map((entry, index) => (
              <Cell
                key={`cell-${entry.name}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip
            formatter={formatCurrency}
            contentStyle={tooltipStyle}
          />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
          />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
