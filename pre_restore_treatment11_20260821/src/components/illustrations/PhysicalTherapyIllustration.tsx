interface Props {
  className?: string;
}

/** Physical Therapy — energy stimulation concept. */
export default function PhysicalTherapyIllustration({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 320 200" className={className} role="img" aria-label="Physical therapy energy stimulation concept">
      {/* energy emitter */}
      <g transform="translate(60,40)">
        <circle cx="0" cy="0" r="20" fill="#f3f8fc" stroke="#3a5d99" strokeWidth="1.25" />
        <circle cx="0" cy="0" r="10" fill="#c9dff2" />
        <circle cx="0" cy="0" r="4" fill="#3a5d99" />
      </g>

      {/* energy waves */}
      <g transform="translate(90,40)">
        <path d="M0,0 Q20,-16 40,0 T80,0" fill="none" stroke="#74a8d8" strokeWidth="1.5" />
        <path d="M0,10 Q20,-6 40,10 T80,10" fill="none" stroke="#a3c8e8" strokeWidth="1.25" />
        <path d="M0,20 Q20,4 40,20 T80,20" fill="none" stroke="#ddbd6e" strokeWidth="1.25" />
      </g>

      {/* stimulation points on skin */}
      <g transform="translate(180,120)">
        <line x1="0" y1="0" x2="100" y2="0" stroke="#b8cce4" strokeWidth="1.5" />
        <circle cx="20" cy="-8" r="4" fill="#ddbd6e" />
        <circle cx="50" cy="-8" r="4" fill="#c08f2e" />
        <circle cx="80" cy="-8" r="4" fill="#ddbd6e" />
        <text x="50" y="22" textAnchor="middle" className="fill-navy-700" style={{ fontSize: '9px', fontWeight: 500 }}>
          Energy Stimulation
        </text>
      </g>
    </svg>
  );
}
