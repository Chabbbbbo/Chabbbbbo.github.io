import s from '../figures.module.css';

export type BarRow = {
  label: string;
  before: { value: number; text: string; note?: string };
  after: { value: number; text: string; note?: string };
};

/** 항목마다 전·후 값을 가로 막대 두 개로 비교한다. 막대 길이는 항목 안에서만 비교한다. */
export function Bars({ rows, caption }: { rows: BarRow[]; caption?: string }) {
  return (
    <figure className={s.figure}>
      <div className={s.bars}>
        {rows.map((r) => {
          const max = Math.max(r.before.value, r.after.value) || 1;
          return (
            <div key={r.label} className={s.barGroup}>
              <div className={s.barLabel}>{r.label}</div>
              {(['before', 'after'] as const).map((k) => {
                const v = r[k];
                // 0이 아닌 아주 작은 값도 보이도록 최소 폭을 둔다.
                const pct = v.value === 0 ? 0 : Math.max((v.value / max) * 100, 0.8);
                return (
                  <div key={k} className={s.barRow}>
                    <span className={s.barKey}>{v.note ?? (k === 'before' ? '전' : '후')}</span>
                    <span className={s.barTrack}>
                      <span className={`${s.bar} ${s[`bar-${k}`]}`} style={{ width: `${pct}%` }} />
                    </span>
                    <span className={`${s.barValue} ${s[`value-${k}`]}`}>{v.text}</span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}
