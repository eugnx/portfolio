import { labItems } from "@/data/content";

export default function Lab() {
  return (
    <section id="lab" className="section-padding bg-bg-alt">
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="section-label">Lab /</p>
        <h2 data-reveal className="section-heading">Experiments &amp; archives</h2>
        <p data-reveal className="mt-3 max-w-xl text-lg text-text-dim">Smaller projects, desktop applications and previous iterations of my portfolio.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {labItems.map(item => (
            <article data-reveal key={item.title} className="motion-card flex items-start justify-between gap-3 rounded-xl border border-border bg-bg-card p-5">
              <div>
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-1 font-mono text-xs text-text-dim">{item.category}</p>
                {item.description && <p className="mt-2 text-text-dim">{item.description}</p>}
              </div>
              {item.href && <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-accent-light" aria-label={`Open ${item.title}`}>↗</a>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
