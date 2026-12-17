import type { Lang } from '@/content/types';

import s from './figures.module.css';
import { BeforeAfter } from './primitives/BeforeAfter';
import { Diagram } from './primitives/Diagram';
import { Sequence } from './primitives/Sequence';

type P = { lang: Lang };

const ko = {
  actors: { dev: '관측 장비', srv: '수집 서버' },
  overview: {
    label: '기상 관측 장비 N대가 1분 주기로 FastAPI 수집 서버에 센서 값을 보내고, 서버는 MySQL·MSSQL에 저장함. 현지 일기예보값은 AWS Lambda가 API로 받아 옴',
    caption: '기상 관측 장비 N대가 1분 주기로 FastAPI 수집 서버에 센서 값을 전송하고 서버가 MySQL·MSSQL에 저장. 현지 일기예보값은 AWS Lambda가 API로 수집',
    group: '기상 관측 장비 N대',
    device: '장비',
    server: '수집 서버',
    grafana: 'Grafana 대시보드',
    weather: '현지 일기예보 API',
    reading: '센서 값',
    forecast: '예보 요청',
  },
  resend: {
    label: '통신이 끊긴 뒤 장비가 빠진 시각을 묻고, 서버가 알려 준 시각의 값만 다시 보내는 흐름',
    reading: '10:00 측정값',
    saveOk: '값 + 수신 상태 "정상"',
    outage: '통신 끊김 10:01 ~ 10:03',
    ask: '빠진 시각이 있나?',
    find: '최근 3일 중 기록 없는 분 조회',
    resend: '그 시각의 값만 재전송',
    upsert: '덮어쓰기 저장 (중복 없음)',
  },
  latency: {
    beforeLabel: '저장을 끝낸 뒤 응답해, 응답이 늦으면 장비가 같은 데이터를 다시 보냄',
    send: '측정값 전송',
    save: 'MySQL · MSSQL 저장',
    slow: '여러 장비가 같은 시각에 보내 DB가 느려짐',
    late: '응답 (대기 시간 초과)',
    retry: '실패로 보고 같은 데이터 재전송',
    afterLabel: '인증과 형식 검증 뒤 바로 응답하고, 저장은 백그라운드에서 처리',
    check: '인증 · 형식 검증',
    reply: '바로 응답',
    bg: '백그라운드 저장',
    rollback: '실패하면 수신 기록도 롤백 → 누락 재수집 대상',
  },
};

const en: typeof ko = {
  actors: { dev: 'Station', srv: 'Server' },
  overview: {
    label: 'N weather stations send sensor readings every minute to a FastAPI collector, which stores them in MySQL and MSSQL. AWS Lambda fetches local forecasts from an API',
    caption: 'N weather stations send sensor readings to a FastAPI collector every minute, and the server stores them in MySQL and MSSQL. AWS Lambda collects local forecasts through an API.',
    group: 'N weather stations',
    device: 'Station',
    server: 'collector',
    grafana: 'Grafana dashboard',
    weather: 'local forecast API',
    reading: 'readings',
    forecast: 'forecast',
  },
  resend: {
    label: 'After an outage, the station asks which minutes are missing and resends only those',
    reading: '10:00 reading',
    saveOk: 'value + status "received"',
    outage: 'Network down 10:01 ~ 10:03',
    ask: 'Any missing minutes?',
    find: 'Find minutes with no record (last 3 days)',
    resend: 'Resend only those minutes',
    upsert: 'Upsert (no duplicates)',
  },
  latency: {
    beforeLabel: 'The server answers after saving, so a slow answer makes the station send the same data again',
    send: 'Send reading',
    save: 'Save to MySQL · MSSQL',
    slow: 'Many stations send at once, DB slows down',
    late: 'Response (past the wait limit)',
    retry: 'Treated as failure, same data resent',
    afterLabel: 'Answer right after auth and format checks; save in the background',
    check: 'Auth · format check',
    reply: 'Answer right away',
    bg: 'Save in background',
    rollback: 'On failure the receive record rolls back → re-collected',
  },
};

