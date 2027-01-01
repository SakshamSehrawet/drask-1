"use client"

import { useEffect, useMemo, useState, type ReactNode } from "react"
import { CalendarCheck, Check, ChevronLeft, ChevronRight, Search, Star, X } from "lucide-react"

import { GastroDiagramCanvas } from "@/components/gastro-diagram-canvas"
import { useLocale } from "@/components/locale-provider"
import { Button } from "@/components/ui/button"
import { Drawer, DrawerClose, DrawerContent, DrawerTitle } from "@/components/ui/drawer"
import {
  ORGAN_ACCENTS,
  organHasCancer,
  type GastroContent,
  type OrganContent,
  type OrganId,
  type OtherService,
} from "@/data/gastro-services"
import { useMediaQuery } from "@/hooks/use-media-query"
import type { Dictionary, Locale } from "@/lib/translations"
import { cn } from "@/lib/utils"

/**
 * Below lg the illustration is tall enough to fill the screen, so the explanation opens in a
 * bottom sheet over it instead of sitting further down the page.
 */
const COMPACT_QUERY = "(max-width: 1023px)"

const DETAIL_ID = "treatments-detail"
const SHEET_ID = "treatments-sheet"
const OTHER_ID = "other-procedures"

type Labels = Dictionary["treatments"]

function searchableText(organ: OrganContent): string {
  return [
    organ.name.en,
    organ.name.hi,
    organ.summary.en,
    organ.summary.hi,
    ...organ.searchTerms,
    ...organ.conditions.flatMap((item) => [item.label.en, item.label.hi]),
    ...organ.procedures.flatMap((item) => [item.label.en, item.label.hi]),
  ]
    .join(" ")
    .toLowerCase()
}

function serviceText(service: OtherService): string {
  return [
    service.title.en,
    service.title.hi,
    service.summary.en,
    service.summary.hi,
    ...service.searchTerms,
  ]
    .join(" ")
    .toLowerCase()
}

function CancerBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/35 bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
      <Star aria-hidden="true" className="size-3" fill="currentColor" />
      {label}
    </span>
  )
}

