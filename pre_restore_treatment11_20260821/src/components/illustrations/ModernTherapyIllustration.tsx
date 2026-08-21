interface Props {
  className?: string;
}

/** Modern Medical Therapy — cells / immune / injection concept. */
export default function ModernTherapyIllustration({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 320 200" className={className} role="img" aria-label="Modern medical therapy immune and injection concept">
      {/* immune cells */}
      <g transform="translate(60,60)">
        <circle cx="0" cy="0" r="22" fill="#e3eff8" stroke="#3a5d99" strokeWidth="1.25" />
        <circle cx="-6" cy="-4" r="6" fill="#8aa9d2" opacity="0.7" />
        <circle cx="8" cy="6" r="5" fill="#5a7fb8" opacity="0.6" />
        <circle cx="6" cy="-8" r="3.5" fill="#3a5d99" opacity="0.5" />
      </g>
      <g transform="translate(110,110)">
        <circle cx="0" cy="0" r="14" fill="#c9dff2" stroke="#5a7fb8" strokeWidth="1" />
        <circle cx="3" cy="-2" r="4" fill="#3a5d99" opacity="0.5" />
      </g>

      {/* connecting flow */}
      <path d="M130,80 L190,80" stroke="#a3c8e8" strokeWidth="1.5" strokeDasharray="4 4" fill="none" />

      {/* syringe / injection */}
      <g transform="translate(230,60)">
        <rect x="-10" y="0" width="20" height="8" rx="2" fill="#f3f8fc" stroke="#3a5d99" strokeWidth="1.25" />
        <rect x="10" y="2" width="40" height="4" fill="#3a5d99" />
        <line x1="50" y1="4" x2="62" y2="4" stroke="#3a5d99" strokeWidth="1.5" />
        <rect x="-18" y="-2" width="8" height="12" rx="2" fill="#c08f2e" opacity="0.7" />
        <circle cx="40" cy="30" r="3" fill="#5a7fb8" opacity="0.5" />
        <circle cx="34" cy="38" r="2" fill="#5a7fb8" opacity="0.4" />
      </g>
    </svg>
  );
}