const T: Record<Lang, typeof ko> = { ko, en };

const actors = (lang: Lang) => [
  { id: 'dev', label: T[lang].actors.dev },
  { id: 'srv', label: T[lang].actors.srv },
  { id: 'db', label: 'DB' },
];

export function SensorOverview({ lang }: P) {
  const t = T[lang].overview;
  return (
    <Diagram
      label={t.label}
      caption={t.caption}
      width={680}
      height={214}
      groups={[{ id: 'devs', x: 10, y: 10, w: 150, h: 194, label: t.group }]}
      nodes={[
        { id: 'd1', x: 25, y: 36, w: 120, h: 34, label: `${t.device} 1`, kind: 'actor' },
        { id: 'd2', x: 25, y: 78, w: 120, h: 34, label: `${t.device} 2`, kind: 'actor' },
        { id: 'more', x: 69, y: 120, w: 32, h: 26, label: '···', tone: 'muted' },
        { id: 'dn', x: 25, y: 154, w: 120, h: 34, label: `${t.device} N`, kind: 'actor' },
        { id: 'api', x: 262, y: 30, w: 150, h: 52, label: 'FastAPI', sub: t.server },
        { id: 'db', x: 510, y: 24, w: 160, h: 64, label: 'MySQL · MSSQL', kind: 'store' },
        { id: 'gf', x: 510, y: 140, w: 160, h: 44, label: t.grafana },
        { id: 'lb', x: 262, y: 140, w: 150, h: 52, label: 'AWS Lambda', sub: t.weather },
      ]}
      edges={[
        { from: 'devs', to: 'api', label: t.reading },
        { from: 'api', to: 'db' },
        { from: 'db', to: 'gf' },
        { from: 'api', to: 'lb', label: t.forecast },
      ]}
    />
  );
}

export function Resend({ lang }: P) {
  const t = T[lang].resend;
  return (
    <Sequence
      label={t.label}
      actors={actors(lang)}
      steps={[
        { kind: 'msg', from: 'dev', to: 'srv', text: t.reading },
        { kind: 'msg', from: 'srv', to: 'db', text: t.saveOk },
        { kind: 'note', over: ['dev', 'srv'], text: t.outage, tone: 'before' },
        { kind: 'msg', from: 'dev', to: 'srv', text: t.ask },
        { kind: 'msg', from: 'srv', to: 'db', text: t.find },
        { kind: 'msg', from: 'srv', to: 'dev', text: '10:01, 10:02, 10:03', reply: true },
        { kind: 'msg', from: 'dev', to: 'srv', text: t.resend, tone: 'after' },
        { kind: 'msg', from: 'srv', to: 'db', text: t.upsert, tone: 'after' },
      ]}
    />
  );
}

export function Latency({ lang }: P) {
  const t = T[lang].latency;
  return (
    <BeforeAfter
      lang={lang}
      before={
        <Sequence
          label={t.beforeLabel}
          actors={actors(lang)}
          steps={[
            { kind: 'msg', from: 'dev', to: 'srv', text: t.send },
            { kind: 'msg', from: 'srv', to: 'db', text: t.save },
            { kind: 'note', over: ['srv', 'db'], text: t.slow, tone: 'before' },
            { kind: 'msg', from: 'srv', to: 'dev', text: t.late, reply: true, tone: 'before' },
            { kind: 'msg', from: 'dev', to: 'srv', text: t.retry, tone: 'before' },
          ]}
        />
      }
      after={
        <Sequence
          label={t.afterLabel}
          actors={actors(lang)}
          steps={[
            { kind: 'msg', from: 'dev', to: 'srv', text: t.send },
            { kind: 'self', at: 'srv', text: t.check },
            { kind: 'msg', from: 'srv', to: 'dev', text: t.reply, reply: true, tone: 'after' },
            { kind: 'msg', from: 'srv', to: 'db', text: t.bg },
            { kind: 'note', over: ['srv', 'db'], text: t.rollback, tone: 'after' },
          ]}
        />
      }
    />
  );
}
