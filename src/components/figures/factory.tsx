import type { Lang } from '@/content/types';

import { BeforeAfter } from './primitives/BeforeAfter';
import { Chain } from './primitives/Chain';
import { Diagram } from './primitives/Diagram';
import { Sequence } from './primitives/Sequence';

type P = { lang: Lang };

const ko = {
  overview: {
    label: '수집 경로 등록이 Airflow를 거쳐 설정 수정과 재배포로 이어지고, Zenoh 수집 컨테이너가 현장 데이터를 S3와 InfluxDB에 저장',
    user: '사용자',
    register: '수집 경로 등록',
    platform: '플랫폼 서버',
    events: '이벤트 기록',
    airflow: '설정 수정·재배포',
    config: '수집 설정',
    redeploy: 'ECS Fargate 재배포',
    collector: 'Zenoh 수집\n컨테이너',
    field: '현장 장비',
    fieldSub: '이미지·센서',
    pull: '시작할 때 설정 받기',
    publish: '발행',
  },
  connector: {
    beforeLabel: '메시지 주제마다 같은 수집·저장 코드가 따로 있음',
    topic: '주제',
    code: '수집·저장 코드',
    beforeCaption: '장비가 늘수록 같은 코드도 같이 늘어남.',
    afterLabel: '모든 주제가 공통 커넥터 하나를 거치고, 장비마다 다른 부분은 설정으로 분리',
    perDevice: '장비별 설정',
    shared: '공통 커넥터',
    afterCaption: '새 장비는 코드 수정 없이 설정만 추가.',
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
  deploy: {
    build: '이미지 빌드',
    upload: 'ECR 업로드',
    swap: '실행 설정의 이미지 교체',
    deploy: 'ECS 배포',
    wait: '안정화 대기',
    caption: 'GitHub Actions 한 번의 실행.',
  },
};

const en: typeof ko = {
  overview: {
    label: 'Registering a collection path goes through Airflow to a config change and redeploy, and the Zenoh collector stores field data in S3 and InfluxDB',
    user: 'User',
    register: 'registers a path',
    platform: 'Platform server',
    events: 'records events',
    airflow: 'config · redeploy',
    config: 'config',
    redeploy: 'ECS Fargate redeploy',
    collector: 'Zenoh\ncollector',
    field: 'Field devices',
    fieldSub: 'images · sensors',
    pull: 'pull config at startup',
    publish: 'publish',
  },
  connector: {
    beforeLabel: 'Each message topic has its own copy of the same collect-and-store code',
    topic: 'Topic',
    code: 'Collect/store code',
    beforeCaption: 'More devices meant more copies of the same code.',
    afterLabel: 'Every topic goes through one shared connector; what differs per device lives in config',
    perDevice: 'Per-device config',
    shared: 'Shared connector',
    afterCaption: 'New devices are added by config, with no code change.',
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
  deploy: {
    build: 'Build image',
    upload: 'Push to ECR',
    swap: 'Swap image in task definition',
    deploy: 'Deploy to ECS',
    wait: 'Wait until stable',
    caption: 'One GitHub Actions run.',
  },
};

const T: Record<Lang, typeof ko> = { ko, en };

export function FactoryOverview({ lang }: P) {
  const t = T[lang].overview;
  return (
    <Diagram
      label={t.label}
      width={660}
      height={340}
      nodes={[
        { id: 'user', x: 10, y: 24, w: 130, h: 52, label: t.user, sub: t.register, kind: 'actor' },
        { id: 'pf', x: 186, y: 24, w: 130, h: 52, label: t.platform, sub: t.events },
        { id: 'af', x: 362, y: 24, w: 130, h: 52, label: 'Airflow', sub: t.airflow },
        { id: 'cfg', x: 540, y: 18, w: 110, h: 64, label: 'S3', sub: t.config, kind: 'store' },
        { id: 'ecs', x: 300, y: 140, w: 140, h: 44, label: t.redeploy },
        { id: 'zn', x: 300, y: 250, w: 140, h: 52, label: t.collector },
        { id: 'field', x: 10, y: 250, w: 130, h: 52, label: t.field, sub: t.fieldSub, kind: 'actor' },
        { id: 'data', x: 540, y: 206, w: 110, h: 50, label: 'S3', kind: 'store' },
        { id: 'flux', x: 540, y: 278, w: 110, h: 50, label: 'InfluxDB', kind: 'store' },
      ]}
      edges={[
        { from: 'user', to: 'pf' },
        { from: 'pf', to: 'af' },
        { from: 'af', to: 'cfg' },
        { from: 'af', to: 'ecs' },
        { from: 'ecs', to: 'zn' },
        { from: 'cfg', to: 'zn', label: t.pull, dashed: true, labelAt: 0.42 },
        { from: 'field', to: 'zn', label: t.publish },
        { from: 'zn', to: 'data' },
        { from: 'zn', to: 'flux' },
      ]}
    />
  );
}

export function Connector({ lang }: P) {
  const t = T[lang].connector;
  return (
    <BeforeAfter
      lang={lang}
      before={
        <Diagram
          label={t.beforeLabel}
          width={560}
          height={190}
          nodes={[
            { id: 'a', x: 20, y: 16, w: 100, h: 40, label: `${t.topic} A` },
            { id: 'b', x: 20, y: 76, w: 100, h: 40, label: `${t.topic} B` },
            { id: 'c', x: 20, y: 136, w: 100, h: 40, label: `${t.topic} C` },
            { id: 'ca', x: 190, y: 16, w: 160, h: 40, label: `${t.code} A`, tone: 'before' },
            { id: 'cb', x: 190, y: 76, w: 160, h: 40, label: `${t.code} B`, tone: 'before' },
            { id: 'cc', x: 190, y: 136, w: 160, h: 40, label: `${t.code} C`, tone: 'before' },
            { id: 'st', x: 430, y: 66, w: 120, h: 60, label: 'S3 · InfluxDB', kind: 'store' },
          ]}
          edges={[
            { from: 'a', to: 'ca' },
            { from: 'b', to: 'cb' },
            { from: 'c', to: 'cc' },
            { from: 'ca', to: 'st' },
            { from: 'cb', to: 'st' },
            { from: 'cc', to: 'st' },
          ]}
          caption={t.beforeCaption}
        />
      }
      after={
        <Diagram
          label={t.afterLabel}
          width={560}
          height={190}
          nodes={[
            { id: 't', x: 20, y: 24, w: 130, h: 44, label: `${t.topic} A · B · C …` },
            { id: 'cfg', x: 20, y: 118, w: 130, h: 44, label: t.perDevice },
            { id: 'con', x: 220, y: 68, w: 140, h: 52, label: t.shared, tone: 'after' },
            { id: 's3', x: 430, y: 24, w: 120, h: 50, label: 'S3', kind: 'store' },
            { id: 'fx', x: 430, y: 114, w: 120, h: 50, label: 'InfluxDB', kind: 'store' },
          ]}
          edges={[
            { from: 't', to: 'con' },
            { from: 'cfg', to: 'con' },
            { from: 'con', to: 's3' },
            { from: 'con', to: 'fx' },
          ]}
          caption={t.afterCaption}
        />
      }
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

export function Deploy({ lang }: P) {
  const t = T[lang].deploy;
  return (
    <Chain
      steps={[{ label: t.build }, { label: t.upload }, { label: t.swap }, { label: t.deploy }, { label: t.wait, tone: 'after' }]}
      caption={t.caption}
    />
  );
}
