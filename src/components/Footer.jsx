import { contactEmail, siteName } from "../config";

const currentYear = new Date().getFullYear();

export default function Footer({ onNavigate, currentPage = "Home" }) {
  const links = [
    { label: "Home", page: "home" },
    { label: "Projects", page: "projects" },
    { label: "Services", page: "services" },
    { label: "About me", page: "about" },
    { label: "Contact", page: "contact" },
  ];

  return (
    <footer className="section-rule w-full border-t px-[clamp(1.5rem,5vw,5rem)] pb-10 pt-14 text-[var(--foreground)]">
      <div className="section-inner">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div>
            <p className="font-display text-4xl uppercase">{siteName}</p>
            <p className="section-copy mt-2 max-w-sm text-sm">Design and development for thoughtful digital experiences.</p>
            <a className="mt-5 inline-block text-sm font-medium underline underline-offset-4 hover:text-[var(--accent)]" href={`mailto:${contactEmail}`}>{contactEmail}</a>
          </div>
          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
            {links.map(({ label, page }) => (
              <button key={page} type="button" onClick={() => onNavigate(page)} aria-current={currentPage === label ? "page" : undefined} className="section-copy min-h-11 text-left text-sm transition-colors hover:text-[var(--accent)]">{label}</button>
            ))}
          </nav>
        </div>
        <div className="section-rule section-copy mt-16 flex flex-col justify-between gap-4 border-t pt-6 text-xs sm:flex-row">
          <span>© {currentYear} {siteName}. All rights reserved.</span>
          <button type="button" onClick={() => onNavigate(links.find(({ label }) => label === currentPage)?.page ?? "home")} className="min-h-11 w-fit font-medium text-[var(--muted)] hover:text-[var(--foreground)]">Back to top ↑</button>
        </div>
      </div>
    </footer>
  );
}