function OrganDetail({
  organ,
  labels,
  locale,
  stepLabel,
  onPrev,
  onNext,
  className,
}: {
  organ: OrganContent
  labels: Labels
  locale: Locale
  stepLabel: string
  onPrev: () => void
  onNext: () => void
  className?: string
}) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span
          aria-hidden="true"
          className="size-3 rounded-full"
          style={{ backgroundColor: ORGAN_ACCENTS[organ.id] }}
        />
        <h3 className="font-serif text-2xl text-foreground">{organ.name[locale]}</h3>
        {organHasCancer(organ) ? <CancerBadge label={labels.cancerTag} /> : null}
      </div>

      <p className="mt-2 text-pretty text-base text-muted-foreground">{organ.summary[locale]}</p>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <h4 className="text-sm font-semibold tracking-wide text-teal uppercase">
            {labels.conditionsHeading}
          </h4>
          <ul className="mt-3 flex flex-col gap-2">
            {organ.conditions.map((item) => (
              <li
                key={item.label.en}
                className="flex items-start gap-2 text-base leading-snug text-foreground"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-teal/45"
                />
                <span>{item.label[locale]}</span>
                {item.isCancer ? <CancerStar label={labels.cancerTag} /> : null}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold tracking-wide text-teal uppercase">
            {labels.proceduresHeading}
          </h4>
          <ul className="mt-3 flex flex-col gap-2">
            {organ.procedures.map((item) => (
              <li
                key={item.label.en}
                className="flex items-start gap-2 text-base leading-snug text-foreground"
              >
                <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-teal" />
                <span>{item.label[locale]}</span>
                {item.isCancer ? <CancerStar label={labels.cancerTag} /> : null}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <Button asChild variant="outline" size="sm">
          <a href="#appointments">
            <CalendarCheck aria-hidden="true" className="size-4" />
            {labels.bookCta}
          </a>
        </Button>

        <div className="flex items-center gap-1">
          <StepButton label={labels.prevOrgan} onClick={onPrev} direction="prev" />
          <span aria-hidden="true" className="min-w-12 text-center text-sm tabular-nums text-muted-foreground">
            {stepLabel}
          </span>
          <StepButton label={labels.nextOrgan} onClick={onNext} direction="next" />
        </div>
      </div>
    </div>
  )
}

function CancerStar({ label }: { label: string }) {
  return (
    <>
      <Star aria-hidden="true" className="mt-1 size-3 shrink-0 text-accent" fill="currentColor" />
      <span className="sr-only">{label}</span>
    </>
  )
}

function StepButton({
  label,
  onClick,
  direction,
}: {
  label: string
  onClick: () => void
  direction: "prev" | "next"
}) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-teal"
    >
      <Icon aria-hidden="true" className="size-5" />
    </button>
  )
}

export function TreatmentsExplorer({
  content,
  svgMarkup,
}: {
  content: GastroContent
  svgMarkup?: string
}) {
  const { t, locale } = useLocale()
  const labels = t.treatments
  const { organs, organOrder, otherServices } = content

  const [query, setQuery] = useState("")
  const [cancerOnly, setCancerOnly] = useState(false)
  const [selectedId, setSelectedId] = useState<OrganId>(organOrder[0] ?? "liver")
  const [hoveredId, setHoveredId] = useState<OrganId | null>(null)
  const [revealDeep, setRevealDeep] = useState(true)
  const [showHernia, setShowHernia] = useState(true)
  const [sheetOpen, setSheetOpen] = useState(false)

  const isCompact = useMediaQuery(COMPACT_QUERY)
  const needle = query.trim().toLowerCase()
  const isFiltered = needle.length > 0 || cancerOnly

  const matchedOrgans = useMemo(
    () =>
      organOrder.filter((id) => {
        const organ = organs[id]
        if (!organ) return false
        if (cancerOnly && !organHasCancer(organ)) return false
        return !needle || searchableText(organ).includes(needle)
      }),
    [organOrder, organs, cancerOnly, needle],
  )

  const matchedServices = useMemo(
    () =>
      otherServices.filter((service) => {
        if (cancerOnly && !service.isCancer) return false
        return !needle || serviceText(service).includes(needle)
      }),
    [otherServices, cancerOnly, needle],
  )

  const matchedSet = useMemo(() => new Set(matchedOrgans), [matchedOrgans])

  // Typing in the search moves the selection to the first organ that still matches.
  useEffect(() => {
    if (matchedOrgans.length > 0 && !matchedSet.has(selectedId)) setSelectedId(matchedOrgans[0])
  }, [matchedOrgans, matchedSet, selectedId])

  const organ = organs[selectedId] ?? organs[organOrder[0] ?? "liver"]
  const stepList = matchedOrgans.length > 0 ? matchedOrgans : organOrder
  const stepIndex = Math.max(0, stepList.indexOf(selectedId))
  const controlsId = isCompact ? (sheetOpen ? SHEET_ID : undefined) : DETAIL_ID

  const select = (id: OrganId) => {
    setSelectedId(id)
    setHoveredId(null)
    // Choosing an organ that the current filter hides means the visitor wants to see it.
    if (isFiltered && !matchedSet.has(id)) {
      setQuery("")
      setCancerOnly(false)
    }
    if (isCompact) setSheetOpen(true)
  }

  const step = (direction: -1 | 1) => {
    const next = stepList[(stepIndex + direction + stepList.length) % stepList.length]
    setSelectedId(next)
    if (next === "hernia") setShowHernia(true)
  }

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.searchLabel}
            className="h-11 w-full rounded-lg border border-border bg-background pr-4 pl-10 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-teal"
          />
        </div>

        <div
          role="group"
          aria-label={labels.filterLabel}
          className="flex flex-wrap items-center gap-2"
        >
          <FilterPill pressed={!cancerOnly} onClick={() => setCancerOnly(false)}>
            {labels.filterAll}
          </FilterPill>
          <FilterPill pressed={cancerOnly} onClick={() => setCancerOnly((value) => !value)}>
            <Star aria-hidden="true" className="size-3.5" fill="currentColor" />
            {labels.filterCancer}
          </FilterPill>
        </div>
      </div>

      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
        <div className="rounded-lg border border-border bg-surface p-4 md:p-5 lg:sticky lg:top-24">
          <p className="text-sm text-muted-foreground">
            {hoveredId ? organs[hoveredId]?.name[locale] : labels.diagramHint}
          </p>

          <div className="mt-2">
            <GastroDiagramCanvas
              svgMarkup={svgMarkup}
              organs={organs}
              locale={locale}
              selectedId={selectedId}
              hoveredId={hoveredId}
              matchedIds={matchedSet}
              isFiltered={isFiltered}
              revealDeep={revealDeep}
              showHernia={showHernia}
              label={labels.diagramLabel}
              onSelect={select}
              onHover={setHoveredId}
            />
          </div>

          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-border/70 pt-3">
            <div className="flex flex-wrap gap-2">
              <TogglePill
                pressed={revealDeep}
                onClick={() => setRevealDeep((value) => !value)}
                label={labels.revealDeep}
              />
              <TogglePill
                pressed={showHernia}
                onClick={() => setShowHernia((value) => !value)}
                label={labels.herniaMarkers}
              />
            </div>
            <p className="inline-flex items-center gap-1.5 pr-1 text-xs text-muted-foreground">
              <Star aria-hidden="true" className="size-3 text-accent" fill="currentColor" />
              {labels.cancerLegend}
            </p>
          </div>
        </div>

        <div>
          <div
            role="group"
            aria-label={labels.listLabel}
            className="flex flex-wrap gap-2"
          >
            {organOrder.map((id) => {
              const entry = organs[id]
              if (!entry) return null
              const isSelected = selectedId === id
              const isMatched = !isFiltered || matchedSet.has(id)

              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={isSelected}
                  aria-controls={controlsId}
                  onClick={() => select(id)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") setHoveredId(id)
                  }}
                  onPointerLeave={() =>
                    setHoveredId((current) => (current === id ? null : current))
                  }
                  onFocus={() => setHoveredId(id)}
                  onBlur={() => setHoveredId((current) => (current === id ? null : current))}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition-colors",
                    isSelected
                      ? "border-teal bg-teal text-background"
                      : "border-border bg-background text-foreground hover:border-teal/50 hover:bg-surface",
                    !isMatched && !isSelected && "opacity-50",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn("size-2.5 shrink-0 rounded-full", isSelected && "bg-background")}
                    style={isSelected ? undefined : { backgroundColor: ORGAN_ACCENTS[id] }}
                  />
                  {entry.name[locale]}
                  {organHasCancer(entry) ? (
                    <Star
                      aria-hidden="true"
                      className={cn("size-3 shrink-0", isSelected ? "text-accent-soft" : "text-accent")}
                      fill="currentColor"
                    />
                  ) : null}
                </button>
              )
            })}
          </div>

          {isFiltered && matchedOrgans.length === 0 ? (
            <div className="mt-5 rounded-lg border border-border bg-surface p-6">
              <p className="font-serif text-xl text-foreground">{labels.noOrganMatchTitle}</p>
              <p className="mt-2 text-pretty text-base text-muted-foreground">
                {labels.noOrganMatchBody}
              </p>
              {matchedServices.length > 0 ? (
                <a
                  href={`#${OTHER_ID}`}
                  className="mt-3 inline-flex min-h-11 items-center text-base font-semibold text-teal underline-offset-4 hover:underline"
                >
                  {labels.jumpToProcedures}
                </a>
              ) : null}
            </div>
          ) : (
            <div
              id={DETAIL_ID}
              aria-live="polite"
              className="mt-5 hidden rounded-lg border border-border bg-surface p-5 md:p-6 lg:block"
            >
              <OrganDetail
                organ={organ}
                labels={labels}
                locale={locale}
                stepLabel={`${stepIndex + 1} / ${stepList.length}`}
                onPrev={() => step(-1)}
                onNext={() => step(1)}
              />
            </div>
          )}
        </div>
      </div>

      {matchedServices.length > 0 ? (
        <section
          id={OTHER_ID}
          aria-labelledby={`${OTHER_ID}-heading`}
          className="mt-14 scroll-mt-24 border-t border-border pt-10"
        >
          <h3 id={`${OTHER_ID}-heading`} className="font-serif text-2xl text-foreground">
            {labels.otherHeading}
          </h3>
          <p className="mt-2 max-w-2xl text-pretty text-base text-muted-foreground">
            {labels.otherSubheading}
          </p>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {matchedServices.map((service) => (
              <li key={service.id} className="rounded-lg border border-border bg-surface p-5">
                <div className="flex items-start justify-between gap-3">
                  <h4 className="font-serif text-xl leading-snug text-foreground">
                    {service.title[locale]}
                  </h4>
                  {service.isCancer ? <CancerBadge label={labels.cancerTag} /> : null}
                </div>
                <p className="mt-2 text-pretty text-base text-muted-foreground">
                  {service.summary[locale]}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <Drawer open={isCompact && sheetOpen} onOpenChange={setSheetOpen}>
        <DrawerContent
          id={SHEET_ID}
          aria-describedby={undefined}
          className="max-h-[85dvh] overflow-y-auto rounded-t-lg border-t border-border bg-surface px-5 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]"
        >
          <div className="flex justify-end">
            <DrawerTitle className="sr-only">{organ.name[locale]}</DrawerTitle>
            <DrawerClose asChild>
              <button
                type="button"
                aria-label={labels.closeSheet}
                className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </DrawerClose>
          </div>

          <OrganDetail
            organ={organ}
            labels={labels}
            locale={locale}
            stepLabel={`${stepIndex + 1} / ${stepList.length}`}
            onPrev={() => step(-1)}
            onNext={() => step(1)}
            className="-mt-1"
          />
        </DrawerContent>
      </Drawer>
    </div>
  )
}

function FilterPill({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-4 text-sm font-semibold transition-colors",
        pressed
          ? "border-teal bg-teal text-background"
          : "border-border bg-background text-foreground hover:bg-surface",
      )}
    >
      {children}
    </button>
  )
}

function TogglePill({
  pressed,
  onClick,
  label,
}: {
  pressed: boolean
  onClick: () => void
  label: string
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center rounded-full border px-3 text-sm transition-colors",
        pressed
          ? "border-teal/40 bg-background text-teal"
          : "border-transparent text-muted-foreground hover:bg-background hover:text-foreground",
      )}
    >
      {label}
    </button>
  )
}
