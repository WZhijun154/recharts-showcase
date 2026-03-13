export interface WebsiteTrafficEntry {
  date: string;
  pageViews: number;
  sessions: number;
  bounceRate: number;
}

export const websiteTrafficData: WebsiteTrafficEntry[] = [
  { date: 'Mon', pageViews: 4800, sessions: 2400, bounceRate: 32 },
  { date: 'Tue', pageViews: 5200, sessions: 2800, bounceRate: 28 },
  { date: 'Wed', pageViews: 6100, sessions: 3200, bounceRate: 25 },
  { date: 'Thu', pageViews: 5700, sessions: 3000, bounceRate: 30 },
  { date: 'Fri', pageViews: 4900, sessions: 2600, bounceRate: 35 },
  { date: 'Sat', pageViews: 3200, sessions: 1800, bounceRate: 42 },
  { date: 'Sun', pageViews: 2800, sessions: 1500, bounceRate: 45 },
  { date: 'Mon', pageViews: 5100, sessions: 2700, bounceRate: 29 },
  { date: 'Tue', pageViews: 5500, sessions: 2900, bounceRate: 27 },
  { date: 'Wed', pageViews: 6400, sessions: 3400, bounceRate: 23 },
  { date: 'Thu', pageViews: 5900, sessions: 3100, bounceRate: 28 },
  { date: 'Fri', pageViews: 5200, sessions: 2800, bounceRate: 33 },
  { date: 'Sat', pageViews: 3500, sessions: 2000, bounceRate: 40 },
  { date: 'Sun', pageViews: 3000, sessions: 1700, bounceRate: 43 },
];
