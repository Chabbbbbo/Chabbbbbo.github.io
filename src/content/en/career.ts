import type { Entry, Job } from '../types';

/** Same order as the Korean page: most recent job first. */
export const jobs: Job[] = [
  {
    company: 'Intellectus',
    role: 'Data Engineer',
    period: '2023.08 – Present',
    summary: 'Built data platforms that take real-time and distributed data from collection through storage to search.',
    projects: [
      {
        id: 'ota',
        name: 'Edge device remote update system (backend)',
        period: '2026.07 – Present',
        stack: ['Rust', 'axum', 'PostgreSQL', 'SQLite'],
        highlights: [
          {
            title: 'DB-backed job queue',
            detail: 'Progress reports extend the lease, so a job is not reclaimed while a large update is downloading. Capped at 10 retries and 4 hours; resumes with HTTP Range',
          },
          {
            title: 'Polling DB round trips 9 → 2',
            detail: 'Moved a rule that lived in statement order into the WHERE conditions, merged everything into one CTE statement, and removed the transaction',
          },
          {
            title: 'Deadlock removed',
            detail: 'Status reports no longer lock the device table, so there is no circular wait. Remaining failures return 503 with a retry hint',
          },
        ],
      },
      {
        id: 'catalog',
        name: 'Autonomous driving data catalog and natural-language image search',
        period: '2024.01 – 2025.09',
        stack: ['Python', 'TypeScript', 'NestJS', 'MySQL', 'Neo4j', 'Airflow', 'AWS S3', 'LangChain'],
        highlights: [
          {
            title: 'Knowledge graph + vector hybrid search',
            detail: '30% better search accuracy on a pre-sampled dataset. Registered patent and a conference poster',
          },
          {
            title: 'Loading large sensor datasets',
            detail: 'Linked 2.63M sensor files and 1.17M object annotations by their source IDs and loaded them in batches of 1,000',
          },
        ],
      },
      {
        id: 'sensor',
        name: 'Sensor data collection system for H*’s overseas sites',
        period: '2025.03 – 2025.06, maintained since',
        stack: ['Python', 'FastAPI', 'MySQL', 'MSSQL', 'AWS Lambda', 'EventBridge', 'Grafana'],
        highlights: [
          {
            title: 'Re-collecting missing data',
            detail: 'Per-minute readings used to be lost when the network dropped. Now only the missing minutes from the last 3 days are sent again',
          },
          {
            title: 'Response delay fix and load testing',
            detail: 'Respond right after auth and validation; save in the background. Tested concurrent sends with a virtual device emulator',
          },
        ],
      },
      {
        id: 'factory',
        name: 'Smart Factory real-time data ingestion pipeline',
        period: '2024.07 – 2024.10',
        stack: ['Python', 'Zenoh', 'AWS S3', 'InfluxDB', 'Airflow(MWAA)', 'ECS Fargate', 'GitHub Actions'],
        highlights: [
          {
            title: 'Real-time ingestion and a shared connector',
            detail: 'Stored field images and sensor data in S3 and InfluxDB over Pub/Sub. New devices are added by config only',
          },
          {
            title: 'Config delivery and deploy automation',
            detail: 'Removed the image rebuild on every new collection path, and ran build through ECS deploy in one go',
          },
        ],
      },
    ],
  },
  {
    company: 'Meta3DP',
    role: 'Machine Learning Engineer (Intern)',
    period: '2023.01 – 2023.05',
    projects: [
      {
        id: 'meta3dp',
        name: 'Print quality prediction for metal 3D printing',
        period: '2023.01 – 2023.05',
        stack: ['Python', 'Machine Learning'],
        highlights: [
          {
            title: 'Quality prediction service',
            detail: 'Built a service that predicts the quality of the finished part from images taken during printing',
          },
          {
            title: 'Feature extraction 50% faster',
            detail: 'Changed the algorithm that turns image features into a table',
          },
        ],
      },
    ],
  },
];

export const sideProjects: Job[] = [
  {
    company: 'Side project',
    role: 'AI service for video planning based on social media data',
    period: '2022.12 – 2024.05',
    projects: [
      {
        id: 'side',
        name: 'Social media data collection and search',
        period: '2022.12 – 2024.05',
        stack: ['Python', 'MySQL', 'AWS S3', 'Glue', 'Athena', 'OpenSearch'],
        highlights: [
          {
            title: 'Large-scale collection pipeline',
            detail: 'Crawling pipeline that collected 260K channels and 130M videos into MySQL',
          },
          {
            title: 'Separate stores by role',
            detail: 'Raw data in S3, analysis in Athena, search in OpenSearch, which removed the search delay',
          },
        ],
      },
    ],
  },
];

export const education: Entry[] = [
  { title: 'Chungnam National University, B.S. in Organic Materials Engineering', meta: '2011.03 – 2016.02' },
];

export const recognitions: Entry[] = [
  {
    title: 'Patent · Method and system for providing information using a full-text index that integrates a graph data structure and vector data',
    meta: 'KR 10-2649675 · Registered 2024.03 · Co-inventor',
  },
  {
    title: 'Paper · Developing hybrid search with a knowledge graph and vector search',
    meta: 'KICS Summer Conference 2025 · Poster',
  },
  {
    title: 'Award · Grand prize, 3D printing AI training data hackathon',
    meta: '3D Printing Research Association · 2022.12',
  },
];

export const certificates: Entry[] = [
  { title: 'Building RAG Apps Using MongoDB, Building AI Agents with MongoDB', meta: 'MongoDB · 2025.12' },
  { title: 'SQL Developer (SQLD)', meta: 'Korea Data Agency · 2023.04' },
  { title: 'Hands On Essentials - Data Warehouse', meta: 'Snowflake · 2023.04' },
];
