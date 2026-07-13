import Reveal from "@/components/Reveal";
import { labItems } from "@/data/content";

export default function Lab() {
  return (
    <section id="lab" className="py-28 px-6 md:px-10 bg-bg-alt">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="font-mono text-accent-light text-sm mb-2 tracking-wide">Lab /</h2>
          <p className="text-2xl md:text-3xl font-bold mb-4">
            Experiments, Side projects &amp; Archived stuff
          </p>
          <p className="text-text-dim mb-14 max-w-xl">
            Smaller things I&apos;ve built to learn something new — open source
            utilities, prototypes, and old work worth keeping around.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {labItems.map((item, i) => (
            <Reveal key={item.title} delay={i * 60}>
              <a
                href={item.href}
                className="group flex items-center justify-between gap-4 rounded-xl border border-border px-5 py-4 hover:border-accent-light transition-colors"
              >
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="font-mono text-xs text-text-dim">{item.category}</p>
                </div>
                <span className="text-text-dim group-hover:text-accent-light group-hover:translate-x-1 transition-all">
                  &rarr;
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
