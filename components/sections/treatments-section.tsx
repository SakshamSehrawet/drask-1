import { Activity, Ribbon, Siren } from "lucide-react"

import { TreatmentsExplorer } from "@/components/treatments-explorer"
import type { Dictionary } from "@/lib/translations"

export function TreatmentsSection({ t }: { t: Dictionary }) {
  const cards = [
    { key: "cancer", icon: Ribbon, ...t.treatments.cards.cancer },
    { key: "laparoscopy", icon: Activity, ...t.treatments.cards.laparoscopy },
    { key: "emergency", icon: Siren, ...t.treatments.cards.emergency },
  ]

  return (
    <section id="treatments" className="scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          {t.treatments.heading}
        </h2>
        <p className="mt-3 max-w-2xl text-pretty text-lg text-muted-foreground">
          {t.treatments.intro}
        </p>

        <div className="mt-10">
          <TreatmentsExplorer />
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-3 md:gap-6">
          {cards.map((card) => (
            <li
              key={card.key}
              className="rounded-lg border border-border bg-background p-6"
            >
              <card.icon aria-hidden="true" className="size-6 text-teal" />
              <h3 className="mt-4 font-serif text-xl text-foreground">{card.title}</h3>
              <p className="mt-2 text-pretty text-base text-muted-foreground">{card.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
