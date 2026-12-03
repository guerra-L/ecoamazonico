function CornerDecor() {
  return (
    <div className="basin-backdrop" aria-hidden="true">
      <svg
        className="basin-contours"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <linearGradient id="riverFlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.18" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <path
          d="M-80 180 C240 120 420 290 740 210 C1040 135 1240 260 1520 170"
          stroke="url(#riverFlow)"
          strokeWidth="2"
        />
        <path
          d="M-80 215 C260 155 440 325 760 245 C1060 170 1260 295 1520 205"
          stroke="url(#riverFlow)"
          strokeWidth="1.2"
          strokeDasharray="6 10"
        />
        <path
          d="M-60 660 C280 580 520 760 860 650 C1140 560 1310 690 1500 610"
          stroke="url(#riverFlow)"
          strokeWidth="1.8"
        />
        <path
          d="M-60 700 C300 620 540 795 880 685 C1160 595 1330 725 1500 645"
          stroke="url(#riverFlow)"
          strokeWidth="1"
          strokeDasharray="4 12"
        />
        <circle cx="1220" cy="180" r="220" stroke="url(#riverFlow)" strokeWidth="1" />
        <circle cx="1220" cy="180" r="150" stroke="url(#riverFlow)" strokeWidth="1" />
        <circle cx="180" cy="720" r="190" stroke="url(#riverFlow)" strokeWidth="1" />
      </svg>
    </div>
  )
}

export default CornerDecor
