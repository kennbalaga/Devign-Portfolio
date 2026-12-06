"use client";

import { useState } from "react";
import { PenTool, Code2, Wind, FileCode2, Globe, Server } from "lucide-react";

const tools = [
  {
    id: "figma",
    index: "01",
    name: "Figma & UI Design",
    short: "Figma",
    description: "Designing clean interfaces, systems, and prototypes that translate smoothly into code.",
    Icon: PenTool,
    accent: "#A259FF",
  },
  {
    id: "react",
    index: "02",
    name: "React Development",
    short: "React",
    description: "Building component-driven interfaces with reusable, maintainable UI patterns.",
    Icon: Code2,
    accent: "#61DAFB",
  },
  {
    id: "tailwind",
    index: "03",
    name: "Tailwind CSS",
    short: "Tailwind",
    description: "Crafting responsive layouts quickly with consistent, utility-first styling.",
    Icon: Wind,
    accent: "#38BDF8",
  },
  {
    id: "typescript",
    index: "04",
    name: "TypeScript",
    short: "TypeScript",
    description: "Adding type safety for clearer, more reliable frontend and product code.",
    Icon: FileCode2,
    accent: "#3178C6",
  },
  {
    id: "nextjs",
    index: "05",
    name: "Next.js",
    short: "Next.js",
    description: "Creating fast, production-ready web apps with modern routing and rendering.",
    Icon: Globe,
    accent: "#F7F3EE",
  },
  {
    id: "node",
    index: "06",
    name: "Node.js",
    short: "Node.js",
    description: "Powering APIs and app logic behind polished, dependable user experiences.",
    Icon: Server,
    accent: "#6CC24A",
  },
];

export default function TechStackSection() {
  const [active, setActive] = useState(0);
  const total = String(tools.length).padStart(2, "0");

  return (
    <section id="tech-stack" className="w-full py-16 md:py-20 px-10 md:px-20">
      <div className="max-w-[1600px] mx-auto">
        <div className="mb-10">
          <p
            className="font-body uppercase text-[#141414]/55 dark:text-zinc-400 mb-3"
            style={{ letterSpacing: "0.15em", fontSize: "12px" }}
          >
            Tech Stack
          </p>
          <h2 className="font-display uppercase text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[0.95] text-[#141414] dark:text-zinc-100">
            Tools &amp; Stack
          </h2>
        </div>

        <div className="hidden md:flex w-full min-h-[430px] border border-[rgba(20,20,20,0.08)] dark:border-zinc-800 overflow-hidden">
          {tools.map((tool, i) => {
            const isActive = i === active;
            const Icon = tool.Icon;
            return (
              <button
                key={tool.id}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                aria-label={`${tool.name} details`}
                className={`group relative text-left border-r last:border-r-0 border-[rgba(20,20,20,0.08)] dark:border-zinc-800 transition-[flex-grow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden ${isActive ? "bg-[#141414]" : "bg-[#F7F3EE] dark:bg-zinc-900"}`}
                style={{
                  flexGrow: isActive ? 5.5 : 1,
                  flexBasis: 0,
                  minWidth: 0,
                }}
              >
                <div
                  className="absolute inset-0 p-7 lg:p-9 flex flex-col justify-between transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ opacity: isActive ? 1 : 0, pointerEvents: isActive ? "auto" : "none" }}
                >
                  <span
                    className="font-body text-[12px] uppercase"
                    style={{ color: "rgba(247,243,238,0.55)", letterSpacing: "0.12em" }}
                  >
                    {tool.index} / {total}
                  </span>

                  <div className="mt-auto">
                    <div
                      className="mb-8 inline-flex items-center justify-center w-12 h-12 rounded-xl"
                      style={{ color: tool.accent, backgroundColor: "rgba(247,243,238,0.06)" }}
                    >
                      <Icon className="w-7 h-7" strokeWidth={1.5} />
                    </div>
                    <p
                      className="font-body uppercase text-[12px] mb-3"
                      style={{ color: "#F7F3EE", letterSpacing: "0.08em" }}
                    >
                      {tool.name}
                    </p>
                    <p
                      className="font-body text-sm md:text-[15px] leading-relaxed max-w-[340px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        color: "rgba(247,243,238,0.72)",
                        transform: isActive ? "translateY(0)" : "translateY(8px)",
                        opacity: isActive ? 1 : 0,
                      }}
                    >
                      {tool.description}
                    </p>
                  </div>
                </div>

                <div
                  className={`absolute inset-0 flex flex-col items-center justify-between py-7 px-3 transition-opacity duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${isActive ? "" : "bg-[#F7F3EE] dark:bg-zinc-900"}`}
                  style={{ opacity: isActive ? 0 : 1 }}
                >
                  <div className="text-[#141414]/45 group-hover:text-[#141414]/80 dark:text-zinc-500 dark:group-hover:text-zinc-300 transition-colors duration-300">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>

                  <div className="flex-1 flex items-center justify-center py-6">
                    <span
                      className="font-body uppercase text-[11px] text-[#141414]/65 group-hover:text-[#141414]/90 dark:text-zinc-400 dark:group-hover:text-zinc-200 whitespace-nowrap transition-colors duration-300"
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                        letterSpacing: "0.2em",
                      }}
                    >
                      {tool.short}
                    </span>
                  </div>

                  <span
                    className="font-body text-[11px] text-[#141414]/45 group-hover:text-[#141414]/70 dark:text-zinc-500 dark:group-hover:text-zinc-300 transition-colors duration-300"
                    style={{ letterSpacing: "0.08em" }}
                  >
                    {tool.index}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="md:hidden border border-[rgba(20,20,20,0.08)] dark:border-zinc-800 divide-y divide-[rgba(20,20,20,0.08)] dark:divide-zinc-800">
          {tools.map((tool, i) => {
            const isActive = i === active;
            const Icon = tool.Icon;
            return (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                className="w-full text-left transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ backgroundColor: isActive ? "#141414" : "#F7F3EE" }}
              >
                <div className="px-5 py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className="font-body text-[11px] shrink-0"
                      style={{
                        letterSpacing: "0.1em",
                        color: isActive ? "rgba(247,243,238,0.55)" : "rgba(20,20,20,0.45)",
                      }}
                    >
                      {tool.index}
                    </span>
                    <span
                      className="font-body uppercase text-[12px] truncate"
                      style={{
                        letterSpacing: "0.08em",
                        color: isActive ? "#F7F3EE" : "#141414",
                      }}
                    >
                      {tool.name}
                    </span>
                  </div>
                  <Icon
                    className="w-5 h-5 shrink-0 transition-colors duration-300"
                    strokeWidth={1.5}
                    style={{ color: isActive ? tool.accent : "rgba(20,20,20,0.45)" }}
                  />
                </div>
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ gridTemplateRows: isActive ? "1fr" : "0fr", opacity: isActive ? 1 : 0 }}
                >
                  <div className="overflow-hidden">
                    <p
                      className="px-5 pb-5 pl-[4.25rem] text-sm leading-relaxed max-w-md"
                      style={{ color: "rgba(247,243,238,0.72)" }}
                    >
                      {tool.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
