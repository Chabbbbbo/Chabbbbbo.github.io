import type { SkillGroup } from '../types';

export const skills: SkillGroup[] = [
  { name: 'Languages · Frameworks', items: ['Python', 'FastAPI', 'Rust', 'axum', 'TypeScript', 'NestJS', 'SQL'] },
  { name: 'Databases', items: ['PostgreSQL', 'SQLite', 'MySQL', 'MSSQL', 'InfluxDB', 'Neo4j'] },
  { name: 'Ingestion · Pipelines', items: ['Apache Airflow', 'Zenoh Pub/Sub', 'DB-backed job queue', 'Parquet'] },
  {
    name: 'Cloud · Infrastructure',
    items: ['AWS S3', 'ECS Fargate', 'ECR', 'Lambda', 'EventBridge', 'Secrets Manager', 'MWAA', 'Docker', 'GitHub Actions'],
  },
  { name: 'Search', items: ['Vector Search', 'LangChain', 'OpenAI API', 'OpenSearch'] },
];
