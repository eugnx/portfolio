import Image from "next/image";

export default function Avatar() {
  return (
    <div className="relative mx-auto w-full max-w-[440px]">
      <div className="relative isolate aspect-square overflow-hidden rounded-[2rem] border border-accent-light/20 bg-bg-card">
        <div aria-hidden className="absolute inset-0 -z-10 avatar-background" />
        <Image src="/avatar.png" alt="Stylised 3D avatar of Eugene wearing glasses" fill sizes="(max-width: 520px) 85vw, 440px" className="object-contain p-3" />
      </div>
    </div>
  );
}
