import { FigmaLogo, NextLogo, NodeLogo, ReactLogo, TailwindLogo, TypeScriptLogo } from "./TechLogos";

const existing = {
  React: ReactLogo,
  "Next.js": NextLogo,
  TypeScript: TypeScriptLogo,
  "Tailwind CSS": TailwindLogo,
  "Node.js": NodeLogo,
  Figma: FigmaLogo,
};

export default function StackToolIcon({ name }) {
  const ExistingLogo = existing[name];
  if (ExistingLogo) {
    return <span className="stack-tool-icon" aria-hidden="true"><ExistingLogo /></span>;
  }

  let mark;
  switch (name) {
    case "HTML5/CSS3":
      mark = <><path d="M3 3h17l-1.6 18L11.5 23 4.6 21 3 3Z" fill="#E44D26" /><path d="M12 3h17l-1.6 18-6.9 2-6.9-2L12 3Z" fill="#1572B6" /><path d="m7 8 1 9 3.5 1 3.5-1 1-9H7Zm9 0 1 9 3.5 1 3.5-1 1-9h-7Z" fill="#fff" opacity=".85" /></>;
      break;
    case "JavaScript":
      mark = <><rect x="2" y="2" width="26" height="26" rx="3" fill="#F7DF1E" /><text x="15" y="23" textAnchor="middle" fill="#222" fontFamily="Arial, sans-serif" fontSize="15" fontWeight="800">JS</text></>;
      break;
    case "Python":
      mark = <><path d="M15 2C8 2 6 5 6 10v3h11v3H4c-2 0-3 2-3 5s1 5 4 5h3v-4c0-4 3-7 7-7h6c3 0 5-2 5-5V7c0-3-3-5-7-5h-4Z" fill="#3776AB" /><path d="M15 28c7 0 9-3 9-8v-3H13v-3h13c2 0 3-2 3-5s-1-5-4-5h-3v4c0 4-3 7-7 7H9c-3 0-5 2-5 5v3c0 3 3 5 7 5h4Z" fill="#FFD43B" /><circle cx="11" cy="7" r="1.3" fill="#fff" /><circle cx="19" cy="23" r="1.3" fill="#fff" /></>;
      break;
    case "PostgreSQL":
      mark = <><path d="M7 8c0-4 4-6 8-6s8 2 8 6v9c0 4-2 7-6 8l-2 3-2-3c-4-1-6-4-6-8V8Z" fill="#336791" /><path d="M10 10c-2 0-3 3-3 5m13-5c2 0 3 3 3 5M12 13v5c0 3 2 5 3 5s3-2 3-5v-5" fill="none" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" /><circle cx="11" cy="9" r="1" fill="#fff" /><circle cx="19" cy="9" r="1" fill="#fff" /></>;
      break;
    case "MongoDB":
      mark = <><path d="M15 2c6 7 8 12 8 16a8 8 0 0 1-16 0c0-4 2-9 8-16Z" fill="#47A248" /><path d="M15 7v21" stroke="#285E2C" strokeWidth="1.8" strokeLinecap="round" /></>;
      break;
    case "GraphQL":
      mark = <><path d="M15 3 26 10v11l-11 6L4 21V10L15 3Z" fill="none" stroke="#E10098" strokeWidth="2" /><path d="M15 3v24M4 10l22 11M26 10 4 21" stroke="#E10098" strokeWidth="1.5" />{[[15,3],[26,10],[26,21],[15,27],[4,21],[4,10]].map(([cx,cy]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" fill="#E10098" />)}</>;
      break;
    case "Supabase":
      mark = <path d="M17 2 5 18h9l-1 10 12-16h-9l1-10Z" fill="#3ECF8E" />;
      break;
    case "Git":
      mark = <><rect x="5" y="5" width="20" height="20" rx="2" transform="rotate(45 15 15)" fill="#F05032" /><path d="M11 10v9l8 4m-8-9 8-5" fill="none" stroke="#fff" strokeWidth="2" /><circle cx="11" cy="10" r="2" fill="#fff" /><circle cx="11" cy="19" r="2" fill="#fff" /><circle cx="19" cy="9" r="2" fill="#fff" /><circle cx="19" cy="23" r="2" fill="#fff" /></>;
      break;
    case "VS Code":
      mark = <><path d="m21 2 7 3v20l-7 3L10 19l-5 4-3-2V9l3-2 5 4L21 2Zm0 7-8 6 8 6V9ZM7 12l-2 3 2 3 4-3-4-3Z" fill="#007ACC" /></>;
      break;
    case "Docker":
      mark = <><path d="M3 16h22c0 7-4 11-11 11-6 0-10-3-11-8v-3Z" fill="#2496ED" /><path d="M5 10h5v5H5zm6 0h5v5h-5zm6 0h5v5h-5zM11 4h5v5h-5zm6 0h5v5h-5z" fill="#2496ED" /><path d="M23 15c2-3 4-2 5-1" fill="none" stroke="#2496ED" strokeWidth="2" strokeLinecap="round" /></>;
      break;
    case "Framer Motion":
      mark = <><path d="M5 3h20L15 13H5V3Z" fill="#8A32F8" /><path d="M5 13h10l10 10H15L5 13Z" fill="#F04DAA" /><path d="M15 23h10L15 29V23Z" fill="#7B2CF3" /></>;
      break;
    case "Vercel":
      mark = <path d="M15 3 29 27H1L15 3Z" fill="currentColor" />;
      break;
    default:
      mark = <circle cx="15" cy="15" r="10" fill="var(--accent)" />;
  }

  return <span className="stack-tool-icon" aria-hidden="true"><svg viewBox="0 0 30 30" fill="none">{mark}</svg></span>;
}
