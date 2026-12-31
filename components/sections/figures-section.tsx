import type { PublicContact } from "@/lib/site-config"
import type { Dictionary } from "@/lib/translations"

export function FiguresSection({ t, contact }: { t: Dictionary; contact: PublicContact }) {
  const figures = [
    ...(contact.experience
      ? [{ value: contact.experience, label: t.figures.experienceLabel }]
      : []),
    { value: t.figures.surgeries, label: t.figures.surgeriesLabel },
    { value: t.figures.publications, label: t.figures.publicationsLabel },
  ]

  return (
    <section aria-label={t.figures.label} className="border-b border-border bg-background">
      <div className="mx-auto max-w-6xl px-5 py-4 md:px-8 md:py-5">
        <dl className="grid grid-flow-col auto-cols-fr gap-4 sm:gap-0 sm:divide-x sm:divide-border">
          {figures.map((figure) => (
            <div
              key={figure.label}
              className="flex flex-col-reverse gap-0.5 sm:px-6 sm:first:pl-0 sm:last:pr-0"
            >
              <dt className="text-sm leading-snug text-muted-foreground md:text-base">
                {figure.label}
              </dt>
              <dd className="font-serif text-2xl leading-tight text-teal md:text-4xl">
                {figure.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
