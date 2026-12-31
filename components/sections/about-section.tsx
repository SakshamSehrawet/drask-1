"use client"

import { useId, useState } from "react"
import { ChevronDown } from "lucide-react"

import { education } from "@/lib/content"
import type { Dictionary } from "@/lib/translations"

export function AboutSection({ t }: { t: Dictionary }) {
  const [expanded, setExpanded] = useState(false)
  const moreId = useId()
  const [lead, ...rest] = t.about.paragraphs

  return (
    <section id="about" className="scroll-mt-24 bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h2 className="font-serif text-3xl text-foreground md:text-4xl">
              {t.about.heading}
            </h2>

            <div className="mt-6 flex max-w-2xl flex-col gap-4">
              <p className="text-pretty text-lg text-foreground">{lead}</p>

              <div id={moreId} hidden={!expanded} className="flex flex-col gap-4">
                {rest.map((paragraph, index) => (
                  <p key={index} className="text-pretty text-lg text-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {rest.length > 0 ? (
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={moreId}
                onClick={() => setExpanded((open) => !open)}
                className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-teal underline-offset-4 hover:underline"
              >
                {expanded ? t.about.readLess : t.about.readMore}
                <ChevronDown
                  aria-hidden="true"
                  className={`size-5 transition-transform ${expanded ? "rotate-180" : ""}`}
                />
              </button>
            ) : null}
          </div>

          <div>
            <h3 className="font-serif text-2xl text-foreground">
              {t.about.educationHeading}
            </h3>
            <ol className="mt-6 border-l-2 border-teal/30">
              {education.map((item) => (
                <li key={item.degree} className="relative pb-7 pl-6 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[7px] top-2 size-3 rounded-full border-2 border-teal bg-surface"
                  />
                  <p className="text-base font-semibold text-foreground">{item.degree}</p>
                  <p className="mt-0.5 text-base text-muted-foreground">{item.institution}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">{item.period}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
