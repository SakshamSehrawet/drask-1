import Image from "next/image"

import { profileCutout } from "@/lib/content"

export function HeroPortrait({ alt }: { alt: string }) {
  return (
    <div className="relative mx-auto aspect-[560/690] w-full max-w-[250px] sm:max-w-[300px] md:max-w-[420px]">
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[-8%] right-0 top-[26%] rounded-t-full bg-[linear-gradient(168deg,var(--color-clay-light)_0%,var(--color-clay)_40%,var(--color-clay-deep)_100%)]"
      />

      <div aria-hidden="true" className="hero-portrait-dots absolute bottom-[6%] left-[-17%] h-[26%] w-[40%]" />

      <div
        aria-hidden="true"
        className="absolute left-[-11%] top-[49%] aspect-square w-[9%] rounded-full bg-[radial-gradient(circle_at_32%_28%,var(--color-sand)_0%,var(--color-accent)_58%,var(--color-accent-hover)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute right-[3%] top-[37%] aspect-square w-[4%] rounded-full bg-sand/90"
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
    </div>
  )
}
