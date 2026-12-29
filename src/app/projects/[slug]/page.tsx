import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { workProjects } from "@/data/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return workProjects.map(project => ({ slug: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = workProjects.find(item => item.id === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: { title: `${project.title} | Eugene Mahaso`, description: project.description, url: `/projects/${project.id}`, images: project.image ? [project.image] : ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: project.title, description: project.description, images: project.image ? [project.image] : ["/opengraph-image"] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = workProjects.find(item => item.id === slug);
  if (!project) notFound();

  return (
    <main className="page-enter mx-auto max-w-4xl px-6 py-16 md:px-10 md:py-24">
      <Link href="/#work" className="font-mono text-sm text-accent-light hover:underline">← Back to projects</Link>
      <div className="mt-12">
        <p className="font-mono text-sm text-accent-light">{project.category} / {project.status}</p>
        <h1 className="mt-3 text-5xl font-bold tracking-tight md:text-6xl">{project.title}</h1>
        <p className="mt-5 text-xl leading-relaxed text-text-dim">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">{project.tags.map(tag => <li className="rounded-md border border-border px-2.5 py-1 font-mono text-xs text-text-dim" key={tag}>{tag}</li>)}</ul>
        <div className="mt-7 flex flex-wrap gap-3">
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" className="button-primary">Visit live site <span aria-hidden>↗</span></a>}
          {project.repository && <a href={project.repository} target="_blank" rel="noopener noreferrer" className="button-secondary">View source code <span aria-hidden>↗</span></a>}
        </div>
      </div>
      {project.image && <div className="relative mt-10 aspect-[2/1] overflow-hidden rounded-xl border border-border"><Image fill src={project.image} alt={project.imageAlt ?? ""} sizes="(max-width: 900px) 90vw, 800px" className="object-cover object-top" /></div>}
      <div className="mt-12 space-y-10">
        <section><h2 className="text-2xl font-bold">The problem</h2><p className="mt-3 text-lg leading-relaxed text-text-dim">{project.problem}</p></section>
        <section><h2 className="text-2xl font-bold">My contribution</h2><p className="mt-3 text-lg leading-relaxed text-text-dim">{project.contribution}</p></section>
        <section><h2 className="text-2xl font-bold">Technical highlights</h2><ul className="mt-4 space-y-3">{project.highlights.map(item => <li key={item} className="flex gap-3 text-text-dim"><span aria-hidden className="text-accent-light">→</span>{item}</li>)}</ul></section>
        <section>
          <h2 className="text-2xl font-bold">{project.status === "In development" ? "Current or planned workflow" : "Application workflow"}</h2>
          <ol className="mt-5 flex flex-col gap-3 rounded-xl border border-border bg-bg-card p-5 sm:flex-row sm:items-stretch">
            {project.architecture.map((step, index) => <li key={step} className="flex flex-1 items-center gap-2"><div className="flex flex-1 items-center justify-center rounded-lg border border-accent-light/25 p-4 text-center font-mono text-xs text-text">{step}</div>{index < project.architecture.length - 1 && <span aria-hidden className="hidden text-accent-light sm:inline">→</span>}</li>)}
          </ol>
        </section>
        <section className="rounded-xl border border-border bg-bg-card p-5"><h2 className="text-xl font-bold">Project status</h2><p className="mt-2 leading-relaxed text-text-dim">{project.note}</p></section>
      </div>
      <div className="mt-12 border-t border-border pt-6"><Link href="/#work" className="font-mono text-sm text-accent-light hover:underline">← Explore other projects</Link></div>
    </main>
  );
}
