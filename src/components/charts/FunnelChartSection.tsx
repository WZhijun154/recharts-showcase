import {
  FunnelChart,
  Funnel,
  Tooltip,
  LabelList,
  Cell,
  ResponsiveContainer,
} from 'recharts';
import type { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';
import { ChartCard } from '../ChartCard';
import { funnelData } from '../../data';

const tooltipStyle = {
  backgroundColor: '#1f2937',
  border: 'none',
  borderRadius: '0.5rem',
  color: '#f9fafb',
} as const;

function formatTooltip(value: ValueType | undefined, name: NameType | undefined) {
  const numValue = Number(value ?? 0);
  const label = String(name ?? '');
  return [numValue.toLocaleString(), label];
}

export function FunnelChartSection() {
  return (
    <ChartCard
      title="Conversion Funnel"
      description="Funnel chart showing user conversion stages from website visits to repeat purchases."
    >
      <ResponsiveContainer width="100%" height={400}>
        <FunnelChart>
          <Tooltip
            formatter={formatTooltip}
            contentStyle={tooltipStyle}
          />
          <Funnel
            dataKey="value"
            data={funnelData}
            isAnimationActive
            animationDuration={1500}
          >
            {funnelData.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
            <LabelList
              position="right"
              dataKey="name"
              fill="#374151"
              stroke="none"
              fontSize={14}
              fontWeight={600}
            />
            <LabelList
              position="right"
              dataKey="value"
              fill="#6b7280"
              stroke="none"
              fontSize={12}
              offset={20}
            />
          </Funnel>
        </FunnelChart>
      </ResponsiveContainer>
    </ChartCard>
  );
}
