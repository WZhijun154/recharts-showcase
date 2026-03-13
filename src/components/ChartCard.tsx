import type { ReactNode } from 'react';

interface ChartCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function ChartCard({ title, description, children }: ChartCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] dark:bg-gray-800">
      <h2 className="mb-1 text-xl font-semibold text-gray-900 dark:text-white">
        {title}
      </h2>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        {description}
      </p>
      <div className="w-full">{children}</div>
    </div>
  );
}
