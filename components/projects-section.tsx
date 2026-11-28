import { ArrowUpRight, Globe } from 'lucide-react'
import { site } from '@/lib/site'

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="mx-auto max-w-5xl px-6 py-20">
      <h2 id="projects-heading" className="font-serif text-3xl font-semibold md:text-4xl">
        Where to see it
      </h2>
      <p className="mt-3 max-w-xl text-muted-foreground">
        The projects live here. Take a look or read more.
      </p>
      <a
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-10 flex flex-col gap-6 rounded-xl border border-border bg-card p-8 transition-colors hover:border-primary md:flex-row md:items-center md:justify-between"
      >
        <div className="flex items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Globe className="size-6" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-serif text-xl font-semibold text-card-foreground">
              Wayfarer Station: Your next job is out there
            </p>
            <p className="break-all text-sm text-muted-foreground">{site.urlLabel}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-2 font-medium text-primary">
          Visit site
          <ArrowUpRight
            className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </span>
      </a>
    </section>
  )
}
