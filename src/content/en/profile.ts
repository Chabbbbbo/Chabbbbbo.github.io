import type { Profile } from '../types';

export const profile: Profile = {
  name: 'Bogyeong Cha',
  nameAlt: '차보경',
  title: 'Data Engineer · Software Engineer',
  location: 'Hwaseong, Korea',
  headline:
    'I have built servers that receive and store data sent by field equipment, and the backend of a deployment system that pushes updates to devices.',
  intro: [
    'I designed and ran a 1-minute sensor collection server on my own with Python and FastAPI, and I am building the backend of a remote update (OTA) system for edge devices with Rust and PostgreSQL. Along the way I have improved stability through testing and raised the operating quality of data pipelines.',
    'I focus on robust designs that lose no data and keep the database running even when data arrives all at once or the network drops. I like turning business needs and user context into system design, and finding simpler logic to improve a structure.',
  ],
  contacts: [
    { label: 'Email', href: 'mailto:cbkyeong@gmail.com', text: 'cbkyeong@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/Chabbbbbo', text: 'github.com/Chabbbbbo' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chabogyeong', text: 'linkedin.com/in/chabogyeong' },
    { label: 'Blog', href: '', text: '' },
  ],
};
