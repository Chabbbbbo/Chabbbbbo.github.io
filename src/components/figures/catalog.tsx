import type { Lang } from '@/content/types';

import s from './figures.module.css';
import { Chain } from './primitives/Chain';
import { Diagram } from './primitives/Diagram';

type P = { lang: Lang };

const ko = {
  overview: {
    label: '데이터 소스를 등록하면 S3를 스캔해 파일 메타데이터를 저장하고, Airflow가 데이터셋을 지식 그래프에 적재해 검색에 씀',
    user: '사용자',
    register: '데이터 소스 등록',
    api: '데이터 소스 관리 API',
    meta: '파일 메타데이터',
    graph: '지식 그래프',
    download: '서명 URL 다운로드',
    search: '하이브리드 검색',
    scan: '버킷 스캔',
    load: 'Airflow 적재',
  },
  hybrid: {
    query: '검색 문장',
    example: '"자전거와 보행자"',
    embed: '문장 임베딩',
    vector: '벡터 검색',
    similar: '비슷한 속성',
    graph: '그래프 탐색',
    path: '속성 → 주석 → 샘플 → 파일',
    merge: '필터 조합·교집합·중복 제거',
    images: '이미지 목록',
    caption: '벡터 검색은 비슷한 것을, 그래프 탐색은 이어진 것을 찾음. 설명문이 없는 이미지도 관계를 따라 닿음.',
  },
  graph: {
    label: '장면, 샘플, 센서 파일, 객체 주석, 인스턴스, 카테고리, 속성 노드와 관계',
    scene: '장면',
    sample: '샘플',
    file: '센서 파일',
    annotation: '객체 주석',
    instance: '인스턴스',
    category: '카테고리',
    attribute: '속성',
    inScene: '장면에 속함',
    inSample: '샘플에 속함',
    onSample: '샘플에 달림',
    target: '대상',
    classify: '분류',
    idsFirst: '식별자 인덱스 먼저',
    attrCat: '속성·카테고리',
    mostRefs: '참조가 가장 많음',
    indexes: '검색 인덱스·임베딩',
    caption: '적재 순서. 참조되는 쪽을 먼저 넣고, 1,000건씩 묶어 넣음.',
  },
  labels: {
    label: '3D 박스를 사진 위에 투영해 윤곽선으로 바꾸고, 이미지 크기로 나눠 0에서 1 사이 좌표로 정규화',
    box: '3D 박스',
    boxSub: '중심·크기·회전, 미터 단위',
    project: '투영',
    offscreen: '화면 밖 제외',
    outline: '사진 위 윤곽선',
    pixels: '1600 × 900 픽셀',
    divide: '÷ 크기',
    same: '같은 0 ~ 1 좌표',
    sameSub: '2D 박스(점선)·차선도 같은 형식',
    caption: '앞 물체에 가려 5% 미만만 보이는 박스도 제외.',
  },
};

const en: typeof ko = {
  overview: {
    label: 'Registering a data source scans S3 and stores file metadata, and Airflow loads the dataset into a knowledge graph used for search',
    user: 'User',
    register: 'registers a source',
    api: 'Data source API',
    meta: 'File metadata',
    graph: 'Knowledge graph',
    download: 'Presigned download',
    search: 'Hybrid search',
    scan: 'scan bucket',
    load: 'Airflow load',
  },
  hybrid: {
    query: 'Query',
    example: '"bicycle and pedestrian"',
    embed: 'Embed query',
    vector: 'Vector search',
    similar: 'similar attributes',
    graph: 'Graph traversal',
    path: 'attribute → annotation → sample → file',
    merge: 'Combine filters, intersect, dedupe',
    images: 'Image list',
    caption: 'Vector search finds what is similar; graph traversal finds what is connected. Images with no description are reached through relations.',
  },
  graph: {
    label: 'Scene, sample, sensor file, annotation, instance, category, and attribute nodes and their relations',
    scene: 'Scene',
    sample: 'Sample',
    file: 'Sensor file',
    annotation: 'Annotation',
    instance: 'Instance',
    category: 'Category',
    attribute: 'Attribute',
    inScene: 'in scene',
    inSample: 'in sample',
    onSample: 'on sample',
    target: 'of',
    classify: 'is a',
    idsFirst: 'ID indexes first',
    attrCat: 'Attributes · categories',
    mostRefs: 'most references',
    indexes: 'Search index · embeddings',
    caption: 'Load order. Referenced nodes go in first, in batches of 1,000.',
  },
  labels: {
    label: 'A 3D box is projected onto the image as an outline, then divided by image size into 0 to 1 coordinates',
    box: '3D box',
    boxSub: 'center · size · rotation, meters',
    project: 'project',
    offscreen: 'off-screen',
    outline: 'Outline on image',
    pixels: '1600 × 900 px',
    divide: '÷ size',
    same: 'Same 0 ~ 1 coordinates',
    sameSub: '2D boxes (dashed), lanes too',
    caption: 'Off-screen boxes are dropped, and so are boxes less than 5% visible behind other objects.',
  },
};

