interface Props {
  className?: string;
}

/**
 * Optical Examination — simple horizontal composition.
 * Wood's Lamp and Dermoscopy shown as two optical devices beaming onto skin.
 */
export default function OpticalIllustration({ className = '' }: Props) {
  return (
    <svg
      viewBox="0 0 800 200"
      className={className}
      role="img"
      aria-label="Optical examination with Wood's lamp and dermoscopy"
    >
      <defs>
        <linearGradient id="beamWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c9dff2" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#c9dff2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="beamDerma" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5ecd2" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#f5ecd2" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* skin baseline */}
      <line x1="40" y1="160" x2="760" y2="160" stroke="#b8cce4" strokeWidth="1.5" />
      <line x1="40" y1="166" x2="760" y2="166" stroke="#dbe5f0" strokeWidth="1" />

      {/* Wood's Lamp */}
      <g transform="translate(200,30)">
        <rect x="-40" y="0" width="80" height="34" rx="6" fill="#f3f8fc" stroke="#3a5d99" strokeWidth="1.25" />
        <rect x="-30" y="8" width="60" height="18" rx="3" fill="#c9dff2" />
        <text x="0" y="-8" textAnchor="middle" className="fill-navy-800" style={{ fontSize: '12px', fontWeight: 600 }}>
          Wood&apos;s Lamp
        </text>
        <path d="M-26,34 L-30,150 L30,150 L26,34 Z" fill="url(#beamWood)" />
      </g>

      {/* Dermoscopy */}
      <g transform="translate(600,30)">
        <circle cx="0" cy="17" r="24" fill="#fbf7ee" stroke="#c08f2e" strokeWidth="1.25" />
        <circle cx="0" cy="17" r="12" fill="#f5ecd2" />
        <text x="0" y="-8" textAnchor="middle" className="fill-navy-800" style={{ fontSize: '12px', fontWeight: 600 }}>
          Dermoscopy
        </text>
        <path d="M-20,34 L-26,150 L26,150 L20,34 Z" fill="url(#beamDerma)" />
      </g>

      {/* connection baseline label */}
      <text x="400" y="186" textAnchor="middle" className="fill-navy-400" style={{ fontSize: '9px', letterSpacing: '0.2em' }}>
        OPTICAL EXAMINATION
      </text>
    </svg>
  );
}
