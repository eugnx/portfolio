import Image from "next/image";
import Link from "next/link";
import { workProjects, type Project } from "@/data/content";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article data-reveal className="motion-card group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-card transition-colors hover:border-accent-light/45">
      {project.image ? (
        <div className="relative aspect-[2/1] overflow-hidden border-b border-border bg-bg-alt">
          <Image src={project.image} alt={project.imageAlt ?? ""} fill sizes="(max-width: 640px) 90vw, (max-width: 1024px) 46vw, 32vw" className="object-cover object-top" />
        </div>
      ) : (
        <div className="flex min-h-40 flex-col justify-center gap-2 border-b border-border bg-bg-alt px-5 py-5" aria-label={project.status === "In development" ? "Project workflow" : "Application workflow"}>
          {project.architecture.map((step, i) => (
            <div key={step} className="flex items-center gap-3 font-mono text-xs text-text-dim">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-accent-light/25 bg-accent-light/5 text-accent-light" aria-hidden>{i + 1}</span>
              <span>{step}</span>
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] text-text-dim">{project.category}</p>
          <span className={`rounded-full border px-2.5 py-1 font-mono text-[10px] ${project.status === "In development" ? "border-amber-300/25 text-amber-300" : "border-accent-light/25 text-accent-light"}`}>{project.status}</span>
        </div>
        <h3 className="mt-4 text-2xl font-bold">{project.title}</h3>
        <p className="mt-2 text-base leading-relaxed text-text-dim">{project.description}</p>
        <div className="mt-5 mb-6 flex flex-wrap gap-2">
          {project.tags.map(tag => <span key={tag} className="rounded-md border border-border px-2 py-1 font-mono text-xs text-text-dim">{tag}</span>)}
        </div>
        <div className="mt-auto flex flex-wrap gap-4 border-t border-border pt-4">
          <Link href={`/projects/${project.id}`} className="font-mono text-sm text-accent-light hover:underline">Case study <span aria-hidden>→</span></Link>
          {project.demo && <a href={project.demo} className="font-mono text-sm text-text-dim hover:text-text" target="_blank" rel="noopener noreferrer">Live site <span aria-hidden>↗</span></a>}
          {project.repository && <a href={project.repository} className="font-mono text-sm text-text-dim hover:text-text" target="_blank" rel="noopener noreferrer">Source <span aria-hidden>↗</span></a>}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="section-label">Work /</p>
        <h2 data-reveal className="section-heading">Selected projects</h2>
        <p data-reveal className="mt-3 max-w-2xl text-lg leading-relaxed text-text-dim">A mix of full-stack applications, backend experiments and business websites. Explore the problem, my contribution and the architecture behind each project.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {workProjects.map(project => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}
