import type { Lang } from '@/content/types';

import s from './figures.module.css';
import { Bars } from './primitives/Bars';
import { BeforeAfter } from './primitives/BeforeAfter';
import { Diagram, type DNode } from './primitives/Diagram';

type P = { lang: Lang };

const ko = {
  overview: {
    label: 'Backend가 배포 파일을 객체 저장소에 업로드하고, 엣지 클러스터의 기기 N대가 폴링으로 명령을 받아 객체 저장소에서 다운로드하는 흐름',
    caption: 'Backend가 배포 파일을 객체 저장소에 업로드하고, 기기 N대가 폴링으로 명령을 받아 객체 저장소에서 다운로드',
    op: '운영자',
    queue: '명령 큐',
    store: '객체 저장소',
    cluster: '엣지 클러스터 · 기기 N대',
    device: '기기',
    deploy: '배포 요청',
    upload: '파일 업로드',
    save: '명령 저장',
    poll: '폴링 · 상태 보고',
    command: '업데이트 명령',
    fetch: '파일 다운로드',
  },
  trips: {
    label: '폴링 한 번의 DB 왕복 수가 9, 7, 6, 2회로 줄어든 단계',
    why: ['처음', '중복 조회 제거', '접속 기록과 보고 대조 통합', '만료·명령 전달·이력 기록을 CTE 한 문장으로'],
    caption: '네모 하나가 DB 왕복 한 번. 전달할 명령이 없는 폴링 기준.',
  },
  deadlock: {
    claim: '명령 전달',
    report: '상태 보고',
    devices: '기기 테이블',
    commands: '명령 테이블',
    lock: '잠금',
    wait: '대기',
    beforeLabel: '명령 전달은 기기 테이블을 잠근 채 명령 테이블을 기다리고, 상태 보고는 명령 테이블을 잠근 채 기기 테이블을 기다리는 순환',
    beforeCaption: '두 요청이 서로가 가진 잠금을 기다리며 멈춤.',
    afterLabel: '상태 보고는 명령 테이블만 잠가 순환이 없음',
    afterCaption: '상태 보고는 기기 테이블을 잠그지 않음. 생존 여부는 조회할 때 계산.',
  },
  bloat: {
    caption: '재현 시험: 기기 1,000대가 100초 동안 폴링. 인덱스는 끝난 명령 20만·대기 50건 기준.',
    dead: '데드 튜플',
    deadBefore: '2만 개',
    deadAfter: '0개',
    table: '테이블 크기',
    index: '인덱스 크기',
  },
};

const en: typeof ko = {
  overview: {
    label: 'The backend uploads deployment files to object storage, and N devices in an edge cluster receive commands by polling and download the files from object storage',
    caption: 'The backend uploads deployment files to object storage; N devices receive commands by polling and download the files from object storage.',
    op: 'Operator',
    queue: 'Command queue',
    store: 'Object storage',
    cluster: 'Edge cluster · N devices',
    device: 'Device',
    deploy: 'Deploy request',
    upload: 'Upload files',
    save: 'Store command',
    poll: 'Poll · report',
    command: 'Command',
    fetch: 'Download files',
  },
  trips: {
    label: 'DB round trips per poll reduced from 9 to 7, 6, and 2',
    why: ['Start', 'Removed duplicate reads', 'Merged last-seen and report checks', 'Expire, deliver, and log history in one CTE'],
    caption: 'One box is one DB round trip. Measured on a poll with no command to deliver.',
  },
  deadlock: {
    claim: 'Deliver command',
    report: 'Status report',
    devices: 'devices table',
    commands: 'commands table',
    lock: 'lock',
    wait: 'wait',
    beforeLabel: 'Delivery holds the devices lock and waits for commands, while the status report holds the commands lock and waits for devices',
    beforeCaption: 'Each request waits for the lock the other holds.',
    afterLabel: 'The status report locks only the commands table, so there is no cycle',
    afterCaption: 'Status reports no longer lock the devices table. Liveness is computed at query time.',
  },
  bloat: {
    caption: 'Reproduction test: 1,000 devices polling for 100 seconds. Index sizes with 200K finished and 50 pending commands.',
    dead: 'Dead tuples',
    deadBefore: '20K',
    deadAfter: '0',
    table: 'Table size',
    index: 'Index size',
  },
};

const T: Record<Lang, typeof ko> = { ko, en };

export function OtaOverview({ lang }: P) {
  const t = T[lang].overview;
  return (
    <Diagram
      label={t.label}
      caption={t.caption}
      width={700}
      height={282}
      groups={[{ id: 'cluster', x: 200, y: 150, w: 318, h: 120, label: t.cluster }]}
      nodes={[
        { id: 'op', x: 10, y: 26, w: 110, h: 44, label: t.op, kind: 'actor' },
        { id: 'be', x: 284, y: 20, w: 150, h: 56, label: 'Backend', sub: 'Rust' },
        { id: 's3', x: 560, y: 20, w: 130, h: 56, label: t.store, kind: 'store' },
        { id: 'q', x: 10, y: 150, w: 140, h: 64, label: t.queue, sub: 'PostgreSQL · SQLite', kind: 'store' },
        { id: 'd1', x: 212, y: 196, w: 80, h: 44, label: `${t.device} 1`, kind: 'actor' },
        { id: 'd2', x: 300, y: 196, w: 80, h: 44, label: `${t.device} 2`, kind: 'actor' },
        { id: 'more', x: 388, y: 196, w: 32, h: 44, label: '···', tone: 'muted' },
        { id: 'dn', x: 428, y: 196, w: 80, h: 44, label: `${t.device} N`, kind: 'actor' },
      ]}
      edges={[
        { from: 'op', to: 'be', label: t.deploy },
        { from: 'be', to: 's3', label: t.upload },
        { from: 'be', to: 'q', label: t.save, labelAt: 0.45 },
        { from: 'cluster', to: 'be', label: t.poll, offset: 40 },
        { from: 'be', to: 'cluster', label: t.command, offset: 40 },
        { from: 's3', to: 'cluster', label: t.fetch },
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
