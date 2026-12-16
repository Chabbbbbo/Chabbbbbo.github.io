import s from '../figures.module.css';
import type { Tone } from './svg';

export type Link = { label: string; sub?: string; tone?: Tone };

/** 왼쪽에서 오른쪽으로 이어지는 단계. 좁은 화면에서는 위에서 아래로 쌓인다. */
export function Chain({ steps, caption }: { steps: Link[]; caption?: string }) {
  return (
    <figure className={s.figure}>
      <ol className={s.chain}>
        {steps.map((st, i) => (
          <li key={i} className={st.tone ? s[`chip-${st.tone}`] : undefined}>
            <span className={s.chipLabel}>{st.label}</span>
            {st.sub && <span className={s.chipSub}>{st.sub}</span>}
          </li>
        ))}
      </ol>
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}
