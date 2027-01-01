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
      <div className="mx-auto max-w-6xl px-5 pt-10 pb-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-[-0.04em] text-foreground md:text-4xl">
            {t.contact.heading}
          </h2>
          <p className="mt-2 text-pretty text-base text-muted-foreground md:mt-3 md:text-lg">
            {t.contact.intro}
          </p>
        </div>

        <div className="mt-8 grid gap-10 md:mt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div className="order-2 lg:order-1">
            <h3 className="text-2xl font-bold tracking-tight text-foreground">
              {t.contact.detailsHeading}
            </h3>
            <dl className="mt-4 flex flex-col gap-4 md:mt-5 md:gap-5">
              {contact.phone ? (
                <div>
                  <dt className="text-base text-muted-foreground">{t.actions.callNow}</dt>
                  <dd className="mt-0.5">
                    <a
                      href={contact.phone.href}
                      className="inline-flex min-h-11 items-center rounded-full text-lg font-semibold text-primary underline-offset-4 hover:underline"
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
                      className="inline-flex min-h-11 items-center rounded-full text-lg font-semibold text-primary underline-offset-4 hover:underline"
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
                    <span className="font-semibold text-primary">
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
                      className="inline-flex min-h-11 items-center break-all rounded-full text-lg font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
              ) : null}
              <div>
                <dt className="text-base text-muted-foreground">{t.contact.hospitalLabel}</dt>
                <dd className="mt-1 flex flex-col gap-1 text-base text-foreground">
                  <p className="font-semibold">{hospital.name}</p>
                  <address className="not-italic">{hospital.address}</address>
                  <div className="mt-1 flex flex-col">
                    {hospital.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="inline-flex min-h-11 w-fit items-center rounded-full font-semibold text-primary underline-offset-4 hover:underline"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                  {hospital.email ? (
                    <a
                      href={`mailto:${hospital.email}`}
                      className="w-fit break-all rounded-full font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      {hospital.email}
                    </a>
                  ) : null}
                </dd>
              </div>
            </dl>
          </div>

          <div className="order-1 lg:order-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
