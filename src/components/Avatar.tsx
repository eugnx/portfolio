"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import { getAvatarOffset } from "@/lib/avatar-motion.mjs";

const hoverMotionQuery = "(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)";

function resetAvatar(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty("--avatar-x");
  event.currentTarget.style.removeProperty("--avatar-y");
}

function followCursor(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType === "touch" || !window.matchMedia(hoverMotionQuery).matches) {
    resetAvatar(event);
    return;
  }

  const area = event.currentTarget;
  const { x, y } = getAvatarOffset(area.getBoundingClientRect(), event.clientX, event.clientY);
  area.style.setProperty("--avatar-x", `${x.toFixed(2)}px`);
  area.style.setProperty("--avatar-y", `${y.toFixed(2)}px`);
}

export default function Avatar() {
  return (
    <div
      className="avatar-hover mx-auto w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[365px]"
      onPointerMove={followCursor}
      onPointerLeave={resetAvatar}
      onPointerCancel={resetAvatar}
    >
      <Image
        src="/avatar-portrait.png"
        alt="Stylised full-body 3D avatar of Eugene wearing glasses"
        width={1024}
        height={1536}
        sizes="(max-width: 639px) 260px, (max-width: 1023px) 340px, 365px"
        className="avatar-portrait pointer-events-none block h-auto w-full select-none object-contain"
        draggable={false}
      />
    </div>
  );
}
