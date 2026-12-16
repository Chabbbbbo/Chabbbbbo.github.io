import type { Entry, Job } from '../types';

/** 최근 경력이 먼저 오도록 적는다. */
export const jobs: Job[] = [
  {
    company: '인텔렉투스',
    role: 'Data Engineer',
    period: '2023.08 – 현재',
    summary: '실시간 데이터와 분산 데이터의 수집부터 저장, 검색까지 이어지는 데이터 플랫폼 개발.',
    projects: [
      {
        id: 'ota',
        name: '엣지 기기 원격 업데이트 시스템 백엔드',
        period: '2026.07 – 현재',
        stack: ['Rust', 'axum', 'PostgreSQL', 'SQLite'],
        highlights: [
          {
            title: 'DB 기반 작업 큐',
            detail: '진행 보고로 lease를 연장해 큰 업데이트 파일을 받는 중에 작업이 회수되지 않게 함. 재시도 10회·4시간 상한, HTTP Range 이어받기',
          },
          {
            title: '폴링 조회 DB 왕복 9회 → 2회',
            detail: '문장 순서에 있던 규칙을 조건식으로 옮겨 CTE 한 문장으로 통합하고 트랜잭션 제거',
          },
          {
            title: '데드락 제거',
            detail: '상태 보고가 기기 테이블을 잠그지 않도록 구조를 바꿔 순환 대기 제거, 503 재시도 안내',
          },
        ],
      },
      {
        id: 'catalog',
        name: '자율주행 데이터 카탈로그·자연어 이미지 검색 플랫폼',
        period: '2024.01 – 2025.09',
        stack: ['Python', 'TypeScript', 'NestJS', 'MySQL', 'Neo4j', 'Airflow', 'AWS S3', 'LangChain'],
        highlights: [
          {
            title: '지식 그래프 + 벡터 하이브리드 검색',
            detail: '미리 샘플링한 데이터 기준 검색 정합성 30% 개선. 특허 등록, 학회 포스터 발표',
          },
          {
            title: '대용량 센서 데이터 적재',
            detail: '센서 파일 263만·객체 주석 117만 건을 원본 식별자로 연결해 1,000건 단위 배치로 적재',
          },
        ],
      },
      {
        id: 'sensor',
        name: 'H*사 해외 사업장 센서 데이터 수집 시스템',
        period: '2025.03 – 2025.06, 이후 유지보수',
        stack: ['Python', 'FastAPI', 'MySQL', 'MSSQL', 'AWS Lambda', 'EventBridge', 'Grafana'],
        highlights: [
          {
            title: '누락 데이터 재수집',
            detail: '통신이 끊기면 사라지던 1분 주기 측정값을 최근 3일 범위에서 빠진 분만 골라 다시 수신',
          },
          {
            title: '응답 지연 해소와 부하 시험',
            detail: '인증·검증 후 즉시 응답하고 저장은 백그라운드로 처리. 가상 장비 에뮬레이터로 동시 전송 시험',
          },
        ],
      },
      {
        id: 'factory',
        name: 'Smart Factory 실시간 데이터 수집 파이프라인',
        period: '2024.07 – 2024.10',
        stack: ['Python', 'Zenoh', 'AWS S3', 'InfluxDB', 'Airflow(MWAA)', 'ECS Fargate', 'GitHub Actions'],
        highlights: [
          {
            title: '실시간 수집과 공통 커넥터',
            detail: 'Pub/Sub으로 현장 이미지·센서 데이터를 S3와 InfluxDB에 저장. 새 장비는 설정만 바꿔 추가',
          },
          {
            title: '수집 설정 반영과 배포 자동화',
            detail: '수집 경로 등록마다 하던 이미지 재빌드를 없애고, 빌드부터 ECS 배포까지 한 번에 실행',
          },
        ],
      },
    ],
  },
  {
    company: 'Meta3DP',
    role: 'Machine Learning Engineer (인턴)',
    period: '2023.01 – 2023.05',
    projects: [
      {
        id: 'meta3dp',
        name: '금속 3D 프린팅 출력 품질 예측',
        period: '2023.01 – 2023.05',
        stack: ['Python', 'Machine Learning'],
        highlights: [
          {
            title: '품질 예측 서비스 개발',
            detail: '출력 중 촬영한 이미지로 완성품 품질을 예측하는 서비스 개발',
          },
          {
            title: '특징 추출 속도 50% 개선',
            detail: '이미지에서 특징 데이터를 뽑아 표로 만드는 알고리즘 변경',
          },
        ],
      },
    ],
  },
];

export const sideProjects: Job[] = [
  {
    company: '개인 프로젝트',
    role: '소셜미디어 데이터 기반 영상 기획 AI 서비스',
    period: '2022.12 – 2024.05',
    projects: [
      {
        id: 'side',
        name: '소셜미디어 데이터 수집·검색',
        period: '2022.12 – 2024.05',
        stack: ['Python', 'MySQL', 'AWS S3', 'Glue', 'Athena', 'OpenSearch'],
        highlights: [
          {
            title: '대용량 수집 파이프라인',
            detail: '채널 26만·영상 1.3억 건을 수집해 MySQL에 적재하는 크롤링 파이프라인',
          },
          {
            title: '저장소 역할 분리',
            detail: '원천 보관은 S3, 분석은 Athena, 검색은 OpenSearch로 나눠 검색 지연 해소',
          },
        ],
      },
    ],
  },
];

export const education: Entry[] = [
  { title: '충남대학교 유기소재공학과 학사', meta: '2011.03 – 2016.02' },
];

export const recognitions: Entry[] = [
  {
    title: '특허 · 그래프 자료 구조 및 벡터 데이터가 통합된 풀 텍스트 인덱스를 이용한 정보 제공 방법 및 시스템',
    meta: '10-2649675 · 2024.03 등록 · 공동 발명',
  },
  {
    title: '논문 · Knowledge Graph와 Vector Search를 활용한 하이브리드 검색 기능 개발',
    meta: '2025 한국통신학회 하계학술대회 · 포스터',
  },
  {
    title: '수상 · 3D 프린팅 인공지능 학습데이터 활용 해커톤 대상',
    meta: '3D프린팅연구조합 · 2022.12',
  },
];

export const certificates: Entry[] = [
  { title: 'Building RAG Apps Using MongoDB, Building AI Agents with MongoDB', meta: 'MongoDB · 2025.12' },
  { title: 'SQL 개발자', meta: '한국데이터산업진흥원 · 2023.04' },
  { title: 'Hands On Essentials - Data Warehouse', meta: 'Snowflake · 2023.04' },
];
