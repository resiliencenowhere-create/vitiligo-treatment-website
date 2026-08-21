import { useState, type ReactElement } from 'react';

interface Props {
  className?: string;
  onNodeClick?: (id: string) => void;
}

interface NodeInfo {
  id: string;
  cn: string;
  label: string;
  sub: string;
  x: number;
  y: number;
}

const center = { x: 250, y: 250 };
const scale = 1.3;
const diagramScale = 190 / 165;
const ringRadius = 140 * diagramScale;
const auraRadius = 190;
const outerRingRadius = 190;
const centerCircleRadius = 58 * diagramScale;
const nodeCircleRadius = 34 * diagramScale;
const nodeLabelOffset = nodeCircleRadius + 8 * diagramScale + 10;
const nodeSubOffset = nodeCircleRadius + 20 * diagramScale + 10;
const nodeIcons: Array<(color: string) => ReactElement> = [
  (color) => (
    <>
      <path d="M-8,0 C-4,-5 4,-5 8,0 C4,5 -4,5 -8,0 Z" fill="none" stroke={color} strokeWidth="1.3" />
      <circle r="2" fill={color} />
    </>
  ),
  (color) => (
    <>
      <circle cx="-6" cy="0" r="1.4" fill={color} />
      <path d="M-2,-4 A6,6 0 0 1 -2,4" fill="none" stroke={color} strokeWidth="1.2" />
      <path d="M1.5,-6 A9,9 0 0 1 1.5,6" fill="none" stroke={color} strokeWidth="1.2" />
    </>
  ),
  (color) => (
    <path
      d="M-7,-5 L7,-5 L7,2 L-1,2 L-3.2,5 L-2.7,2 L-7,2 Z"
      fill="none"
      stroke={color}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  ),
  (color) => (
    <path d="M-8,0 L-4,0 L-2,-4 L0,4 L2,-2 L4,0 L8,0" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
  ),
];

export default function TcmIllustration({ className = '', onNodeClick }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);

  const nodes: NodeInfo[] = [
    { id: 'observation', cn: '望', label: 'Observation', sub: '(Wang)', x: center.x, y: center.y - ringRadius },
    { id: 'listening', cn: '闻', label: 'Listening', sub: '(Wen)', x: center.x + ringRadius, y: center.y },
    { id: 'inquiry', cn: '问', label: 'Inquiry', sub: '(Wen)', x: center.x, y: center.y + ringRadius },
    { id: 'palpation', cn: '切', label: 'Palpation', sub: '(Qie)', x: center.x - ringRadius, y: center.y },
  ];

  return (
    <svg viewBox="0 0 500 520" className={className} role="img" aria-label="TCM syndrome differentiation circular diagram">
      <defs>
        <radialGradient id="tcmAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ddbd6e" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ddbd6e" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={center.x} cy={center.y} r={auraRadius} fill="url(#tcmAura)" className="animate-soft-glow" />
      <circle cx={center.x} cy={center.y} r={outerRingRadius} fill="none" stroke="#f1dfb8" strokeWidth="1" />
      <circle cx={center.x} cy={center.y} r={ringRadius} fill="none" stroke="#ddbd6e" strokeWidth="1.2" strokeDasharray="2 8" className="animate-dash-flow" />

      <line x1={center.x} y1={center.y - ringRadius} x2={center.x} y2={center.y + ringRadius} stroke="#ead7a3" strokeWidth="1" />
      <line x1={center.x - ringRadius} y1={center.y} x2={center.x + ringRadius} y2={center.y} stroke="#ead7a3" strokeWidth="1" />

      <circle cx={center.x} cy={center.y} r={centerCircleRadius} fill="#fffdfa" stroke="#c08f2e" strokeWidth="1.7" className="animate-gentle-pulse" />
      <text x={center.x} y={center.y - 14} textAnchor="middle" className="fill-gold-800" style={{ fontSize: `${21 * scale}px`, fontWeight: 600 }}>
        TCM
      </text>
      <text x={center.x} y={center.y + 10} textAnchor="middle" className="fill-gold-800" style={{ fontSize: `${11 * scale}px`, fontWeight: 500 }}>
        Syndrome
      </text>
      <text x={center.x} y={center.y + 28} textAnchor="middle" className="fill-gold-800" style={{ fontSize: `${11 * scale}px`, fontWeight: 500 }}>
        Differentiation
      </text>

      {nodes.map((n, i) => {
        const active = hovered === i;
        const stroke = active ? '#a4731f' : '#c08f2e';
        return (
          <g
            key={n.id}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(i)}
            onBlur={() => setHovered(null)}
            onClick={() => onNodeClick?.(n.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onNodeClick?.(n.id);
              }
            }}
            tabIndex={0}
            role={onNodeClick ? 'link' : undefined}
            aria-label={onNodeClick ? `Open ${n.label}` : undefined}
            style={{ cursor: onNodeClick ? 'pointer' : 'default', outline: 'none' }}
            transform={active ? `translate(${n.x} ${n.y}) scale(1.05) translate(${-n.x} ${-n.y})` : undefined}
            className="transition-transform duration-300"
          >
            <circle cx={n.x} cy={n.y} r={nodeCircleRadius} fill="#fffaf3" stroke={stroke} strokeWidth={active ? 1.9 : 1.3} />
            <g transform={`translate(${n.x} ${n.y}) scale(${scale})`}>{nodeIcons[i](stroke)}</g>
            <text x={n.x} y={n.y + nodeLabelOffset} textAnchor="middle" className="fill-navy-800" style={{ fontSize: `${9 * scale}px`, fontWeight: 600 }}>
              {n.label}
            </text>
            <text x={n.x} y={n.y + nodeSubOffset} textAnchor="middle" className="fill-navy-500" style={{ fontSize: `${8 * scale}px` }}>
              {n.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
