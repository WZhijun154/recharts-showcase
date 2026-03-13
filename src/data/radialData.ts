export interface RadialDataEntry {
  name: string;
  value: number;
  fill: string;
}

export const radialData: RadialDataEntry[] = [
  { name: 'Design', value: 85, fill: '#8884d8' },
  { name: 'Development', value: 72, fill: '#83a6ed' },
  { name: 'Testing', value: 90, fill: '#8dd1e1' },
  { name: 'Deployment', value: 65, fill: '#82ca9d' },
  { name: 'Documentation', value: 58, fill: '#a4de6c' },
  { name: 'Marketing', value: 78, fill: '#ffc658' },
];
