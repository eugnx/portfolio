"use client";

import { useEffect, useRef } from "react";

/** Progressive enhancement: all content is visible before JS and without motion. */
export default function ScrollEffects() {
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("reveal-entered");
            observer?.unobserve(entry.target);
          });
        }, { threshold: 0.05, rootMargin: "0px 0px 4% 0px" })
      : null;
    document.querySelectorAll("[data-reveal]").forEach(el => observer?.observe(el));

    let frame = 0;
    function updateProgress() {
      frame = 0;
      const root = document.documentElement;
      const scrollable = root.scrollHeight - root.clientHeight;
      const fraction = scrollable > 0 ? Math.max(0, Math.min(1, window.scrollY / scrollable)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${fraction})`;
    }
    function scheduleProgress() {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    }
    updateProgress();
    window.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", scheduleProgress);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", scheduleProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={progress} aria-hidden="true" className="scroll-progress" />;
}
