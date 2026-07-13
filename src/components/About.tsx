import Reveal from "@/components/Reveal";
import { education, profile, skills, workExperience } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <h2 className="font-mono text-accent-light text-sm mb-2 tracking-wide">About /</h2>
          <p className="text-2xl md:text-3xl font-bold mb-14">A little about me</p>
        </Reveal>

        <Reveal>
          <pre className="font-mono text-[13px] md:text-sm leading-relaxed overflow-x-auto rounded-2xl bg-bg-card border border-border p-6 md:p-8 whitespace-pre-wrap">
            <code>
              <span className="text-accent-light">class</span>{" "}
              <span className="text-text">{profile.name.replace(/\s+/g, "")}</span> {"{"}
              {"\n"}
              {"  "}
              <span className="text-text-dim">{"// I can, because I did."}</span>
              {"\n"}
              {"  "}
              <span className="text-accent-light">constructor</span>() {"{"}
              {"\n"}
              {"    "}
              <span className="text-text">this</span>.name = <span className="text-yellow-300">&apos;{profile.name}&apos;</span>
              {"\n"}
              {"    "}
              <span className="text-text">this</span>.role = <span className="text-yellow-300">&apos;{profile.role}&apos;</span>
              {"\n"}
              {"    "}
              <span className="text-text">this</span>.location = <span className="text-yellow-300">&apos;{profile.location}&apos;</span>
              {"\n"}
              {"  "}
              {"}"}
              {"\n\n"}
              {"  "}
              <span className="text-accent-light">workExperience</span>() {"{"}
              {"\n"}
              {"    "}
              <span className="text-text">return</span> [
              {workExperience.map((w) => (
                <span key={w.period}>
                  {"\n      "}
                  {"{ "}
                  <span className="text-yellow-300">&apos;{w.period}&apos;</span>: <span className="text-yellow-300">&apos;{w.role}&apos;</span>
                  {" },"}
                </span>
              ))}
              {"\n    ]"}
              {"\n  "}
              {"}"}
              {"\n\n"}
              {"  "}
              <span className="text-accent-light">education</span>() {"{"}
              {"\n"}
              {"    "}
              <span className="text-text">return</span> [
              {education.map((e) => (
                <span key={e.period}>
                  {"\n      "}
                  {"{ "}
                  <span className="text-yellow-300">&apos;{e.period}&apos;</span>: <span className="text-yellow-300">&apos;{e.detail}&apos;</span>
                  {" },"}
                </span>
              ))}
              {"\n    ]"}
              {"\n  "}
              {"}"}
              {"\n\n"}
              {"  "}
              <span className="text-accent-light">skills</span>() {"{"}
              {"\n"}
              {"    "}
              <span className="text-text">return</span> [
              {skills.map((s, i) => (
                <span key={s}>
                  {" "}
                  <span className="text-yellow-300">&apos;{s}&apos;</span>
                  {i < skills.length - 1 ? "," : ""}
                </span>
              ))}
              {" ]"}
              {"\n  "}
              {"}"}
              {"\n"}
              {"}"}
            </code>
          </pre>
        </Reveal>
      </div>
    </section>
  );
}
