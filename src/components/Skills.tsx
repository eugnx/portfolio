import { skillGroups } from "@/data/content";

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-bg-alt">
      <div className="mx-auto max-w-6xl">
        <p data-reveal className="section-label">Skills /</p>
        <h2 data-reveal className="section-heading">My technical toolkit</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(group => (
            <article data-reveal key={group.title} className="motion-card rounded-xl border border-border bg-bg-card p-5">
              <h3 className="text-xl font-bold">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map(skill => <li className="rounded-md border border-border px-2.5 py-1.5 font-mono text-xs text-text-dim" key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
