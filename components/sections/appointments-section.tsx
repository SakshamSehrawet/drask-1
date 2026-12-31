import { CalendarPlus, MapPin, Phone } from "lucide-react"

import { LazyMap } from "@/components/lazy-map"
import { Button } from "@/components/ui/button"
import { hospital } from "@/lib/content"
import { bookLinkProps, externalLinkProps } from "@/lib/contact-props"
import type { PublicContact } from "@/lib/site-config"
import type { Dictionary } from "@/lib/translations"

export function AppointmentsSection({
  t,
  contact,
}: {
  t: Dictionary
  contact: PublicContact
}) {
  const bookProps = bookLinkProps(contact)

  return (
    <section id="appointments" className="scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          {t.appointments.heading}
        </h2>
        <p className="mt-3 max-w-2xl text-pretty text-lg text-muted-foreground">
          {t.appointments.intro}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="font-serif text-2xl text-foreground">{hospital.name}</h3>
              <p className="mt-4 text-base text-muted-foreground">
                {t.appointments.addressLabel}
              </p>
              <address className="mt-0.5 text-lg not-italic text-foreground">
                {contact.address ?? hospital.city}
              </address>
              {contact.phone ? (
                <p className="mt-3">
                  <a
                    href={contact.phone.href}
                    className="rounded-md text-lg font-semibold text-teal underline-offset-4 hover:underline"
                  >
                    {contact.phone.display}
                  </a>
                </p>
              ) : null}
              {contact.email ? (
                <p className="mt-1">
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all rounded-md text-base text-teal underline-offset-4 hover:underline"
                  >
                    {contact.email}
                  </a>
                </p>
              ) : null}
            </div>

            <div>
              <h3 className="font-serif text-2xl text-foreground">
                {t.appointments.hoursHeading}
              </h3>
              <dl className="mt-4 divide-y divide-border border-y border-border">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
                  <dt className="text-base text-foreground">{t.appointments.weekdays}</dt>
                  <dd className="text-base font-semibold text-foreground">
                    {t.appointments.weekdayHours}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3">
                  <dt className="text-base text-foreground">{t.appointments.sunday}</dt>
                  <dd className="text-base font-semibold text-teal">
                    {t.appointments.sundayHours}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
                    {t.actions.call}
                  </a>
                </Button>
              ) : null}
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <a {...externalLinkProps(hospital.directionsUrl)}>
                  <MapPin aria-hidden="true" />
                  {t.actions.directions}
                  <span className="sr-only"> {t.appointments.directionsNote}</span>
                </a>
              </Button>
            </div>
          </div>

          <LazyMap
            src={hospital.mapEmbedUrl}
            title={t.appointments.mapTitle}
            loadingLabel={t.appointments.mapLoading}
          />
        </div>
      </div>
    </section>
  )
}
