import { useState, type ReactElement } from 'react';

interface Props {
  className?: string;
  onNodeClick?: (id: string) => void;
}

interface NodeInfo {
  id: string;
  label: string;
  subtitle: string;
  x: number;
  y: number;
}

const center = { x: 250, y: 250 };
const contentScale = 1.3;

const nodes: NodeInfo[] = [
  { id: 'lymphocyte-subsets', label: 'Lymphocyte Subsets', subtitle: 'T-cell subset analysis', x: 250, y: 82 },
  { id: 'cytokines', label: 'Cytokines', subtitle: 'Inflammatory marker panel', x: 412, y: 176 },
  { id: 'immune-panel', label: 'Immune Panel', subtitle: 'Autoantibody screening', x: 412, y: 364 },
  { id: 'multi-gene-sequencing', label: 'Multi-gene Sequencing', subtitle: 'Genetic predisposition test', x: 250, y: 456 },
  { id: 'ceruloplasmin', label: 'Ceruloplasmin', subtitle: 'Copper protein analysis', x: 88, y: 364 },
  { id: 'trace-elements', label: 'Trace Elements', subtitle: 'Zn, Fe, Mg, Se levels', x: 88, y: 176 },
];

const nodeIcons: Array<(color: string) => ReactElement> = [
  (color) => (
    <>
      <circle r="8" fill="none" stroke={color} strokeWidth="1.5" />
      <circle cx="2" cy="-2" r="2" fill={color} />
    </>
  ),
  (color) => (
    <>
      <circle cx="-6" cy="4" r="2" fill="none" stroke={color} strokeWidth="1.3" />
      <circle cx="6" cy="4" r="2" fill="none" stroke={color} strokeWidth="1.3" />
      <circle cx="0" cy="-6" r="2" fill="none" stroke={color} strokeWidth="1.3" />
      <line x1="-4.5" y1="3" x2="-1" y2="-4.2" stroke={color} strokeWidth="1.2" />
      <line x1="4.5" y1="3" x2="1" y2="-4.2" stroke={color} strokeWidth="1.2" />
      <line x1="-4" y1="4" x2="4" y2="4" stroke={color} strokeWidth="1.2" />
    </>
  ),
  (color) => (
    <path
      d="M0,-9 L7,-6 V1 C7,5 3,8 0,9 C-3,8 -7,5 -7,1 V-6 Z"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
    />
  ),
  (color) => (
    <>
      <path d="M-5,-8 C-1,-2 1,2 5,8" fill="none" stroke={color} strokeWidth="1.3" />
      <path d="M5,-8 C1,-2 -1,2 -5,8" fill="none" stroke={color} strokeWidth="1.3" />
      <line x1="-3" y1="-4" x2="3" y2="-4" stroke={color} strokeWidth="1.1" />
      <line x1="-4" y1="0" x2="4" y2="0" stroke={color} strokeWidth="1.1" />
      <line x1="-3" y1="4" x2="3" y2="4" stroke={color} strokeWidth="1.1" />
    </>
  ),
  (color) => (
    <>
      <circle r="8" fill="none" stroke={color} strokeWidth="1.4" />
      <text x="0" y="4" textAnchor="middle" style={{ fontSize: '10px', fontWeight: 700 }} fill={color}>
        Cu
      </text>
    </>
  ),
  (color) => (
    <>
      <rect x="-8" y="-8" width="7" height="7" rx="1.4" fill="none" stroke={color} strokeWidth="1.2" />
      <rect x="1" y="-8" width="7" height="7" rx="1.4" fill="none" stroke={color} strokeWidth="1.2" />
      <rect x="-8" y="1" width="7" height="7" rx="1.4" fill="none" stroke={color} strokeWidth="1.2" />
      <rect x="1" y="1" width="7" height="7" rx="1.4" fill="none" stroke={color} strokeWidth="1.2" />
    </>
  ),
];

