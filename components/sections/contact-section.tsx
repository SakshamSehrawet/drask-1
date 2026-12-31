import { ContactForm } from "@/components/contact-form"
import { hospital } from "@/lib/content"
import { externalLinkProps } from "@/lib/contact-props"
import type { PublicContact } from "@/lib/site-config"
import type { Dictionary } from "@/lib/translations"

export function ContactSection({
  t,
  contact,
}: {
  t: Dictionary
  contact: PublicContact
}) {
  return (
    <section id="contact" className="scroll-mt-24 bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          {t.contact.heading}
        </h2>
        <p className="mt-3 max-w-2xl text-pretty text-lg text-muted-foreground">
          {t.contact.intro}
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <h3 className="font-serif text-2xl text-foreground">{t.contact.detailsHeading}</h3>
            <dl className="mt-5 flex flex-col gap-5">
              {contact.phone ? (
                <div>
                  <dt className="text-base text-muted-foreground">{t.actions.callNow}</dt>
                  <dd className="mt-0.5">
                    <a
                      href={contact.phone.href}
                      className="rounded-md text-lg font-semibold text-teal underline-offset-4 hover:underline"
                    >
                      {contact.phone.display}
                    </a>
                  </dd>
                </div>
              ) : null}
              {contact.whatsapp ? (
                <div>
                  <dt className="text-base text-muted-foreground">{t.actions.whatsapp}</dt>
                  <dd className="mt-0.5">
                    <a
                      {...externalLinkProps(contact.whatsapp.href)}
                      className="rounded-md text-lg font-semibold text-teal underline-offset-4 hover:underline"
                    >
                      {contact.whatsapp.display}
                      <span className="sr-only"> {t.actions.opensInNewTab}</span>
                    </a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-base text-muted-foreground">
                  {t.appointments.hoursHeading}
                </dt>
                <dd className="mt-0.5 flex flex-col gap-0.5 text-base text-foreground">
                  <p>
                    {t.appointments.weekdays}:{" "}
                    <span className="font-semibold">{t.appointments.weekdayHours}</span>
                  </p>
                  <p>
                    {t.appointments.sunday}:{" "}
                    <span className="font-semibold text-teal">
                      {t.appointments.sundayHours}
                    </span>
                  </p>
                </dd>
              </div>
              {contact.email ? (
                <div>
                  <dt className="text-base text-muted-foreground">{t.contact.form.email}</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${contact.email}`}
                      className="break-all rounded-md text-lg font-semibold text-teal underline-offset-4 hover:underline"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-base text-muted-foreground">{t.appointments.addressLabel}</dt>
                <dd className="mt-0.5">
                  <address className="text-base not-italic text-foreground">
                    {hospital.name}
                    <br />
                    {contact.address ?? hospital.city}
                  </address>
                </dd>
              </div>
            </dl>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  )
}
