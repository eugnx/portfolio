import ContactForm from "@/components/ContactForm";
import { profile, socials } from "@/data/content";

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div data-reveal className="mx-auto max-w-6xl rounded-[2rem] border border-accent-light/25 bg-bg-card px-6 py-12 text-center md:px-12 md:py-16">
        <p className="section-label">Contact /</p>
        <h2 className="section-heading">Let&apos;s build something together.</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-text-dim">I&apos;m interested in UK software engineering placements, internships and opportunities to collaborate. If you have a role or project in mind, I&apos;d love to hear from you.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ContactForm />
          <a className="button-secondary" href={profile.cv} download>Download CV <span aria-hidden>↓</span></a>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-5 font-mono text-sm text-text-dim">
          {socials.map(s => <li key={s.label}><a href={s.href} className="hover:text-accent-light">{s.label} <span aria-hidden>↗</span></a></li>)}
        </ul>
      </div>
    </section>
  );
}
