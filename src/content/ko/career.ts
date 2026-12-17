import type { Entry, Job } from '../types';

/** 최근 경력이 먼저 오도록 적는다. 프로젝트는 이력서 순서를 따른다. */
export const jobs: Job[] = [
  {
    company: '인텔렉투스',
    role: 'Data Engineer · 주임',
    period: '2023.08 – 재직중',
    projects: [
      {
        id: 'ota',
        name: '엣지 기기 원격 업데이트 시스템(OTA) 백엔드',
        period: '2026.07 – 2026.12',
        stack: ['Rust', 'PostgreSQL', 'SQLite'],
        highlights: [
          { title: '기기 폴링 쿼리 최적화', detail: 'PostgreSQL 왕복 9회 → 2-3회' },
          { title: '데드락 제거', detail: '순환 대기 구조 제거' },
          { title: '쓰기 부하와 인덱스 크기 감소', detail: '데드 튜플 2만 개 → 0개, 인덱스 1,880 kB → 16 kB' },
        ],
      },
      {
        id: 'sensor',
        name: 'H*사 해외 사업장 센서 데이터 수집 시스템',
        period: '2025.03 – 2025.06',
        stack: ['Python', 'FastAPI', 'MySQL', 'MSSQL', 'AWS Lambda'],
        highlights: [
          { title: '누락 데이터 재수집 구조 설계', detail: '최근 3일 누락분 재수집' },
          { title: '응답 경로에서 DB 저장 분리', detail: '즉시 응답, 부하 시험' },
        ],
      },
      {
        id: 'factory',
        name: 'Smart Factory 실시간 데이터 수집 파이프라인',
        period: '2024.07 – 2024.10',
        stack: ['Python', 'Airflow', 'Zenoh', 'AWS', 'GitHub Actions'],
        highlights: [
          { title: '발행·구독(pub/sub) 기반 수집', detail: '설정 변경만으로 장비 추가' },
          { title: '수집 설정과 이미지 분리', detail: '이미지 재빌드 제거' },
          { title: '이벤트 기반 수집 워크플로', detail: '등록 → 기동 → 상태 보고' },
        ],
      },
      {
        id: 'catalog',
        name: '자율주행 데이터 카탈로그·자연어 이미지 검색 플랫폼',
        period: '2024.01 – 2025.09',
        stack: ['Python', 'NestJS', 'MySQL', 'Neo4j', 'Airflow', 'AWS'],
        highlights: [
          { title: '지식 그래프·벡터 검색 결합', detail: '검색 정합성 30% 개선' },
          { title: '대용량 그래프 모델링과 적재', detail: '센서 파일 263만 · 라벨 117만' },
          { title: '서로 다른 데이터셋의 라벨 형식 통일', detail: '별도 데이터셋 300만 건 변환' },
          { title: 'S3 객체 메타데이터 색인', detail: '객체 단위 식별' },
        ],
      },
    ],
  },
  {
    company: '(주)Meta3DP',
    role: '인턴 · Machine Learning Engineer',
    period: '2023.01 – 2023.05',
    projects: [],
  },
];

export const education: Entry[] = [
  { title: '충남대학교 유기소재ㆍ섬유시스템공학과 학사', meta: '2011.03 – 2016.02' },
];

export const awards: Entry[] = [
  { title: '3D 프린팅 인공지능 학습데이터 활용 해커톤 대상', meta: '3D프린팅연구조합 · 2022.12' },
  { title: 'SQL 개발자', meta: '한국데이터산업진흥원 · 2023.04' },
];

export const languages: Entry[] = [
  { title: '영어', meta: '일상 회화' },
  { title: '일본어', meta: '일상 회화' },
];
