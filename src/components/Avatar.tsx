import Image from "next/image";

export default function Avatar() {
  return (
    <Image
      src="/avatar-portrait.png"
      alt="Stylised full-body 3D avatar of Eugene wearing glasses"
      width={1024}
      height={1536}
      sizes="(max-width: 639px) 260px, (max-width: 1023px) 340px, 365px"
      className="mx-auto h-auto w-full max-w-[260px] object-contain sm:max-w-[340px] lg:max-w-[365px]"
    />
  );
}
