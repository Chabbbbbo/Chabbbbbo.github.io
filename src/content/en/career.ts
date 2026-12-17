import type { Entry, Job } from '../types';

/** Most recent first. Projects follow the order of the resume. */
export const jobs: Job[] = [
  {
    company: 'Intellectus',
    role: 'Data Engineer · Associate',
    period: '2023.08 – Present',
    projects: [
      {
        id: 'ota',
        name: 'Edge device remote update system (OTA) backend',
        period: '2026.07 – 2026.12',
        stack: ['Rust', 'PostgreSQL', 'SQLite'],
        highlights: [
          { title: 'Device polling query optimization', detail: 'PostgreSQL round trips 9 → 2-3' },
          { title: 'Deadlock removal', detail: 'Circular wait removed by design' },
          { title: 'Less write load and smaller indexes', detail: 'Dead tuples 20K → 0, index 1,880 kB → 16 kB' },
        ],
      },
      {
        id: 'sensor',
        name: 'Sensor data collection system for H*’s overseas sites',
        period: '2025.03 – 2025.06',
        stack: ['Python', 'FastAPI', 'MySQL', 'MSSQL', 'AWS Lambda'],
        highlights: [
          { title: 'Re-collecting missing data', detail: 'Missing minutes in the last 3 days re-collected' },
          { title: 'DB writes off the response path', detail: 'Immediate response, load test' },
        ],
      },
      {
        id: 'factory',
        name: 'Smart Factory real-time data ingestion pipeline',
        period: '2024.07 – 2024.10',
        stack: ['Python', 'Airflow', 'Zenoh', 'AWS', 'GitHub Actions'],
        highlights: [
          { title: 'Pub/sub-based ingestion', detail: 'New devices added by config only' },
          { title: 'Collection config separated from the image', detail: 'No more image rebuilds' },
          { title: 'Event-driven ingestion workflow', detail: 'Register → start → report status' },
        ],
      },
      {
        id: 'catalog',
        name: 'Autonomous driving data catalog and natural-language image search',
        period: '2024.01 – 2025.09',
        stack: ['Python', 'NestJS', 'MySQL', 'Neo4j', 'Airflow', 'AWS'],
        highlights: [
          { title: 'Knowledge graph + vector search', detail: 'Search accuracy up 30%' },
          { title: 'Large-scale graph modeling and loading', detail: '2.63M sensor files · 1.17M labels' },
          { title: 'One label format across datasets', detail: '3M labels from another dataset converted' },
          { title: 'S3 object metadata index', detail: 'Each object identifiable' },
        ],
      },
    ],
  },
  {
    company: 'Meta3DP',
    role: 'Intern · Machine Learning Engineer',
    period: '2023.01 – 2023.05',
    projects: [],
  },
];

export const education: Entry[] = [
  {
    title: 'Chungnam National University, B.S. in Organic Materials and Textile System Engineering',
    meta: '2011.03 – 2016.02',
  },
];

export const awards: Entry[] = [
  { title: 'Grand prize, 3D printing AI training data hackathon', meta: '3D Printing Research Association · 2022.12' },
  { title: 'SQL Developer (SQLD)', meta: 'Korea Data Agency · 2023.04' },
];

export const languages: Entry[] = [
  { title: 'English', meta: 'Conversational' },
  { title: 'Japanese', meta: 'Conversational' },
];
