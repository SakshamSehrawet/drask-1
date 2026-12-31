import type { PublicContact } from "@/lib/site-config"

type AnchorProps = {
  href: string
  target?: string
  rel?: string
}

/** Book buttons go to the booking page (new tab), else the phone number, else the contact form. */
export function bookLinkProps(contact: PublicContact): AnchorProps {
  return contact.bookIsExternal
    ? { href: contact.bookHref, target: "_blank", rel: "noopener noreferrer" }
    : { href: contact.bookHref }
}

/** External links (WhatsApp, Maps) open in a new tab. */
export function externalLinkProps(href: string): AnchorProps {
  return { href, target: "_blank", rel: "noopener noreferrer" }
}
