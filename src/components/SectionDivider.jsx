function DividerIcon({ variant }) {
  if (variant === 'co2') {
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M17.5 17.5H7.2a3.7 3.7 0 0 1-.4-7.38A5 5 0 0 1 16.4 8.8a3.2 3.2 0 0 1 1.1 8.7Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  if (variant === 'leaf') {
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M19 5c-6.5 0-11 3.7-12.3 9.3-.4 1.8.2 3.7.2 3.7s1.9.6 3.7.2C16.2 17 19 11.5 19 5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M7 18c2.6-3.2 5.6-6.2 9.4-9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M3 14.5c3-2.8 6-2.8 9 0s6 2.8 9 0M3 9.5c3-2.8 6-2.8 9 0s6 2.8 9 0"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SectionDivider({ tone = 'light', variant = 'river' }) {
  return (
    <div className={`section-rule-wrap tone-${tone}`} aria-hidden="true">
      <div className="section-rule-line" />
      <span className="section-rule-badge">
        <DividerIcon variant={variant} />
      </span>
      <div className="section-rule-line" />
    </div>
  )
}

export default SectionDivider
