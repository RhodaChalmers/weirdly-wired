import { Sparkles } from 'lucide-react'
import { site } from '@/lib/site'

const about = {
  heading: 'Vibe coding for fun',
  body: site.whatItIs,
}

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-y border-border bg-secondary/50">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <h2 id="about-heading" className="font-serif text-3xl font-semibold md:text-4xl">
          About
        </h2>
        <article className="mt-10 rounded-xl border border-border bg-card p-8 md:p-10">
          <div className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
            <Sparkles className="size-5" aria-hidden="true" />
          </div>
          <h3 className="mt-6 font-serif text-2xl font-semibold leading-snug text-card-foreground md:text-3xl">
            {about.heading}
          </h3>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted-foreground">{about.body}</p>
        </article>
      </div>
    </section>
  )
}
