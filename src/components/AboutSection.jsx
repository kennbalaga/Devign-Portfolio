import { ArrowRight, ArrowUpRight, Code2, FolderKanban, MapPin } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";
import AboutPortrait from "./AboutPortrait";
import { projects } from "../data/projects";
import "./AboutSection.css";

const details = [
  { icon: Code2, title: "Design + Code", caption: "Creative practice", color: "purple" },
  { icon: FolderKanban, title: `${projects.length} Projects`, caption: "Selected work", color: "green" },
  { icon: MapPin, title: "Philippines", caption: "Based locally", color: "amber" },
];

export default function AboutSection({ showHeading = true, onContact, onReadStory, readStoryLabel = "Read full story" }) {
  const contactButton = onContact ? (
    <button type="button" onClick={onContact} className="about-action about-action--primary">
      Get in touch <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
    </button>
  ) : (
    <a href="#contact" className="about-action about-action--primary">
      Get in touch <ArrowRight size={17} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );

  return (
    <section id="about" className={`section-shell about-section ${showHeading ? "" : "pt-0"}`}>
      <div className="section-inner">
        {showHeading && <SectionHeading eyebrow="About" title="About me" description="Design and development guided by clarity, purpose, and care." />}
        <div className="about-layout">
          <ScrollReveal className="about-art-reveal">
            <div className="about-art-wrap">
              <div className="about-photo-selection" aria-hidden="true"><i /><i /><i /><i /></div>
              <div className="about-photo-frame" role="img" aria-label="Illustrated profile graphic of a designer and developer">
                <span className="about-photo-label">01 / PROFILE FRAME</span>
                <AboutPortrait />
              </div>
              <span className="about-art-cursor" aria-hidden="true">
                <svg viewBox="0 0 24 29" fill="none"><path d="M2 1 21 15l-8.7 1.2L8 26 2 1Z" fill="#7800ee" stroke="white" strokeWidth="1.5" /></svg>
                <span>YOU</span>
              </span>
              <span className="about-art-sticker about-art-sticker--pink">BASED IN PH</span>
              <span className="about-art-sticker about-art-sticker--green">DESIGN + CODE</span>
              <span className="about-art-dimension">PROFILE / 01</span>
            </div>
          </ScrollReveal>
          <ScrollReveal className="about-content-reveal" delay={100}>
            <div className="about-content">
              <p className="about-eyebrow">THE PERSON BEHIND THE PIXELS</p>
              <h3 className="about-intro">Hi, I&apos;m a designer who codes.</h3>
              <p className="about-paragraph">I&apos;m Kenn Balaga, a multidisciplinary designer and developer creating digital experiences that balance visual clarity with thoughtful functionality. I bring design and frontend development together to make ideas feel intuitive and purposeful.</p>
              <p className="about-paragraph">From visual identities to responsive interfaces, I enjoy shaping the details that make a product easier to use and remember.</p>
              <div className="about-details" aria-label="About Kenn">
                {details.map(({ icon: Icon, title, caption, color }) => (
                  <div className="about-detail" key={title}>
                    <span className={`about-detail-icon about-detail-icon--${color}`}><Icon size={18} strokeWidth={1.9} aria-hidden="true" /></span>
                    <span><strong>{title}</strong><small>{caption}</small></span>
                  </div>
                ))}
              </div>
              <div className="about-actions">
                {contactButton}
                {onReadStory && (
                  <button type="button" onClick={onReadStory} className="about-action about-action--secondary">
                    {readStoryLabel} <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
