export interface MonthlyRevenueEntry {
  month: string;
  productA: number;
  productB: number;
  productC: number;
}

export const monthlyRevenueData: MonthlyRevenueEntry[] = [
  { month: 'Jan', productA: 4200, productB: 2400, productC: 1800 },
  { month: 'Feb', productA: 3800, productB: 2210, productC: 2200 },
  { month: 'Mar', productA: 5100, productB: 2900, productC: 2600 },
  { month: 'Apr', productA: 4700, productB: 3100, productC: 2400 },
  { month: 'May', productA: 5300, productB: 3400, productC: 2900 },
  { month: 'Jun', productA: 5900, productB: 3200, productC: 3100 },
  { month: 'Jul', productA: 6200, productB: 3800, productC: 3400 },
  { month: 'Aug', productA: 5800, productB: 3600, productC: 3200 },
  { month: 'Sep', productA: 6500, productB: 4100, productC: 3600 },
  { month: 'Oct', productA: 7100, productB: 4300, productC: 3800 },
  { month: 'Nov', productA: 7800, productB: 4700, productC: 4200 },
  { month: 'Dec', productA: 8200, productB: 5100, productC: 4600 },
];
