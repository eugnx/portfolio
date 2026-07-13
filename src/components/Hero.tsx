import { profile } from "@/data/content";

export default function Hero() {
  return (
    <section
      id="start"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-accent/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-accent-light/20 blur-3xl"
      />

      <div className="relative text-center max-w-3xl">
        <p className="font-mono text-accent-light text-sm md:text-base mb-4 tracking-wide">
          Hi, my name is {profile.name}
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          {profile.tagline}
          <span className="text-accent-light animate-blink">_</span>
        </h1>
        <p className="text-text-dim text-base md:text-lg mb-10">
          {profile.role}. Let me show you...
        </p>
        <a
          href="#work"
          className="inline-flex items-center gap-2 font-mono text-sm border border-accent-light text-accent-light px-6 py-3 rounded-full hover:bg-accent-light hover:text-bg transition-colors"
        >
          View my work
          <span aria-hidden>&rarr;</span>
        </a>
      </div>

      <a
        href="#work"
        aria-label="Scroll to work section"
        className="absolute bottom-10 animate-float text-text-dim hover:text-accent-light transition-colors"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 4v16m0 0l-6-6m6 6l6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
