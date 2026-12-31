import Image from "next/image"

import { profilePhoto } from "@/lib/content"

export function HeroPortrait({ alt }: { alt: string }) {
  return (
    <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-2xl border border-background/20 sm:max-w-[340px] md:max-w-[420px]">
      <Image
        src={profilePhoto.src}
        alt={alt}
        width={profilePhoto.width}
        height={profilePhoto.height}
        priority
        sizes="(min-width: 768px) 420px, (min-width: 640px) 340px, 280px"
        className="h-auto w-full"
      />
    </div>
  )
}
