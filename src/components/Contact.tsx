import Reveal from "@/components/Reveal";
import { profile, socials } from "@/data/content";

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 md:px-10 bg-bg-alt">
      <div className="max-w-4xl mx-auto text-center">
        <Reveal>
          <h2 className="font-mono text-accent-light text-sm mb-2 tracking-wide">Contact /</h2>
          <p className="text-2xl md:text-4xl font-bold mb-6">Let&apos;s work together</p>
          <p className="text-text-dim mb-10 max-w-lg mx-auto">
            Got a project in mind, or just want to say hi? My inbox is always open.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 font-mono text-sm bg-accent-light text-bg px-8 py-4 rounded-full hover:bg-accent transition-colors"
          >
            Get in touch
          </a>
        </Reveal>

        <Reveal delay={150}>
          <ul className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-4 font-mono text-sm text-text-dim">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="hover:text-accent-light transition-colors">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
