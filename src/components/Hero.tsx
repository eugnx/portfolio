import Avatar from "@/components/Avatar";
import { profile, socials } from "@/data/content";

export default function Hero() {
  return (
    <section id="start" className="relative isolate overflow-hidden px-6 pt-32 pb-16 md:px-10 md:pt-36 md:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 hero-background" />
      <div className="mx-auto grid min-h-[65vh] max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="page-enter">
          <p className="inline-flex items-center gap-2 rounded-full border border-accent-light/30 bg-accent-light/5 px-3 py-1.5 font-mono text-xs text-accent-light">
            <span className="h-2 w-2 rounded-full bg-accent-light" aria-hidden /> {profile.availability}
          </p>
          <p className="mt-7 font-mono text-sm text-text-dim">Hi, I&apos;m {profile.name}.</p>
          <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            I build software that <span className="text-accent-light">solves real problems.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-text-dim sm:text-xl">
            {profile.role}. Focused on Java, Spring Boot, REST APIs and modern web applications.
          </p>
          <p className="mt-3 font-mono text-xs text-text-dim">{profile.location}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="button-primary">Explore my work <span aria-hidden>↗</span></a>
            <a href={profile.cv} download className="button-secondary">
              <span aria-hidden>↓</span> Download CV
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-5 font-mono text-sm">
            {socials.map(s => <a key={s.label} href={s.href} className="text-text-dim hover:text-accent-light">{s.label} <span aria-hidden>↗</span></a>)}
          </div>
        </div>
        <Avatar />
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap gap-x-7 gap-y-3 border-t border-border pt-6 font-mono text-xs text-text-dim sm:text-sm">
        {["Java", "Spring Boot", "Next.js", "TypeScript", "SQL"].map(skill => <span key={skill} className="flex items-center gap-2"><span aria-hidden className="text-accent-light">/</span>{skill}</span>)}
      </div>
    </section>
  );
}
