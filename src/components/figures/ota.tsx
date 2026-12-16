import type { Lang } from '@/content/types';

import s from './figures.module.css';
import { Bars } from './primitives/Bars';
import { BeforeAfter } from './primitives/BeforeAfter';
import { Diagram, type DNode } from './primitives/Diagram';

type P = { lang: Lang };

const ko = {
  overview: {
    label: '운영자가 배포를 요청하면 명령이 큐에 쌓이고, 기기가 폴링으로 가져가 객체 저장소에서 파일을 받는 흐름',
    op: '운영자',
    queue: '명령 큐',
    device: '기기',
    store: '객체 저장소',
    deploy: '배포 요청',
    poll: '폴링 · 진행 보고',
    command: '명령',
    fetch: '파일 받기',
  },
  trips: {
    label: '폴링 한 번의 DB 왕복 수가 9, 7, 6, 2회로 줄어든 단계',
    why: ['처음', '중복 조회 제거', '접속 기록과 보고 대조 통합', '만료·가져가기·배달 기록을 CTE 한 문장으로'],
    caption: '네모 하나가 DB 왕복 한 번. 할 일이 없는 폴링 기준.',
  },
  deadlock: {
    claim: '명령 가져가기',
    report: '상태 보고',
    devices: '기기 테이블',
    commands: '명령 테이블',
    lock: '잠금',
    wait: '대기',
    beforeLabel: '명령 가져가기는 기기 테이블을 잠근 채 명령 테이블을 기다리고, 상태 보고는 명령 테이블을 잠근 채 기기 테이블을 기다리는 순환',
    beforeCaption: '두 요청이 서로가 가진 잠금을 기다리며 멈춤.',
    afterLabel: '상태 보고는 명령 테이블만 잠가 순환이 없음',
    afterCaption: '상태 보고는 기기 테이블을 잠그지 않음. 생존 여부는 조회할 때 계산.',
  },
  lease: {
    download: '다운로드',
    beforeLabel: '정해진 lease 시간이 끝나 받는 도중에 명령이 회수됨',
    restart: '받던 파일을 처음부터 다시',
    fixed: '정해진 시간',
    expire: '만료 → 회수',
    beforeNote: '큰 번들일수록 lease 안에 다 받지 못함',
    afterLabel: '진행 보고가 올 때마다 lease가 연장되어 끝까지 받음',
    done: '완료',
    extend: '진행 보고마다 연장',
    afterNote: '상한: 재시도 10회 · 작업 4시간. 끊기면 HTTP Range로 받은 부분 이후부터',
  },
  bloat: {
    caption: '재현 시험: 기기 1,000대가 100초 동안 폴링. 인덱스는 끝난 명령 20만·대기 50건 기준.',
    dead: '버려진 행',
    deadBefore: '2만 개',
    deadAfter: '0개',
    table: '테이블 크기',
    index: '인덱스 크기',
  },
  regression: {
    caption: '재현 데이터: 명령 20만 행, 기기 1,000대. 8.7초 상태는 배포된 적 없음.',
    row: 'Heartbeat 조회 시간',
    before: '8.7초',
    beforeNote: '조건만 바꿈',
    afterNote: '전용 인덱스',
  },
  reuse: {
    file: '파일',
    config: '설정 파일',
    reused: '재사용 · 해시 일치',
    sent: '33바이트 전송',
    caption: '실기기 시험. 새 배포의 파일 4개 중 바뀐 설정 파일만 받음.',
  },
};

