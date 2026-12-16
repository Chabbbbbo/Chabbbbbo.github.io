'use client';

import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';

import type { Ui } from '@/content/types';

import styles from './Header.module.css';

export type Section = { id: string; label: string };

export function Header({ name, sections, ui }: { name: string; sections: Section[]; ui: Ui }) {
  const current = useCurrentSection(sections);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <a className={styles.name} href="#top">
          {name}
        </a>
        <nav className={styles.nav} aria-label={ui.navLabel}>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={current === s.id ? 'true' : undefined}>
              {s.label}
            </a>
          ))}
        </nav>
        <div className={styles.tools}>
          <a className={styles.lang} href={ui.otherLang.href} aria-label={ui.otherLang.label} hrefLang={ui.otherLang.href === '/' ? 'ko' : 'en'}>
            {ui.otherLang.text}
          </a>
          <ThemeToggle ui={ui} />
        </div>
      </div>
    </header>
  );
}

/** 화면 가운데 근처에 걸친 섹션을 현재 위치로 본다. */
function useCurrentSection(sections: Section[]) {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id);
        }
      },
      { rootMargin: '-35% 0px -60% 0px' },
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sections]);

  return current;
}

function ThemeToggle({ ui }: { ui: Ui }) {
  const { resolvedTheme, setTheme } = useTheme();
  // 서버에서는 테마를 모르므로, 브라우저에서 붙은 뒤에만 글자를 정한다.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const dark = mounted && resolvedTheme === 'dark';
  return (
    <button
      type="button"
      className={styles.theme}
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? ui.themeToLight : ui.themeToDark}
    >
      {mounted ? (dark ? 'Light' : 'Dark') : ' '}
    </button>
  );
}
