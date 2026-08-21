interface Props {
  className?: string;
}

/**
 * TCM Syndrome Differentiation — cross-shaped medical diagram.
 * Four diagnostic methods arranged in a cross around a central TCM node.
 *
 *        望  Observation
 *             |
 *  切 ─── TCM ─── 闻
 *  Pulse       Listening
 *             |
 *        问  Inquiry
 */
export default function TcmIllustration({ className = '' }: Props) {
  const center = { x: 250, y: 250 };
  const offset = 150;

  const nodes = [
    { cn: '望', label: 'Observation', x: center.x, y: center.y - offset },
    { cn: '闻', label: 'Listening', x: center.x + offset, y: center.y },
    { cn: '问', label: 'Inquiry', x: center.x, y: center.y + offset },
    { cn: '切', label: 'Pulse Diagnosis', x: center.x - offset, y: center.y },
  ];

  return (
    <svg
      viewBox="0 0 500 500"
      className={className}
      role="img"
      aria-label="Traditional Chinese Medicine syndrome differentiation cross diagram"
    >
      <defs>
        <radialGradient id="tcmCenter" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fbf7ee" />
          <stop offset="100%" stopColor="#f5ecd2" />
        </radialGradient>
      </defs>

      {/* cross connecting lines (drawn behind nodes) */}
      <line x1={center.x} y1={center.y - offset} x2={center.x} y2={center.y + offset} stroke="#ddbd6e" strokeWidth="1" opacity="0.55" />
      <line x1={center.x - offset} y1={center.y} x2={center.x + offset} y2={center.y} stroke="#ddbd6e" strokeWidth="1" opacity="0.55" />

      {/* center circle */}
      <circle cx={center.x} cy={center.y} r="62" fill="url(#tcmCenter)" stroke="#c08f2e" strokeWidth="1.5" />
      <text
        x={center.x}
        y={center.y - 6}
        textAnchor="middle"
        className="fill-gold-800"
        style={{ fontSize: '13px', fontWeight: 600 }}
      >
        TCM
      </text>
      <text
        x={center.x}
        y={center.y + 12}
        textAnchor="middle"
        className="fill-gold-800"
        style={{ fontSize: '10px', fontWeight: 500 }}
      >
        Differentiation
      </text>

      {/* four diagnostic nodes */}
      {nodes.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r="34" fill="#fbf7ee" stroke="#c08f2e" strokeWidth="1.25" />
          <text
            x={n.x}
            y={n.y - 2}
            textAnchor="middle"
            className="fill-gold-700"
            style={{ fontSize: '18px', fontWeight: 600, fontFamily: '"Noto Serif SC", serif' }}
          >
            {n.cn}
          </text>
          <text
            x={n.x}
            y={n.y + 16}
            textAnchor="middle"
            className="fill-navy-700"
            style={{ fontSize: '8.5px', fontWeight: 500 }}
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
