import type { Profile } from '../types';

export const profile: Profile = {
  name: '차보경',
  nameAlt: 'Bogyeong Cha',
  title: 'Data Engineer · Software Engineer',
  location: '경기도 화성',
  headline: '현장 장비가 보내는 데이터를 받아 저장하는 서버, 기기에 업데이트를 내려보내는 배포 시스템 백엔드를 개발해 왔습니다.',
  intro: [
    'Python과 FastAPI로 1분 주기 센서 수집 서버를 단독으로 설계·운영하고, Rust와 PostgreSQL로 엣지 기기 원격 업데이트(OTA) 백엔드를 개발하고 있으며 테스트를 통한 안정성 향상과 파이프라인 운영 품질을 개선해 왔습니다.',
    '데이터가 한꺼번에 몰리거나 통신이 끊기는 상황에서도 유실 데이터 없이 DB가 멈추지 않는 견고한 구조를 만드는 데 집중합니다. 비즈니스 요구와 사용자 맥락을 시스템 설계로 구체화하고, 간결한 로직을 찾아 구조 개선하는 것을 좋아합니다.',
  ],
  contacts: [
    { label: 'Email', href: 'mailto:cbkyeong@gmail.com', text: 'cbkyeong@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/Chabbbbbo', text: 'github.com/Chabbbbbo' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chabogyeong', text: 'linkedin.com/in/chabogyeong' },
    { label: 'Blog', href: '', text: '' },
  ],
};
