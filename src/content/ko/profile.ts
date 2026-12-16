import type { Profile } from '../types';

export const profile: Profile = {
  name: '차보경',
  nameAlt: 'Bogyeong Cha',
  title: 'Data Engineer',
  location: '경기도 화성',
  headline: '현장 장비가 보내는 데이터를 받아 쌓고, 찾을 수 있게 만드는 일을 합니다.',
  intro: [
    '인텔렉투스에서 센서 수집 서버, 실시간 수집 파이프라인, 자율주행 데이터 검색 플랫폼, 엣지 기기 원격 업데이트 백엔드를 개발했습니다.',
    '장비가 한꺼번에 몰리거나 통신이 끊기는 상황에서도 데이터가 빠지지 않고, DB가 멈추지 않는 구조를 만드는 데 집중합니다. 지켜야 할 규칙을 늘리기보다 규칙이 필요 없는 구조를 찾고, 바꾸기 전에는 재현 데이터로 먼저 잽니다.',
  ],
  contacts: [
    { label: 'Email', href: 'mailto:cbkyeong@gmail.com', text: 'cbkyeong@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/Chabbbbbo', text: 'github.com/Chabbbbbo' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chabogyeong', text: 'linkedin.com/in/chabogyeong' },
    { label: 'Blog', href: '', text: '' },
  ],
};
