'use client';

import { useState, type ReactNode } from 'react';

import type { Lang } from '@/content/types';

import s from '../figures.module.css';

const LABELS: Record<Lang, [string, string]> = { ko: ['전', '후'], en: ['Before', 'After'] };

/** 같은 자리에서 전·후 그림을 바꿔 보는 상자. 처음에는 "전"을 보여 준다. */
export function BeforeAfter({
  before,
  after,
  lang,
}: {
  before: ReactNode;
  after: ReactNode;
  lang: Lang;
}) {
  const labels = LABELS[lang];
  const [showAfter, setShowAfter] = useState(false);
  return (
    <div className={s.ba}>
      <div className={s.baTabs} role="tablist">
        {labels.map((l, i) => {
          const active = showAfter === (i === 1);
          return (
            <button
              key={l}
              type="button"
              role="tab"
              aria-selected={active}
              className={`${s.baTab} ${i === 0 ? s.baBefore : s.baAfter}`}
              onClick={() => setShowAfter(i === 1)}
            >
              {l}
            </button>
          );
        })}
      </div>
      <div className={s.baBody} role="tabpanel">
        {showAfter ? after : before}
      </div>
    </div>
  );
}
