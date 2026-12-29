import { profile } from "@/data/content";

export default function Footer() {
  return <footer className="border-t border-border px-6 py-8"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 font-mono text-xs text-text-dim"><p>© {new Date().getFullYear()} {profile.name}. Built with Next.js.</p><a href="#start" className="hover:text-accent-light">Back to top ↑</a></div></footer>;
}
