"use client"

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react"

import { ORGAN_ORDER, type OrganContent, type OrganId } from "@/data/gastro-services"
import type { Locale } from "@/lib/translations"

const ORGAN_ID_SET = new Set<string>(ORGAN_ORDER)

type GastroDiagramCanvasProps = {
  /** Trusted SVG markup read on the server from public/digestive-system-diagram.svg */
  svgMarkup?: string
  organs: Record<OrganId, OrganContent>
  locale: Locale
  selectedId: OrganId
  hoveredId: OrganId | null
  matchedIds: Set<OrganId>
  isFiltered: boolean
  revealDeep: boolean
  showHernia: boolean
  /** Accessible name for the whole illustration. */
  label: string
  onSelect: (id: OrganId) => void
  onHover: (id: OrganId | null) => void
}

/**
 * Prefixes internal SVG ids and url(#…) references so the illustration can be mounted more
 * than once on a page without its gradients, masks and clip paths colliding. The data-organ
 * and data-layer attributes stay untouched, because the interactive states key off them.
 */
function scopeSvgIds(raw: string, prefix: string): string {
  return raw
    .replace(/<\?xml[\s\S]*?\?>/gi, "")
    .replace(/<!DOCTYPE[\s\S]*?>/gi, "")
    .replace(/\bid="([^"]+)"/g, `id="${prefix}$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${prefix}$1)`)
    .replace(/(\b(?:xlink:)?href)="#([^"]+)"/g, `$1="#${prefix}$2"`)
}

function organFromTarget(target: EventTarget | null): OrganId | null {
  if (!(target instanceof Element)) return null
  const id = target.closest("[data-organ]")?.getAttribute("data-organ")
  return id && ORGAN_ID_SET.has(id) ? (id as OrganId) : null
}

export function GastroDiagramCanvas({
  svgMarkup,
  organs,
  locale,
  selectedId,
  hoveredId,
  matchedIds,
  isFiltered,
  revealDeep,
  showHernia,
  label,
  onSelect,
  onHover,
}: GastroDiagramCanvasProps) {
  const rawId = useId()
  const hostId = useMemo(() => `gi-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`, [rawId])
  const hostRef = useRef<HTMLDivElement>(null)

  const svgHtml = useMemo(
    () => (svgMarkup ? { __html: scopeSvgIds(svgMarkup, `${hostId}-`) } : null),
    [svgMarkup, hostId],
  )

  // The exported SVG ships its own English labels and role="img", which would hide the
  // organ buttons from assistive tech; re-label both here for the active language.
  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const svg = host.querySelector("svg")
    if (svg) {
      svg.setAttribute("role", "group")
      svg.setAttribute("aria-label", label)
    }

    const seen = new Set<string>()
    host.querySelectorAll<SVGElement>("[data-organ]").forEach((node) => {
      const id = node.getAttribute("data-organ") as OrganId | null
      if (!id || !ORGAN_ID_SET.has(id)) return

      // A few organs are drawn in two parts (the duodenum sits with the small intestine);
      // only the first part becomes the button.
      if (seen.has(id)) {
        node.removeAttribute("tabindex")
        node.removeAttribute("role")
        node.setAttribute("aria-hidden", "true")
        return
      }

      seen.add(id)
      node.setAttribute("role", "button")
      node.setAttribute("tabindex", "0")
      node.removeAttribute("aria-hidden")
      node.setAttribute("aria-label", organs[id]?.name[locale] ?? id)
      node.setAttribute("aria-pressed", String(selectedId === id))
    })
  }, [svgHtml, locale, selectedId, organs, label])

  // One scoped stylesheet drives every visual state, including overriding inline opacity
  // values that the exported SVG carries on its organ groups.
  const dynamicCss = useMemo(() => {
    const scope = `[data-gi-host="${hostId}"]`
    const activeId = hoveredId ?? selectedId
    const teal = "var(--color-teal)"
    const glow = (alpha: number) => `color-mix(in srgb, ${teal} ${alpha}%, transparent)`

    const rules = [
      `${scope} svg { display: block; width: 100%; height: auto; max-height: 32rem; margin-inline: auto; user-select: none; }`,
      `${scope} [data-organ] { cursor: pointer; outline: none; transition: opacity 200ms ease, filter 200ms ease; }`,
      `@media (prefers-reduced-motion: reduce) { ${scope} [data-organ] { transition: none; } }`,
      `${scope} [data-organ]:focus-visible { filter: drop-shadow(0 0 3px ${teal}); }`,
    ]

    if (!showHernia && activeId !== "hernia") {
      rules.push(`${scope} [data-organ="hernia"] { opacity: 0 !important; pointer-events: none !important; }`)
    }

    if (isFiltered) {
      ORGAN_ORDER.forEach((id) => {
        if (!matchedIds.has(id) && id !== activeId) {
          rules.push(
            `${scope} [data-organ="${id}"] { opacity: 0.18 !important; filter: saturate(0.3) !important; }`,
          )
        }
      })
    } else if (activeId && activeId !== "hernia") {
      // The hernia markers are a thin overlay on the abdominal wall, so the organs behind
      // them stay readable instead of fading out the whole figure.
      ORGAN_ORDER.forEach((id) => {
        if (id !== activeId) {
          rules.push(`${scope} [data-organ="${id}"] { opacity: 0.62 !important; }`)
        }
      })
    }

    // Fade the structures that sit in front of the organ being inspected.
    if (revealDeep && activeId === "pancreas") {
      rules.push(`${scope} [data-organ="stomach"] { opacity: 0.3 !important; }`)
    }
    if (revealDeep && activeId === "gallbladder") {
      rules.push(`${scope} [data-organ="liver"] { opacity: 0.45 !important; }`)
    }
    if (revealDeep && activeId === "small-intestine") {
      rules.push(`${scope} [data-organ="colon"] { opacity: 0.5 !important; }`)
    }

    if (hoveredId && hoveredId !== selectedId) {
      rules.push(
        `${scope} [data-organ="${hoveredId}"] { opacity: 1 !important; filter: drop-shadow(0 3px 8px ${glow(35)}) !important; }`,
      )
    }

    rules.push(
      `${scope} [data-organ="${selectedId}"] { opacity: 1 !important; filter: drop-shadow(0 0 2px rgb(255 255 255 / 0.95)) drop-shadow(0 4px 10px ${glow(48)}) !important; }`,
    )

    return rules.join("\n")
  }, [
    hostId,
    hoveredId,
    selectedId,
    matchedIds,
    isFiltered,
    revealDeep,
    showHernia,
  ])

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return
    const id = organFromTarget(event.target)
    if (id !== hoveredId) onHover(id)
  }

  const handleClick = (event: MouseEvent<HTMLDivElement>) => {
    const id = organFromTarget(event.target)
    if (id) onSelect(id)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return
    const id = organFromTarget(event.target)
    if (!id) return
    event.preventDefault()
    onSelect(id)
  }

  return (
    <div className="relative flex w-full items-center justify-center">
      <style>{dynamicCss}</style>

      <div
        ref={hostRef}
        data-gi-host={hostId}
        className="w-full max-w-[26rem] touch-manipulation"
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => onHover(null)}
        onFocus={(event) => {
          const id = organFromTarget(event.target)
          if (id) onHover(id)
        }}
        onBlur={() => onHover(null)}
        {...(svgHtml ? { dangerouslySetInnerHTML: svgHtml } : {})}
      >
        {svgHtml ? null : (
          <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            {`digestive-system-diagram.svg`}
          </p>
        )}
      </div>
    </div>
  )
}
