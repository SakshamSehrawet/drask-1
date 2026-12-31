"use client"

import type { KeyboardEvent } from "react"

import type { Dictionary } from "@/lib/translations"

export type OrganId = "gallbladder" | "pancreas" | "upper" | "small" | "colorectal"

type Labels = Dictionary["treatments"]

type DigestiveDiagramProps = {
  selected: OrganId | null
  onSelect: (id: OrganId) => void
  labels: Labels
}

const COLON_PATH =
  "M 96 300 L 96 224 Q 96 210 110 210 L 222 210 Q 236 210 236 224 L 236 296 Q 236 310 222 316 L 188 324"
const RECTUM_PATH = "M 188 324 L 178 372"
const SMALL_BOWEL_PATH =
  "M 122 238 C 140 227 168 229 188 237 C 200 242 200 249 186 253 C 162 259 138 255 126 263 C 116 269 124 279 142 279 C 164 279 190 281 206 274"

function activate(event: KeyboardEvent<SVGGElement>, action: () => void) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault()
    action()
  }
}

/**
 * Simple schematic of the digestive system. Each organ is a keyboard-operable toggle
 * (role="button" + aria-pressed) that mirrors the button list next to it.
 */
export function DigestiveDiagram({ selected, onSelect, labels }: DigestiveDiagramProps) {
  const organProps = (id: OrganId) => ({
    "data-organ": "",
    role: "button" as const,
    tabIndex: 0,
    "aria-pressed": selected === id,
    "aria-label": labels.groups[id].name,
    onClick: () => onSelect(id),
    onKeyDown: (event: KeyboardEvent<SVGGElement>) => activate(event, () => onSelect(id)),
  })

  return (
    <svg
      viewBox="0 0 320 400"
      role="group"
      aria-label={labels.diagramLabel}
      className="h-auto w-full max-w-[300px] md:max-w-[330px]"
    >
      {/* Food pipe and stomach */}
      <g {...organProps("upper")}>
        <rect className="organ-fill" x="153" y="14" width="16" height="78" rx="8" />
        <path
          className="organ-fill"
          d="M 153 88 C 146 100 130 108 124 124 C 118 142 128 160 148 168 C 170 176 196 168 204 150 C 210 134 204 116 190 106 C 182 100 174 96 171 88 Z"
        />
      </g>

      {/* Gallbladder */}
      <g {...organProps("gallbladder")}>
        <path
          className="organ-hit"
          d="M 88 122 C 98 132 98 150 90 160"
        />
        <path
          className="organ-fill"
          d="M 88 118 C 100 126 104 142 98 154 C 94 162 82 164 76 156 C 68 146 72 128 82 120 Z"
        />
        <path className="organ-line" d="M 88 162 C 94 172 106 178 118 182" />
      </g>

      {/* Pancreas */}
      <g {...organProps("pancreas")}>
        <path
          className="organ-fill"
          d="M 116 188 C 128 176 152 178 176 184 C 200 190 220 186 236 174 C 242 186 234 198 216 202 C 192 206 158 204 136 202 C 122 200 112 196 116 188 Z"
        />
      </g>

      {/* Colon and rectum */}
      <g {...organProps("colorectal")}>
        <path className="organ-hit" d={COLON_PATH} />
        <path className="organ-hit" d={RECTUM_PATH} />
        <path className="organ-tube" d={COLON_PATH} />
        <path className="organ-tube" d={RECTUM_PATH} />
      </g>

      {/* Small intestine and appendix */}
      <g {...organProps("small")}>
        <path className="organ-hit organ-hit-sm" d={SMALL_BOWEL_PATH} />
        <path className="organ-tube organ-tube-sm" d={SMALL_BOWEL_PATH} />
        <path
          className="organ-fill"
          d="M 98 304 C 92 310 88 320 92 330 C 95 334 101 332 102 326 C 103 318 104 310 106 304 Z"
        />
      </g>
    </svg>
  )
}
