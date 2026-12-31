import { PublicationsList } from "@/components/publications-list"
import { publications } from "@/lib/content"
import type { Dictionary } from "@/lib/translations"

export function PublicationsSection({ t }: { t: Dictionary }) {
  return (
    <section id="publications" className="scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <h2 className="font-serif text-3xl text-foreground md:text-4xl">
          {t.publications.heading}
        </h2>
        <p className="mt-3 max-w-2xl text-pretty text-lg text-muted-foreground">
          {t.publications.intro}
        </p>

        <div className="mt-10 max-w-4xl">
          <PublicationsList items={publications} />
        </div>
      </div>
    </section>
  )
}
