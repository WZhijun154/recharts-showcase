import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';
import { ChartCard } from '../ChartCard';
import { websiteTrafficData } from '../../data';

const AREA_COLORS = {
  pageViews: '#8b5cf6',
  sessions: '#06b6d4',
  bounceRate: '#f97316',
} as const;

export function AreaChartSection() {
  return (
    <ChartCard
      title="Website Traffic"
      description="Stacked area chart with gradient fills showing page views, sessions, and bounce rate over two weeks."
    >
      <ResponsiveContainer width="100%" height={400}>
        <AreaChart
          data={websiteTrafficData}
          margin={{ top: 10, right: 30, left: 20, bottom: 5 }}
        >
          <defs>
            <linearGradient id="gradientPageViews" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={AREA_COLORS.pageViews} stopOpacity={0.8} />
              <stop offset="95%" stopColor={AREA_COLORS.pageViews} stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="gradientSessions" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={AREA_COLORS.sessions} stopOpacity={0.8} />
              <stop offset="95%" stopColor={AREA_COLORS.sessions} stopOpacity={0.05} />
            </linearGradient>
            <linearGradient id="gradientBounceRate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={AREA_COLORS.bounceRate} stopOpacity={0.8} />
              <stop offset="95%" stopColor={AREA_COLORS.bounceRate} stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="date"
            tick={{ fill: '#6b7280' }}
            tickLine={{ stroke: '#6b7280' }}
          />
          <YAxis
            tick={{ fill: '#6b7280' }}
            tickLine={{ stroke: '#6b7280' }}
            tickFormatter={(value: number) => `${(value / 1000).toFixed(1)}k`}
          />
          <Tooltip
            formatter={(value: ValueType | undefined, name: NameType | undefined) => {
              const numValue = Number(value ?? 0);
              const label = String(name ?? '');
              if (label === 'Bounce Rate') {
                return [`${numValue}%`, label];
              }
              return [numValue.toLocaleString(), label];
            }}
            contentStyle={{
              backgroundColor: '#1f2937',
              border: 'none',
              borderRadius: '0.5rem',
              color: '#f9fafb',
            }}
          />
          <Legend />
          <Area
            type="monotone"
            dataKey="pageViews"
            name="Page Views"
            stackId="traffic"
            stroke={AREA_COLORS.pageViews}
            fill="url(#gradientPageViews)"
            strokeWidth={2}
            animationDuration={1500}
          />
          <Area
            type="monotone"
            dataKey="sessions"
            name="Sessions"
            stackId="traffic"
            stroke={AREA_COLORS.sessions}
            fill="url(#gradientSessions)"
            strokeWidth={2}
            animationDuration={1500}
          />
          <Area
            type="monotone"
            dataKey="bounceRate"
            name="Bounce Rate"
            stackId="traffic"
            stroke={AREA_COLORS.bounceRate}
            fill="url(#gradientBounceRate)"
            strokeWidth={2}
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
