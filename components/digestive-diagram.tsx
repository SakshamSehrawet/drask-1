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

const TORSO_PATH =
  "M 180 30 C 122 30 88 54 78 100 C 68 148 64 218 68 284 C 72 348 90 404 126 430 C 148 444 212 444 234 430 C 270 404 288 348 292 284 C 296 218 292 148 282 100 C 272 54 238 30 180 30 Z"

const LIVER_PATH =
  "M 78 108 C 80 82 108 64 146 66 C 176 68 196 80 204 98 C 196 110 178 114 160 110 C 144 122 134 138 118 146 C 98 154 76 138 78 108 Z"

const STOMACH_PATH =
  "M 180 92 C 190 80 216 78 234 92 C 252 106 256 134 242 154 C 228 174 200 182 178 172 C 162 164 158 146 168 134 C 176 124 190 122 198 112 C 204 104 196 96 184 96 Z"

const GALLBLADDER_PATH =
  "M 128 130 C 140 128 148 138 146 150 C 143 162 129 166 120 159 C 112 152 114 138 128 130 Z"

const PANCREAS_PATH =
  "M 148 186 C 156 176 172 176 186 181 C 210 188 234 186 256 177 C 268 171 278 171 284 177 C 286 187 276 191 260 193 C 238 196 212 200 188 200 C 168 200 152 200 144 195 C 138 190 142 187 148 186 Z"

const DUODENUM_PATH =
  "M 172 161 C 150 158 132 170 132 186 C 132 198 146 204 162 202 C 178 200 188 200 194 199"

const SMALL_BOWEL_PATH =
  "M 206 216 C 208 224 198 230 178 234 C 152 240 128 238 120 250 C 112 262 128 272 154 268 C 180 264 204 260 224 268 C 242 275 240 290 218 294 C 192 298 162 292 140 298 C 124 302 122 314 142 318 C 168 324 200 316 226 322 C 236 324 238 332 230 336"

const APPENDIX_PATH =
  "M 96 324 C 88 336 90 350 98 356 C 104 350 102 336 102 326 Z"

const COLON_PATH =
  "M 100 320 L 100 226 Q 100 208 118 208 L 244 208 Q 262 208 262 226 L 262 304 C 262 322 250 334 232 340 C 214 346 198 354 190 366 L 184 404"

function activate(event: KeyboardEvent<SVGGElement>, action: () => void) {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault()
    action()
  }
}

