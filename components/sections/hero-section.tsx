import Image from "next/image"
import { CalendarPlus, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { bookLinkProps } from "@/lib/contact-props"
import { profilePhoto } from "@/lib/content"
import type { PublicContact } from "@/lib/site-config"
import type { Dictionary } from "@/lib/translations"

export function HeroSection({ t, contact }: { t: Dictionary; contact: PublicContact }) {
  const bookProps = bookLinkProps(contact)

  return (
    <section id="top" className="on-teal bg-teal text-background">
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 md:px-8 md:pb-20 md:pt-20">
        <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-14">
          <div>
            <h1 className="text-balance font-serif text-4xl leading-[1.08] text-background sm:text-5xl md:text-6xl">
              {t.hero.headline}
            </h1>

            <p className="mt-6 font-serif text-2xl font-semibold text-background">
              {t.hero.name}
            </p>
            <p className="mt-1 text-lg text-surface">{t.hero.qualification}</p>
            <p className="mt-3 max-w-md text-pretty text-lg text-surface">
              {t.hero.support}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild variant="accent" size="lg" className="w-full sm:w-auto">
                <a {...bookProps}>
                  <CalendarPlus aria-hidden="true" />
                  {t.actions.bookAppointment}
                  {contact.bookIsExternal ? (
                    <span className="sr-only">{t.actions.opensInNewTab}</span>
                  ) : null}
                </a>
              </Button>
              {contact.phone ? (
                <Button asChild variant="accent" size="lg" className="w-full sm:w-auto">
                  <a href={contact.phone.href}>
                    <Phone aria-hidden="true" />
                    {t.actions.call} {contact.phone.display}
                  </a>
                </Button>
              ) : null}
            </div>

            <p className="mt-6 text-base text-surface">{t.hero.meta}</p>
          </div>

          <div className="mx-auto w-full max-w-[360px] md:order-2 md:max-w-none">
            <Image
              src={profilePhoto.src}
              alt={t.hero.portraitAlt}
              width={profilePhoto.width}
              height={profilePhoto.height}
              priority
              sizes="(min-width: 768px) 460px, 90vw"
              className="h-auto w-full rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
