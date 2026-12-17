import { Figure } from '@/components/figures/registry';
import type { Case, Content, Lang, Table, Ui } from '@/content/types';

import s from './sections.module.css';

export function Projects({ c, lang }: { c: Content; lang: Lang }) {
  return (
    <section id="projects" className={s.section}>
      <h2 className={s.label}>{c.ui.nav.projects}</h2>
      <p className={s.para}>{c.ui.projectsIntro}</p>
      {c.projects.map((project) => (
        <article key={project.id} id={`project-${project.id}`} className={s.project}>
          <header className={s.projectHead}>
            <h3 className={s.projectName}>{project.name}</h3>
            <p className={s.projectMeta}>
              <span>{project.period}</span>
              <span>{project.role}</span>
              <span>{project.stack.join(' · ')}</span>
            </p>
            <p className={s.para}>{project.summary}</p>
          </header>
          {project.overview && (
            <div className={s.overview}>
              <Figure id={project.overview} lang={lang} />
            </div>
          )}
          <div className={s.cases}>
            {project.cases.map((item, i) => (
              <CaseItem key={item.id} item={item} open={i === 0} ui={c.ui} lang={lang} />
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}

function CaseItem({ item, open, ui, lang }: { item: Case; open: boolean; ui: Ui; lang: Lang }) {
  return (
    <details className={s.case} open={open} id={item.id}>
      <summary className={s.caseSummary}>
        <span className={s.caseTitle}>{item.title}</span>
        <span className={s.caseMetric}>{item.metric}</span>
      </summary>
      <div className={s.caseBody}>
        <dl className={s.psr}>
          <dt>{ui.problem}</dt>
          <dd>{item.problem}</dd>
          <dt>{ui.solution}</dt>
          <dd>{item.solution}</dd>
        </dl>
        {item.figure && <Figure id={item.figure} lang={lang} />}
        {item.table && <CaseTable table={item.table} />}
        {item.result && (
          <dl className={s.psr}>
            <dt>{ui.result}</dt>
            <dd>{item.result}</dd>
          </dl>
        )}
      </div>
    </details>
  );
}

function CaseTable({ table }: { table: Table }) {
  return (
    <div className={s.tableWrap}>
      <table className={s.table}>
        <thead>
          <tr>
            {table.head.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (i === 0 ? <th key={i}>{cell}</th> : <td key={i}>{cell}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
