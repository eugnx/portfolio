"use client";

import { useEffect, useState } from "react";

const links = [
  { id: "start", label: "Start" },
  { id: "work", label: "Work" },
  { id: "lab", label: "Lab" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const SPRING = "cubic-bezier(0.34,1.56,0.64,1)";

export default function Nav() {
  const [active, setActive] = useState("start");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const compact = scrolled && !open;

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-4 pointer-events-none">
      <div
        style={{ transitionTimingFunction: SPRING }}
        className={`pointer-events-auto w-full overflow-hidden border bg-bg-card/80 backdrop-blur-xl transition-[max-width,border-radius,box-shadow] duration-500 ${
          compact
            ? "max-w-md rounded-full border-border shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
            : open
              ? "max-w-md rounded-[28px] border-accent-light/30 shadow-[0_0_0_1px_rgba(163,230,53,0.15),0_8px_30px_rgba(0,0,0,0.6)]"
              : "max-w-2xl rounded-full border-border shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
        }`}
      >
        <nav
          style={{ transitionTimingFunction: SPRING }}
          className={`flex items-center justify-between gap-4 transition-[padding] duration-500 ${
            compact ? "px-4 py-2.5" : "px-6 py-3.5"
          }`}
        >
          <a
            href="#start"
            className="font-mono text-base tracking-tight text-text hover:text-accent-light transition-colors shrink-0"
          >
            <span className="text-accent-light">&lt;</span>Eugene
            <span className="text-accent-light">/&gt;</span>
          </a>

          <ul
            style={{ transitionTimingFunction: SPRING }}
            className={`hidden md:flex items-center font-mono text-sm transition-[gap] duration-500 ${
              compact ? "gap-4" : "gap-7"
            }`}
          >
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  className={`relative py-1 transition-colors hover:text-accent-light ${
                    active === l.id ? "text-accent-light" : "text-text-dim"
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-0.5 bg-accent-light transition-all duration-300 ${
                      active === l.id ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <button
            aria-label="Toggle navigation"
            className="md:hidden flex flex-col gap-1.5 w-6 h-6 items-center justify-center shrink-0"
            onClick={() => setOpen((o) => !o)}
          >
            <span
              className={`block w-5 h-0.5 bg-text transition-transform duration-300 ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-text transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-text transition-transform duration-300 ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </nav>

        <div
          style={{ transitionTimingFunction: SPRING }}
          className={`md:hidden grid transition-[grid-template-rows] duration-500 ${
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="flex flex-col items-center gap-1 px-6 pb-5 pt-1 font-mono text-base">
              {links.map((l) => (
                <li key={l.id} className="w-full text-center">
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={`block py-2 transition-colors ${
                      active === l.id ? "text-accent-light" : "text-text-dim"
                    }`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
