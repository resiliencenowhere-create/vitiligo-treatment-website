interface Props {
  className?: string;
}

/** Traditional Chinese Medicine — herbs → preparation → herbal medicine flow. */
export default function TcmHerbsIllustration({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 320 200" className={className} role="img" aria-label="Traditional Chinese Medicine herbs preparation flow">
      {/* herbs */}
      <g transform="translate(40,40)">
        <path d="M0,60 C-8,30 0,10 0,10 C0,10 8,30 0,60" fill="#ddbd6e" opacity="0.8" />
        <path d="M-14,60 C-22,32 -14,12 -14,12 C-14,12 -6,32 -14,60" fill="#ead7a3" opacity="0.8" />
        <path d="M14,60 C6,32 14,12 14,12 C14,12 22,32 14,60" fill="#c08f2e" opacity="0.7" />
        <rect x="-22" y="60" width="44" height="14" rx="3" fill="#fbf7ee" stroke="#c08f2e" strokeWidth="1" />
        <text x="0" y="92" textAnchor="middle" className="fill-navy-700" style={{ fontSize: '9px', fontWeight: 500 }}>
          Herbs
        </text>
      </g>

      {/* arrow */}
      <path d="M95,70 L135,70" stroke="#ddbd6e" strokeWidth="1.5" fill="none" />
      <path d="M130,66 L138,70 L130,74" fill="none" stroke="#ddbd6e" strokeWidth="1.5" />

      {/* preparation (mortar) */}
      <g transform="translate(160,40)">
        <path d="M-26,70 Q-26,86 0,86 Q26,86 26,70 Z" fill="#f3f8fc" stroke="#3a5d99" strokeWidth="1.25" />
        <line x1="-12" y1="20" x2="12" y2="20" stroke="#3a5d99" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="0" y1="20" x2="0" y2="64" stroke="#3a5d99" strokeWidth="2.5" />
        <text x="0" y="102" textAnchor="middle" className="fill-navy-700" style={{ fontSize: '9px', fontWeight: 500 }}>
          Preparation
        </text>
      </g>

      {/* arrow */}
      <path d="M215,70 L255,70" stroke="#ddbd6e" strokeWidth="1.5" fill="none" />
      <path d="M250,66 L258,70 L250,74" fill="none" stroke="#ddbd6e" strokeWidth="1.5" />

      {/* herbal medicine bowl */}
      <g transform="translate(280,40)">
        <path d="M-24,70 Q-24,86 0,86 Q24,86 24,70 Z" fill="#fbf7ee" stroke="#c08f2e" strokeWidth="1.25" />
        <ellipse cx="0" cy="70" rx="24" ry="6" fill="#ddbd6e" opacity="0.6" />
        <text x="0" y="102" textAnchor="middle" className="fill-navy-700" style={{ fontSize: '9px', fontWeight: 500 }}>
          Herbal Medicine
        </text>
      </g>
    </svg>
  );
}
