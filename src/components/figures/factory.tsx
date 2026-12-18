import type { Lang } from '@/content/types';

import { BeforeAfter } from './primitives/BeforeAfter';
import { Chain } from './primitives/Chain';
import { Diagram } from './primitives/Diagram';
import { Sequence } from './primitives/Sequence';

type P = { lang: Lang };

const ko = {
  overview: {
    label: '수집 경로 등록 이벤트를 받은 Airflow가 S3 수집 설정을 바꾸고 ECS 재배포를 직접 요청하며, ECS Fargate의 Zenoh 수집 컨테이너가 시작 시 설정을 읽어 현장 데이터를 S3에 저장. GitHub Actions는 코드가 바뀔 때 이미지 배포만 담당',
    caption: 'Airflow가 수집 경로 등록 이벤트를 받아 S3 수집 설정을 변경하고 ECS API로 재배포를 요청한 뒤 완료를 확인. ECS Fargate에서 실행되는 Zenoh 수집 컨테이너가 시작 시 설정을 읽어 현장 데이터를 S3에 저장. GitHub Actions는 코드가 바뀔 때 이미지 빌드·배포만 담당',
    user: '사용자',
    register: '수집 경로 등록',
    platform: '플랫폼 서버',
    events: '등록 이벤트',
    airflow: '설정 변경·재배포',
    config: '수집 설정',
    collector: 'Zenoh 수집\n컨테이너',
    field: '현장 장비',
    fieldSub: '이미지·센서',
    edit: '설정 변경',
    redeploy: '재배포 요청 · 완료 확인',
    gha: '코드 변경 시',
    image: '이미지 배포',
    pull: '시작 시 설정 읽기',
  },
  connector: {
    label: '장비가 발행한 데이터를 Zenoh 라우터 하나가 받고, 경로별 설정 항목에 따라 S3 버킷에 저장',
    device: '장비',
    key: '키 예',
    router: 'Zenoh 라우터',
    routerSub: 'S3 저장 플러그인',
    config: '수집 설정',
    configSub: '항목 = 키 → 버킷',
    pull: '시작 시 설정 읽기',
    bucket: 'S3 버킷',
    caption: '새 장비는 코드 수정 없이 설정 항목 하나만 추가.',
  },
  config: {
    register: '경로 등록',
    rebuild: '이미지 재빌드',
    upload: 'ECR 업로드',
    deploy: 'ECS 배포',
    beforeCaption: '수집 설정이 이미지 안에 들어 있어 등록할 때마다 다시 빌드.',
    editS3: 'S3 설정 수정',
    request: '재배포 요청',
    pull: '시작할 때 S3에서 설정 받기',
    afterCaption: '자주 바뀌는 설정은 S3에, 드물게 바뀌는 프로그램은 이미지에.',
  },
  workflow: {
    label: 'Airflow가 이벤트를 읽고 설정을 바꾼 뒤 재배포를 요청하고, 완료를 확인한 뒤에만 실행 중으로 보고',
    platform: '플랫폼 서버',
    s3: 'S3 설정 파일',
    ecs: 'ECS 서비스',
    list: '이벤트 목록 조회',
    starting: '"시작 중" 보고',
    addEntry: '저장소 항목 추가 후 다시 읽어 확인',
    redeploy: '재배포 요청 (요청 시각 기록)',
    loop: '1분마다, 최대 10분',
    check: '요청 이후 만든 배포가 완료됐나?',
    running: '"실행 중" 보고',
  },
};

const en: typeof ko = {
  overview: {
    label: 'On a path registration event, Airflow updates the collection config in S3 and requests the ECS redeploy itself; the Zenoh collector on ECS Fargate reads the config at startup and stores field data in S3. GitHub Actions only deploys images when the code changes',
    caption: 'Airflow receives the path registration event, updates the collection config in S3, requests the redeploy through the ECS API, and waits until it completes. The Zenoh collector running on ECS Fargate reads the config at startup and stores field data in S3. GitHub Actions only builds and deploys the image when the code changes.',
    user: 'User',
    register: 'registers a path',
    platform: 'Platform server',
    events: 'path events',
    airflow: 'config · redeploy',
    config: 'config',
    collector: 'Zenoh\ncollector',
    field: 'Field devices',
    fieldSub: 'image · sensor',
    edit: 'update',
    redeploy: 'redeploy · check',
    gha: 'on code change',
    image: 'image deploy',
    pull: 'read at startup',
  },
  connector: {
    label: 'One Zenoh router receives what devices publish and stores it in S3 buckets according to per-path config entries',
    device: 'Device',
    key: 'key e.g.',
    router: 'Zenoh router',
    routerSub: 'S3 storage plugin',
    config: 'Collection config',
    configSub: 'entry = key → bucket',
    pull: 'read at startup',
    bucket: 'S3 bucket',
    caption: 'A new device needs one config entry, with no code change.',
  },
  config: {
    register: 'Register path',
    rebuild: 'Rebuild image',
    upload: 'Push to ECR',
    deploy: 'Deploy to ECS',
    beforeCaption: 'Config was inside the image, so every registration meant a rebuild.',
    editS3: 'Edit config in S3',
    request: 'Request redeploy',
    pull: 'Pull config from S3 at startup',
    afterCaption: 'Config that changes often lives in S3; the program that rarely changes lives in the image.',
  },
  workflow: {
    label: 'Airflow reads events, changes config, requests a redeploy, and reports running only after the deploy is confirmed',
    platform: 'Platform server',
    s3: 'S3 config file',
    ecs: 'ECS service',
    list: 'Fetch event list',
    starting: 'Report "starting"',
    addEntry: 'Add storage entry, read back to verify',
    redeploy: 'Request redeploy (record request time)',
    loop: 'Every minute, up to 10 min',
    check: 'Is the deploy made after the request done?',
    running: 'Report "running"',
  },
};

