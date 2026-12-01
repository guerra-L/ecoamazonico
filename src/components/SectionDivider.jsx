function SectionDivider({ flip = false, tone = 'light' }) {
  return (
    <div
      className={`section-divider ${flip ? 'is-flipped' : ''} tone-${tone}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
        <path
          d="M0,36 C240,72 480,0 720,36 C960,72 1200,12 1440,36 L1440,72 L0,72 Z"
          fill="currentColor"
        />
      </svg>
      <span className="divider-emblem">✦ 🌿 ✦</span>
    </div>
  )
}

export default SectionDivider

