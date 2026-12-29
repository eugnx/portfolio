"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "start", label: "Home" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "lab", label: "Lab" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("start");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = links.map(link => document.getElementById(link.id)).filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-30% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav aria-label="Main navigation" className="pointer-events-auto w-full max-w-3xl rounded-3xl border border-border bg-bg-card/95 px-5 py-3 shadow-xl backdrop-blur-md">
        <div className="flex items-center justify-between gap-5">
          <a href="#start" onClick={() => setOpen(false)} className="shrink-0 font-mono text-base"><span className="text-accent-light">&lt;</span>Eugene<span className="text-accent-light">/&gt;</span></a>
          <ul className="hidden items-center gap-4 font-mono text-sm md:flex lg:gap-6">
            {links.map(link => <li key={link.id}><a href={`#${link.id}`} aria-current={active === link.id ? "location" : undefined} className={active === link.id ? "text-accent-light" : "text-text-dim hover:text-text"}>{link.label}</a></li>)}
          </ul>
          <button type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border md:hidden">
            <span aria-hidden className="text-2xl leading-none">{open ? "×" : "☰"}</span>
          </button>
        </div>
        <ul id="mobile-navigation" hidden={!open} className="mt-3 space-y-1 border-t border-border pt-3 font-mono text-sm md:hidden">
          {links.map(link => <li key={link.id}><a href={`#${link.id}`} aria-current={active === link.id ? "location" : undefined} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-3 ${active === link.id ? "bg-accent-light/10 text-accent-light" : "text-text-dim"}`}>{link.label}</a></li>)}
        </ul>
      </nav>
    </header>
  );
}
