interface Props {
  className?: string;
}

/** Phototherapy — light wavelength and skin regeneration concept. */
export default function PhototherapyIllustration({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 320 200" className={className} role="img" aria-label="Phototherapy light wavelength and skin regeneration">
      {/* light source panel */}
      <g transform="translate(60,30)">
        <rect x="0" y="0" width="60" height="14" rx="3" fill="#3a5d99" />
        <rect x="6" y="3" width="48" height="8" rx="2" fill="#74a8d8" />
      </g>

      {/* wavelength beams */}
      <g transform="translate(90,44)">
        <path d="M0,0 L0,90" stroke="#c9dff2" strokeWidth="6" opacity="0.5" />
        <path d="M-18,0 L-18,90" stroke="#a3c8e8" strokeWidth="4" opacity="0.6" />
        <path d="M18,0 L18,90" stroke="#ddbd6e" strokeWidth="4" opacity="0.6" />
      </g>

      {/* skin surface with regeneration cells */}
      <g transform="translate(40,134)">
        <line x1="0" y1="0" x2="240" y2="0" stroke="#b8cce4" strokeWidth="1.5" />
        <circle cx="60" cy="14" r="6" fill="#e3eff8" stroke="#5a7fb8" strokeWidth="1" />
        <circle cx="120" cy="18" r="5" fill="#c9dff2" stroke="#5a7fb8" strokeWidth="1" />
        <circle cx="180" cy="14" r="6" fill="#e3eff8" stroke="#5a7fb8" strokeWidth="1" />
        <text x="120" y="44" textAnchor="middle" className="fill-navy-700" style={{ fontSize: '9px', fontWeight: 500 }}>
          Skin Regeneration
        </text>
      </g>
    </svg>
  );
}