const T: Record<Lang, typeof ko> = { ko, en };

export function CatalogOverview({ lang }: P) {
  const t = T[lang].overview;
  return (
    <Diagram
      label={t.label}
      width={600}
      height={300}
      nodes={[
        { id: 'user', x: 10, y: 24, w: 130, h: 52, label: t.user, sub: t.register, kind: 'actor' },
        { id: 'api', x: 200, y: 24, w: 170, h: 52, label: t.api, sub: 'NestJS' },
        { id: 's3', x: 470, y: 18, w: 110, h: 60, label: 'S3', kind: 'store' },
        { id: 'meta', x: 200, y: 134, w: 170, h: 60, label: t.meta, sub: 'MySQL', kind: 'store' },
        { id: 'graph', x: 450, y: 134, w: 130, h: 60, label: t.graph, sub: 'Neo4j', kind: 'store' },
        { id: 'dl', x: 200, y: 240, w: 170, h: 44, label: t.download },
        { id: 'search', x: 450, y: 240, w: 130, h: 44, label: t.search },
      ]}
      edges={[
        { from: 'user', to: 'api' },
        { from: 'api', to: 's3', label: t.scan },
        { from: 'api', to: 'meta' },
        { from: 's3', to: 'graph', label: t.load },
        { from: 'graph', to: 'search' },
        { from: 'meta', to: 'dl' },
      ]}
    />
  );
}

export function Hybrid({ lang }: P) {
  const t = T[lang].hybrid;
  return (
    <Chain
      steps={[
        { label: t.query, sub: t.example },
        { label: t.embed },
        { label: t.vector, sub: t.similar },
        { label: t.graph, sub: t.path },
        { label: t.merge },
        { label: t.images, tone: 'after' },
      ]}
      caption={t.caption}
    />
  );
}

export function GraphModel({ lang }: P) {
  const t = T[lang].graph;
  return (
    <>
      <Diagram
        label={t.label}
        width={660}
        height={300}
        nodes={[
          { id: 'scene', x: 10, y: 120, w: 110, h: 52, label: t.scene, sub: '850' },
          { id: 'sample', x: 180, y: 120, w: 120, h: 52, label: t.sample, sub: '34,149' },
          { id: 'sd', x: 370, y: 20, w: 140, h: 52, label: t.file, sub: '2,631,083' },
          { id: 'sa', x: 370, y: 190, w: 140, h: 52, label: t.annotation, sub: '1,166,187' },
          { id: 'inst', x: 560, y: 130, w: 90, h: 44, label: t.instance },
          { id: 'cat', x: 560, y: 240, w: 90, h: 44, label: t.category },
          { id: 'attr', x: 370, y: 266, w: 140, h: 30, label: t.attribute },
        ]}
        edges={[
          { from: 'sample', to: 'scene', label: t.inScene },
          { from: 'sd', to: 'sample', label: t.inSample },
          { from: 'sa', to: 'sample', label: t.onSample },
          { from: 'sa', to: 'inst', label: t.target },
          { from: 'inst', to: 'cat', label: t.classify },
          { from: 'sa', to: 'attr' },
        ]}
      />
      <Chain
        steps={[
          { label: t.idsFirst },
          { label: t.attrCat },
          { label: t.instance },
          { label: t.annotation, sub: t.mostRefs },
          { label: t.indexes, tone: 'after' },
        ]}
        caption={t.caption}
      />
    </>
  );
}

