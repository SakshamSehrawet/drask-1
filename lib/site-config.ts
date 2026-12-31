export type PhoneLink = { display: string; href: string }

export type PublicContact = {
  phone: PhoneLink | null
  whatsapp: PhoneLink | null
  email: string | null
  bookingUrl: string | null
  experience: string | null
  address: string | null
  /** Where Book buttons point: booking URL, else phone number, else the contact form. */
  bookHref: string
  bookIsExternal: boolean
}

function raw(key: string): string {
  return (process.env[key] ?? "").trim()
}

/**
 * Some env values still carry an unresolved note in square brackets, e.g. "[confirm number]".
 * A value that is only a bracketed note is blank; a trailing note is removed before validating.
 */
export function cleanEnvValue(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) return ""
  if (/^\[[^\]]*\]$/.test(trimmed)) return ""
  return trimmed.replace(/\s*\[[^\]]*\]\s*$/, "").trim()
}

function toPhoneLink(value: string, kind: "tel" | "whatsapp"): PhoneLink | null {
  if (!value || !/^[+\d\s()-]+$/.test(value)) return null
  const digits = value.replace(/\D/g, "")
  if (digits.length < 10 || digits.length > 13) return null
  const national = digits.length === 10 ? `91${digits}` : digits
  return {
    display: value,
    href: kind === "tel" ? `tel:+${national}` : `https://wa.me/${national}`,
  }
}

function toEmail(value: string): string | null {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? value : null
}

function toHttpsUrl(value: string): string | null {
  return /^https:\/\/[^\s]+$/.test(value) ? value : null
}

function toExperience(value: string): string | null {
  // Without a digit we cannot tell a real figure from leftover placeholder text.
  return /\d/.test(value) && value.length <= 40 ? value : null
}

function toAddress(value: string): string | null {
  return value.length >= 8 && !value.includes("[") ? value : null
}

const phoneRaw = cleanEnvValue(raw("PHONE"))
const whatsappRaw = cleanEnvValue(raw("WHATSAPP"))
const phone = toPhoneLink(phoneRaw, "tel")
// WHATSAPP can still be an unconfirmed placeholder; fall back to the clinic phone number.
const whatsapp = toPhoneLink(whatsappRaw, "whatsapp") ?? toPhoneLink(phoneRaw, "whatsapp")
const email = toEmail(cleanEnvValue(raw("EMAIL")))
const bookingUrl = toHttpsUrl(cleanEnvValue(raw("BOOKING_URL")))
const experience = toExperience(cleanEnvValue(raw("EXPERIENCE")))
const address = toAddress(cleanEnvValue(raw("ADDRESS")))

export const contact: PublicContact = {
  phone,
  whatsapp,
  email,
  bookingUrl,
  experience,
  address,
  bookHref: bookingUrl ?? phone?.href ?? "#contact",
  bookIsExternal: Boolean(bookingUrl),
}

const mailDomain = cleanEnvValue(raw("RESEND_EMAIL_DOMAIN"))

export const mailConfig = {
  apiKey: (process.env.RESEND_API_KEY ?? "").trim(),
  from:
    mailDomain && mailDomain.includes(".")
      ? `Dr. Anoop Singh Khod Website <website@${mailDomain}>`
      : "Dr. Anoop Singh Khod Website <onboarding@resend.dev>",
  /** Inbox that receives website enquiries. */
  to: email,
}

export const siteOrigin =
  cleanEnvValue(raw("NEXT_PUBLIC_SITE_URL")) ||
  (mailDomain && mailDomain.includes(".") ? `https://${mailDomain}` : "http://localhost:3000")
