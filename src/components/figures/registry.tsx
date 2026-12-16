import type { ComponentType } from 'react';

import type { Lang } from '@/content/types';

import { CatalogOverview, GraphModel, Hybrid, Labels } from './catalog';
import { Config, Connector, Deploy, FactoryOverview, Workflow } from './factory';
import { Bloat, Deadlock, FileReuse, Lease, OtaOverview, Regression, RoundTrips } from './ota';
import { Latency, NaTable, Resend, SensorOverview } from './sensor';

/**
 * 언어별 내용 데이터(content/ko, content/en의 projects.ts)는 그림을 이름으로만 가리킨다.
 * 없는 이름을 적으면 타입 검사에서 바로 걸린다.
 */
const figures = {
  'ota-overview': OtaOverview,
  'round-trips': RoundTrips,
  deadlock: Deadlock,
  lease: Lease,
  bloat: Bloat,
  regression: Regression,
  'file-reuse': FileReuse,
  'sensor-overview': SensorOverview,
  resend: Resend,
  'na-table': NaTable,
  latency: Latency,
  'factory-overview': FactoryOverview,
  connector: Connector,
  config: Config,
  workflow: Workflow,
  deploy: Deploy,
  'catalog-overview': CatalogOverview,
  hybrid: Hybrid,
  'graph-model': GraphModel,
  labels: Labels,
} satisfies Record<string, ComponentType<{ lang: Lang }>>;

export type FigureId = keyof typeof figures;

export function Figure({ id, lang }: { id: FigureId; lang: Lang }) {
  const Component = figures[id];
  return <Component lang={lang} />;
}
