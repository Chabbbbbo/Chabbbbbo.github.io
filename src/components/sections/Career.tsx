import type { Content, Entry, Job } from '@/content/types';

import s from './sections.module.css';

export function Career({ c }: { c: Content }) {
  // 포트폴리오 사례가 있는 프로젝트만 "사례 보기" 링크를 단다.
  const withCases = new Set(c.projects.map((p) => p.id));
  return (
    <section id="career" className={s.section}>
      <h2 className={s.label}>{c.ui.nav.career}</h2>
      <ol className={s.jobs}>
        {c.jobs.map((job) => (
          <JobItem key={job.company} job={job} withCases={withCases} seeCases={c.ui.seeCases} />
        ))}
      </ol>

      <div className={s.entryGrid}>
        <EntryList title={c.ui.education} entries={c.education} />
        <EntryList title={c.ui.awards} entries={c.awards} />
        <EntryList title={c.ui.languages} entries={c.languages} />
      </div>
    </section>
  );
}

function JobItem({ job, withCases, seeCases }: { job: Job; withCases: Set<string>; seeCases: string }) {
  return (
    <li className={s.job}>
      <div className={s.when}>{job.period}</div>
      <div>
        <h3 className={s.company}>{job.company}</h3>
        <p className={s.role}>{job.role}</p>
        {job.projects.length > 0 && (
          <ul className={s.careerProjects}>
            {job.projects.map((p) => (
              <li key={p.id}>
                <div className={s.cpHead}>
                  <span className={s.cpName}>{p.name}</span>
                  <span className={s.cpPeriod}>{p.period}</span>
                </div>
                <ul className={s.highlights}>
                  {p.highlights.map((h) => (
                    <li key={h.title}>
                      <strong>{h.title}</strong>
                      <span className={s.hlDetail}>{h.detail}</span>
                    </li>
                  ))}
                </ul>
                <div className={s.cpFoot}>
                  <span className={s.stack}>{p.stack.join(' · ')}</span>
                  {withCases.has(p.id) && (
                    <a className={s.more} href={`#project-${p.id}`}>
                      {seeCases}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

function EntryList({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <div>
      <h3 className={s.subLabel}>{title}</h3>
      <ul className={s.entries}>
        {entries.map((e) => (
          <li key={e.title}>
            <span>{e.title}</span>
            <span className={s.entryMeta}>{e.meta}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
