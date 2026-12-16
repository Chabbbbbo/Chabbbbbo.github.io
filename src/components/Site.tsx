import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';

import { SvgDefs } from '@/components/figures/primitives/svg';
import { Header, type Section } from '@/components/Header';
import { About } from '@/components/sections/About';
import { Career } from '@/components/sections/Career';
import { Contact } from '@/components/sections/Contact';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { content } from '@/content';
import type { Lang } from '@/content/types';

/** 언어별 라우트(app/(ko), app/(en))가 같이 쓰는 문서 틀, 본문, 메타데이터 */

export function siteMetadata(lang: Lang): Metadata {
  const { profile } = content[lang];
  const title = `${profile.name} | ${profile.title}`;
  return {
    metadataBase: new URL('https://chabbbbbo.github.io'),
    title,
    description: profile.headline,
    // 검색 엔진에 두 페이지가 같은 내용의 언어별 버전임을 알린다.
    alternates: { canonical: lang === 'ko' ? '/' : '/en/', languages: { ko: '/', en: '/en/' } },
    openGraph: { title, description: profile.headline, type: 'website', locale: lang === 'ko' ? 'ko_KR' : 'en_US' },
  };
}

export function SiteRoot({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    // next-themes가 data-theme 속성을 브라우저에서 바꾸므로 서버 HTML과의 차이를 허용한다.
    <html lang={lang} suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css"
        />
      </head>
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

export function SitePage({ lang }: { lang: Lang }) {
  const c = content[lang];
  const sections: Section[] = (['about', 'career', 'projects', 'skills', 'contact'] as const).map((id) => ({
    id,
    label: c.ui.nav[id],
  }));
  return (
    <>
      <a className="skip" href="#about">
        {c.ui.skip}
      </a>
      <SvgDefs />
      <Header name={c.profile.name} sections={sections} ui={c.ui} />
      <main id="top">
        <About c={c} />
        <Career c={c} />
        <Projects c={c} lang={lang} />
        <Skills c={c} />
        <Contact c={c} />
      </main>
    </>
  );
}
