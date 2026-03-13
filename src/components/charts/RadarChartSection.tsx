import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';
import { ChartCard } from '../ChartCard';
import { performanceMetricsData } from '../../data';

const tooltipStyle = {
  backgroundColor: '#1f2937',
  border: 'none',
  borderRadius: '0.5rem',
  color: '#f9fafb',
} as const;

function formatScore(value: ValueType | undefined, name: NameType | undefined) {
  const numValue = Number(value ?? 0);
  const label = String(name ?? '');
  return [`${numValue}/100`, label];
}

export function RadarChartSection() {
  return (
    <ChartCard
      title="Performance Comparison"
      description="Radar chart comparing multi-dimensional performance metrics between two teams."
    >
      <ResponsiveContainer width="100%" height={400}>
        <RadarChart
          cx="50%"
          cy="50%"
          outerRadius="75%"
          data={performanceMetricsData}
        >
          <PolarGrid stroke="#6b7280" />
          <PolarAngleAxis
            dataKey="subject"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: '#9ca3af', fontSize: 10 }}
          />
          <Radar
            name="Team A"
            dataKey="teamA"
            stroke="#8b5cf6"
            fill="#8b5cf6"
            fillOpacity={0.3}
            animationDuration={1500}
          />
          <Radar
            name="Team B"
            dataKey="teamB"
            stroke="#06b6d4"
            fill="#06b6d4"
            fillOpacity={0.3}
            animationDuration={1500}
          />
          <Tooltip
            formatter={formatScore}
            contentStyle={tooltipStyle}
          />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
          />
        </RadarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
