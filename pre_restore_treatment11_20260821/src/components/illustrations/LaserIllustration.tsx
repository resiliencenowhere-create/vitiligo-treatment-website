interface Props {
  className?: string;
}

/** Laser Therapy — precision laser concept. */
export default function LaserIllustration({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 320 200" className={className} role="img" aria-label="Laser therapy precision concept">
      {/* laser device */}
      <g transform="translate(50,40)">
        <rect x="0" y="0" width="50" height="26" rx="4" fill="#3a5d99" />
        <rect x="50" y="10" width="14" height="6" fill="#1e3559" />
        <rect x="64" y="11" width="6" height="4" fill="#c08f2e" />
      </g>

      {/* precision beam */}
      <line x1="120" y1="53" x2="210" y2="100" stroke="#c08f2e" strokeWidth="2" />
      <line x1="120" y1="53" x2="210" y2="100" stroke="#f5ecd2" strokeWidth="0.75" />

      {/* target spot */}
      <g transform="translate(210,100)">
        <circle cx="0" cy="0" r="14" fill="none" stroke="#c08f2e" strokeWidth="1.25" />
        <circle cx="0" cy="0" r="6" fill="#ddbd6e" opacity="0.7" />
        <circle cx="0" cy="0" r="2" fill="#c08f2e" />
      </g>

      {/* skin surface */}
      <line x1="40" y1="150" x2="280" y2="150" stroke="#b8cce4" strokeWidth="1.5" />
      <text x="160" y="176" textAnchor="middle" className="fill-navy-700" style={{ fontSize: '9px', fontWeight: 500 }}>
        Targeted Precision
      </text>
    </svg>
  );
}
