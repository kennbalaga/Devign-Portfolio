import { useState, useEffect, useCallback } from "react";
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
import ProjectsPage from "./components/ProjectsPage";
import ServicesPage from "./components/ServicesPage";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import LoadingScreen from "./components/LoadingScreen";
import SiteNavigation from "./components/SiteNavigation";
import HeroSection from "./components/HeroSection";
import CustomCursor from "./components/CustomCursor";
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
  const [status, setStatus] = useState(() =>
    import.meta.env.VITE_SHOW_PRELOADER === "false" || window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "ready"
      : "loading"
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

  const handleLoadingExit = useCallback(() => setStatus("exiting"), []);
  const handleLoadingComplete = useCallback(() => setStatus("ready"), []);

  const menuItems = [
    { label: "Home", action: () => navigate("home") },
    { label: "Projects", action: () => navigate("projects") },
    { label: "Services", action: () => navigate("services") },
    { label: "About me", action: () => navigate("about") },
    { label: "Contact", action: () => navigate("contact") },
  ];
  const pageProps = { menuItems, onNavigate: navigate, isDark, onToggleTheme: toggleTheme, brandHidden: status === "exiting" };

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      {status === "ready" && <CustomCursor />}
      {status !== "loading" && (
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
            brandHidden={status === "exiting"}
          />
          {/* Main Content */}
          <div>
        <HeroSection onExploreProjects={() => navigate("projects")} />

        {/* Project Showcase */}
        <ProjectShowcase />

        {/* Services Section */}
        <ServicesSection />

        {/* Tech Stack Section */}
        <TechStackSection />

        {/* About Section */}
        <AboutSection onReadStory={() => navigate("about")} />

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
      {status !== "ready" && (
        <LoadingScreen onExitStart={handleLoadingExit} onComplete={handleLoadingComplete} />
      )}
    </div>
  )
}

export default App