/** 3D 박스를 사진에 투영하고, 이미지 크기로 나눠 0 ~ 1 좌표로 맞추는 과정 */
export function Labels({ lang }: P) {
  const t = T[lang].labels;
  // 3D 상자의 앞면과 뒷면 꼭짓점
  const f = { x: 34, y: 88, w: 84, h: 54 };
  const d = { x: 34, y: -26 };
  const box = (dx: number, dy: number, w: number, h: number) => `M${dx} ${dy} h${w} v${h} h${-w} z`;

  return (
    <figure className={s.figure}>
      <div className={s.scroll}>
        <svg className={s.svg} viewBox="0 0 680 220" style={{ minWidth: 560 }} role="img" aria-label={t.label}>
          {/* 1. 3D 박스 */}
          <path className={s.illLine} d={box(f.x, f.y, f.w, f.h)} />
          <path className={s.illLine} d={`M${f.x} ${f.y} l${d.x} ${d.y} h${f.w} l${-d.x} ${-d.y} M${f.x + f.w} ${f.y + f.h} l${d.x} ${d.y} v${-f.h}`} />
          <path className={s.illHidden} d={`M${f.x} ${f.y + f.h} l${d.x} ${d.y} h${f.w} M${f.x + d.x} ${f.y + d.y} v${f.h}`} />
          <text className={s.illStrong} x={20} y={180}>
            {t.box}
          </text>
          <text className={s.illText} x={20} y={198}>
            {t.boxSub}
          </text>

          {/* 화살표 1 */}
          <line className={s.illFaint} x1={176} y1={132} x2={226} y2={132} markerEnd="url(#arrow-muted)" />
          <text className={s.illText} x={180} y={124}>
            {t.project}
          </text>

          {/* 2. 사진 위 윤곽선 */}
          <rect className={s.illFrame} x={236} y={46} width={190} height={118} />
          <path className={s.illLine} d={`${box(280, 96, 56, 40)} M280 96 l18 -12 h56 l-18 12 M336 136 l18 -12 v-40`} />
          <path className={s.illBefore} d="M402 54 h40 v30 h-40 z" strokeDasharray="4 3" />
          <text className={s.illTextBefore} x={360} y={100}>
            {t.offscreen}
          </text>
          <text className={s.illStrong} x={236} y={180}>
            {t.outline}
          </text>
          <text className={s.illText} x={236} y={198}>
            {t.pixels}
          </text>

          {/* 화살표 2 */}
          <line className={s.illFaint} x1={448} y1={132} x2={482} y2={132} markerEnd="url(#arrow-muted)" />
          <text className={s.illText} x={446} y={124}>
            {t.divide}
          </text>

          {/* 3. 0 ~ 1 좌표 */}
          <rect className={s.illFrame} x={490} y={46} width={176} height={118} />
          <text className={s.illText} x={482} y={42}>
            0
          </text>
          <text className={s.illText} x={662} y={42}>
            1
          </text>
          <text className={s.illText} x={480} y={168}>
            1
          </text>
          <path className={s.illAfter} d={`${box(532, 96, 52, 38)} M532 96 l17 -11 h52 l-17 11 M584 134 l17 -11 v-38`} />
          <path className={s.illAfter} d="M616 112 h32 v30 h-32 z" strokeDasharray="4 3" />
          <text className={s.illStrong} x={490} y={180}>
            {t.same}
          </text>
          <text className={s.illText} x={490} y={198}>
            {t.sameSub}
          </text>
        </svg>
      </div>
      <figcaption className={s.caption}>{t.caption}</figcaption>
    </figure>
  );
}
