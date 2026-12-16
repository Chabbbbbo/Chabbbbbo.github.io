import type { FigureId } from '@/components/figures/registry';

export type Link = { label: string; href: string; text: string };

export type Profile = {
  name: string;
  /** 다른 언어로 쓴 이름. 한국어 페이지에는 영문 이름, 영어 페이지에는 한글 이름 */
  nameAlt: string;
  title: string;
  location: string;
  headline: string;
  intro: string[];
  /** href가 빈 문자열이면 화면에 표시하지 않는다. */
  contacts: Link[];
};

export type Highlight = { title: string; detail: string };

export type CareerProject = {
  id: string;
  name: string;
  period: string;
  stack: string[];
  highlights: Highlight[];
};

export type Job = {
  company: string;
  role: string;
  period: string;
  summary?: string;
  projects: CareerProject[];
};

export type Table = { head: string[]; rows: string[][] };

export type Case = {
  id: string;
  title: string;
  /** 접힌 상태에서도 보이는 결과 한 줄 */
  metric: string;
  problem: string;
  solution: string;
  result?: string;
  table?: Table;
  figure?: FigureId;
};

export type Project = {
  id: string;
  name: string;
  period: string;
  stack: string[];
  summary: string;
  overview?: FigureId;
  cases: Case[];
};

export type SkillGroup = { name: string; items: string[] };

export type Entry = { title: string; meta: string };

/** 사이트가 지원하는 언어. 한국어는 `/`, 영어는 `/en/`에 나온다. */
export type Lang = 'ko' | 'en';

/** 내용 데이터가 아닌 화면 고정 문구 */
export type Ui = {
  skip: string;
  nav: { about: string; career: string; projects: string; skills: string; contact: string };
  navLabel: string;
  themeToDark: string;
  themeToLight: string;
  /** 다른 언어 페이지로 가는 링크 */
  otherLang: { text: string; href: string; label: string };
  sideProjects: string;
  education: string;
  recognitions: string;
  certificates: string;
  seeCases: string;
  projectsIntro: string;
  problem: string;
  solution: string;
  result: string;
};

/** 한 언어의 페이지를 그리는 데 필요한 내용 전체 */
export type Content = {
  ui: Ui;
  profile: Profile;
  jobs: Job[];
  sideProjects: Job[];
  education: Entry[];
  recognitions: Entry[];
  certificates: Entry[];
  projects: Project[];
  skills: SkillGroup[];
};
