import type { Content } from '@/content/types';

import s from './sections.module.css';

export function Contact({ c }: { c: Content }) {
  const { profile } = c;
  const links = profile.contacts.filter((c) => c.href);
  return (
    <section id="contact" className={s.section}>
      <h2 className={s.label}>{c.ui.nav.contact}</h2>
      <dl className={s.skills}>
        {links.map((c) => (
          <div key={c.label} className={s.skillRow}>
            <dt>{c.label}</dt>
            <dd>
              <a href={c.href} {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
                {c.text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <footer className={s.footer}>
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </section>
  );
}
