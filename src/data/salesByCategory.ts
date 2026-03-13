export interface SalesByCategoryEntry {
  name: string;
  value: number;
  color: string;
}

export const salesByCategoryData: SalesByCategoryEntry[] = [
  { name: 'Electronics', value: 42500, color: '#8884d8' },
  { name: 'Clothing', value: 31200, color: '#82ca9d' },
  { name: 'Home & Garden', value: 22800, color: '#ffc658' },
  { name: 'Sports', value: 18400, color: '#ff7c43' },
  { name: 'Books', value: 12600, color: '#a4de6c' },
  { name: 'Food & Beverage', value: 28900, color: '#d0ed57' },
  { name: 'Health & Beauty', value: 19700, color: '#8dd1e1' },
  { name: 'Automotive', value: 15300, color: '#83a6ed' },
];
