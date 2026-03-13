import {
  RadialBarChart,
  RadialBar,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';
import { ChartCard } from '../ChartCard';
import { radialData } from '../../data';

const tooltipStyle = {
  backgroundColor: '#1f2937',
  border: 'none',
  borderRadius: '0.5rem',
  color: '#f9fafb',
} as const;

function formatCompletion(value: ValueType | undefined, name: NameType | undefined) {
  const numValue = Number(value ?? 0);
  const label = String(name ?? '');
  return [`${numValue}%`, label];
}

function CustomLegend() {
  return (
    <ul className="flex flex-col gap-2 text-sm">
      {radialData.map((entry) => (
        <li key={entry.name} className="flex items-center gap-2">
          <span
            className="inline-block h-3 w-3 rounded-full"
            style={{ backgroundColor: entry.fill }}
          />
          <span className="text-gray-700 dark:text-gray-300">{entry.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function RadialBarChartSection() {
  return (
    <ChartCard
      title="Task Completion"
      description="Radial bar chart showing completion percentages across different skill areas."
    >
      <ResponsiveContainer width="100%" height={400}>
        <RadialBarChart
          cx="50%"
          cy="50%"
          innerRadius="20%"
          outerRadius="90%"
          barSize={20}
          data={radialData}
          startAngle={180}
          endAngle={0}
        >
          <RadialBar
            background={{ fill: '#374151' }}
            dataKey="value"
            animationDuration={1500}
            label={{
              position: 'insideStart',
              fill: '#fff',
              fontSize: 12,
              fontWeight: 600,
            }}
          />
          <Tooltip
            formatter={formatCompletion}
            contentStyle={tooltipStyle}
          />
          <Legend
            iconSize={10}
            layout="vertical"
            verticalAlign="middle"
            align="right"
            content={<CustomLegend />}
          />
        </RadialBarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
