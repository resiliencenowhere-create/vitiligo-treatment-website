interface Props {
  className?: string;
}

/** Surgical Treatment — skin transplantation concept. */
export default function SurgicalIllustration({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 320 200" className={className} role="img" aria-label="Surgical treatment skin transplantation concept">
      {/* donor skin layer */}
      <g transform="translate(60,50)">
        <rect x="0" y="0" width="70" height="40" rx="4" fill="#fbf7ee" stroke="#c08f2e" strokeWidth="1.25" />
        <rect x="0" y="8" width="70" height="6" fill="#ddbd6e" opacity="0.5" />
        <rect x="0" y="22" width="70" height="6" fill="#ead7a3" opacity="0.5" />
        <text x="35" y="58" textAnchor="middle" className="fill-navy-700" style={{ fontSize: '9px', fontWeight: 500 }}>
          Donor
        </text>
      </g>

      {/* transfer arrow */}
      <path d="M140,70 L180,70" stroke="#ddbd6e" strokeWidth="1.5" fill="none" />
      <path d="M175,66 L183,70 L175,74" fill="none" stroke="#ddbd6e" strokeWidth="1.5" />

      {/* recipient area */}
      <g transform="translate(190,50)">
        <rect x="0" y="0" width="70" height="40" rx="4" fill="#f3f8fc" stroke="#3a5d99" strokeWidth="1.25" />
        <rect x="8" y="10" width="54" height="20" rx="2" fill="#c9dff2" opacity="0.6" stroke="#5a7fb8" strokeWidth="0.75" />
        <text x="35" y="58" textAnchor="middle" className="fill-navy-700" style={{ fontSize: '9px', fontWeight: 500 }}>
          Recipient
        </text>
      </g>

      {/* suture marks */}
      <line x1="198" y1="10" x2="198" y2="30" stroke="#3a5d99" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="252" y1="10" x2="252" y2="30" stroke="#3a5d99" strokeWidth="1" strokeDasharray="2 2" />
    </svg>
  );
}
