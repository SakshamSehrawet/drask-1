"use client"

import { CalendarPlus, MessageCircle, Phone } from "lucide-react"

import { useLocale } from "@/components/locale-provider"
import { Button } from "@/components/ui/button"
import { bookLinkProps, externalLinkProps } from "@/lib/contact-props"
import type { PublicContact } from "@/lib/site-config"

export function MobileActionBar({ contact }: { contact: PublicContact }) {
  const { t } = useLocale()
  const bookProps = bookLinkProps(contact)

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-stretch gap-2 px-3 py-2">
        {contact.phone ? (
          <Button asChild variant="accent" className="h-14 flex-1 flex-col gap-0.5 px-2 py-1 text-sm">
            <a href={contact.phone.href}>
              <Phone aria-hidden="true" className="size-5" />
              {t.actions.call}
            </a>
          </Button>
        ) : null}
        {contact.whatsapp ? (
          <Button
            asChild
            variant="outline"
            className="h-14 flex-1 flex-col gap-0.5 border-border px-2 py-1 text-sm text-foreground"
          >
            <a {...externalLinkProps(contact.whatsapp.href)}>
              <MessageCircle aria-hidden="true" className="size-5" />
              {t.actions.whatsapp}
              <span className="sr-only">{t.actions.opensInNewTab}</span>
            </a>
          </Button>
        ) : null}
        <Button asChild variant="accent" className="h-14 flex-1 flex-col gap-0.5 px-2 py-1 text-sm">
          <a {...bookProps}>
            <CalendarPlus aria-hidden="true" className="size-5" />
            {t.actions.book}
            {contact.bookIsExternal ? (
              <span className="sr-only">{t.actions.opensInNewTab}</span>
            ) : null}
          </a>
        </Button>
      </div>
    </div>
  )
}