const en: typeof ko = {
  overview: {
    label: 'An operator requests a deployment, the command goes into a queue, and a device picks it up by polling and downloads files from object storage',
    op: 'Operator',
    queue: 'Command queue',
    device: 'Device',
    store: 'Object storage',
    deploy: 'Deploy request',
    poll: 'Poll · progress',
    command: 'Command',
    fetch: 'Download',
  },
  trips: {
    label: 'DB round trips per poll reduced from 9 to 7, 6, and 2',
    why: ['Start', 'Removed duplicate reads', 'Merged last-seen and report checks', 'Expire, claim, and delivery log in one CTE'],
    caption: 'One box is one DB round trip. Measured on a poll with nothing to do.',
  },
  deadlock: {
    claim: 'Claim command',
    report: 'Status report',
    devices: 'devices table',
    commands: 'commands table',
    lock: 'lock',
    wait: 'wait',
    beforeLabel: 'Claim holds the devices lock and waits for commands, while the status report holds the commands lock and waits for devices',
    beforeCaption: 'Each request waits for the lock the other holds.',
    afterLabel: 'The status report locks only the commands table, so there is no cycle',
    afterCaption: 'Status reports no longer lock the devices table. Liveness is computed at query time.',
  },
  lease: {
    download: 'Download',
    beforeLabel: 'The fixed lease ends and the command is reclaimed mid-download',
    restart: 'Starts the file over',
    fixed: 'Fixed time',
    expire: 'Expired → reclaimed',
    beforeNote: 'The bigger the bundle, the less likely it finishes within the lease',
    afterLabel: 'Each progress report extends the lease until the download finishes',
    done: 'Done',
    extend: 'Extended on each report',
    afterNote: 'Caps: 10 retries · 4 hours. If it breaks, HTTP Range resumes from where it stopped',
  },
  bloat: {
    caption: 'Reproduction test: 1,000 devices polling for 100 seconds. Index sizes with 200K finished and 50 pending commands.',
    dead: 'Dead rows',
    deadBefore: '20K',
    deadAfter: '0',
    table: 'Table size',
    index: 'Index size',
  },
  regression: {
    caption: 'Reproduction data: 200K command rows, 1,000 devices. The 8.7 s version never shipped.',
    row: 'Heartbeat query time',
    before: '8.7 s',
    beforeNote: 'condition only',
    afterNote: 'dedicated index',
  },
  reuse: {
    file: 'File',
    config: 'Config file',
    reused: 'Reused · hash match',
    sent: '33 bytes sent',
    caption: 'Real device test. Of 4 files in the new deployment, only the changed config file was downloaded.',
  },
};

const T: Record<Lang, typeof ko> = { ko, en };

export function OtaOverview({ lang }: P) {
  const t = T[lang].overview;
  return (
    <Diagram
      label={t.label}
      width={640}
      height={250}
      nodes={[
        { id: 'op', x: 10, y: 30, w: 110, h: 44, label: t.op, kind: 'actor' },
        { id: 'be', x: 250, y: 30, w: 140, h: 44, label: 'Backend' },
        { id: 'q', x: 490, y: 20, w: 140, h: 64, label: t.queue, sub: 'PostgreSQL · SQLite', kind: 'store' },
        { id: 'dev', x: 250, y: 186, w: 140, h: 44, label: t.device, kind: 'actor' },
        { id: 's3', x: 490, y: 180, w: 140, h: 56, label: t.store, kind: 'store' },
      ]}
      edges={[
        { from: 'op', to: 'be', label: t.deploy },
        { from: 'be', to: 'q' },
        { from: 'dev', to: 'be', label: t.poll, offset: 34 },
        { from: 'be', to: 'dev', label: t.command, offset: 34 },
        { from: 'dev', to: 's3', label: t.fetch },
      ]}
    />
  );
}

export function RoundTrips({ lang }: P) {
  const t = T[lang].trips;
  const steps = [9, 7, 6, 2];
  return (
    <figure className={s.figure}>
      <div className={s.trips} role="img" aria-label={t.label}>
        {steps.map((n, i) => (
          <div
            key={n}
            className={`${s.trip} ${i === 0 ? s.tripFirst : ''} ${i === steps.length - 1 ? s.tripLast : ''}`}
          >
            <span className={s.tripCount}>{n}</span>
            <div className={s.tripBoxes}>
              {Array.from({ length: n }, (_, j) => (
                <i key={j} className={s.tripBox} />
              ))}
              <span className={s.tripWhy}>{t.why[i]}</span>
            </div>
          </div>
        ))}
      </div>
      <figcaption className={s.caption}>{t.caption}</figcaption>
    </figure>
  );
}

export function Deadlock({ lang }: P) {
  const t = T[lang].deadlock;
  const nodes: DNode[] = [
    { id: 'claim', x: 20, y: 22, w: 150, h: 44, label: t.claim },
    { id: 'report', x: 20, y: 150, w: 150, h: 44, label: t.report },
    { id: 'devices', x: 370, y: 16, w: 170, h: 56, label: t.devices, kind: 'store' },
    { id: 'commands', x: 370, y: 144, w: 170, h: 56, label: t.commands, kind: 'store' },
  ];
  return (
    <BeforeAfter
      lang={lang}
      before={
        <Diagram
          label={t.beforeLabel}
          width={560}
          height={216}
          nodes={nodes}
          edges={[
            { from: 'claim', to: 'devices', label: t.lock },
            { from: 'report', to: 'commands', label: t.lock },
            { from: 'claim', to: 'commands', label: t.wait, dashed: true, tone: 'before', labelAt: 0.28 },
            { from: 'report', to: 'devices', label: t.wait, dashed: true, tone: 'before', labelAt: 0.28 },
          ]}
          caption={t.beforeCaption}
        />
      }
      after={
        <Diagram
          label={t.afterLabel}
          width={560}
          height={216}
          nodes={nodes}
          edges={[
            { from: 'claim', to: 'devices', label: t.lock },
            { from: 'claim', to: 'commands', label: t.lock, labelAt: 0.28 },
            { from: 'report', to: 'commands', label: t.lock, tone: 'after' },
          ]}
          caption={t.afterCaption}
        />
      }
    />
  );
}

