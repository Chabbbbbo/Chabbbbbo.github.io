import type { SkillGroup } from '../types';

export const skills: SkillGroup[] = [
  { name: '언어·프레임워크', items: ['Python', 'FastAPI', 'TypeScript', 'NestJS', 'Rust'] },
  { name: '데이터베이스', items: ['PostgreSQL', 'SQLite', 'MySQL', 'MSSQL', 'Neo4j', 'InfluxDB'] },
  { name: '수집·파이프라인', items: ['Apache Airflow(MWAA)', 'Zenoh(pub/sub)', 'DB 기반 작업 큐', 'Parquet'] },
  {
    name: '클라우드·인프라',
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
  { name: '검색', items: ['벡터 검색(임베딩)', '지식 그래프', 'LangChain', 'OpenAI API', 'OpenSearch'] },
];
