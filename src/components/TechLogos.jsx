export function FigmaLogo({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 40 60" role="img" aria-label="Figma logo">
      <path d="M10 0h10v20H10C4.5 20 0 15.5 0 10S4.5 0 10 0Z" fill="#F24E1E" />
      <path d="M20 0h10c5.5 0 10 4.5 10 10s-4.5 10-10 10H20V0Z" fill="#FF7262" />
      <path d="M10 20h10v20H10C4.5 40 0 35.5 0 30s4.5-10 10-10Z" fill="#A259FF" />
      <circle cx="30" cy="30" r="10" fill="#1ABCFE" />
      <path d="M10 40h10v10c0 5.5-4.5 10-10 10S0 55.5 0 50s4.5-10 10-10Z" fill="#0ACF83" />
    </svg>
  );
}

export function ReactLogo({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="React logo">
      <g fill="none" stroke="#61DAFB" strokeWidth="4.5">
        <ellipse cx="50" cy="50" rx="39" ry="15" />
        <ellipse cx="50" cy="50" rx="39" ry="15" transform="rotate(60 50 50)" />
        <ellipse cx="50" cy="50" rx="39" ry="15" transform="rotate(120 50 50)" />
      </g>
      <circle cx="50" cy="50" r="7" fill="#61DAFB" />
    </svg>
  );
}

export function TailwindLogo({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 64 40" role="img" aria-label="Tailwind CSS logo">
      <path fill="#38BDF8" d="M32 0C23.5 0 18.2 4.2 16 12.5c3.2-4.2 6.9-5.8 11.1-4.8 2.4.6 4.1 2.4 6 4.3 3 3 6.5 6.5 14.9 6.5 8.5 0 13.8-4.2 16-12.5-3.2 4.2-6.9 5.8-11.1 4.8-2.4-.6-4.1-2.4-6-4.3C43.9 3.5 40.4 0 32 0ZM16 20C7.5 20 2.2 24.2 0 32.5c3.2-4.2 6.9-5.8 11.1-4.8 2.4.6 4.1 2.4 6 4.3 3 3 6.5 6.5 14.9 6.5 8.5 0 13.8-4.2 16-12.5-3.2 4.2-6.9 5.8-11.1 4.8-2.4-.6-4.1-2.4-6-4.3C27.9 23.5 24.4 20 16 20Z" />
    </svg>
  );
}

export function TypeScriptLogo({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 64 64" role="img" aria-label="TypeScript logo">
      <rect width="64" height="64" rx="6" fill="#3178C6" />
      <path fill="#fff" d="M13 27h28v6H30v23h-7V33H13v-6Zm30 1.2c2.2-1.2 4.9-1.8 8-1.8 4 0 7.1 1 9.3 3v6.6c-2.7-2.3-5.8-3.4-9.2-3.4-2.8 0-4.3.9-4.3 2.5 0 1.6 1.8 2.6 5.5 4 5.6 2.2 8.5 4.8 8.5 9.2 0 3-1 5.2-3 6.8-2 1.6-4.9 2.4-8.8 2.4-4.5 0-8.1-1.1-10.8-3.2v-7.1c3 2.8 6.6 4.2 10.5 4.2 2.7 0 4-.8 4-2.4 0-1.4-1.8-2.5-5.4-3.9-5.7-2.2-8.5-4.9-8.5-9.3 0-2.9 1.1-5.1 3.2-6.5Z" />
    </svg>
  );
}

export function NextLogo({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 80 80" role="img" aria-label="Next.js logo">
      <circle cx="40" cy="40" r="38" fill="var(--foreground)" />
      <path d="M26 55V25l29 32V25" fill="none" stroke="var(--surface)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m47 48 13 16" fill="none" stroke="var(--surface)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function NodeLogo({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 80 80" role="img" aria-label="Node.js logo">
      <path d="M40 3 72 21.5v37L40 77 8 58.5v-37L40 3Z" fill="#5FA04E" />
      <path d="M40 10 66 25v30L40 70 14 55V25L40 10Z" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
      <text x="40" y="47" textAnchor="middle" fill="#fff" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="18">node</text>
    </svg>
  );
}
