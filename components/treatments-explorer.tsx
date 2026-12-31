"use client"

import { useState } from "react"

import { DigestiveDiagram, type OrganId } from "@/components/digestive-diagram"
import { useLocale } from "@/components/locale-provider"
import { cn } from "@/lib/utils"

type GroupId = OrganId | "hernia" | "others"

const GROUP_ORDER: GroupId[] = [
  "gallbladder",
  "pancreas",
  "upper",
  "small",
  "colorectal",
  "hernia",
]

/** Conditions that are not depicted in the organ schematic get their own buttons under it. */
const DIAGRAM_EXTRAS: GroupId[] = ["hernia", "others"]

export function TreatmentsExplorer() {
  const { t } = useLocale()
  const [selected, setSelected] = useState<GroupId>("gallbladder")
  const group = t.treatments.groups[selected]
  const diagramSelection =
    selected === "hernia" || selected === "others" ? null : selected

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
      <div>
        <p id="diagram-hint" className="text-pretty text-base text-muted-foreground">
          {t.treatments.diagramHint}
        </p>
        <div className="mt-4 flex justify-center">
          <DigestiveDiagram
            selected={diagramSelection}
            onSelect={(id) => setSelected(id)}
            labels={t.treatments}
          />
        </div>
        <div
          role="group"
          aria-label={t.treatments.diagramMoreLabel}
          className="mt-4 flex flex-wrap items-center justify-center gap-2"
        >
          {DIAGRAM_EXTRAS.map((id) => {
            const active = selected === id
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                aria-controls="treatments-detail"
                onClick={() => setSelected(id)}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-medium transition-colors",
                  active
                    ? "border-teal bg-teal text-background"
                    : "border-border bg-background text-foreground hover:border-teal/60 hover:bg-surface",
                )}
              >
                {t.treatments.groups[id].name}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div>
          <h3 id="treatments-list-label" className="sr-only">
            {t.treatments.listLabel}
          </h3>
          <ul
            aria-labelledby="treatments-list-label"
            className="grid auto-rows-fr grid-cols-2 gap-2 sm:grid-cols-3"
          >
            {GROUP_ORDER.map((id) => {
              const active = selected === id
              return (
                <li key={id} className="h-full">
                  <button
                    type="button"
                    aria-pressed={active}
                    aria-controls="treatments-detail"
                    onClick={() => setSelected(id)}
                    className={cn(
                      "flex h-full min-h-14 w-full items-center rounded-lg border px-4 py-3 text-left text-base font-medium leading-snug transition-colors",
                      active
                        ? "border-teal bg-teal text-background"
                        : "border-border bg-background text-foreground hover:border-teal/60 hover:bg-surface",
                    )}
                  >
                    {t.treatments.groups[id].name}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <div
          id="treatments-detail"
          aria-live="polite"
          aria-atomic="true"
          className="rounded-lg border border-border bg-surface p-5 md:p-6"
        >
          <h3 className="font-serif text-2xl text-foreground">{group.name}</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <h4 className="font-sans text-base font-semibold text-teal">
                {t.treatments.conditionsLabel}
              </h4>
              <ul className="mt-2 flex flex-col gap-1.5">
                {group.conditions.map((condition) => (
                  <li key={condition} className="text-base text-foreground">
                    {condition}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-sans text-base font-semibold text-teal">
                {t.treatments.surgeriesLabel}
              </h4>
              <ul className="mt-2 flex flex-col gap-1.5">
                {group.surgeries.map((surgery) => (
                  <li key={surgery} className="text-base text-foreground">
                    {surgery}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
