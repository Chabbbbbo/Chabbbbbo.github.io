import type { ReactNode } from 'react';

import s from '../figures.module.css';
import { textWidth, type Tone } from './svg';

export type Msg = { from: string; to: string; text: string; reply?: boolean; tone?: Tone };
export type Step =
  | ({ kind: 'msg' } & Msg)
  | { kind: 'note'; over: [string, string]; text: string; tone?: Tone }
  | { kind: 'self'; at: string; text: string; tone?: Tone }
  | { kind: 'loop'; text: string; steps: Msg[] };

const ROW = 38;
const HEAD = 44;

/** 참여자를 세로 선으로 두고, 위에서 아래로 주고받는 메시지를 그리는 그림 */
export function Sequence({
  actors,
  steps,
  width = 640,
  label,
}: {
  actors: { id: string; label: string }[];
  steps: Step[];
  width?: number;
  label: string;
}) {
  const gap = width / actors.length;
  const xOf = new Map(actors.map((a, i) => [a.id, gap * i + gap / 2]));
  const x = (id: string) => xOf.get(id) ?? 0;

  // 줄 수를 먼저 세어 전체 높이를 정한다. 반복 구간은 위아래 여백으로 한 줄씩 더 쓴다.
  const rows = steps.reduce((n, st) => n + (st.kind === 'loop' ? st.steps.length + 1 : 1), 0);
  const height = HEAD + rows * ROW + 24;

  let y = HEAD + 10;
  const drawn: ReactNode[] = [];

  const message = (m: Msg, key: string, top: number) => {
    const x1 = x(m.from);
    const x2 = x(m.to);
    const tone = m.tone ?? 'plain';
    const dir = Math.sign(x2 - x1);
    return (
      <g key={key} className={s[`edge-${tone}`]}>
        <line
          x1={x1}
          y1={top + 14}
          x2={x2 - dir * 3}
          y2={top + 14}
          strokeDasharray={m.reply ? '5 4' : undefined}
          markerEnd={`url(#arrow-${tone})`}
        />
        <text className={s.seqText} x={(x1 + x2) / 2} y={top + 8} textAnchor="middle">
          {m.text}
        </text>
      </g>
    );
  };

  steps.forEach((st, i) => {
    if (st.kind === 'msg') {
      drawn.push(message(st, `m${i}`, y));
      y += ROW;
    } else if (st.kind === 'self') {
      const cx = x(st.at);
      const w = textWidth(st.text, 12) + 16;
      drawn.push(
        <g key={`s${i}`} className={`${s.note} ${st.tone ? s[`tone-${st.tone}`] : ''}`}>
          <rect x={cx - w / 2} y={y + 2} width={w} height={24} />
          <text x={cx} y={y + 18} textAnchor="middle">
            {st.text}
          </text>
        </g>,
      );
      y += ROW;
    } else if (st.kind === 'note') {
      const a = x(st.over[0]);
      const b = x(st.over[1]);
      const left = Math.min(a, b) - 40;
      const w = Math.abs(b - a) + 80;
      drawn.push(
        <g key={`n${i}`} className={`${s.note} ${st.tone ? s[`tone-${st.tone}`] : ''}`}>
          <rect x={left} y={y + 2} width={w} height={24} />
          <text x={left + w / 2} y={y + 18} textAnchor="middle">
            {st.text}
          </text>
        </g>,
      );
      y += ROW;
    } else {
      const top = y;
      y += 18;
      st.steps.forEach((m, j) => {
        drawn.push(message(m, `l${i}-${j}`, y));
        y += ROW;
      });
      const xs = st.steps.flatMap((m) => [x(m.from), x(m.to)]);
      const left = Math.min(...xs) - 50;
      const right = Math.max(...xs) + 50;
      drawn.push(
        <g key={`loop${i}`} className={s.loop}>
          <rect x={left} y={top} width={right - left} height={y - top + 2} />
          <text x={left + 8} y={top + 13}>
            {st.text}
          </text>
        </g>,
      );
      y += ROW - 18;
    }
  });

  return (
    <figure className={s.figure}>
      <div className={s.scroll}>
        <svg className={s.svg} viewBox={`0 0 ${width} ${height}`} style={{ minWidth: 560 }} role="img" aria-label={label}>
          {actors.map((a) => (
            <g key={a.id} className={s.actor}>
              <line x1={x(a.id)} y1={HEAD - 8} x2={x(a.id)} y2={height - 8} />
              <text x={x(a.id)} y={18} textAnchor="middle">
                {a.label}
              </text>
            </g>
          ))}
          {drawn}
        </svg>
      </div>
    </figure>
  );
}
