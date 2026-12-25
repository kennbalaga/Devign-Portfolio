import Footer from "./Footer";
import SectionHeading from "./SectionHeading";
import SiteNavigation from "./SiteNavigation";

export default function PageLayout({ page, eyebrow, title, description, menuItems, onNavigate, isDark, onToggleTheme, brandHidden, children }) {
  return (
    <div className="min-h-screen w-full">
      <SiteNavigation
        items={menuItems}
        currentPage={page}
        onBrandClick={() => onNavigate("home")}
        isDark={isDark}
        onToggleTheme={onToggleTheme}
        brandHidden={brandHidden}
      />
      <main>
        <section className="section-shell pb-0 pt-32">
          <div className="section-inner">
            <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
          </div>
        </section>
        {children}
      </main>
      <Footer currentPage={page} onNavigate={onNavigate} />
    </div>
  );
}