/** 다운로드 막대와 lease 막대를 같은 시간 위에 겹쳐 그린다. */
export function Lease({ lang }: P) {
  const t = T[lang].lease;
  const X0 = 96;
  const X1 = 600;
  const rowLabel = (y: number, text: string) => (
    <text className={s.illText} x={10} y={y + 12}>
      {text}
    </text>
  );

  const before = (
    <figure className={s.figure}>
      <div className={s.scroll}>
        <svg className={s.svg} viewBox="0 0 640 150" style={{ minWidth: 520 }} role="img" aria-label={t.beforeLabel}>
          {rowLabel(24, t.download)}
          <rect className={s.illBarPlain} x={X0} y={24} width={290 - X0} height={16} />
          <rect className={s.illHidden} x={290} y={24} width={X1 - 290} height={16} />
          <text className={s.illText} x={300} y={36}>
            {t.restart}
          </text>
          {rowLabel(70, 'lease')}
          <rect className={s.illBarBefore} x={X0} y={70} width={290 - X0} height={16} />
          <text className={s.illText} x={X0 + 8} y={82}>
            {t.fixed}
          </text>
          <line className={s.illBefore} x1={290} y1={12} x2={290} y2={100} strokeDasharray="4 3" />
          <text className={s.illTextBefore} x={298} y={82}>
            {t.expire}
          </text>
          <text className={s.illText} x={X0} y={128}>
            {t.beforeNote}
          </text>
        </svg>
      </div>
    </figure>
  );

  const ticks = [170, 250, 330, 410, 490];
  const after = (
    <figure className={s.figure}>
      <div className={s.scroll}>
        <svg className={s.svg} viewBox="0 0 640 150" style={{ minWidth: 520 }} role="img" aria-label={t.afterLabel}>
          {rowLabel(24, t.download)}
          <rect className={s.illBarPlain} x={X0} y={24} width={X1 - X0} height={16} />
          <text className={s.illTextAfter} x={X1 - 34} y={18}>
            {t.done}
          </text>
          {rowLabel(70, 'lease')}
          {[X0, ...ticks].map((x, i, all) => {
            const next = all[i + 1] ?? X1;
            return <rect key={x} className={s.illBarAfter} x={x} y={70} width={next - x - 3} height={16} />;
          })}
          {ticks.map((x) => (
            <g key={x}>
              <line className={s.illFaint} x1={x - 1.5} y1={54} x2={x - 1.5} y2={68} />
              <circle className={s.illDotAfter} cx={x - 1.5} cy={58} r={3} />
            </g>
          ))}
          <text className={s.illText} x={ticks[0] - 6} y={50}>
            {t.extend}
          </text>
          <text className={s.illText} x={X0} y={128}>
            {t.afterNote}
          </text>
        </svg>
      </div>
    </figure>
  );

  return <BeforeAfter lang={lang} before={before} after={after} />;
}

export function Bloat({ lang }: P) {
  const t = T[lang].bloat;
  return (
    <Bars
      caption={t.caption}
      rows={[
        { label: t.dead, before: { value: 20000, text: t.deadBefore }, after: { value: 0, text: t.deadAfter } },
        { label: t.table, before: { value: 1240, text: '1,240kB' }, after: { value: 64, text: '64kB' } },
        { label: t.index, before: { value: 1880, text: '1,880kB' }, after: { value: 16, text: '16kB' } },
      ]}
    />
  );
}

export function Regression({ lang }: P) {
  const t = T[lang].regression;
  return (
    <Bars
      caption={t.caption}
      rows={[
        {
          label: t.row,
          before: { value: 8700, text: t.before, note: t.beforeNote },
          after: { value: 12, text: '12ms', note: t.afterNote },
        },
      ]}
    />
  );
}

export function FileReuse({ lang }: P) {
  const t = T[lang].reuse;
  const files = [
    { name: `${t.file} 1`, state: t.reused },
    { name: `${t.file} 2`, state: t.reused },
    { name: `${t.file} 3`, state: t.reused },
    { name: t.config, state: t.sent, sent: true },
  ];
  return (
    <figure className={s.figure}>
      <div className={s.files}>
        {files.map((f) => (
          <div key={f.name} className={`${s.file} ${f.sent ? s.fileSent : ''}`}>
            <strong>{f.name}</strong>
            {f.state}
          </div>
        ))}
      </div>
      <figcaption className={s.caption}>{t.caption}</figcaption>
    </figure>
  );
}
