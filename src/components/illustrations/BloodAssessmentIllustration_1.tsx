interface Props {
  className?: string;
}

/**
 * Blood & Immune Assessment — hexagonal scientific illustration.
 * A central hexagon node surrounded by six hexagonal immune-analysis nodes,
 * connected by thin lines. Pure SVG, no external assets.
 */
export default function BloodAssessmentIllustration({ className = '' }: Props) {
  const nodes = [
    { label: 'Lymphocyte Subsets', x: 250, y: 70 },
    { label: 'Cytokines', x: 395, y: 155 },
    { label: 'Immune Panel', x: 395, y: 325 },
    { label: 'Trace Elements', x: 250, y: 410 },
    { label: 'Ceruloplasmin', x: 105, y: 325 },
    { label: 'Multi-gene Sequencing', x: 105, y: 155 },
  ];

  const center = { x: 250, y: 240 };

  const hexPath = (cx: number, cy: number, r: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return `M${pts.join('L')}Z`;
  };

  return (
    <svg
      viewBox="0 0 500 480"
      className={className}
      role="img"
      aria-label="Blood and immune assessment hexagonal diagnostic system"
    >
      <defs>
        <linearGradient id="hexFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3f8fc" />
          <stop offset="100%" stopColor="#e3eff8" />
        </linearGradient>
        <linearGradient id="hexCenterFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#dbe5f0" />
          <stop offset="100%" stopColor="#b8cce4" />
        </linearGradient>
      </defs>

      {/* connectors */}
      {nodes.map((n, i) => (
        <line
          key={i}
          x1={center.x}
          y1={center.y}
          x2={n.x}
          y2={n.y}
          stroke="#a3c8e8"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
      ))}

      {/* center hexagon */}
      <path d={hexPath(center.x, center.y, 52)} fill="url(#hexCenterFill)" stroke="#3a5d99" strokeWidth="1.5" />
      <text
        x={center.x}
        y={center.y - 4}
        textAnchor="middle"
        className="fill-navy-800"
        style={{ fontSize: '11px', fontWeight: 600 }}
      >
        Immune
      </text>
      <text
        x={center.x}
        y={center.y + 10}
        textAnchor="middle"
        className="fill-navy-800"
        style={{ fontSize: '11px', fontWeight: 600 }}
      >
        Core
      </text>

      {/* surrounding hexagons */}
      {nodes.map((n, i) => (
        <g key={i}>
          <path d={hexPath(n.x, n.y, 44)} fill="url(#hexFill)" stroke="#5a7fb8" strokeWidth="1.25" />
          <text
            x={n.x}
            y={n.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-navy-700"
            style={{ fontSize: '9.5px', fontWeight: 500 }}
          >
            <tspan x={n.x} dy="-0.3em">
              {n.label.split(' ')[0]}
            </tspan>
            <tspan x={n.x} dy="1.1em">
              {n.label.split(' ').slice(1).join(' ')}
            </tspan>
          </text>
        </g>
      ))}
    </svg>
  );
}
