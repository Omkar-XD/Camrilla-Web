export default function HeroIllustrations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      {/* Shared SVG gradient definitions for thin-stroke Camrilla line art */}
      <svg className="absolute h-0 w-0" focusable="false">
        <defs>
          <linearGradient id="camrillaLineGradA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FB6130" stopOpacity="0.62" />
            <stop offset="55%" stopColor="#E63849" stopOpacity="0.54" />
            <stop offset="100%" stopColor="#CC134E" stopOpacity="0.46" />
          </linearGradient>
          <linearGradient id="camrillaLineGradB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FB6130" stopOpacity="0.58" />
            <stop offset="50%" stopColor="#F0463D" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#A0044E" stopOpacity="0.42" />
          </linearGradient>
        </defs>
      </svg>

      {/* Curved Dashed Connector Lines showing the central phone managing each photography element */}
      <svg
        data-hero-connectors
        viewBox="0 0 1280 780"
        fill="none"
        className="hidden md:block absolute inset-0 h-full w-full will-change-[transform,opacity]"
      >
        <defs>
          <linearGradient id="connLeftGrad" x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#CC134E" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#E63849" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#FB6130" stopOpacity="0.28" />
          </linearGradient>
          <linearGradient id="connRightGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#CC134E" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#E63849" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#FB6130" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        {/* Left: Phone -> Camera (upper-left) */}
        <path
          d="M 485 280 C 375 275, 290 225, 195 160"
          stroke="url(#connLeftGrad)"
          strokeWidth="1.9"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
        <circle cx="195" cy="160" r="3.5" fill="#FB6130" fillOpacity="0.55" />

        {/* Left: Phone -> Photo Frame (lower-left) */}
        <path
          d="M 475 455 C 365 455, 305 405, 215 415"
          stroke="url(#connLeftGrad)"
          strokeWidth="1.9"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
        <circle cx="215" cy="415" r="3.5" fill="#E63849" fillOpacity="0.55" />

        {/* Right: Phone -> Drone (upper-right) */}
        <path
          d="M 795 270 C 905 260, 995 195, 1085 135"
          stroke="url(#connRightGrad)"
          strokeWidth="1.9"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
        <circle cx="1085" cy="135" r="3.5" fill="#FB6130" fillOpacity="0.55" />

        {/* Right: Phone -> Studio Light (middle-right) */}
        <path
          d="M 805 390 C 910 385, 995 365, 1085 350"
          stroke="url(#connRightGrad)"
          strokeWidth="1.9"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
        <circle cx="1085" cy="350" r="3.5" fill="#E63849" fillOpacity="0.55" />

        {/* Right: Phone -> Film Strip (lower-right) */}
        <path
          d="M 795 515 C 890 520, 965 515, 1045 505"
          stroke="url(#connRightGrad)"
          strokeWidth="1.9"
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
        <circle cx="1045" cy="505" r="3.5" fill="#CC134E" fillOpacity="0.55" />
      </svg>

      {/* 1. Upper-Left: Camera Illustration */}
      <div
        data-hero-illust="camera"
        className="absolute left-1 top-4 w-24 -rotate-12 drop-shadow-[0_8px_18px_rgba(230,56,73,0.08)] sm:left-3 sm:top-4 sm:w-32 md:left-[2%] md:top-4 md:w-36 lg:left-[1.5%] lg:top-2 lg:w-44 will-change-[transform,opacity]"
      >
        <svg viewBox="0 0 210 175" fill="none" className="h-auto w-full">
          {/* Flash accent rays */}
          <g stroke="#E63849" strokeOpacity="0.6" strokeWidth="2.2" strokeLinecap="round">
            <line x1="152" y1="22" x2="150" y2="8" />
            <line x1="168" y1="26" x2="177" y2="13" />
            <line x1="178" y1="39" x2="191" y2="33" />
          </g>
          {/* Camera body */}
          <rect
            x="22"
            y="52"
            width="156"
            height="100"
            rx="16"
            fill="rgba(255,255,255,0.22)"
            stroke="url(#camrillaLineGradA)"
            strokeWidth="2.3"
          />
          {/* Top viewfinder hump */}
          <path
            d="M66 52 L77 30 H124 L135 52"
            stroke="url(#camrillaLineGradA)"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Shutter button */}
          <rect
            x="36"
            y="43"
            width="20"
            height="9"
            rx="3"
            stroke="url(#camrillaLineGradA)"
            strokeWidth="2"
          />
          {/* Outer & inner lens rings */}
          <circle cx="100" cy="102" r="33" stroke="url(#camrillaLineGradA)" strokeWidth="2.3" />
          <circle cx="100" cy="102" r="22" stroke="url(#camrillaLineGradA)" strokeWidth="1.9" />
          {/* Viewfinder dot & flash window */}
          <circle cx="154" cy="72" r="5" stroke="url(#camrillaLineGradA)" strokeWidth="1.9" />
          <rect
            x="35"
            y="67"
            width="16"
            height="9"
            rx="2.5"
            stroke="url(#camrillaLineGradA)"
            strokeWidth="1.8"
          />
        </svg>
      </div>

      {/* 2. Upper-Right: Drone with Camera Illustration */}
      <div
        data-hero-illust="drone"
        className="absolute right-1 top-2 w-24 rotate-[10deg] drop-shadow-[0_8px_18px_rgba(230,56,73,0.08)] sm:right-3 sm:top-2 sm:w-32 md:right-[2%] md:top-2 md:w-36 lg:right-[1.5%] lg:top-0 lg:w-44 will-change-[transform,opacity]"
      >
        <svg viewBox="0 0 220 150" fill="none" className="h-auto w-full">
          {/* Propellers */}
          <ellipse cx="42" cy="40" rx="28" ry="6" stroke="url(#camrillaLineGradB)" strokeWidth="2" />
          <ellipse cx="178" cy="40" rx="28" ry="6" stroke="url(#camrillaLineGradB)" strokeWidth="2" />
          <ellipse cx="64" cy="54" rx="20" ry="4.5" stroke="url(#camrillaLineGradB)" strokeWidth="1.7" strokeOpacity="0.7" />
          <ellipse cx="156" cy="54" rx="20" ry="4.5" stroke="url(#camrillaLineGradB)" strokeWidth="1.7" strokeOpacity="0.7" />
          {/* Drone arms */}
          <path
            d="M42 40 L42 56 L84 68 M178 40 L178 56 L136 68"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Central drone chassis */}
          <path
            d="M78 68 C78 56, 142 56, 142 68 L136 84 H84 Z"
            fill="rgba(255,255,255,0.2)"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Landing skids */}
          <path
            d="M84 84 L72 114 C70 119, 75 123, 82 124 M136 84 L148 114 C150 119, 145 123, 138 124"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Gimbal & camera */}
          <line x1="110" y1="84" x2="110" y2="95" stroke="url(#camrillaLineGradB)" strokeWidth="2" />
          <rect
            x="92"
            y="95"
            width="36"
            height="28"
            rx="6"
            fill="rgba(255,255,255,0.22)"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="2.1"
          />
          <circle cx="110" cy="109" r="8" stroke="url(#camrillaLineGradB)" strokeWidth="1.9" />
        </svg>
      </div>

      {/* 3. Lower-Left: Photo / Image Frame Illustration */}
      <div
        data-hero-illust="frame"
        className="hidden md:block absolute left-[3%] top-[43%] w-32 -rotate-[10deg] drop-shadow-[0_10px_22px_rgba(204,19,78,0.08)] lg:left-[4%] lg:top-[44%] lg:w-40 will-change-[transform,opacity]"
      >
        <svg viewBox="0 0 190 165" fill="none" className="h-auto w-full">
          {/* Back stacked photo frame */}
          <rect
            x="16"
            y="36"
            width="112"
            height="92"
            rx="10"
            transform="rotate(-12 16 36)"
            fill="rgba(255,255,255,0.18)"
            stroke="url(#camrillaLineGradA)"
            strokeWidth="1.8"
            strokeOpacity="0.65"
          />
          {/* Front photo frame */}
          <rect
            x="44"
            y="28"
            width="124"
            height="100"
            rx="11"
            fill="rgba(255,255,255,0.28)"
            stroke="url(#camrillaLineGradA)"
            strokeWidth="2.3"
          />
          <rect
            x="55"
            y="39"
            width="102"
            height="72"
            rx="6"
            stroke="url(#camrillaLineGradA)"
            strokeWidth="1.8"
          />
          {/* Mountain & sun inside frame */}
          <path
            d="M58 106 L84 74 L106 96 L124 80 L154 106"
            stroke="url(#camrillaLineGradA)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="132" cy="57" r="8" stroke="url(#camrillaLineGradA)" strokeWidth="1.9" />
        </svg>
      </div>

      {/* 4. Middle-Right: Studio Lighting (Softbox on Tripod) Illustration */}
      <div
        data-hero-illust="light"
        className="hidden md:block absolute right-[2%] top-[33%] w-28 rotate-[8deg] drop-shadow-[0_10px_22px_rgba(204,19,78,0.08)] lg:right-[2.5%] lg:top-[33%] lg:w-36 will-change-[transform,opacity]"
      >
        <svg viewBox="0 0 175 210" fill="none" className="h-auto w-full">
          {/* Light rays */}
          <g stroke="#E63849" strokeOpacity="0.6" strokeWidth="2.1" strokeLinecap="round">
            <line x1="88" y1="22" x2="88" y2="8" />
            <line x1="104" y1="26" x2="112" y2="14" />
            <line x1="115" y1="38" x2="128" y2="32" />
          </g>
          {/* Softbox hood */}
          <path
            d="M36 50 L88 26 L120 78 L86 112 L36 92 Z"
            fill="rgba(255,255,255,0.22)"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Diffuser front face */}
          <path
            d="M36 50 L62 38 L78 88 L36 92 Z"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <line x1="62" y1="38" x2="120" y2="78" stroke="url(#camrillaLineGradB)" strokeWidth="1.6" strokeOpacity="0.7" />
          {/* Stand pole & tripod legs */}
          <line x1="92" y1="106" x2="92" y2="162" stroke="url(#camrillaLineGradB)" strokeWidth="2.3" strokeLinecap="round" />
          <path
            d="M92 152 L64 196 M92 152 L120 196 M92 162 L92 198"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 5. Lower-Right: Curved Film Strip Illustration */}
      <div
        data-hero-illust="film"
        className="hidden md:block absolute right-[5%] top-[59%] w-36 -rotate-[18deg] opacity-80 lg:right-[6%] lg:top-[58%] lg:w-44 will-change-[transform,opacity]"
      >
        <svg viewBox="0 0 240 130" fill="none" className="h-auto w-full">
          {/* Curved outer rails */}
          <path
            d="M12 86 Q116 42 228 24"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M22 120 Q126 76 234 58"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Film frames */}
          <rect
            x="32"
            y="72"
            width="32"
            height="24"
            rx="3"
            transform="rotate(-17 32 72)"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="1.8"
          />
          <rect
            x="80"
            y="57"
            width="32"
            height="24"
            rx="3"
            transform="rotate(-14 80 57)"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="1.8"
          />
          <rect
            x="128"
            y="45"
            width="32"
            height="24"
            rx="3"
            transform="rotate(-11 128 45)"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="1.8"
          />
          <rect
            x="176"
            y="36"
            width="32"
            height="24"
            rx="3"
            transform="rotate(-9 176 36)"
            stroke="url(#camrillaLineGradB)"
            strokeWidth="1.8"
          />
        </svg>
      </div>
    </div>
  );
}
