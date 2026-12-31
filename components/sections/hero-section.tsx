import Image from "next/image"
import { Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { profilePhoto } from "@/lib/content"
import type { PublicContact } from "@/lib/site-config"
import type { Dictionary } from "@/lib/translations"

export function HeroSection({ t, contact }: { t: Dictionary; contact: PublicContact }) {
  return (
    <section id="top" className="on-teal bg-teal text-background">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-6 md:px-8 md:pb-20 md:pt-20">
        <div className="grid gap-x-14 gap-y-5 md:grid-cols-[1.1fr_0.9fr] md:grid-rows-[auto_auto]">
          <div className="md:col-start-1 md:row-start-1 md:self-end">
            <h1 className="text-balance font-serif text-3xl leading-[1.1] text-background sm:text-5xl md:text-6xl">
              {t.hero.headline}
            </h1>

            <p className="mt-3 font-serif text-xl font-semibold text-background md:mt-6 md:text-2xl">
              {t.hero.name}
            </p>
            <p className="mt-0.5 text-base text-surface md:mt-1 md:text-lg">
              {t.hero.qualification}
            </p>
          </div>

          <div className="mx-auto w-full max-w-[360px] md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-none md:self-center">
            <Image
              src={profilePhoto.src}
              alt={t.hero.portraitAlt}
              width={profilePhoto.width}
              height={profilePhoto.height}
              priority
              sizes="(min-width: 768px) 460px, 90vw"
              className="h-48 w-full rounded-lg object-cover object-top sm:h-56 md:h-auto md:object-contain"
            />
          </div>

          <div className="md:col-start-1 md:row-start-2 md:self-start">
            <p className="max-w-md text-pretty text-base text-surface md:text-lg">
              {t.hero.support}
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-8">
              {contact.phone ? (
                <Button asChild variant="accent" size="lg" className="w-full sm:w-auto">
                  <a href={contact.phone.href}>
                    <Phone aria-hidden="true" />
                    {t.actions.callNow} · {contact.phone.display}
                  </a>
                </Button>
              ) : null}
            </div>

            <p className="mt-4 text-sm text-surface md:mt-6 md:text-base">{t.hero.meta}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
