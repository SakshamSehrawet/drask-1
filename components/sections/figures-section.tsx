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
      <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">
        <dl className="flex flex-col gap-6 sm:flex-row sm:gap-0 sm:divide-x sm:divide-border">
          {figures.map((figure) => (
            <div
              key={figure.label}
              className="flex flex-col-reverse gap-1 sm:flex-1 sm:px-8 sm:first:pl-0 sm:last:pr-0"
            >
              <dt className="text-base text-muted-foreground">{figure.label}</dt>
              <dd className="font-serif text-3xl leading-tight text-teal md:text-4xl">
                {figure.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
