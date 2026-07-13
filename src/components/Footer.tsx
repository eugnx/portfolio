import { profile } from "@/data/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 px-6 md:px-10 border-t border-border">
      <p className="text-center font-mono text-xs text-text-dim">
        &copy; {year} {profile.name}. Built with Next.js.
      </p>
    </footer>
  );
}
