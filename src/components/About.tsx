import { education, profile, workExperience } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="section-label">About /</p>
        <h2 data-reveal className="section-heading">A little about me</h2>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div data-reveal>
            <p className="text-xl leading-relaxed text-text">{profile.intro}</p>
            <p className="mt-4 leading-relaxed text-text-dim">My personal and academic projects have given me hands-on practice with authentication, database design, external API integration and user-facing interfaces. I like learning by building and refining real applications.</p>
            <a href={profile.cv} download className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-accent-light hover:underline">Download my CV <span aria-hidden>↓</span></a>
          </div>
          <div data-reveal className="min-w-0 rounded-xl border border-border bg-bg-card p-5 sm:p-7">
            <div className="mb-5 flex items-center gap-2" aria-hidden><span className="h-2.5 w-2.5 rounded-full bg-red-400/80" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" /><span className="h-2.5 w-2.5 rounded-full bg-accent-light/80" /><span className="ml-2 font-mono text-xs text-text-dim">profile.ts</span></div>
            <pre className="whitespace-pre-wrap break-words font-mono text-[12px] leading-loose sm:text-sm"><code><span className="text-accent-light">const</span>{" eugene = {\n"}{"  name: "}<span className="text-yellow-300">&quot;{profile.name}&quot;</span>{",\n  location: "}<span className="text-yellow-300">&quot;Nottingham, UK&quot;</span>{",\n  focus: ["}<span className="text-yellow-300">&quot;Java&quot;, &quot;Full-stack&quot;</span>{"],\n  learning: "}<span className="text-yellow-300">&quot;Backend systems&quot;</span>{",\n  openToPlacement: "}<span className="text-accent-light">true</span>{"\n};"}</code></pre>
          </div>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <h3 data-reveal className="mb-5 text-2xl font-bold">Experience</h3>
            <div className="space-y-5 border-l border-border pl-5">
              {workExperience.map(item => <article data-reveal key={item.role}><p className="font-mono text-xs text-accent-light">{item.period}</p><h4 className="mt-2 text-xl font-bold">{item.role}</h4><p className="mt-1 leading-relaxed text-text-dim">{item.detail}</p>{item.href && <a href={item.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block font-mono text-sm text-accent-light hover:underline">Visit Danai Motors <span aria-hidden>↗</span></a>}</article>)}
            </div>
          </div>
          <div>
            <h3 data-reveal className="mb-5 text-2xl font-bold">Education</h3>
            <div className="space-y-5 border-l border-border pl-5">
              {education.map(item => <article data-reveal key={item.detail}><p className="font-mono text-xs text-accent-light">{item.period}</p><h4 className="mt-2 text-xl font-bold">{item.detail}</h4><p className="mt-1 leading-relaxed text-text-dim">{item.note}</p></article>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
