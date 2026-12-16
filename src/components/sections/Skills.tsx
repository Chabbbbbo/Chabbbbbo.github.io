import type { Content } from '@/content/types';

import s from './sections.module.css';

export function Skills({ c }: { c: Content }) {
  return (
    <section id="skills" className={s.section}>
      <h2 className={s.label}>{c.ui.nav.skills}</h2>
      <dl className={s.skills}>
        {c.skills.map((g) => (
          <div key={g.name} className={s.skillRow}>
            <dt>{g.name}</dt>
            <dd>{g.items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
