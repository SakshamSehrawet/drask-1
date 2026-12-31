"use client"

import { useState } from "react"
import { CalendarPlus, Menu, MessageCircle, Phone } from "lucide-react"

import { LanguageToggle } from "@/components/language-toggle"
import { useLocale } from "@/components/locale-provider"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { bookLinkProps, externalLinkProps } from "@/lib/contact-props"
import type { PublicContact } from "@/lib/site-config"

export function SiteHeader({ contact }: { contact: PublicContact }) {
  const { t } = useLocale()
  const [menuOpen, setMenuOpen] = useState(false)
  const bookProps = bookLinkProps(contact)

  const links = [
    { href: "#treatments", label: t.nav.treatments },
    { href: "#about", label: t.nav.about },
    { href: "#appointments", label: t.nav.appointments },
    { href: "#gallery", label: t.nav.gallery },
    { href: "#publications", label: t.nav.publications },
    { href: "#contact", label: t.nav.contact },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 md:h-20 md:px-8">
        <a href="#top" className="flex min-w-0 flex-col justify-center rounded-md py-1">
          <span className="font-serif text-base font-semibold leading-snug text-foreground md:whitespace-nowrap md:text-lg">
            {t.hero.name}
          </span>
          <span className="hidden text-sm leading-tight text-muted-foreground sm:block md:whitespace-nowrap">
            {t.header.subtitle}
          </span>
        </a>

        <nav aria-label={t.nav.primary} className="hidden shrink-0 items-center gap-0.5 xl:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-md px-2.5 py-2 text-sm font-medium text-foreground/85 transition-colors hover:bg-surface hover:text-teal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />

          <div className="hidden items-center gap-2 md:flex">
            {contact.phone ? (
              <Button asChild variant="accent" size="sm">
                <a href={contact.phone.href}>
                  <Phone aria-hidden="true" />
                  {t.actions.call}
                </a>
              </Button>
            ) : null}
            <Button asChild variant="accent" size="sm">
              <a {...bookProps}>
                <CalendarPlus aria-hidden="true" />
                {t.actions.book}
                {contact.bookIsExternal ? (
                  <span className="sr-only">{t.actions.opensInNewTab}</span>
                ) : null}
              </a>
            </Button>
          </div>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="xl:hidden"
                aria-label={t.nav.openMenu}
              >
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              closeLabel={t.nav.closeMenu}
              className="w-[88%] max-w-sm gap-0 p-0"
            >
              <div className="flex h-16 items-center border-b border-border px-6 pr-14">
                <SheetTitle className="font-serif text-xl">{t.nav.menuTitle}</SheetTitle>
                <SheetDescription className="sr-only">{t.header.subtitle}</SheetDescription>
              </div>

              <div className="flex flex-1 flex-col overflow-y-auto px-6 py-4">
                <nav aria-label={t.nav.primary} className="flex flex-col">
                  {links.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <a
                        href={link.href}
                        className="rounded-md border-b border-border py-3.5 font-serif text-xl text-foreground transition-colors hover:text-teal"
                      >
                        {link.label}
                      </a>
                    </SheetClose>
                  ))}
                </nav>

                <div className="mt-6 flex flex-col gap-3 pb-6">
                  {contact.phone ? (
                    <Button asChild variant="accent" size="lg">
                      <a href={contact.phone.href}>
                        <Phone aria-hidden="true" />
                        {t.actions.call} · {contact.phone.display}
                      </a>
                    </Button>
                  ) : null}
                  {contact.whatsapp ? (
                    <Button asChild variant="outline" size="lg">
                      <a {...externalLinkProps(contact.whatsapp.href)}>
                        <MessageCircle aria-hidden="true" />
                        {t.actions.whatsapp}
                        <span className="sr-only">{t.actions.opensInNewTab}</span>
                      </a>
                    </Button>
                  ) : null}
                  <Button asChild variant="accent" size="lg">
                    <a {...bookProps}>
                      <CalendarPlus aria-hidden="true" />
                      {t.actions.bookAppointment}
                      {contact.bookIsExternal ? (
                        <span className="sr-only">{t.actions.opensInNewTab}</span>
                      ) : null}
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
