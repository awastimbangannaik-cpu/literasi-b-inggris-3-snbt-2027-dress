export function HeroIllustration() {
  return (
    <div className="relative w-full max-w-[520px] aspect-square mx-auto select-none">
      {/* Soft ambient aura behind illustration */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-gradient-to-tr from-blue-600/20 via-cyan-400/15 to-amber-400/12 blur-3xl"
      />

      <svg
        viewBox="0 0 520 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full animate-cover-float"
        role="img"
        aria-label="Ilustrasi literasi bahasa Inggris, penalaran kritis, dan analisis teks"
      >
        <defs>
          <linearGradient id="ringCyanGold" x1="60" y1="60" x2="460" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#e6b84c" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="bookLeft" x1="120" y1="210" x2="260" y2="345" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0f274e" />
            <stop offset="100%" stopColor="#08142b" />
          </linearGradient>
          <linearGradient id="bookRight" x1="260" y1="210" x2="400" y2="345" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0d2244" />
            <stop offset="100%" stopColor="#071226" />
          </linearGradient>
          <linearGradient id="goldAccent" x1="200" y1="90" x2="320" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f5d061" />
            <stop offset="100%" stopColor="#c9972c" />
          </linearGradient>
          <radialGradient id="coreGlow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
            <stop offset="60%" stopColor="#2563eb" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#040914" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient central radial */}
        <circle cx="260" cy="240" r="195" fill="url(#coreGlow)" />

        {/* Precision orbital rings */}
        <circle cx="260" cy="260" r="224" stroke="url(#ringCyanGold)" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="6 8" />
        <circle cx="260" cy="260" r="192" stroke="#38bdf8" strokeOpacity="0.2" strokeWidth="1" />
        <ellipse cx="260" cy="260" rx="212" ry="96" transform="rotate(-22 260 260)" stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="1.25" />
        <ellipse cx="260" cy="260" rx="206" ry="86" transform="rotate(24 260 260)" stroke="#e6b84c" strokeOpacity="0.35" strokeWidth="1.2" />

        {/* Compass tick marks on outer circle */}
        <g stroke="#94a3b8" strokeOpacity="0.4" strokeWidth="1.2">
          <line x1="260" y1="22" x2="260" y2="38" />
          <line x1="260" y1="482" x2="260" y2="498" />
          <line x1="22" y1="260" x2="38" y2="260" />
          <line x1="482" y1="260" x2="498" y2="260" />
        </g>

        {/* Reasoning constellation nodes above the open book */}
        <g stroke="#22d3ee" strokeOpacity="0.45" strokeWidth="1.2">
          <line x1="176" y1="158" x2="228" y2="112" />
          <line x1="228" y1="112" x2="260" y2="146" />
          <line x1="260" y1="146" x2="296" y2="108" />
          <line x1="296" y1="108" x2="346" y2="156" />
          <line x1="176" y1="158" x2="260" y2="196" />
          <line x1="346" y1="156" x2="260" y2="196" />
          <line x1="260" y1="146" x2="260" y2="196" />
        </g>

        {/* Nodes */}
        <circle cx="176" cy="158" r="5" fill="#060e1f" stroke="#22d3ee" strokeWidth="2" />
        <circle cx="228" cy="112" r="5.5" fill="#060e1f" stroke="#3b82f6" strokeWidth="2" />
        <circle cx="296" cy="108" r="5.5" fill="#060e1f" stroke="#e6b84c" strokeWidth="2" />
        <circle cx="346" cy="156" r="5" fill="#060e1f" stroke="#22d3ee" strokeWidth="2" />

        {/* Central golden prism / critical mind emblem */}
        <polygon points="260,118 286,148 260,178 234,148" fill="#0b1730" stroke="url(#goldAccent)" strokeWidth="2" />
        <polygon points="260,130 274,148 260,166 246,148" fill="url(#goldAccent)" fillOpacity="0.92" />

        {/* Floating analytical annotation card - left */}
        <g>
          <rect x="64" y="188" width="106" height="58" rx="10" fill="#08142b" fillOpacity="0.92" stroke="#22d3ee" strokeOpacity="0.55" strokeWidth="1.2" />
          <line x1="78" y1="206" x2="122" y2="206" stroke="#22d3ee" strokeWidth="2" strokeLinecap="round" />
          <line x1="78" y1="219" x2="154" y2="219" stroke="#cbd5e1" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="78" y1="230" x2="140" y2="230" stroke="#cbd5e1" strokeOpacity="0.32" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* Floating IRT curve card - right */}
        <g>
          <rect x="352" y="182" width="108" height="64" rx="10" fill="#08142b" fillOpacity="0.92" stroke="#e6b84c" strokeOpacity="0.58" strokeWidth="1.2" />
          <line x1="366" y1="230" x2="446" y2="230" stroke="#64748b" strokeOpacity="0.5" strokeWidth="1" />
          <line x1="366" y1="196" x2="366" y2="230" stroke="#64748b" strokeOpacity="0.5" strokeWidth="1" />
          {/* Logistic 2PL ICC Curve */}
          <path d="M 368 228 C 388 227, 398 222, 406 212 C 414 202, 424 198, 444 197" stroke="#e6b84c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <circle cx="406" cy="212" r="3.2" fill="#22d3ee" />
        </g>

        {/* Open scholarly book base shadow */}
        <ellipse cx="260" cy="368" rx="146" ry="18" fill="#000000" fillOpacity="0.55" />

        {/* Open book outer metallic cover */}
        <path
          d="M 104 342 L 244 358 Q 260 364 276 358 L 416 342 L 408 242 L 260 256 L 112 242 Z"
          fill="#050c1b"
          stroke="url(#ringCyanGold)"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Left open page */}
        <path
          d="M 260 236 C 218 216, 168 214, 120 226 L 114 334 C 164 322, 214 326, 260 348 Z"
          fill="url(#bookLeft)"
          stroke="#38bdf8"
          strokeOpacity="0.6"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />

        {/* Right open page */}
        <path
          d="M 260 236 C 302 216, 352 214, 400 226 L 406 334 C 356 322, 306 326, 260 348 Z"
          fill="url(#bookRight)"
          stroke="#e6b84c"
          strokeOpacity="0.65"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />

        {/* Left page lines (critical reading text lines) */}
        <g strokeLinecap="round">
          <line x1="142" y1="248" x2="218" y2="246" stroke="#22d3ee" strokeWidth="2.2" />
          <line x1="140" y1="264" x2="238" y2="266" stroke="#e2e8f0" strokeOpacity="0.45" strokeWidth="1.8" />
          <line x1="139" y1="278" x2="234" y2="281" stroke="#e2e8f0" strokeOpacity="0.35" strokeWidth="1.8" />
          <line x1="138" y1="292" x2="226" y2="296" stroke="#3b82f6" strokeOpacity="0.7" strokeWidth="2" />
          <line x1="137" y1="306" x2="234" y2="311" stroke="#e2e8f0" strokeOpacity="0.32" strokeWidth="1.8" />
        </g>

        {/* Right page lines (inference & synthesis bars) */}
        <g strokeLinecap="round">
          <line x1="286" y1="248" x2="368" y2="246" stroke="#e6b84c" strokeWidth="2.2" />
          <line x1="284" y1="266" x2="378" y2="263" stroke="#e2e8f0" strokeOpacity="0.45" strokeWidth="1.8" />
          <line x1="286" y1="281" x2="372" y2="278" stroke="#e2e8f0" strokeOpacity="0.35" strokeWidth="1.8" />
          <line x1="286" y1="296" x2="366" y2="292" stroke="#22d3ee" strokeOpacity="0.72" strokeWidth="2" />
          <line x1="286" y1="311" x2="352" y2="306" stroke="#e2e8f0" strokeOpacity="0.32" strokeWidth="1.8" />
        </g>

        {/* Spine accent line */}
        <line x1="260" y1="236" x2="260" y2="350" stroke="url(#goldAccent)" strokeWidth="2" />

        {/* Orbital indicator points */}
        <circle cx="96" cy="368" r="3.5" fill="#22d3ee" />
        <circle cx="424" cy="134" r="3.5" fill="#e6b84c" />
        <circle cx="144" cy="96" r="2.5" fill="#60a5fa" />
        <circle cx="384" cy="396" r="2.5" fill="#22d3ee" />

        {/* Bottom scholarly arc label frame */}
        <text
          x="260"
          y="428"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="11.5"
          letterSpacing="3.4"
          fontFamily="JetBrains Mono, monospace"
        >
          CRITICAL READING · HOTS · 2PL IRT
        </text>
      </svg>
    </div>
  );
}
