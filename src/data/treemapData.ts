export interface TreemapNode {
  readonly [key: string]: string | number | TreemapNode[] | undefined;
  name: string;
  size?: number;
  color?: string;
  children?: TreemapNode[];
}

const CATEGORY_COLORS = {
  Engineering: '#6366f1',
  Marketing: '#ec4899',
  Sales: '#f97316',
  Operations: '#10b981',
  'Human Resources': '#8b5cf6',
} as const;

export const treemapData: TreemapNode[] = [
  {
    name: 'Engineering',
    color: CATEGORY_COLORS.Engineering,
    children: [
      { name: 'Frontend', size: 420000, color: CATEGORY_COLORS.Engineering },
      { name: 'Backend', size: 580000, color: CATEGORY_COLORS.Engineering },
      { name: 'DevOps', size: 310000, color: CATEGORY_COLORS.Engineering },
      { name: 'QA', size: 250000, color: CATEGORY_COLORS.Engineering },
      { name: 'Data Science', size: 390000, color: CATEGORY_COLORS.Engineering },
    ],
  },
  {
    name: 'Marketing',
    color: CATEGORY_COLORS.Marketing,
    children: [
      { name: 'Digital Ads', size: 280000, color: CATEGORY_COLORS.Marketing },
      { name: 'Content', size: 190000, color: CATEGORY_COLORS.Marketing },
      { name: 'SEO', size: 140000, color: CATEGORY_COLORS.Marketing },
      { name: 'Events', size: 210000, color: CATEGORY_COLORS.Marketing },
    ],
  },
  {
    name: 'Sales',
    color: CATEGORY_COLORS.Sales,
    children: [
      { name: 'Enterprise', size: 520000, color: CATEGORY_COLORS.Sales },
      { name: 'SMB', size: 340000, color: CATEGORY_COLORS.Sales },
      { name: 'Partnerships', size: 180000, color: CATEGORY_COLORS.Sales },
    ],
  },
  {
    name: 'Operations',
    color: CATEGORY_COLORS.Operations,
    children: [
      { name: 'Logistics', size: 260000, color: CATEGORY_COLORS.Operations },
      { name: 'Procurement', size: 190000, color: CATEGORY_COLORS.Operations },
      { name: 'Facilities', size: 150000, color: CATEGORY_COLORS.Operations },
    ],
  },
  {
    name: 'Human Resources',
    color: CATEGORY_COLORS['Human Resources'],
    children: [
      { name: 'Recruiting', size: 220000, color: CATEGORY_COLORS['Human Resources'] },
      { name: 'Training', size: 170000, color: CATEGORY_COLORS['Human Resources'] },
      { name: 'Benefits', size: 130000, color: CATEGORY_COLORS['Human Resources'] },
    ],
  },
];
