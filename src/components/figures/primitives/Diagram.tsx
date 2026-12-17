import { Fragment } from 'react';

import s from '../figures.module.css';
import { lines, textWidth, type Tone } from './svg';

export type DNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** 줄바꿈은 \n */
  label: string;
  sub?: string;
  kind?: 'box' | 'store' | 'actor';
  tone?: Tone;
};

export type DEdge = {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
  tone?: Tone;
  /** 같은 두 노드 사이에 선이 여러 개일 때 옆으로 띄우는 거리 */
  offset?: number;
  /** 글자를 놓을 위치. 0은 시작점, 1은 끝점. 선이 교차해 글자가 겹칠 때 옮긴다. */
  labelAt?: number;
};

/** 여러 노드를 묶는 점선 테두리. 선의 from·to에 id를 쓰면 테두리에 닿는다. */
export type DGroup = { id: string; x: number; y: number; w: number; h: number; label: string };

type Point = { x: number; y: number };

/** 노드 중심에서 상대 노드 중심으로 그은 선이 노드 테두리와 만나는 점 */
function border(n: DNode, toward: Point, shift: Point): Point {
  const c = { x: n.x + n.w / 2 + shift.x, y: n.y + n.h / 2 + shift.y };
  const dx = toward.x - c.x;
  const dy = toward.y - c.y;
  const t = Math.min(dx === 0 ? Infinity : n.w / 2 / Math.abs(dx), dy === 0 ? Infinity : n.h / 2 / Math.abs(dy));
  return { x: c.x + dx * t, y: c.y + dy * t };
}

function center(n: DNode): Point {
  return { x: n.x + n.w / 2, y: n.y + n.h / 2 };
}

function Edge({ edge, nodes }: { edge: DEdge; nodes: Map<string, DNode> }) {
  const a = nodes.get(edge.from);
  const b = nodes.get(edge.to);
  if (!a || !b) return null;

  const ca = center(a);
  const cb = center(b);
  const len = Math.hypot(cb.x - ca.x, cb.y - ca.y) || 1;
  const off = edge.offset ?? 0;
  const shift = { x: (-(cb.y - ca.y) / len) * off, y: ((cb.x - ca.x) / len) * off };

  const p1 = border(a, { x: cb.x + shift.x, y: cb.y + shift.y }, shift);
  const p2 = border(b, { x: ca.x + shift.x, y: ca.y + shift.y }, shift);
  // 화살촉이 테두리에 묻히지 않도록 끝을 조금 당긴다.
  const back = 3 / Math.hypot(p2.x - p1.x, p2.y - p1.y);
  const end = { x: p2.x - (p2.x - p1.x) * back, y: p2.y - (p2.y - p1.y) * back };

  const tone = edge.tone ?? 'plain';
  const at = edge.labelAt ?? 0.5;
  const mid = { x: p1.x + (p2.x - p1.x) * at, y: p1.y + (p2.y - p1.y) * at };
  const lw = edge.label ? textWidth(edge.label, 11) + 10 : 0;

  return (
    <g className={s[`edge-${tone}`]}>
      <line
        x1={p1.x}
        y1={p1.y}
        x2={end.x}
        y2={end.y}
        strokeDasharray={edge.dashed ? '5 4' : undefined}
        markerEnd={`url(#arrow-${tone})`}
      />
      {edge.label && (
        <>
          <rect className={s.edgeLabelBg} x={mid.x - lw / 2} y={mid.y - 9} width={lw} height={18} />
          <text className={s.edgeLabel} x={mid.x} y={mid.y + 4} textAnchor="middle">
            {edge.label}
          </text>
        </>
      )}
    </g>
  );
}

function Node({ node }: { node: DNode }) {
  const { x, y, w, h } = node;
  const label = lines(node.label);
  const rows = label.length + (node.sub ? 1 : 0);
  const kind = node.kind ?? 'box';
  // A store is a cylinder: the top ellipse takes `ry` of the height, so text centers on the body.
  const ry = kind === 'store' ? Math.min(8, h * 0.14) : 0;
  const top = y + h / 2 + ry / 2 - (rows * 16) / 2 + 12;

  return (
    <g className={`${s.node} ${s[`node-${kind}`]} ${node.tone ? s[`tone-${node.tone}`] : ''}`}>
      {kind === 'store' ? (
        <>
          <path
            d={`M ${x} ${y + ry} V ${y + h - ry} A ${w / 2} ${ry} 0 0 0 ${x + w} ${y + h - ry} V ${y + ry} A ${w / 2} ${ry} 0 0 0 ${x} ${y + ry} Z`}
          />
          <ellipse cx={x + w / 2} cy={y + ry} rx={w / 2} ry={ry} />
        </>
      ) : (
        <rect x={x} y={y} width={w} height={h} rx={kind === 'actor' ? h / 2 : 2} />
      )}
      <text x={x + w / 2} textAnchor="middle">
        {label.map((l, i) => (
          <tspan key={i} x={x + w / 2} y={top + i * 16}>
            {l}
          </tspan>
        ))}
        {node.sub && (
          <tspan className={s.nodeSub} x={x + w / 2} y={top + label.length * 16}>
            {node.sub}
          </tspan>
        )}
      </text>
    </g>
  );
}

export function Diagram({
  width,
  height,
  nodes,
  edges,
  groups = [],
  caption,
  label,
}: {
  width: number;
  height: number;
  nodes: DNode[];
  edges: DEdge[];
  groups?: DGroup[];
  caption?: string;
  /** 화면 낭독기용 설명 */
  label: string;
}) {
  const byId = new Map<string, DNode>([...groups, ...nodes].map((n) => [n.id, n]));
  return (
    <figure className={s.figure}>
      <div className={s.scroll}>
        <svg
          className={s.svg}
          viewBox={`0 0 ${width} ${height}`}
          style={{ minWidth: Math.min(width, 560) }}
          role="img"
          aria-label={label}
        >
          {groups.map((g) => (
            <g key={g.id} className={s.group}>
              <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={6} />
              <text x={g.x + 12} y={g.y + 18}>
                {g.label}
              </text>
            </g>
          ))}
          {edges.map((e, i) => (
            <Fragment key={i}>
              <Edge edge={e} nodes={byId} />
            </Fragment>
          ))}
          {nodes.map((n) => (
            <Node key={n.id} node={n} />
          ))}
        </svg>
      </div>
      {caption && <figcaption className={s.caption}>{caption}</figcaption>}
    </figure>
  );
}
