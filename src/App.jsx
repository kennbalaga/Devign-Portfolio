import { useState, useEffect } from "react";
import useLenis, { getLenis } from "./hooks/useLenis";
import { flushSync } from "react-dom";
import useTheme from "./hooks/useTheme";
import ServicesSection from "./components/ServicesSection";
import TechStackSection from "./components/TechStackSection";
import ProjectShowcase from "./components/ProjectShowcase";
import AboutSection from "./components/AboutSection";
import ApproachSection from "./components/ApproachSection";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";
import FigmaBoundingBox from "./components/FigmaBoundingBox";
import ProjectsPage from "./components/ProjectsPage";
import ServicesPage from "./components/ServicesPage";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import LoadingScreen from "./components/LoadingScreen";
import SiteNavigation from "./components/SiteNavigation";
import MatrixRain from "./components/MatrixRain";
import SectionHeading from "./components/SectionHeading";
import { siteName, siteTitle, contactEmail } from "./config";

const pages = new Set(["home", "projects", "services", "about", "contact"]);
const pageLabels = { projects: "Projects", services: "Services", about: "About me", contact: "Contact" };

function getPageFromUrl() {
  const page = new URLSearchParams(window.location.search).get("page");
  return pages.has(page) ? page : "home";
}

function App() {
  useLenis();
  const [isDark, toggleTheme] = useTheme();
  const [view, setView] = useState(getPageFromUrl);
  const [status, setStatus] = useState(
    import.meta.env.VITE_SHOW_PRELOADER !== "false" ? "loading" : "ready"
  );

  useEffect(() => {
    document.title = view === "home" ? siteTitle : `${pageLabels[view]} | ${siteName}`;
  }, [view]);

  useEffect(() => {
    const onPopState = () => {
      const nextView = getPageFromUrl();
      if (nextView === view) return;
      const commit = () => {
        flushSync(() => setView(nextView));
        window.scrollTo(0, 0);
      };
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && document.startViewTransition) {
        document.startViewTransition(commit);
      } else {
        commit();
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [view]);

  const scrollToTarget = (target) => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { offset: target === 0 ? 0 : -80 });
    else {
      const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
      if (target === 0) window.scrollTo({ top: 0, behavior });
      else document.querySelector(target)?.scrollIntoView({ behavior });
    }
  };

  const switchView = (nextView) => {
    const url = new URL(window.location.href);
    if (nextView === "home") url.searchParams.delete("page");
    else url.searchParams.set("page", nextView);
    url.hash = "";
    window.history.pushState({ page: nextView }, "", url);

    const commit = () => {
      flushSync(() => setView(nextView));
      window.scrollTo(0, 0);
    };
    const shouldAnimate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches && document.startViewTransition;

    if (shouldAnimate) {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  };

  const navigate = (nextView) => {
    if (view === nextView) scrollToTarget(0);
    else switchView(nextView);
  };
  const goProjects = () => navigate("projects");

  const handleLoadingComplete = () => setStatus("ready");

  const menuItems = [
    { label: "Home", action: () => navigate("home") },
    { label: "Projects", action: () => navigate("projects") },
    { label: "Services", action: () => navigate("services") },
    { label: "About me", action: () => navigate("about") },
    { label: "Contact", action: () => navigate("contact") },
  ];
  const pageProps = { menuItems, onNavigate: navigate, isDark, onToggleTheme: toggleTheme };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      {/* Canvas Background is set via CSS on body */}
      
      {status === "loading" && import.meta.env.VITE_SHOW_PRELOADER !== "false" ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        view === "projects" ? (
          <ProjectsPage {...pageProps} />
        ) : view === "services" ? (
          <ServicesPage {...pageProps} />
        ) : view === "about" ? (
          <AboutPage {...pageProps} />
        ) : view === "contact" ? (
          <ContactPage {...pageProps} />
        ) : (
        <>
          <SiteNavigation
            items={menuItems}
            currentPage="Home"
            onBrandClick={() => navigate("home")}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />
          {/* Main Content */}
          <div>
        {/* Hero Section */}
        <main id="top" className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[var(--page)] px-5 pb-24 pt-28 text-[var(--foreground)] transition-colors duration-300 md:px-8">
          <MatrixRain isDark={isDark} />
          <div className="flex flex-col items-center justify-center text-center w-full max-w-4xl mx-auto relative z-10">
            {/* Status Badge */}
            <ScrollReveal delay={200} className="w-full min-w-0">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="relative">
                  <div className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse-slow"></div>
                </div>
                <span className="font-body text-xs tracking-widest uppercase text-[var(--muted)]">AVAILABLE FOR WORK</span>
              </div>
            </ScrollReveal>

            {/* Main Hero Typography */}
            <ScrollReveal delay={300} className="w-full min-w-0">
              <FigmaBoundingBox className="w-full max-w-full overflow-visible px-1 py-1 sm:px-4">
                <div className="relative w-full">
                  <h1 className="w-full font-display uppercase text-[clamp(2.1rem,8vw,6rem)] tracking-tight leading-[0.98] text-[var(--foreground)] select-none [text-wrap:balance]">
                    <span className="block">Designing With Purpose</span>
                    <span className="block">Coding With Precision</span>
                  </h1>
                </div>
              </FigmaBoundingBox>
            </ScrollReveal>

            {/* Subheading */}
            <ScrollReveal delay={400} className="w-full min-w-0">
              <p className="mx-auto mt-8 max-w-[700px] px-4 text-center font-body text-sm uppercase leading-relaxed tracking-wider text-[var(--muted)] sm:text-base">
                Specialized in designing and developing responsive web interfaces that balance aesthetics, usability, and performance.
              </p>
            </ScrollReveal>

            {/* Dual CTA Button Group */}
            <ScrollReveal delay={500} className="w-full min-w-0">
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <FigmaBoundingBox className="overflow-visible">
                  <button
                    onClick={goProjects}
                    className="action-button cursor-pointer"
                  >
                    See projects
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </FigmaBoundingBox>

                <FigmaBoundingBox className="overflow-visible">
                  <a href="#contact" className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 py-3 text-sm font-medium text-[var(--foreground)] shadow-xs transition-colors hover:border-[var(--accent)]">
                    <svg className="w-4 h-4 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3h-11a2 2 0 012-2V5a2 2 0 012-2h11" />
                    </svg>
                    Contact me
                  </a>
                </FigmaBoundingBox>
              </div>
            </ScrollReveal>
          </div>

          <div className="absolute bottom-8 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 w-full z-10">
            <span className="font-body text-xs tracking-widest uppercase text-[var(--muted)]">SCROLL TO EXPLORE</span>
            <svg className="w-5 h-5 text-[var(--muted)] animate-bounce-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </main>


        {/* Project Showcase */}
        <ProjectShowcase />

        {/* Services Section */}
        <ServicesSection />

        {/* Tech Stack Section */}
        <TechStackSection />

        {/* About Section */}
        <AboutSection />

        {/* Approach Section */}
        <ApproachSection />

        {/* Contact Section */}
        <section id="contact" className="section-shell">
          <div className="section-inner">
            <SectionHeading eyebrow="Contact" title="Let's make something meaningful." description="Always open to discussing new projects, creative ideas, or opportunities to be part of something meaningful." />
            <ScrollReveal delay={100}>
              <a href={`mailto:${contactEmail}`} className="action-button">Email me <span aria-hidden="true">↗</span></a>
              <p className="section-copy mt-4 text-sm">{contactEmail}</p>
            </ScrollReveal>
          </div>
        </section>

        {/* Footer */}
        <Footer currentPage="Home" onNavigate={navigate} />
      </div>
        </>
      )
      )
    }
    </div>
  )
}

export default App
