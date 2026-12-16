import type { Content } from '@/content/types';

import s from './sections.module.css';

export function About({ c }: { c: Content }) {
  const { profile } = c;
  return (
    <>
      <div className={s.hero}>
        <h1>{profile.name}</h1>
        <p className={s.heroMeta}>
          {profile.title} <span aria-hidden>·</span> {profile.nameAlt} <span aria-hidden>·</span> {profile.location}
        </p>
      </div>
      <section id="about" className={s.section}>
        <h2 className={s.label}>{c.ui.nav.about}</h2>
        <p className={s.lead}>{profile.headline}</p>
        {profile.intro.map((p) => (
          <p key={p} className={s.para}>
            {p}
          </p>
        ))}
      </section>
    </>
  );
}
