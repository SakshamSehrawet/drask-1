import Image from "next/image"

import { galleryPhotos } from "@/lib/content"
import type { Dictionary } from "@/lib/translations"

export function GallerySection({ t }: { t: Dictionary }) {
  return (
    <section id="gallery" className="scroll-mt-24 bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          {t.gallery.heading}
        </h2>
        <p className="mt-3 max-w-2xl text-pretty text-lg text-muted-foreground">
          {t.gallery.intro}
        </p>

        <ul className="mt-10 grid grid-cols-1 gap-x-3 gap-y-6 min-[400px]:grid-cols-2 sm:gap-x-6 sm:gap-y-9 lg:grid-cols-3">
          {galleryPhotos.map((photo) => {
            const caption = t.gallery.captions[photo.key]
            return (
              <li key={photo.key}>
                <figure>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-border">
                    <Image
                      src={photo.src}
                      alt={caption}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 400px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-pretty text-sm text-foreground sm:mt-3 sm:text-base">
                    {caption}
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
