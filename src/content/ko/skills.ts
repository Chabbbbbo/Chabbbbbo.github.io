import type { SkillGroup } from '../types';

export const skills: SkillGroup[] = [
  { name: '언어·프레임워크', items: ['Python', 'FastAPI', 'Rust', 'axum', 'TypeScript', 'NestJS', 'SQL'] },
  { name: '데이터베이스', items: ['PostgreSQL', 'SQLite', 'MySQL', 'MSSQL', 'InfluxDB', 'Neo4j'] },
  { name: '수집·파이프라인', items: ['Apache Airflow', 'Zenoh Pub/Sub', 'DB 기반 작업 큐', 'Parquet'] },
  {
    name: '클라우드·인프라',
    items: ['AWS S3', 'ECS Fargate', 'ECR', 'Lambda', 'EventBridge', 'Secrets Manager', 'MWAA', 'Docker', 'GitHub Actions'],
  },
  { name: '검색', items: ['Vector Search', 'LangChain', 'OpenAI API', 'OpenSearch'] },
];
