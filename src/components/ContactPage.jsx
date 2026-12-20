import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { contactEmail } from "../config";
import PageLayout from "./PageLayout";

export default function ContactPage(props) {
  return (
    <PageLayout
      {...props}
      page="Contact"
      eyebrow="Portfolio / Contact"
      title="Let's talk"
      description="Have a project, an idea, or an opportunity in mind? Get in touch."
    >
      <section className="section-shell pt-0">
        <div className="section-inner grid gap-10 border-t border-[var(--line)] pt-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] md:gap-16">
          <div>
            <p className="section-kicker">Start a conversation</p>
            <a href={`mailto:${contactEmail}`} className="mt-6 inline-flex max-w-full items-center gap-3 break-all font-display text-[clamp(2rem,5vw,4.5rem)] uppercase leading-tight text-[var(--foreground)] transition-colors hover:text-[var(--accent)]">
              {contactEmail}
              <ArrowUpRight className="h-6 w-6 shrink-0 sm:h-9 sm:w-9" aria-hidden="true" />
            </a>
            <p className="section-copy mt-6 max-w-xl text-sm sm:text-base">Send a short note about what you&apos;re working on, and I&apos;ll reply by email.</p>
            <a href={`mailto:${contactEmail}?subject=Project%20inquiry`} className="action-button mt-8">
              <Mail className="h-4 w-4" aria-hidden="true" /> Email me
            </a>
          </div>
          <div className="space-y-8 md:border-l md:border-[var(--line)] md:pl-10">
            <div>
              <p className="section-kicker">Call</p>
              <a href="tel:09972504710" className="mt-3 inline-flex items-center gap-2 text-lg font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent)]">
                <Phone className="h-5 w-5" aria-hidden="true" /> 09972504710
              </a>
            </div>
            <div>
              <p className="section-kicker">Based in</p>
              <p className="section-copy mt-3 text-base">Philippines</p>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
