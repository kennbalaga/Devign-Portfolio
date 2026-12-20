import ScrollReveal from "./ScrollReveal";
import FigmaBoundingBox from "./FigmaBoundingBox";
import SectionHeading from "./SectionHeading";
import { contactEmail } from "../config";

export default function AboutSection({ showHeading = true, onContact }) {
  return (
    <section id="about" className={`section-shell ${showHeading ? "" : "pt-0"}`}>
      <div className="section-inner">
        {showHeading && <SectionHeading eyebrow="About" title="About me" />}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-5">
            <FigmaBoundingBox>
              <div className="flex aspect-square w-full max-w-[420px] flex-col justify-between overflow-hidden rounded-2xl border border-[#355176] bg-[#14243d] p-7 text-[#b9d8ff]" role="img" aria-label="Kenn Balaga typographic profile graphic">
                <span className="font-mono text-xs uppercase tracking-[0.2em]">Designer / Developer</span>
                <span className="font-display text-[clamp(5rem,20vw,9rem)] leading-none" aria-hidden="true">KB.</span>
                <span className="font-mono text-xs uppercase tracking-[0.2em]">Kenn Balaga / Philippines</span>
              </div>
            </FigmaBoundingBox>
          </ScrollReveal>
          <ScrollReveal className="lg:col-span-7" delay={100}>
            <div className="max-w-2xl">
              <p className="section-copy text-base sm:text-lg">Hi, I&apos;m Kenn Balaga. A multidisciplinary designer focused on creating digital experiences that balance aesthetics with purpose. My work combines strategic thinking, visual clarity, and careful attention to detail to help brands communicate with confidence.</p>
              <p className="section-copy mt-5 text-base sm:text-lg">From visual identities to full digital experiences, I aim to create work that feels simple, refined, and built to last.</p>
              {onContact ? (
                <button type="button" onClick={onContact} className="action-button mt-8">Let&apos;s talk</button>
              ) : (
                <a href="#contact" className="action-button mt-8">Let&apos;s talk</a>
              )}
            </div>
          </ScrollReveal>
        </div>
        <ScrollReveal delay={200}>
          <div className="section-rule mt-14 flex flex-wrap gap-x-16 gap-y-6 border-t pt-7">
            <div>
              <p className="section-kicker">Call</p>
              <a href="tel:09972504710" className="section-copy mt-2 inline-block text-sm hover:underline">09972504710</a>
            </div>
            <div>
              <p className="section-kicker">Email</p>
              <a href={`mailto:${contactEmail}`} className="section-copy mt-2 inline-block text-sm hover:underline">{contactEmail}</a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