/**
 * Digestive-system schematic. Each treatable organ is a keyboard-operable toggle
 * (role="button" + aria-pressed) that mirrors the organ buttons next to it.
 * The liver is context only and is not interactive.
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
      viewBox="0 0 390 540"
      role="group"
      aria-label={labels.diagramLabel}
      data-selection={selected ?? "none"}
      className="digestive-diagram h-auto w-full max-w-[440px]"
    >
      <g transform="translate(15 38)">
        <path className="diagram-torso" d={TORSO_PATH} />

        {/* Liver is shown for orientation only; it is not one of the treatment groups. */}
        <g aria-hidden="true">
          <path className="organ-context" d={LIVER_PATH} />
          <path className="organ-context-line" d="M 110 96 C 138 84 170 84 192 96" />
        </g>

        {/* Gallbladder */}
        <g {...organProps("gallbladder")}>
          <title>{labels.groups.gallbladder.name}</title>
          <path className="organ-hit organ-hit-sm" d={GALLBLADDER_PATH} />
          <path className="organ-fill" d={GALLBLADDER_PATH} />
          <path className="organ-line" d="M 138 162 C 146 170 154 176 160 182" />
          <path className="organ-line" d="M 160 182 C 166 190 168 198 170 206" />
        </g>

        {/* Food pipe and stomach */}
        <g {...organProps("upper")}>
          <title>{labels.groups.upper.name}</title>
          <rect className="organ-fill" x="171" y="10" width="18" height="88" rx="9" />
          <path className="organ-line organ-dash" d="M 180 18 L 180 82" />
          <path className="organ-fill" d={STOMACH_PATH} />
          <path className="organ-line" d="M 200 100 C 214 94 230 98 240 110" />
          <path className="organ-line" d="M 204 136 C 218 128 232 130 242 138" />
          <path className="organ-line" d="M 196 152 C 210 146 226 148 238 154" />
        </g>

        {/* Pancreas */}
        <g {...organProps("pancreas")}>
          <title>{labels.groups.pancreas.name}</title>
          <path className="organ-hit organ-hit-sm" d={PANCREAS_PATH} />
          <path className="organ-fill" d={PANCREAS_PATH} />
          <path
            className="organ-line organ-dash"
            d="M 152 188 C 178 194 214 192 242 184 C 258 180 270 178 280 178"
          />
        </g>

        {/* Small intestine and appendix */}
        <g {...organProps("small")}>
          <title>{labels.groups.small.name}</title>
          <path className="organ-hit organ-hit-sm" d={DUODENUM_PATH} />
          <path className="organ-tube organ-tube-sm" d={DUODENUM_PATH} />
          <path className="organ-hit organ-hit-sm" d={SMALL_BOWEL_PATH} />
          <path className="organ-tube organ-tube-sm" d={SMALL_BOWEL_PATH} />
          <rect className="organ-hit-fill" x="112" y="228" width="138" height="108" />
          <path className="organ-hit organ-hit-sm" d={APPENDIX_PATH} />
          <path className="organ-fill" d={APPENDIX_PATH} />
        </g>

        {/* Colon and rectum */}
        <g {...organProps("colorectal")}>
          <title>{labels.groups.colorectal.name}</title>
          <path className="organ-hit" d={COLON_PATH} />
          <path className="organ-tube" d={COLON_PATH} />
          <path className="organ-line organ-dash" d={COLON_PATH} />
        </g>
      </g>

      <g aria-hidden="true" className="diagram-labels diagram-labels-wide">
        <text className="diagram-label" x="8" y="24">
          {labels.groups.gallbladder.name}
        </text>
        <path className="diagram-leader" d="M 99 18 L 143 168" />
        <circle className="diagram-leader-dot" cx="143" cy="168" r="2.5" />

        <text className="diagram-label" x="384" y="24" textAnchor="end">
          {labels.groups.upper.name}
        </text>
        <path className="diagram-leader" d="M 222 20 L 206 56" />
        <circle className="diagram-leader-dot" cx="204" cy="58" r="2.5" />

        <text className="diagram-label" x="386" y="222" textAnchor="end">
          {labels.groups.pancreas.name}
        </text>
        <path className="diagram-leader" d="M 300 220 L 315 220" />
        <circle className="diagram-leader-dot" cx="300" cy="220" r="2.5" />

        <text className="diagram-label" x="8" y="522">
          {labels.groups.small.name}
        </text>
        <path className="diagram-leader" d="M 208 514 L 115 380" />
        <circle className="diagram-leader-dot" cx="115" cy="380" r="2.5" />

        <text className="diagram-label" x="386" y="522" textAnchor="end">
          {labels.groups.colorectal.name}
        </text>
        <path className="diagram-leader" d="M 271 512 L 277 344" />
        <circle className="diagram-leader-dot" cx="277" cy="344" r="2.5" />
      </g>

      <g aria-hidden="true" className="diagram-labels diagram-labels-narrow">
        <text className="diagram-label" x="6" y="26">
          {labels.groups.gallbladder.name}
        </text>
        <path className="diagram-leader" d="M 99 20 L 143 168" />
        <circle className="diagram-leader-dot" cx="143" cy="168" r="2.5" />

        <text className="diagram-label" x="384" y="26" textAnchor="end">
          {labels.groups.upper.name}
        </text>
        <path className="diagram-leader" d="M 222 22 L 206 56" />
        <circle className="diagram-leader-dot" cx="204" cy="58" r="2.5" />

        <text className="diagram-label" x="384" y="226" textAnchor="end">
          {labels.groups.pancreas.name}
        </text>
        <path className="diagram-leader" d="M 300 224 L 315 224" />
        <circle className="diagram-leader-dot" cx="300" cy="224" r="2.5" />

        {labels.diagramLines.small.map((line, index) => (
          <text key={line} className="diagram-label" x="6" y={504 + index * 25}>
            {line}
          </text>
        ))}
        <path className="diagram-leader" d="M 150 496 L 115 380" />
        <circle className="diagram-leader-dot" cx="115" cy="380" r="2.5" />

        <text className="diagram-label" x="384" y="504" textAnchor="end">
          {labels.groups.colorectal.name}
        </text>
        <path className="diagram-leader" d="M 271 496 L 277 344" />
        <circle className="diagram-leader-dot" cx="277" cy="344" r="2.5" />
      </g>
    </svg>
  )
}
