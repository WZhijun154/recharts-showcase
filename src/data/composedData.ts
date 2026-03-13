export interface ComposedDataEntry {
  month: string;
  revenue: number;
  expenses: number;
  profitMargin: number;
}

export const composedData: ComposedDataEntry[] = [
  { month: 'Jan', revenue: 42000, expenses: 28000, profitMargin: 33.3 },
  { month: 'Feb', revenue: 38000, expenses: 26500, profitMargin: 30.3 },
  { month: 'Mar', revenue: 51000, expenses: 31000, profitMargin: 39.2 },
  { month: 'Apr', revenue: 47000, expenses: 29500, profitMargin: 37.2 },
  { month: 'May', revenue: 53000, expenses: 33000, profitMargin: 37.7 },
  { month: 'Jun', revenue: 59000, expenses: 35000, profitMargin: 40.7 },
  { month: 'Jul', revenue: 62000, expenses: 37500, profitMargin: 39.5 },
  { month: 'Aug', revenue: 58000, expenses: 36000, profitMargin: 37.9 },
  { month: 'Sep', revenue: 65000, expenses: 38000, profitMargin: 41.5 },
  { month: 'Oct', revenue: 71000, expenses: 40000, profitMargin: 43.7 },
  { month: 'Nov', revenue: 78000, expenses: 43000, profitMargin: 44.9 },
  { month: 'Dec', revenue: 82000, expenses: 45000, profitMargin: 45.1 },
];
