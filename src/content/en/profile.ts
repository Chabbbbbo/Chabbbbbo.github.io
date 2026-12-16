import type { Profile } from '../types';

export const profile: Profile = {
  name: 'Bogyeong Cha',
  nameAlt: '차보경',
  title: 'Data Engineer',
  location: 'Hwaseong, Korea',
  headline: 'I build systems that collect data from field equipment, store it, and make it searchable.',
  intro: [
    'At Intellectus, I developed a sensor data collection server, a real-time ingestion pipeline, a search platform for autonomous driving data, and the backend of a remote update system for edge devices.',
    'I focus on designs where data is not lost and the database does not stall, even when many devices send at once or the network drops. Instead of adding rules that people must follow, I look for a structure that does not need the rule, and I measure with reproduction data before I change anything.',
  ],
  contacts: [
    { label: 'Email', href: 'mailto:cbkyeong@gmail.com', text: 'cbkyeong@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/Chabbbbbo', text: 'github.com/Chabbbbbo' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chabogyeong', text: 'linkedin.com/in/chabogyeong' },
    { label: 'Blog', href: '', text: '' },
  ],
};
