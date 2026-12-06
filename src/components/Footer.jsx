"use client";

import FigmaBoundingBox from "./FigmaBoundingBox";
import { siteName } from "../config";

const currentYear = new Date().getFullYear();

const footerLinks = [
  {
    header: "NAVIGATION",
    links: ["Home", "Projects", "Services", "About me", "Testimonials"],
  },
  {
    header: "SERVICES",
    links: ["Brand Identity", "UI/UX Design", "Web Development", "Design Systems"],
  },
  {
    header: "SOCIALS",
    links: ["LinkedIn", "GitHub", "Dribbble", "Behance"],
  },
  {
    header: "LEGAL",
    links: ["Privacy", "Terms", "Cookies"],
  },
];

const bottomLinks = ["Newsletter", "Journal", "RSS"];

export default function Footer() {
  return (
    <footer className="w-full bg-transparent text-zinc-950 pt-16 pb-12 px-10 md:px-20 relative z-40 select-none dark:text-zinc-100">
      <div className="max-w-[1600px] mx-auto flex flex-col">
        {/* Top Tier â€” 4-Column Navigation Link Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-14 border-b border-zinc-200/80 dark:border-zinc-800">
          {footerLinks.map((column) => (
            <div key={column.header}>
              <span className="text-[11px] font-mono uppercase tracking-[0.15em] text-zinc-500 mb-5 block dark:text-zinc-400">
                {column.header}
              </span>
              <div className="flex flex-col space-y-3 text-sm font-medium text-zinc-600 dark:text-zinc-300">
                {column.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="hover:text-zinc-950 hover:translate-x-0.5 transition-all w-fit dark:hover:text-zinc-100"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Middle Tier â€” Giant Edge-to-Edge Brand Wordmark */}
        <div className="py-10 md:py-14 border-b border-zinc-200/80 w-full overflow-hidden flex items-center justify-center dark:border-zinc-800">
          <FigmaBoundingBox className="px-8 py-4">
            <span
              className="font-display tracking-tight text-zinc-950 leading-[0.85] select-none inline-block group-hover:scale-105 transition-transform duration-500 ease-out dark:text-zinc-100"
              style={{
                fontSize: 'clamp(8.5rem, 15vw, 24rem)',
                lineHeight: 0.85,
                letterSpacing: '0.01em',
              }}
            >
              DEVIGN
            </span>
          </FigmaBoundingBox>
        </div>

        {/* Bottom Tier â€” Copyright, Secondary Links & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="text-zinc-950 dark:text-zinc-100">
            Â© {currentYear} {siteName}. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-300">
              {bottomLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="hover:text-zinc-950 transition-colors font-medium dark:hover:text-zinc-100"
                >
                  {link}
                </a>
              ))}
            </div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="px-3.5 py-2 rounded-md border border-zinc-300 bg-white hover:bg-zinc-100 hover:border-zinc-400 text-zinc-950 text-xs font-medium inline-flex items-center gap-1.5 transition-all cursor-pointer dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-100"
            >
              Back to top
              <span className="text-[10px]">â†‘</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}





