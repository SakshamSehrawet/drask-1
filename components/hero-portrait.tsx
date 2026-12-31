import Image from "next/image"

import { profileCutout } from "@/lib/content"
import { portraitBlobPath } from "@/lib/portrait-blob"

export function HeroPortrait({ alt }: { alt: string }) {
  return (
    <div className="relative mx-auto aspect-[569/600] w-full max-w-[260px] sm:max-w-[310px] md:max-w-[420px]">
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 569 600"
        className="absolute inset-0 size-full"
      >
        <path d={portraitBlobPath} className="fill-navy" />
      </svg>

      <Image
        src={profileCutout.src}
        alt={alt}
        width={profileCutout.width}
        height={profileCutout.height}
        priority
        sizes="(min-width: 768px) 420px, (min-width: 640px) 310px, 260px"
        className="relative size-full object-contain object-bottom"
      />
    </div>
  )
}
