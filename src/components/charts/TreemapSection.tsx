import { Treemap, ResponsiveContainer, Tooltip } from 'recharts';
import type { ValueType, NameType } from 'recharts/types/component/DefaultTooltipContent';
import { ChartCard } from '../ChartCard';
import { treemapData } from '../../data';

const tooltipStyle = {
  backgroundColor: '#1f2937',
  border: 'none',
  borderRadius: '0.5rem',
  color: '#f9fafb',
} as const;

function formatBudget(value: ValueType | undefined, name: NameType | undefined) {
  const numValue = Number(value ?? 0);
  const label = String(name ?? '');
  return [`$${numValue.toLocaleString()}`, label];
}

interface CustomContentProps {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  color: string;
  depth: number;
  root: { name: string };
}

function CustomTreemapContent(props: CustomContentProps) {
  const { x, y, width, height, name, color, depth } = props;

  if (depth === 0) return null;

  const showLabel = width > 50 && height > 25;
  const showValue = width > 70 && height > 40;

  const fillColor = color ?? '#6366f1';
  const fillOpacity = depth === 1 ? 0.85 : 0.65;

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={fillColor}
        fillOpacity={fillOpacity}
        stroke="#fff"
        strokeWidth={2}
        rx={4}
        ry={4}
      />
      {showLabel && (
        <text
          x={x + width / 2}
          y={y + height / 2 - (showValue ? 8 : 0)}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#fff"
          fontSize={Math.min(14, width / 6)}
          fontWeight={600}
        >
          {name}
        </text>
      )}
      {showValue && (
        <text
          x={x + width / 2}
          y={y + height / 2 + 12}
          textAnchor="middle"
          dominantBaseline="central"
          fill="rgba(255,255,255,0.8)"
          fontSize={Math.min(11, width / 8)}
        >
          {`$${(Number(props.root?.name ?? 0) || 0).toLocaleString()}`}
        </text>
      )}
    </g>
  );
}

export function TreemapSection() {
  return (
    <ChartCard
      title="Department Budgets"
      description="Treemap showing budget allocation across departments and teams as nested rectangles."
    >
      <ResponsiveContainer width="100%" height={400}>
        <Treemap
          data={treemapData}
          dataKey="size"
          nameKey="name"
          aspectRatio={4 / 3}
          stroke="#fff"
          animationDuration={1500}
          content={<CustomTreemapContent x={0} y={0} width={0} height={0} name="" color="" depth={0} root={{ name: '' }} />}
        >
          <Tooltip
            formatter={formatBudget}
            contentStyle={tooltipStyle}
          />
        </Treemap>
      </ResponsiveContainer>
    </ChartCard>
  );
}
