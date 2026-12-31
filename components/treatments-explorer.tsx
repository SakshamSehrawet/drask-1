"use client"

import { useState, type CSSProperties } from "react"
import { X } from "lucide-react"

import {
  DigestiveDiagram,
  DIAGRAM_HEIGHT,
  DIAGRAM_WIDTH,
  LABEL_ANCHORS,
  ORGAN_ORDER,
  type LabelAnchor,
  type OrganId,
} from "@/components/digestive-diagram"
import { useLocale } from "@/components/locale-provider"
import { Drawer, DrawerClose, DrawerContent, DrawerTitle } from "@/components/ui/drawer"
import { useMediaQuery } from "@/hooks/use-media-query"
import type { Dictionary } from "@/lib/translations"
import { cn } from "@/lib/utils"

type GroupId = OrganId | "hernia"
type Group = Dictionary["treatments"]["groups"][GroupId]
type TreatmentsLabels = Dictionary["treatments"]

/**
 * Below lg the diagram fills the screen on its own, so the explanation opens in a bottom
 * sheet over it instead of sitting further down the page.
 */
const COMPACT_QUERY = "(max-width: 1023px)"

/** Long labels wrap rather than spreading over the diagram; short ones stay on one line. */
const LABEL_MAX_WIDTH: Record<OrganId, string> = {
  gallbladder: "max-w-[160px]",
  pancreas: "max-w-[160px]",
  upper: "max-w-[116px]",
  small: "max-w-[140px]",
  colorectal: "max-w-[160px]",
}

/**
 * Pins the button so the edge that faces the diagram sits exactly on the leader's anchor
 * point. Text width does not move that edge, so the leader meets the button in either language.
 */
function anchorStyle({ x, y, edge }: LabelAnchor): CSSProperties {
  const left = `${(x / DIAGRAM_WIDTH) * 100}%`
  const top = `${(y / DIAGRAM_HEIGHT) * 100}%`
  const transform =
    edge === "bottom"
      ? "translate(-50%, -100%)"
      : edge === "top"
        ? "translate(-50%, 0)"
        : edge === "left"
          ? "translate(0, -50%)"
          : "translate(-100%, -50%)"
  return { left, top, transform }
}

function TreatmentDetail({
  group,
  labels,
  className,
}: {
  group: Group
  labels: TreatmentsLabels
  className?: string
}) {
  return (
    <div className={cn("grid gap-5 sm:grid-cols-2", className)}>
      <div>
        <h4 className="font-sans text-base font-semibold text-teal">
          {labels.conditionsLabel}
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
          {labels.surgeriesLabel}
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
  )
}

export function TreatmentsExplorer() {
  const { t } = useLocale()
  const [selected, setSelected] = useState<GroupId>("gallbladder")
  const [hovered, setHovered] = useState<OrganId | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const isCompact = useMediaQuery(COMPACT_QUERY)
  const group = t.treatments.groups[selected]
  const diagramSelection = selected === "hernia" ? null : selected
  const sheetVisible = isCompact && sheetOpen
  const controlsId = sheetVisible ? "treatments-sheet" : isCompact ? undefined : "treatments-detail"

  const selectGroup = (id: GroupId) => {
    setSelected(id)
    setHovered(null)
    if (isCompact) setSheetOpen(true)
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
      <div>
        <p id="diagram-hint" className="text-pretty text-base text-muted-foreground">
          {t.treatments.diagramHint}
        </p>

        <div className="mt-4 flex flex-col items-center">
          <div className="relative w-full max-w-[440px]">
            <DigestiveDiagram
              selected={diagramSelection}
              onSelect={selectGroup}
              labels={t.treatments}
              highlighted={hovered}
            />

            <div
              role="group"
              aria-label={t.treatments.listLabel}
              className="pointer-events-none absolute inset-0"
            >
              {ORGAN_ORDER.map((id) => {
                const active = selected === id
                return (
                  <button
                    key={id}
                    type="button"
                    data-group={id}
                    aria-pressed={active}
                    aria-controls={controlsId}
                    onClick={() => selectGroup(id)}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setHovered(id)
                    }}
                    onPointerLeave={() => setHovered((current) => (current === id ? null : current))}
                    onFocus={() => setHovered(id)}
                    onBlur={() => setHovered((current) => (current === id ? null : current))}
                    style={anchorStyle(LABEL_ANCHORS[id])}
                    className={cn(
                      "pointer-events-auto absolute w-max rounded-lg border px-2.5 py-1.5 text-center text-balance text-sm font-medium leading-tight shadow-sm transition-colors",
                      LABEL_MAX_WIDTH[id],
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

          {/* Hernia has no organ in the schematic, so its label sits just below it. */}
          <button
            type="button"
            aria-pressed={selected === "hernia"}
            aria-controls={controlsId}
            onClick={() => selectGroup("hernia")}
            className={cn(
              "mt-3 inline-flex items-center justify-center rounded-lg border px-4 py-1.5 text-sm font-medium leading-tight shadow-sm transition-colors",
              selected === "hernia"
                ? "border-teal bg-teal text-background"
                : "border-border bg-background text-foreground hover:border-teal/60 hover:bg-surface",
            )}
          >
            {t.treatments.groups.hernia.name}
          </button>
        </div>
      </div>

      <div id="treatments-detail" aria-live="polite" aria-atomic="true" className="hidden lg:block">
        <div className="sticky top-28 rounded-lg border border-border bg-surface p-5 md:p-6">
          <h3 className="font-serif text-2xl text-foreground">{group.name}</h3>
          <TreatmentDetail group={group} labels={t.treatments} className="mt-4 gap-4" />
        </div>
      </div>

      <Drawer open={sheetVisible} onOpenChange={setSheetOpen}>
        <DrawerContent
          id="treatments-sheet"
          aria-describedby={undefined}
          className="max-h-[85dvh] overflow-y-auto rounded-t-2xl border-t border-border bg-surface px-5 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]"
        >
          <div className="flex items-start justify-between gap-3 pt-1">
            <DrawerTitle className="pt-1 font-serif text-2xl leading-snug text-foreground">
              {group.name}
            </DrawerTitle>
            <DrawerClose asChild>
              <button
                type="button"
                aria-label={t.treatments.closeSheet}
                className="-mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </DrawerClose>
          </div>
          <TreatmentDetail group={group} labels={t.treatments} className="mt-3" />
        </DrawerContent>
      </Drawer>
    </div>
  )
}
