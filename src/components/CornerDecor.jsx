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
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.26" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="co2Ring" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Meandros y contornos de la cuenca del río Amazonas */}
        <path
          d="M-80 155 C240 95 420 275 740 195 C1040 120 1240 245 1520 155"
          stroke="url(#riverFlow)"
          strokeWidth="2.4"
        />
        <path
          d="M-80 192 C260 132 440 312 760 232 C1060 157 1260 282 1520 192"
          stroke="url(#riverFlow)"
          strokeWidth="1.4"
          strokeDasharray="7 10"
        />
        <path
          d="M-60 445 C220 390 430 500 720 445 C1010 390 1220 490 1500 430"
          stroke="url(#riverFlow)"
          strokeWidth="1.5"
          strokeDasharray="4 14"
        />
        <path
          d="M-60 685 C280 605 520 785 860 675 C1140 585 1310 715 1500 635"
          stroke="url(#riverFlow)"
          strokeWidth="2.2"
        />
        <path
          d="M-60 724 C300 644 540 820 880 710 C1160 620 1330 750 1500 670"
          stroke="url(#riverFlow)"
          strokeWidth="1.2"
          strokeDasharray="5 12"
        />

        {/* Ondas de ciclo de carbono (CO2) e hidrológico en las esquinas */}
        <circle cx="1280" cy="175" r="210" stroke="url(#co2Ring)" strokeWidth="1.4" />
        <circle
          cx="1280"
          cy="175"
          r="148"
          stroke="url(#co2Ring)"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <circle cx="155" cy="730" r="195" stroke="url(#co2Ring)" strokeWidth="1.4" />
        <circle
          cx="155"
          cy="730"
          r="132"
          stroke="url(#co2Ring)"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
      </svg>

      {/* Siluetas botánicas de ribera y nodos moleculares CO2 en los márgenes */}
      <svg className="decor-edge decor-edge-tl" viewBox="0 0 180 180" fill="none">
        <path
          d="M16 140 C26 74 72 28 148 18 C134 86 88 134 16 140 Z"
          stroke="#34d399"
          strokeOpacity="0.32"
          strokeWidth="1.8"
          fill="#10b981"
          fillOpacity="0.06"
        />
        <path
          d="M18 138 C64 94 102 58 144 22"
          stroke="#6ee7b7"
          strokeOpacity="0.34"
          strokeWidth="1.3"
        />
        <circle cx="136" cy="118" r="16" stroke="#22d3ee" strokeOpacity="0.32" strokeWidth="1.4" />
        <circle cx="106" cy="134" r="9" stroke="#34d399" strokeOpacity="0.34" strokeWidth="1.4" />
        <circle cx="156" cy="96" r="9" stroke="#34d399" strokeOpacity="0.34" strokeWidth="1.4" />
        <line x1="115" y1="129" x2="122" y2="125" stroke="#22d3ee" strokeOpacity="0.34" strokeWidth="1.4" />
        <line x1="148" y1="104" x2="145" y2="108" stroke="#22d3ee" strokeOpacity="0.34" strokeWidth="1.4" />
      </svg>

      <svg className="decor-edge decor-edge-br" viewBox="0 0 180 180" fill="none">
        <path
          d="M164 40 C154 106 108 152 32 162 C46 94 92 46 164 40 Z"
          stroke="#22d3ee"
          strokeOpacity="0.3"
          strokeWidth="1.8"
          fill="#22d3ee"
          fillOpacity="0.05"
        />
        <path
          d="M162 42 C116 86 78 122 36 158"
          stroke="#67e8f9"
          strokeOpacity="0.32"
          strokeWidth="1.3"
        />
        <path
          d="M24 64 C44 48 64 48 84 64 C104 80 124 80 144 64"
          stroke="#34d399"
          strokeOpacity="0.32"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}

export default CornerDecor
