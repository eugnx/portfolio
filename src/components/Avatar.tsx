"use client";

import Image from "next/image";
import { useState } from "react";

export default function Avatar() {
  const [waving, setWaving] = useState(false);
  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      <div className="relative isolate aspect-square overflow-hidden rounded-[2rem] border border-accent-light/20 bg-bg-card">
        <div aria-hidden className="absolute inset-0 -z-10 avatar-background" />
        <Image src={waving ? "/avatar-wave.webp" : "/avatar-still.webp"} alt="Stylised 3D avatar of Eugene wearing glasses" fill sizes="(max-width: 640px) 85vw, 440px" unoptimized className="object-contain p-3" />
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
          <span className="rounded-full bg-bg/85 px-3 py-2 font-mono text-xs text-text-dim backdrop-blur">Eugene / avatar</span>
          <button type="button" aria-pressed={waving} onClick={() => setWaving(current => !current)} className="rounded-full border border-border bg-bg/90 px-3 py-2 font-mono text-xs text-accent-light hover:border-accent-light">
            {waving ? "Stop wave" : "Wave hello"} <span aria-hidden>👋</span>
          </button>
        </div>
      </div>
    </div>
  );
}
