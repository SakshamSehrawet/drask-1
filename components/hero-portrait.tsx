import Image from "next/image"

import { profileCutout } from "@/lib/content"

export function HeroPortrait({ alt }: { alt: string }) {
  return (
    <div className="relative mx-auto aspect-[560/690] w-full max-w-[250px] sm:max-w-[300px] md:max-w-[420px]">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 aspect-square w-full rounded-full bg-teal-light"
      />

      <Image
        src={profileCutout.src}
        alt={alt}
        width={profileCutout.width}
        height={profileCutout.height}
        priority
        sizes="(min-width: 768px) 420px, (min-width: 640px) 300px, 250px"
        className="hero-portrait-person relative h-full w-full object-contain object-bottom"
      />

      <div aria-hidden="true" className="hero-portrait-rim pointer-events-none absolute inset-0" />
    </div>
  )
}
