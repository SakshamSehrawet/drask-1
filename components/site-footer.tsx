import { ArrowUp } from "lucide-react"

import { hospital } from "@/lib/content"
import { externalLinkProps } from "@/lib/contact-props"
import type { PublicContact } from "@/lib/site-config"
import type { Dictionary } from "@/lib/translations"

export function SiteFooter({ t, contact }: { t: Dictionary; contact: PublicContact }) {
  const year = new Date().getFullYear()
  const links = [
    { href: "#treatments", label: t.nav.treatments },
    { href: "#about", label: t.nav.about },
    { href: "#appointments", label: t.nav.appointments },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#publications", label: t.nav.publications },
    { href: "#contact", label: t.nav.contact },
  ]

  return (
    <footer className="on-teal bg-teal pb-28 text-background md:pb-0">
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.7fr_1fr]">
          <div>
            <p className="font-serif text-2xl font-semibold text-background">{t.hero.name}</p>
            <p className="mt-1 text-base text-surface">{t.hero.qualification}</p>
            <p className="mt-4 max-w-sm text-pretty text-base text-surface">
              {t.footer.disclaimer}
            </p>
            <p className="mt-3 max-w-sm text-pretty text-base text-surface">
              {t.footer.emergency}
              {contact.phone ? ` ${contact.phone.display}.` : "."}
            </p>
          </div>

          <nav aria-label={t.footer.explore}>
            <h2 className="font-serif text-lg font-semibold text-background">
              {t.footer.explore}
            </h2>
            <ul className="mt-3 flex flex-col gap-2">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-md text-base text-surface underline-offset-4 hover:text-background hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-serif text-lg font-semibold text-background">
              {t.footer.contactHeading}
            </h2>
            <ul className="mt-3 flex flex-col gap-2 text-base text-surface">
              {contact.phone ? (
                <li>
                  <a
                    href={contact.phone.href}
                    className="rounded-md font-semibold text-background underline-offset-4 hover:underline"
                  >
                    {contact.phone.display}
                  </a>
                </li>
              ) : null}
              {contact.whatsapp ? (
                <li>
                  <a
                    {...externalLinkProps(contact.whatsapp.href)}
                    className="rounded-md underline-offset-4 hover:text-background hover:underline"
                  >
                    {t.actions.whatsapp}
                    <span className="sr-only"> {t.actions.opensInNewTab}</span>
                  </a>
                </li>
              ) : null}
              {contact.email ? (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all rounded-md underline-offset-4 hover:text-background hover:underline"
                  >
                    {contact.email}
                  </a>
                </li>
              ) : null}
              <li>
                {hospital.name}
                <br />
                {contact.address ?? hospital.city}
              </li>
            </ul>

            <h2 className="mt-6 font-serif text-lg font-semibold text-background">
              {t.footer.hoursHeading}
            </h2>
            <p className="mt-2 text-base text-surface">
              {t.appointments.weekdays}: {t.appointments.weekdayHours}
              <br />
              {t.appointments.sunday}: {t.appointments.sundayHours}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-background/25 pt-6 text-sm text-surface sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {t.footer.rights}
          </p>
          <a
            href="#top"
            className="inline-flex w-fit items-center gap-1.5 rounded-md font-semibold text-surface underline-offset-4 hover:text-background hover:underline"
          >
            <ArrowUp aria-hidden="true" className="size-4" />
            {t.actions.backToTop}
          </a>
        </div>
      </div>
    </footer>
  )
}