const T: Record<Lang, typeof ko> = { ko, en };

export function FactoryOverview({ lang }: P) {
  const t = T[lang].overview;
  return (
    <Diagram
      label={t.label}
      caption={t.caption}
      width={680}
      height={330}
      groups={[{ id: 'ecs', x: 290, y: 212, w: 220, h: 108, label: 'ECS Fargate' }]}
      nodes={[
        { id: 'user', x: 10, y: 24, w: 120, h: 52, label: t.user, sub: t.register, kind: 'actor' },
        { id: 'pf', x: 170, y: 24, w: 130, h: 52, label: t.platform, sub: t.events },
        { id: 'af', x: 340, y: 24, w: 130, h: 52, label: 'Airflow', sub: t.airflow },
        { id: 'cfg', x: 550, y: 18, w: 120, h: 64, label: 'S3', sub: t.config, kind: 'store' },
        { id: 'gha', x: 10, y: 124, w: 130, h: 52, label: 'GitHub Actions', sub: t.gha },
        { id: 'zn', x: 325, y: 248, w: 150, h: 52, label: t.collector },
        { id: 'field', x: 10, y: 248, w: 120, h: 52, label: t.field, sub: t.fieldSub, kind: 'actor' },
        { id: 'data', x: 560, y: 248, w: 110, h: 52, label: 'S3', kind: 'store' },
      ]}
      edges={[
        { from: 'user', to: 'pf' },
        { from: 'pf', to: 'af' },
        { from: 'af', to: 'cfg', label: t.edit },
        { from: 'af', to: 'ecs', label: t.redeploy },
        { from: 'gha', to: 'ecs', label: t.image },
        { from: 'cfg', to: 'zn', label: t.pull, dashed: true, labelAt: 0.4 },
        { from: 'field', to: 'zn', label: 'pub/sub' },
        { from: 'zn', to: 'data' },
      ]}
    />
  );
}

export function Connector({ lang }: P) {
  const t = T[lang].connector;
  return (
    <Diagram
      label={t.label}
      caption={t.caption}
      width={560}
      height={250}
      nodes={[
        { id: 'a', x: 10, y: 96, w: 156, h: 52, label: `${t.device} A`, sub: `${t.key} line-a/*`, kind: 'actor' },
        { id: 'b', x: 10, y: 190, w: 156, h: 52, label: `${t.device} B`, sub: `${t.key} line-b/*`, kind: 'actor' },
        { id: 'zn', x: 250, y: 140, w: 150, h: 56, label: t.router, sub: t.routerSub, tone: 'after' },
        { id: 'cfg', x: 250, y: 6, w: 150, h: 62, label: t.config, sub: t.configSub, kind: 'store' },
        { id: 's3', x: 440, y: 140, w: 110, h: 56, label: t.bucket, kind: 'store' },
      ]}
      edges={[
        { from: 'a', to: 'zn', label: 'pub/sub' },
        { from: 'b', to: 'zn', label: 'pub/sub' },
        { from: 'cfg', to: 'zn', label: t.pull, dashed: true },
        { from: 'zn', to: 's3' },
      ]}
    />
  );
}

export function Config({ lang }: P) {
  const t = T[lang].config;
  return (
    <BeforeAfter
      lang={lang}
      before={
        <Chain
          steps={[{ label: t.register }, { label: t.rebuild, tone: 'before' }, { label: t.upload }, { label: t.deploy }]}
          caption={t.beforeCaption}
        />
      }
      after={
        <Chain
          steps={[{ label: t.register }, { label: t.editS3 }, { label: t.request }, { label: t.pull, tone: 'after' }]}
          caption={t.afterCaption}
        />
      }
    />
  );
}

export function Workflow({ lang }: P) {
  const t = T[lang].workflow;
  return (
    <Sequence
      label={t.label}
      actors={[
        { id: 'pf', label: t.platform },
        { id: 'af', label: 'Airflow' },
        { id: 's3', label: t.s3 },
        { id: 'ecs', label: t.ecs },
      ]}
      steps={[
        { kind: 'msg', from: 'af', to: 'pf', text: t.list },
        { kind: 'msg', from: 'af', to: 'pf', text: t.starting },
        { kind: 'msg', from: 'af', to: 's3', text: t.addEntry },
        { kind: 'msg', from: 'af', to: 'ecs', text: t.redeploy },
        { kind: 'loop', text: t.loop, steps: [{ from: 'af', to: 'ecs', text: t.check }] },
        { kind: 'msg', from: 'af', to: 'pf', text: t.running, tone: 'after' },
      ]}
    />
  );
}
