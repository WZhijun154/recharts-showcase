import {
  ScatterChart,
  Scatter,
  CartesianGrid,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';
import { ChartCard } from '../ChartCard';
import { scatterDatasets } from '../../data';

const tooltipStyle = {
  backgroundColor: '#1f2937',
  border: 'none',
  borderRadius: '0.5rem',
  color: '#f9fafb',
} as const;

function formatTooltip(value: ValueType | undefined, name: NameType | undefined) {
  const numValue = Number(value ?? 0);
  const label = String(name ?? '');
  if (label === 'Height') return [`${numValue} cm`, label];
  if (label === 'Weight') return [`${numValue} kg`, label];
  if (label === 'Age') return [`${numValue} yrs`, label];
  return [String(numValue), label];
}

export function ScatterChartSection() {
  return (
    <ChartCard
      title="Height vs Weight Distribution"
      description="Scatter plot showing the relationship between height and weight across different groups, with bubble size representing age."
    >
      <ResponsiveContainer width="100%" height={400}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            type="number"
            dataKey="x"
            name="Height"
            unit=" cm"
            domain={[150, 190]}
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            label={{
              value: 'Height (cm)',
              position: 'insideBottom',
              offset: -10,
              style: { fill: '#9ca3af', fontSize: 13 },
            }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Weight"
            unit=" kg"
            domain={[45, 100]}
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            label={{
              value: 'Weight (kg)',
              angle: -90,
              position: 'insideLeft',
              offset: 10,
              style: { fill: '#9ca3af', fontSize: 13 },
            }}
          />
          <ZAxis
            type="number"
            dataKey="z"
            name="Age"
            range={[60, 400]}
          />
          <Tooltip
            cursor={{ strokeDasharray: '3 3' }}
            formatter={formatTooltip}
            contentStyle={tooltipStyle}
          />
          <Legend verticalAlign="top" iconType="circle" />
          {scatterDatasets.map((dataset) => (
            <Scatter
              key={dataset.name}
              name={dataset.name}
              data={dataset.data}
              fill={dataset.color}
              animationDuration={1500}
            />
          ))}
        </ScatterChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
