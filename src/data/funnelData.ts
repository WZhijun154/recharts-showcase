export interface FunnelDataEntry {
  name: string;
  value: number;
  fill: string;
}

export const funnelData: FunnelDataEntry[] = [
  { name: 'Website Visits', value: 12400, fill: '#8884d8' },
  { name: 'Product Views', value: 8600, fill: '#83a6ed' },
  { name: 'Add to Cart', value: 5200, fill: '#8dd1e1' },
  { name: 'Checkout', value: 3100, fill: '#82ca9d' },
  { name: 'Purchase', value: 1800, fill: '#a4de6c' },
  { name: 'Repeat Purchase', value: 720, fill: '#d0ed57' },
];
