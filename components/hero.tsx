import { ArrowUpRight } from 'lucide-react'
import { site } from '@/lib/site'

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-20 pt-20 md:pt-28">
      <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">
        <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
        Handshake AI challenges
      </p>
      <h1 className="max-w-3xl text-balance font-serif text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
        Weirdly Wired, <span className="text-primary">Warmly Built</span>
      </h1>
      <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
        {site.whatItIs}. {site.whyItMatters}.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          See the projects
          <ArrowUpRight className="size-4" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <a
          href="#about"
          className="rounded-lg px-5 py-3 font-medium text-foreground underline-offset-4 hover:underline"
        >
          Read more
        </a>
      </div>
    </section>
  )
}