export default function BloodAssessmentIllustration({ className = '', onNodeClick }: Props) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <svg viewBox="0 0 500 520" className={className} role="img" aria-label="Blood and immune assessment network diagram">
      <defs>
        <radialGradient id="bloodCenterAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#74a8d8" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#74a8d8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bloodTube" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#db4b57" />
          <stop offset="100%" stopColor="#b22e3d" />
        </linearGradient>
        <clipPath id="bloodTubeClip">
          <path d="M236,185 L236,300 A14,14 0 0 0 264,300 L264,185 Z" />
        </clipPath>
      </defs>

      <circle cx={center.x} cy={center.y} r="190" fill="none" stroke="#dbe5f0" strokeWidth="1" />
      <circle cx={center.x} cy={center.y} r="130" fill="none" stroke="#e3eff8" strokeWidth="1" />
      <circle cx={center.x} cy={center.y} r="88" fill="none" stroke="#e3eff8" strokeWidth="1" strokeDasharray="3 5" className="animate-dash-flow" />
      <circle cx={center.x} cy={center.y} r="92" fill="url(#bloodCenterAura)" className="animate-soft-glow" />

      {nodes.map((n, i) => (
        <g key={`line-${n.id}`}>
          <line
            x1={center.x}
            y1={center.y}
            x2={n.x}
            y2={n.y}
            stroke={hovered === i ? '#3a5d99' : '#c9dff2'}
            strokeWidth={hovered === i ? 1.9 : 1.2}
            opacity={hovered === null || hovered === i ? 1 : 0.35}
            className="transition-all duration-300"
          />
          <circle cx={(center.x + n.x) / 2} cy={(center.y + n.y) / 2} r="2.3" fill="#a3c8e8" />
        </g>
      ))}

      <g>
        <rect x="236" y="166" width="28" height="20" rx="5" fill="#9cb6d6" stroke="#5a7fb8" strokeWidth="1.1" />
        <path d="M236,185 L236,300 A14,14 0 0 0 264,300 L264,185 Z" fill="#f8fbff" stroke="#8aa9d2" strokeWidth="1.5" />
        <g clipPath="url(#bloodTubeClip)">
          <rect x="234" y="230" width="32" height="80" fill="url(#bloodTube)" className="animate-liquid-wave" />
          <rect x="246" y="225" width="6" height="85" fill="#ffffff" opacity="0" className="animate-shimmer" />
        </g>
      </g>

      {nodes.map((n, i) => {
        const active = hovered === i;
        const iconColor = active ? '#3a5d99' : '#5088c4';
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
            {/* Larger invisible hit area for easier clicking */}
            <circle cx={n.x} cy={n.y} r="42" fill="transparent" />
            <circle cx={n.x} cy={n.y} r="28" fill="#ffffff" stroke={active ? '#3a5d99' : '#c9dff2'} strokeWidth={active ? 1.8 : 1.2} />
            <g transform={`translate(${n.x} ${n.y}) scale(${contentScale})`}>{nodeIcons[i](iconColor)}</g>

            <g transform={`translate(${n.x} ${n.y}) scale(${contentScale}) translate(${-n.x} ${-n.y})`}>
              <text x={n.x} y={n.y + 44} textAnchor="middle" className="fill-navy-800" style={{ fontSize: '8.8px', fontWeight: 600 }}>
                {n.label.split(' ').slice(0, 2).join(' ')}
              </text>
              {n.label.split(' ').length > 2 && (
                <text x={n.x} y={n.y + 55} textAnchor="middle" className="fill-navy-800" style={{ fontSize: '8.8px', fontWeight: 600 }}>
                  {n.label.split(' ').slice(2).join(' ')}
                </text>
              )}
              <text x={n.x} y={n.y + (n.label.split(' ').length > 2 ? 69 : 59)} textAnchor="middle" className="fill-navy-500" style={{ fontSize: '7.8px' }}>
                {n.subtitle}
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
