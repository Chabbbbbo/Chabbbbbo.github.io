export type Tone = 'plain' | 'before' | 'after' | 'muted';

const TONES: Tone[] = ['plain', 'before', 'after', 'muted'];

/** 한글은 글자 크기만큼, 영문·숫자는 그 절반 남짓을 차지한다고 보고 글자 폭을 어림한다. */
export function textWidth(text: string, size: number) {
  let w = 0;
  for (const ch of text) {
    w += /[ᄀ-ᇿ㄰-㆏가-힣]/.test(ch) ? size : size * 0.58;
  }
  return w;
}

export function lines(text: string) {
  return text.split('\n');
}

/**
 * 모든 그림이 같이 쓰는 화살촉. 페이지에 한 번만 넣고 url(#arrow-…)로 가리킨다.
 * 색은 CSS 변수라서 다크 모드로 바뀌면 화살촉도 같이 바뀐다.
 */
export function SvgDefs() {
  const color: Record<Tone, string> = {
    plain: 'var(--fg)',
    before: 'var(--before)',
    after: 'var(--after)',
    muted: 'var(--faint)',
  };
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
      <defs>
        {TONES.map((t) => (
          <marker
            key={t}
            id={`arrow-${t}`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 1 L9 5 L0 9 z" fill={color[t]} />
          </marker>
        ))}
      </defs>
    </svg>
  );
}
