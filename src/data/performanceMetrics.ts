export interface PerformanceMetricsEntry {
  subject: string;
  teamA: number;
  teamB: number;
  fullMark: number;
}

export const performanceMetricsData: PerformanceMetricsEntry[] = [
  { subject: 'Speed', teamA: 92, teamB: 78, fullMark: 100 },
  { subject: 'Reliability', teamA: 85, teamB: 90, fullMark: 100 },
  { subject: 'Scalability', teamA: 78, teamB: 82, fullMark: 100 },
  { subject: 'Security', teamA: 95, teamB: 88, fullMark: 100 },
  { subject: 'Usability', teamA: 72, teamB: 85, fullMark: 100 },
  { subject: 'Performance', teamA: 88, teamB: 76, fullMark: 100 },
  { subject: 'Documentation', teamA: 65, teamB: 92, fullMark: 100 },
  { subject: 'Testing', teamA: 82, teamB: 80, fullMark: 100 },
];
