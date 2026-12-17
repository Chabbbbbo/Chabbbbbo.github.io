import type { SkillGroup } from '../types';

export const skills: SkillGroup[] = [
  { name: 'Languages · Frameworks', items: ['Python', 'FastAPI', 'TypeScript', 'NestJS', 'Rust'] },
  { name: 'Databases', items: ['PostgreSQL', 'SQLite', 'MySQL', 'MSSQL', 'Neo4j', 'InfluxDB'] },
  { name: 'Ingestion · Pipelines', items: ['Apache Airflow (MWAA)', 'Zenoh (pub/sub)', 'DB-backed job queue', 'Parquet'] },
  {
    name: 'Cloud · Infrastructure',
    items: [
      'AWS S3',
      'Lambda',
      'EventBridge',
      'ECS Fargate',
      'ECR',
      'Secrets Manager',
      'Glue',
      'Athena',
      'Docker',
      'GitHub Actions',
    ],
  },
  { name: 'Search', items: ['Vector search (embeddings)', 'Knowledge graph', 'LangChain', 'OpenAI API', 'OpenSearch'] },
];
