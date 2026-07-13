import Reveal from "@/components/Reveal";
import { workProjects } from "@/data/content";

export default function Work() {
  return (
    <section id="work" className="py-28 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="font-mono text-accent-light text-sm mb-2 tracking-wide">Work /</h2>
          <p className="text-2xl md:text-3xl font-bold mb-14">
            Selected web, mobile &amp; design projects
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {workProjects.map((project, i) => (
            <Reveal key={project.id} delay={i * 80}>
              <a
                href={project.href}
                className="group relative block h-64 rounded-2xl bg-bg-card border border-border p-6 overflow-hidden transition-transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-text-dim">{project.number}</span>
                  <svg
                    className="w-5 h-5 text-text-dim transition-transform duration-500 group-hover:rotate-180 group-hover:text-accent-light"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M4 4v5h5M20 20v-5h-5M4 9a8 8 0 0114-4.9M20 15a8 8 0 01-14 4.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <h3 className="mt-8 text-xl font-bold leading-snug pr-4">{project.title}</h3>

                <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-accent-light p-6">
                  <p className="text-sm text-bg/90 mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2 py-1 rounded-full bg-bg/20 text-bg"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
