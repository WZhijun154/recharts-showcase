export interface ScatterDataPoint {
  x: number;
  y: number;
  z: number;
}

export interface ScatterDataset {
  name: string;
  color: string;
  data: ScatterDataPoint[];
}

export const scatterDatasets: ScatterDataset[] = [
  {
    name: 'Male',
    color: '#8884d8',
    data: [
      { x: 170, y: 72, z: 25 },
      { x: 175, y: 80, z: 30 },
      { x: 180, y: 85, z: 28 },
      { x: 168, y: 68, z: 22 },
      { x: 183, y: 92, z: 35 },
      { x: 177, y: 78, z: 27 },
      { x: 185, y: 95, z: 32 },
      { x: 172, y: 75, z: 24 },
      { x: 178, y: 82, z: 29 },
      { x: 182, y: 88, z: 33 },
      { x: 174, y: 76, z: 26 },
      { x: 180, y: 84, z: 31 },
    ],
  },
  {
    name: 'Female',
    color: '#82ca9d',
    data: [
      { x: 158, y: 55, z: 23 },
      { x: 162, y: 60, z: 26 },
      { x: 165, y: 63, z: 28 },
      { x: 155, y: 52, z: 21 },
      { x: 170, y: 68, z: 30 },
      { x: 160, y: 58, z: 24 },
      { x: 163, y: 62, z: 27 },
      { x: 168, y: 65, z: 29 },
      { x: 157, y: 54, z: 22 },
      { x: 166, y: 64, z: 25 },
      { x: 161, y: 59, z: 23 },
      { x: 164, y: 61, z: 26 },
    ],
  },
];
