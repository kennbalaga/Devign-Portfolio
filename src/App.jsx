import { useState, useEffect } from "react";
import useLenis from "./hooks/useLenis";
import useTheme from "./hooks/useTheme";
import ServicesSection from "./components/ServicesSection";
import ProjectShowcase from "./components/ProjectShowcase";
import AboutSection from "./components/AboutSection";
import TestimonialsSection from "./components/TestimonialsSection";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";
import FigmaBoundingBox from "./components/FigmaBoundingBox";
import FigmaRulers from "./components/FigmaRulers";
import ProjectsPage from "./components/ProjectsPage";
import LoadingScreen from "./components/LoadingScreen";
import ThemeToggle from "./components/ThemeToggle";

function App() {
  useLenis();
  const [isDark, toggleTheme] = useTheme();
  const [view, setView] = useState("home");
  const [status, setStatus] = useState(
    import.meta.env.VITE_SHOW_PRELOADER !== "false" ? "loading" : "ready"
  );

  useEffect(() => {
    document.title = import.meta.env.VITE_SITE_TITLE ?? "DEVIGN Portfolio";
  }, []);

  const goProjects = () => setView("projects");
  const goHome = () => setView("home");

  const handleLoadingComplete = () => setStatus("ready");

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Canvas Background is set via CSS on body */}
      
      {status === "loading" && import.meta.env.VITE_SHOW_PRELOADER !== "false" ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        view === "projects" ? (
          <ProjectsPage onBack={goHome} onProjects={goProjects} />
        ) : (
        <>
          {/* Top Navigation - Fixed */}
          <header className="fixed top-0 left-0 right-0 h-20 z-50 bg-[#f4f4f1]/90 backdrop-blur-md border-b border-zinc-200/80 dark:bg-zinc-900/90 dark:border-zinc-700/80">
            <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
              {/* Figma-style Breadcrumb Brand Logo - Far Left */}
              <a href="#" className="flex items-center gap-2.5 select-none" aria-label="DEVINE Portfolio">
                {/* Breadcrumb Typography */}
                <div className="flex items-center gap-1.5 text-sm tracking-tight">
                  <span className="font-semibold text-zinc-950 dark:text-zinc-100">{import.meta.env.VITE_SITE_NAME ?? "DEVIGN"}</span>
                  <span className="text-zinc-400 font-normal dark:text-zinc-500">/</span>
                  <span className="text-zinc-400 font-normal dark:text-zinc-500">Portfolio</span>
                </div>
              </a>

              {/* Center - Navigation Links */}
              <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
                <a
                  href="#"
                  onClick={goProjects}
                  className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors cursor-pointer dark:text-zinc-100 dark:hover:text-zinc-300"
                >
                  Projects
                </a>
                <a href="#services" className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors dark:text-zinc-100 dark:hover:text-zinc-300">Services</a>
                <a href="#about" className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors dark:text-zinc-100 dark:hover:text-zinc-300">About me</a>
                <a href="#testimonials" className="text-[15px] font-normal text-zinc-900 hover:text-zinc-500 transition-colors dark:text-zinc-100 dark:hover:text-zinc-300">Testimonials</a>
              </nav>

              {/* Right Side - CTA Button */}
              <a href="#contact" className="bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-200/90 px-5 py-3 rounded-xl font-medium text-sm inline-flex items-center gap-2.5 shadow-xs transition-all dark:bg-zinc-900 dark:text-white dark:border-zinc-700 dark:hover:bg-zinc-800">
                <svg className="w-4 h-4 text-sky-500 dark:text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3h-11a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                </svg>
                Contact me
              </a>

              {/* Theme Toggle */}
              <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
            </div>
          </header>
          {import.meta.env.VITE_SHOW_FIGMA_RULERS !== "false" && <FigmaRulers />}

          {/* Main Content */}
          <div className="pl-6 pt-20">
        {/* Hero Section */}
        <main className="relative min-h-[calc(100vh-5rem)] w-full flex flex-col items-center justify-center px-6 py-16 md:py-24">
          <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto relative z-10">
            {/* Status Badge */}
            <ScrollReveal delay={200}>
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-slow"></div>
                </div>
                <span className="font-body text-xs tracking-widest uppercase text-zinc-500 dark:text-zinc-400">AVAILABLE FOR WORK</span>
              </div>
            </ScrollReveal>

            {/* Main Hero Typography */}
            <ScrollReveal delay={300}>
              <FigmaBoundingBox className="overflow-visible px-4 py-1">
                <div className="relative inline-block">
                  <h1 className="font-display text-zinc-950 tracking-tight leading-[0.85] select-none dark:text-zinc-100" style={{ fontSize: 'clamp(8.5rem, 15vw, 24rem)', lineHeight: 0.85, letterSpacing: '0.01em' }}>
                    DEVIGN
                  </h1>
                </div>
              </FigmaBoundingBox>
            </ScrollReveal>

            {/* Subheading */}
            <ScrollReveal delay={400}>
              <p className="mt-8 font-body text-zinc-500 uppercase tracking-wider leading-relaxed text-center max-w-[700px] px-4 dark:text-zinc-400" style={{ fontSize: 'clamp(0.75rem, 1.2vw, 1rem)', lineHeight: 1.6 }}>
                SPECIALIZED IN DESIGNING AND DEVELOPING RESPONSIVE WEB
                <br />
                INTERFACES THAT BALANCE AESTHETICS, USABILITY, AND PERFORMANCE
              </p>
            </ScrollReveal>

            {/* Dual CTA Button Group */}
            <ScrollReveal delay={500}>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <FigmaBoundingBox className="overflow-visible">
                  <button
                    onClick={goProjects}
                    className="bg-[#0f0f11] hover:bg-zinc-800 text-white px-5 py-3 rounded-xl font-medium text-sm inline-flex items-center gap-2.5 shadow-sm transition-all cursor-pointer"
                  >
                    See projects
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </FigmaBoundingBox>

                <FigmaBoundingBox className="overflow-visible">
                  <button className="bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-200/90 px-5 py-3 rounded-xl font-medium text-sm inline-flex items-center gap-2.5 shadow-xs transition-all">
                    <svg className="w-4 h-4 text-[#10b981]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3h-11a2 2 0 012-2V5a2 2 0 012-2h11" />
                    </svg>
                    Contact me
                  </button>
                </FigmaBoundingBox>
              </div>
            </ScrollReveal>

            {/* Infinite Client Logo Carousel */}
            <ScrollReveal delay={600}>
              <div className="mt-6 w-full max-w-xl mx-auto overflow-hidden relative pt-4">
                <div className="absolute inset-0 pointer-events-none" style={{
                  maskImage: 'linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
                  WebkitMaskImage: 'linear-gradient(to right, transparent, black 18%, black 82%, transparent)'
                }} />
                <div className="flex w-max items-center gap-12 animate-marquee" style={{ animationDuration: '20s' }}>
                  <div className="flex items-center gap-12 shrink-0">
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19 5v14H5V5h14m0-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z" />
                      </svg>
                      Taskgen
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Trackly
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                      </svg>
                      Finte
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                      Proofly
                    </span>
                  </div>
                  <div className="flex items-center gap-12 shrink-0">
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M19 5v14H5V5h14m0-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z" />
                      </svg>
                      Taskgen
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Trackly
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                      </svg>
                      Finte
                    </span>
                    <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                      </svg>
                      Proofly
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="absolute bottom-8 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 w-full">
            <span className="font-body text-xs tracking-widest uppercase text-zinc-400 dark:text-zinc-500">SCROLL TO EXPLORE</span>
            <svg className="w-5 h-5 text-zinc-400 animate-bounce-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </main>

        {/* Project Showcase */}
        <section className="w-full py-16 md:py-20 px-6">
          <ProjectShowcase />
        </section>

        {/* Services Section */}
        <section className="w-full py-16 md:py-20 px-6">
          <ServicesSection />
        </section>

        {/* Tech Stack Carousel */}
        <section id="tech-stack" className="w-full py-16 md:py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-[1128px] mx-auto mb-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#10b981] mb-3">
                TECH STACK
              </p>
              <h2 className="font-display uppercase tracking-tight text-3xl md:text-4xl lg:text-5xl text-zinc-950 leading-[0.95]">
                MY TOOLSET
              </h2>
            </div>
            <div className="max-w-[1128px] mx-auto overflow-hidden relative pt-4">
              <div className="absolute inset-0 pointer-events-none" style={{
                maskImage: 'linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, black 18%, black 82%, transparent)'
              }} />
              <div className="flex w-max items-center gap-12 animate-marquee" style={{ animationDuration: '20s' }}>
                <div className="flex items-center gap-12 shrink-0">
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    React
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Tailwind CSS
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    TypeScript
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Next.js
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Figma
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Framer
                  </span>
                </div>
                <div className="flex items-center gap-12 shrink-0">
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    React
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Tailwind CSS
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    TypeScript
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Next.js
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Figma
                  </span>
                  <span className="flex items-center gap-2 text-zinc-400 font-semibold text-base tracking-tight select-none shrink-0 whitespace-nowrap dark:text-zinc-500">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2L2 7l10 5 10-5L12 2zm0 18l-10-5 10-5 10 5L12 20z" />
                    </svg>
                    Framer
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="w-full py-16 md:py-20 px-6">
          <AboutSection />
        </section>

        {/* Testimonials Section */}
        <section className="w-full py-16 md:py-20 px-6">
          <TestimonialsSection />
        </section>

        {/* Skills Section */}
        <section id="skills" className="w-full py-16 md:py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-[1128px] mx-auto text-center mb-12 md:mb-16">
              <ScrollReveal delay={200}>
                <p className="font-body text-xs tracking-widest uppercase text-zinc-500 mb-4">
                  SKILLS
                </p>
              </ScrollReveal>
              <ScrollReveal delay={400}>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[0.95] text-zinc-950">
                  SKILLS
                </h2>
              </ScrollReveal>
            </div>
            <div className="max-w-[1128px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                "React / Next.js",
                "TypeScript",
                "Tailwind CSS",
                "Node.js",
                "GraphQL",
                "PostgreSQL",
                "Figma",
                "Git / CI-CD"
              ].map((skill, index) => (
                <ScrollReveal key={skill} delay={600 + index * 50}>
                  <div className="p-6 bg-zinc-100 border border-zinc-200/80 hover:border-zinc-300 transition-colors rounded-2xl">
                    <p className="font-body text-zinc-600">{skill}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="w-full py-16 md:py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-[1128px] mx-auto text-center mb-8">
              <ScrollReveal delay={200}>
                <p className="font-body text-xs tracking-widest uppercase text-zinc-500 mb-3">
                  CONTACT
                </p>
              </ScrollReveal>
              <ScrollReveal delay={400}>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[0.95] text-zinc-950 mb-6">
                  CONTACT
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={600}>
                <p className="font-body text-zinc-500 leading-relaxed text-base md:text-lg mb-8 max-w-xl mx-auto">
                  Always open to discussing new projects, creative ideas, or opportunities to be part of something meaningful.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={800}>
                <a
                  href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL ?? "hello@devign.io"}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-black transition-colors duration-200"
                >
                  hello@devign.io
                  <svg className="w-4 h-4 transition-transform duration-200 hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3-3m3-3h-11a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                  </svg>
                </a>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </div>
        </>
      )
      )
    }
    </div>
  )
}

export default App