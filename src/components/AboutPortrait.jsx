export default function AboutPortrait() {
  return (
    <svg className="about-portrait" viewBox="0 0 360 440" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="about-portrait-bg" x1="0" y1="0" x2="360" y2="440" gradientUnits="userSpaceOnUse"><stop stopColor="#e9f2fb" /><stop offset="1" stopColor="#c9ddeb" /></linearGradient>
        <linearGradient id="about-shirt" x1="180" y1="312" x2="180" y2="440" gradientUnits="userSpaceOnUse"><stop stopColor="#344e6a" /><stop offset="1" stopColor="#17283e" /></linearGradient>
        <clipPath id="about-portrait-clip"><rect width="360" height="440" rx="12" /></clipPath>
      </defs>
      <g clipPath="url(#about-portrait-clip)">
        <rect width="360" height="440" fill="url(#about-portrait-bg)" />
        <path d="M-20 345C51 319 83 330 126 346M231 325c59-14 105-10 154 19" stroke="#b2cce0" strokeWidth="2" />
        <circle cx="284" cy="92" r="35" stroke="#b4cee4" strokeWidth="2" />
        <path d="M37 118h51M62 93v50M282 347h39M301 328v39" stroke="#b4cee4" strokeWidth="2" strokeLinecap="round" />
        <path d="M39 440c8-69 40-104 112-117h59c72 13 104 48 112 117H39Z" fill="url(#about-shirt)" stroke="#19293f" strokeWidth="5" />
        <path d="M141 318c11 17 23 28 39 28s28-11 39-28l-12-24h-54l-12 24Z" fill="#e4a47e" stroke="#28354b" strokeWidth="4" />
        <path d="M127 323c18 25 33 37 53 37s35-12 53-37" stroke="#8197ad" strokeWidth="3" />
        <path d="M97 202c-12-8-27 0-24 18 2 16 13 28 29 29M263 202c12-8 27 0 24 18-2 16-13 28-29 29" fill="#efa980" stroke="#29384e" strokeWidth="5" />
        <path d="M96 174c0-64 30-103 84-103s84 39 84 103v66c0 59-34 91-84 91s-84-32-84-91v-66Z" fill="#f3b28d" stroke="#29384e" strokeWidth="5" />
        <path d="M96 194c-10-24-13-56-4-80 6-17 19-26 33-29-7-10-8-23-5-36 12 12 27 13 44 6 38-15 77-6 91 19 24 6 36 38 26 70-3 11-9 18-17 27l-5-36c-23 1-42-8-52-23-16 23-56 28-96 19l-15 63Z" fill="#26384f" stroke="#1b2a3d" strokeWidth="5" strokeLinejoin="round" />
        <path d="M110 116c39 12 79 7 99-17M142 65c23 12 61 9 79 2" stroke="#51627a" strokeWidth="5" strokeLinecap="round" />
        <path d="M121 191c13-7 26-8 38-3M201 188c12-5 25-4 38 3" stroke="#28384c" strokeWidth="5" strokeLinecap="round" />
        <rect x="112" y="190" width="56" height="40" rx="13" stroke="#26384f" strokeWidth="6" /><rect x="192" y="190" width="56" height="40" rx="13" stroke="#26384f" strokeWidth="6" />
        <path d="M168 203c8-6 16-6 24 0M112 200l-16-5M248 200l16-5" stroke="#26384f" strokeWidth="6" strokeLinecap="round" />
        <circle cx="141" cy="207" r="4" fill="#26384f" /><circle cx="220" cy="207" r="4" fill="#26384f" />
        <path d="m180 215-6 19c3 4 8 5 13 3" stroke="#bd795d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M149 258c16 17 45 18 62 0" stroke="#783f40" strokeWidth="4" strokeLinecap="round" />
        <path d="M155 261c14 9 36 9 50 0" stroke="white" strokeWidth="5" strokeLinecap="round" />
        <path d="M305 274l5 13 13 5-13 5-5 13-5-13-13-5 13-5 5-13Z" fill="#7800ee" opacity=".85" />
        <circle cx="51" cy="279" r="8" fill="#fc00a8" opacity=".85" />
      </g>
    </svg>
  );
}
